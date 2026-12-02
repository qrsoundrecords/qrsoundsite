import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { labelTexture } from "./labelTexture";
import { qrTexture } from "./qrTexture";

export type FaceKey = "front" | "right" | "back" | "left" | "top" | "bottom";

export interface Section {
  face: FaceKey;
  name: string;
  color: string;
  hint: string;
}

export const SECTIONS: Section[] = [
  { face: "front", name: "Home", color: "#b9bcc4", hint: "Enter" },
  { face: "right", name: "Releases", color: "#7d5cff", hint: "Catalogue" },
  { face: "back", name: "About", color: "#ff2b3a", hint: "Vision" },
  { face: "left", name: "Artists", color: "#ff2d8f", hint: "Roster" },
  { face: "top", name: "Contact", color: "#f2f0ec", hint: "Demo" },
  { face: "bottom", name: "Search", color: "#64e3ff", hint: "⌘K" },
];

/** Cabinet edge length — shared with the scene camera and CSS fallback. */
export const SIZE = 3.1;

/** Flat baffle plate on one wall (kept inside the rounded body edges). */
const PANEL = 2.8;

const FACE_DEFS: Record<FaceKey, { rotation: [number, number, number] }> = {
  front: { rotation: [0, 0, 0] },
  right: { rotation: [0, Math.PI / 2, 0] },
  back: { rotation: [0, Math.PI, 0] },
  left: { rotation: [0, -Math.PI / 2, 0] },
  top: { rotation: [-Math.PI / 2, 0, 0] },
  bottom: { rotation: [Math.PI / 2, 0, 0] },
};

/**
 * One wall of the speaker cabinet: dark baffle plate flooded with a QR-code
 * texture, the driver cone on top (section colour) and one glowing button
 * plate linking to the section's page. The whole wall is a hover/click target.
 *
 * Note: the wall offset lives in an INNER group — the outer group only
 * rotates, otherwise every wall would stack at the same point.
 */
function SpeakerFace({
  section,
  faceIndex,
  hovered,
  onHover,
  onSelect,
}: {
  section: Section;
  faceIndex: number;
  hovered: boolean;
  onHover: (face: FaceKey | null) => void;
  onSelect: (section: Section) => void;
}) {
  const def = FACE_DEFS[section.face];
  const qr = useMemo(() => qrTexture(faceIndex), [faceIndex]);
  const buttonMap = useMemo(() => labelTexture(section.name), [section.name]);

  const coneMat = useRef<THREE.MeshStandardMaterial>(null);
  const button = useRef<THREE.Group>(null);

  const lit = hovered;

  useFrame((_, dtRaw) => {
    const k = Math.min(1, dtRaw * 8);
    if (coneMat.current) {
      const target = lit ? 0.85 : 0.18;
      coneMat.current.emissiveIntensity += (target - coneMat.current.emissiveIntensity) * k;
    }
    if (button.current) {
      const target = lit ? 1.05 : 1;
      const s = button.current.scale.x + (target - button.current.scale.x) * k;
      button.current.scale.setScalar(s);
    }
  });

  const bind = {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHover(section.face);
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHover(null);
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelect(section);
    },
  };

  return (
    <group rotation={def.rotation}>
      <group position={[0, 0, SIZE / 2 + 0.004]} {...bind}>
        {/* colour frame glowing around the baffle */}
        <mesh position={[0, 0, -0.0015]}>
          <planeGeometry args={[PANEL + 0.05, PANEL + 0.05]} />
          <meshBasicMaterial color={section.color} transparent opacity={lit ? 0.6 : 0.16} />
        </mesh>

        {/* baffle plate — cabinet wall */}
        <mesh>
          <planeGeometry args={[PANEL, PANEL]} />
          <meshStandardMaterial color="#0e0e13" metalness={0.5} roughness={0.55} />
        </mesh>

        {/* QR-code texture flooding the whole face */}
        <mesh position={[0, 0, 0.003]}>
          <planeGeometry args={[PANEL * 0.94, PANEL * 0.94]} />
          <meshBasicMaterial
            map={qr}
            transparent
            depthWrite={false}
            color={lit ? "#ffffff" : section.color}
            opacity={lit ? 0.95 : 0.75}
          />
        </mesh>

        {/* ---------------------------------------------------------- */}
        {/* driver cone                                                  */}
        {/* ---------------------------------------------------------- */}
        <group position={[0, 0.18, 0]}>
          {/* rubber surround */}
          <mesh position={[0, 0, 0.26]}>
            <torusGeometry args={[0.68, 0.07, 12, 48]} />
            <meshStandardMaterial color="#17171d" metalness={0.25} roughness={0.75} />
          </mesh>
          {/* cone (wide opening faces the listener) */}
          <mesh position={[0, 0, 0.14]} rotation={[-Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.64, 0.26, 36, 1, true]} />
            <meshStandardMaterial
              ref={coneMat}
              color={section.color}
              emissive={section.color}
              emissiveIntensity={0.18}
              metalness={0.5}
              roughness={0.38}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* dust cap */}
          <mesh position={[0, 0, 0.03]}>
            <sphereGeometry args={[0.175, 24, 16]} />
            <meshStandardMaterial color="#26262f" metalness={0.9} roughness={0.26} />
          </mesh>
        </group>

        {/* ---------------------------------------------------------- */}
        {/* one link per wall — button plate                            */}
        {/* ---------------------------------------------------------- */}
        <group ref={button} position={[0, -1.06, 0.012]}>
          <mesh position={[0, 0, -0.004]}>
            <planeGeometry args={[1.6, 0.3]} />
            <meshBasicMaterial color="#0a0a0e" transparent opacity={0.92} />
          </mesh>
          <mesh>
            <planeGeometry args={[1.6, 0.3]} />
            <meshBasicMaterial
              map={buttonMap}
              transparent
              depthWrite={false}
              color={lit ? "#ffffff" : section.color}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default SpeakerFace;
