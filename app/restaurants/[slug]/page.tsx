"use client";

import { useParams } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useUser } from "@/hooks/use-user";

export default function RestaurantDetailPage() {
  const params = useParams();
  const { user, isEmailConfirmed } = useUser();

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        user={user}
        isEmailConfirmed={isEmailConfirmed}
      />

      <main className="flex-1 p-8 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">
          {params.slug}
        </h1>

        <p className="text-gray-500">
          This is the restaurant page. Menu coming soon...
        </p>
      </main>

      <Footer />
    </div>
  );
}