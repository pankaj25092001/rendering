/*
Assignment (Problem): This page was originally SSR and fully implemented.
- All rendering and data fetching have been intentionally removed.
Your task:
1) Keep this page as SSR.
2) Fetch GET /api/concerts/{id} on the server using the provided `client`.
3) Render the header, venue info, price list, and a checkout link.
4) Avoid hydration issues (e.g., date formatting) and keep imports server-safe.
*/

// interface PageProps {
//   params: Promise<{ id: string }>;
// }

// export default async function ConcertDetailsPage({ params }: PageProps) {
//   const { id } = await params;
//   void id; // placeholder: implement server-side fetch and rendering here
//   return null; // Intentionally left blank for the assignment
// } 

// ✅ SSR (Server Component) Checkout Page
// app/concerts/[id]/checkout/page.tsx

import { client } from "@/lib/client";
import { ConcertHeader } from "@/components/concerts/ConcertHeader";
import { VenueInfo } from "@/components/venues/VenueInfo";
import { PriceList } from "@/components/concerts/PriceList";
import Link from "next/link";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
const { data, error } = await client.GET("/api/concerts", {
  params: { query: { limit: 100 } },
});

const concerts = data ?? [];
  return concerts.map((post) => ({
    id: String(post.id),
  }))
}

export default async function CheckoutPage({ params }: PageProps) {
  const { id } = await params;

 
  const { data, error } = await client.GET("/api/concerts/{id}", {
    params: { path: { id: Number(id) } },
  });

  if (error) return <div className="p-6">Failed to load</div>;
  if (!data) return <div className="p-6">Not found</div>;


  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      
      <ConcertHeader concert={data} />
      <VenueInfo concert={data} />
      <PriceList concert={data} />
      <div>
        <Link
          href={`/concerts/${id}/checkout`}
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}
