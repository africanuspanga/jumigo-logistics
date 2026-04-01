import Link from "next/link";
import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/255784956595"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 animate-bounce items-center justify-center rounded-full transition hover:scale-110 md:h-14 md:w-14"
      aria-label="Chat on WhatsApp"
    >
      <Image
        src="/whatsapp.png"
        alt="WhatsApp"
        width={56}
        height={56}
        className="h-12 w-12 object-contain drop-shadow-lg md:h-14 md:w-14"
      />
    </Link>
  );
}
