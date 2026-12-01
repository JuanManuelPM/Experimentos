import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm';
import {readScores,pose,smooth,expressionPlan,canonical,limit} from './rig.mjs';
export async function createAvatar(container,url,{onProgress=()=>{}}={}){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;container.appendChild(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(29,1,.01,50);scene.add(new THREE.HemisphereLight(0xffffff,0x8b8998,2.0));
 const key=new THREE.DirectionalLight(0xfff1df,2.0);key.position.set(2,3,4);scene.add(key);const fill=new THREE.DirectionalLight(0xb7d7ff,.85);fill.position.set(-3,1,2);scene.add(fill);const rim=new THREE.DirectionalLight(0xf9dbff,1.35);rim.position.set(1,2,-3);scene.add(rim);
 const loader=new GLTFLoader();loader.setCrossOrigin('anonymous');loader.register(p=>new VRMLoaderPlugin(p));let vrm;
 try{const gltf=await loader.loadAsync(url,e=>{if(e.total)onProgress(e.loaded/e.total)});vrm=gltf.userData.vrm;if(!vrm)throw Error('El archivo no contiene un avatar VRM');VRMUtils.rotateVRM0(vrm);VRMUtils.removeUnnecessaryVertices(gltf.scene);VRMUtils.combineSkeletons(gltf.scene);vrm.scene.traverse(o=>{o.frustumCulled=false});scene.add(vrm.scene)}catch(e){renderer.dispose();renderer.domElement.remove();throw e}
 const h=vrm.humanoid,head=h.getNormalizedBoneNode('head'),neck=h.getNormalizedBoneNode('neck');const l=h.getNormalizedBoneNode('leftUpperArm'),r=h.getNormalizedBoneNode('rightUpperArm');if(l)l.rotation.z=-1.02;if(r)r.rotation.z=1.02;vrm.update(0);scene.updateMatrixWorld(true);
 const rawHead=h.getRawBoneNode('head'),anchor=rawHead?.getWorldPosition(new THREE.Vector3())||new THREE.Vector3(0,1.5,0);const box=new THREE.Box3().setFromObject(vrm.scene),height=Math.max(.5,box.max.y-box.min.y);const center=anchor.clone().add(new THREE.Vector3(0,-height*.10,0));const extent=height*.50;
 function resize(){const w=Math.max(1,container.clientWidth),hh=Math.max(1,container.clientHeight);renderer.setSize(w,hh,false);camera.aspect=w/hh;const vertical=extent*Math.max(1,1/camera.aspect*.82);const distance=vertical/2/Math.tan(THREE.MathUtils.degToRad(camera.fov/2));camera.position.set(center.x,center.y,center.z+distance);camera.lookAt(center);camera.updateProjectionMatrix()}
 const observer=new ResizeObserver(resize);observer.observe(container);resize();
 const manager=vrm.expressionManager,names=Object.keys(manager?.expressionMap||{}),map=new Map(names.map(n=>[canonical(n),n]));const morphs=[];vrm.scene.traverse(o=>{if(o.morphTargetDictionary&&o.morphTargetInfluences){const m=Object.entries(o.morphTargetDictionary).map(([name,index])=>({key:canonical(name),index}));morphs.push({mesh:o,bindings:m})}});
 const supported=new Set([...map.keys(),...morphs.flatMap(m=>m.bindings.map(b=>b.key))]);let values={},rot=[0,0,0],activeNames=new Set(),disposed=false,tracking=false;
 function update(result,dt,{playing=true,mouth=null}={}){if(disposed)return;tracking=!!result?.faceLandmarks?.length;const raw=tracking?readScores(result):{};if(mouth!==null)raw.jawopen=limit(mouth);if(playing){values=smooth(values,raw,dt);const p=tracking?pose(result):[0,0,0],a=1-Math.exp(-dt/.10);rot=rot.map((v,i)=>v+(p[i]-v)*a)}
 const plan=expressionPlan(names,values);for(const n of activeNames)if(!(n in plan.values))manager?.setValue(n,0);activeNames=new Set(Object.keys(plan.values));for(const [n,v] of Object.entries(plan.values))manager?.setValue(n,v);
 if(head)head.rotation.set(rot[0]*.72,rot[1]*.78,rot[2]*.78);if(neck)neck.rotation.set(rot[0]*.28,rot[1]*.22,rot[2]*.22);vrm.update(playing?Math.min(dt,.05):0);
 // Some Perfect Sync VRM0 models expose raw ARKit morph names rather than named VRM expressions.
 for(const {mesh,bindings} of morphs)for(const b of bindings)if(b.key in values&&!map.has(b.key))mesh.morphTargetInfluences[b.index]=limit(values[b.key]);
 renderer.render(scene,camera);return {tracking,matched:plan.matched,morphTargets:supported.size}
 }
 return {update,diagnostics:{expressions:names,morphTargets:[...supported],height},destroy(){if(disposed)return;disposed=true;observer.disconnect();VRMUtils.deepDispose(vrm.scene);renderer.dispose();renderer.domElement.remove()}}
}
