import { getSession } from "next-auth/react";

export const getHeaders = async () => {
    const session = await getSession();

    return {
    "Content-Type": "application/json",
    token: session?.user?.token ?? null,
    };
};