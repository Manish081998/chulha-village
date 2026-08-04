# Hero lantern model

The hero currently renders a **procedural** lantern (primitives only — see the
`TODO` block in `src/components/three/lantern.tsx`), so the site works with
zero assets. To swap in a real model:

1. Author or source a low-poly brass/clay oil lantern (or diya on an earthen
   base). Keep it under ~50k triangles — this renders on phones-that-qualify
   and low-power laptops.
2. Compress it with Draco:
   ```
   npx gltf-transform draco lantern-source.glb lantern.glb --method edgebreaker
   ```
3. Place the compressed file at `public/models/lantern.glb`.
4. Copy the Draco decoder files (`draco_decoder.js`, `draco_decoder.wasm`,
   `draco_wasm_wrapper.js`) from `three/examples/jsm/libs/draco/` into
   `public/draco/` — `useGLTF.setDecoderPath('/draco/')` in
   `src/components/three/lantern.tsx` already points there.
5. Uncomment the `useGLTF('/models/lantern.glb')` block in
   `src/components/three/lantern.tsx` and delete (or keep as a fallback) the
   procedural primitives below it.
6. Keep materials named/tagged so the existing point light (inside the lantern
   body, warm amber `#FFB25C`) still reads as the flame — reposition the
   `<pointLight>` in that file to match the new model's flame position.
