"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { nav, business } from "@/data/business";
import { useShop } from "./store";
import { Dialog } from "./dialog";
import { Cart } from "./commerce";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Aromas y Sabores · ROMA Inicio">
      <Image
        src="/brand/roma-wordmark.png"
        width={120}
        height={24}
        alt="ROMA"
        priority
      />
      <span>Aromas y Sabores</span>
    </Link>
  );
}

export function Header() {
  const path = usePathname(),
    [mobile, setMobile] = useState(false),
    { lines, bag, setBag } = useShop();
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const links = nav.map(([name, url]) => (
    <Link
      key={url}
      href={url}
      aria-current={
        (url === "/" ? path === "/" : path.startsWith(url)) ? "page" : undefined
      }
      onClick={() => setMobile(false)}
    >
      {name}
    </Link>
  ));

  return (
    <header className="header">
      <div className="wrap bar">
        <Logo />
        <nav className="desktop" aria-label="Principal">
          {links}
        </nav>
        <div className="tools">
          <button
            type="button"
            className="icon bag"
            aria-label={"Bolsa de pedido, " + count + " artículos"}
            onClick={() => setBag(true)}
          >
            <ShoppingBag size={20} aria-hidden="true" />
            <span aria-live="polite">{count}</span>
          </button>
          <Link className="btn light desktop-order" href="/menu">
            Ordenar ahora
          </Link>
          <button
            type="button"
            className="icon mobile-menu"
            aria-label="Abrir menú de navegación"
            onClick={() => setMobile(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>
      {mobile && (
        <Dialog label="Navegación" close={() => setMobile(false)}>
          <nav className="mobile-links" aria-label="Menú móvil">
            {links}
          </nav>
          <div className="mobile-drawer-actions">
            <Link
              className="btn"
              href="/menu"
              onClick={() => setMobile(false)}
            >
              Ordenar ahora
            </Link>
            <Link
              className="under"
              href="/reservar"
              onClick={() => setMobile(false)}
            >
              Consultar reservación
            </Link>
          </div>
        </Dialog>
      )}
      {bag && (
        <Dialog label="Mi pedido" close={() => setBag(false)}>
          <Cart close={() => setBag(false)} />
        </Dialog>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Aromas y sabores que enriquecen el alma.</p>
            <p className="caption-light">Est. 2012 · San Martín de Hidalgo, Jalisco.</p>
          </div>
          <nav aria-label="Al pie de la página">
            {nav.map(([n, u]) => (
              <Link key={u} href={u}>
                {n}
              </Link>
            ))}
          </nav>
          <div>
            <strong>Visítanos</strong>
            <p>{business.address}</p>
            <div className="footer-links-stack">
              <a className="footer-touch-link" href={business.tel}>
                {business.phone}
              </a>
              <a
                className="footer-touch-link"
                href={business.directions}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar en Google Maps
              </a>
            </div>
          </div>
          <div>
            <strong>Horarios de referencia</strong>
            <p>
              Mar–Jue {business.hours[1][1]}
              <br />
              Vie–Sáb {business.hours[4][1]}
              <br />
              Dom {business.hours[6][1]} · Lun cerrado
            </p>
            <div className="footer-social">
              {business.social.map(([label, url]) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="footer-credit">
          Propuesta digital conceptual desarrollada por AB Studio.
        </p>
      </div>
    </footer>
  );
}
