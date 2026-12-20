import axios from "axios";

const configuredBaseUrl: string = import.meta.env.VITE_TRADELINK_BACKEND ?? "";
const normalizedBaseUrl = configuredBaseUrl.replace(/\/+$/, "");

export const api = axios.create({
    baseURL: normalizedBaseUrl.endsWith("/api/v1") ? normalizedBaseUrl : `${normalizedBaseUrl}/api/v1`,
    withCredentials: true,
});
