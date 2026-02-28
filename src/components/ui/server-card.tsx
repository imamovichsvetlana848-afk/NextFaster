"use client";
import { Link } from "@/components/ui/link";
import NextImage from "next/image";
import { getImageProps } from "next/image";
import { Server } from "@/db/schema";
import { useEffect } from "react";

export function getServerLinkImageProps(imageUrl: string, serverName: string) {
  return getImageProps({
    width: 48,
    height: 48,
    quality: 65,
    src: imageUrl,
    alt: `A small picture of ${serverName}`,
  });
}

export function ServerLink(props: {
  imageUrl?: string | null;
  category_slug: string;
  subcategory_slug: string;
  loading: "eager" | "lazy";
  server: Server;
}) {
  const { category_slug, subcategory_slug, server, imageUrl } = props;

  const prefetchProps = getImageProps({
    height: 256,
    quality: 80,
    width: 256,
    src: imageUrl ?? "/placeholder.svg?height=64&width=64",
    alt: `A small picture of ${server.name}`,
  });

  useEffect(() => {
    try {
      const iprops = prefetchProps.props;
      const img = new Image();
      img.fetchPriority = "low";
      img.decoding = "async";
      if (iprops.sizes) img.sizes = iprops.sizes;
      if (iprops.srcSet) img.srcset = iprops.srcSet;
      if (iprops.src) img.src = iprops.src;
    } catch (e) {
      console.error("failed to preload", prefetchProps.props.src, e);
    }
  }, [prefetchProps]);

  return (
    <Link
      prefetch={true}
      className="group flex h-[130px] w-full flex-row border px-4 py-2 hover:bg-gray-100 sm:w-[350px]"
      href={`/products/${category_slug}/${subcategory_slug}/${server.slug}`}
    >
      <div className="py-2">
        <NextImage
          loading={props.loading}
          decoding="sync"
          src={imageUrl ?? "/placeholder.svg?height=48&width=48"}
          alt={`A small picture of ${server.name}`}
          width={64}
          height={64}
          quality={65}
          className="h-16 w-16 flex-shrink-0 rounded-md object-cover"
        />
      </div>
      <div className="px-3" />
      <div className="h-26 flex flex-grow flex-col items-start py-1">
        <div className="text-lg font-bold text-gray-800 group-hover:underline">
          {server.name}
        </div>
        <div className="mb-1 flex items-center gap-2 text-xs text-gray-500">
          <span className="rounded bg-green-100 px-1.5 py-0.5 text-green-800">
            {server.online_players.toLocaleString()} Playing
          </span>
          <span className="rounded bg-blue-100 px-1.5 py-0.5 text-blue-800">
            {server.version}
          </span>
        </div>
        <p className="line-clamp-2 text-xs text-gray-600">
          {server.description}
        </p>
      </div>
    </Link>
  );
}
