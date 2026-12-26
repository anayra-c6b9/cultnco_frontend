import { C_PATH, DOT } from "./LogoMotion/engine";

/** The "C." as SVG shapes. Use inside an <svg>; it is 282 wide and 225 high. */
export default function LogoMark({ dot = "var(--color-brand)" }) {
  return (
    <>
      <path d={C_PATH} fill="currentColor" />
      <circle cx={DOT.x} cy={DOT.y} r={DOT.r} fill={dot} />
    </>
  );
}
