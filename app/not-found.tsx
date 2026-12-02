import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap page">
      <p className="kicker">ROMA · 404</p>
      <h1>Parece que este sabor se nos escapó.</h1>
      <div className="actions">
        <Link className="btn" href="/">
          Volver al inicio
        </Link>
        <Link className="under" href="/menu">
          Explorar el menú
        </Link>
      </div>
    </div>
  );
}
