import {Router} from 'express';
import {Hospital} from '../models.js';
import {protect,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',asyncHandler(async(_req,res)=>res.json(await Hospital.find().sort({name:1}))));
router.post('/',asyncHandler(async(req,res)=>{if(!['admin','police','ambulance'].includes(req.user.role))return res.status(403).json({message:'Not authorized'});const h=await Hospital.create(req.body);res.status(201).json(h);}));
export default router;
