import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const dirPath = path.join(process.cwd(), 'public', 'certificates');
  let files = [];
  try {
    if (fs.existsSync(dirPath)) {
      files = fs.readdirSync(dirPath).filter(file => file.endsWith('.pdf'));
    }
  } catch (error) {
    console.error('Error reading certificates directory', error);
  }
  return NextResponse.json({ files });
}
