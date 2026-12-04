import type { Photo } from "@/data/worldCup2027";

// Background style for a hero section when a photo is available.
export function heroStyle(photo?: Photo): React.CSSProperties | undefined {
  if (!photo) return undefined;
  return {
    backgroundImage: `linear-gradient(90deg, rgba(3,15,64,0.88) 0%, rgba(3,15,64,0.62) 50%, rgba(3,15,64,0.2) 100%), url(${photo.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
}

export function PhotoCredit({ photo }: { photo?: Photo }) {
  if (!photo) return null;
  return (
    <p className="photo-credit">
      {photo.sourceUrl ? (
        <a href={photo.sourceUrl} target="_blank" rel="noopener">{photo.credit}</a>
      ) : (
        photo.credit
      )}
    </p>
  );
}
