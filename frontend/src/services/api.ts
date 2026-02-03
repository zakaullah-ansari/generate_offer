export async function generateOffer(data: Record<string, string>) {
  const response = await fetch("http://localhost:8000/generate-offer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to generate offer");
  }

  return await response.blob();
}
