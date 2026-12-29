const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://auto-measure-backend.onrender.com";

export async function analyzeMeasurement(blob, mode, refType = "card") {
  const formData = new FormData();
  formData.append("file", blob, "capture.jpg");
  formData.append("ref_type", refType);

  const res = await fetch(`${API_BASE}/measure/${mode}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Server returned an error.");
  }

  return res.json();
}
