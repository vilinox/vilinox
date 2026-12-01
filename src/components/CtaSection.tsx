import Link from "next/link";
import { Button } from "@/components/ui/button";
import TextLink from "@/components/TextLink";
import { getDictionary, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";

export default async function CtaSection({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const lang = await getLang();
  const { cta } = getDictionary(lang);
  return (
    <section className="bg-muted">
      <div className="container-x py-24 text-center md:py-32">
        <h2 className="headline">{title ?? cta.title}</h2>
        <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
          {description ?? cta.description}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Button asChild size="lg">
            <Link href={localizeHref(lang, "/about#contact")}>{cta.contact}</Link>
          </Button>
          <TextLink href={localizeHref(lang, "/solutions")}>{cta.browse}</TextLink>
        </div>
      </div>
    </section>
  );
}
