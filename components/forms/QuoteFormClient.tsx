"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "@/components/forms/QuoteForm";

export function QuoteFormClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? undefined;
  return <QuoteForm initialService={initialService} />;
}
