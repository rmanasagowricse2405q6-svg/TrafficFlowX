import {Router} from 'express';
import {Violation} from '../models.js';
import {protect,allow,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',allow('police','admin'),asyncHandler(async(_req,res)=>res.json(await Violation.find().populate('reportedBy','name').sort({createdAt:-1}))));
router.post('/',asyncHandler(async(req,res)=>{const {type,description,vehicleNumber,location}=req.body;if(!type||!location||!Number.isFinite(Number(location.lat))||!Number.isFinite(Number(location.lng)))return res.status(400).json({message:'Violation type and valid coordinates are required'});const v=await Violation.create({type,description,vehicleNumber,location,reportedBy:req.user._id});req.app.get('io').emit('violation:new',v);res.status(201).json(v);}));
router.patch('/:id',allow('police','admin'),asyncHandler(async(req,res)=>{const v=await Violation.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true});if(!v)return res.status(404).json({message:'Violation not found'});res.json(v);}));
export default router;
