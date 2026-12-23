import Image from "next/image";
import { WhatsAppLink } from "@/components/WhatsApp";

export function Header() {
  return (
    <header>
      <div className="wrap bar">
        <a href="#top" className="brand">
          <Image src="/img/icon.png" alt="Hanan Apparels logo" width={250} height={405} priority />
          <span>
            Hanan<small>Apparels</small>
          </span>
        </a>
        <nav>
          <a href="#kaftans">Kaftans</a>
          <a href="#fabrics">Fabrics</a>
          <a href="#about">Why Hanan</a>
          <a href="#contact">Contact</a>
        </nav>
        <WhatsAppLink className="btn wa-general">Chat</WhatsAppLink>
      </div>
    </header>
  );
}
