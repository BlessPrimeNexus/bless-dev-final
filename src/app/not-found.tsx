import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-items-center px-6 text-center"><div><h1 className="serif text-6xl">404</h1><Link href="/" className="btn btn-dark mt-8">Bless Dev</Link></div></main>;
}
