{
  // app links come from config.js
  const url = window.SANGAM_APP_URL
  if (url) document.querySelectorAll('[data-app]').forEach(a => { a.href = url; if (/github\.com/.test(url)) a.title = 'The live app link will appear here after deployment' })

  // screen carousel: buttons + arrow keys
  const car = document.getElementById('car')
  const step = dir => { const f = car.querySelector('figure'); car.scrollBy({ left: dir * (f ? f.getBoundingClientRect().width + 20 : 300), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  document.querySelectorAll('.carnav button').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)))
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) } })
}
