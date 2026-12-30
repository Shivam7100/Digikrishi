import { NextRequest, NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  contactEnquirySchema,
  generateReferenceId,
  type ContactEnquiryRecord,
} from '@/lib/validation';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const record: ContactEnquiryRecord = {
    ...parsed.data,
    referenceId: generateReferenceId(),
    createdAt: new Date().toISOString(),
  };

  try {
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'enquiries.json');
    await mkdir(dataDir, { recursive: true });

    let existing: ContactEnquiryRecord[] = [];
    try {
      const raw = await readFile(filePath, 'utf8');
      const json = JSON.parse(raw);
      if (Array.isArray(json)) existing = json;
    } catch {
      existing = [];
    }

    existing.push(record);
    await writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');

    return NextResponse.json(
      {
        ok: true,
        referenceId: record.referenceId,
        createdAt: record.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Could not save your enquiry right now. Please reach us directly via email or WhatsApp.',
      },
      { status: 500 }
    );
  }
}
