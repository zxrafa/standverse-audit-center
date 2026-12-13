import { notFound } from "next/navigation";
import { AUDIT_CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { CategoryId } from "@/types/audit";
import { CategoryDetailClient } from "@/components/CategoryDetailClient";

export function generateStaticParams() {
  return AUDIT_CATEGORIES.map((c) => ({ categoryId: c.id }));
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const category = CATEGORY_MAP[categoryId as CategoryId];
  if (!category) {
    notFound();
  }
  return <CategoryDetailClient categoryId={category.id} />;
}
