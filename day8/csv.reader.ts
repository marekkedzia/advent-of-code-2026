import { readFile } from 'fs/promises';

export function readCsvFile(filePath: string): Promise<string> {
  return readFile(filePath, 'utf-8');
}

export function parseCsv(input: string): ({x:number, y:number, z:number})[] {
  const rows = input.split('\n')
    .map(line => {
      const [x, y, z] = line.split(',').map(Number);
      return {x, y, z};
    });
  return rows;
}
