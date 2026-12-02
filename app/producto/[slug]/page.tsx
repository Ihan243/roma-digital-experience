import { notFound } from "next/navigation";
import { products } from "@/data/menu";
import { ProductDetail } from "@/components/commerce";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () =>
  products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: products.find((p) => p.slug === slug)?.name ?? "Producto" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((item) => item.slug === slug);
  if (!p) notFound();
  return <ProductDetail product={p} />;
}
