"use client";

import { ErrorState, useErrorReference } from "@/components/ttg/error-state";

/** A fault inside one page. Header, footer and every other page keep working. */
export default function PageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const reference = useErrorReference(error);
  return (
    <ErrorState
      eyebrow="Error"
      title="This page did not load."
      body="The issue is contained to this page. The rest of the site is unaffected."
      reference={reference}
      onRetry={reset}
    />
  );
}
