"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const t = useTranslations("errorPage");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-destructive/10">
        <AlertTriangle className="size-10 text-destructive" />
      </div>

      <p className="text-sm font-semibold uppercase tracking-widest text-destructive">
        {t("errorCode")}
      </p>

      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {t("title")}
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        {t("description")}
      </p>

      <Button onClick={reset} className="mt-8 gap-2 rounded-lg">
        <RefreshCw className="size-4" />
        {t("retry")}
      </Button>
    </main>
  );
}