export default async function fetcher(...args) {
  if (typeof window !== "undefined") {
    const response = await fetch(...args, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (response.ok) {
      return { user: data ? data : {}, error: null };
    }

    const error = new Error(response.statusText);
    error.response = response;
    error.data = data;
    return { user: {}, error: error };
  }
}

export const fetchAuth = (url) =>
  fetch(url, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
  });
