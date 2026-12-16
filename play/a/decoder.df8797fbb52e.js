// Use on engines without native Brotli streams. No third-party module runs in
// the game's document. The parent independently authenticates decoded bytes.
const decoder = import('https://cdn.jsdelivr.net/npm/brotli-dec-wasm@2.3.2/index.js')
  .then(pkg => pkg.default);
decoder.then(api => {
  if (typeof api.decompress !== 'function') throw Error('Missing decoder');
  self.postMessage({ready:true});
}).catch(()=>self.postMessage({error:'decoder'}));
self.onmessage = async event => {
  const {id,buffer} = event.data;
  try {
    const raw = (await decoder).decompress(new Uint8Array(buffer));
    self.postMessage({id,raw},[raw.buffer]);
  } catch { self.postMessage({id,error:'decompress'}); }
};
