import {Router} from 'express';
import {Incident,Emergency,Violation,Signal} from '../models.js';
import {protect,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',asyncHandler(async(req,res)=>{
 const [incidents,activeEmergencies,violations,signals,latest]=await Promise.all([
 Incident.countDocuments({status:{$nin:['Resolved','Rejected']}}),Emergency.countDocuments({status:{$in:['Requested','En Route','Corridor Active']}}),
 Violation.countDocuments({status:'Submitted'}),Signal.countDocuments(),Incident.find().sort({createdAt:-1}).limit(5)
 ]);
 const byType=await Incident.aggregate([{$group:{_id:'$type',count:{$sum:1}}}]);
 const byStatus=await Incident.aggregate([{$group:{_id:'$status',count:{$sum:1}}}]);
 res.json({stats:{incidents,activeEmergencies,violations,signals,totalIncidents:await Incident.countDocuments()},byType,byStatus,latest});
}));
export default router;
