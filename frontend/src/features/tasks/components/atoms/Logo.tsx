import Image from "next/image";

// tiré du PNG fourni : marges coupées, 96 px de haut pour rester net
export function Logo() {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={115}
      height={96}
      loading="eager"
      className="h-7 w-auto"
    />
  );
}
