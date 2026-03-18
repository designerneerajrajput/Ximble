import { useState, useCallback } from "react";

export const baseURL = import.meta.env.VITE_API_BASE_URL;
export const mainAppBaseUrl = import.meta.env.VITE_MAIN_APP_BASE_URL;

function useHttp(initialOptions) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendRequest = useCallback(
    async (overrideOptions = {}) => {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const { url, method, body, headers } = {
          ...initialOptions,
          ...overrideOptions,
        };

        const fetchOptions = {
          method: method || "GET",
          headers: {
            "Content-Type": "application/json",
            ...(headers || {}),
          },
        };

        if (body && fetchOptions.method !== "GET") {
          fetchOptions.body = JSON.stringify(body);
        }

        const response = await fetch(url, fetchOptions);

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            errorText || `HTTP error! Status: ${response.status}`
          );
        }

        let responseData;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          responseData = await response.json();
        } else {
          responseData = await response.text();
        }
        setData(responseData);
      } catch (err) {
        setError(
          err.response
            ? err.response.data.message
            : err.message || "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    },
    [initialOptions]
  );

  return { data, error, loading, sendRequest };
}

export default useHttp;
