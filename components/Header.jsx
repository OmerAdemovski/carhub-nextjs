import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link className="logo" href="/">
        CarHub
      </Link>

      <nav aria-label="Main navigation">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/#catalogue">Cars</Link>
        <Link href="/models">Server Models</Link>
        <Link href="/requests">Requests</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
