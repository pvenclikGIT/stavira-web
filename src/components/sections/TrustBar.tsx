import { ShieldCheck, Clock, Handshake, Star, MessageCircle } from "lucide-react";

const signals = [
  { icon: ShieldCheck, text: "Pojištění odpovědnosti" },
  { icon: Star, text: "Písemná záruka na práce" },
  { icon: Clock, text: "Termíny vždy dodržujeme" },
  { icon: Handshake, text: "Čistota a pořádek na stavbě" },
  { icon: MessageCircle, text: "Odezva do 24 hodin" },
];

export function TrustBar() {
  return (
    <div
      className="bg-ink py-4"
      aria-label="Záruky a reference"
      role="complementary"
    >
      <div className="container-site">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {signals.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-2.5 text-white/65 text-sm font-medium"
            >
              <Icon size={15} className="text-accent shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
