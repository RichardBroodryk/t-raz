import { site } from "@/lib/site";

type Props = { title?: string; text?: string; href?: string; cta?: string };

// Every page points fans back to RAZ.
export default function RazBanner({
  title = "Hear the anthems before kick-off",
  text = "Sing along with every nation's anthem, follow the matchday build-up and relive rugby's greatest moments on Rugby Anthem Zone.",
  href = site.razUrl,
  cta = "Open Rugby Anthem Zone",
}: Props) {
  return (
    <div className="raz-banner">
      <div>
        <span className="eyebrow">From the makers of T-RAZ</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <a className="btn btn-gold" href={href}>
        {cta}
      </a>
    </div>
  );
}
