import {Router} from 'express';
import {Emergency,Notification,Hospital} from '../models.js';
import {protect,allow,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',asyncHandler(async(_req,res)=>res.json(await Emergency.find().populate('hospital').populate('operator','name').sort({createdAt:-1}).limit(100))));
router.post('/',allow('ambulance','admin'),asyncHandler(async(req,res)=>{
 const {vehicleId,destination,ambulance,hospitalId,notes}=req.body;
 if(!vehicleId||!destination||!Number.isFinite(Number(ambulance?.lat))||!Number.isFinite(Number(ambulance?.lng)))return res.status(400).json({message:'Vehicle ID, destination and valid ambulance coordinates are required'});
 const hospital=hospitalId?await Hospital.findById(hospitalId):null;
 const e=await Emergency.create({vehicleId,destination,ambulance,operator:req.user._id,hospital:hospital?._id,status:'Requested',notes});
 await Notification.create({title:'Emergency corridor requested',message:`${vehicleId} → ${destination}`,kind:'emergency'});
 req.app.get('io').emit('emergency:new',e);res.status(201).json(e);
}));
router.patch('/:id/status',allow('ambulance','police','admin'),asyncHandler(async(req,res)=>{
 const valid=['Requested','En Route','Corridor Active','Arrived','Cancelled'];if(!valid.includes(req.body.status))return res.status(400).json({message:'Invalid emergency status'});
 const e=await Emergency.findById(req.params.id);if(!e)return res.status(404).json({message:'Emergency not found'});
 e.status=req.body.status;if(req.body.route)e.route=req.body.route;if(req.body.signalsCleared!==undefined)e.signalsCleared=req.body.signalsCleared;await e.save();
 if(req.body.status==='Corridor Active')await Notification.create({title:'Green corridor active',message:`Traffic priority enabled for ${e.vehicleId}`,kind:'emergency'});
 req.app.get('io').emit('emergency:updated',e);res.json(e);
}));
export default router;
