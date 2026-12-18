import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const userSchema = new Schema({
  name:{type:String,required:true,trim:true,maxLength:80},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true},
  role:{type:String,enum:['citizen','police','ambulance','admin'],default:'citizen'}
},{timestamps:true});
const incidentSchema = new Schema({
  title:{type:String,required:true,trim:true}, type:{type:String,enum:['Accident','Roadblock','Construction','Congestion','Diversion'],required:true},
  description:{type:String,default:''}, severity:{type:String,enum:['Low','Medium','High','Critical'],default:'Medium'},
  status:{type:String,enum:['Reported','Verified','In Progress','Resolved','Rejected'],default:'Reported'},
  location:{name:{type:String,default:'Hyderabad'},lat:{type:Number,required:true},lng:{type:Number,required:true}},
  reportedBy:{type:Schema.Types.ObjectId,ref:'User'}, assignedTo:{type:String,default:''}
},{timestamps:true});
const signalSchema = new Schema({
  name:String, location:{lat:Number,lng:Number}, lanes:{type:[{name:String,density:Number}],default:[]},
  cycleSeconds:{type:Number,default:90}, greenSeconds:{type:Number,default:30}, status:{type:String,default:'Normal'}
},{timestamps:true});
const emergencySchema = new Schema({
  vehicleId:{type:String,required:true}, operator:{type:Schema.Types.ObjectId,ref:'User'},
  ambulance:{lat:Number,lng:Number}, destination:{type:String,required:true},
  hospital:{type:Schema.Types.ObjectId,ref:'Hospital'}, status:{type:String,enum:['Requested','En Route','Corridor Active','Arrived','Cancelled'],default:'Requested'},
  route:{type:[{lat:Number,lng:Number}],default:[]}, signalsCleared:{type:Number,default:0}, notes:{type:String,default:''}
},{timestamps:true});
const hospitalSchema = new Schema({
  name:{type:String,required:true}, address:String, phone:String, type:{type:String,default:'Multi-speciality'},
  location:{lat:Number,lng:Number}, emergencyAvailable:{type:Boolean,default:true}
},{timestamps:true});
const violationSchema = new Schema({
  type:{type:String,required:true}, description:{type:String,default:''}, vehicleNumber:{type:String,default:''},
  location:{lat:Number,lng:Number,name:String}, status:{type:String,enum:['Submitted','Under Review','Action Taken','Dismissed'],default:'Submitted'},
  reportedBy:{type:Schema.Types.ObjectId,ref:'User'}
},{timestamps:true});
const notificationSchema = new Schema({
  user:{type:Schema.Types.ObjectId,ref:'User'}, title:String, message:String, kind:{type:String,default:'info'}, read:{type:Boolean,default:false}
},{timestamps:true});

export const User=model('User',userSchema);
export const Incident=model('Incident',incidentSchema);
export const Signal=model('Signal',signalSchema);
export const Emergency=model('Emergency',emergencySchema);
export const Hospital=model('Hospital',hospitalSchema);
export const Violation=model('Violation',violationSchema);
export const Notification=model('Notification',notificationSchema);
