import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {User,Incident,Hospital,Signal,Notification} from './src/models.js';
await mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/trafficflowx');
const users=[
 ['TrafficFlowX Admin','admin@trafficflowx.demo','Admin@123','admin'],
 ['Traffic Police','police@trafficflowx.demo','Police@123','police'],
 ['Ambulance Operator','ambulance@trafficflowx.demo','Ambulance@123','ambulance'],
 ['Demo Citizen','citizen@trafficflowx.demo','Citizen@123','citizen']
];
for(const [name,email,password,role] of users)await User.findOneAndUpdate({email},{name,email,password:await bcrypt.hash(password,12),role},{upsert:true});
if(await Hospital.countDocuments()===0)await Hospital.insertMany([
 {name:'Osmania General Hospital',address:'Afzalgunj, Hyderabad',phone:'040-24600146',location:{lat:17.3773,lng:78.4804}},
 {name:'Yashoda Hospitals, Somajiguda',address:'Raj Bhavan Road, Hyderabad',phone:'040-45674567',location:{lat:17.4239,lng:78.4583}},
 {name:'Apollo Hospitals, Jubilee Hills',address:'Jubilee Hills, Hyderabad',phone:'040-23607777',location:{lat:17.4156,lng:78.429} }
].filter(x=>Number.isFinite(x.location.lng)));
if(await Incident.countDocuments()===0)await Incident.insertMany([
 {title:'Slow traffic near Abids',type:'Congestion',severity:'Medium',status:'Verified',description:'Demo congestion report',location:{name:'Abids',lat:17.389,lng:78.476}},
 {title:'Minor collision near Lakdikapul',type:'Accident',severity:'High',status:'Reported',description:'Demo incident – verify on site',location:{name:'Lakdikapul',lat:17.400,lng:78.470}},
 {title:'Road work near Hitech City',type:'Construction',severity:'Low',status:'In Progress',location:{name:'Hitech City',lat:17.4435,lng:78.3772}}
]);
console.log('Seed complete. Demo accounts created.');
await mongoose.disconnect();
