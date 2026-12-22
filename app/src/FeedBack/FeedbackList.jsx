import { Localized } from "../i18n/Language";
import { MessageSquareQuote, Star } from "lucide-react";

const FeedbackCard = ({ item }) => {
  return (
    <Localized as="div" className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 shadow-[0_8px_24px_rgba(32,58,43,0.06)]">
      <Localized as="div" className="flex items-center gap-2 mb-4 text-[var(--color-accent)]">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={18}
            fill={i < (item.rating || 0) ? "currentColor" : "none"}
            strokeWidth={1.5}
          />
        ))}
      </Localized>

      <Localized as="div" className="flex items-start gap-3">
        <MessageSquareQuote className="text-[var(--color-accent)] mt-1" size={26} />
        <Localized as="div">
          <Localized as="p" translate="no" className="text-[var(--color-text)] leading-relaxed">{item.message}</Localized>
          <Localized as="span" translate="no" className="block mt-4 text-sm text-[var(--color-accent)] font-semibold">
            — {item.name}
          </Localized>
        </Localized>
      </Localized>
    </Localized>
  );
};

export default function FeedbackList({items}) {
  return <div className="grid gap-6">{items.map(item=><FeedbackCard key={item.id} item={item}/>)}</div>;
}
