// Appels du tableau de bord. Une session expirée ramène à l'écran de connexion.
export async function call<T = { ok: boolean }>(url: string, method = "GET", body?: unknown): Promise<T> {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(url, {
      method,
      cache: "no-store",
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: isForm ? (body as FormData) : body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Pas de connexion. Vérifiez votre réseau.");
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !url.endsWith("/login")) window.location.reload();
  if (!res.ok) throw new Error(data.error ?? "Une erreur est survenue.");
  return data as T;
}

/** Réduit l'image dans le navigateur avant l'envoi : plus rapide, et le site reste léger. */
export async function uploadImage(file: File, max: number): Promise<string> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Ce fichier n'est pas une image lisible.");
  }
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Impossible de préparer l'image.");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const toBlob = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.86));
  let blob = await toBlob("image/webp");
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/png");
  if (blob && blob.size > 1_400_000) blob = await toBlob("image/jpeg");
  if (!blob) throw new Error("Impossible de préparer l'image.");
  const form = new FormData();
  form.append("file", blob, "image");
  return (await call<{ src: string }>("/api/admin/media", "POST", form)).src;
}
