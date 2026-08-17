// Central API layer. Every network call goes through here so the rest of the
// app never touches fetch() directly — swap the backend without touching UI code.

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (networkErr) {
    throw { networkError: true, message: "Can't reach the server. Check your connection." };
  }

  let body = null;
  try {
    body = await res.json();
  } catch {
    // no JSON body
  }

  if (!res.ok) {
    throw { status: res.status, ...(body || {}), message: body?.error || "Request failed." };
  }
  return body;
}

export const api = {
  getServiceCentres: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();
    return request(`/service-centres${query ? `?${query}` : ""}`);
  },
  getServiceCentre: (id) => request(`/service-centres/${id}`),
  getServices: () => request(`/services`),
  createBooking: (payload) =>
    request(`/bookings`, { method: "POST", body: JSON.stringify(payload) }),
};
