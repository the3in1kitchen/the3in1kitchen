'use strict';
// File properties only. Never interprets still images or detects cooking fidelity.
const {execFileSync}=require('node:child_process'),fs=require('node:fs'),crypto=require('node:crypto');
const file=process.argv[2];
if(!file || !fs.statSync(file).isFile())throw Error('Pass local final video file');
const p=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file],{encoding:'utf8',maxBuffer:2e6}));
const streams=p.streams.filter(s=>s.codec_type==='video'&&s.disposition?.attached_pic!==1);
if(streams.length!==1)throw Error('Exactly one video stream required');
const v=streams[0],[n,d]=v.avg_frame_rate.split('/').map(Number),fps=n/d,duration=Number(p.format.duration);
if(v.width!==1080||v.height!==1920||!Number.isFinite(fps)||fps<24||fps>60||duration<20||duration>45||!Number.isFinite(duration))throw Error('Expected 1080x1920, 24–60 fps, 20–45 seconds');
const hash=crypto.createHash('sha256'),stream=fs.createReadStream(file);
stream.on('data',chunk=>hash.update(chunk));stream.on('end',()=>console.log(JSON.stringify({mediaSha256:hash.digest('hex'),width:v.width,height:v.height,fps,durationSeconds:duration,technicalCheckOnly:true,motionAndRecipeRequireHumanReview:true},null,2)));
