import { awinLinks } from "@/lib/booking";

/** Six Nations ticket + hospitality packages (Champions Travel via Awin). */
export default function HospitalityBox({ where }: { where?: string }) {
  return (
    <div className="notice" style={{ marginTop: 18 }}>
      <strong>Match tickets with hospitality{where ? ` at ${where}` : ""}:</strong> packages with a
      guaranteed seat, food and drinks for Six Nations 2027 matches, from Champions Travel (UK).{" "}
      <a className="btn btn-gold" style={{ marginTop: 10 }} href={awinLinks.championsSixNations} target="_blank" rel="sponsored noopener">
        Six Nations hospitality packages →
      </a>
      <div className="fine" style={{ marginTop: 6 }}>Affiliate link: T-RAZ may earn a commission at no extra cost to you.</div>
    </div>
  );
}
