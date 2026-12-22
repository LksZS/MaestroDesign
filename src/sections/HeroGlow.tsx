import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Camada WebGL do hero: fachos azuis verticais (com "bloom" aproximado) nas bordas
 * e halo central, em um único quad fullscreen com fragment shader.
 * Só é carregada (lazy) em desktop com WebGL e sem prefers-reduced-motion.
 * O fallback 2D (gradientes CSS) vive em Hero.tsx e permanece por baixo.
 *
 * ► Cor do facho: uniform uColor (padrão = azul elétrico #2F6BFF).
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uColor;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // facho vertical: cx = centro em x, w = largura
  float beam(vec2 uv, float cx, float w){
    float x = uv.x - cx - uMouse.x * 0.018;
    float core = exp(-pow(x / w, 2.0));
    float halo = exp(-pow(x / (w * 3.2), 2.0)) * 0.35;
    float stri = 0.75 + 0.5 * noise(vec2(uv.x * 55.0, uv.y * 2.5 - uTime * 0.35));
    float top = smoothstep(0.60, 0.46, uv.y);
    float fade = mix(0.25, 1.0, smoothstep(0.0, 0.5, uv.y));
    return (core * stri + halo) * top * fade;
  }

  void main(){
    vec2 uv = vUv;
    float pulse = 0.9 + 0.1 * sin(uTime * 0.8);
    float b = 0.0;
    b += beam(uv, 0.05, 0.030) * 1.0;
    b += beam(uv, 0.095, 0.010) * 0.6;
    b += beam(uv, 0.915, 0.030) * 1.0;
    b += beam(uv, 0.96, 0.012) * 0.7;
    b *= pulse;

    // pequeno brilho junto à legenda "design"
    vec2 d = (uv - vec2(0.84 + uMouse.x * 0.01, 0.46)) * vec2(1.0, 3.2);
    float spark = exp(-dot(d, d) * 120.0) * 0.55;

    // halo central suave
    vec2 c = (uv - vec2(0.5 + uMouse.x * 0.02, 0.52)) * vec2(1.0, 1.6);
    float halo = exp(-dot(c, c) * 7.0) * 0.12;

    float a = clamp(b + spark + halo, 0.0, 1.0);
    vec3 col = mix(uColor, vec3(0.72, 0.82, 1.0), pow(clamp(b, 0.0, 1.0), 3.0) * 0.8);
    gl_FragColor = vec4(col, a * 0.9);
  }
`;

function Quad({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      // valores sRGB do #2F6BFF aplicados direto (o shader não faz conversão de espaço de cor)
      uColor: { value: new THREE.Color().setRGB(0.184, 0.42, 1.0, THREE.LinearSRGBColorSpace) },
    }),
    [],
  );
  useFrame((_, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value += dt;
    u.uMouse.value.x += (mouse.current[0] - u.uMouse.value.x) * 0.06;
    u.uMouse.value.y += (mouse.current[1] - u.uMouse.value.y) * 0.06;
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroGlow({ active }: { active: boolean }) {
  const mouse = useRef<[number, number]>([0, 0]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <Canvas
      className="!absolute inset-0"
      style={{ pointerEvents: 'none' }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'} // pausa fora da viewport
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
    >
      <Quad mouse={mouse} />
    </Canvas>
  );
}
