import crypto from "node:crypto";

export const generateKey = (length: number) => {
    const apiKey = `ak_${crypto.randomBytes(24).toString("hex")}`;
    const apiSecret = crypto.randomBytes(48).toString("hex");

    return {
        apiKey,
        apiSecret,
    };
}

