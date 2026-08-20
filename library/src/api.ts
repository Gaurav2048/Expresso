import state from "./state.js";
import { logUsage } from "./vitals.js";

const AUTH_API_KEY=""
const SEND_LOGS_API_KEY=""

const authenticate = async () => {
    const {
        apiKey,
        apiSecret
    } = state;
    if (!apiKey || !apiSecret) {
        return
    }
    return fetch(AUTH_API_KEY, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            apiKey,
            apiSecret,
        }),
    }).then((response) => response.json())
    .then((data) => {
        if (data && data.token) {
            state.token = data.token;
        } else {
            throw new Error("Authentication failed");
        }
    });
}

const sendLogs = async (data: any) => {
    if (!state.token) {
       await authenticate();
    }
    return fetch(SEND_LOGS_API_KEY, {
        method: "POST",
        headers: {
            "authorization": `Bearer ${state.token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });
}

const automateSendLogs = async () => {
    if (!state.token) {
        await authenticate();
    }
    setInterval(async () => {
        const usage = logUsage();
        if (state.logs.length > 0) {
            const logsToSend = [...state.logs];
            state.logs = [];
            await sendLogs({
                logs: logsToSend,
                usage
            });
        }
    }, state.logInterval); // Send logs every 60 seconds
}

export { authenticate, sendLogs, automateSendLogs };