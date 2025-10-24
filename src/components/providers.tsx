"use client";

import { SessionContextProvider } from "@supabase/auth-helpers-react";
import { createClient } from "@supabase/supabase-js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useMemo, useState } from "react";

type ProvidersProps = {
  children: ReactNode;
};

const getSupabaseKeys = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.warn(
      "Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  return {
    url: url ?? "",
    key: key ?? ""
  };
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient());
  const supabaseConfig = getSupabaseKeys();

  const supabaseClient = useMemo(() => {
    const url =
      supabaseConfig.url || "http://localhost:54321"; // fallback for local prototyping
    const key = supabaseConfig.key || "public-anon-key";

    return createClient(url, key);
  }, [supabaseConfig]);

  return (
    <SessionContextProvider supabaseClient={supabaseClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </SessionContextProvider>
  );
}
