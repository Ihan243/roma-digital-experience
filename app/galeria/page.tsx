import { Gallery } from "@/components/gallery";
export const metadata = { title: "Galería" };
export default function Page() {
  return (
    <div className="wrap page">
      <p className="kicker">Archivo fotográfico</p>
      <h1>La galería ROMA.</h1>
      <Gallery />
    </div>
  );
}
