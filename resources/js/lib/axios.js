import axios from "axios";

const configuredBaseURL = (import.meta.env.VITE_API_URL || "").trim();
const isLocalhostURL = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(
  configuredBaseURL,
);

// Jangan pernah membawa URL localhost ke bundle production.
const baseURL =
  configuredBaseURL && !(import.meta.env.PROD && isLocalhostURL)
    ? configuredBaseURL.replace(/\/+$/, "")
    : "/api";

const api = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

const SPOOFED_METHODS = new Set(["put", "patch", "delete"]);

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const method = (config.method || "get").toLowerCase();

    if (SPOOFED_METHODS.has(method)) {
      const overrideMethod = method.toUpperCase();

      // InfinityFree memblokir PUT/PATCH/DELETE di level HTTP.
      // Kirim POST + dua mekanisme override yang dibaca Symfony/Laravel.
      config.method = "post";
      config.headers["X-HTTP-Method-Override"] = overrideMethod;

      if (config.params instanceof URLSearchParams) {
        config.params.set("_method", overrideMethod);
      } else {
        config.params = { ...(config.params || {}), _method: overrideMethod };
      }

      if (typeof FormData !== "undefined" && config.data instanceof FormData) {
        config.data.append("_method", overrideMethod);

        // Biarkan browser menetapkan boundary multipart sendiri.
        if (typeof config.headers.delete === "function") {
          config.headers.delete("Content-Type");
        } else {
          delete config.headers["Content-Type"];
        }
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
