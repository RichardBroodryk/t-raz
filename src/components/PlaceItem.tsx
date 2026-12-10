import type { ReactNode } from "react";
import type { PlacePhoto } from "@/data/placePhotos";

// A list card with an optional small photo on the left.
export default function PlaceItem({ photo, alt, children }: { photo?: PlacePhoto; alt: string; children: ReactNode }) {
  if (!photo) return <li>{children}</li>;
  return (
    <li className="place-item">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="place-thumb" src={photo.src} alt={alt} width={120} height={80} loading="lazy" title={photo.credit.startsWith("Photo") ? photo.credit : `Photo: ${photo.credit}`} />
      <div>{children}</div>
    </li>
  );
}

// Credits for every small photo used on a page (needed by the CC licences).
export function PlaceCredits({ items }: { items: { name: string; photo?: PlacePhoto }[] }) {
  const used = items.filter((i): i is { name: string; photo: PlacePhoto } => !!i.photo);
  if (!used.length) return null;
  return (
    <details className="place-credits">
      <summary>Photo credits</summary>
      <ul>
        {used.map(({ name, photo: p }) => (
          <li key={name}>
            {p.sourceUrl && p.license ? (
              <>
                {name}: <a href={p.sourceUrl} target="_blank" rel="noopener">{p.credit}</a>, Wikimedia Commons,{" "}
                <a href={p.license.url} target="_blank" rel="noopener license">{p.license.name}</a>
                {p.license.name.startsWith("Public") || p.license.name === "CC0" ? "" : " (cropped and resized)"}
              </>
            ) : (
              <>
                {name}: {p.credit}
              </>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
