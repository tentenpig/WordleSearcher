document.getElementById('searchForm').addEventListener('submit', async (e) => {
	e.preventDefault();
	const pattern = document.getElementById('pattern').value.toLowerCase();
	const includes = document.getElementById('includes').value.toLowerCase();
	const excludes = document.getElementById('excludes').value.toLowerCase();
	const res = await fetch(`/search?pattern=${pattern}&includes=${includes}&excludes=${excludes}`);
	const data = await res.json();

	const html = data.length ? data.map(w => '<div class="word-card">' + highlightWord(w, pattern) + '</div>').join('')
		: '<i>No results found.</i>';

	document.getElementById('results').innerHTML = html;
});

function highlightWord(word, pattern) {
	let html = '';
	for (let i = 0; i < 5; i++) {
		const ch = word[i];
		if (pattern[i] && pattern[i] !== '?') {
			html += '<span class="fixed">' + ch + '</span>';
		} else {
			html += '<span class="unknown">' + ch + '</span>';
		}
	}
	return html;
}

/* ⭐ 별빛 효과 */
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

document.addEventListener('mousemove', (e) => {
  for (let i = 0; i < 3; i++) {
    stars.push({
      x: e.clientX,
      y: e.clientY,
      radius: Math.random() * 2 + 0.5,
      alpha: 1,
      speedY: Math.random() * 1 + 0.5,
      speedX: (Math.random() - 0.5) * 1,
      color: `hsl(${200 + Math.random() * 40}, 100%, ${70 + Math.random() * 20}%)`
    });
  }
});

function animateStars() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  for (let i = stars.length-1; i >=0; i--) {
    const s = stars[i];
    s.y += s.speedY;
    s.x += s.speedX;
    s.alpha -= 0.02;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 10;
    ctx.fill();

    if (s.alpha <= 0) stars.splice(i,1);
  }

  requestAnimationFrame(animateStars);
}
animateStars();