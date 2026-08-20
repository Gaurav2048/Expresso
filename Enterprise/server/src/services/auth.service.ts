import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
const saltRounds = 10;


const hashPassword = async (password: string): Promise<string> => {
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
}

const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
}

const createUserToken = (userId: string, orgId: string): string => {
  const tokenPayload = {
    userId,
    orgId,
  };
  const token = jwt.sign(tokenPayload, process.env.JWT_SECRET!);
  return token;
}

const createApiToken = (tokenId: string): string => {
  const tokenPayload = {
    tokenId,
  };
  const token = jwt.sign(tokenPayload, process.env.JWT_SECRET!, { expiresIn: '1h' });
  return token;
}

export { hashPassword, comparePassword, createUserToken, createApiToken };


