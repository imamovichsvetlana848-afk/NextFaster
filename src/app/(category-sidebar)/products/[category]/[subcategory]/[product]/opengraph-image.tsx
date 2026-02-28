import { ImageResponse } from "next/og";
import { getProductDetails } from "@/lib/queries";

export const runtime = "edge";

export const alt = "Minecraft Server List";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image(props: {
  params: Promise<{
    product: string;
    subcategory: string;
    category: string;
  }>;
}) {
  const { product } = await props.params;
  const urlDecodedProduct = decodeURIComponent(product);
  const serverData = await getProductDetails(urlDecodedProduct);

  if (!serverData) {
    return new ImageResponse(
      (
        <div
          style={{
            fontSize: 48,
            background: "white",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Server Not Found
        </div>
      ),
      {
        ...size,
      },
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 48,
          background: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
            border: "2px solid #e5e7eb",
            borderRadius: "16px",
            background: "#f9fafb",
          }}
        >
          <img
            src={serverData.image_url || "https://ui-avatars.com/api/?name=MC"}
            alt="Server Icon"
            width={200}
            height={200}
            style={{ borderRadius: "16px", marginBottom: "20px" }}
          />
          <div
            style={{
              fontSize: 64,
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "10px",
            }}
          >
            {serverData.name}
          </div>
          <div style={{ fontSize: 32, color: "#6b7280", marginBottom: "10px" }}>
            {serverData.ip_address}
          </div>
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <div
              style={{
                padding: "10px 20px",
                background: "#dcfce7",
                color: "#166534",
                borderRadius: "8px",
                fontSize: 24,
              }}
            >
              {serverData.online_players.toLocaleString()} Online
            </div>
            <div
              style={{
                padding: "10px 20px",
                background: "#dbeafe",
                color: "#1e40af",
                borderRadius: "8px",
                fontSize: 24,
              }}
            >
              {serverData.version}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
