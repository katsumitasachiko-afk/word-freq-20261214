const fs = require('node:fs');

function solve(text) {
  const counts = new Map();
  let i = 0;
  while (i < text.length) {
    let code = text.charCodeAt(i);
    if (code < 97 || code > 122) {
      i++;
      continue;
    }
    const start = i++;
    while (i < text.length && (code = text.charCodeAt(i)) >= 97 && code <= 122) i++;
    const word = text.slice(start, i);
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  // The last retained entry is the count/lex boundary; equality uses full words.
  const words = [];
  const values = [];
  for (const [word, count] of counts) {
    const n = words.length;
    if (n === 10 && (count < values[9] || (count === values[9] && word >= words[9]))) continue;
    let j = n < 10 ? n : 9;
    while (j > 0 && (count > values[j - 1] || (count === values[j - 1] && word < words[j - 1]))) {
      words[j] = words[j - 1];
      values[j] = values[j - 1];
      j--;
    }
    words[j] = word;
    values[j] = count;
  }
  let answer = '';
  for (let j = 0; j < words.length; j++) answer += words[j] + ' ' + values[j] + '\n';
  return answer;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
let files;
try {
  files = fs.readdirSync(inputDir).filter(name => name.endsWith('.in'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  files = [];
}
if (files.length === 0) {
  process.stdout.write(solve(fs.readFileSync(0, 'latin1')));
} else {
  if (files.length !== 1) throw new Error('Expected exactly one .in file');
  const name = files[0];
  const answer = solve(fs.readFileSync(inputDir + '/' + name, 'latin1'));
  fs.mkdirSync(outputDir, { recursive: true });
  const destination = outputDir + '/' + name.slice(0, -3) + '.out';
  fs.writeFileSync(destination, answer, { mode: 0o644 });
  fs.chmodSync(destination, 0o644);
}
