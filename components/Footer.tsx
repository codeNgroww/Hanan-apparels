import Image from "next/image";

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Image src="/img/logo.png" alt="Hanan Apparels" width={391} height={633} style={{ width: "auto" }} />
        <p>© {new Date().getFullYear()} Hanan Apparels · Kaftans, matching sets and fabrics for women</p>
      </div>
    </footer>
  );
}
