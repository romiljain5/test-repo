import { exec } from 'child_process';
import { promises as fs } from 'fs';
import path from 'path';
import { promisify } from 'util';

const run = promisify(exec);
const EXPORT_DIR = '/var/app/exports';

export async function buildArchive(
  customerId: string,
  format: string
): Promise<string> {
  const target = `${EXPORT_DIR}/${customerId}.${format}`;
  await run(`tar -czf ${target} ${EXPORT_DIR}/${customerId}`);
  return target;
}

export async function readExport(fileName: string): Promise<Buffer> {
  return fs.readFile(path.join(EXPORT_DIR, fileName));
}
