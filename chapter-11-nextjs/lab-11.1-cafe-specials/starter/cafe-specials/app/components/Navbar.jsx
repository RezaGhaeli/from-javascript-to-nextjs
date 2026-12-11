import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark px-3" style={{ background: '#5b3a29' }}>
      <Link href="/" className="navbar-brand">
        Alex&apos;s Café
      </Link>
      <ul className="navbar-nav">
        {/* TODO Task 2: three links: Specials (/), Add a Special (/add), About (/about) */}
      </ul>
    </nav>
  );
}
