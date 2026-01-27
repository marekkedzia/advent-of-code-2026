import { rangesArray } from './input';

const ranges = rangesArray;

function main(input: {min: number, max: number}[]): number {
  let total = 0;
  for (const range of input) {
    const digitInMin = range.min.toString().split('').length;
    const digitInMax = range.max.toString().split('').length;

    if(digitInMin !== digitInMax) {
      total += main([
        {min: range.min, max: Number('9'.repeat(digitInMin))},
        {min: Number('1' + '0'.repeat(digitInMax -1 )), max: range.max}
      ]);
      continue;
    }

    for (let i = range.min; i <= range.max; i++) {
      const halfLength = Math.floor(i.toString().length / 2);
      const firstPart = i.toString().slice(0, halfLength);
      const secondPart = i.toString().slice(halfLength);
      if(firstPart === secondPart) {
        total +=i;
      }
    }
  }
  return total;
}

function main2(input: {min: number, max: number}[]): number {
  let total = 0;

  function chunkArray(arr: unknown[], size: number) {
    return arr.reduce((acc: unknown[], _, i) => {
      if (i % size === 0) {
        acc.push(arr.slice(i, i + size));
      }
      return acc;
    }, []);
  }

  for (const range of input) {
    const digitInMin = range.min.toString().split('').length;
    const digitInMax = range.max.toString().split('').length;

    if(digitInMin !== digitInMax) {
      total += main2([
        {min: range.min, max: Number('9'.repeat(digitInMin))},
        {min: Number('1' + '0'.repeat(digitInMax -1 )), max: range.max}
      ]);
      continue;
    }
    for (let i = range.min; i <= range.max; i++) {
      const str = i.toString();
      const length = str.length;
      const halfLength = length / 2;

      for (let checkedDigit = 1; checkedDigit <= halfLength; checkedDigit++) {
        if (length % checkedDigit !== 0) continue;

        const mustRepeatCount = length / checkedDigit;
        const chunks = chunkArray(str.split(''), checkedDigit) as string[][];
        const pattern = str.slice(0, checkedDigit);

        const foundTimes = chunks.filter(chunk =>
          chunk.join('') === pattern
        ).length;

        if (foundTimes === mustRepeatCount) {
          total += i;
          break;
        }
      }
    }
  }
  return total;
}

console.log('Actual data result:', main2(ranges));