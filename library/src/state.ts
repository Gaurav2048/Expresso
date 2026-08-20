type Log = {
    method: string;
    url: string;
    time: number | null;
    params: Record<string, any>;
    query: Record<string, any>;
    body: Record<string, any>;
    error: any;
}

type stateType = {
    token: string | null;
    apiKey: string | null;
    apiSecret: string | null;
    logInterval: number;
    logs: Array<Log>;
}



const state:stateType = {
    token: null,
    apiKey: null,
    apiSecret: null,
    logInterval: 60000 * 5,
    logs: [],
}



export default state;