import { classics } from "./classics";
export const api = (import.meta.env.VITE_API_URL?.trim() || "/api").replace(/\/+$/, "");

async function read(path, signal) {
  const response = await fetch(api + path, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)].filter(Boolean))
  });
  if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("Catalogue unavailable");
  }
  return response.json();
}

export async function books(signal) {
  try {
    const result = await read("/get-books", signal);
    if (!Array.isArray(result)) throw new Error("Invalid catalogue");
    return result;
  } catch (err) {
    if (signal?.aborted) throw err;
    return classics;
  }
}

export async function loadBook({params, request}) {
  const classic = classics.find(b => b._id === params.id);
  if (classic && !new URL(request.url).pathname.startsWith("/admin/")) return classic;
  const book = await read("/book/" + encodeURIComponent(params.id), request.signal);
  if (!book?._id) throw new Error("Book unavailable");
  return book;
}

export async function changeInventory(path, method, data) {
  const { getAuth } = await import("firebase/auth");
  const user = getAuth().currentUser;
  if (!user) throw new Error("Sign in to manage books.");
  const token = await user.getIdToken();
  const response = await fetch(api + path, {
    method, headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Could not save changes.");
  return result;
}
