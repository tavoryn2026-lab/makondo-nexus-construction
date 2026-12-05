import { Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { site } from "@/content/site";
import type { ContactChannel } from "@/types/content";
import { BreakableText } from "@/components/ui/BreakableText";

type ChannelKey = keyof typeof site.contact;

const icons: Record<ChannelKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  whatsapp: MessageSquareText,
  phone: Phone,
  email: Mail,
  address: MapPin,
};

/** Real contact details, as published by the company. The links work without JavaScript. */
export function ContactChannels({ title, intro }: { title: string; intro: string }) {
  const entries = Object.entries(site.contact) as [ChannelKey, ContactChannel][];
  return (
    <div className="rounded-xl border-t-2 glass border-t-lime-400 p-6 text-white sm:p-8">
      <h2 className="text-h3 font-semibold">{title}</h2>
      <p className="mt-3 text-sm text-steel-300">{intro}</p>
      <dl className="mt-8 space-y-6">
        {entries.map(([key, item]) => {
          const Icon = icons[key];
          const external = item.href?.startsWith("https://");
          return (
            <div key={key} className="relative pl-9">
              <dt className="font-mono text-xs tracking-widest text-steel-400 uppercase">
                <Icon aria-hidden="true" className="absolute top-0.5 left-0 size-5 text-lime-400" />
                {item.label}
              </dt>
              <dd className="mt-1 text-steel-300">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-10 items-center [overflow-wrap:anywhere] text-white underline decoration-lime-400 underline-offset-4 hover:text-lime-300"
                  >
                    <BreakableText text={item.value} />
                    {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
