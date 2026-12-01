// Renders a Google Maps embed for a branch.
// Uses the branch's custom `mapEmbedUrl` if the admin set one (Google Maps > Share > Embed a
// map > copy the src="..." value), otherwise falls back to a keyless query-based embed built
// from the branch name + address — no Google Maps API key required either way.
export default function LocationMap({ branch, height = 320 }) {
  if (!branch) return null;

  const query = encodeURIComponent(`${branch.name} ${branch.address || "Nepal"}`);
  const src = branch.mapEmbedUrl || `https://maps.google.com/maps?q=${query}&output=embed`;

  return (
    <iframe
      title={`Map — ${branch.name}`}
      src={src}
      width="100%"
      height={height}
      style={{ border: 0, borderRadius: "10px" }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
