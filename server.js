// server.js
const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

let wordListPath = require('word-list');

// ESM 호환 처리
if (typeof wordListPath !== 'string' && wordListPath.default) {
  wordListPath = wordListPath.default;
}

app.use(express.static('public'));

console.log('Loading 5-letter words...');
const WORDS = fs.readFileSync(wordListPath, 'utf8')
  .split('\n')
  .filter(w => w.length === 5 && /^[a-z]+$/.test(w));
console.log(`Loaded ${WORDS.length} five-letter words.`);

app.get('/search', (req, res) => {
  const pattern = (req.query.pattern || '').toLowerCase();
  const includes = (req.query.includes || '').toLowerCase();
  const excludes = (req.query.excludes || '').toLowerCase();

  if (!pattern || pattern.length !== 5) return res.json([]);

  const regex = new RegExp('^' + pattern.replace(/\?/g, '.') + '$');
  const includeSet = new Set(includes.split('').filter(c => /[a-z]/.test(c)));
  const excludeSet = new Set(excludes.split('').filter(c => /[a-z]/.test(c)));

  const results = WORDS.filter(word => {
    if (!regex.test(word)) return false;
    for (const c of includeSet) {
      if (!word.includes(c)) return false;
    }
	for (const c of excludeSet) {
		if (word.includes(c)) return false;
	}
    return true;
  });

  res.json(results);
});

app.listen(port, () => {
  console.log(`🌐 Server running at http://localhost:${port}`);
});
