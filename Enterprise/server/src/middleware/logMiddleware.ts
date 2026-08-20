import jwt from "jsonwebtoken";
import supabase from "../lib/supabase.js";
import { SUPABASE_TABLES } from "../constants.js";

const logMiddleware = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Token missing" });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const { data: org, error  } = await supabase.from(SUPABASE_TABLES.SECRETS).select().eq("id", decoded.tokenId).single();
    if (error) {
      return res.status(401).json({ error: "Token expired or removed." });
    }
    
    req.org_id = org.org_id;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export default logMiddleware;