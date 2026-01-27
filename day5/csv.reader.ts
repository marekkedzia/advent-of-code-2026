import { readFile } from 'fs/promises';

export function readCsvFile(filePath: string): Promise<string> {
  return readFile(filePath, 'utf-8');
}

export function parseCsv(input: string): [ranges: {start:number, end:number}[], ids: string[]] {
  const ranges = input.split(/\n\s*\n/)[0].split('\n').map((line, index) => {
    const [start, end] = line.split('-').map(Number);
    if(start === undefined || end === undefined || isNaN(start) || isNaN(end)) {
        throw new Error(`Invalid range detected at line ${index + 1}: ${line}`);
    }
    return { start, end };
  });
  const ids = input.split(/\n\s*\n/)[1].split('\n');
  return [ranges, ids];
}