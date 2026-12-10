/* Mock test registry. Each ready test lives in tests/tNN.js and calls KMTests.register({...}). */
window.KMTests = (function(){
  const READY = [1,2,3];               // add a number here when tNN.js is written
  const TOTAL = 50;
  const cache = {};
  const pad = n => String(n).padStart(2,'0');
  function list(){
    return Array.from({length: TOTAL}, (_, i) => ({ id: i+1, code: 'KM-' + pad(i+1), ready: READY.includes(i+1) }));
  }
  function register(t){ cache[t.id] = t; }
  function load(id){
    id = +id;
    if(cache[id]) return Promise.resolve(cache[id]);
    if(!READY.includes(id)) return Promise.reject(new Error('This test is not published yet.'));
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = `tests/t${pad(id)}.js?v=1`;
      s.onload = () => cache[id] ? res(cache[id]) : rej(new Error('Test file did not register.'));
      s.onerror = () => rej(new Error('Could not load the test file.'));
      document.head.appendChild(s);
    });
  }
  return { list, load, register, READY, TOTAL, pad };
})();
