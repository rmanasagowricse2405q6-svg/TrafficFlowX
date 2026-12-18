import {Router} from 'express';
import {Signal} from '../models.js';
import {protect,allow,asyncHandler} from '../middleware.js';
const router=Router();router.use(protect);
router.get('/',asyncHandler(async(_req,res)=>res.json(await Signal.find().sort({name:1}))));
router.post('/seed-demo',allow('admin','police'),asyncHandler(async(req,res)=>{
 const data=[
 {name:'Abids Junction',location:{lat:17.389,lng:78.476},lanes:[{name:'North',density:76},{name:'South',density:38},{name:'East',density:62},{name:'West',density:25}]},
 {name:'Lakdikapul Junction',location:{lat:17.400,lng:78.470},lanes:[{name:'North',density:45},{name:'South',density:80},{name:'East',density:35},{name:'West',density:52}]},
 {name:'Hitech City Junction',location:{lat:17.4435,lng:78.3772},lanes:[{name:'North',density:88},{name:'South',density:54},{name:'East',density:30},{name:'West',density:65}]}
 ];
 for(const s of data)await Signal.findOneAndUpdate({name:s.name},s,{upsert:true,new:true,setDefaultsOnInsert:true});
 res.json(await Signal.find());
}));
router.patch('/:id/adaptive',allow('admin','police'),asyncHandler(async(req,res)=>{
 const signal=await Signal.findById(req.params.id);if(!signal)return res.status(404).json({message:'Signal not found'});
 const lanes=signal.lanes;const total=lanes.reduce((s,l)=>s+l.density,0)||1;const max=Math.max(...lanes.map(l=>l.density));
 signal.greenSeconds=Math.max(15,Math.min(90,Math.round(15+(max/100)*60)));signal.cycleSeconds=Math.max(60,signal.greenSeconds+30);signal.status='Adaptive';
 await signal.save();req.app.get('io').emit('signal:updated',signal);res.json({signal,calculation:`Green time adjusted to ${signal.greenSeconds}s based on peak lane density ${max}%`});
}));
export default router;
