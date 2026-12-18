import {Router} from 'express';
import {body,validationResult} from 'express-validator';
import {Incident,Notification} from '../models.js';
import {protect,allow,asyncHandler} from '../middleware.js';
const router=Router(); router.use(protect);
router.get('/',asyncHandler(async(req,res)=>{const {status,type}=req.query; const q={}; if(status)q.status=status;if(type)q.type=type;res.json(await Incident.find(q).populate('reportedBy','name').sort({createdAt:-1}).limit(300));}));
router.post('/',[body('title').trim().isLength({min:4,max:120}),body('type').isIn(['Accident','Roadblock','Construction','Congestion','Diversion']),body('location.lat').isFloat({min:-90,max:90}),body('location.lng').isFloat({min:-180,max:180})],asyncHandler(async(req,res)=>{
 const e=validationResult(req);if(!e.isEmpty())return res.status(400).json({message:'Provide a title, valid incident type and valid map coordinates'});
 const incident=await Incident.create({...req.body,reportedBy:req.user._id});
 await Notification.create({title:'New traffic incident',message:`${incident.type}: ${incident.title}`,kind:'warning'});
 req.app.get('io').emit('incident:new',incident);res.status(201).json(incident);
}));
router.patch('/:id',allow('police','admin'),asyncHandler(async(req,res)=>{
 const allowed=['status','severity','assignedTo','description'];const update={};for(const k of allowed)if(req.body[k]!==undefined)update[k]=req.body[k];
 const incident=await Incident.findByIdAndUpdate(req.params.id,update,{new:true,runValidators:true});if(!incident)return res.status(404).json({message:'Incident not found'});
 req.app.get('io').emit('incident:updated',incident);res.json(incident);
}));
router.delete('/:id',allow('admin'),asyncHandler(async(req,res)=>{const x=await Incident.findByIdAndDelete(req.params.id);if(!x)return res.status(404).json({message:'Incident not found'});res.json({message:'Incident deleted'});}));
export default router;
