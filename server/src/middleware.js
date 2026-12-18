import jwt from 'jsonwebtoken';
import { User } from './models.js';
export async function protect(req,res,next) {
  try {
    const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null;
    if (!token) return res.status(401).json({message:'Authentication required'});
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'development_only_secret');
    req.user = await User.findById(payload.id).select('-password');
    if (!req.user) return res.status(401).json({message:'User no longer exists'});
    next();
  } catch { return res.status(401).json({message:'Invalid or expired token'}); }
}
export const allow = (...roles) => (req,res,next) => roles.includes(req.user.role) ? next() : res.status(403).json({message:'You do not have permission for this action'});
export function asyncHandler(fn){return (req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);}
