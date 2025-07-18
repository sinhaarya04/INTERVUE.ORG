/* ──────────────  worker-emotion.js  ──────────────
   Dedicated Worker (classic, not "module")
   Loads the all-in-one build of face-api.js (bundles tfjs).
*/

/*  ☑ If you chose the local file:                   */
// importScripts('/vendor/face-api.min.js');

/*  ☑ If you prefer the CDN (comment the other one):  */
importScripts('https://unpkg.com/face-api.js@0.22.2/dist/face-api.min.js');

(async () => {
  // pick WebGL if available, else CPU
  try { await faceapi.tf.setBackend('webgl'); }
  catch { await faceapi.tf.setBackend('cpu'); }
  await faceapi.tf.ready();

  /* load only the nets you really use */
  await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
  await faceapi.nets.faceExpressionNet.loadFromUri('/models');

  const detOpts = new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.5 });

  self.onmessage = async ({ data }) => {
    try {
      const img  = await faceapi.fetchImage(data);            // dataURL → <img>
      const res  = await faceapi
                    .detectSingleFace(img, detOpts)
                    .withFaceExpressions();
      if (!res) return;                                       // no face visible
      self.postMessage(
        res.expressions.asSortedArray()[0].expression         // "happy", …
      );
    } catch (err) {
      self.postMessage({ error: err.message || err.toString() });
    }
  };
})(); 