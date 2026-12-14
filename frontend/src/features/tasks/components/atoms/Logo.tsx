import Image from "next/image";

// logo de l'app, dans l'en-tête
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
