"use client";
import { Tag } from "lucide-react";
import { useOffers } from "@/lib/use-offers";
import { useT } from "@/lib/locale";
import { localizeOffer, localizeOffersTerms } from "@/lib/offers-shared";
import { OFFER_ICON } from "@/components/offer-icon";
import { RichText } from "@/components/RichText";
import OfferCard from "@/components/OfferCard";

// Used by both /special-offers and /zh/special-offers. On 中文 each offer shows
// its 繁中 text where the office has filled it in, otherwise the English.
export default function SpecialOffersList() {
  const { locale } = useT();
  const content = useOffers();
  const terms = localizeOffersTerms(content, locale);
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-xl grid sm:grid-cols-2 gap-6">
        {content.items.map((raw) => {
          const o = localizeOffer(raw, locale);
          const Icon = OFFER_ICON[o.icon] ?? Tag;
          return (
            <OfferCard
              key={o.id}
              icon={<Icon size={22} aria-hidden />}
              tag={o.tag}
              title={o.title}
              body={o.body}
              href={o.href}
              cta={o.cta}
              locale={locale}
            />
          );
        })}
      </div>
      {terms && (
        <p className="container-xl mt-8 text-[13px] text-ink-muted"><RichText text={terms} /></p>
      )}
    </section>
  );
}
