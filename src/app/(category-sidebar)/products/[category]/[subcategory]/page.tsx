import { notFound } from "next/navigation";
import { ServerLink } from "@/components/ui/server-card";
import type { Metadata } from "next";
import {
  getProductsForSubcategory,
  getSubcategory,
  getSubcategoryProductCount,
} from "@/lib/queries";

export async function generateMetadata(props: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { subcategory: subcategoryParam } = await props.params;
  const urlDecodedCategory = decodeURIComponent(subcategoryParam);

  const [subcategory, rows] = await Promise.all([
    getSubcategory(urlDecodedCategory),
    getSubcategoryProductCount(urlDecodedCategory),
  ]);

  if (!subcategory) {
    return notFound();
  }

  const description = rows[0]?.count
    ? `Browse over ${rows[0]?.count} top Minecraft servers in ${subcategory.name}. Find the best IP addresses to play.`
    : undefined;

  return {
    openGraph: { title: subcategory.name, description },
  };
}

export default async function Page(props: {
  params: Promise<{
    subcategory: string;
    category: string;
  }>;
}) {
  const { subcategory, category } = await props.params;
  const urlDecodedSubcategory = decodeURIComponent(subcategory);
  const [products, countRes] = await Promise.all([
    getProductsForSubcategory(urlDecodedSubcategory),
    getSubcategoryProductCount(urlDecodedSubcategory),
  ]);

  if (!products) {
    return notFound();
  }

  const finalCount = countRes[0]?.count;

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-900">
          {finalCount > 0
            ? `${finalCount} ${finalCount === 1 ? "Server" : "Servers"} Found`
            : "No Servers Found"}
        </h1>
        <p className="mt-1 text-gray-500">
          Found in {decodeURIComponent(subcategory)}
        </p>
      </div>

      <div className="flex flex-row flex-wrap justify-start gap-4">
        {products.map((product) => (
          <ServerLink
            key={product.name}
            loading="eager"
            category_slug={category}
            subcategory_slug={subcategory}
            server={product}
            imageUrl={product.image_url}
          />
        ))}
      </div>
    </div>
  );
}
