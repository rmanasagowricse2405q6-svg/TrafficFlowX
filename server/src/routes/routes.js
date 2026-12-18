import {Router} from 'express';
import {protect} from '../middleware.js';
const router=Router();router.use(protect);
const graph={
 A:{B:4,C:2},B:{A:4,C:1,D:5,E:7},C:{A:2,B:1,D:8,E:10},D:{B:5,C:8,E:2,F:6},E:{B:7,C:10,D:2,F:3},F:{D:6,E:3}
};
const coords={A:{lat:17.385,lng:78.4867},B:{lat:17.392,lng:78.48},C:{lat:17.378,lng:78.478},D:{lat:17.4,lng:78.495},E:{lat:17.39,lng:78.505},F:{lat:17.405,lng:78.515}};
function dijkstra(start,end,blocked=[]){
 const dist={},prev={},unvisited=new Set(Object.keys(graph));Object.keys(graph).forEach(n=>dist[n]=Infinity);dist[start]=0;
 while(unvisited.size){let u=[...unvisited].reduce((a,b)=>dist[a]<dist[b]?a:b);unvisited.delete(u);if(u===end||dist[u]===Infinity)break;
 for(const [v,w] of Object.entries(graph[u])){if(!unvisited.has(v)||blocked.includes(`${u}-${v}`)||blocked.includes(`${v}-${u}`))continue;const alt=dist[u]+w;if(alt<dist[v]){dist[v]=alt;prev[v]=u;}}
 }
 if(!Number.isFinite(dist[end]))return null;const path=[];let cur=end;while(cur){path.unshift(cur);cur=prev[cur];}return {path,distance:dist[end]};
}
router.post('/plan',(req,res)=>{
 const {start='A',end='F',avoid=[]}=req.body;if(!graph[start]||!graph[end])return res.status(400).json({message:'Choose a valid demo start and destination'});
 const primary=dijkstra(start,end,avoid);if(!primary)return res.status(404).json({message:'No route found'});
 const alternate=dijkstra(start,end,[...avoid,...primary.path.slice(0,-1).map((n,i)=>`${n}-${primary.path[i+1]}`)]);
 const toPoints=p=>p.path.map(n=>({node:n,...coords[n]}));
 res.json({algorithm:'Dijkstra',route:toPoints(primary),distanceKm:primary.distance,estimatedMinutes:Math.round(primary.distance*3.2),alternate:alternate?{route:toPoints(alternate),distanceKm:alternate.distance,estimatedMinutes:Math.round(alternate.distance*3.2)}:null,graph});
});
export default router;
