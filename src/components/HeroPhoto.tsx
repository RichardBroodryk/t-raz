import type { Photo } from "@/data/worldCup2027";

// Background style for a hero section when a photo is available.
export function heroStyle(photo?: Photo, centered = false): React.CSSProperties | undefined {
  if (!photo) return undefined;
  const shade = centered
    ? "linear-gradient(rgba(3,15,64,0.78), rgba(3,15,64,0.72))"
    : "linear-gradient(90deg, rgba(3,15,64,0.88) 0%, rgba(3,15,64,0.62) 50%, rgba(3,15,64,0.2) 100%)";
  return {
    backgroundImage: `${shade}, url(${photo.src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
}

// Credit line. For CC BY / CC BY-SA photos this shows author, source,
// licence (linked) and any changes, as the licences require.
export function PhotoCredit({ photo }: { photo?: Photo }) {
  if (!photo) return null;
  return (
    <p className="photo-credit">
      {photo.sourceUrl ? (
        <a href={photo.sourceUrl} target="_blank" rel="noopener">
          {photo.credit}
        </a>
      ) : (
        photo.credit
      )}
      {photo.license && (
        <>
          {" · "}
          <a href={photo.license.url} target="_blank" rel="noopener license">
            {photo.license.name}
          </a>
        </>
      )}
      {photo.modified && <> · {photo.modified}</>}
    </p>
  );
}
