document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const href=a.getAttribute('href');if(!href||href==='#')return;const target=document.querySelector(href);if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}}));
const deck=document.querySelector('.shuffle-deck');
const cards=deck?[...deck.querySelectorAll('.shuffle-card')]:[];
let order=cards.map((_,index)=>index);
let isShuffling=false;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function renderDeck(){cards.forEach((card,index)=>{const position=order.indexOf(index);card.style.zIndex=String(cards.length-position);card.style.transform=`translate(${position*8}px,${position*9}px) rotate(${position%2?-2.5:2.5}deg) scale(${1-position*.03})`;card.style.filter=`brightness(${1-position*.13})`;});}
function shuffleDeck(){if(!deck||isShuffling)return;if(reducedMotion){order.push(order.shift());renderDeck();return;}isShuffling=true;const leavingCard=cards[order[0]];leavingCard.classList.add('is-leaving');deck.classList.add('is-shuffling');}
if(deck){deck.addEventListener('animationend',event=>{if(!event.target.classList.contains('is-leaving'))return;order.push(order.shift());renderDeck();event.target.classList.remove('is-leaving');deck.classList.remove('is-shuffling');isShuffling=false;});cards.forEach(card=>card.addEventListener('click',shuffleDeck));renderDeck();}
if(deck&&!reducedMotion)setInterval(shuffleDeck,5200);
document.querySelector('.hamb').addEventListener('click',()=>document.querySelector('.nav-right').classList.toggle('open'));
