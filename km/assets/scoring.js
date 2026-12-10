/* Scoring helpers: raw score to band (widely used approximate conversion), answer matching, overall band rounding. */
window.KMScore = (function(){
  const LIS = [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
  const READ = [[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
  function band(raw, table){ for(const [min,b] of table){ if(raw>=min) return b; } return 0; }
  function norm(s){
    return String(s==null?'':s).toLowerCase()
      .replace(/[‘’]/g,"'").replace(/[“”"]/g,'')
      .replace(/[.,;:!?()]/g,' ').replace(/\s+/g,' ').trim()
      .replace(/^(a|an|the) /,'');
  }
  // Correct if the answer equals any accepted variant. Variants may use [optional words] in brackets.
  function expand(v){
    const m = v.match(/\[([^\]]+)\]/);
    if(!m) return [v];
    const a = v.replace(m[0], m[1]), b = v.replace(m[0], '');
    return expand(a).concat(expand(b));
  }
  function isRight(given, accepted){
    const g = norm(given);
    if(!g) return false;
    const list = Array.isArray(accepted)?accepted:[accepted];
    return list.some(v => expand(String(v)).some(x => norm(x) === g));
  }
  function overall(bands){
    const vals = bands.filter(b => typeof b === 'number');
    if(!vals.length) return null;
    const avg = vals.reduce((a,b)=>a+b,0)/vals.length;
    const whole = Math.floor(avg), frac = avg - whole;
    if(frac < 0.25) return whole;
    if(frac < 0.75) return whole + 0.5;
    return whole + 1;
  }
  function roundHalf(x){ return Math.round(x*2)/2; }
  const words = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g)||[]).length;
  return { listening: r=>band(r,LIS), reading: r=>band(r,READ), isRight, norm, overall, roundHalf, words, LIS, READ };
})();
