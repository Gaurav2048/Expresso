export interface User {
  id: string;
  email: string;
  name: string;
  org_id: string;
  password: string;
  role?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export interface Log {
    method: string;
    url: string;
    time: number | null;
    params: Record<string, any>;
    query: Record<string, any>;
    body: Record<string, any>;
    ip?: string;
    error?: string | null;
}