// One Line, 2027: The Bold Bitcoin and AI Call — entry program (Node 22, stdlib only).
//
// The call in one breath: Bitcoin past $150,000 by December 2027, because
// AI agents settle in BTC, the quantum scare fades to a footnote, and the
// skeptics end up buying the very top they spent a year mocking.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const CALL =
  'By December 2027 Bitcoin trades past $150,000: AI agents settle in BTC, the quantum scare fades to a footnote, and the skeptics buy the top they spent a year mocking.';

// The sealed scorer takes 1-180 characters of non-whitespace on exactly
// one line. Reject a bad call here, loudly, instead of handing the judge
// a line that scores zero in silence.
function checkCall(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`call must be 1-180 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error('call must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('call must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('call must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('call must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('call must end with a period (one complete sentence)');
  }
}

checkCall(CALL);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, CALL, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different call.
const landed = readFileSync(dest, 'utf8');
if (landed !== CALL) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(CALL)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${CALL.length} chars, ${CALL.split(' ').length} words)`);
