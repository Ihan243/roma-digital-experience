import { notFound } from "next/navigation";
import { categories } from "@/data/menu";
import { MenuList } from "@/components/commerce";
type Props = { params: Promise<{ categoria: string }> };
export const generateStaticParams = () =>
  categories.map((c) => ({ categoria: c.slug }));
export async function generateMetadata({ params }: Props) {
  const { categoria } = await params;
  return {
    title: categories.find((c) => c.slug === categoria)?.name ?? "Menú",
  };
}
export default async function Page({ params }: Props) {
  const { categoria } = await params;
  if (!categories.some((c) => c.slug === categoria)) notFound();
  return <MenuList key={categoria} category={categoria} />;
}
