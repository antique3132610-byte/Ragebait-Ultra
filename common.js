const LEVELS=[
 {n:'The Shy Button',d:'A button with commitment issues. Chase the real one.',c:['#2b0f54','#12082a'],built:true},
 {n:'The Flag That Hates You',d:'Deliver a flag to a goal that does not respect boundaries.',c:['#0f3a4a','#0a1420'],built:true},
 {n:'Loading Bar from Hell',d:'Click faster. The finish line is a philosophical concept.',c:['#4a1d0f','#1a0a12'],built:true},
 {n:'Liar Signs',d:'Follow the signs. Trust is optional.',c:['#3a0f3f','#150a20'],built:true},
 {n:'Control Chaos Runner',d:'Dodge blocks, grab shields, survive reversed controls.',c:['#0f2f4f','#0a0f24'],built:true},
 {n:'Gaslight Quiz',d:'Simple questions. Deeply questionable feedback.',c:['#3f1f0f','#1f0a20'],built:true},
 {n:'Do Not Click',d:'Instructions change. The button remains suspicious.',c:['#1f0f4f','#0a0a1f'],built:true},
 {n:'The Pixel Gauntlet',d:'Thread the gaps. The pixels are not forgiving.',c:['#0f4a3a','#0a1a20'],built:true},
 {n:'Autocorrect Apocalypse',d:'Type the word while your keyboard betrays you.',c:['#4f0f2f','#1a0a1a'],built:true},
 {n:'The Rage Throne',d:'A five-phase boss fight built from pure irritation.',c:['#5a0f0f','#140505'],built:true}
];
const key=n=>'ragebait_best_'+n;
function getBest(n){try{return parseFloat(localStorage.getItem(key(n)))||0}catch(e){return 0}}
function saveBest(n,s){try{if(s>getBest(n)){localStorage.setItem(key(n),String(s));return true}}catch(e){}return false}
function fmt(s){return Math.floor(s/60)+'m '+(s%60).toFixed(1)+'s'}
