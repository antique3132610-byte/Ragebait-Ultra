const LEVELS=[
  {n:'The Shy Button',c:['#2b0f54','#12082a'],built:true},
  {n:'The Flag That Hates You',c:['#0f3a4a','#0a1420'],built:true},
  {n:'Loading Bar from Hell',c:['#4a1d0f','#1a0a12'],built:true},
  {n:'Liar Signs',c:['#3a0f3f','#150a20'],built:true},
  {n:'Control Chaos Runner',c:['#0f2f4f','#0a0f24'],built:true},
  {n:'Gaslight Quiz',c:['#3f1f0f','#1f0a20'],built:true},
  {n:'Do Not Click',c:['#1f0f4f','#0a0a1f']},
  {n:'The Pixel Gauntlet',c:['#0f4a3a','#0a1a20']},
  {n:'Autocorrect Apocalypse',c:['#4f0f2f','#1a0a1a']},
  {n:'The Rage Throne',c:['#5a0f0f','#140505']}
];
const key=n=>'ragebait_best_'+n;
function getBest(n){try{return parseFloat(localStorage.getItem(key(n)))||0}catch(e){return 0}}
function saveBest(n,s){try{if(s>getBest(n)){localStorage.setItem(key(n),String(s));return true}}catch(e){}return false}
function fmt(s){return Math.floor(s/60)+'m '+(s%60).toFixed(1)+'s'}
