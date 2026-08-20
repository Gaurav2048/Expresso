import { Request, Response } from "express";
import catchAsync from "../lib/catchAsync.js";
import supabase from "../lib/supabase.js";
import { SUPABASE_TABLES } from "../constants.js";
import { generateKey } from "../lib/secret.js";
import { createUserToken, hashPassword, createApiToken } from "../services/auth.service.js";
import { User } from "../../global.js";

const apiLogin = catchAsync( async (req: Request, res: Response) => {
  const { apiKey, apiSecret } = req.body;

  if (!apiKey || !apiSecret) {
    return res.status(400).json({ error: "API key and secret are required" });
  }
    const { data: secret, error } = await supabase.from(SUPABASE_TABLES.SECRETS).select().eq('api_key', apiKey).eq('api_secret', apiSecret).single();
  
    if (error || !secret) {
        return res.status(401).json({ error: "Invalid API key or secret" });    
    }

    const token = createApiToken(secret.id);

    return res.status(200).json({
        token
    });

});

const apiRegister = catchAsync( async (req: Request, res: Response) => {    
    const orgId = req.user?.org_id;
    const { name } = req.body;
    if (!orgId) {
        return res.status(400).json({ error: "Organization ID is required" });
    }
    const {
        apiKey,
        apiSecret
    } = generateKey(32);

    const api = await supabase.from(SUPABASE_TABLES.SECRETS).insert([{ name, api_key: apiKey, api_secret: apiSecret,  org_id: orgId }]).select().single();
    return res.status(201).json(api);
});

const userLogin = catchAsync( async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const { data: user, error } = await supabase.from(SUPABASE_TABLES.USER).select().eq('email', email).single();

    if (error || !user) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    const isPasswordValid = await hashPassword(password) === user.password;
    if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = createUserToken(user.id, user.orgId);
    return res.status(200).json({
        user,
        token
    });
});

const userRegister = catchAsync( async (req: Request, res: Response) => {
    const { email, name, password, role } = req.body;
    const hashedPassword = await hashPassword(password)
    const userData: any = { email, name, password: hashedPassword }
    userData['role'] = role || 'admin';
    const { data: user, error } = await supabase.from(SUPABASE_TABLES.USER).insert([userData]).select().single();
    
    if (error) {
        return res.status(500).json({ error: error.message });
    }

    const token = createUserToken(user.id, user.orgId);
    return res.status(201).json({
        user,
        token
    });
});

const createOrganization = catchAsync( async (req: Request, res: Response) => { 

    const { name } = req.body;
    const user = req.user as User;
    console.log("User from request:", user);
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    } 

    const { data: dbUser, error: err } = await supabase.from(SUPABASE_TABLES.USER).select().eq('id', user.id).single();
    if (err) {
        return res.status(404).json({ error: err.message });
    }
    const { data: org, error } = await supabase.from(SUPABASE_TABLES.ORG).insert([{ name, owner: user.id }]).select().single();
    if (error) {
        return res.status(500).json({ error: "Failed to create organization" });
    }

    // Update the user's orgId
    const { data: updatedUser, error: updateError } = await supabase.from(SUPABASE_TABLES.USER).update({ org_id: org.id }).eq('id', user.id).select().single();
    if (updateError) {
        return res.status(500).json({ error: "Failed to update user with organization ID", message: updateError.message });
    }

    return res.status(201).json({
        organization: org,
        user: updatedUser
    });
});

const refreshUserToken = catchAsync( async (req: Request, res: Response) => {   
    const user = req.user as User;
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const token = createUserToken(user.id, user.org_id);
    return res.status(200).json({
        user: user,
        token
    });
});

export { apiLogin, apiRegister, userLogin, userRegister, createOrganization, refreshUserToken };
