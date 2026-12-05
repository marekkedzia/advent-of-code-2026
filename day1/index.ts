import { readCsvFile, parseCsv } from "../csv.reader.ts";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function sortByOccurences(ids: string[]): string[] {
  const occurences = ids.reduce(
    (acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  // console.log('Occurences:', occurences);

  const sortedOccurences = Object.keys(occurences).sort((a, b) => {
    // console.log('Comparing:', a, b);
    return occurences[b] - occurences[a];
  });

  // console.log('Sorted Occurences:');
  // sortedOccurences.forEach(id => {
  //   console.log(`ID: ${id}, Occurences: ${occurences[id]}`);
  // });

  return sortedOccurences;
}

function multiplyArr(arr: string[]): number {
  return arr.reduce((acc, id) => acc * parseInt(id), 1);
}

async function main(filePath = "input.csv") {
  const fullPath = path.join(__dirname, filePath);

  const rawIds = await readCsvFile(fullPath);
  const ids = parseCsv(rawIds);

  const sortedIds = sortByOccurences(ids);
  console.log("Top 3 occurences:", multiplyArr(sortedIds.slice(0, 3)));
  console.log("Least 3 occurences:", multiplyArr(sortedIds.slice(-3)));
}

main("input.test.csv");
main("input.csv");
