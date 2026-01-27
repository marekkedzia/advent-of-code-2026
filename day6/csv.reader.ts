import { readFile } from 'fs/promises';

export function readCsvFile(filePath: string): Promise<string> {
  return readFile(filePath, 'utf-8');
}

export function parseCsv(input: string): [nums: number[][], ops: ('*' | '+')[]] {
  const lines = input.split('\n')
  const ops = lines.at(-1)!.split(' ').filter(op => op === '*' || op === '+');
  const rawNums = lines.slice(0, -1).map(line => line.split(' ').filter(num => num !== '').map(Number));
  const nums: number[][] = [];

  for(let i = 0; i < rawNums[0].length; i++) {
    const currentColumnNums: number[] = [];
    for(const row of rawNums) {
      currentColumnNums.push(row[i]);
    }
    nums.push(currentColumnNums);
  }

  return [nums, ops];
}

export function parseCsv2(input: string): [nums: number[][], ops: ('*' | '+')[]] {
  const lines = input.trim().split('\n');
  const maxWidth = Math.max(...lines.map(line => line.length));
  
  const paddedLines = lines.map(line => line.padEnd(maxWidth, ' '));
  
  const columns: string[][] = [];
  for (let col = 0; col < maxWidth; col++) {
    const column: string[] = [];
    for (let row = 0; row < paddedLines.length - 1; row++) {
      column.push(paddedLines[row][col]);
    }
    columns.push(column);
  }
  
  const separators: number[] = [];
  for (let col = 0; col < columns.length; col++) {
    if (columns[col].every(char => char === ' ')) {
      separators.push(col);
    }
  }
  separators.unshift(-1);
  separators.push(columns.length);
  
  const nums: number[][] = [];
  for (let i = 0; i < separators.length - 1; i++) {
    const startCol = separators[i] + 1;
    const endCol = separators[i + 1];
    
    const problemNums: number[] = [];
    for (let col = startCol; col < endCol; col++) {
      const digits = columns[col]
        .filter(char => char !== ' ' && !isNaN(Number(char)))
        .map(char => Number(char))
        .reverse(); 
      
      if (digits.length > 0) {
        const number = digits.reduce((acc, digit, idx) => acc + digit * Math.pow(10, idx), 0);
        problemNums.push(number);
      }
    }
    nums.push(problemNums);
  }
  
  const opsLine = paddedLines[paddedLines.length - 1];
  const ops: ('*' | '+')[] = [];
  for (let col = 0; col < maxWidth; col++) {
    const op = opsLine[col];
    if (op === '*' || op === '+') {
      ops.push(op as '*' | '+');
    }
  }
  
  return [nums, ops];
}
