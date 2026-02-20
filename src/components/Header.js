import Link from "next/link";

export default function Header() {
  const phone = "51999999999"; // cámbialo
  const text = encodeURIComponent("Hola, quisiera información.");
  const wa = `https://wa.me/${phone}?text=${text}`;

  return (
    <header className="w-full bg-white border-b">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">
          LOGO
        </Link>

        <nav className="flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className="hover:underline">INICIO</Link>
          <Link href="/productos" className="hover:underline">PRODUCTOS</Link>
          <Link href="/nosotros" className="hover:underline">NOSOTROS</Link>

          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            CONTACTAR
          </a>
        </nav>
      </div>
    </header>
  );
}