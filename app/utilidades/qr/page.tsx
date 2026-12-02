import QRCode from "qrcode";
import Image from "next/image";
import Link from "next/link";
import { QrCode } from "lucide-react";

export const metadata = {
  title: "Exhibidor de menú QR",
  description:
    "Vista previa del exhibidor de mesa y acceso directo al menú QR de ROMA.",
};

export default async function Page() {
  let target: URL | undefined;
  try {
    const u = new URL(process.env.ROMA_PUBLIC_URL ?? "");
    if (u.protocol === "https:" && !u.username && !u.password)
      target = new URL("/menu?source=qr", u.origin);
  } catch {}

  return (
    <div className="wrap page">
      <div className="detail-grid qr-split">
        <div className="qr-card qr-card-dark">
          <Image
            className="qr-art"
            width={104}
            height={104}
            src="/brand/roma-medallion.webp"
            alt="Medallón clásico ROMA 2012"
          />
          <p className="kicker">ROMA · Aromas y Sabores</p>
          <h1>Descubre nuestro menú.</h1>
          <p>Escanea el código y encuentra tu próximo favorito.</p>
          {target ? (
            <Image
              width={220}
              height={220}
              src={await QRCode.toDataURL(target.href)}
              alt="Código QR para abrir el menú de ROMA"
            />
          ) : (
            <div className="qr-placeholder">
              <QrCode size={48} aria-hidden="true" />
              <span>Vista previa del exhibidor</span>
              <small>QR pendiente de dominio autorizado (/menu?source=qr)</small>
            </div>
          )}
          <Link className="btn light" href="/menu?source=qr">
            Abrir menú de mesa
          </Link>
        </div>

        <div className="qr-context">
          <p className="kicker">Aplicación en mesa</p>
          <h2>Del hablador físico al menú móvil.</h2>
          <p>
            Diseñado en sintonía con los habladores de mesa en ROMA para lectura
            inmediata en terraza o salón, conectado directo al menú digital sin
            registros ni pantallas intermedias.
          </p>
          <p className="caption">
            El código QR funcional se genera automáticamente cuando se configura
            un dominio público autorizado (<code>ROMA_PUBLIC_URL</code>).
          </p>
        </div>
      </div>
    </div>
  );
}
