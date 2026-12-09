"use client";
import { Tag } from "lucide-react";
import { useOffers } from "@/lib/use-offers";
import { OFFER_ICON } from "@/components/offer-icon";
import { RichText } from "@/components/RichText";
import OfferCard from "@/components/OfferCard";

export default function SpecialOffersList() {
  const { items, terms } = useOffers();
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-xl grid sm:grid-cols-2 gap-6">
        {items.map((o) => {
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
              locale="en"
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
