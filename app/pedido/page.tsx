import { Cart } from "@/components/commerce";
export const metadata = { title: "Mi pedido" };
export default function Page() {
  return (
    <div className="wrap page narrow">
      <p className="kicker">Selección personal</p>
      <h1>Mi pedido.</h1>
      <Cart />
    </div>
  );
}
