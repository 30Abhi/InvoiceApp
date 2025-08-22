import { getAuth } from '@clerk/express';
import { Request, Response, NextFunction } from 'express';

export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const auth=getAuth(req)
    console.log("auth-->",auth);
    console.log("auth session -->",auth.sessionClaims);
    const userRole = auth.sessionClaims?.role as string;
    console.log("userRole",userRole)
    if (userRole !== role) {
       res.status(403).json({ 
        error: "Forbidden",
        message: "You do not have permission to access this resource." 
      });
      return;
    }
    next();

  };
};