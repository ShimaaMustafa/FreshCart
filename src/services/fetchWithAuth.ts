import { getHeaders } from "./getHeaders";

export const fetchWithAuth = async (
    url: string,
    options: RequestInit = {}
) => {
    const { token } = await getHeaders();

    return fetch(url, {
    ...options,
    headers: {
    ...options.headers,
    token: token ?? '',
    "Content-Type": "application/json",
    },
    });
};