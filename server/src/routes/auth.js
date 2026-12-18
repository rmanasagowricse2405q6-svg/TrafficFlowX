import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { User } from '../models.js';
import { protect, asyncHandler } from '../middleware.js';
const router=Router();
const tokenFor=(user)=>jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET||'development_only_secret',{expiresIn:'7d'});
const safe=(u)=>({_id:u._id,name:u.name,email:u.email,role:u.role});
router.post('/register',[body('name').trim().isLength({min:2,max:80}),body('email').isEmail(),body('password').isLength({min:8})],asyncHandler(async(req,res)=>{
 const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({message:'Enter a valid name, email and password (minimum 8 characters)'});
 const {name,email,password}=req.body;
 if(await User.findOne({email:email.toLowerCase()})) return res.status(409).json({message:'Email already registered'});
 const user=await User.create({name,email,password:await bcrypt.hash(password,12),role:'citizen'});
 res.status(201).json({token:tokenFor(user),user:safe(user)});
}));
router.post('/login',[body('email').isEmail(),body('password').notEmpty()],asyncHandler(async(req,res)=>{
 const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({message:'Enter a valid email and password'});
 const user=await User.findOne({email:req.body.email.toLowerCase()});
 if(!user || !(await bcrypt.compare(req.body.password,user.password))) return res.status(401).json({message:'Incorrect email or password'});
 res.json({token:tokenFor(user),user:safe(user)});
}));
router.get('/me',protect,(req,res)=>res.json({user:req.user}));
export default router;
