import { readFile } from 'fs/promises';

export function readCsvFile(filePath: string): Promise<string> {
  return readFile(filePath, 'utf-8');
}

export function parseCsv(input: string): ('@' | '.')[][] {
  return input
    .trim()
    .split('\n')
    .map(line => line.split('') as ('@' | '.')[]);
}