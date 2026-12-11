// Returns the visitor's country, as Vercel's edge network sees their IP.
// The site uses it to pick Portuguese or English on the first visit.
export default function handler(req, res) {
  const country = req.headers["x-vercel-ip-country"] || null;
  res.setHeader("Cache-Control", "private, no-store");
  res.status(200).json({ country });
}
