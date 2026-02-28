import { ServerLink } from "@/components/ui/server-card";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import { getProductDetails, getProductsForSubcategory } from "@/lib/queries";

export async function generateMetadata(props: {
  params: Promise<{ product: string; category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { product: productParam } = await props.params;
  const urlDecodedProduct = decodeURIComponent(productParam);

  const product = await getProductDetails(urlDecodedProduct);

  if (!product) {
    return notFound();
  }

  return {
    openGraph: { title: product.name, description: product.description },
  };
}

export default async function Page(props: {
  params: Promise<{
    product: string;
    subcategory: string;
    category: string;
  }>;
}) {
  const { product, subcategory, category } = await props.params;
  const urlDecodedProduct = decodeURIComponent(product);
  const urlDecodedSubcategory = decodeURIComponent(subcategory);
  const [serverData, relatedUnshifted] = await Promise.all([
    getProductDetails(urlDecodedProduct),
    getProductsForSubcategory(urlDecodedSubcategory),
  ]);

  if (!serverData) {
    return notFound();
  }
  const currentProductIndex = relatedUnshifted.findIndex(
    (p) => p.slug === serverData.slug,
  );
  const related = [
    ...relatedUnshifted.slice(currentProductIndex + 1),
    ...relatedUnshifted.slice(0, currentProductIndex),
  ];

  return (
    <div className="container p-6">
      <div className="flex flex-col items-start gap-8 md:flex-row">
        {/* Server Icon/Image */}
        <div className="flex-shrink-0">
          <Image
            loading="eager"
            decoding="sync"
            src={
              serverData.image_url ?? "/placeholder.svg?height=128&width=128"
            }
            alt={`Icon for ${serverData.name}`}
            height={128}
            width={128}
            quality={80}
            className="h-32 w-32 rounded-xl border object-cover shadow-md"
          />
        </div>

        {/* Server Info */}
        <div className="flex-grow space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {serverData.name}
            </h1>
            <div className="mt-2 flex items-center gap-3">
              <span className="rounded bg-green-100 px-2 py-1 text-sm font-medium text-green-700">
                {serverData.online_players.toLocaleString()} Online
              </span>
              <span className="rounded bg-blue-100 px-2 py-1 text-sm font-medium text-blue-700">
                ver {serverData.version}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <p className="mb-1 text-sm font-semibold uppercase text-gray-500">
              Server IP Address
            </p>
            <div className="flex items-center gap-2">
              <code className="select-all rounded border border-gray-300 bg-white px-3 py-1 font-mono text-lg">
                {serverData.ip_address}
              </code>
              <span className="text-xs text-gray-400">
                (Click to copy is not implemented yet)
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-2 border-b pb-1 text-lg font-semibold text-gray-800">
              About {serverData.name}
            </h3>
            <p className="whitespace-pre-wrap leading-relaxed text-gray-700">
              {serverData.description}
            </p>
          </div>
        </div>
      </div>

      {/* Related Servers */}
      <div className="mt-12 border-t pt-12">
        {related.length > 0 && (
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            More {decodeURIComponent(category)} Servers
          </h2>
        )}
        <div className="flex flex-row flex-wrap gap-4">
          {related?.map((product) => (
            <ServerLink
              key={product.name}
              loading="lazy"
              category_slug={category}
              subcategory_slug={subcategory}
              server={product}
              imageUrl={product.image_url}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
