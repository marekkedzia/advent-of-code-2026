import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main(filePath = 'input.csv') {
  const coordinates = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  const distances: Set<{coordinate1Index: number, coordinate2Index: number, distance: number}> = new Set();

  for(let i = 0; i < coordinates.length; i++) {
    const coord1 = coordinates[i];
    for(let j = 0; j < coordinates.length; j++) {
      if(i === j) continue;
      const coord2 = coordinates[j];
      const distance = calculateDistance(coord1, coord2);
      distances.add({coordinate1Index: i, coordinate2Index: j, distance});
    }
  }

  const sortedDistances = Array.from(distances).sort((a,b)=>a.distance - b.distance);
  const circuits: number[][] = [];

  for(const dist of sortedDistances.slice(0, 1000)) {
    const idx1 = dist.coordinate1Index;
    const idx2 = dist.coordinate2Index;
    
    let circuit1 = -1, circuit2 = -1;
    for(let i = 0; i < circuits.length; i++) {
      if(circuits[i].includes(idx1)) circuit1 = i;
      if(circuits[i].includes(idx2)) circuit2 = i;
      if(circuit1 !== -1 && circuit2 !== -1) break;
    }
    
    if(circuit1 === circuit2 && circuit1 !== -1) continue; 
    
    if(circuit1 !== -1) {
      if(!circuits[circuit1].includes(idx2)) {
        circuits[circuit1].push(idx2);
      }
    } else if(circuit2 !== -1) {
      if(!circuits[circuit2].includes(idx1)) {
        circuits[circuit2].push(idx1);
      }
    } else if(circuit1 === -1 && circuit2 === -1) {
      circuits.push([idx1, idx2]);
    }
  }

  const circuitsLengths: number[] = circuits.map(circuit => circuit.length);
  circuitsLengths.sort((a,b)=>b - a);
  const top3Longest = circuitsLengths.slice(0,3);
  const totalLength = top3Longest.reduce((acc, curr)=> acc * curr, 1);
  console.log(`Top 3 longest circuits lengths: ${top3Longest.join(', ')}, Total length: ${totalLength}`);
}

function calculateDistance(c1: {x:number, y:number, z:number}, c2: {x:number, y:number, z:number}): number {
  return Math.sqrt(
    Math.pow(c2.x - c1.x, 2) +
    Math.pow(c2.y - c1.y, 2) +
    Math.pow(c2.z - c1.z, 2)
  );
}

main('input.csv');
