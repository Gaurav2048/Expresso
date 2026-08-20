import { Log } from "../../global.js";
import { SUPABASE_TABLES } from "../constants.js";
import supabase from "../lib/supabase.js";

const fetchIpInfo = async (ips: Array<string>) => {
    const response = await fetch("https://ipinfo.io/batch", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.IPINFO_TOKEN}`,
    },
    body: JSON.stringify(ips),
    });

    const data = await response.json();
    return data;
}


const insertLogs = async (logs: Array<Log>, org_id: string) => {

    const ips = logs.map(log => log.ip || '');

    const regions = await fetchIpInfo(ips);
    console.log("Fetched regions:", regions);

    const logWithRegions = logs.map((log, index) => ({
        ...log,
        org_id,
        country: regions[log.ip || '']?.country || 'Unknown',
    }));


    const { data, error } = await supabase.from(SUPABASE_TABLES.LOGS).insert(logWithRegions); 
    if (error) {
        console.error("Error inserting logs:", error);
    }
}

export default insertLogs;
