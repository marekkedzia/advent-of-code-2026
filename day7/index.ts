import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main(filePath = 'input.csv') {
  const [rows, sIndex] = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  console.log(`Total for file ${filePath}:`, goDown(rows.slice(1), [sIndex]));
}

function goDown(rows: string[][], currentIndexes: number[], currentCount = 0): number {
  const nextIndexes: Set<number> = new Set();

  for (const index of currentIndexes) {
    const rowValue = rows[0][index];
    if (rowValue === '^') {
      nextIndexes.add(index-1);
      nextIndexes.add(index+1);
      currentCount += 1;
    } else {
      nextIndexes.add(index);
    }
  }
  if(rows.length === 1) {
    return currentCount;
  }
  return goDown(rows.slice(1), Array.from(nextIndexes), currentCount);
}

const memo = new Map<string, number>();

function goDown2(rows: string[][], currentIndexes: number[]): number {
  const rowKey = rows.map(r => r.join('')).join('|');
  const posKey = currentIndexes.sort((a,b)=>a-b).join(',');
  const key = `${rowKey}|${posKey}`;
  
  if (memo.has(key)) return memo.get(key)!;
  
  if (rows.length === 0) {
    return 1;
  }
  
  let totalTimelines = 0;
  
  for (const index of currentIndexes) {
    if (index < 0 || index >= rows[0].length) continue;
    
    const rowValue = rows[0][index];
    
    if (rowValue === '^') {
      totalTimelines += goDown2(rows.slice(1), [index - 1]);
      totalTimelines += goDown2(rows.slice(1), [index + 1]);
    } else {
      totalTimelines += goDown2(rows.slice(1), [index]);
    }
  }
  
  memo.set(key, totalTimelines);
  return totalTimelines;
}

async function main2(filePath = 'input.csv') {
  const [rows, sIndex] = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  console.log(`Total for file ${filePath}:`, goDown2(rows.slice(1), [sIndex]));
}

main2('input.csv');
