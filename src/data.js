// const API_URL = "http://localhost:3000";

// export default async function request(path, options = {}) {
//   const method = options.method ?? "GET";
//   const body = options.body;

//   const response = await fetch(`${API_URL}${path}`, {
//     method: method,
//     headers: {
//       ...(body && { "Content-Type": "application/json" }),
//     },
//     body: body ? JSON.stringify(body) : undefined,
//   });

//   if (!response.ok) throw new Error(`Request failed: ${response.status}`);
//   return response.status === 204 ? null : response.json();
// }
