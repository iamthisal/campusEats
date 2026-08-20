async function request(baseUrl, path, options = {}) {
  const token = localStorage.getItem("authToken");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `HTTP ${response.status}`);
  }

  if (response.status === 204) return null;

  return response.json();
}

export function createApiClient(baseUrl) {
  return {
    get(path) {
      return request(baseUrl, path);
    },
    post(path, body) {
      return request(baseUrl, path, {
        method: "POST",
        body: JSON.stringify(body),
      });
    },
    put(path, body) {
      return request(baseUrl, path, {
        method: "PUT",
        body: JSON.stringify(body),
      });
    },
    delete(path) {
      return request(baseUrl, path, {
        method: "DELETE",
      });
    },
  };
}
