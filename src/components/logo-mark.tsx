import Image from "next/image";

// Transparent logo mark (no background tile). Two tinted files, swapped with CSS only,
// so there is no JS, no state and no flash when the theme changes.
export default function LogoMark({ size = 28 }: { size?: number }) {
  const common = { width: size, height: size, style: { width: size, height: size } } as const;
  return (
    <>
      <Image src="/logo-mark-light.png" alt="Genrate Code" className="dark:hidden" priority {...common} />
      <Image src="/logo-mark-dark.png" alt="" aria-hidden="true" className="hidden dark:block" priority {...common} />
    </>
  );
}
