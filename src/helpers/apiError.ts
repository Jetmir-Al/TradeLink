import { isAxiosError } from "axios";
import type { ApiProblemDetails } from "../config/api.types";

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
    if (!isAxiosError(error)) {
        return error instanceof Error && error.message ? error.message : fallback;
    }

    if (!error.response) {
        return error.message || fallback;
    }

    const data: unknown = error.response.data;

    if (typeof data === "string") {
        const firstLine = data.split("\n")[0]?.trim();
        return firstLine ? firstLine : fallback;
    }

    if (data && typeof data === "object") {
        const problem = data as ApiProblemDetails;
        const firstValidationError = problem.errors ? Object.values(problem.errors).flat()[0] : undefined;
        return firstValidationError ?? problem.detail ?? problem.title ?? fallback;
    }

    return fallback;
};
