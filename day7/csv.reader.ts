import { readFile } from 'fs/promises';

export function readCsvFile(filePath: string): Promise<string> {
  return readFile(filePath, 'utf-8');
}

export function parseCsv(input: string): [rows: ('.'|'^'|'S')[][], sIndex:number] {
  const rows = input.split('\n')
    .map(line => line.trim().split('') as ('.'|'^'|'S')[]);
  const sIndex = rows[0].indexOf('S');
  return [rows, sIndex];
}
