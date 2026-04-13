import { getSession } from "next-auth/react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const getHeaders = async () => {
    let session;
    if (typeof window === "undefined") {
        session = await getServerSession(authOptions);
    } else {
        session = await getSession();
    }

    return {
    "Content-Type": "application/json",
    token: session?.user?.token ?? null,
    };
};