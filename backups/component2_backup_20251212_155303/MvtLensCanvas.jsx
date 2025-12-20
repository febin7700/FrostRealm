import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, LinearFilter, Vector2 } from "three";

function LensQuad({ imagePath = "/MVT.png", width = 0.06, strength = 0.07, aberration = 0.008, glow = 0.25 }) {
  const tex = useLoader(TextureLoader, imagePath);
  const matRef = useRef();

  useMemo(() => {
    tex.minFilter = LinearFilter;
    tex.magFilter = LinearFilter;
    tex.generateMipmaps = false;
  }, [tex]);

  const uniforms = useMemo(
    () => ({
      uTex: { value: tex },
      uTime: { value: 0 },
      uMouseX: { value: 0.5 },
      uResolution: { value: new Vector2(1, 1) },
      uWidth: { value: width },
      uStrength: { value: strength },
      uCA: { value: aberration },
      uGlow: { value: glow },
    }),
    [tex, width, strength, aberration, glow]
  );

  useFrame((state) => {
    const { clock, pointer, size } = state;
    if (!matRef.current) return;
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouseX.value = (pointer.x + 1) / 2; // 0..1
    uniforms.uResolution.value.set(size.width, size.height);
  });

  const vertex = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  const fragment = `
    precision highp float;
    uniform sampler2D uTex;
    uniform float uTime;
    uniform float uMouseX;
    uniform vec2 uResolution;
    uniform float uWidth;      // lens influence width (0..1)
    uniform float uStrength;   // max horizontal push
    uniform float uCA;         // chromatic aberration amount
    uniform float uGlow;       // glow strength around the line
    varying vec2 vUv;

    float lensFalloff(float d, float w) {
      // Narrow, high-contrast falloff to create a tight line
      float s = 1.0 - smoothstep(0.0, w, d);
      return clamp(s, 0.0, 1.0);
    }

    void main(){
      vec2 uv = vUv;
      float d = abs(uv.x - uMouseX);
      float s = lensFalloff(d, uWidth);
      float dir = sign(uMouseX - uv.x);
      float push = s * uStrength * dir; // horizontal push amount

      // Chromatic aberration intensifies closer to the line
      float caScale = mix(0.0, uCA, s);
      vec2 uvR = uv + vec2(push + caScale, 0.0);
      vec2 uvG = uv + vec2(push, 0.0);
      vec2 uvB = uv + vec2(push - caScale, 0.0);

      vec3 col;
      col.r = texture2D(uTex, uvR).r;
      col.g = texture2D(uTex, uvG).g;
      col.b = texture2D(uTex, uvB).b;

      // Specular-like vertical highlight centered on the line
      float highlight = exp(-pow(d / max(uWidth * 0.22, 0.001), 2.0));
      vec3 spec = vec3(0.95, 0.98, 1.0) * highlight * (0.35 + uGlow * 0.2);
      // Subtle dark core to mimic glass edge
      float core = exp(-pow(d / max(uWidth * 0.06, 0.001), 2.0));
      col *= 1.0 - core * 0.16;

      // Localized blur near the line to soften background shapes
      float blurAmt = s * 0.75; // stronger closer to the line
      if (blurAmt > 0.001) {
        vec2 px = vec2(1.0) / uResolution;
        vec3 b = vec3(0.0);
        b += texture2D(uTex, uv + vec2( px.x, 0.0)).rgb;
        b += texture2D(uTex, uv + vec2(-px.x, 0.0)).rgb;
        b += texture2D(uTex, uv + vec2(0.0,  px.y)).rgb;
        b += texture2D(uTex, uv + vec2(0.0, -px.y)).rgb;
        b *= 0.25;
        col = mix(col, b, clamp(blurAmt * 0.4, 0.0, 0.6));
      }
      col += spec;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} />
    </mesh>
  );
}

export default function MvtLensCanvas({ imagePath = "/MVT.png", width = 0.06, strength = 0.06, aberration = 0.005 }) {
  return (
    <Canvas orthographic dpr={[1, 2]} style={{ width: '100%', height: '100%' }}>
      <LensQuad imagePath={imagePath} width={width} strength={strength} aberration={aberration} />
    </Canvas>
  );
}
