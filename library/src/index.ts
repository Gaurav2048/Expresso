import { automateSendLogs } from './api.js';
import ObserverMiddleware from './middleware.js';
import state from './state.js';

type InitializeOptions = {
    apiKey?: string;
    apiSecret?: string;
    logInterval?: number;
}

const initialize = ({
    apiKey,
    apiSecret,
    logInterval
}: InitializeOptions) => {
    state.apiKey = apiKey || state.apiKey;
    state.apiSecret = apiSecret || state.apiSecret;
    state.logInterval = logInterval || state.logInterval;

    if(apiKey && apiSecret) {
        try {
            automateSendLogs();
        } catch(e){}
    }

    return ObserverMiddleware;
}

export {
    initialize
}