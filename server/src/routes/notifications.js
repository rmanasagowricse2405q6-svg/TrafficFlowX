import {Router} from 'express';
import {Notification} from '../models.js';
import {protect,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',asyncHandler(async(req,res)=>res.json(await Notification.find({$or:[{user:req.user._id},{user:null}]}).sort({createdAt:-1}).limit(60))));
router.patch('/:id/read',asyncHandler(async(req,res)=>{const n=await Notification.findByIdAndUpdate(req.params.id,{read:true},{new:true});if(!n)return res.status(404).json({message:'Notification not found'});res.json(n);}));
export default router;
