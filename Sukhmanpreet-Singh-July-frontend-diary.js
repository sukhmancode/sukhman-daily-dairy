const pages = [...document.querySelectorAll('article')];
const dates = [...document.querySelectorAll('.dates a')];
const pick = document.querySelector('select');
const [previous,next] = document.querySelectorAll('footer a');
function showDay() {
  let i = pages.findIndex(page => '#' + page.id === location.hash);
  if (i < 0) i = 0;
  pages.forEach((page,j) => { page.hidden = j !== i; dates[j].setAttribute('aria-current',String(i === j)); });
  pick.selectedIndex = i;
  previous.hidden = i === 0;
  next.hidden = i === pages.length - 1;
  previous.href = '#' + pages[Math.max(0,i-1)].id;
  next.href = '#' + pages[Math.min(pages.length-1,i+1)].id;
  document.title = pages[i].dataset.date + ' | ' + document.querySelector('h1').textContent;
}
document.documentElement.classList.add('enhanced');
pick.addEventListener('change', () => {location.hash = pick.value});
window.addEventListener('hashchange', () => {showDay(); window.scrollTo(0,0); document.querySelector('article:not([hidden]) h2').focus({preventScroll:true})});
document.querySelector('#print').addEventListener('click', () => window.print());
showDay();
