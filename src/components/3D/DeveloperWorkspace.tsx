import { MutableRefObject, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function drawMonitorCanvas(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  portraitImg?: HTMLImageElement | null
) {
  // Background IDE window
  ctx.fillStyle = '#0F131B';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top titlebar
  ctx.fillStyle = '#161B26';
  ctx.fillRect(0, 0, canvas.width, 46);
  ctx.fillStyle = '#252C3C';
  ctx.fillRect(0, 45, canvas.width, 1);

  // Window traffic dots
  const dots = ['#FF5F56', '#FFBD2E', '#27C93F'];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 22, 23, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = '#0F131B';
  ctx.fillRect(110, 8, 220, 38);
  ctx.fillStyle = '#4169E1';
  ctx.fillRect(110, 8, 220, 3);
  ctx.fillStyle = '#E6EDF3';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText('profile.preview', 142, 32);

  // Inactive tab
  ctx.fillStyle = '#7D8590';
  ctx.fillText('developer.ts', 360, 32);

  // Left Portrait Panel inside Monitor
  const px = 28;
  const py = 72;
  const pw = 392;
  const ph = 496;
  const pr = 18;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pr);
  ctx.clip();

  if (portraitImg && portraitImg.naturalWidth > 0) {
    // Object-cover crop anchored near the top so face/smile are framed nicely
    const imgRatio = portraitImg.naturalWidth / portraitImg.naturalHeight;
    const boxRatio = pw / ph;
    let drawW = pw;
    let drawH = ph;
    let drawX = px;
    let drawY = py;

    if (imgRatio > boxRatio) {
      drawH = ph;
      drawW = ph * imgRatio;
      drawX = px - (drawW - pw) / 2;
    } else {
      drawW = pw;
      drawH = pw / imgRatio;
      // Anchor slightly below top edge to keep head and shoulders balanced
      drawY = py - (drawH - ph) * 0.08;
    }

    ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);

    // Subtle bottom gradient scrim for caption legibility
    const scrim = ctx.createLinearGradient(0, py + ph - 120, 0, py + ph);
    scrim.addColorStop(0, 'rgba(15, 19, 27, 0)');
    scrim.addColorStop(1, 'rgba(15, 19, 27, 0.88)');
    ctx.fillStyle = scrim;
    ctx.fillRect(px, py + ph - 120, pw, 120);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Lokesh Pandey', px + 20, py + ph - 44);

    ctx.fillStyle = '#93C5FD';
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText('Frontend Developer', px + 20, py + ph - 20);

    // Live green indicator dot
    ctx.beginPath();
    ctx.arc(px + pw - 26, py + 26, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#27C93F';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.fillStyle = '#182030';
    ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = '#60A5FA';
    ctx.font = '700 44px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LP', px + pw / 2, py + ph / 2);
    ctx.textAlign = 'left';
  }
  ctx.restore();

  // Crisp border around portrait frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pr);
  ctx.stroke();

  // Right Code Panel
  const codeStartX = 450;
  ctx.fillStyle = '#1E2532';
  ctx.fillRect(436, 46, 1, canvas.height - 46);

  const lines: Array<Array<{ t: string; c: string }>> = [
    [
      { t: 'export const ', c: '#C678DD' },
      { t: 'developer ', c: '#61AFEF' },
      { t: '= {', c: '#E6EDF3' },
    ],
    [
      { t: '  name: ', c: '#E06C75' },
      { t: "'Lokesh Pandey'", c: '#98C379' },
      { t: ',', c: '#ABB2BF' },
    ],
    [
      { t: '  role: ', c: '#E06C75' },
      { t: "'Frontend Developer'", c: '#98C379' },
      { t: ',', c: '#ABB2BF' },
    ],
    [
      { t: '  location: ', c: '#E06C75' },
      { t: "'Uttarakhand, IN'", c: '#98C379' },
      { t: ',', c: '#ABB2BF' },
    ],
    [
      { t: '  focus: ', c: '#E06C75' },
      { t: "['Web', 'Tools', 'Android']", c: '#E5C07B' },
      { t: ',', c: '#ABB2BF' },
    ],
    [{ t: '};', c: '#E6EDF3' }],
    [{ t: '', c: '#ABB2BF' }],
    [
      { t: 'const ', c: '#C678DD' },
      { t: 'strengths ', c: '#61AFEF' },
      { t: '= [', c: '#E6EDF3' },
    ],
    [
      { t: "  'Hardworking'", c: '#98C379' },
      { t: ',', c: '#ABB2BF' },
    ],
    [
      { t: "  'Quick Learner'", c: '#98C379' },
      { t: ',', c: '#ABB2BF' },
    ],
    [{ t: '];', c: '#E6EDF3' }],
    [{ t: '', c: '#ABB2BF' }],
    [
      { t: '// Cricket • Music • Code', c: '#5C6370' },
    ],
  ];

  lines.forEach((tokens, idx) => {
    const y = 104 + idx * 31;
    ctx.font = '400 15px "JetBrains Mono", monospace';
    ctx.fillStyle = '#4B5563';
    ctx.fillText(String(idx + 1).padStart(2, ' '), codeStartX, y);

    let x = codeStartX + 38;
    ctx.font = '500 17px "JetBrains Mono", monospace';
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.c;
      ctx.fillText(tok.t, x, y);
      x += ctx.measureText(tok.t).width;
    });
  });

  // Mini bottom terminal strip
  ctx.fillStyle = '#0B0E14';
  ctx.fillRect(437, 504, canvas.width - 437, 96);
  ctx.fillStyle = '#1E2532';
  ctx.fillRect(437, 504, canvas.width - 437, 1);

  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillStyle = '#60A5FA';
  ctx.fillText('TERMINAL', 462, 534);
  ctx.fillStyle = '#27C93F';
  ctx.fillText('✓', 462, 566);
  ctx.fillStyle = '#C9D1D9';
  ctx.fillText('workspace active — welcome to my portfolio.', 484, 566);
}

function createCodeScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  drawMonitorCanvas(ctx, canvas, null);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawMonitorCanvas(ctx, canvas, img);
    texture.needsUpdate = true;
  };
  img.src = '/lokesh-monitor.jpg';

  return texture;
}

function createFloatingCardTexture(title: string, line1: string, line2: string, accent: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle accent bar
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 8, canvas.height);

  ctx.fillStyle = '#171717';
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(title, 34, 62);

  ctx.fillStyle = accent;
  ctx.font = '500 21px "JetBrains Mono", monospace';
  ctx.fillText(line1, 34, 126);

  ctx.fillStyle = '#5E5E5A';
  ctx.font = '400 20px "JetBrains Mono", monospace';
  ctx.fillText(line2, 34, 174);

  // Decorative status dot
  ctx.beginPath();
  ctx.arc(466, 52, 8, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createSymbolTexture(symbol: string, color: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.roundRect(14, 14, 132, 132, 32);
  ctx.fill();

  ctx.strokeStyle = 'rgba(229,229,223,0.9)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.font = '700 54px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 80, 84);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface WorkspaceProps {
  reducedMotion?: boolean;
  scrollProgressRef?: MutableRefObject<number>;
}

export function DeveloperWorkspace({ reducedMotion = false, scrollProgressRef }: WorkspaceProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const screenTexture = useMemo(() => createCodeScreenTexture(), []);
  const cardLeftTex = useMemo(
    () => createFloatingCardTexture('Build Pipeline', 'const app = create()', 'status: optimized ✓', '#4169E1'),
    []
  );
  const cardRightTex = useMemo(
    () => createFloatingCardTexture('Tech Stack', 'React • Node • Kotlin', 'TS • Python • SQL', '#6D6AE8'),
    []
  );
  const symBrackets = useMemo(() => createSymbolTexture('{ }', '#4169E1'), []);
  const symCode = useMemo(() => createSymbolTexture('</>', '#6D6AE8'), []);
  const symCmd = useMemo(() => createSymbolTexture('>_', '#171717'), []);

  useEffect(() => {
    return () => {
      screenTexture?.dispose();
      cardLeftTex?.dispose();
      cardRightTex?.dispose();
      symBrackets?.dispose();
      symCode?.dispose();
      symCmd?.dispose();
    };
  }, [screenTexture, cardLeftTex, cardRightTex, symBrackets, symCode, symCmd]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const damp = Math.min(delta * 4, 0.12);

    if (reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, -0.28, damp);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.08, damp);
      return;
    }

    const scrollProgress = scrollProgressRef?.current ?? 0;
    const targetY = -0.26 + pointer.x * 0.24 + Math.sin(t * 0.35) * 0.04;
    const targetX = 0.08 - pointer.y * 0.1 + scrollProgress * 0.18;
    const targetPosY = -0.45 + Math.sin(t * 0.5) * 0.03 - scrollProgress * 0.3;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, damp);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, damp);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, damp);
  });

  // Keycap rows for realistic minimalist mechanical keyboard
  const keyRows = useMemo(() => {
    const rows: Array<{ x: number; z: number; w: number }> = [];
    const rowConfigs = [
      { count: 12, z: -0.26, w: 0.11 },
      { count: 12, z: -0.12, w: 0.11 },
      { count: 11, z: 0.02, w: 0.12 },
      { count: 9, z: 0.16, w: 0.13 },
    ];
    rowConfigs.forEach((row) => {
      const gap = 0.025;
      const totalWidth = row.count * row.w + (row.count - 1) * gap;
      for (let i = 0; i < row.count; i++) {
        rows.push({
          x: -totalWidth / 2 + row.w / 2 + i * (row.w + gap),
          z: row.z,
          w: row.w,
        });
      }
    });
    return rows;
  }, []);

  return (
    <group>
      <group ref={groupRef} position={[0, -0.45, 0]} rotation={[0.08, -0.26, 0]}>
        {/* Desk Tabletop (Warm minimalist ash/oak) */}
        <RoundedBox args={[5.4, 0.14, 2.7]} radius={0.04} smoothness={4} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#E6DFD3" roughness={0.62} metalness={0.04} />
        </RoundedBox>

        {/* Desk Legs (Brushed matte aluminum) */}
        {[
          [-2.35, -0.82, -1.05],
          [2.35, -0.82, -1.05],
          [-2.35, -0.82, 1.05],
          [2.35, -0.82, 1.05],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} castShadow receiveShadow>
            <cylinderGeometry args={[0.055, 0.045, 1.52, 20]} />
            <meshStandardMaterial color="#2A2D34" roughness={0.4} metalness={0.7} />
          </mesh>
        ))}

        {/* Desk Mat (Soft charcoal wool felt) */}
        <RoundedBox args={[3.15, 0.018, 1.35]} radius={0.008} smoothness={2} position={[0.1, 0.08, 0.25]} receiveShadow>
          <meshStandardMaterial color="#2E323A" roughness={0.94} metalness={0.02} />
        </RoundedBox>

        {/* Monitor Stand Base */}
        <RoundedBox args={[0.92, 0.03, 0.62]} radius={0.012} smoothness={3} position={[0, 0.088, -0.58]} castShadow receiveShadow>
          <meshStandardMaterial color="#D5D8DC" roughness={0.28} metalness={0.85} />
        </RoundedBox>

        {/* Monitor Stand Neck */}
        <RoundedBox args={[0.24, 0.82, 0.05]} radius={0.015} smoothness={3} position={[0, 0.48, -0.68]} rotation={[-0.14, 0, 0]} castShadow>
          <meshStandardMaterial color="#CDD1D6" roughness={0.26} metalness={0.88} />
        </RoundedBox>

        {/* Monitor Chassis */}
        <group position={[0, 1.24, -0.44]}>
          {/* Aluminum Outer Frame */}
          <RoundedBox args={[2.86, 1.66, 0.09]} radius={0.045} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#D8DCE0" roughness={0.22} metalness={0.86} />
          </RoundedBox>
          {/* Dark Display Bezel */}
          <RoundedBox args={[2.76, 1.56, 0.02]} radius={0.02} smoothness={2} position={[0, 0, 0.042]}>
            <meshStandardMaterial color="#121418" roughness={0.2} metalness={0.4} />
          </RoundedBox>
          {/* Glowing Code Screen */}
          <mesh position={[0, 0, 0.054]}>
            <planeGeometry args={[2.62, 1.44]} />
            {screenTexture ? (
              <meshStandardMaterial
                map={screenTexture}
                emissiveMap={screenTexture}
                emissive="#FFFFFF"
                emissiveIntensity={0.42}
                roughness={0.18}
                metalness={0.05}
              />
            ) : (
              <meshStandardMaterial color="#0F131B" />
            )}
          </mesh>
          {/* Subtle emissive screen glow baked via emissiveIntensity */}
        </group>

        {/* Minimalist Mechanical Keyboard */}
        <group position={[-0.15, 0.11, 0.34]} rotation={[0.045, 0, 0]}>
          <RoundedBox args={[1.68, 0.06, 0.64]} radius={0.02} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial color="#D4D7DC" roughness={0.32} metalness={0.78} />
          </RoundedBox>
          {/* Keycaps (lightweight box geometry for smooth 60fps) */}
          {keyRows.map((k, idx) => (
            <mesh key={idx} position={[k.x, 0.045, k.z]}>
              <boxGeometry args={[k.w, 0.038, 0.095]} />
              <meshStandardMaterial color="#F6F6F2" roughness={0.55} metalness={0.05} />
            </mesh>
          ))}
          {/* Spacebar */}
          <mesh position={[0, 0.045, 0.25]}>
            <boxGeometry args={[0.78, 0.038, 0.095]} />
            <meshStandardMaterial color="#4169E1" roughness={0.45} metalness={0.1} />
          </mesh>
        </group>

        {/* Wireless Ergonomic Mouse */}
        <group position={[1.18, 0.105, 0.36]}>
          <RoundedBox args={[0.3, 0.095, 0.48]} radius={0.045} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#F5F5F2" roughness={0.28} metalness={0.08} />
          </RoundedBox>
          <mesh position={[0, 0.052, -0.09]}>
            <boxGeometry args={[0.025, 0.014, 0.09]} />
            <meshStandardMaterial color="#4169E1" roughness={0.4} metalness={0.4} />
          </mesh>
        </group>

        {/* Minimalist Ceramic Coffee Mug */}
        <group position={[-1.85, 0.28, 0.22]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.15, 0.36, 28]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.32} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.155, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.145, 24]} />
            <meshStandardMaterial color="#5C3D28" roughness={0.3} />
          </mesh>
          <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.09, 0.024, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.32} />
          </mesh>
        </group>

        {/* Studio Accent Lamp / Speaker Cube on Right */}
        <group position={[1.92, 0.34, -0.28]}>
          <RoundedBox args={[0.42, 0.56, 0.4]} radius={0.06} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#23262E" roughness={0.62} metalness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0.05, 0.205]}>
            <circleGeometry args={[0.13, 32]} />
            <meshStandardMaterial color="#3A3F4B" roughness={0.5} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.05, 0.212]}>
            <ringGeometry args={[0.115, 0.132, 32]} />
            <meshStandardMaterial color="#4169E1" emissive="#4169E1" emissiveIntensity={0.65} />
          </mesh>
        </group>

        {/* Floating Code Card - Left */}
        <Float speed={reducedMotion ? 0 : 1.7} rotationIntensity={0.14} floatIntensity={0.22}>
          <group position={[-2.05, 1.56, -0.02]} rotation={[0.04, 0.36, -0.03]}>
            <RoundedBox args={[1.38, 0.68, 0.04]} radius={0.03} smoothness={3} castShadow>
              <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.05} />
            </RoundedBox>
            <mesh position={[0, 0, 0.022]}>
              <planeGeometry args={[1.34, 0.64]} />
              {cardLeftTex && <meshBasicMaterial map={cardLeftTex} />}
            </mesh>
          </group>
        </Float>

        {/* Floating Tech Card - Right */}
        <Float speed={reducedMotion ? 0 : 1.45} rotationIntensity={0.12} floatIntensity={0.24}>
          <group position={[2.02, 1.72, 0.06]} rotation={[-0.03, -0.34, 0.025]}>
            <RoundedBox args={[1.34, 0.66, 0.04]} radius={0.03} smoothness={3} castShadow>
              <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.05} />
            </RoundedBox>
            <mesh position={[0, 0, 0.022]}>
              <planeGeometry args={[1.3, 0.62]} />
              {cardRightTex && <meshBasicMaterial map={cardRightTex} />}
            </mesh>
          </group>
        </Float>

        {/* Floating Programming Symbols */}
        <Float speed={reducedMotion ? 0 : 2.1} rotationIntensity={0.25} floatIntensity={0.3}>
          <mesh position={[-1.48, 2.38, -0.45]} rotation={[0, 0.25, 0.08]}>
            <planeGeometry args={[0.42, 0.42]} />
            {symBrackets && <meshBasicMaterial map={symBrackets} transparent />}
          </mesh>
        </Float>

        <Float speed={reducedMotion ? 0 : 1.9} rotationIntensity={0.22} floatIntensity={0.28}>
          <mesh position={[1.45, 2.48, -0.5]} rotation={[0, -0.25, -0.06]}>
            <planeGeometry args={[0.42, 0.42]} />
            {symCode && <meshBasicMaterial map={symCode} transparent />}
          </mesh>
        </Float>

        <Float speed={reducedMotion ? 0 : 2.3} rotationIntensity={0.2} floatIntensity={0.22}>
          <mesh position={[0.15, 2.52, -0.68]} rotation={[0, 0.1, 0.04]}>
            <planeGeometry args={[0.36, 0.36]} />
            {symCmd && <meshBasicMaterial map={symCmd} transparent />}
          </mesh>
        </Float>
      </group>

      {/* Soft grounded shadow under the workspace (baked once for smooth 60fps) */}
      <ContactShadows
        position={[0, -2.02, 0]}
        opacity={0.28}
        scale={11}
        blur={2.4}
        far={5}
        resolution={256}
        frames={1}
        color="#171717"
      />
    </group>
  );
}
