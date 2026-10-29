import { useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";

export default function Loading() {
  const t = useTranslations("loadingPage");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
      <LoaderCircle className="size-10 animate-spin text-primary" />

      <div className="space-y-1 text-center">
        <h2 className="text-lg font-semibold tracking-tight">
          {t("title")}
        </h2>

        <p className="text-sm text-muted-foreground">
          {t("description")}
        </p>
      </div>
    </div>
  );
}