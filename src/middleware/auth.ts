import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const { TOKEN_SECRET } = process.env;

export interface AuthRequest extends Request {
  user?: { id: number; username: string };
}

export const verifyAuthToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const authorizationHeader = req.headers.authorization;
    const token = authorizationHeader?.split(' ')[1];
    
    if (!token) {
      throw new Error('No token provided');
    }

    const decoded = jwt.verify(token, TOKEN_SECRET as string) as { id: number; username: string };
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

export const createToken = (user: { id: number; username: string }): string => {
  return jwt.sign({ id: user.id, username: user.username }, TOKEN_SECRET as string, {
    expiresIn: '7d'
  });
};