(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function _d(){const i=[],e=[{id:"L+",label:"L+ 24V",role:"dc24"},{id:"M",label:"M 0V",role:"dc0"},{id:"1M",label:"1M (DI COM)",role:"com"},{id:"I0.0",label:"I0.0",role:"di",plcAddr:"I0.0"},{id:"I0.1",label:"I0.1",role:"di",plcAddr:"I0.1"},{id:"I0.2",label:"I0.2",role:"di",plcAddr:"I0.2"},{id:"I0.3",label:"I0.3",role:"di",plcAddr:"I0.3"},{id:"I0.4",label:"I0.4",role:"di",plcAddr:"I0.4"},{id:"I0.5",label:"I0.5",role:"di",plcAddr:"I0.5"},{id:"I0.6",label:"I0.6",role:"di",plcAddr:"I0.6"},{id:"I0.7",label:"I0.7",role:"di",plcAddr:"I0.7"},{id:"I1.0",label:"I1.0",role:"di",plcAddr:"I1.0"},{id:"I1.1",label:"I1.1",role:"di",plcAddr:"I1.1"}],t=96;e.forEach((o,r)=>{const a=-t/2+r*t/(e.length-1);i.push({id:o.id,label:o.label,rx:Number(a.toFixed(1)),ry:45,rz:62,side:"top",role:o.role,plcAddr:o.plcAddr})});const n=[{id:"3L+",label:"3L+ (DQ 24V)",role:"dc24"},{id:"3M",label:"3M (DQ 0V)",role:"dc0"},{id:"Q0.0",label:"Q0.0",role:"dq",plcAddr:"Q0.0"},{id:"Q0.1",label:"Q0.1",role:"dq",plcAddr:"Q0.1"},{id:"Q0.2",label:"Q0.2",role:"dq",plcAddr:"Q0.2"},{id:"Q0.3",label:"Q0.3",role:"dq",plcAddr:"Q0.3"},{id:"Q0.4",label:"Q0.4",role:"dq",plcAddr:"Q0.4"},{id:"Q0.5",label:"Q0.5",role:"dq",plcAddr:"Q0.5"},{id:"Q0.6",label:"Q0.6",role:"dq",plcAddr:"Q0.6"},{id:"Q0.7",label:"Q0.7",role:"dq",plcAddr:"Q0.7"},{id:"Q1.0",label:"Q1.0",role:"dq",plcAddr:"Q1.0"},{id:"Q1.1",label:"Q1.1",role:"dq",plcAddr:"Q1.1"}],s=94;return n.forEach((o,r)=>{const a=-s/2+r*s/(n.length-1);i.push({id:o.id,label:o.label,rx:Number(a.toFixed(1)),ry:-45,rz:62,side:"bottom",role:o.role,plcAddr:o.plcAddr})}),i}function yd(){const i=[],e=["1M","I2.0","I2.1","I2.2","I2.3","I2.4","I2.5"];e.forEach((n,s)=>{const o=-17+s*34/(e.length-1);i.push({id:n,label:n,rx:Number(o.toFixed(1)),ry:45,rz:62,side:"top",role:n==="1M"?"com":"di",plcAddr:n==="1M"?void 0:n})});const t=["3L+","Q2.0","Q2.1","Q2.2","Q2.3","Q2.4","Q2.5"];return t.forEach((n,s)=>{const o=-17+s*34/(t.length-1);i.push({id:n,label:n,rx:Number(o.toFixed(1)),ry:-45,rz:62,side:"bottom",role:n==="3L+"?"dc24":"dq",plcAddr:n==="3L+"?void 0:n})}),i}function Ts(i,e,t,n,s,o){const r=[],a=Math.round(e/2-5),l=-a,c=Math.round(t*.82),h=[{id:o.pos,label:`${o.pos} (24V+)`,role:"dc24"},{id:o.neg,label:`${o.neg} (0V)`,role:"dc0"},{id:o.diCom,label:`${o.diCom} (DI公共)`,role:"com"},...n.map((p,v)=>({id:p,label:p,role:"di",plcAddr:`I${Math.floor(v/8)}.${v%8}`}))],f=i-14;h.forEach((p,v)=>{const m=-f/2+v*f/Math.max(1,h.length-1);r.push({id:p.id,label:p.label,rx:Number(m.toFixed(1)),ry:a,rz:c,side:"top",role:p.role,plcAddr:p.plcAddr})});const u=[{id:o.dqPwr,label:`${o.dqPwr} (DQ公共+)`,role:"dc24"},...s.map((p,v)=>({id:p,label:p,role:"dq",plcAddr:`Q${Math.floor(v/8)}.${v%8}`}))],d=i-16;return u.forEach((p,v)=>{const m=-d/2+v*d/Math.max(1,u.length-1);r.push({id:p.id,label:p.label,rx:Number(m.toFixed(1)),ry:l,rz:c,side:"bottom",role:p.role,plcAddr:p.plcAddr})}),r}function bd(i,e){const t=[],n=e-10;for(let s=1;s<=i;s++){const o=-n/2+(s-1)*n/(i-1);t.push({id:`${s}A`,label:`X:${s} 上`,rx:Number(o.toFixed(1)),ry:21,rz:38,side:"top",role:"general"}),t.push({id:`${s}B`,label:`X:${s} 下`,rx:Number(o.toFixed(1)),ry:-21,rz:38,side:"bottom",role:"general"})}return t}function xd(i){const e=[];for(let t=1;t<=i;t++)e.push({from:`${t}A`,to:`${t}B`,kind:"passthrough"});return e}const Sd=[{model:"NSX100F",brand:"Schneider",series:"ComPacT NSX",category:"mccb",nameZh:"塑壳总断路器 3P 100A",description:"施耐德 ComPacT NSX100F 3P 进线总断路器（上口默认带 L/N 电源）",widthMm:95,heightMm:140,depthMm:78,mount:"plate",bodyColor:"#1f262e",accentColor:"#10b981",defaultTagPrefix:"QF",isMainsSupply:!0,terminals:[{id:"1",label:"1 (L进)",rx:-28,ry:66,rz:58,side:"top",role:"ac_l"},{id:"3",label:"3 (N进)",rx:0,ry:66,rz:58,side:"top",role:"ac_n"},{id:"5",label:"5 (PE)",rx:28,ry:66,rz:58,side:"top",role:"pe"},{id:"2",label:"2 (L出)",rx:-28,ry:-66,rz:58,side:"bottom",role:"ac_l"},{id:"4",label:"4 (N出)",rx:0,ry:-66,rz:58,side:"bottom",role:"ac_n"},{id:"6",label:"6 (PE)",rx:28,ry:-66,rz:58,side:"bottom",role:"pe"}],poles:[{from:"1",to:"2",kind:"breaker"},{from:"3",to:"4",kind:"breaker"},{from:"5",to:"6",kind:"passthrough"}]},{model:"iC65N-2P-C10A",brand:"Schneider",series:"Acti9 iC65N",category:"mcb",nameZh:"2P 微型断路器 C10A",description:"施耐德 Acti9 iC65N 2P C10A，适用于电源及 AC220V 控制回路保护",widthMm:36,heightMm:85,depthMm:68,mount:"rail",bodyColor:"#eef2f6",accentColor:"#16a34a",defaultTagPrefix:"QF",terminals:[{id:"1",label:"1 (L进)",rx:-9,ry:40,rz:48,side:"top",role:"ac_l"},{id:"3",label:"3 (N进)",rx:9,ry:40,rz:48,side:"top",role:"ac_n"},{id:"2",label:"2 (L出)",rx:-9,ry:-40,rz:48,side:"bottom",role:"ac_l"},{id:"4",label:"4 (N出)",rx:9,ry:-40,rz:48,side:"bottom",role:"ac_n"}],poles:[{from:"1",to:"2",kind:"breaker"},{from:"3",to:"4",kind:"breaker"}]},{model:"iC65N-3P-C16A",brand:"Schneider",series:"Acti9 iC65N",category:"mcb",nameZh:"3P 微型断路器 C16A",description:"施耐德 Acti9 iC65N 3P C16A，主电机回路断路器",widthMm:54,heightMm:85,depthMm:68,mount:"rail",bodyColor:"#eef2f6",accentColor:"#16a34a",defaultTagPrefix:"QF",terminals:[{id:"1",label:"1 (L1)",rx:-18,ry:40,rz:48,side:"top",role:"ac_l"},{id:"3",label:"3 (L2)",rx:0,ry:40,rz:48,side:"top",role:"ac_l"},{id:"5",label:"5 (L3)",rx:18,ry:40,rz:48,side:"top",role:"ac_l"},{id:"2",label:"2 (T1)",rx:-18,ry:-40,rz:48,side:"bottom",role:"ac_l"},{id:"4",label:"4 (T2)",rx:0,ry:-40,rz:48,side:"bottom",role:"ac_l"},{id:"6",label:"6 (T3)",rx:18,ry:-40,rz:48,side:"bottom",role:"ac_l"}],poles:[{from:"1",to:"2",kind:"breaker"},{from:"3",to:"4",kind:"breaker"},{from:"5",to:"6",kind:"breaker"}]},{model:"iC65N-1P-C6A",brand:"Schneider",series:"Acti9 iC65N",category:"mcb",nameZh:"1P 微型断路器 C6A",description:"施耐德 Acti9 iC65N 1P C6A，适用于 DC24V 支路保护",widthMm:18,heightMm:85,depthMm:68,mount:"rail",bodyColor:"#eef2f6",accentColor:"#16a34a",defaultTagPrefix:"QF",terminals:[{id:"1",label:"1 (进)",rx:0,ry:40,rz:48,side:"top",role:"dc24"},{id:"2",label:"2 (出)",rx:0,ry:-40,rz:48,side:"bottom",role:"dc24"}],poles:[{from:"1",to:"2",kind:"breaker"}]},{model:"NDR-240-24",brand:"Mean Well",series:"NDR",category:"psu",nameZh:"导轨开关电源 24VDC 10A",description:"明纬 NDR-240-24，输入 AC100-240V (L/N/PE)，输出 DC24V 10A (+V/-V)",widthMm:63,heightMm:125,depthMm:95,mount:"rail",bodyColor:"#cfd6de",accentColor:"#0284c7",defaultTagPrefix:"PS",psuAC:["L","N"],psuDC:{pos:["+V1","+V2"],neg:["-V1","-V2"]},terminals:[{id:"+V1",label:"+V (24V+)",rx:-18,ry:56,rz:82,side:"top",role:"dc24"},{id:"+V2",label:"+V (24V+)",rx:-6,ry:56,rz:82,side:"top",role:"dc24"},{id:"-V1",label:"-V (0V)",rx:6,ry:56,rz:82,side:"top",role:"dc0"},{id:"-V2",label:"-V (0V)",rx:18,ry:56,rz:82,side:"top",role:"dc0"},{id:"L",label:"L (AC进)",rx:-14,ry:-56,rz:82,side:"bottom",role:"ac_l"},{id:"N",label:"N (AC零)",rx:0,ry:-56,rz:82,side:"bottom",role:"ac_n"},{id:"PE",label:"PE (接地)",rx:14,ry:-56,rz:82,side:"bottom",role:"pe"}]},{model:"NDR-120-24",brand:"Mean Well",series:"NDR",category:"psu",nameZh:"导轨开关电源 24VDC 5A (120W)",description:"明纬 NDR-120-24，紧凑 40mm 宽，输出 DC24V 5A",widthMm:40,heightMm:125,depthMm:95,mount:"rail",bodyColor:"#cfd6de",accentColor:"#0284c7",defaultTagPrefix:"PS",psuAC:["L","N"],psuDC:{pos:["+V1","+V2"],neg:["-V1","-V2"]},terminals:[{id:"+V1",label:"+V (24V+)",rx:-12,ry:56,rz:82,side:"top",role:"dc24"},{id:"+V2",label:"+V (24V+)",rx:-4,ry:56,rz:82,side:"top",role:"dc24"},{id:"-V1",label:"-V (0V)",rx:4,ry:56,rz:82,side:"top",role:"dc0"},{id:"-V2",label:"-V (0V)",rx:12,ry:56,rz:82,side:"top",role:"dc0"},{id:"L",label:"L (AC进)",rx:-10,ry:-56,rz:82,side:"bottom",role:"ac_l"},{id:"N",label:"N (AC零)",rx:0,ry:-56,rz:82,side:"bottom",role:"ac_n"},{id:"PE",label:"PE (接地)",rx:10,ry:-56,rz:82,side:"bottom",role:"pe"}]},{model:"NDR-480-24",brand:"Mean Well",series:"NDR",category:"psu",nameZh:"导轨开关电源 24VDC 20A (480W)",description:"明纬 NDR-480-24，85.5mm 宽大功率电源，输出 DC24V 20A",widthMm:85.5,heightMm:125,depthMm:112,mount:"rail",bodyColor:"#cfd6de",accentColor:"#0284c7",defaultTagPrefix:"PS",psuAC:["L","N"],psuDC:{pos:["+V1","+V2"],neg:["-V1","-V2"]},terminals:[{id:"+V1",label:"+V (24V+)",rx:-24,ry:56,rz:96,side:"top",role:"dc24"},{id:"+V2",label:"+V (24V+)",rx:-8,ry:56,rz:96,side:"top",role:"dc24"},{id:"-V1",label:"-V (0V)",rx:8,ry:56,rz:96,side:"top",role:"dc0"},{id:"-V2",label:"-V (0V)",rx:24,ry:56,rz:96,side:"top",role:"dc0"},{id:"L",label:"L (AC进)",rx:-20,ry:-56,rz:96,side:"bottom",role:"ac_l"},{id:"N",label:"N (AC零)",rx:0,ry:-56,rz:96,side:"bottom",role:"ac_n"},{id:"PE",label:"PE (接地)",rx:20,ry:-56,rz:96,side:"bottom",role:"pe"}]},{model:"FX5U-32MT/ES",brand:"Mitsubishi",series:"MELSEC iQ-F",category:"plc",nameZh:"三菱 FX5U-32MT/ES PLC (16DI/16DQ)",description:"三菱 iQ-F 系列 150×90×83mm，八进制 X0~X17 输入 / Y0~Y17 输出，内置以太网与高速定位",widthMm:150,heightMm:90,depthMm:83,mount:"rail",bodyColor:"#2c333e",accentColor:"#dc2626",defaultTagPrefix:"A",plcPower:{pos:"24V+",neg:"0V"},plcDiCom:"S/S",plcDqPower:"COM0",terminals:Ts(150,90,83,["X0","X1","X2","X3","X4","X5","X6","X7","X10","X11"],["Y0","Y1","Y2","Y3","Y4","Y5","Y6","Y7"],{pos:"24V+",neg:"0V",diCom:"S/S",dqPwr:"COM0"})},{model:"FX3U-32MT/ES-A",brand:"Mitsubishi",series:"MELSEC-F",category:"plc",nameZh:"三菱 FX3U-32MT/ES-A PLC (16DI/16DQ)",description:"三菱经典 FX3U 系列 150×90×86mm，八进制 X0~X17 / Y0~Y17",widthMm:150,heightMm:90,depthMm:86,mount:"rail",bodyColor:"#363f4a",accentColor:"#dc2626",defaultTagPrefix:"A",plcPower:{pos:"24V+",neg:"0V"},plcDiCom:"S/S",plcDqPower:"COM0",terminals:Ts(150,90,86,["X0","X1","X2","X3","X4","X5","X6","X7","X10","X11"],["Y0","Y1","Y2","Y3","Y4","Y5","Y6","Y7"],{pos:"24V+",neg:"0V",diCom:"S/S",dqPwr:"COM0"})},{model:"Easy521-0808TN",brand:"Inovance",series:"Easy500",category:"plc",nameZh:"汇川 Easy521-0808TN 小型中型PLC",description:"汇川 Easy521 系列 92×100×85mm，支持 EtherCAT 总线，本体 8DI (X0~X7) / 8DQ (Y0~Y7)",widthMm:92,heightMm:100,depthMm:85,mount:"rail",bodyColor:"#e2e8f0",accentColor:"#f97316",defaultTagPrefix:"A",plcPower:{pos:"24V+",neg:"0V"},plcDiCom:"SS",plcDqPower:"COM",terminals:Ts(92,100,85,["X0","X1","X2","X3","X4","X5","X6","X7"],["Y0","Y1","Y2","Y3","Y4","Y5","Y6","Y7"],{pos:"24V+",neg:"0V",diCom:"SS",dqPwr:"COM"})},{model:"H5U-1614MTD-A8",brand:"Inovance",series:"H5U",category:"plc",nameZh:"汇川 H5U-1614MTD 运动控制PLC",description:"汇川 H5U 系列 120×100×88mm，本体 16DI / 14DQ，EtherCAT 多轴运控",widthMm:120,heightMm:100,depthMm:88,mount:"rail",bodyColor:"#dde3eb",accentColor:"#f97316",defaultTagPrefix:"A",plcPower:{pos:"24V+",neg:"0V"},plcDiCom:"SS",plcDqPower:"COM",terminals:Ts(120,100,88,["X0","X1","X2","X3","X4","X5","X6","X7","X8","X9"],["Y0","Y1","Y2","Y3","Y4","Y5","Y6","Y7"],{pos:"24V+",neg:"0V",diCom:"SS",dqPwr:"COM"})},{model:"VFD-0.75kW",brand:"Inovance",series:"MD200/MD290",category:"vfd",nameZh:"紧凑型变频器 0.4~1.5kW",description:"真实尺寸 72×145×135mm，上口 R/S/T (或L/N) 进线，下口 U/V/W/PE 接电机",widthMm:72,heightMm:145,depthMm:135,mount:"plate",bodyColor:"#1e2631",accentColor:"#f97316",defaultTagPrefix:"VFD",terminals:[{id:"R",label:"R/L1",rx:-18,ry:66,rz:105,side:"top",role:"ac_l"},{id:"S",label:"S/L2",rx:0,ry:66,rz:105,side:"top",role:"ac_n"},{id:"T",label:"T/L3",rx:18,ry:66,rz:105,side:"top",role:"ac_l"},{id:"U",label:"U 出线",rx:-20,ry:-66,rz:105,side:"bottom",role:"contact"},{id:"V",label:"V 出线",rx:-6,ry:-66,rz:105,side:"bottom",role:"contact"},{id:"W",label:"W 出线",rx:8,ry:-66,rz:105,side:"bottom",role:"contact"},{id:"PE",label:"PE 接地",rx:22,ry:-66,rz:105,side:"bottom",role:"pe"}]},{model:"VFD-2.2kW",brand:"Inovance",series:"MD290/MD500",category:"vfd",nameZh:"标准变频器 2.2~4.0kW",description:"真实尺寸 105×165×150mm，工业变频器，带数码管与散热铝基座",widthMm:105,heightMm:165,depthMm:150,mount:"plate",bodyColor:"#1e2631",accentColor:"#f97316",defaultTagPrefix:"VFD",terminals:[{id:"R",label:"R/L1",rx:-26,ry:76,rz:118,side:"top",role:"ac_l"},{id:"S",label:"S/L2",rx:0,ry:76,rz:118,side:"top",role:"ac_n"},{id:"T",label:"T/L3",rx:26,ry:76,rz:118,side:"top",role:"ac_l"},{id:"U",label:"U 出线",rx:-30,ry:-76,rz:118,side:"bottom",role:"contact"},{id:"V",label:"V 出线",rx:-10,ry:-76,rz:118,side:"bottom",role:"contact"},{id:"W",label:"W 出线",rx:10,ry:-76,rz:118,side:"bottom",role:"contact"},{id:"PE",label:"PE 接地",rx:30,ry:-76,rz:118,side:"bottom",role:"pe"}]},{model:"VFD-7.5kW",brand:"Inovance",series:"MD500",category:"vfd",nameZh:"中大功率变频器 5.5~11kW",description:"真实尺寸 140×210×170mm，大功率驱动器，需上下预留 ≥100mm 散热风道",widthMm:140,heightMm:210,depthMm:170,mount:"plate",bodyColor:"#1e2631",accentColor:"#f97316",defaultTagPrefix:"VFD",terminals:[{id:"R",label:"R/L1",rx:-36,ry:98,rz:135,side:"top",role:"ac_l"},{id:"S",label:"S/L2",rx:0,ry:98,rz:135,side:"top",role:"ac_n"},{id:"T",label:"T/L3",rx:36,ry:98,rz:135,side:"top",role:"ac_l"},{id:"U",label:"U 出线",rx:-40,ry:-98,rz:135,side:"bottom",role:"contact"},{id:"V",label:"V 出线",rx:-14,ry:-98,rz:135,side:"bottom",role:"contact"},{id:"W",label:"W 出线",rx:14,ry:-98,rz:135,side:"bottom",role:"contact"},{id:"PE",label:"PE 接地",rx:40,ry:-98,rz:135,side:"bottom",role:"pe"}]},{model:"SRV-0.75kW",brand:"Inovance",series:"SV660N",category:"servo",nameZh:"伺服驱动器 0.4~1.0kW",description:"真实尺寸 52×168×160mm，书本型伺服驱动器 (上进L1/L2/L3，下出U/V/W+编码器)",widthMm:52,heightMm:168,depthMm:160,mount:"plate",bodyColor:"#1c2430",accentColor:"#6366f1",defaultTagPrefix:"SRV",terminals:[{id:"L1",label:"L1 进",rx:-14,ry:78,rz:128,side:"top",role:"ac_l"},{id:"L2",label:"L2/N",rx:0,ry:78,rz:128,side:"top",role:"ac_n"},{id:"L3",label:"L3 进",rx:14,ry:78,rz:128,side:"top",role:"ac_l"},{id:"U",label:"U 电机",rx:-14,ry:-78,rz:128,side:"bottom",role:"contact"},{id:"V",label:"V 电机",rx:0,ry:-78,rz:128,side:"bottom",role:"contact"},{id:"W",label:"W 电机",rx:14,ry:-78,rz:128,side:"bottom",role:"contact"}]},{model:"SRV-2.0kW",brand:"Inovance",series:"SV660N",category:"servo",nameZh:"伺服驱动器 1.5~3.0kW",description:"真实尺寸 85×168×178mm，中大功率伺服驱动器",widthMm:85,heightMm:168,depthMm:178,mount:"plate",bodyColor:"#1c2430",accentColor:"#6366f1",defaultTagPrefix:"SRV",terminals:[{id:"L1",label:"L1 进",rx:-22,ry:78,rz:142,side:"top",role:"ac_l"},{id:"L2",label:"L2/N",rx:0,ry:78,rz:142,side:"top",role:"ac_n"},{id:"L3",label:"L3 进",rx:22,ry:78,rz:142,side:"top",role:"ac_l"},{id:"U",label:"U 电机",rx:-22,ry:-78,rz:142,side:"bottom",role:"contact"},{id:"V",label:"V 电机",rx:0,ry:-78,rz:142,side:"bottom",role:"contact"},{id:"W",label:"W 电机",rx:22,ry:-78,rz:142,side:"bottom",role:"contact"}]},{model:"SSR-40A",brand:"Industrial",series:"SSR-3P",category:"ssr",nameZh:"固态继电器 + 铝散热器",description:"真实尺寸 58×105×85mm，加热温控无触点开关 (DC24V控AC)",widthMm:58,heightMm:105,depthMm:85,mount:"rail",bodyColor:"#94a3b8",accentColor:"#a855f7",defaultTagPrefix:"SSR",coilTerminals:["A1","A2"],terminals:[{id:"1",label:"L1 进",rx:-16,ry:46,rz:70,side:"top",role:"ac_l"},{id:"3",label:"L2 进",rx:0,ry:46,rz:70,side:"top",role:"ac_l"},{id:"5",label:"L3 进",rx:16,ry:46,rz:70,side:"top",role:"ac_l"},{id:"2",label:"T1 出",rx:-16,ry:-46,rz:70,side:"bottom",role:"contact"},{id:"4",label:"T2 出",rx:0,ry:-46,rz:70,side:"bottom",role:"contact"},{id:"6",label:"T3 出",rx:16,ry:-46,rz:70,side:"bottom",role:"contact"},{id:"A1",label:"+24V 控",rx:-10,ry:-34,rz:76,side:"bottom",role:"coil_pos"},{id:"A2",label:"0V 控",rx:10,ry:-34,rz:76,side:"bottom",role:"coil_neg"}],poles:[{from:"1",to:"2",kind:"coil_no"},{from:"3",to:"4",kind:"coil_no"},{from:"5",to:"6",kind:"coil_no"}]},{model:"PE-BAR-12",brand:"Phoenix",series:"PE Brass",category:"pe_bar",nameZh:"PE 铜质接地汇流排 (12孔)",description:"真实尺寸 110×26×25mm，柜内统一保护接地铜排",widthMm:110,heightMm:26,depthMm:25,mount:"plate",bodyColor:"#b45309",accentColor:"#16a34a",defaultTagPrefix:"PE",terminals:[{id:"PE1",label:"PE进线",rx:-40,ry:8,rz:20,side:"top",role:"pe"},{id:"PE2",label:"PE2",rx:-14,ry:8,rz:20,side:"top",role:"pe"},{id:"PE3",label:"PE3",rx:14,ry:8,rz:20,side:"top",role:"pe"},{id:"PE4",label:"PE4",rx:40,ry:8,rz:20,side:"top",role:"pe"}],poles:[{from:"PE1",to:"PE2",kind:"passthrough"},{from:"PE2",to:"PE3",kind:"passthrough"},{from:"PE3",to:"PE4",kind:"passthrough"}]},{model:"GS2107-WTBD-N",brand:"Mitsubishi",series:"GOT SIMPLE",category:"door_hmi",nameZh:"三菱 GOT SIMPLE 7寸触摸屏",description:"三菱 GS2107-WTBD-N 800×480 工业触摸屏",widthMm:206,heightMm:155,depthMm:26,mount:"door",bodyColor:"#334155",accentColor:"#dc2626",defaultTagPrefix:"HMI",terminals:[]},{model:"IT7070E",brand:"Inovance",series:"InoTouchPad",category:"door_hmi",nameZh:"汇川 IT7070E 7寸触摸屏",description:"汇川 InoTouchPad IT7070E 7寸彩色工业 HMI",widthMm:200,heightMm:146,depthMm:26,mount:"door",bodyColor:"#475569",accentColor:"#f97316",defaultTagPrefix:"HMI",terminals:[]},{model:"6ES7 214-1AG40-0XB0",brand:"Siemens",series:"SIMATIC S7-1200",category:"plc",nameZh:"CPU 1214C DC/DC/DC",description:"西门子 S7-1200 CPU 1214C DC/DC/DC (14DI / 10DQ，带实时 LED 指示与程序运行引擎)",widthMm:110,heightMm:100,depthMm:75,mount:"rail",bodyColor:"#374151",accentColor:"#06b6d4",defaultTagPrefix:"A",plcPower:{pos:"L+",neg:"M"},plcDiCom:"1M",plcDqPower:"3L+",terminals:_d()},{model:"6ES7 223-1BH32-0XB0",brand:"Siemens",series:"SIMATIC S7-1200",category:"plc_io",nameZh:"SM 1223 DI8/DQ8 扩展模块",description:"西门子 S7-1200 数字量扩展模块 (I2.0~I2.5 / Q2.0~Q2.5)",widthMm:45,heightMm:100,depthMm:75,mount:"rail",bodyColor:"#374151",accentColor:"#06b6d4",defaultTagPrefix:"A",plcDiCom:"1M",plcDqPower:"3L+",terminals:yd()},{model:"LC1D12BD",brand:"Schneider",series:"TeSys Deca",category:"contactor",nameZh:"交流接触器 24VDC 12A",description:"施耐德 TeSys LC1D12BD (DC24V 线圈 A1/A2，主触点 1L1-2T1/3L2-4T2/5L3-6T3，辅触点 13-14 NO, 21-22 NC)",widthMm:45,heightMm:85,depthMm:86,mount:"rail",bodyColor:"#222831",accentColor:"#22c55e",defaultTagPrefix:"KM",coilTerminals:["A1","A2"],terminals:[{id:"1L1",label:"1L1",rx:-15,ry:38,rz:66,side:"top",role:"ac_l"},{id:"3L2",label:"3L2",rx:-5,ry:38,rz:66,side:"top",role:"ac_l"},{id:"5L3",label:"5L3",rx:5,ry:38,rz:66,side:"top",role:"ac_l"},{id:"13NO",label:"13 NO",rx:14,ry:38,rz:66,side:"top",role:"contact"},{id:"A1",label:"A1 (+24V)",rx:18,ry:28,rz:74,side:"top",role:"coil_pos"},{id:"2T1",label:"2T1",rx:-15,ry:-38,rz:66,side:"bottom",role:"ac_l"},{id:"4T2",label:"4T2",rx:-5,ry:-38,rz:66,side:"bottom",role:"ac_l"},{id:"6T3",label:"6T3",rx:5,ry:-38,rz:66,side:"bottom",role:"ac_l"},{id:"14NO",label:"14 NO",rx:14,ry:-38,rz:66,side:"bottom",role:"contact"},{id:"A2",label:"A2 (0V)",rx:18,ry:-28,rz:74,side:"bottom",role:"coil_neg"}],poles:[{from:"1L1",to:"2T1",kind:"coil_no"},{from:"3L2",to:"4T2",kind:"coil_no"},{from:"5L3",to:"6T3",kind:"coil_no"},{from:"13NO",to:"14NO",kind:"coil_no"}]},{model:"LRD08",brand:"Schneider",series:"TeSys LRD",category:"thermal",nameZh:"热过载继电器 2.5-4A",description:"施耐德 LRD08 热过载继电器（95-96 常闭保护触点，97-98 常开报警触点，点击可模拟过载脱扣/复位）",widthMm:45,heightMm:62,depthMm:68,mount:"rail",bodyColor:"#252c35",accentColor:"#ef4444",defaultTagPrefix:"FR",terminals:[{id:"95NC",label:"95 NC",rx:-15,ry:27,rz:54,side:"top",role:"contact"},{id:"97NO",label:"97 NO",rx:15,ry:27,rz:54,side:"top",role:"contact"},{id:"96NC",label:"96 NC",rx:-15,ry:-27,rz:54,side:"bottom",role:"contact"},{id:"98NO",label:"98 NO",rx:15,ry:-27,rz:54,side:"bottom",role:"contact"}],poles:[{from:"95NC",to:"96NC",normallyClosed:!0,kind:"trip_nc"},{from:"97NO",to:"98NO",kind:"trip_no"}]},{model:"MY2N-GS-24VDC",brand:"Omron",series:"MY2N-GS",category:"relay",nameZh:"24V 中间继电器 (2开2闭)",description:"欧姆龙 MY2N-GS DC24V 中间继电器 + PYF08A 底座，吸合时内部橙色发光",widthMm:28,heightMm:74,depthMm:65,mount:"rail",bodyColor:"#27313d",accentColor:"#f59e0b",defaultTagPrefix:"KA",coilTerminals:["A1","A2"],terminals:[{id:"11",label:"11 (COM)",rx:-7,ry:34,rz:50,side:"top",role:"contact"},{id:"14",label:"14 (NO)",rx:7,ry:34,rz:50,side:"top",role:"contact"},{id:"A1",label:"A1 (+24V)",rx:-7,ry:-34,rz:50,side:"bottom",role:"coil_pos"},{id:"A2",label:"A2 (0V)",rx:7,ry:-34,rz:50,side:"bottom",role:"coil_neg"}],poles:[{from:"11",to:"14",kind:"coil_no"}]},{model:"UK-2.5B-10",brand:"Phoenix",series:"UK 2.5 B",category:"terminal_block",nameZh:"10位导轨端子排",description:"菲尼克斯 UK 2.5 B 10位直通端子排（1~10 上下贯通，用于柜外现场信号与公共电源分配）",widthMm:90,heightMm:46,depthMm:47,mount:"rail",bodyColor:"#94a3b8",accentColor:"#3b82f6",defaultTagPrefix:"X",terminals:bd(10,90),poles:xd(10)},{model:"XB2-BA31",brand:"Schneider",series:"Harmony XB2",category:"door_button",nameZh:"绿色启动按钮 (NO)",description:"柜门齐平绿色自复位按钮，常开触点 3-4",widthMm:34,heightMm:34,depthMm:32,mount:"door",bodyColor:"#1e293b",accentColor:"#16a34a",defaultTagPrefix:"SB",terminals:[{id:"3",label:"3 (NO进)",rx:-8,ry:0,rz:-18,side:"back",role:"contact"},{id:"4",label:"4 (NO出)",rx:8,ry:0,rz:-18,side:"back",role:"contact"}],poles:[{from:"3",to:"4",kind:"button_no"}]},{model:"XB2-BA42",brand:"Schneider",series:"Harmony XB2",category:"door_button",nameZh:"红色停止按钮 (NC)",description:"柜门红色自复位按钮，常闭触点 1-2",widthMm:34,heightMm:34,depthMm:32,mount:"door",bodyColor:"#1e293b",accentColor:"#dc2626",defaultTagPrefix:"SB",terminals:[{id:"1",label:"1 (NC进)",rx:-8,ry:0,rz:-18,side:"back",role:"contact"},{id:"2",label:"2 (NC出)",rx:8,ry:0,rz:-18,side:"back",role:"contact"}],poles:[{from:"1",to:"2",normallyClosed:!0,kind:"button_nc"}]},{model:"XB2-BA61",brand:"Schneider",series:"Harmony XB2",category:"door_button",nameZh:"蓝色复位按钮 (NO)",description:"柜门蓝色故障复位按钮，常开触点 3-4",widthMm:34,heightMm:34,depthMm:32,mount:"door",bodyColor:"#1e293b",accentColor:"#2563eb",defaultTagPrefix:"SB",terminals:[{id:"3",label:"3 (NO进)",rx:-8,ry:0,rz:-18,side:"back",role:"contact"},{id:"4",label:"4 (NO出)",rx:8,ry:0,rz:-18,side:"back",role:"contact"}],poles:[{from:"3",to:"4",kind:"button_no"}]},{model:"XB2-BS542",brand:"Schneider",series:"Harmony XB2",category:"door_estop",nameZh:"蘑菇头急停按钮 (NC 自锁)",description:"柜门急停按钮，常闭触点 1-2，点击拍下自锁断开，再点旋出复位",widthMm:52,heightMm:52,depthMm:42,mount:"door",bodyColor:"#facc15",accentColor:"#dc2626",defaultTagPrefix:"SB",terminals:[{id:"1",label:"1 (NC进)",rx:-8,ry:0,rz:-18,side:"back",role:"contact"},{id:"2",label:"2 (NC出)",rx:8,ry:0,rz:-18,side:"back",role:"contact"}],poles:[{from:"1",to:"2",normallyClosed:!0,kind:"button_nc"}]},{model:"XB2-BD21",brand:"Schneider",series:"Harmony XB2",category:"door_selector",nameZh:"二位旋钮开关 (手动/自动)",description:"柜门二位保持型旋钮开关，打到“自动”时 3-4 闭合",widthMm:34,heightMm:34,depthMm:34,mount:"door",bodyColor:"#111827",accentColor:"#e2e8f0",defaultTagPrefix:"SA",terminals:[{id:"3",label:"3 (进)",rx:-8,ry:0,rz:-18,side:"back",role:"contact"},{id:"4",label:"4 (自动出)",rx:8,ry:0,rz:-18,side:"back",role:"contact"}],poles:[{from:"3",to:"4",kind:"selector_a"}]},{model:"AD16-22DS-G",brand:"CHNT",series:"AD16",category:"door_lamp",nameZh:"绿色运行指示灯 24V",description:"柜门 LED 绿色运行指示灯 (X1 +24V / X2 0V)",widthMm:28,heightMm:28,depthMm:26,mount:"door",bodyColor:"#1e293b",accentColor:"#22c55e",lampColor:"#22c55e",defaultTagPrefix:"HL",lampTerminals:["X1","X2"],terminals:[{id:"X1",label:"X1 (+24V)",rx:-7,ry:0,rz:-18,side:"back",role:"coil_pos"},{id:"X2",label:"X2 (0V)",rx:7,ry:0,rz:-18,side:"back",role:"coil_neg"}]},{model:"AD16-22DS-R",brand:"CHNT",series:"AD16",category:"door_lamp",nameZh:"红色故障指示灯 24V",description:"柜门 LED 红色故障报警指示灯 (X1 +24V / X2 0V)",widthMm:28,heightMm:28,depthMm:26,mount:"door",bodyColor:"#1e293b",accentColor:"#ef4444",lampColor:"#ef4444",defaultTagPrefix:"HL",lampTerminals:["X1","X2"],terminals:[{id:"X1",label:"X1 (+24V)",rx:-7,ry:0,rz:-18,side:"back",role:"coil_pos"},{id:"X2",label:"X2 (0V)",rx:7,ry:0,rz:-18,side:"back",role:"coil_neg"}]},{model:"AD16-22DS-Y",brand:"CHNT",series:"AD16",category:"door_lamp",nameZh:"黄色就绪指示灯 24V",description:"柜门 LED 黄色就绪/待机指示灯 (X1 +24V / X2 0V)",widthMm:28,heightMm:28,depthMm:26,mount:"door",bodyColor:"#1e293b",accentColor:"#f59e0b",lampColor:"#f59e0b",defaultTagPrefix:"HL",lampTerminals:["X1","X2"],terminals:[{id:"X1",label:"X1 (+24V)",rx:-7,ry:0,rz:-18,side:"back",role:"coil_pos"},{id:"X2",label:"X2 (0V)",rx:7,ry:0,rz:-18,side:"back",role:"coil_neg"}]},{model:"KTP700-Basic",brand:"Siemens",series:"SIMATIC HMI",category:"door_hmi",nameZh:"7寸精简面板 HMI",description:"西门子 KTP700 Basic 触摸屏，实时映射显示柜内运行状态与 I/O",widthMm:214,heightMm:158,depthMm:26,mount:"door",bodyColor:"#64748b",accentColor:"#0ea5e9",defaultTagPrefix:"HMI",terminals:[]}],ct=new Map;for(const i of Sd)ct.set(i.model.toLowerCase(),i);function ot(i){return ct.get(i.toLowerCase())}function Md(){return Array.from(ct.values())}function Ga(i){const e=i.trim(),t=e.toLowerCase(),n=ct.get(t);if(n)return n;for(const c of ct.values())if(c.model.toLowerCase().includes(t)||t.includes(c.model.toLowerCase()))return c;const s=e.toUpperCase();let o,r="Industrial",a=`自定义器件 ${e}`;/^(FX5U|FX3U|FX5UC)/.test(s)?(o=ct.get(s.startsWith("FX3U")?"fx3u-32mt/es-a":"fx5u-32mt/es"),r="Mitsubishi",a=`三菱 PLC ${e}`):/^(EASY5|H5U|AM400|AM600)/.test(s)?(o=ct.get(s.startsWith("H5U")?"h5u-1614mtd-a8":"easy521-0808tn"),r="Inovance",a=`汇川 PLC ${e}`):/^(VFD|MD200|MD290|MD500|FR-D|FR-E|G120|ATV)/.test(s)?(o=ct.get("vfd-2.2kw"),r=s.startsWith("FR-")?"Mitsubishi":s.startsWith("G120")?"Siemens":s.startsWith("ATV")?"Schneider":"Inovance",a=`变频器 ${e}`):/^(SRV|SV660|SV630|MR-J|MR-JE|V90|S210)/.test(s)?(o=ct.get("srv-0.75kw"),r=s.startsWith("MR-")?"Mitsubishi":s.startsWith("V90")||s.startsWith("S210")?"Siemens":"Inovance",a=`伺服驱动器 ${e}`):/^(SSR|G3NA)/.test(s)?(o=ct.get("ssr-40a"),r="Industrial",a=`固态继电器 ${e}`):/^(6ES7\s*21\d|CPU\s*121\d|S7-1200)/.test(s)?(o=ct.get("6es7 214-1ag40-0xb0"),r="Siemens",a=`西门子 PLC ${e}`):/^(6ES7\s*22\d|SM\s*122\d)/.test(s)?(o=ct.get("6es7 223-1bh32-0xb0"),r="Siemens",a=`西门子 IO 模块 ${e}`):/^(NSX|NM1|CM1|3VA|3VL|MCCB)/.test(s)?(o=ct.get("nsx100f"),r=s.startsWith("3V")?"Siemens":s.startsWith("NM")?"CHNT":"Schneider",a=`塑壳断路器 ${e}`):/(IC65|DZ47|NXB|S20|5SY|C65|MCB|C\d+A)/.test(s)?(/3P/.test(s)?(o=ct.get("ic65n-3p-c16a"),a=`3P 微型断路器 ${e}`):/1P/.test(s)?(o=ct.get("ic65n-1p-c6a"),a=`1P 微型断路器 ${e}`):(o=ct.get("ic65n-2p-c10a"),a=`2P 微型断路器 ${e}`),r=s.startsWith("NXB")||s.startsWith("DZ")?"CHNT":s.startsWith("5S")?"Siemens":s.startsWith("S2")?"ABB":"Schneider"):/(NDR|MDR|EDR|DR-|SITOP|QUINT|PSU|24V)/.test(s)?(o=ct.get("ndr-240-24"),r=s.includes("SITOP")?"Siemens":s.includes("QUINT")?"Phoenix":"Mean Well",a=`DC24V 开关电源 ${e}`):/(LC1|3RT|CJX|AF\d+|KM)/.test(s)?(o=ct.get("lc1d12bd"),r=s.startsWith("3RT")?"Siemens":s.startsWith("CJX")?"CHNT":s.startsWith("AF")?"ABB":"Schneider",a=`交流接触器 ${e}`):/(LRD|3RU|JR36|NR2|FR)/.test(s)?(o=ct.get("lrd08"),r=s.startsWith("3RU")?"Siemens":"Schneider",a=`热过载继电器 ${e}`):/(MY2|MY4|HH52|RXM|CR-M|KA|RELAY)/.test(s)?(o=ct.get("my2n-gs-24vdc"),r=s.startsWith("RXM")?"Schneider":(s.startsWith("MY"),"Omron"),a=`中间继电器 ${e}`):/(UK|PT|ST|WDU|SAK|X\d+)/.test(s)?(o=ct.get("uk-2.5b-10"),r=s.startsWith("WDU")?"Weidmuller":"Phoenix",a=`导轨端子排 ${e}`):/(ESTOP|BS542|急停)/.test(s)?(o=ct.get("xb2-bs542"),r="Schneider",a=`急停按钮 ${e}`):/(AD16|ND16|LAMP|指示灯)/.test(s)?(o=ct.get("ad16-22ds-g"),r="CHNT",a=`指示灯 ${e}`):/(XB2|LA38|LAY|按钮)/.test(s)?(o=ct.get("xb2-ba31"),r="Schneider",a=`控制按钮 ${e}`):(o=ct.get("my2n-gs-24vdc"),a=`工业器件 ${e}`);const l={...o,model:e,brand:r,series:e,nameZh:a,description:`按真实型号自动生成的 3D 工业器件（基于 ${o.brand} ${o.model} 规格库）`,terminals:o.terminals.map(c=>({...c})),poles:o.poles?o.poles.map(c=>({...c})):void 0};return ct.set(t,l),l}function Td(i,e,t=300,n){const s=Math.max(400,Math.min(1400,Math.round(i))),o=Math.max(500,Math.min(1800,Math.round(e))),r=Math.max(220,Math.min(600,Math.round(t))),a=32,l=36,c=45,h=o<620?2:o<=950?3:o<=1300?4:5,f=o-34,u=34,d=(f-u)/h,p=[],v=[],m=a,g=s-a;p.push({id:"VD_L",orientation:"v",x1:m,y1:u,x2:m,y2:f,width:l,depth:c}),p.push({id:"VD_R",orientation:"v",x1:g,y1:u,x2:g,y2:f,width:l,depth:c});for(let b=0;b<=h;b++){const _=Math.round(f-b*d);p.push({id:`HD_${b}`,orientation:"h",x1:m,y1:_,x2:g,y2:_,width:l,depth:c})}for(let b=0;b<h;b++){const _=f-b*d,y=f-(b+1)*d,A=Math.round((_+y)/2);v.push({id:`RAIL_${b+1}`,y:A,xStart:m+l*.75,xEnd:g-l*.75})}return{name:n??`控制柜 ${s}×${o}×${r} mm`,plateWidth:s,plateHeight:o,depth:r,rails:v,ducts:p}}function vc(i,e){const t=new Map(i.map(s=>[s.tag,s])),n=[];return e.forEach((s,o)=>{const r=t.get(s.fromTag),a=t.get(s.toTag);!r||!a||n.push({id:`w_${o+1}_${s.wireNo}`,wireNo:s.wireNo,from:{compId:r.id,termId:s.fromTerm},to:{compId:a.id,termId:s.toTerm},color:s.color,gauge:s.gauge,note:s.note})}),n}function Cd(i,e,t,n){const s=i.cabinet.plateWidth,o=i.cabinet.plateHeight,r=Td(e,t,n),a=i.components.map(l=>{const c=l.x/s,h=l.y/o;let f=Math.round(c*r.plateWidth),u=Math.round(h*r.plateHeight);if(l.mount==="rail"&&r.rails.length>0){let d=r.rails[0],p=1/0;for(const v of r.rails){const m=Math.abs(v.y-u);m<p&&(p=m,d=v)}u=d.y,f=Math.max(d.xStart+25,Math.min(d.xEnd-25,f))}else f=Math.max(45,Math.min(r.plateWidth-45,f)),u=Math.max(45,Math.min(r.plateHeight-45,u));return{...l,x:f,y:u}});return{...i,cabinet:r,components:a}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sa="170",Ht={ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,Xa=1,Ed=2,_c=1,yc=2,wn=3,Qn=0,kt=1,mn=2,jn=0,Vi=1,qa=2,ja=3,Ya=4,Ad=5,ai=100,Id=101,Pd=102,Dd=103,Ld=104,Rd=200,Nd=201,Ud=202,Od=203,wr=204,Er=205,Bd=206,Fd=207,kd=208,Vd=209,zd=210,$d=211,Wd=212,Hd=213,Gd=214,Ar=0,Ir=1,Pr=2,Gi=3,Dr=4,Lr=5,Rr=6,Nr=7,bc=0,Xd=1,qd=2,Yn=0,jd=1,Yd=2,Kd=3,xc=4,Qd=5,Zd=6,Jd=7,Sc=300,Xi=301,qi=302,Ur=303,Or=304,wo=306,Br=1e3,ci=1001,Fr=1002,cn=1003,eu=1004,Cs=1005,vn=1006,Uo=1007,di=1008,Rn=1009,Mc=1010,Tc=1011,_s=1012,Ma=1013,hi=1014,An=1015,ys=1016,Ta=1017,Ca=1018,ji=1020,Cc=35902,wc=1021,Ec=1022,ln=1023,Ac=1024,Ic=1025,zi=1026,Yi=1027,Pc=1028,wa=1029,Dc=1030,Ea=1031,Aa=1033,so=33776,oo=33777,ro=33778,ao=33779,kr=35840,Vr=35841,zr=35842,$r=35843,Wr=36196,Hr=37492,Gr=37496,Xr=37808,qr=37809,jr=37810,Yr=37811,Kr=37812,Qr=37813,Zr=37814,Jr=37815,ea=37816,ta=37817,na=37818,ia=37819,sa=37820,oa=37821,lo=36492,ra=36494,aa=36495,Lc=36283,la=36284,ca=36285,da=36286,tu=3200,nu=3201,Rc=0,iu=1,Xn="",Pt="srgb",Zi="srgb-linear",Eo="linear",it="srgb",_i=7680,Ka=519,su=512,ou=513,ru=514,Nc=515,au=516,lu=517,cu=518,du=519,ua=35044,Qa="300 es",In=2e3,fo=2001;class mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fs=Math.PI/180,ha=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function Oo(i,e,t){return(1-t)*i+t*e}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hu={DEG2RAD:fs};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,n,s,o,r,a,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],b=s[1],_=s[4],y=s[7],A=s[2],x=s[5],S=s[8];return o[0]=r*v+a*b+l*A,o[3]=r*m+a*_+l*x,o[6]=r*g+a*y+l*S,o[1]=c*v+h*b+f*A,o[4]=c*m+h*_+f*x,o[7]=c*g+h*y+f*S,o[2]=u*v+d*b+p*A,o[5]=u*m+d*_+p*x,o[8]=u*g+d*y+p*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,d=c*o-r*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*r)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new Be;function Uc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fu(){const i=po("canvas");return i.style.display="block",i}const Za={};function us(i){i in Za||(Za[i]=!0,console.warn(i))}function pu(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function mu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ye={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ja=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],tl=[.3127,.329],nl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Zi]:{primaries:Ja,whitePoint:tl,transfer:Eo,toXYZ:nl,fromXYZ:il,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Ja,whitePoint:tl,transfer:it,toXYZ:nl,fromXYZ:il,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});let yi;class vu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=po("canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=po("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ln(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _u=0;class Oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Fo(s[r].image)):o.push(Fo(s[r]))}else o=Fo(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yu=0;class Nt extends mi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=ci,s=ci,o=vn,r=di,a=ln,l=Rn,c=Nt.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Kn(),this.name="",this.source=new Oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Sc;Nt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,s=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(d+1)/2,A=(g+1)/2,x=(h+u)/4,S=(f+v)/4,C=(p+m)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=x/n,o=S/n):y>A?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=x/s,o=C/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=S/o,s=C/o),this.set(n,s,o,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Nt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bc extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xu extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=o[r+0],d=o[r+1],p=o[r+2],v=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==p){let m=1-a;const g=l*u+c*d+h*p+f*v,b=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const A=Math.sqrt(_),x=Math.atan2(A,g*b);m=Math.sin(m*x)/A,a=Math.sin(a*x)/A}const y=a*b;if(l=l*m+u*y,c=c*m+d*y,h=h*m+p*y,f=f*m+v*y,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return e[t]=a*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-a*d,e[t+2]=c*p+h*d+a*u-l*f,e[t+3]=h*p-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(o/2),u=l(n/2),d=l(s/2),p=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+l*c+r*f-a*h,this.y=n+l*h+a*c-o*f,this.z=s+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new L,sl=new pi;class bs{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,nn):nn.fromBufferAttribute(o,r),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),Es.subVectors(this.max,ns),bi.subVectors(e.a,ns),xi.subVectors(e.b,ns),Si.subVectors(e.c,ns),Bn.subVectors(xi,bi),Fn.subVectors(Si,xi),ei.subVectors(bi,Si);let t=[0,-Bn.z,Bn.y,0,-Fn.z,Fn.y,0,-ei.z,ei.y,Bn.z,0,-Bn.x,Fn.z,0,-Fn.x,ei.z,0,-ei.x,-Bn.y,Bn.x,0,-Fn.y,Fn.x,0,-ei.y,ei.x,0];return!Vo(t,bi,xi,Si,Es)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,bi,xi,Si,Es))?!1:(As.crossVectors(Bn,Fn),t=[As.x,As.y,As.z],Vo(t,bi,xi,Si,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new L,new L,new L,new L,new L,new L,new L,new L],nn=new L,ws=new bs,bi=new L,xi=new L,Si=new L,Bn=new L,Fn=new L,ei=new L,ns=new L,Es=new L,As=new L,ti=new L;function Vo(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ti.fromArray(i,o);const a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=e.dot(ti),c=t.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Su=new bs,is=new L,zo=new L;class Ao{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Su.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);const t=is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(zo)),this.expandByPoint(is.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new L,$o=new L,Is=new L,kn=new L,Wo=new L,Ps=new L,Ho=new L;class Io{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$o.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),kn.copy(this.origin).sub($o);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Is),a=kn.dot(this.direction),l=-kn.dot(Is),c=kn.lengthSq(),h=Math.abs(1-r*r);let f,u,d,p;if(h>0)if(f=r*l-a,u=r*a-l,p=o*h,f>=0)if(u>=-p)if(u<=p){const v=1/h;f*=v,u*=v,d=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-o,-l),o),d=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($o).addScaledVector(Is,u),d}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,o){Wo.subVectors(t,e),Ps.subVectors(n,e),Ho.crossVectors(Wo,Ps);let r=this.direction.dot(Ho),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;kn.subVectors(this.origin,e);const l=a*this.direction.dot(Ps.crossVectors(kn,Ps));if(l<0)return null;const c=a*this.direction.dot(Wo.cross(kn));if(c<0||l+c>r)return null;const h=-a*kn.dot(Ho);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,o,r,a,l,c,h,f,u,d,p,v,m){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,f,u,d,p,v,m)}set(e,t,n,s,o,r,a,l,c,h,f,u,d,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Mi.setFromMatrixColumn(e,0).length(),o=1/Mi.setFromMatrixColumn(e,1).length(),r=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const u=r*h,d=r*f,p=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*a,t[4]=p*a-d,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-p,t[6]=v+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*a,t[4]=-r*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*h,t[9]=v-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,d=r*f,p=a*h,v=a*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,d=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){const u=r*l,d=r*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=r*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,Tu)}lookAt(e,t,n){const s=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Vn.crossVectors(n,zt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Vn.crossVectors(n,zt)),Vn.normalize(),Ds.crossVectors(zt,Vn),s[0]=Vn.x,s[4]=Ds.x,s[8]=zt.x,s[1]=Vn.y,s[5]=Ds.y,s[9]=zt.y,s[2]=Vn.z,s[6]=Ds.z,s[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],b=n[3],_=n[7],y=n[11],A=n[15],x=s[0],S=s[4],C=s[8],M=s[12],T=s[1],E=s[5],N=s[9],U=s[13],R=s[2],V=s[6],B=s[10],G=s[14],H=s[3],te=s[7],re=s[11],D=s[15];return o[0]=r*x+a*T+l*R+c*H,o[4]=r*S+a*E+l*V+c*te,o[8]=r*C+a*N+l*B+c*re,o[12]=r*M+a*U+l*G+c*D,o[1]=h*x+f*T+u*R+d*H,o[5]=h*S+f*E+u*V+d*te,o[9]=h*C+f*N+u*B+d*re,o[13]=h*M+f*U+u*G+d*D,o[2]=p*x+v*T+m*R+g*H,o[6]=p*S+v*E+m*V+g*te,o[10]=p*C+v*N+m*B+g*re,o[14]=p*M+v*U+m*G+g*D,o[3]=b*x+_*T+y*R+A*H,o[7]=b*S+_*E+y*V+A*te,o[11]=b*C+_*N+y*B+A*re,o[15]=b*M+_*U+y*G+A*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+o*l*f-s*c*f-o*a*u+n*c*u+s*a*d-n*l*d)+v*(+t*l*d-t*c*u+o*r*u-s*r*d+s*c*h-o*l*h)+m*(+t*c*f-t*a*d-o*r*f+n*r*d+o*a*h-n*c*h)+g*(-s*a*h-t*l*f+t*a*u+s*r*f-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=f*m*c-v*u*c+v*l*d-a*m*d-f*l*g+a*u*g,_=p*u*c-h*m*c-p*l*d+r*m*d+h*l*g-r*u*g,y=h*v*c-p*f*c+p*a*d-r*v*d-h*a*g+r*f*g,A=p*f*l-h*v*l-p*a*u+r*v*u+h*a*m-r*f*m,x=t*b+n*_+s*y+o*A;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=b*S,e[1]=(v*u*o-f*m*o-v*s*d+n*m*d+f*s*g-n*u*g)*S,e[2]=(a*m*o-v*l*o+v*s*c-n*m*c-a*s*g+n*l*g)*S,e[3]=(f*l*o-a*u*o-f*s*c+n*u*c+a*s*d-n*l*d)*S,e[4]=_*S,e[5]=(h*m*o-p*u*o+p*s*d-t*m*d-h*s*g+t*u*g)*S,e[6]=(p*l*o-r*m*o-p*s*c+t*m*c+r*s*g-t*l*g)*S,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*d+t*l*d)*S,e[8]=y*S,e[9]=(p*f*o-h*v*o-p*n*d+t*v*d+h*n*g-t*f*g)*S,e[10]=(r*v*o-p*a*o+p*n*c-t*v*c-r*n*g+t*a*g)*S,e[11]=(h*a*o-r*f*o-h*n*c+t*f*c+r*n*d-t*a*d)*S,e[12]=A*S,e[13]=(h*v*s-p*f*s+p*n*u-t*v*u-h*n*m+t*f*m)*S,e[14]=(p*a*s-r*v*s-p*n*l+t*v*l+r*n*m-t*a*m)*S,e[15]=(r*f*s-h*a*s+h*n*l-t*f*l-r*n*u+t*a*u)*S,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,d=o*h,p=o*f,v=r*h,m=r*f,g=a*f,b=l*c,_=l*h,y=l*f,A=n.x,x=n.y,S=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+y)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(d-y)*x,s[5]=(1-(u+g))*x,s[6]=(m+b)*x,s[7]=0,s[8]=(p+_)*S,s[9]=(m-b)*S,s[10]=(1-(u+v))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=Mi.set(s[0],s[1],s[2]).length();const r=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],sn.copy(this);const c=1/o,h=1/r,f=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=f,sn.elements[9]*=f,sn.elements[10]*=f,t.setFromRotationMatrix(sn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=In){const l=this.elements,c=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let d,p;if(a===In)d=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===fo)d=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=In){const l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(r-o),u=(t+e)*c,d=(n+s)*h;let p,v;if(a===In)p=(r+o)*f,v=-2*f;else if(a===fo)p=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Mi=new L,sn=new dt,Mu=new L(0,0,0),Tu=new L(1,1,1),Vn=new L,Ds=new L,zt=new L,ol=new dt,rl=new pi;class _n{constructor(e=0,t=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rl.setFromEuler(this),this.setFromQuaternion(rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Ia{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cu=0;const al=new L,Ti=new pi,Mn=new dt,Ls=new L,ss=new L,wu=new L,Eu=new pi,ll=new L(1,0,0),cl=new L(0,1,0),dl=new L(0,0,1),ul={type:"added"},Au={type:"removed"},Ci={type:"childadded",child:null},Go={type:"childremoved",child:null};class bt extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new L,t=new _n,n=new pi,s=new L(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Be}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(ll,e)}rotateY(e){return this.rotateOnAxis(cl,e)}rotateZ(e){return this.rotateOnAxis(dl,e)}translateOnAxis(e,t){return al.copy(e).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ll,e)}translateY(e){return this.translateOnAxis(cl,e)}translateZ(e){return this.translateOnAxis(dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ss,Ls,this.up):Mn.lookAt(Ls,ss,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ul),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Au),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ul),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new L,Tn=new L,Xo=new L,Cn=new L,wi=new L,Ei=new L,hl=new L,qo=new L,jo=new L,Yo=new L,Ko=new gt,Qo=new gt,Zo=new gt;class Xt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){on.subVectors(s,t),Tn.subVectors(n,t),Xo.subVectors(e,t);const r=on.dot(on),a=on.dot(Tn),l=on.dot(Xo),c=Tn.dot(Tn),h=Tn.dot(Xo),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,p=(r*h-a*l)*u;return o.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Cn.x),l.addScaledVector(r,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return Ko.setScalar(0),Qo.setScalar(0),Zo.setScalar(0),Ko.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),Zo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ko,o.x),r.addScaledVector(Qo,o.y),r.addScaledVector(Zo,o.z),r}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),Tn.subVectors(e,t),on.cross(Tn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),on.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Xt.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Xt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;wi.subVectors(s,n),Ei.subVectors(o,n),qo.subVectors(e,n);const l=wi.dot(qo),c=Ei.dot(qo);if(l<=0&&c<=0)return t.copy(n);jo.subVectors(e,s);const h=wi.dot(jo),f=Ei.dot(jo);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(wi,r);Yo.subVectors(e,o);const d=wi.dot(Yo),p=Ei.dot(Yo);if(p>=0&&d<=p)return t.copy(o);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ei,a);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return hl.subVectors(o,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(hl,a);const g=1/(m+v+u);return r=v*g,a=u*g,t.copy(n).addScaledVector(wi,r).addScaledVector(Ei,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=uu(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Jo(r,o,e+1/3),this.g=Jo(r,o,e),this.b=Jo(r,o,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ye.fromWorkingColorSpace(At.copy(this),e),Math.round(Ct(At.r*255,0,255))*65536+Math.round(Ct(At.g*255,0,255))*256+Math.round(Ct(At.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(At.copy(this),t);const n=At.r,s=At.g,o=At.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Pt){Ye.fromWorkingColorSpace(At.copy(this),e);const t=At.r,n=At.g,s=At.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Rs);const n=Oo(zn.h,Rs.h,t),s=Oo(zn.s,Rs.s,t),o=Oo(zn.l,Rs.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new He;He.NAMES=Fc;let Iu=0;class gi extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Kn(),this.name="",this.blending=Vi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wr,this.blendDst=Er,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wr&&(n.blendSrc=this.blendSrc),this.blendDst!==Er&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ps extends gi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new L,Ns=new ge;class dn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ns.fromBufferAttribute(this,t),Ns.applyMatrix3(e),this.setXY(t,Ns.x,Ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),o=st(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ua&&(e.usage=this.usage),e}}class kc extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vc extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Pu=0;const jt=new dt,er=new bt,Ai=new L,$t=new bs,os=new bs,Mt=new L;class Ut extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?Vc:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Be().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return er.lookAt(e),er.updateMatrix(),this.applyMatrix4(er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];$t.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];os.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors($t.min,os.min),$t.expandByPoint(Mt),Mt.addVectors($t.max,os.max),$t.expandByPoint(Mt)):($t.expandByPoint(os.min),$t.expandByPoint(os.max))}$t.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)Mt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Mt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mt.fromBufferAttribute(a,c),l&&(Ai.fromBufferAttribute(e,c),Mt.add(Ai)),s=Math.max(s,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;const c=new L,h=new L,f=new L,u=new ge,d=new ge,p=new ge,v=new L,m=new L;function g(C,M,T){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,T),u.fromBufferAttribute(o,C),d.fromBufferAttribute(o,M),p.fromBufferAttribute(o,T),h.sub(c),f.sub(c),d.sub(u),p.sub(u);const E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[C].add(v),a[M].add(v),a[T].add(v),l[C].add(m),l[M].add(m),l[T].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){const T=b[C],E=T.start,N=T.count;for(let U=E,R=E+N;U<R;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new L,y=new L,A=new L,x=new L;function S(C){A.fromBufferAttribute(s,C),x.copy(A);const M=a[C];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(x,M);const E=y.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,M=b.length;C<M;++C){const T=b[C],E=T.start,N=T.count;for(let U=E,R=E+N;U<R;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new L,o=new L,r=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new dn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new dt,ni=new Io,Us=new Ao,pl=new L,Os=new L,Bs=new L,Fs=new L,tr=new L,ks=new L,ml=new L,Vs=new L;class nt extends bt{constructor(e=new Ut,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){ks.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(tr.fromBufferAttribute(f,e),r?ks.addScaledVector(tr,h):ks.addScaledVector(tr.sub(t),h))}t.add(ks)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(o),ni.copy(e.ray).recast(e.near),!(Us.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Us,pl)===null||ni.origin.distanceToSquared(pl)>(e.far-e.near)**2))&&(fl.copy(o).invert(),ni.copy(e.ray).applyMatrix4(fl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=_;y<A;y+=3){const x=a.getX(y),S=a.getX(y+1),C=a.getX(y+2);s=zs(this,g,e,n,c,h,f,x,S,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const b=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=zs(this,r,e,n,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=_;y<A;y+=3){const x=y,S=y+1,C=y+2;s=zs(this,g,e,n,c,h,f,x,S,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const b=m,_=m+1,y=m+2;s=zs(this,r,e,n,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Du(i,e,t,n,s,o,r,a){let l;if(e.side===kt?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===Qn,a),l===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:i}}function zs(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,Os),i.getVertexPosition(l,Bs),i.getVertexPosition(c,Fs);const h=Du(i,e,t,n,Os,Bs,Fs,ml);if(h){const f=new L;Xt.getBarycoord(ml,Os,Bs,Fs,f),s&&(h.uv=Xt.getInterpolatedAttribute(s,a,l,c,f,new ge)),o&&(h.uv1=Xt.getInterpolatedAttribute(o,a,l,c,f,new ge)),r&&(h.normal=Xt.getInterpolatedAttribute(r,a,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new L,materialIndex:0};Xt.getNormal(Os,Bs,Fs,u.normal),h.face=u,h.barycoord=f}return h}class Wt extends Ut{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function p(v,m,g,b,_,y,A,x,S,C,M){const T=y/S,E=A/C,N=y/2,U=A/2,R=x/2,V=S+1,B=C+1;let G=0,H=0;const te=new L;for(let re=0;re<B;re++){const D=re*E-U;for(let O=0;O<V;O++){const ee=O*T-N;te[v]=ee*b,te[m]=D*_,te[g]=R,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[g]=x>0?1:-1,h.push(te.x,te.y,te.z),f.push(O/S),f.push(1-re/C),G+=1}}for(let re=0;re<C;re++)for(let D=0;D<S;D++){const O=u+D+V*re,ee=u+D+V*(re+1),q=u+(D+1)+V*(re+1),Z=u+(D+1)+V*re;l.push(O,ee,Z),l.push(ee,q,Z),H+=6}a.addGroup(d,H,M),d+=H,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rt(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const s in n)e[s]=n[s]}return e}function Lu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Ru={clone:Ki,merge:Rt};var Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends gi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Lu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $c extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new L,gl=new ge,vl=new ge;class Zt extends $c{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,gl,vl),t.subVectors(vl,gl)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ii=-90,Pi=1;class Ou extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt(Ii,Pi,e,t);s.layers=this.layers,this.add(s);const o=new Zt(Ii,Pi,e,t);o.layers=this.layers,this.add(o);const r=new Zt(Ii,Pi,e,t);r.layers=this.layers,this.add(r);const a=new Zt(Ii,Pi,e,t);a.layers=this.layers,this.add(a);const l=new Zt(Ii,Pi,e,t);l.layers=this.layers,this.add(l);const c=new Zt(Ii,Pi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Wc extends Nt{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xi,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bu extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Wt(5,5,5),o=new Zn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:jn});o.uniforms.tEquirect.value=t;const r=new nt(s,o),a=t.minFilter;return t.minFilter===di&&(t.minFilter=vn),new Ou(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const nr=new L,Fu=new L,ku=new Be;class En{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=nr.subVectors(n,t).cross(Fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(nr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ku.getNormalMatrix(e),s=this.coplanarPoint(nr).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new Ao,$s=new L;class Pa{constructor(e=new En,t=new En,n=new En,s=new En,o=new En,r=new En){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],v=s[10],m=s[11],g=s[12],b=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-o,u-c,m-d,y-g).normalize(),n[1].setComponents(l+o,u+c,m+d,y+g).normalize(),n[2].setComponents(l+r,u+h,m+p,y+b).normalize(),n[3].setComponents(l-r,u-h,m-p,y-b).normalize(),n[4].setComponents(l-a,u-f,m-v,y-_).normalize(),t===In)n[5].setComponents(l+a,u+f,m+v,y+_).normalize();else if(t===fo)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if($s.x=s.normal.x>0?e.max.x:e.min.x,$s.y=s.normal.y>0?e.max.y:e.min.y,$s.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hc(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Vu(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Qi extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const b=g*u-r;for(let _=0;_<c;_++){const y=_*f-o;p.push(y,-b,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){const _=b+c*g,y=b+c*(g+1),A=b+1+c*(g+1),x=b+1+c*g;d.push(_,y,x),d.push(y,A,x)}this.setIndex(d),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,th=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",_h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ah=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ih=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dh=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Rh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$h=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Of=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ep=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ip=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ap=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:zu,alphahash_pars_fragment:$u,alphamap_fragment:Wu,alphamap_pars_fragment:Hu,alphatest_fragment:Gu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:ju,batching_pars_vertex:Yu,batching_vertex:Ku,begin_vertex:Qu,beginnormal_vertex:Zu,bsdfs:Ju,iridescence_fragment:eh,bumpmap_pars_fragment:th,clipping_planes_fragment:nh,clipping_planes_pars_fragment:ih,clipping_planes_pars_vertex:sh,clipping_planes_vertex:oh,color_fragment:rh,color_pars_fragment:ah,color_pars_vertex:lh,color_vertex:ch,common:dh,cube_uv_reflection_fragment:uh,defaultnormal_vertex:hh,displacementmap_pars_vertex:fh,displacementmap_vertex:ph,emissivemap_fragment:mh,emissivemap_pars_fragment:gh,colorspace_fragment:vh,colorspace_pars_fragment:_h,envmap_fragment:yh,envmap_common_pars_fragment:bh,envmap_pars_fragment:xh,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Rh,envmap_vertex:Mh,fog_vertex:Th,fog_pars_vertex:Ch,fog_fragment:wh,fog_pars_fragment:Eh,gradientmap_pars_fragment:Ah,lightmap_pars_fragment:Ih,lights_lambert_fragment:Ph,lights_lambert_pars_fragment:Dh,lights_pars_begin:Lh,lights_toon_fragment:Nh,lights_toon_pars_fragment:Uh,lights_phong_fragment:Oh,lights_phong_pars_fragment:Bh,lights_physical_fragment:Fh,lights_physical_pars_fragment:kh,lights_fragment_begin:Vh,lights_fragment_maps:zh,lights_fragment_end:$h,logdepthbuf_fragment:Wh,logdepthbuf_pars_fragment:Hh,logdepthbuf_pars_vertex:Gh,logdepthbuf_vertex:Xh,map_fragment:qh,map_pars_fragment:jh,map_particle_fragment:Yh,map_particle_pars_fragment:Kh,metalnessmap_fragment:Qh,metalnessmap_pars_fragment:Zh,morphinstance_vertex:Jh,morphcolor_vertex:ef,morphnormal_vertex:tf,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:of,normal_fragment_maps:rf,normal_pars_fragment:af,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:uf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:vf,project_vertex:_f,dithering_fragment:yf,dithering_pars_fragment:bf,roughnessmap_fragment:xf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:Mf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Cf,shadowmask_pars_fragment:wf,skinbase_vertex:Ef,skinning_pars_vertex:Af,skinning_vertex:If,skinnormal_vertex:Pf,specularmap_fragment:Df,specularmap_pars_fragment:Lf,tonemapping_fragment:Rf,tonemapping_pars_fragment:Nf,transmission_fragment:Uf,transmission_pars_fragment:Of,uv_pars_fragment:Bf,uv_pars_vertex:Ff,uv_vertex:kf,worldpos_vertex:Vf,background_vert:zf,background_frag:$f,backgroundCube_vert:Wf,backgroundCube_frag:Hf,cube_vert:Gf,cube_frag:Xf,depth_vert:qf,depth_frag:jf,distanceRGBA_vert:Yf,distanceRGBA_frag:Kf,equirect_vert:Qf,equirect_frag:Zf,linedashed_vert:Jf,linedashed_frag:ep,meshbasic_vert:tp,meshbasic_frag:np,meshlambert_vert:ip,meshlambert_frag:sp,meshmatcap_vert:op,meshmatcap_frag:rp,meshnormal_vert:ap,meshnormal_frag:lp,meshphong_vert:cp,meshphong_frag:dp,meshphysical_vert:up,meshphysical_frag:hp,meshtoon_vert:fp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:vp,shadow_frag:_p,sprite_vert:yp,sprite_frag:bp},ue={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},fn={basic:{uniforms:Rt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Rt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new He(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Rt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Rt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Rt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new He(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Rt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Rt([ue.points,ue.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Rt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Rt([ue.common,ue.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Rt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Rt([ue.sprite,ue.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Rt([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Rt([ue.lights,ue.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};fn.physical={uniforms:Rt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ws={r:0,b:0,g:0},si=new _n,xp=new dt;function Sp(i,e,t,n,s,o,r){const a=new He(0);let l=o===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1;const y=p(b);y===null?g(a,l):y&&y.isColor&&(g(y,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){const y=p(_);y&&(y.isCubeTexture||y.mapping===wo)?(h===void 0&&(h=new nt(new Wt(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ki(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(si)),h.material.toneMapped=Ye.getTransfer(y.colorSpace)!==it,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new nt(new Qi(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ki(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,_){b.getRGB(Ws,zc(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(a,l)},render:v,addToRenderList:m}}function Mp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(T,E,N,U,R){let V=!1;const B=f(U,N,E);o!==B&&(o=B,c(o.object)),V=d(T,U,N,R),V&&p(T,U,N,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,y(T,E,N,U),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,E,N){const U=N.wireframe===!0;let R=n[T.id];R===void 0&&(R={},n[T.id]=R);let V=R[E.id];V===void 0&&(V={},R[E.id]=V);let B=V[U];return B===void 0&&(B=u(l()),V[U]=B),B}function u(T){const E=[],N=[],U=[];for(let R=0;R<t;R++)E[R]=0,N[R]=0,U[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:U,object:T,attributes:{},index:null}}function d(T,E,N,U){const R=o.attributes,V=E.attributes;let B=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){const re=R[H];let D=V[H];if(D===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(D=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(D=T.instanceColor)),re===void 0||re.attribute!==D||D&&re.data!==D.data)return!0;B++}return o.attributesNum!==B||o.index!==U}function p(T,E,N,U){const R={},V=E.attributes;let B=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){let re=V[H];re===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(re=T.instanceColor));const D={};D.attribute=re,re&&re.data&&(D.data=re.data),R[H]=D,B++}o.attributes=R,o.attributesNum=B,o.index=U}function v(){const T=o.newAttributes;for(let E=0,N=T.length;E<N;E++)T[E]=0}function m(T){g(T,0)}function g(T,E){const N=o.newAttributes,U=o.enabledAttributes,R=o.attributeDivisors;N[T]=1,U[T]===0&&(i.enableVertexAttribArray(T),U[T]=1),R[T]!==E&&(i.vertexAttribDivisor(T,E),R[T]=E)}function b(){const T=o.newAttributes,E=o.enabledAttributes;for(let N=0,U=E.length;N<U;N++)E[N]!==T[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function _(T,E,N,U,R,V,B){B===!0?i.vertexAttribIPointer(T,E,N,R,V):i.vertexAttribPointer(T,E,N,U,R,V)}function y(T,E,N,U){v();const R=U.attributes,V=N.getAttributes(),B=E.defaultAttributeValues;for(const G in V){const H=V[G];if(H.location>=0){let te=R[G];if(te===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(te=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(te=T.instanceColor)),te!==void 0){const re=te.normalized,D=te.itemSize,O=e.get(te);if(O===void 0)continue;const ee=O.buffer,q=O.type,Z=O.bytesPerElement,ae=q===i.INT||q===i.UNSIGNED_INT||te.gpuType===Ma;if(te.isInterleavedBufferAttribute){const k=te.data,K=k.stride,se=te.offset;if(k.isInstancedInterleavedBuffer){for(let le=0;le<H.locationSize;le++)g(H.location+le,k.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let le=0;le<H.locationSize;le++)_(H.location+le,D/H.locationSize,q,re,K*Z,(se+D/H.locationSize*le)*Z,ae)}else{if(te.isInstancedBufferAttribute){for(let k=0;k<H.locationSize;k++)g(H.location+k,te.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let k=0;k<H.locationSize;k++)m(H.location+k);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let k=0;k<H.locationSize;k++)_(H.location+k,D/H.locationSize,q,re,D*Z,D/H.locationSize*k*Z,ae)}}else if(B!==void 0){const re=B[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(H.location,re);break;case 3:i.vertexAttrib3fv(H.location,re);break;case 4:i.vertexAttrib4fv(H.location,re);break;default:i.vertexAttrib1fv(H.location,re)}}}}b()}function A(){C();for(const T in n){const E=n[T];for(const N in E){const U=E[N];for(const R in U)h(U[R].object),delete U[R];delete E[N]}delete n[T]}}function x(T){if(n[T.id]===void 0)return;const E=n[T.id];for(const N in E){const U=E[N];for(const R in U)h(U[R].object),delete U[R];delete E[N]}delete n[T.id]}function S(T){for(const E in n){const N=n[E];if(N[T.id]===void 0)continue;const U=N[T.id];for(const R in U)h(U[R].object),delete U[R];delete N[T.id]}}function C(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:x,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Tp(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)r(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];t.update(p,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cp(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==ln&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const C=S===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Rn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==An&&!C)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:x}}function wp(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new En,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):c();else{const b=o?0:n,_=b*4;let y=g.clippingState||null;l.value=y,y=h(p,u,_,d);for(let A=0;A!==_;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==v;++_,y+=4)r.copy(f[_]).applyMatrix4(b,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ep(i){let e=new WeakMap;function t(r,a){return a===Ur?r.mapping=Xi:a===Or&&(r.mapping=qi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ur||a===Or)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Bu(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class Gc extends $c{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fi=4,_l=[.125,.215,.35,.446,.526,.582],li=20,ir=new Gc,yl=new He;let sr=null,or=0,rr=0,ar=!1;const ri=(1+Math.sqrt(5))/2,Di=1/ri,bl=[new L(-ri,Di,0),new L(ri,Di,0),new L(-Di,0,ri),new L(Di,0,ri),new L(0,ri,-Di),new L(0,ri,Di),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class xl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){sr=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),rr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sr,or,rr),this._renderer.xr.enabled=ar,e.scissorTest=!1,Hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sr=this._renderer.getRenderTarget(),or=this._renderer.getActiveCubeFace(),rr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:ys,format:ln,colorSpace:Zi,depthBuffer:!1},s=Sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(o)),this._blurMaterial=Ip(o,e,t)}return s}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ir)}_sceneToCubeUV(e,t,n,s){const a=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(yl),h.toneMapping=Yn,h.autoClear=!1;const d=new ps({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),p=new nt(new Wt,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(yl),v=!0);for(let g=0;g<6;g++){const b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const _=this._cubeSize;Hs(s,b*_,g>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Xi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new nt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,ir)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=bl[(s-o-1)%bl.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new nt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*li-1),v=o/p,m=isFinite(o)?1+Math.floor(h*v):li;m>li&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const g=[];let b=0;for(let S=0;S<li;++S){const C=S/v,M=Math.exp(-C*C/2);g.push(M),S===0?b+=M:S<m&&(b+=2*M)}for(let S=0;S<g.length;S++)g[S]=g[S]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const y=this._sizeLods[s],A=3*y*(s>_-Fi?s-_+Fi:0),x=4*(this._cubeSize-y);Hs(t,A,x,3*y,2*y),l.setRenderTarget(t),l.render(f,ir)}}function Ap(i){const e=[],t=[],n=[];let s=i;const o=i-Fi+1+_l.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-Fi?l=_l[r-i+Fi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,m=2,g=1,b=new Float32Array(v*p*d),_=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let x=0;x<d;x++){const S=x%3*2/3-1,C=x>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];b.set(M,v*p*x),_.set(u,m*p*x);const T=[x,x,x,x,x,x];y.set(T,g*p*x)}const A=new Ut;A.setAttribute("position",new dn(b,v)),A.setAttribute("uv",new dn(_,m)),A.setAttribute("faceIndex",new dn(y,g)),e.push(A),s>Fi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sl(i,e,t){const n=new fi(i,e,t);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ip(i,e,t){const n=new Float32Array(li),s=new L(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ml(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Tl(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Da(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ur||l===Or,h=l===Xi||l===qi;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new xl(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new xl(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Dp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lp(i,e,t,n){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);for(const p in u.morphAttributes){const v=u.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}u.removeEventListener("dispose",r),delete s[u.id];const d=o.get(u);d&&(e.remove(d),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,p=f.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let _=0,y=b.length;_<y;_+=3){const A=b[_+0],x=b[_+1],S=b[_+2];u.push(A,x,x,S,S,A)}}else if(p!==void 0){const b=p.array;v=p.version;for(let _=0,y=b.length/3-1;_<y;_+=3){const A=_+0,x=_+1,S=_+2;u.push(A,x,x,S,S,A)}}else return;const m=new(Uc(u)?Vc:kc)(u,1);m.version=v;const g=o.get(f);g&&e.remove(g),o.set(f,m)}function h(f){const u=o.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Rp(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,o,u*r),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,o,u*r,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function f(u,d,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/r,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,u,0,v,0,p);let g=0;for(let b=0;b<p;b++)g+=d[b]*v[b];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Np(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Up(i,e,t){const n=new WeakMap,s=new gt;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var d=T;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let A=a.attributes.position.count*y,x=1;A>e.maxTextureSize&&(x=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const S=new Float32Array(A*x*4*f),C=new Bc(S,A,x,f);C.type=An,C.needsUpdate=!0;const M=y*4;for(let E=0;E<f;E++){const N=g[E],U=b[E],R=_[E],V=A*x*4*E;for(let B=0;B<N.count;B++){const G=B*M;p===!0&&(s.fromBufferAttribute(N,B),S[V+G+0]=s.x,S[V+G+1]=s.y,S[V+G+2]=s.z,S[V+G+3]=0),v===!0&&(s.fromBufferAttribute(U,B),S[V+G+4]=s.x,S[V+G+5]=s.y,S[V+G+6]=s.z,S[V+G+7]=0),m===!0&&(s.fromBufferAttribute(R,B),S[V+G+8]=s.x,S[V+G+9]=s.y,S[V+G+10]=s.z,S[V+G+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ge(A,x)},n.set(a,u),a.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Op(i,e,t,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class Xc extends Nt{constructor(e,t,n,s,o,r,a,l,c,h=zi){if(h!==zi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=hi),n===void 0&&h===Yi&&(n=ji),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qc=new Nt,Cl=new Xc(1,1),jc=new Bc,Yc=new xu,Kc=new Wc,wl=[],El=[],Al=new Float32Array(16),Il=new Float32Array(9),Pl=new Float32Array(4);function Ji(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=wl[s];if(o===void 0&&(o=new Float32Array(s),wl[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=El[e];t===void 0&&(t=new Int32Array(e),El[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function zp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),St(t,n)}}function $p(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;Il.set(n),i.uniformMatrix3fv(this.addr,!1,Il),St(t,n)}}function Wp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;Al.set(n),i.uniformMatrix4fv(this.addr,!1,Al),St(t,n)}}function Hp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function jp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function Zp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=Nc,o=Cl):o=qc,t.setTexture2D(e||o,s)}function Jp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yc,s)}function em(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kc,s)}function tm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jc,s)}function nm(i){switch(i){case 5126:return Bp;case 35664:return Fp;case 35665:return kp;case 35666:return Vp;case 35674:return zp;case 35675:return $p;case 35676:return Wp;case 5124:case 35670:return Hp;case 35667:case 35671:return Gp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return jp;case 36294:return Yp;case 36295:return Kp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}function im(i,e){i.uniform1fv(this.addr,e)}function sm(i,e){const t=Ji(e,this.size,2);i.uniform2fv(this.addr,t)}function om(i,e){const t=Ji(e,this.size,3);i.uniform3fv(this.addr,t)}function rm(i,e){const t=Ji(e,this.size,4);i.uniform4fv(this.addr,t)}function am(i,e){const t=Ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lm(i,e){const t=Ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cm(i,e){const t=Ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dm(i,e){i.uniform1iv(this.addr,e)}function um(i,e){i.uniform2iv(this.addr,e)}function hm(i,e){i.uniform3iv(this.addr,e)}function fm(i,e){i.uniform4iv(this.addr,e)}function pm(i,e){i.uniform1uiv(this.addr,e)}function mm(i,e){i.uniform2uiv(this.addr,e)}function gm(i,e){i.uniform3uiv(this.addr,e)}function vm(i,e){i.uniform4uiv(this.addr,e)}function _m(i,e,t){const n=this.cache,s=e.length,o=Po(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),St(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||qc,o[r])}function ym(i,e,t){const n=this.cache,s=e.length,o=Po(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),St(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Yc,o[r])}function bm(i,e,t){const n=this.cache,s=e.length,o=Po(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),St(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Kc,o[r])}function xm(i,e,t){const n=this.cache,s=e.length,o=Po(t,s);xt(n,o)||(i.uniform1iv(this.addr,o),St(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||jc,o[r])}function Sm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return om;case 35666:return rm;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return hm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}class Mm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nm(t.type)}}class Tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sm(t.type)}}class Cm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const lr=/(\w+)(\])?(\[|\.)?/g;function Dl(i,e){i.seq.push(e),i.map[e.id]=e}function wm(i,e,t){const n=i.name,s=n.length;for(lr.lastIndex=0;;){const o=lr.exec(n),r=lr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Dl(t,c===void 0?new Mm(a,i,e):new Tm(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Cm(a),Dl(t,f)),t=f}}}class co{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);wm(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ll(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Em=37297;let Am=0;function Im(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Rl=new Be;function Pm(i){Ye._getMatrix(Rl,Ye.workingColorSpace,i);const e=`mat3( ${Rl.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Im(i.getShaderSource(e),r)}else return s}function Dm(i,e){const t=Pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lm(i,e){let t;switch(e){case jd:t="Linear";break;case Yd:t="Reinhard";break;case Kd:t="Cineon";break;case xc:t="ACESFilmic";break;case Zd:t="AgX";break;case Jd:t="Neutral";break;case Qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gs=new L;function Rm(){Ye.getLuminanceCoefficients(Gs);const i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function Um(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Om(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function hs(i){return i!==""}function Ul(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ol(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(Bm,km)}const Fm=new Map;function km(i,e){let t=$e[e];if(t===void 0){const n=Fm.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fa(t)}const Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(i){return i.replace(Vm,zm)}function zm(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $m(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function Gm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Xd:e="ENVMAP_BLENDING_MIX";break;case qd:e="ENVMAP_BLENDING_ADD";break}return e}function Xm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function qm(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=$m(t),c=Wm(t),h=Hm(t),f=Gm(t),u=Xm(t),d=Nm(t),p=Um(o),v=s.createProgram();let m,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hs).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hs).join(`
`),g.length>0&&(g+=`
`)):(m=[Fl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),g=[Fl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Dm("linearToOutputTexel",t.outputColorSpace),Rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),r=fa(r),r=Ul(r,t),r=Ol(r,t),a=fa(a),a=Ul(a,t),a=Ol(a,t),r=Bl(r),a=Bl(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=b+m+r,y=b+g+a,A=Ll(s,s.VERTEX_SHADER,_),x=Ll(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,x),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(E){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(A).trim(),R=s.getShaderInfoLog(x).trim();let V=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,x);else{const G=Nl(s,A,"vertex"),H=Nl(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||R==="")&&(B=!1);B&&(E.diagnostics={runnable:V,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:R,prefix:g}})}s.deleteShader(A),s.deleteShader(x),C=new co(s,v),M=Om(s,v)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Em)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Am++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=x,this}let jm=0;class Ym{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Km(e),t.set(e,n)),n}}class Km{constructor(e){this.id=jm++,this.code=e,this.usedTimes=0}}function Qm(i,e,t,n,s,o,r){const a=new Ia,l=new Ym,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,T,E,N,U){const R=N.fog,V=U.geometry,B=M.isMeshStandardMaterial?N.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),H=G&&G.mapping===wo?G.image.height:null,te=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,D=re!==void 0?re.length:0;let O=0;V.morphAttributes.position!==void 0&&(O=1),V.morphAttributes.normal!==void 0&&(O=2),V.morphAttributes.color!==void 0&&(O=3);let ee,q,Z,ae;if(te){const tt=fn[te];ee=tt.vertexShader,q=tt.fragmentShader}else ee=M.vertexShader,q=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const k=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),se=U.isInstancedMesh===!0,le=U.isBatchedMesh===!0,We=!!M.map,Re=!!M.matcap,Qe=!!G,F=!!M.aoMap,pt=!!M.lightMap,Ie=!!M.bumpMap,Fe=!!M.normalMap,Ee=!!M.displacementMap,ke=!!M.emissiveMap,Ae=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,X=M.clearcoat>0,ne=M.dispersion>0,oe=M.iridescence>0,J=M.sheen>0,Ce=M.transmission>0,fe=w&&!!M.anisotropyMap,_e=X&&!!M.clearcoatMap,je=X&&!!M.clearcoatNormalMap,ce=X&&!!M.clearcoatRoughnessMap,ye=oe&&!!M.iridescenceMap,Pe=oe&&!!M.iridescenceThicknessMap,De=J&&!!M.sheenColorMap,be=J&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,Ve=!!M.specularColorMap,at=!!M.specularIntensityMap,z=Ce&&!!M.transmissionMap,he=Ce&&!!M.thicknessMap,Q=!!M.gradientMap,ie=!!M.alphaMap,ve=M.alphaTest>0,pe=!!M.alphaHash,Ue=!!M.extensions;let mt=Yn;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(mt=i.toneMapping);const wt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:q,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:le,batchingColor:le&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Zi,alphaToCoverage:!!M.alphaToCoverage,map:We,matcap:Re,envMap:Qe,envMapMode:Qe&&G.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:pt,bumpMap:Ie,normalMap:Fe,displacementMap:u&&Ee,emissiveMap:ke,normalMapObjectSpace:Fe&&M.normalMapType===iu,normalMapTangentSpace:Fe&&M.normalMapType===Rc,metalnessMap:Ae,roughnessMap:P,anisotropy:w,anisotropyMap:fe,clearcoat:X,clearcoatMap:_e,clearcoatNormalMap:je,clearcoatRoughnessMap:ce,dispersion:ne,iridescence:oe,iridescenceMap:ye,iridescenceThicknessMap:Pe,sheen:J,sheenColorMap:De,sheenRoughnessMap:be,specularMap:Xe,specularColorMap:Ve,specularIntensityMap:at,transmission:Ce,transmissionMap:z,thicknessMap:he,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Vi&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:ve,alphaHash:pe,combine:M.combine,mapUv:We&&v(M.map.channel),aoMapUv:F&&v(M.aoMap.channel),lightMapUv:pt&&v(M.lightMap.channel),bumpMapUv:Ie&&v(M.bumpMap.channel),normalMapUv:Fe&&v(M.normalMap.channel),displacementMapUv:Ee&&v(M.displacementMap.channel),emissiveMapUv:ke&&v(M.emissiveMap.channel),metalnessMapUv:Ae&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:fe&&v(M.anisotropyMap.channel),clearcoatMapUv:_e&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(M.sheenRoughnessMap.channel),specularMapUv:Xe&&v(M.specularMap.channel),specularColorMapUv:Ve&&v(M.specularColorMap.channel),specularIntensityMapUv:at&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:he&&v(M.thicknessMap.channel),alphaMapUv:ie&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Fe||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(We||ie),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:K,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:O,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:We&&M.map.isVideoTexture===!0&&Ye.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mn,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function g(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)T.push(E),T.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(T,M),_(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function b(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function _(M,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const T=p[M.type];let E;if(T){const N=fn[T];E=Ru.clone(N.uniforms)}else E=M.uniforms;return E}function A(M,T){let E;for(let N=0,U=h.length;N<U;N++){const R=h[N];if(R.cacheKey===T){E=R,++E.usedTimes;break}}return E===void 0&&(E=new qm(i,T,M,o),h.push(E)),E}function x(M){if(--M.usedTimes===0){const T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:A,releaseProgram:x,releaseShaderCache:S,programs:h,dispose:C}}function Zm(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vl(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,d,p,v,m){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:m},i[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=v,g.group=m),e++,g}function a(f,u,d,p,v,m){const g=r(f,u,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function l(f,u,d,p,v,m){const g=r(f,u,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function c(f,u){t.length>1&&t.sort(f||Jm),n.length>1&&n.sort(u||kl),s.length>1&&s.sort(u||kl)}function h(){for(let f=e,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function eg(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Vl,i.set(n,[r])):s>=o.length?(r=new Vl,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function tg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new He};break;case"SpotLight":t={position:new L,direction:new L,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ig=0;function sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function og(i){const e=new tg,t=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,o=new dt,r=new dt;function a(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,b=0,_=0,y=0,A=0,x=0,S=0;c.sort(sg);for(let M=0,T=c.length;M<T;M++){const E=c[M],N=E.color,U=E.intensity,R=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],U);S++}else if(E.isDirectionalLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const G=E.shadow,H=t.get(E);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=E.shadow.matrix,b++}n.directional[d]=B,d++}else if(E.isSpotLight){const B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(N).multiplyScalar(U),B.distance=R,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;const G=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,G.updateMatrices(E),E.castShadow&&x++),n.spotLightMatrix[v]=G.matrix,E.castShadow){const H=t.get(E);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,y++}v++}else if(E.isRectAreaLight){const B=e.get(E);B.color.copy(N).multiplyScalar(U),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const G=E.shadow,H=t.get(E);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=B,p++}else if(E.isHemisphereLight){const B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(U),B.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[g]=B,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-x,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=S,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=S,n.version=ig++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){const _=c[g];if(_.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function zl(i){const e=new og(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function rg(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new zl(i),e.set(s,[a])):o>=r.length?(a=new zl(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class ag extends gi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lg extends gi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ug(i,e,t){let n=new Pa;const s=new ge,o=new ge,r=new gt,a=new ag({depthPacking:nu}),l=new lg,c={},h=t.maxTextureSize,f={[Qn]:kt,[kt]:Qn,[mn]:mn},u=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:cg,fragmentShader:dg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ut;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let g=this.type;this.render=function(x,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const M=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=g!==wn&&this.type===wn,R=g===wn&&this.type!==wn;for(let V=0,B=x.length;V<B;V++){const G=x[V],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const te=H.getFrameExtents();if(s.multiply(te),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/te.x),s.x=o.x*te.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/te.y),s.y=o.y*te.y,H.mapSize.y=o.y)),H.map===null||U===!0||R===!0){const D=this.type!==wn?{minFilter:cn,magFilter:cn}:{};H.map!==null&&H.map.dispose(),H.map=new fi(s.x,s.y,D),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const re=H.getViewportCount();for(let D=0;D<re;D++){const O=H.getViewport(D);r.set(o.x*O.x,o.y*O.y,o.x*O.z,o.y*O.w),N.viewport(r),H.updateMatrices(G,D),n=H.getFrustum(),y(S,C,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===wn&&b(H,C),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,E)};function b(x,S){const C=e.update(v);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new fi(s.x,s.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(S,null,C,u,v,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(S,null,C,d,v,null)}function _(x,S,C,M){let T=null;const E=C.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(E!==void 0)T=E;else if(T=C.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const N=T.uuid,U=S.uuid;let R=c[N];R===void 0&&(R={},c[N]=R);let V=R[U];V===void 0&&(V=T.clone(),R[U]=V,S.addEventListener("dispose",A)),T=V}if(T.visible=S.visible,T.wireframe=S.wireframe,M===wn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:f[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=C}return T}function y(x,S,C,M,T){if(x.visible===!1)return;if(x.layers.test(S.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===wn)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,x.matrixWorld);const U=e.update(x),R=x.material;if(Array.isArray(R)){const V=U.groups;for(let B=0,G=V.length;B<G;B++){const H=V[B],te=R[H.materialIndex];if(te&&te.visible){const re=_(x,te,M,T);x.onBeforeShadow(i,x,S,C,U,re,H),i.renderBufferDirect(C,null,U,re,x,H),x.onAfterShadow(i,x,S,C,U,re,H)}}}else if(R.visible){const V=_(x,R,M,T);x.onBeforeShadow(i,x,S,C,U,V,null),i.renderBufferDirect(C,null,U,V,x,null),x.onAfterShadow(i,x,S,C,U,V,null)}}const N=x.children;for(let U=0,R=N.length;U<R;U++)y(N[U],S,C,M,T)}function A(x){x.target.removeEventListener("dispose",A);for(const C in c){const M=c[C],T=x.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}const hg={[Ar]:Ir,[Pr]:Rr,[Dr]:Nr,[Gi]:Lr,[Ir]:Ar,[Rr]:Pr,[Nr]:Dr,[Lr]:Gi};function fg(i,e){function t(){let z=!1;const he=new gt;let Q=null;const ie=new gt(0,0,0,0);return{setMask:function(ve){Q!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),Q=ve)},setLocked:function(ve){z=ve},setClear:function(ve,pe,Ue,mt,wt){wt===!0&&(ve*=mt,pe*=mt,Ue*=mt),he.set(ve,pe,Ue,mt),ie.equals(he)===!1&&(i.clearColor(ve,pe,Ue,mt),ie.copy(he))},reset:function(){z=!1,Q=null,ie.set(-1,0,0,0)}}}function n(){let z=!1,he=!1,Q=null,ie=null,ve=null;return{setReversed:function(pe){if(he!==pe){const Ue=e.get("EXT_clip_control");he?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);const mt=ve;ve=null,this.setClear(mt)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?k(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(pe){Q!==pe&&!z&&(i.depthMask(pe),Q=pe)},setFunc:function(pe){if(he&&(pe=hg[pe]),ie!==pe){switch(pe){case Ar:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Pr:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Dr:i.depthFunc(i.EQUAL);break;case Lr:i.depthFunc(i.GEQUAL);break;case Rr:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=pe}},setLocked:function(pe){z=pe},setClear:function(pe){ve!==pe&&(he&&(pe=1-pe),i.clearDepth(pe),ve=pe)},reset:function(){z=!1,Q=null,ie=null,ve=null,he=!1}}}function s(){let z=!1,he=null,Q=null,ie=null,ve=null,pe=null,Ue=null,mt=null,wt=null;return{setTest:function(tt){z||(tt?k(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(tt){he!==tt&&!z&&(i.stencilMask(tt),he=tt)},setFunc:function(tt,en,yn){(Q!==tt||ie!==en||ve!==yn)&&(i.stencilFunc(tt,en,yn),Q=tt,ie=en,ve=yn)},setOp:function(tt,en,yn){(pe!==tt||Ue!==en||mt!==yn)&&(i.stencilOp(tt,en,yn),pe=tt,Ue=en,mt=yn)},setLocked:function(tt){z=tt},setClear:function(tt){wt!==tt&&(i.clearStencil(tt),wt=tt)},reset:function(){z=!1,he=null,Q=null,ie=null,ve=null,pe=null,Ue=null,mt=null,wt=null}}}const o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,b=null,_=null,y=null,A=null,x=null,S=new He(0,0,0),C=0,M=!1,T=null,E=null,N=null,U=null,R=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=G>=2);let te=null,re={};const D=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),ee=new gt().fromArray(D),q=new gt().fromArray(O);function Z(z,he,Q,ie){const ve=new Uint8Array(4),pe=i.createTexture();i.bindTexture(z,pe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Q;Ue++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(he+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return pe}const ae={};ae[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),k(i.DEPTH_TEST),r.setFunc(Gi),Ie(!1),Fe(Xa),k(i.CULL_FACE),F(jn);function k(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function K(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function se(z,he){return f[z]!==he?(i.bindFramebuffer(z,he),f[z]=he,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function le(z,he){let Q=d,ie=!1;if(z){Q=u.get(he),Q===void 0&&(Q=[],u.set(he,Q));const ve=z.textures;if(Q.length!==ve.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ue=ve.length;pe<Ue;pe++)Q[pe]=i.COLOR_ATTACHMENT0+pe;Q.length=ve.length,ie=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ie=!0);ie&&i.drawBuffers(Q)}function We(z){return p!==z?(i.useProgram(z),p=z,!0):!1}const Re={[ai]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};Re[Dd]=i.MIN,Re[Ld]=i.MAX;const Qe={[Rd]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[wr]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Er]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,he,Q,ie,ve,pe,Ue,mt,wt,tt){if(z===jn){v===!0&&(K(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),z!==Ad){if(z!==m||tt!==M){if((g!==ai||y!==ai)&&(i.blendEquation(i.FUNC_ADD),g=ai,y=ai),tt)switch(z){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFunc(i.ONE,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,_=null,A=null,x=null,S.set(0,0,0),C=0,m=z,M=tt}return}ve=ve||he,pe=pe||Q,Ue=Ue||ie,(he!==g||ve!==y)&&(i.blendEquationSeparate(Re[he],Re[ve]),g=he,y=ve),(Q!==b||ie!==_||pe!==A||Ue!==x)&&(i.blendFuncSeparate(Qe[Q],Qe[ie],Qe[pe],Qe[Ue]),b=Q,_=ie,A=pe,x=Ue),(mt.equals(S)===!1||wt!==C)&&(i.blendColor(mt.r,mt.g,mt.b,wt),S.copy(mt),C=wt),m=z,M=!1}function pt(z,he){z.side===mn?K(i.CULL_FACE):k(i.CULL_FACE);let Q=z.side===kt;he&&(Q=!Q),Ie(Q),z.blending===Vi&&z.transparent===!1?F(jn):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const ie=z.stencilWrite;a.setTest(ie),ie&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ke(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function Fe(z){z!==wd?(k(i.CULL_FACE),z!==E&&(z===Xa?i.cullFace(i.BACK):z===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),E=z}function Ee(z){z!==N&&(B&&i.lineWidth(z),N=z)}function ke(z,he,Q){z?(k(i.POLYGON_OFFSET_FILL),(U!==he||R!==Q)&&(i.polygonOffset(he,Q),U=he,R=Q)):K(i.POLYGON_OFFSET_FILL)}function Ae(z){z?k(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+V-1),te!==z&&(i.activeTexture(z),te=z)}function w(z,he,Q){Q===void 0&&(te===null?Q=i.TEXTURE0+V-1:Q=te);let ie=re[Q];ie===void 0&&(ie={type:void 0,texture:void 0},re[Q]=ie),(ie.type!==z||ie.texture!==he)&&(te!==Q&&(i.activeTexture(Q),te=Q),i.bindTexture(z,he||ae[z]),ie.type=z,ie.texture=he)}function X(){const z=re[te];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(z){ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function be(z){q.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),q.copy(z))}function Xe(z,he){let Q=c.get(he);Q===void 0&&(Q=new WeakMap,c.set(he,Q));let ie=Q.get(z);ie===void 0&&(ie=i.getUniformBlockIndex(he,z.name),Q.set(z,ie))}function Ve(z,he){const ie=c.get(he).get(z);l.get(he)!==ie&&(i.uniformBlockBinding(he,ie,z.__bindingPointIndex),l.set(he,ie))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,re={},f={},u=new WeakMap,d=[],p=null,v=!1,m=null,g=null,b=null,_=null,y=null,A=null,x=null,S=new He(0,0,0),C=0,M=!1,T=null,E=null,N=null,U=null,R=null,ee.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:k,disable:K,bindFramebuffer:se,drawBuffers:le,useProgram:We,setBlending:F,setMaterial:pt,setFlipSided:Ie,setCullFace:Fe,setLineWidth:Ee,setPolygonOffset:ke,setScissorTest:Ae,activeTexture:P,bindTexture:w,unbindTexture:X,compressedTexImage2D:ne,compressedTexImage3D:oe,texImage2D:ye,texImage3D:Pe,updateUBOMapping:Xe,uniformBlockBinding:Ve,texStorage2D:je,texStorage3D:ce,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:fe,compressedTexSubImage3D:_e,scissor:De,viewport:be,reset:at}}function $l(i,e,t,n){const s=pg(n);switch(t){case wc:return i*e;case Ac:return i*e;case Ic:return i*e*2;case Pc:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Ec:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case so:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vr:case $r:return Math.max(i,16)*Math.max(e,8)/4;case kr:case zr:return Math.max(i,8)*Math.max(e,8)/2;case Wr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lo:case ra:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lc:case la:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ca:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(i){switch(i){case Rn:case Mc:return{byteLength:1,components:1};case _s:case Tc:case ys:return{byteLength:2,components:1};case Ta:case Ca:return{byteLength:2,components:4};case hi:case Ma:case An:return{byteLength:4,components:1};case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function mg(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return d?new OffscreenCanvas(P,w):po("canvas")}function v(P,w,X){let ne=1;const oe=Ae(P);if((oe.width>X||oe.height>X)&&(ne=X/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(ne*oe.width),Ce=Math.floor(ne*oe.height);f===void 0&&(f=p(J,Ce));const fe=w?p(J,Ce):f;return fe.width=J,fe.height=Ce,fe.getContext("2d").drawImage(P,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+J+"x"+Ce+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,w,X,ne,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),w===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),w===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){const Ce=oe?Eo:Ye.getTransfer(ne);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=Ce===it?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(P,w){let X;return P?w===null||w===hi||w===ji?X=i.DEPTH24_STENCIL8:w===An?X=i.DEPTH32F_STENCIL8:w===_s&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hi||w===ji?X=i.DEPTH_COMPONENT24:w===An?X=i.DEPTH_COMPONENT32F:w===_s&&(X=i.DEPTH_COMPONENT16),X}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function x(P){const w=P.target;w.removeEventListener("dispose",x),C(w),w.isVideoTexture&&h.delete(w)}function S(P){const w=P.target;w.removeEventListener("dispose",S),T(w)}function C(P){const w=n.get(P);if(w.__webglInit===void 0)return;const X=P.source,ne=u.get(X);if(ne){const oe=ne[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(P),Object.keys(ne).length===0&&u.delete(X)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const X=P.source,ne=u.get(X);delete ne[w.__cacheKey],r.memory.textures--}function T(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let oe=0;oe<w.__webglFramebuffer[ne].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[ne][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=P.textures;for(let ne=0,oe=X.length;ne<oe;ne++){const J=n.get(X[ne]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(X[ne])}n.remove(P)}let E=0;function N(){E=0}function U(){const P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function R(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){const X=n.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,P,w);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function B(P,w){const X=n.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function G(P,w){const X=n.get(P);if(P.version>0&&X.__version!==P.version){q(X,P,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function H(P,w){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Z(X,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}const te={[Br]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},re={[cn]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},D={[su]:i.NEVER,[du]:i.ALWAYS,[ou]:i.LESS,[Nc]:i.LEQUAL,[ru]:i.EQUAL,[cu]:i.GEQUAL,[au]:i.GREATER,[lu]:i.NOTEQUAL};function O(P,w){if(w.type===An&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===Uo||w.magFilter===Cs||w.magFilter===di||w.minFilter===vn||w.minFilter===Uo||w.minFilter===Cs||w.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,te[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,te[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,te[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Cs&&w.minFilter!==di||w.type===An&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ee(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",x));const ne=w.source;let oe=u.get(ne);oe===void 0&&(oe={},u.set(ne,oe));const J=R(w);if(J!==P.__cacheKey){oe[J]===void 0&&(oe[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),oe[J].usedTimes++;const Ce=oe[P.__cacheKey];Ce!==void 0&&(oe[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(w)),P.__cacheKey=J,P.__webglTexture=oe[J].texture}return X}function q(P,w,X){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);const oe=ee(P,w),J=w.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+X);const Ce=n.get(J);if(J.version!==Ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);const fe=Ye.getPrimaries(Ye.workingColorSpace),_e=w.colorSpace===Xn?null:Ye.getPrimaries(w.colorSpace),je=w.colorSpace===Xn||fe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ce=v(w.image,!1,s.maxTextureSize);ce=ke(w,ce);const ye=o.convert(w.format,w.colorSpace),Pe=o.convert(w.type);let De=_(w.internalFormat,ye,Pe,w.colorSpace,w.isVideoTexture);O(ne,w);let be;const Xe=w.mipmaps,Ve=w.isVideoTexture!==!0,at=Ce.__version===void 0||oe===!0,z=J.dataReady,he=A(w,ce);if(w.isDepthTexture)De=y(w.format===Yi,w.type),at&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,ye,Pe,null));else if(w.isDataTexture)if(Xe.length>0){Ve&&at&&t.texStorage2D(i.TEXTURE_2D,he,De,Xe[0].width,Xe[0].height);for(let Q=0,ie=Xe.length;Q<ie;Q++)be=Xe[Q],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,be.width,be.height,ye,Pe,be.data):t.texImage2D(i.TEXTURE_2D,Q,De,be.width,be.height,0,ye,Pe,be.data);w.generateMipmaps=!1}else Ve?(at&&t.texStorage2D(i.TEXTURE_2D,he,De,ce.width,ce.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,ye,Pe,ce.data)):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,ye,Pe,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ve&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,De,Xe[0].width,Xe[0].height,ce.depth);for(let Q=0,ie=Xe.length;Q<ie;Q++)if(be=Xe[Q],w.format!==ln)if(ye!==null)if(Ve){if(z)if(w.layerUpdates.size>0){const ve=$l(be.width,be.height,w.format,w.type);for(const pe of w.layerUpdates){const Ue=be.data.subarray(pe*ve/be.data.BYTES_PER_ELEMENT,(pe+1)*ve/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,pe,be.width,be.height,1,ye,Ue)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,ce.depth,ye,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,De,be.width,be.height,ce.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,ce.depth,ye,Pe,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,De,be.width,be.height,ce.depth,0,ye,Pe,be.data)}else{Ve&&at&&t.texStorage2D(i.TEXTURE_2D,he,De,Xe[0].width,Xe[0].height);for(let Q=0,ie=Xe.length;Q<ie;Q++)be=Xe[Q],w.format!==ln?ye!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,De,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,be.width,be.height,ye,Pe,be.data):t.texImage2D(i.TEXTURE_2D,Q,De,be.width,be.height,0,ye,Pe,be.data)}else if(w.isDataArrayTexture)if(Ve){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,De,ce.width,ce.height,ce.depth),z)if(w.layerUpdates.size>0){const Q=$l(ce.width,ce.height,w.format,w.type);for(const ie of w.layerUpdates){const ve=ce.data.subarray(ie*Q/ce.data.BYTES_PER_ELEMENT,(ie+1)*Q/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,ye,Pe,ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,Pe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,ye,Pe,ce.data);else if(w.isData3DTexture)Ve?(at&&t.texStorage3D(i.TEXTURE_3D,he,De,ce.width,ce.height,ce.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,Pe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,ye,Pe,ce.data);else if(w.isFramebufferTexture){if(at)if(Ve)t.texStorage2D(i.TEXTURE_2D,he,De,ce.width,ce.height);else{let Q=ce.width,ie=ce.height;for(let ve=0;ve<he;ve++)t.texImage2D(i.TEXTURE_2D,ve,De,Q,ie,0,ye,Pe,null),Q>>=1,ie>>=1}}else if(Xe.length>0){if(Ve&&at){const Q=Ae(Xe[0]);t.texStorage2D(i.TEXTURE_2D,he,De,Q.width,Q.height)}for(let Q=0,ie=Xe.length;Q<ie;Q++)be=Xe[Q],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ye,Pe,be):t.texImage2D(i.TEXTURE_2D,Q,De,ye,Pe,be);w.generateMipmaps=!1}else if(Ve){if(at){const Q=Ae(ce);t.texStorage2D(i.TEXTURE_2D,he,De,Q.width,Q.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Pe,ce)}else t.texImage2D(i.TEXTURE_2D,0,De,ye,Pe,ce);m(w)&&g(ne),Ce.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Z(P,w,X){if(w.image.length!==6)return;const ne=ee(P,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const J=n.get(oe);if(oe.version!==J.__version||ne===!0){t.activeTexture(i.TEXTURE0+X);const Ce=Ye.getPrimaries(Ye.workingColorSpace),fe=w.colorSpace===Xn?null:Ye.getPrimaries(w.colorSpace),_e=w.colorSpace===Xn||Ce===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const je=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!je&&!ce?ye[ie]=v(w.image[ie],!0,s.maxCubemapSize):ye[ie]=ce?w.image[ie].image:w.image[ie],ye[ie]=ke(w,ye[ie]);const Pe=ye[0],De=o.convert(w.format,w.colorSpace),be=o.convert(w.type),Xe=_(w.internalFormat,De,be,w.colorSpace),Ve=w.isVideoTexture!==!0,at=J.__version===void 0||ne===!0,z=oe.dataReady;let he=A(w,Pe);O(i.TEXTURE_CUBE_MAP,w);let Q;if(je){Ve&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Xe,Pe.width,Pe.height);for(let ie=0;ie<6;ie++){Q=ye[ie].mipmaps;for(let ve=0;ve<Q.length;ve++){const pe=Q[ve];w.format!==ln?De!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,pe.width,pe.height,De,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,Xe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,pe.width,pe.height,De,be,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,Xe,pe.width,pe.height,0,De,be,pe.data)}}}else{if(Q=w.mipmaps,Ve&&at){Q.length>0&&he++;const ie=Ae(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Xe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,De,be,ye[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,ye[ie].width,ye[ie].height,0,De,be,ye[ie].data);for(let ve=0;ve<Q.length;ve++){const Ue=Q[ve].image[ie].image;Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,Ue.width,Ue.height,De,be,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,Xe,Ue.width,Ue.height,0,De,be,Ue.data)}}else{Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,De,be,ye[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,De,be,ye[ie]);for(let ve=0;ve<Q.length;ve++){const pe=Q[ve];Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,De,be,pe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,Xe,De,be,pe.image[ie])}}}m(w)&&g(i.TEXTURE_CUBE_MAP),J.__version=oe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ae(P,w,X,ne,oe,J){const Ce=o.convert(X.format,X.colorSpace),fe=o.convert(X.type),_e=_(X.internalFormat,Ce,fe,X.colorSpace),je=n.get(w),ce=n.get(X);if(ce.__renderTarget=w,!je.__hasExternalTextures){const ye=Math.max(1,w.width>>J),Pe=Math.max(1,w.height>>J);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,J,_e,ye,Pe,w.depth,0,Ce,fe,null):t.texImage2D(oe,J,_e,ye,Pe,0,Ce,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,oe,ce.__webglTexture,0,Ie(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,oe,ce.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(P,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const ne=w.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,J=y(w.stencilBuffer,oe),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Ie(w);Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,J,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,P)}else{const ne=w.textures;for(let oe=0;oe<ne.length;oe++){const J=ne[oe],Ce=o.convert(J.format,J.colorSpace),fe=o.convert(J.type),_e=_(J.internalFormat,Ce,fe,J.colorSpace),je=Ie(w);X&&Fe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,_e,w.width,w.height):Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const oe=ne.__webglTexture,J=Ie(w);if(w.depthTexture.format===zi)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(w.depthTexture.format===Yi)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function se(P){const w=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const ne=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=ne}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");K(w.__webglFramebuffer,P)}else if(X){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),k(w.__webglDepthbuffer[ne],P,!1);else{const oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),k(w.__webglDepthbuffer,P,!1);else{const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,w,X){const ne=n.get(P);w!==void 0&&ae(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&se(P)}function We(P){const w=P.texture,X=n.get(P),ne=n.get(w);P.addEventListener("dispose",S);const oe=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,r.memory.textures++),J){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let _e=0;_e<w.mipmaps.length;_e++)X.__webglFramebuffer[fe][_e]=i.createFramebuffer()}else X.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)X.__webglFramebuffer[fe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let fe=0,_e=oe.length;fe<_e;fe++){const je=n.get(oe[fe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&Fe(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<oe.length;fe++){const _e=oe[fe];X.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const je=o.convert(_e.format,_e.colorSpace),ce=o.convert(_e.type),ye=_(_e.internalFormat,je,ce,_e.colorSpace,P.isXRRenderTarget===!0),Pe=Ie(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),k(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),O(i.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)ae(X.__webglFramebuffer[fe][_e],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else ae(X.__webglFramebuffer[fe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,_e=oe.length;fe<_e;fe++){const je=oe[fe],ce=n.get(je);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),O(i.TEXTURE_2D,je),ae(X.__webglFramebuffer,P,je,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(je)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),O(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)ae(X.__webglFramebuffer[_e],P,w,i.COLOR_ATTACHMENT0,fe,_e);else ae(X.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,fe,0);m(w)&&g(fe),t.unbindTexture()}P.depthBuffer&&se(P)}function Re(P){const w=P.textures;for(let X=0,ne=w.length;X<ne;X++){const oe=w[X];if(m(oe)){const J=b(P),Ce=n.get(oe).__webglTexture;t.bindTexture(J,Ce),g(J),t.unbindTexture()}}}const Qe=[],F=[];function pt(P){if(P.samples>0){if(Fe(P)===!1){const w=P.textures,X=P.width,ne=P.height;let oe=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(P),fe=w.length>1;if(fe)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);const je=n.get(w[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,X,ne,0,0,X,ne,oe,i.NEAREST),l===!0&&(Qe.length=0,F.length=0,Qe.push(i.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Qe.push(J),F.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);const je=n.get(w[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ie(P){return Math.min(s.maxSamples,P.samples)}function Fe(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ke(P,w){const X=P.colorSpace,ne=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Zi&&X!==Xn&&(Ye.getTransfer(X)===it?(ne!==ln||oe!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=le,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Fe}function gg(i,e){function t(n,s=Xn){let o;const r=Ye.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===ln)return i.RGBA;if(n===Ac)return i.LUMINANCE;if(n===Ic)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===Dc)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===so||n===oo||n===ro||n===ao)if(r===it)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===so)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===so)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kr||n===Vr||n===zr||n===$r)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===kr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Hr||n===Gr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Wr||n===Hr)return r===it?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Gr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xr||n===qr||n===jr||n===Yr||n===Kr||n===Qr||n===Zr||n===Jr||n===ea||n===ta||n===na||n===ia||n===sa||n===oa)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Xr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jr)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ta)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===ra||n===aa)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===lo)return r===it?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===la||n===ca||n===da)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===lo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===la)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class vg extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class It extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _g={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Nt,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zn({vertexShader:yg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends mi{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const v=new xg,m=t.getContextAttributes();let g=null,b=null;const _=[],y=[],A=new ge;let x=null;const S=new Zt;S.viewport=new gt;const C=new Zt;C.viewport=new gt;const M=[S,C],T=new vg;let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=_[q];return Z===void 0&&(Z=new cr,_[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=_[q];return Z===void 0&&(Z=new cr,_[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=_[q];return Z===void 0&&(Z=new cr,_[q]=Z),Z.getHandSpace()};function U(q){const Z=y.indexOf(q.inputSource);if(Z===-1)return;const ae=_[Z];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||r),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function R(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",V);for(let q=0;q<_.length;q++){const Z=y[q];Z!==null&&(y[q]=null,_[q].disconnect(Z))}E=null,N=null,v.reset(),e.setRenderTarget(g),d=null,u=null,f=null,s=null,b=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",R),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new fi(d.framebufferWidth,d.framebufferHeight,{format:ln,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,ae=null,k=null;m.depth&&(k=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Yi:zi,ae=m.stencil?ji:hi);const K={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(K),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new fi(u.textureWidth,u.textureHeight,{format:ln,type:Rn,depthTexture:new Xc(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(q){for(let Z=0;Z<q.removed.length;Z++){const ae=q.removed[Z],k=y.indexOf(ae);k>=0&&(y[k]=null,_[k].disconnect(ae))}for(let Z=0;Z<q.added.length;Z++){const ae=q.added[Z];let k=y.indexOf(ae);if(k===-1){for(let se=0;se<_.length;se++)if(se>=y.length){y.push(ae),k=se;break}else if(y[se]===null){y[se]=ae,k=se;break}if(k===-1)break}const K=_[k];K&&K.connect(ae)}}const B=new L,G=new L;function H(q,Z,ae){B.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(ae.matrixWorld);const k=B.distanceTo(G),K=Z.projectionMatrix.elements,se=ae.projectionMatrix.elements,le=K[14]/(K[10]-1),We=K[14]/(K[10]+1),Re=(K[9]+1)/K[5],Qe=(K[9]-1)/K[5],F=(K[8]-1)/K[0],pt=(se[8]+1)/se[0],Ie=le*F,Fe=le*pt,Ee=k/(-F+pt),ke=Ee*-F;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ke),q.translateZ(Ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),K[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ae=le+Ee,P=We+Ee,w=Ie-ke,X=Fe+(k-ke),ne=Re*We/P*Ae,oe=Qe*We/P*Ae;q.projectionMatrix.makePerspective(w,X,ne,oe,Ae,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,ae=q.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),T.near=C.near=S.near=Z,T.far=C.far=S.far=ae,(E!==T.near||N!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,N=T.far),S.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;const k=q.parent,K=T.cameras;te(T,k);for(let se=0;se<K.length;se++)te(K[se],k);K.length===2?H(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),re(q,T,k)};function re(q,Z,ae){ae===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ha*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let D=null;function O(q,Z){if(h=Z.getViewerPose(c||r),p=Z,h!==null){const ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let k=!1;ae.length!==T.cameras.length&&(T.cameras.length=0,k=!0);for(let se=0;se<ae.length;se++){const le=ae[se];let We=null;if(d!==null)We=d.getViewport(le);else{const Qe=f.getViewSubImage(u,le);We=Qe.viewport,se===0&&(e.setRenderTargetTextures(b,Qe.colorTexture,u.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(b))}let Re=M[se];Re===void 0&&(Re=new Zt,Re.layers.enable(se),Re.viewport=new gt,M[se]=Re),Re.matrix.fromArray(le.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(le.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(We.x,We.y,We.width,We.height),se===0&&(T.matrix.copy(Re.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),k===!0&&T.cameras.push(Re)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){const se=f.getDepthInformation(ae[0]);se&&se.isValid&&se.texture&&v.init(e,se,s.renderState)}}for(let ae=0;ae<_.length;ae++){const k=y[ae],K=_[ae];k!==null&&K!==void 0&&K.update(k,Z,c||r)}D&&D(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}const ee=new Hc;ee.setAnimationLoop(O),this.setAnimationLoop=function(q){D=q},this.dispose=function(){}}}const oi=new _n,Mg=new dt;function Tg(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(m,g):g.isMeshToonMaterial?(o(m,g),f(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g)):g.isMeshStandardMaterial?(o(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),v(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const b=e.get(g),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,oi.copy(y),oi.x*=-1,oi.y*=-1,oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(oi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const y=_.program;n.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(p(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(b,A);const x=e.render.frame;o[b.id]!==x&&(u(b),o[b.id]=x)}function h(b){const _=f();b.__bindingPointIndex=_;const y=i.createBuffer(),A=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function f(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const _=s[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let x=0,S=y.length;x<S;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let M=0,T=C.length;M<T;M++){const E=C[M];if(d(E,x,M,A)===!0){const N=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let R=0;for(let V=0;V<U.length;V++){const B=U[V],G=v(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+R,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,R),R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,y,A){const x=b.value,S=_+"_"+y;if(A[S]===void 0)return typeof x=="number"||typeof x=="boolean"?A[S]=x:A[S]=x.clone(),!0;{const C=A[S];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return A[S]=x,!0}else if(C.equals(x)===!1)return C.copy(x),!0}return!1}function p(b){const _=b.uniforms;let y=0;const A=16;for(let S=0,C=_.length;S<C;S++){const M=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,E=M.length;T<E;T++){const N=M[T],U=Array.isArray(N.value)?N.value:[N.value];for(let R=0,V=U.length;R<V;R++){const B=U[R],G=v(B),H=y%A,te=H%G.boundary,re=H+te;y+=te,re!==0&&A-re<G.storage&&(y+=A-re),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=G.storage}}}const x=y%A;return x>0&&(y+=A-x),b.__size=y,b.__cache={},this}function v(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function g(){for(const b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:l,update:c,dispose:g}}class wg{constructor(e={}){const{canvas:t=fu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let A=!1,x=0,S=0,C=null,M=-1,T=null;const E=new gt,N=new gt;let U=null;const R=new He(0);let V=0,B=t.width,G=t.height,H=1,te=null,re=null;const D=new gt(0,0,B,G),O=new gt(0,0,B,G);let ee=!1;const q=new Pa;let Z=!1,ae=!1;const k=new dt,K=new dt,se=new L,le=new gt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function Qe(){return C===null?H:1}let F=n;function pt(I,$){return t.getContext(I,$)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sa}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){const $="webgl2";if(F=pt($,I),F===null)throw pt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ie,Fe,Ee,ke,Ae,P,w,X,ne,oe,J,Ce,fe,_e,je,ce,ye,Pe,De,be,Xe,Ve,at,z;function he(){Ie=new Dp(F),Ie.init(),Ve=new gg(F,Ie),Fe=new Cp(F,Ie,e,Ve),Ee=new fg(F,Ie),Fe.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),ke=new Np(F),Ae=new Zm,P=new mg(F,Ie,Ee,Ae,Fe,Ve,ke),w=new Ep(y),X=new Pp(y),ne=new Vu(F),at=new Mp(F,ne),oe=new Lp(F,ne,ke,at),J=new Op(F,oe,ne,ke),De=new Up(F,Fe,P),ce=new wp(Ae),Ce=new Qm(y,w,X,Ie,Fe,at,ce),fe=new Tg(y,Ae),_e=new eg,je=new rg(Ie),Pe=new Sp(y,w,X,Ee,J,d,l),ye=new ug(y,J,Fe),z=new Cg(F,ke,Fe,Ee),be=new Tp(F,Ie,ke),Xe=new Rp(F,Ie,ke),ke.programs=Ce.programs,y.capabilities=Fe,y.extensions=Ie,y.properties=Ae,y.renderLists=_e,y.shadowMap=ye,y.state=Ee,y.info=ke}he();const Q=new Sg(y,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const I=Ie.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Ie.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(B,G,!1))},this.getSize=function(I){return I.set(B,G)},this.setSize=function(I,$,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,G=$,t.width=Math.floor(I*H),t.height=Math.floor($*H),j===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(B*H,G*H).floor()},this.setDrawingBufferSize=function(I,$,j){B=I,G=$,H=j,t.width=Math.floor(I*j),t.height=Math.floor($*j),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(D)},this.setViewport=function(I,$,j,Y){I.isVector4?D.set(I.x,I.y,I.z,I.w):D.set(I,$,j,Y),Ee.viewport(E.copy(D).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(O)},this.setScissor=function(I,$,j,Y){I.isVector4?O.set(I.x,I.y,I.z,I.w):O.set(I,$,j,Y),Ee.scissor(N.copy(O).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(I){Ee.setScissorTest(ee=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){re=I},this.getClearColor=function(I){return I.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(I=!0,$=!0,j=!0){let Y=0;if(I){let W=!1;if(C!==null){const de=C.texture.format;W=de===Aa||de===Ea||de===wa}if(W){const de=C.texture.type,me=de===Rn||de===hi||de===_s||de===ji||de===Ta||de===Ca,Se=Pe.getClearColor(),Me=Pe.getClearAlpha(),Le=Se.r,Oe=Se.g,Te=Se.b;me?(p[0]=Le,p[1]=Oe,p[2]=Te,p[3]=Me,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=Le,v[1]=Oe,v[2]=Te,v[3]=Me,F.clearBufferiv(F.COLOR,0,v))}else Y|=F.COLOR_BUFFER_BIT}$&&(Y|=F.DEPTH_BUFFER_BIT),j&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),_e.dispose(),je.dispose(),Ae.dispose(),w.dispose(),X.dispose(),J.dispose(),at.dispose(),z.dispose(),Ce.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ba),Q.removeEventListener("sessionend",Fa),Jn.stop()};function ie(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=ke.autoReset,$=ye.enabled,j=ye.autoUpdate,Y=ye.needsUpdate,W=ye.type;he(),ke.autoReset=I,ye.enabled=$,ye.autoUpdate=j,ye.needsUpdate=Y,ye.type=W}function pe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ue(I){const $=I.target;$.removeEventListener("dispose",Ue),mt($)}function mt(I){wt(I),Ae.remove(I)}function wt(I){const $=Ae.get(I).programs;$!==void 0&&($.forEach(function(j){Ce.releaseProgram(j)}),I.isShaderMaterial&&Ce.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,j,Y,W,de){$===null&&($=We);const me=W.isMesh&&W.matrixWorld.determinant()<0,Se=md(I,$,j,Y,W);Ee.setMaterial(Y,me);let Me=j.index,Le=1;if(Y.wireframe===!0){if(Me=oe.getWireframeAttribute(j),Me===void 0)return;Le=2}const Oe=j.drawRange,Te=j.attributes.position;let Ke=Oe.start*Le,lt=(Oe.start+Oe.count)*Le;de!==null&&(Ke=Math.max(Ke,de.start*Le),lt=Math.min(lt,(de.start+de.count)*Le)),Me!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,Me.count)):Te!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Te.count));const ut=lt-Ke;if(ut<0||ut===1/0)return;at.setup(W,Y,Se,j,Me);let Ot,Ze=be;if(Me!==null&&(Ot=ne.get(Me),Ze=Xe,Ze.setIndex(Ot)),W.isMesh)Y.wireframe===!0?(Ee.setLineWidth(Y.wireframeLinewidth*Qe()),Ze.setMode(F.LINES)):Ze.setMode(F.TRIANGLES);else if(W.isLine){let we=Y.linewidth;we===void 0&&(we=1),Ee.setLineWidth(we*Qe()),W.isLineSegments?Ze.setMode(F.LINES):W.isLineLoop?Ze.setMode(F.LINE_LOOP):Ze.setMode(F.LINE_STRIP)}else W.isPoints?Ze.setMode(F.POINTS):W.isSprite&&Ze.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ze.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Ze.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const we=W._multiDrawStarts,bn=W._multiDrawCounts,Je=W._multiDrawCount,tn=Me?ne.get(Me).bytesPerElement:1,vi=Ae.get(Y).currentProgram.getUniforms();for(let Vt=0;Vt<Je;Vt++)vi.setValue(F,"_gl_DrawID",Vt),Ze.render(we[Vt]/tn,bn[Vt])}else if(W.isInstancedMesh)Ze.renderInstances(Ke,ut,W.count);else if(j.isInstancedBufferGeometry){const we=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,bn=Math.min(j.instanceCount,we);Ze.renderInstances(Ke,ut,bn)}else Ze.render(Ke,ut)};function tt(I,$,j){I.transparent===!0&&I.side===mn&&I.forceSinglePass===!1?(I.side=kt,I.needsUpdate=!0,Ms(I,$,j),I.side=Qn,I.needsUpdate=!0,Ms(I,$,j),I.side=mn):Ms(I,$,j)}this.compile=function(I,$,j=null){j===null&&(j=I),g=je.get(j),g.init($),_.push(g),j.traverseVisible(function(W){W.isLight&&W.layers.test($.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),I!==j&&I.traverseVisible(function(W){W.isLight&&W.layers.test($.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const Y=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const de=W.material;if(de)if(Array.isArray(de))for(let me=0;me<de.length;me++){const Se=de[me];tt(Se,j,W),Y.add(Se)}else tt(de,j,W),Y.add(de)}),_.pop(),g=null,Y},this.compileAsync=function(I,$,j=null){const Y=this.compile(I,$,j);return new Promise(W=>{function de(){if(Y.forEach(function(me){Ae.get(me).currentProgram.isReady()&&Y.delete(me)}),Y.size===0){W(I);return}setTimeout(de,10)}Ie.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let en=null;function yn(I){en&&en(I)}function Ba(){Jn.stop()}function Fa(){Jn.start()}const Jn=new Hc;Jn.setAnimationLoop(yn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(I){en=I,Q.setAnimationLoop(I),I===null?Jn.stop():Jn.start()},Q.addEventListener("sessionstart",Ba),Q.addEventListener("sessionend",Fa),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera($),$=Q.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,$,C),g=je.get(I,_.length),g.init($),_.push(g),K.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q.setFromProjectionMatrix(K),ae=this.localClippingEnabled,Z=ce.init(this.clippingPlanes,ae),m=_e.get(I,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){const de=y.xr.getDepthSensingMesh();de!==null&&No(de,$,-1/0,y.sortObjects)}No(I,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(te,re),Re=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Re&&Pe.addToRenderList(m,I),this.info.render.frame++,Z===!0&&ce.beginShadows();const j=g.state.shadowsArray;ye.render(j,I,$),Z===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,W=m.transmissive;if(g.setupLights(),$.isArrayCamera){const de=$.cameras;if(W.length>0)for(let me=0,Se=de.length;me<Se;me++){const Me=de[me];Va(Y,W,I,Me)}Re&&Pe.render(I);for(let me=0,Se=de.length;me<Se;me++){const Me=de[me];ka(m,I,Me,Me.viewport)}}else W.length>0&&Va(Y,W,I,$),Re&&Pe.render(I),ka(m,I,$);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,$),at.resetDefaultState(),M=-1,T=null,_.pop(),_.length>0?(g=_[_.length-1],Z===!0&&ce.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function No(I,$,j,Y){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){Y&&le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);const me=J.update(I),Se=I.material;Se.visible&&m.push(I,me,Se,j,le.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){const me=J.update(I),Se=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),le.copy(I.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),le.copy(me.boundingSphere.center)),le.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Se)){const Me=me.groups;for(let Le=0,Oe=Me.length;Le<Oe;Le++){const Te=Me[Le],Ke=Se[Te.materialIndex];Ke&&Ke.visible&&m.push(I,me,Ke,j,le.z,Te)}}else Se.visible&&m.push(I,me,Se,j,le.z,null)}}const de=I.children;for(let me=0,Se=de.length;me<Se;me++)No(de[me],$,j,Y)}function ka(I,$,j,Y){const W=I.opaque,de=I.transmissive,me=I.transparent;g.setupLightsView(j),Z===!0&&ce.setGlobalState(y.clippingPlanes,j),Y&&Ee.viewport(E.copy(Y)),W.length>0&&Ss(W,$,j),de.length>0&&Ss(de,$,j),me.length>0&&Ss(me,$,j),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Va(I,$,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new fi(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?ys:Rn,minFilter:di,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const de=g.state.transmissionRenderTarget[Y.id],me=Y.viewport||E;de.setSize(me.z,me.w);const Se=y.getRenderTarget();y.setRenderTarget(de),y.getClearColor(R),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Re&&Pe.render(j);const Me=y.toneMapping;y.toneMapping=Yn;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),Z===!0&&ce.setGlobalState(y.clippingPlanes,Y),Ss(I,j,Y),P.updateMultisampleRenderTarget(de),P.updateRenderTargetMipmap(de),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Te=0,Ke=$.length;Te<Ke;Te++){const lt=$[Te],ut=lt.object,Ot=lt.geometry,Ze=lt.material,we=lt.group;if(Ze.side===mn&&ut.layers.test(Y.layers)){const bn=Ze.side;Ze.side=kt,Ze.needsUpdate=!0,za(ut,j,Y,Ot,Ze,we),Ze.side=bn,Ze.needsUpdate=!0,Oe=!0}}Oe===!0&&(P.updateMultisampleRenderTarget(de),P.updateRenderTargetMipmap(de))}y.setRenderTarget(Se),y.setClearColor(R,V),Le!==void 0&&(Y.viewport=Le),y.toneMapping=Me}function Ss(I,$,j){const Y=$.isScene===!0?$.overrideMaterial:null;for(let W=0,de=I.length;W<de;W++){const me=I[W],Se=me.object,Me=me.geometry,Le=Y===null?me.material:Y,Oe=me.group;Se.layers.test(j.layers)&&za(Se,$,j,Me,Le,Oe)}}function za(I,$,j,Y,W,de){I.onBeforeRender(y,$,j,Y,W,de),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(y,$,j,Y,I,de),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=kt,W.needsUpdate=!0,y.renderBufferDirect(j,$,Y,W,I,de),W.side=Qn,W.needsUpdate=!0,y.renderBufferDirect(j,$,Y,W,I,de),W.side=mn):y.renderBufferDirect(j,$,Y,W,I,de),I.onAfterRender(y,$,j,Y,W,de)}function Ms(I,$,j){$.isScene!==!0&&($=We);const Y=Ae.get(I),W=g.state.lights,de=g.state.shadowsArray,me=W.state.version,Se=Ce.getParameters(I,W.state,de,$,j),Me=Ce.getProgramCacheKey(Se);let Le=Y.programs;Y.environment=I.isMeshStandardMaterial?$.environment:null,Y.fog=$.fog,Y.envMap=(I.isMeshStandardMaterial?X:w).get(I.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,Le===void 0&&(I.addEventListener("dispose",Ue),Le=new Map,Y.programs=Le);let Oe=Le.get(Me);if(Oe!==void 0){if(Y.currentProgram===Oe&&Y.lightsStateVersion===me)return Wa(I,Se),Oe}else Se.uniforms=Ce.getUniforms(I),I.onBeforeCompile(Se,y),Oe=Ce.acquireProgram(Se,Me),Le.set(Me,Oe),Y.uniforms=Se.uniforms;const Te=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Te.clippingPlanes=ce.uniform),Wa(I,Se),Y.needsLights=vd(I),Y.lightsStateVersion=me,Y.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.lightProbe.value=W.state.probe,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.directionalShadowMap.value=W.state.directionalShadowMap,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotShadowMap.value=W.state.spotShadowMap,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMap.value=W.state.pointShadowMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Oe,Y.uniformsList=null,Oe}function $a(I){if(I.uniformsList===null){const $=I.currentProgram.getUniforms();I.uniformsList=co.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Wa(I,$){const j=Ae.get(I);j.outputColorSpace=$.outputColorSpace,j.batching=$.batching,j.batchingColor=$.batchingColor,j.instancing=$.instancing,j.instancingColor=$.instancingColor,j.instancingMorph=$.instancingMorph,j.skinning=$.skinning,j.morphTargets=$.morphTargets,j.morphNormals=$.morphNormals,j.morphColors=$.morphColors,j.morphTargetsCount=$.morphTargetsCount,j.numClippingPlanes=$.numClippingPlanes,j.numIntersection=$.numClipIntersection,j.vertexAlphas=$.vertexAlphas,j.vertexTangents=$.vertexTangents,j.toneMapping=$.toneMapping}function md(I,$,j,Y,W){$.isScene!==!0&&($=We),P.resetTextureUnits();const de=$.fog,me=Y.isMeshStandardMaterial?$.environment:null,Se=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zi,Me=(Y.isMeshStandardMaterial?X:w).get(Y.envMap||me),Le=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Oe=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Te=!!j.morphAttributes.position,Ke=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color;let ut=Yn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ut=y.toneMapping);const Ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ze=Ot!==void 0?Ot.length:0,we=Ae.get(Y),bn=g.state.lights;if(Z===!0&&(ae===!0||I!==T)){const qt=I===T&&Y.id===M;ce.setState(Y,I,qt)}let Je=!1;Y.version===we.__version?(we.needsLights&&we.lightsStateVersion!==bn.state.version||we.outputColorSpace!==Se||W.isBatchedMesh&&we.batching===!1||!W.isBatchedMesh&&we.batching===!0||W.isBatchedMesh&&we.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&we.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&we.instancing===!1||!W.isInstancedMesh&&we.instancing===!0||W.isSkinnedMesh&&we.skinning===!1||!W.isSkinnedMesh&&we.skinning===!0||W.isInstancedMesh&&we.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&we.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&we.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&we.instancingMorph===!1&&W.morphTexture!==null||we.envMap!==Me||Y.fog===!0&&we.fog!==de||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ce.numPlanes||we.numIntersection!==ce.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==Oe||we.morphTargets!==Te||we.morphNormals!==Ke||we.morphColors!==lt||we.toneMapping!==ut||we.morphTargetsCount!==Ze)&&(Je=!0):(Je=!0,we.__version=Y.version);let tn=we.currentProgram;Je===!0&&(tn=Ms(Y,$,W));let vi=!1,Vt=!1,es=!1;const ht=tn.getUniforms(),un=we.uniforms;if(Ee.useProgram(tn.program)&&(vi=!0,Vt=!0,es=!0),Y.id!==M&&(M=Y.id,Vt=!0),vi||T!==I){Ee.buffers.depth.getReversed()?(k.copy(I.projectionMatrix),mu(k),gu(k),ht.setValue(F,"projectionMatrix",k)):ht.setValue(F,"projectionMatrix",I.projectionMatrix),ht.setValue(F,"viewMatrix",I.matrixWorldInverse);const Un=ht.map.cameraPosition;Un!==void 0&&Un.setValue(F,se.setFromMatrixPosition(I.matrixWorld)),Fe.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ht.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),T!==I&&(T=I,Vt=!0,es=!0)}if(W.isSkinnedMesh){ht.setOptional(F,W,"bindMatrix"),ht.setOptional(F,W,"bindMatrixInverse");const qt=W.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ht.setValue(F,"boneTexture",qt.boneTexture,P))}W.isBatchedMesh&&(ht.setOptional(F,W,"batchingTexture"),ht.setValue(F,"batchingTexture",W._matricesTexture,P),ht.setOptional(F,W,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",W._indirectTexture,P),ht.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",W._colorsTexture,P));const ts=j.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&De.update(W,j,tn),(Vt||we.receiveShadow!==W.receiveShadow)&&(we.receiveShadow=W.receiveShadow,ht.setValue(F,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(un.envMap.value=Me,un.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),Vt&&(ht.setValue(F,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&gd(un,es),de&&Y.fog===!0&&fe.refreshFogUniforms(un,de),fe.refreshMaterialUniforms(un,Y,H,G,g.state.transmissionRenderTarget[I.id]),co.upload(F,$a(we),un,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(co.upload(F,$a(we),un,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ht.setValue(F,"center",W.center),ht.setValue(F,"modelViewMatrix",W.modelViewMatrix),ht.setValue(F,"normalMatrix",W.normalMatrix),ht.setValue(F,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const qt=Y.uniformsGroups;for(let Un=0,On=qt.length;Un<On;Un++){const Ha=qt[Un];z.update(Ha,tn),z.bind(Ha,tn)}}return tn}function gd(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function vd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,$,j){Ae.get(I.texture).__webglTexture=$,Ae.get(I.depthTexture).__webglTexture=j;const Y=Ae.get(I);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,$){const j=Ae.get(I);j.__webglFramebuffer=$,j.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,j=0){C=I,x=$,S=j;let Y=!0,W=null,de=!1,me=!1;if(I){const Me=Ae.get(I);if(Me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(Me.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Me.__hasExternalTextures)P.rebindTextures(I,Ae.get(I.texture).__webglTexture,Ae.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Te=I.depthTexture;if(Me.__boundDepthTexture!==Te){if(Te!==null&&Ae.has(Te)&&(I.width!==Te.image.width||I.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}const Le=I.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(me=!0);const Oe=Ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Oe[$])?W=Oe[$][j]:W=Oe[$],de=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?W=Ae.get(I).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[j]:W=Oe,E.copy(I.viewport),N.copy(I.scissor),U=I.scissorTest}else E.copy(D).multiplyScalar(H).floor(),N.copy(O).multiplyScalar(H).floor(),U=ee;if(Ee.bindFramebuffer(F.FRAMEBUFFER,W)&&Y&&Ee.drawBuffers(I,W),Ee.viewport(E),Ee.scissor(N),Ee.setScissorTest(U),de){const Me=Ae.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me.__webglTexture,j)}else if(me){const Me=Ae.get(I.texture),Le=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,j||0,Le)}M=-1},this.readRenderTargetPixels=function(I,$,j,Y,W,de,me){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){Ee.bindFramebuffer(F.FRAMEBUFFER,Se);try{const Me=I.texture,Le=Me.format,Oe=Me.type;if(!Fe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-Y&&j>=0&&j<=I.height-W&&F.readPixels($,j,Y,W,Ve.convert(Le),Ve.convert(Oe),de)}finally{const Me=C!==null?Ae.get(C).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(I,$,j,Y,W,de,me){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){const Me=I.texture,Le=Me.format,Oe=Me.type;if(!Fe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=I.width-Y&&j>=0&&j<=I.height-W){Ee.bindFramebuffer(F.FRAMEBUFFER,Se);const Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels($,j,Y,W,Ve.convert(Le),Ve.convert(Oe),0);const Ke=C!==null?Ae.get(C).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,Ke);const lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pu(F,lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.deleteBuffer(Te),F.deleteSync(lt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,$=null,j=0){I.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1]);const Y=Math.pow(2,-j),W=Math.floor(I.image.width*Y),de=Math.floor(I.image.height*Y),me=$!==null?$.x:0,Se=$!==null?$.y:0;P.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,me,Se,W,de),Ee.unbindTexture()},this.copyTextureToTexture=function(I,$,j=null,Y=null,W=0){I.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1],$=arguments[2],W=arguments[3]||0,j=null);let de,me,Se,Me,Le,Oe,Te,Ke,lt;const ut=I.isCompressedTexture?I.mipmaps[W]:I.image;j!==null?(de=j.max.x-j.min.x,me=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Me=j.min.x,Le=j.min.y,Oe=j.isBox3?j.min.z:0):(de=ut.width,me=ut.height,Se=ut.depth||1,Me=0,Le=0,Oe=0),Y!==null?(Te=Y.x,Ke=Y.y,lt=Y.z):(Te=0,Ke=0,lt=0);const Ot=Ve.convert($.format),Ze=Ve.convert($.type);let we;$.isData3DTexture?(P.setTexture3D($,0),we=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),we=F.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),we=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const bn=F.getParameter(F.UNPACK_ROW_LENGTH),Je=F.getParameter(F.UNPACK_IMAGE_HEIGHT),tn=F.getParameter(F.UNPACK_SKIP_PIXELS),vi=F.getParameter(F.UNPACK_SKIP_ROWS),Vt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);const es=I.isDataArrayTexture||I.isData3DTexture,ht=$.isDataArrayTexture||$.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const un=Ae.get(I),ts=Ae.get($),qt=Ae.get(un.__renderTarget),Un=Ae.get(ts.__renderTarget);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,qt.__webglFramebuffer),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let On=0;On<Se;On++)es&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(I).__webglTexture,W,Oe+On),I.isDepthTexture?(ht&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get($).__webglTexture,W,lt+On),F.blitFramebuffer(Me,Le,de,me,Te,Ke,de,me,F.DEPTH_BUFFER_BIT,F.NEAREST)):ht?F.copyTexSubImage3D(we,W,Te,Ke,lt+On,Me,Le,de,me):F.copyTexSubImage2D(we,W,Te,Ke,lt+On,Me,Le,de,me);Ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ht?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(we,W,Te,Ke,lt,de,me,Se,Ot,Ze,ut.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(we,W,Te,Ke,lt,de,me,Se,Ot,ut.data):F.texSubImage3D(we,W,Te,Ke,lt,de,me,Se,Ot,Ze,ut):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Te,Ke,de,me,Ot,Ze,ut.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Te,Ke,ut.width,ut.height,Ot,ut.data):F.texSubImage2D(F.TEXTURE_2D,W,Te,Ke,de,me,Ot,Ze,ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,bn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Je),F.pixelStorei(F.UNPACK_SKIP_PIXELS,tn),F.pixelStorei(F.UNPACK_SKIP_ROWS,vi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt),W===0&&$.generateMipmaps&&F.generateMipmap(we),Ee.unbindTexture()},this.copyTextureToTexture3D=function(I,$,j=null,Y=null,W=0){return I.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,I=arguments[2],$=arguments[3],W=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,$,j,Y,W)},this.initRenderTarget=function(I){Ae.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),Ee.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,Ee.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}class Eg extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ag{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dt=new L;class mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),o=st(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qc extends gi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Li;const rs=new L,Ri=new L,Ni=new L,Ui=new ge,as=new ge,Zc=new dt,Xs=new L,ls=new L,qs=new L,Wl=new ge,dr=new ge,Hl=new ge;class Ig extends bt{constructor(e=new Qc){if(super(),this.isSprite=!0,this.type="Sprite",Li===void 0){Li=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ag(t,5);Li.setIndex([0,1,2,0,2,3]),Li.setAttribute("position",new mo(n,3,0,!1)),Li.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=Li,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),Zc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Ni.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;js(Xs.set(-.5,-.5,0),Ni,r,Ri,s,o),js(ls.set(.5,-.5,0),Ni,r,Ri,s,o),js(qs.set(.5,.5,0),Ni,r,Ri,s,o),Wl.set(0,0),dr.set(1,0),Hl.set(1,1);let a=e.ray.intersectTriangle(Xs,ls,qs,!1,rs);if(a===null&&(js(ls.set(-.5,.5,0),Ni,r,Ri,s,o),dr.set(0,1),a=e.ray.intersectTriangle(Xs,qs,ls,!1,rs),a===null))return;const l=e.ray.origin.distanceTo(rs);l<e.near||l>e.far||t.push({distance:l,point:rs.clone(),uv:Xt.getInterpolation(rs,Xs,ls,qs,Wl,dr,Hl,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function js(i,e,t,n,s,o){Ui.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(as.x=o*Ui.x-s*Ui.y,as.y=s*Ui.x+o*Ui.y):as.copy(Ui),i.copy(e),i.x+=as.x,i.y+=as.y,i.applyMatrix4(Zc)}class go extends gi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vo=new L,_o=new L,Gl=new dt,cs=new Io,Ys=new Ao,ur=new L,Xl=new L;class Jc extends bt{constructor(e=new Ut,t=new go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)vo.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vo.distanceTo(_o);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),Ys.radius+=o,e.ray.intersectsSphere(Ys)===!1)return;Gl.copy(s).invert(),cs.copy(e.ray).applyMatrix4(Gl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=d,m=p-1;v<m;v+=c){const g=h.getX(v),b=h.getX(v+1),_=Ks(this,e,cs,l,g,b);_&&t.push(_)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=Ks(this,e,cs,l,v,m);g&&t.push(g)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=d,m=p-1;v<m;v+=c){const g=Ks(this,e,cs,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=Ks(this,e,cs,l,p-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ks(i,e,t,n,s,o){const r=i.geometry.attributes.position;if(vo.fromBufferAttribute(r,s),_o.fromBufferAttribute(r,o),t.distanceSqToSegment(vo,_o,ur,Xl)>n)return;ur.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ur);if(!(l<e.near||l>e.far))return{distance:l,point:Xl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ql=new L,jl=new L;class ed extends Jc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)ql.fromBufferAttribute(t,s),jl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ql.distanceTo(jl);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Do extends Nt{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new ge:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],o=[],r=[],a=new L,l=new dt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ct(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(Ct(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let p=1;p<=e;p++)o[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class td extends Nn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pg extends td{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function La(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const Qs=new L,hr=new La,fr=new La,pr=new La;class pa extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Qs.subVectors(s[0],s[1]).add(s[0]),c=Qs);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Qs.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),hr.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),fr.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),pr.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(hr.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),fr.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),pr.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hr.calc(l),fr.calc(l),pr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yl(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function Dg(i,e){const t=1-i;return t*t*e}function Lg(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function ms(i,e,t,n){return Dg(i,e)+Lg(i,t)+Rg(i,n)}function Ng(i,e){const t=1-i;return t*t*t*e}function Ug(i,e){const t=1-i;return 3*t*t*i*e}function Og(i,e){return 3*(1-i)*i*i*e}function Bg(i,e){return i*i*i*e}function gs(i,e,t,n,s){return Ng(i,e)+Ug(i,t)+Og(i,n)+Bg(i,s)}class Fg extends Nn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gs(e,s.x,o.x,r.x,a.x),gs(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kg extends Nn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gs(e,s.x,o.x,r.x,a.x),gs(e,s.y,o.y,r.y,a.y),gs(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vg extends Nn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zg extends Nn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $g extends Nn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ms(e,s.x,o.x,r.x),ms(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nd extends Nn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ms(e,s.x,o.x,r.x),ms(e,s.y,o.y,r.y),ms(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wg extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(Yl(a,l.x,c.x,h.x,f.x),Yl(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Hg=Object.freeze({__proto__:null,ArcCurve:Pg,CatmullRomCurve3:pa,CubicBezierCurve:Fg,CubicBezierCurve3:kg,EllipseCurve:td,LineCurve:Vg,LineCurve3:zg,QuadraticBezierCurve:$g,QuadraticBezierCurve3:nd,SplineCurve:Wg});class Gn extends Ut{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],d=[];let p=0;const v=[],m=n/2;let g=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function b(){const y=new L,A=new L;let x=0;const S=(t-e)/n;for(let C=0;C<=o;C++){const M=[],T=C/o,E=T*(t-e)+e;for(let N=0;N<=s;N++){const U=N/s,R=U*l+a,V=Math.sin(R),B=Math.cos(R);A.x=E*V,A.y=-T*n+m,A.z=E*B,f.push(A.x,A.y,A.z),y.set(V,S,B).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-T),M.push(p++)}v.push(M)}for(let C=0;C<s;C++)for(let M=0;M<o;M++){const T=v[M][C],E=v[M+1][C],N=v[M+1][C+1],U=v[M][C+1];(e>0||M!==0)&&(h.push(T,E,U),x+=3),(t>0||M!==o-1)&&(h.push(E,N,U),x+=3)}c.addGroup(g,x,0),g+=x}function _(y){const A=p,x=new ge,S=new L;let C=0;const M=y===!0?e:t,T=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),p++;const E=p;for(let N=0;N<=s;N++){const R=N/s*l+a,V=Math.cos(R),B=Math.sin(R);S.x=M*B,S.y=m*T,S.z=M*V,f.push(S.x,S.y,S.z),u.push(0,T,0),x.x=V*.5+.5,x.y=B*.5*T+.5,d.push(x.x,x.y),p++}for(let N=0;N<s;N++){const U=A+N,R=E+N;y===!0?h.push(R,R+1,U):h.push(R+1,R,U),C+=3}c.addGroup(g,C,y===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Zs=new L,Js=new L,mr=new L,eo=new Xt;class Gg extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),o=Math.cos(fs*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:v,b:m,c:g}=eo;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),eo.getNormal(mr),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let b=0;b<3;b++){const _=(b+1)%3,y=f[b],A=f[_],x=eo[h[b]],S=eo[h[_]],C=`${y}_${A}`,M=`${A}_${y}`;M in u&&u[M]?(mr.dot(u[M].normal)<=o&&(d.push(x.x,x.y,x.z),d.push(S.x,S.y,S.z)),u[M]=null):C in u||(u[C]={index0:c[b],index1:c[_],normal:mr.clone()})}}for(const p in u)if(u[p]){const{index0:v,index1:m}=u[p];Zs.fromBufferAttribute(a,v),Js.fromBufferAttribute(a,m),d.push(Zs.x,Zs.y,Zs.z),d.push(Js.x,Js.y,Js.z)}this.setAttribute("position",new vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class yo extends Ut{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new L,u=new L,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const b=[],_=g/n;let y=0;g===0&&r===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const x=A/t;f.x=-e*Math.cos(s+x*o)*Math.sin(r+_*a),f.y=e*Math.cos(r+_*a),f.z=e*Math.sin(s+x*o)*Math.sin(r+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(x+y,1-_),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){const _=h[g][b+1],y=h[g][b],A=h[g+1][b],x=h[g+1][b+1];(g!==0||r>0)&&d.push(_,y,x),(g!==n-1||l<Math.PI)&&d.push(y,A,x)}this.setIndex(d),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bo extends Ut{constructor(e=new nd(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,l=new L,c=new ge;let h=new L;const f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function v(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),b(),g()}function m(_){h=e.getPointAt(_/t,h);const y=r.normals[_],A=r.binormals[_];for(let x=0;x<=s;x++){const S=x/s*Math.PI*2,C=Math.sin(S),M=-Math.cos(S);l.x=M*y.x+C*A.x,l.y=M*y.y+C*A.y,l.z=M*y.z+C*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){const A=(s+1)*(_-1)+(y-1),x=(s+1)*_+(y-1),S=(s+1)*_+y,C=(s+1)*(_-1)+y;p.push(A,x,C),p.push(x,S,C)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new bo(new Hg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ft extends gi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class id extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xg extends id{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gr=new dt,Kl=new L,Ql=new L;class qg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kl),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),gr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jg extends qg{constructor(){super(new Gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vr extends id{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new jg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zl=new dt;class Yg{constructor(e,t,n=0,s=1/0){this.ray=new Io(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,t=!0,n=[]){return ma(e,this,n,t),n.sort(Jl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)ma(e[s],this,n,t);return n.sort(Jl),n}}function Jl(i,e){return i.distance-e.distance}function ma(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)ma(o[r],e,t,!0)}}class ec{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kg extends ed{constructor(e=10,t=10,n=4473924,s=8947848){n=new He(n),s=new He(s);const o=t/2,r=e/t,a=e/2,l=[],c=[];for(let u=0,d=0,p=-a;u<=t;u++,p+=r){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=u===o?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}const h=new Ut;h.setAttribute("position",new vt(l,3)),h.setAttribute("color",new vt(c,3));const f=new go({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Qg extends mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sa);const tc={type:"change"},Ra={type:"start"},sd={type:"end"},to=new Io,nc=new En,Zg=Math.cos(70*hu.DEG2RAD),yt=new L,Bt=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_r=1e-6;class Jg extends Qg{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ht.ROTATE,MIDDLE:Ht.DOLLY,RIGHT:Ht.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new pi,this._lastTargetPosition=new L,this._quat=new pi().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ec,this._sphericalDelta=new ec,this._scale=1,this._panOffset=new L,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new L,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t0.bind(this),this._onPointerDown=e0.bind(this),this._onPointerUp=n0.bind(this),this._onContextMenu=c0.bind(this),this._onMouseWheel=o0.bind(this),this._onKeyDown=r0.bind(this),this._onTouchStart=a0.bind(this),this._onTouchMove=l0.bind(this),this._onMouseDown=i0.bind(this),this._onMouseMove=s0.bind(this),this._interceptControlDown=d0.bind(this),this._interceptControlUp=u0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tc),this.update(),this.state=rt.NONE}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bt:n>Math.PI&&(n-=Bt),s<-Math.PI?s+=Bt:s>Math.PI&&(s-=Bt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=yt.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(to.origin.copy(this.object.position),to.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(to.direction))<Zg?this.object.lookAt(this.target):(nc.setFromNormalAndCoplanarPoint(this.object.up,this.target),to.intersectPlane(nc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>_r||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_r||this._lastTargetPosition.distanceToSquared(this.target)>_r?(this.dispatchEvent(tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bt/60*this.autoRotateSpeed*e:Bt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let o=yt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Bt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Bt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Bt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Bt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function e0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function t0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function n0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sd),this.state=rt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function i0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=rt.DOLLY;break;case Ht.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}break;case Ht.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Ra)}function s0(i){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function o0(i){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(i.preventDefault(),this.dispatchEvent(Ra),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sd))}function r0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function a0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=rt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=rt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Ra)}function l0(i){switch(this._trackPointer(i),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=rt.NONE}}function c0(i){this.enabled!==!1&&i.preventDefault()}function d0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const pn=new Map;function Na(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function et(i,e,t,n,s,o){i.beginPath(),i.moveTo(e+o,t),i.arcTo(e+n,t,e+n,t+s,o),i.arcTo(e+n,t+s,e,t+s,o),i.arcTo(e,t+s,e,t,o),i.arcTo(e,t,e+n,t,o),i.closePath()}function yr(i,e,t,n){const s=i.category==="plc"||i.category==="plc_io"?JSON.stringify(n?.leds??{})+(n?.powered?"P":"0"):i.category==="contactor"||i.category==="relay"||i.category==="thermal"?`${n?.energized?"E":"0"}_${n?.tripped?"T":"0"}`:i.category==="mccb"||i.category==="mcb"?`${n?.closed?"1":"0"}`:"",o=`${i.model}|${e}|${t??""}|${s}`,r=pn.get(o);if(r)return r;const a=i.widthMm/i.heightMm,l=512,c=Math.max(128,Math.min(768,Math.round(l*a))),[h,f]=Na(c,l);f.fillStyle=i.bodyColor,f.fillRect(0,0,c,l),i.category==="mccb"?h0(f,c,l,i,e,!!n?.closed):i.category==="mcb"?f0(f,c,l,i,e,!!n?.closed):i.category==="psu"?p0(f,c,l,i,e,!!n?.powered):i.category==="plc"||i.category==="plc_io"?m0(f,c,l,i,e,n):i.category==="vfd"?x0(f,c,l,i,e,t):i.category==="servo"?S0(f,c,l,i,e,t):i.category==="ssr"?M0(f,c,l,i,e,!!n?.energized):i.category==="pe_bar"?T0(f,c,l,e):i.category==="contactor"?g0(f,c,l,i,e,!!n?.energized):i.category==="thermal"?v0(f,c,l,i,e,!!n?.tripped):i.category==="relay"?_0(f,c,l,i,e,!!n?.energized):i.category==="terminal_block"?y0(f,c,l,i,e):i.category==="door_hmi"?b0(f,c,l,i,e,n):C0(f,c,l,i,e,t);const u=new Do(h);if(u.colorSpace=Pt,u.anisotropy=4,u.needsUpdate=!0,pn.size>160){const d=pn.keys().next().value;d&&(pn.get(d)?.dispose(),pn.delete(d))}return pn.set(o,u),u}function h0(i,e,t,n,s,o){i.strokeStyle="#334155",i.lineWidth=6,i.strokeRect(4,4,e-8,t-8),i.fillStyle="#0f1419",i.fillRect(10,8,e-20,44),i.fillStyle="#cbd5e1",i.font="bold 20px monospace",i.textAlign="center",["1","3","5"].forEach((l,c)=>{const h=e*(.22+c*.28);i.fillText(l,h,36)}),i.fillStyle="#15803d",et(i,18,72,e-36,t*.52,8),i.fill(),i.fillStyle="#141a21",et(i,28,108,e-56,t*.52-46,5),i.fill(),i.fillStyle="#ffffff",i.font="bold 18px sans-serif",i.textAlign="left",i.fillText("ComPacT",30,96),i.textAlign="right",i.fillText(n.brand,e-30,96);const r=e*.28,a=e/2-r/2;i.fillStyle="#090d11",et(i,a,128,r,140,6),i.fill(),i.fillStyle=o?"#ef4444":"#22c55e",et(i,a+8,o?138:220,r-16,36,4),i.fill(),i.fillStyle="#ffffff",i.font="bold 20px sans-serif",i.textAlign="center",i.fillText(o?"I ON":"O OFF",e/2,o?163:245),i.fillStyle="#1e293b",i.fillRect(e*.65,130,e*.24,120),i.fillStyle="#e2e8f0",i.font="bold 13px monospace",i.textAlign="left",i.fillText(n.model,e*.67,152),i.fillStyle="#94a3b8",i.font="11px monospace",i.fillText("Ui 800V",e*.67,174),i.fillText("In 100A",e*.67,194),i.fillText("3P AC400V",e*.67,214),i.fillStyle="#334155",et(i,22,t-155,e-44,86,6),i.fill(),i.fillStyle="#f8fafc",i.font="bold 24px monospace",i.textAlign="center",i.fillText(s,e/2,t-115),i.fillStyle="#94a3b8",i.font="14px monospace",i.fillText(n.model,e/2,t-86),i.fillStyle="#0f1419",i.fillRect(10,t-52,e-20,44),i.fillStyle="#cbd5e1",i.font="bold 20px monospace",["2","4","6"].forEach((l,c)=>{const h=e*(.22+c*.28);i.fillText(l,h,t-22)})}function f0(i,e,t,n,s,o){const r=n.poles?.length??2;i.fillStyle="#eef2f6",i.fillRect(0,0,e,t),i.strokeStyle="#cbd5e1",i.lineWidth=3,i.strokeRect(2,2,e-4,t-4);for(let a=1;a<r;a++){const l=e/r*a;i.strokeStyle="#94a3b8",i.lineWidth=2,i.beginPath(),i.moveTo(l,0),i.lineTo(l,t),i.stroke()}i.fillStyle="#d1d5db",i.fillRect(4,4,e-8,56),i.fillRect(4,t-60,e-8,56);for(let a=0;a<r;a++){const l=e/r*(a+.5);[32,t-32].forEach(c=>{i.fillStyle="#64748b",i.beginPath(),i.arc(l,c,Math.min(14,e/(r*3.4)),0,Math.PI*2),i.fill(),i.strokeStyle="#334155",i.lineWidth=2,i.beginPath(),i.moveTo(l-7,c),i.lineTo(l+7,c),i.stroke()})}i.fillStyle="#15803d",i.font=`bold ${r===1?16:20}px sans-serif`,i.textAlign="left",i.fillText(n.brand,10,106),i.fillStyle="#334155",i.font=`bold ${r===1?14:17}px monospace`,i.fillText(n.model,10,134),i.fillStyle="#0f172a",et(i,8,152,e-16,36,4),i.fill(),i.fillStyle="#f8fafc",i.font="bold 22px monospace",i.textAlign="center",i.fillText(s,e/2,178);for(let a=0;a<r;a++){const l=e/r*(a+.5);i.fillStyle=o?"#ef4444":"#22c55e",i.fillRect(l-12,214,24,16)}i.fillStyle="#1e293b",et(i,8,250,e-16,86,6),i.fill(),i.fillStyle=o?"#0f172a":"#334155",et(i,12,o?256:292,e-24,38,4),i.fill(),i.fillStyle="#ffffff",i.font="bold 18px sans-serif",i.textAlign="center",i.fillText(o?"I-ON":"O-OFF",e/2,o?282:318)}function p0(i,e,t,n,s,o){i.fillStyle="#cbd5e1",i.fillRect(0,0,e,t),i.fillStyle="#1e293b",i.fillRect(10,8,e-20,62),i.fillStyle="#38bdf8",i.font="bold 14px monospace",i.textAlign="center",["+V","+V","-V","-V"].forEach((r,a)=>{i.fillText(r,28+a*((e-56)/3),56)}),i.fillStyle="#0c4a6e",et(i,12,82,e-24,t-164,6),i.fill(),i.fillStyle="#dc2626",et(i,24,102,74,38,4),i.fill(),i.fillStyle="#ffffff",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText("MW",61,130),i.fillStyle=o?"#22c55e":"#334155",i.beginPath(),i.arc(e-44,120,11,0,Math.PI*2),i.fill(),i.fillStyle="#e0f2fe",i.font="bold 13px sans-serif",i.fillText("DC OK",e-44,146),i.fillStyle="#ffffff",i.font="bold 26px monospace",i.textAlign="left",i.fillText(n.model,24,198),i.fillStyle="#bae6fd",i.font="16px monospace",i.fillText("INPUT: 100-240VAC",24,236),i.fillText("OUTPUT: 24VDC 10A",24,264),i.fillText("240W DIN RAIL PSU",24,292),i.fillStyle="#0f172a",et(i,24,t-150,e-48,44,5),i.fill(),i.fillStyle="#38bdf8",i.font="bold 24px monospace",i.textAlign="center",i.fillText(s,e/2,t-120),i.fillStyle="#1e293b",i.fillRect(10,t-70,e-20,62),i.fillStyle="#fbbf24",i.font="bold 16px monospace",["L","N","PE"].forEach((r,a)=>{i.fillText(r,44+a*((e-88)/2),t-28)})}function m0(i,e,t,n,s,o){const r=n.category==="plc",a=n.brand==="Mitsubishi",l=n.brand==="Inovance";i.fillStyle=l?"#d8e0ea":a?"#272e38":"#3b4252",i.fillRect(0,0,e,t),i.fillStyle=l?"#94a3b8":a?"#1b2028":"#2e3440",i.fillRect(4,4,e-8,72),i.fillRect(4,t-76,e-8,72),i.fillStyle=l?"#edf2f7":a?"#323a46":"#4c566a",i.fillRect(8,86,e-16,t-172),i.strokeStyle=l?"#cbd5e1":"#64748b",i.lineWidth=2,i.strokeRect(8,86,e-16,t-172),i.fillStyle=l?"#ea580c":a?"#dc2626":"#009999",i.fillRect(14,96,e-28,34),i.fillStyle="#ffffff",i.font=`bold ${r?20:15}px sans-serif`,i.textAlign="left",i.fillText(l?"INOVANCE 汇川":a?"MITSUBISHI 三菱":r?"SIEMENS":"SM1223",22,120),r&&(i.textAlign="right",i.font="bold 16px sans-serif",i.fillText(n.series,e-22,120));const c=o?.leds??{},h=l?"#0f172a":"#e2e8f0",f=l?"#475569":"#cbd5e1";r&&([{label:a?"PWR/RUN":"RUN/STOP",on:!!c.RUN,color:c.RUN?"#22c55e":"#f59e0b"},{label:"ERR",on:!!c.ERROR,color:"#ef4444"},{label:l?"ECAT":a?"BAT":"MAINT",on:l&&!!c.RUN,color:"#38bdf8"}].forEach((_,y)=>{const A=160+y*28;i.fillStyle=_.on?_.color:o?.powered&&y===0?"#f59e0b":"#1e293b",i.fillRect(24,A-10,14,14),i.fillStyle=h,i.font="bold 13px monospace",i.textAlign="left",i.fillText(_.label,46,A+2)}),i.fillStyle=h,i.font="bold 18px monospace",i.textAlign="left",i.fillText(n.model.slice(0,14),22,275),i.fillStyle=f,i.font="13px monospace",i.fillText(a?"iQ-F / FX":l?"EtherCAT PLC":"DC/DC/DC",22,298),i.fillStyle="#0f172a",et(i,22,344,118,36,4),i.fill(),i.fillStyle=l?"#fb923c":a?"#f87171":"#38bdf8",i.font="bold 22px monospace",i.textAlign="center",i.fillText(s,81,370));const u=n.terminals.filter(b=>b.role==="di"),d=r?e*.44:18,p=e-d-20;i.fillStyle="#1e293b",i.fillRect(d-6,144,p+12,92),i.fillStyle="#94a3b8",i.font="bold 13px monospace",i.textAlign="left",i.fillText("DI (输入状态)",d,162),u.forEach((b,_)=>{const y=_%8,A=Math.floor(_/8),x=d+y*Math.min(34,p/Math.min(8,u.length)),S=180+A*30,C=!!c[b.plcAddr??b.id];i.fillStyle=C?"#22c55e":"#0f172a",i.fillRect(x,S,14,14),C&&(i.strokeStyle="#86efac",i.lineWidth=2,i.strokeRect(x-1,S-1,16,16)),i.fillStyle="#cbd5e1",i.font="10px monospace",i.fillText(b.id.replace("I",""),x-1,S+25)});const v=n.terminals.filter(b=>b.role==="dq");i.fillStyle="#1e293b",i.fillRect(d-6,260,p+12,92),i.fillStyle="#94a3b8",i.font="bold 13px monospace",i.textAlign="left",i.fillText("DQ (输出状态)",d,278),v.forEach((b,_)=>{const y=_%8,A=Math.floor(_/8),x=d+y*Math.min(34,p/Math.min(8,v.length)),S=296+A*30,C=!!c[b.plcAddr??b.id];i.fillStyle=C?"#10d9a0":"#0f172a",i.fillRect(x,S,14,14),C&&(i.strokeStyle="#6ee7b7",i.lineWidth=2,i.strokeRect(x-1,S-1,16,16)),i.fillStyle="#cbd5e1",i.font="10px monospace",i.fillText(b.id.replace("Q",""),x-1,S+25)}),i.fillStyle="#cbd5e1",i.font="bold 11px monospace",i.textAlign="center",n.terminals.filter(b=>b.side==="top").forEach(b=>{const _=(b.rx+n.widthMm/2)/n.widthMm*e;i.fillText(b.id,_,56)}),n.terminals.filter(b=>b.side==="bottom").forEach(b=>{const _=(b.rx+n.widthMm/2)/n.widthMm*e;i.fillText(b.id,_,t-36)})}function g0(i,e,t,n,s,o){i.fillStyle="#20262e",i.fillRect(0,0,e,t),i.strokeStyle="#374151",i.lineWidth=4,i.strokeRect(2,2,e-4,t-4),i.fillStyle="#111827",i.fillRect(6,6,e-12,68),i.fillStyle="#e2e8f0",i.font="bold 15px monospace",i.textAlign="center",["1L1","3L2","5L3","13"].forEach((r,a)=>{i.fillText(r,28+a*((e-56)/3),50)}),i.fillStyle="#15803d",i.fillRect(10,128,e-20,44),i.fillStyle="#ffffff",i.font="bold 18px sans-serif",i.textAlign="left",i.fillText("TeSys",18,157),i.textAlign="right",i.font="bold 15px sans-serif",i.fillText(n.brand,e-18,157),i.fillStyle="#f8fafc",i.font="bold 20px monospace",i.textAlign="left",i.fillText(s,18,108),i.textAlign="right",i.fillStyle="#94a3b8",i.font="15px monospace",i.fillText(n.model,e-18,108),i.fillStyle="#0f172a",et(i,e/2-42,198,84,96,6),i.fill(),i.fillStyle=o?"#22c55e":"#475569",et(i,e/2-26,o?216:230,52,52,4),i.fill(),i.fillStyle="#ffffff",i.font="bold 16px sans-serif",i.textAlign="center",i.fillText(o?"吸合":"释放",e/2,o?248:262),i.fillStyle="#38bdf8",i.font="bold 15px monospace",i.textAlign="right",i.fillText("A1+",e-12,192),i.fillText("A2-",e-12,t-140),i.fillStyle="#94a3b8",i.font="14px monospace",i.textAlign="center",i.fillText("24V DC COIL",e/2,t-102),i.fillStyle="#111827",i.fillRect(6,t-74,e-12,68),i.fillStyle="#e2e8f0",i.font="bold 15px monospace",["2T1","4T2","6T3","14"].forEach((r,a)=>{i.fillText(r,28+a*((e-56)/3),t-30)})}function v0(i,e,t,n,s,o){i.fillStyle="#242b33",i.fillRect(0,0,e,t),i.fillStyle="#15803d",i.fillRect(10,62,e-20,38),i.fillStyle="#ffffff",i.font="bold 18px sans-serif",i.textAlign="left",i.fillText(`${s} ${n.model}`,18,88),i.strokeStyle="#94a3b8",i.lineWidth=4,i.beginPath(),i.arc(e*.3,t*.5,40,0,Math.PI*2),i.stroke(),i.fillStyle="#2563eb",et(i,e*.54,t*.34,48,48,6),i.fill(),i.fillStyle="#dc2626",et(i,e*.74,t*.34,48,48,6),i.fill(),i.fillStyle=o?"#dc2626":"#16a34a",et(i,16,t*.68,e-32,46,6),i.fill(),i.fillStyle="#ffffff",i.font="bold 20px sans-serif",i.textAlign="center",i.fillText(o?"⚠ 过载脱扣":"正常 (95-96闭)",e/2,t*.68+30),i.fillStyle="#cbd5e1",i.font="bold 15px monospace",i.fillText("95NC    97NO",e/2,40),i.fillText("96NC    98NO",e/2,t-22)}function _0(i,e,t,n,s,o){i.fillStyle="#1f2937",i.fillRect(0,0,e,t),i.fillStyle=o?"#451a03":"#26303d",et(i,10,74,e-20,t-150,8),i.fill(),i.strokeStyle=o?"#f59e0b":"#64748b",i.lineWidth=4,i.stroke(),i.fillStyle=o?"#f59e0b":"#b45309",et(i,24,155,e-48,130,5),i.fill(),i.strokeStyle=o?"#fde68a":"#78350f",i.lineWidth=3;for(let r=170;r<275;r+=14)i.beginPath(),i.moveTo(28,r),i.lineTo(e-28,r),i.stroke();i.fillStyle=o?"#22c55e":"#334155",i.beginPath(),i.arc(e/2,114,14,0,Math.PI*2),i.fill(),i.fillStyle="#f8fafc",et(i,14,304,e-28,48,4),i.fill(),i.fillStyle="#0f172a",i.font="bold 26px monospace",i.textAlign="center",i.fillText(s,e/2,338),i.fillStyle="#94a3b8",i.font="bold 14px monospace",i.fillText("24V DC",e/2,378),i.fillStyle="#cbd5e1",i.font="bold 16px monospace",i.fillText("11   14",e/2,46),i.fillText("A1   A2",e/2,t-28)}function y0(i,e,t,n,s){i.fillStyle="#94a3b8",i.fillRect(0,0,e,t);const o=10,r=e/o;for(let a=0;a<o;a++){const l=a*r;i.fillStyle=a<2?"#3b82f6":a<4?"#0284c7":"#cbd5e1",i.fillRect(l+2,8,r-4,t-16),i.strokeStyle="#475569",i.lineWidth=2,i.strokeRect(l+2,8,r-4,t-16),[t*.2,t*.8].forEach(c=>{i.fillStyle="#475569",i.beginPath(),i.arc(l+r/2,c,Math.min(12,r*.3),0,Math.PI*2),i.fill()}),i.fillStyle="#ffffff",i.fillRect(l+5,t*.4,r-10,t*.2),i.fillStyle="#0f172a",i.font="bold 20px monospace",i.textAlign="center",i.fillText(String(a+1),l+r/2,t*.54)}i.fillStyle="#0f172a",i.font="bold 18px monospace",i.textAlign="left",i.fillText(s,10,32)}function b0(i,e,t,n,s,o){i.fillStyle="#64748b",i.fillRect(0,0,e,t),i.fillStyle="#475569",i.fillRect(10,10,e-20,t-20),i.fillStyle="#e2e8f0",i.font="bold 20px sans-serif",i.textAlign="left",i.fillText(n.brand.toUpperCase(),24,38),i.textAlign="right",i.font="16px sans-serif",i.fillText(n.series,e-24,38);const r=28,a=52,l=e-56,c=t-116;i.fillStyle="#0b1523",i.fillRect(r,a,l,c),i.strokeStyle="#1e3a5f",i.lineWidth=3,i.strokeRect(r,a,l,c);const h=o?.leds??{};if(!!!o?.powered)i.fillStyle="#334155",i.font="bold 24px sans-serif",i.textAlign="center",i.fillText("NO 24V POWER / 待机",e/2,t/2);else{i.fillStyle="#13263e",i.fillRect(r,a,l,42),i.fillStyle="#38bdf8",i.font="bold 20px sans-serif",i.textAlign="left",i.fillText("电柜控制监控画面 · S7-1200",r+16,a+28);const u=!!h["Q0.2"]||!!h["Q0.0"],d=!!h["Q0.3"];i.fillStyle=d?"#ef4444":u?"#22c55e":"#f59e0b",i.textAlign="right",i.fillText(d?"● 故障报警":u?"● 运行中":"● 就绪待机",r+l-16,a+28),[{k:"主电机 KM1",v:h["Q0.0"]?"运行 ON":"停止 OFF",c:h["Q0.0"]?"#22c55e":"#64748b"},{k:"运行反馈 I0.5",v:h["I0.5"]?"正常 1":"未到 0",c:h["I0.5"]?"#10d9a0":"#f59e0b"},{k:"辅助继电器 KA1",v:h["Q0.1"]?"吸合 ON":"断开 OFF",c:h["Q0.1"]?"#38bdf8":"#64748b"},{k:"控制模式 I0.3",v:h["I0.3"]?"自动 AUTO":"手动 MAN",c:"#a78bfa"}].forEach((v,m)=>{const g=m%2,b=Math.floor(m/2),_=r+18+g*((l-50)/2+14),y=a+64+b*102,A=(l-50)/2;i.fillStyle="#112238",et(i,_,y,A,86,8),i.fill(),i.strokeStyle=v.c,i.lineWidth=2,i.stroke(),i.fillStyle="#94a3b8",i.font="16px sans-serif",i.textAlign="left",i.fillText(v.k,_+14,y+30),i.fillStyle=v.c,i.font="bold 24px monospace",i.fillText(v.v,_+14,y+66)})}for(let u=0;u<8;u++){const d=28+u*((e-56)/8);i.fillStyle="#334155",et(i,d+3,t-52,(e-56)/8-6,34,4),i.fill(),i.fillStyle="#cbd5e1",i.font="bold 14px monospace",i.textAlign="center",i.fillText(`F${u+1}`,d+(e-56)/16,t-30)}}function x0(i,e,t,n,s,o){i.fillStyle="#1d2430",i.fillRect(0,0,e,t),i.strokeStyle="#334155",i.lineWidth=4,i.strokeRect(2,2,e-4,t-4),i.fillStyle="#0f172a";for(let r=0;r<6;r++)i.fillRect(16,12+r*9,e-32,4);i.fillStyle=n.accentColor||"#f97316",i.fillRect(12,74,e-24,28),i.fillStyle="#ffffff",i.font="bold 16px sans-serif",i.textAlign="left",i.fillText(n.brand,18,94),i.textAlign="right",i.fillText(s,e-18,94),i.fillStyle="#090d14",et(i,18,116,e-36,66,6),i.fill(),i.strokeStyle="#475569",i.lineWidth=2,i.stroke(),i.fillStyle="#ef4444",i.font="bold 34px monospace",i.textAlign="center",i.fillText("50.00",e/2,160),i.fillStyle="#2b3647",et(i,18,196,e-36,122,6),i.fill(),i.fillStyle="#16a34a",et(i,28,212,(e-68)/2,34,4),i.fill(),i.fillStyle="#dc2626",et(i,e/2+6,212,(e-68)/2,34,4),i.fill(),i.fillStyle="#ffffff",i.font="bold 13px sans-serif",i.fillText("RUN",28+(e-68)/4,234),i.fillText("STOP",e/2+6+(e-68)/4,234),i.fillStyle="#0f172a",i.beginPath(),i.arc(e/2,282,22,0,Math.PI*2),i.fill(),i.strokeStyle="#94a3b8",i.lineWidth=3,i.stroke(),i.fillStyle="#cbd5e1",i.font="bold 16px monospace",i.textAlign="center",i.fillText(o||n.model,e/2,358),i.fillStyle="#94a3b8",i.font="13px monospace",i.fillText(`${n.widthMm}×${n.heightMm}mm`,e/2,384),i.fillStyle="#111827",i.fillRect(10,t-72,e-20,62),i.fillStyle="#fbbf24",i.font="bold 14px monospace",i.fillText("U   V   W   PE",e/2,t-34)}function S0(i,e,t,n,s,o){i.fillStyle="#1a2230",i.fillRect(0,0,e,t),i.strokeStyle="#334155",i.lineWidth=4,i.strokeRect(2,2,e-4,t-4),i.fillStyle="#4f46e5",i.fillRect(8,12,e-16,36),i.fillStyle="#ffffff",i.font="bold 15px monospace",i.textAlign="center",i.fillText(s,e/2,36),i.fillStyle="#090d14",et(i,12,62,e-24,54,4),i.fill(),i.fillStyle="#22c55e",i.font="bold 26px monospace",i.fillText("rdy",e/2,98),["ECAT IN","ECAT OUT","CN1 IO","CN2 ENC"].forEach((a,l)=>{const c=136+l*54;i.fillStyle="#0f172a",et(i,14,c,e-28,40,4),i.fill(),i.strokeStyle=l<2?"#38bdf8":"#64748b",i.lineWidth=2,i.stroke(),i.fillStyle="#cbd5e1",i.font="bold 12px monospace",i.fillText(a,e/2,c+24)}),i.fillStyle="#e2e8f0",i.font="bold 13px monospace",i.fillText((o||n.model).slice(0,11),e/2,t-84),i.fillStyle="#94a3b8",i.font="12px monospace",i.fillText("U / V / W",e/2,t-24)}function M0(i,e,t,n,s,o){i.fillStyle="#94a3b8",i.fillRect(0,0,e,t),i.fillStyle="#64748b";for(let r=8;r<e-8;r+=14)i.fillRect(r,0,5,t);i.fillStyle="#f1f5f9",et(i,14,70,e-28,t-140,8),i.fill(),i.strokeStyle="#334155",i.lineWidth=3,i.stroke(),i.fillStyle="#7e22ce",i.fillRect(18,92,e-36,36),i.fillStyle="#ffffff",i.font="bold 18px monospace",i.textAlign="center",i.fillText(`${s} SSR`,e/2,117),i.fillStyle=o?"#ef4444":"#cbd5e1",i.beginPath(),i.arc(e/2,178,16,0,Math.PI*2),i.fill(),i.fillStyle="#0f172a",i.font="bold 15px monospace",i.fillText(n.model,e/2,238),i.fillStyle="#475569",i.font="13px monospace",i.fillText("3-32VDC → AC",e/2,268)}function T0(i,e,t,n){i.fillStyle="#16a34a",i.fillRect(0,0,e,t),i.fillStyle="#eab308";for(let s=0;s<e;s+=48)i.fillRect(s,0,20,t);i.fillStyle="#d97706",i.fillRect(18,t*.24,e-36,t*.52);for(let s=0;s<8;s++){const o=42+s*((e-84)/7);i.fillStyle="#fef08a",i.beginPath(),i.arc(o,t/2,14,0,Math.PI*2),i.fill()}i.fillStyle="#0f172a",i.font="bold 28px monospace",i.textAlign="center",i.fillText(`${n} 接地铜排`,e/2,t*.6)}function C0(i,e,t,n,s,o){i.strokeStyle=n.accentColor,i.lineWidth=6,i.strokeRect(4,4,e-8,t-8),i.fillStyle="#ffffff",i.font="bold 28px monospace",i.textAlign="center",i.fillText(s,e/2,t*.45),i.fillStyle="#94a3b8",i.font="18px sans-serif",i.fillText(o||n.model,e/2,t*.65)}function w0(i){const e=`ferrule:${i}`,t=pn.get(e);if(t)return t;const[n,s]=Na(160,48);s.fillStyle="#f8fafc",s.fillRect(0,0,160,48),s.strokeStyle="#94a3b8",s.lineWidth=3,s.strokeRect(1.5,1.5,157,45),s.fillStyle="#0f172a",s.font="bold 26px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(i.slice(0,9),80,25);const o=new Do(n);return o.colorSpace=Pt,pn.set(e,o),o}function E0(i,e){const t=`legend:${i}|${e??""}`,n=pn.get(t);if(n)return n;const[s,o]=Na(256,76);o.fillStyle="#0f172a",et(o,2,2,252,72,6),o.fill(),o.strokeStyle="#64748b",o.lineWidth=3,o.stroke(),o.fillStyle="#f8fafc",o.font="bold 30px sans-serif",o.textAlign="center",o.fillText(i,128,e?36:48),e&&(o.fillStyle="#94a3b8",o.font="bold 18px monospace",o.fillText(e,128,62));const r=new Do(s);return r.colorSpace=Pt,pn.set(t,r),r}function no(i,e,t,n){const s=i.plateWidth/2;if(e.mount!=="door"){const p=e.x-s,v=e.y,m=e.mount==="rail"?8:0;return{pos:new L(p+t.rx,v+t.ry,m+t.rz),exitSide:t.side,isDoor:!1}}const o=-s-18,r=i.depth,a=e.x+18+t.rx,l=e.y+t.ry,c=t.rz,h=Math.cos(-n),f=Math.sin(-n),u=o+a*h+c*f,d=r-a*f+c*h;return{pos:new L(u,l,d),exitSide:"back",isDoor:!0}}function ic(i,e,t,n){const s=i.plateWidth/2,o=(n%7-3)*3,r=22+(n%3-1)*3.5,a=i.ducts.filter(g=>g.orientation==="h"),l=i.ducts.filter(g=>g.orientation==="v"),c=(g,b)=>{if(a.length===0)return g+(b==="top"?35:-35);let _=a[0].y1,y=1/0;for(const A of a){const x=A.y1-g;let S=Math.abs(x);b==="top"&&x<-5&&(S+=200),b==="bottom"&&x>5&&(S+=200),S<y&&(y=S,_=A.y1)}return _},h=l.length>0?Math.min(...l.map(g=>g.x1))-s:-s+32,f=l.length>0?Math.max(...l.map(g=>g.x1))-s:s-32,u=[];if(u.push(e.pos.clone()),e.isDoor&&t.isDoor){const g=(e.pos.z+t.pos.z)/2-14-n%3*3;return u.push(new L(e.pos.x,e.pos.y,g)),u.push(new L(t.pos.x,e.pos.y,g)),u.push(new L(t.pos.x,t.pos.y,g)),u.push(t.pos.clone()),sc(u)}const d=h,v=((g,b)=>{if(g.isDoor){const S=g.pos.z-16,C=g.pos.y,M=new L(g.pos.x,C,S),T=new L(-s-4,C,i.depth-24),E=new L(d+o*.4,C,r);return u.push(M,T,E),E}const _=c(g.pos.y,g.exitSide)+o*.6,y=g.exitSide==="top"?14:g.exitSide==="bottom"?-14:0,A=new L(g.pos.x,g.pos.y+y,g.pos.z),x=new L(g.pos.x,_,r);return u.push(A,x),x})(e),m=t.isDoor?new L(d+o*.4,t.pos.y,r):new L(t.pos.x,c(t.pos.y,t.exitSide)+o*.6,r);if(Math.abs(v.y-m.y)<18)u.push(new L(m.x,v.y,r));else{const g=Math.abs(v.x-h)+Math.abs(m.x-h),b=Math.abs(v.x-f)+Math.abs(m.x-f),_=(g<=b?h:f)+o*.7;u.push(new L(_,v.y,r)),u.push(new L(_,m.y,r)),u.push(new L(m.x,m.y,r))}if(t.isDoor)u.push(new L(-s-4,t.pos.y,i.depth-24)),u.push(new L(t.pos.x,t.pos.y,t.pos.z-16));else{const g=t.exitSide==="top"?14:t.exitSide==="bottom"?-14:0;u.push(new L(t.pos.x,t.pos.y+g,t.pos.z))}return u.push(t.pos.clone()),sc(u)}function sc(i){const e=[];for(const s of i)(e.length===0||e[e.length-1].distanceTo(s)>2.5)&&e.push(s);if(e.length<2)return{points:i,lengthMm:0};const t=[e[0]];for(let s=1;s<e.length-1;s++){const o=e[s-1],r=e[s],a=e[s+1],l=new L().subVectors(o,r),c=new L().subVectors(a,r),h=l.length(),f=c.length(),u=Math.min(9,h*.35,f*.35);if(u>1.5){const d=r.clone().addScaledVector(l.normalize(),u),p=r.clone().addScaledVector(c.normalize(),u),v=r.clone().lerp(d.clone().add(p).multiplyScalar(.5),.35);t.push(d,v,p)}else t.push(r)}t.push(e[e.length-1]);let n=0;for(let s=1;s<t.length;s++)n+=t[s-1].distanceTo(t[s]);return{points:t,lengthMm:Math.round(n)}}function ds(i,e){return ot(i.model)?.terminals.find(n=>n.id===e)}const ze=.01;class A0{container;renderer;scene;camera;controls;raycaster=new Yg;pointer=new ge;rootGroup=new It;enclosureGroup=new It;doorPivot=new It;plateCompGroup=new It;doorCompGroup=new It;wiresGroup=new It;previewGroup=new It;dimensionGroup=new It;showDimensions=!0;compVisuals=new Map;wireVisuals=new Map;terminalHitTargets=[];componentHitTargets=[];wireHitTargets=[];project;callbacks;mode="wire";doorTargetAngle=108*Math.PI/180;doorCurrentAngle=108*Math.PI/180;pendingStart=null;hoveredTerminal=null;selectedWireId=null;selectedCompId=null;showLiveVoltage=!0;lastWirePotentials=new Map;lastNodePotentials=new Map;draggingCompId=null;dragPlane=new En(new L(0,0,1),0);pressedCompId=null;pointerDownPos=new ge;animFrameId=0;disposed=!1;resizeObserver;constructor(e,t,n){this.container=e,this.project=t,this.callbacks=n,this.scene=new Eg,this.scene.background=new He("#0c121b");const s=Math.max(e.clientWidth,300),o=Math.max(e.clientHeight,300);this.camera=new Zt(34,s/o,.1,120),this.renderer=new wg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(s,o),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=yc,this.renderer.toneMapping=xc,this.renderer.toneMappingExposure=1.12,e.appendChild(this.renderer.domElement),this.controls=new Jg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.panSpeed=1.25,this.controls.minDistance=1.5,this.controls.maxDistance=60,this.controls.mouseButtons={LEFT:Ht.ROTATE,MIDDLE:Ht.PAN,RIGHT:Ht.PAN},this.renderer.domElement.addEventListener("contextmenu",r=>r.preventDefault()),this.setupLighting(),this.setupEnvironment(),this.rootGroup.add(this.enclosureGroup),this.rootGroup.add(this.plateCompGroup),this.rootGroup.add(this.doorPivot),this.doorPivot.add(this.doorCompGroup),this.rootGroup.add(this.wiresGroup),this.rootGroup.add(this.previewGroup),this.rootGroup.add(this.dimensionGroup),this.scene.add(this.rootGroup),this.rebuildAll(),this.setCameraPreset("front"),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.onResize()),this.resizeObserver.observe(e),this.animate()}setupLighting(){const e=new Xg("#dbeafe","#1e293b",.95);this.scene.add(e);const t=new vr("#ffffff",1.45);t.position.set(6,10,14),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=1,t.shadow.camera.far=40;const n=10;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-5e-4,this.scene.add(t);const s=new vr("#93c5fd",.55);s.position.set(-10,4,8),this.scene.add(s);const o=new vr("#38bdf8",.3);o.position.set(0,8,-10),this.scene.add(o)}setupEnvironment(){const e=new Kg(32,32,"#1e3a5f","#152232");e.position.y=-.6,this.scene.add(e)}setProject(e){this.project=e,this.pendingStart=null,this.clearPreview(),this.rebuildAll()}setMode(e){this.mode=e,this.pendingStart=null,this.clearPreview(),this.draggingCompId=null,this.controls.enabled=!0,this.controls.mouseButtons={LEFT:e==="pan"?Ht.PAN:Ht.ROTATE,MIDDLE:Ht.PAN,RIGHT:Ht.PAN},this.renderer.domElement.style.cursor=e==="pan"?"grab":e==="layout"?"move":"default"}setDoorOpen(e){this.doorTargetAngle=e?108*Math.PI/180:0}isDoorOpen(){return this.doorTargetAngle>.2}setShowLiveVoltage(e){this.showLiveVoltage=e,this.refreshLiveStates(this.lastWirePotentials,this.lastNodePotentials)}setShowDimensions(e){this.showDimensions=e,this.dimensionGroup.visible=e}isShowingDimensions(){return this.showDimensions}setSelectedWire(e){this.selectedWireId=e,this.refreshWireHighlights()}setSelectedComp(e){this.selectedCompId=e}setCameraPreset(e){const t=this.project.cabinet.plateWidth*ze,n=this.project.cabinet.plateHeight*ze,s=this.project.cabinet.depth*ze,o=n/2;if(e==="front")this.setDoorOpen(!0),this.controls.target.set(.35,o+.15,.3),this.camera.position.set(.35,o+.15,Math.max(t*1.15,n)*1.72+s*.45);else if(e==="door")this.setDoorOpen(!1),this.controls.target.set(0,o,s),this.camera.position.set(0,o,s+Math.max(t,n)*1.48);else if(e==="iso")this.controls.target.set(0,o,s*.4),this.camera.position.set(t*1.15,o+n*.28,Math.max(t,n)*1.55);else if(e==="plc"){this.setDoorOpen(!0);const r=this.project.components.find(a=>ot(a.model)?.category==="plc");if(r){const a=(r.x-this.project.cabinet.plateWidth/2)*ze,l=r.y*ze;this.controls.target.set(a+.5,l,.4),this.camera.position.set(a+.5,l+.2,4.6)}else this.setCameraPreset("front")}this.controls.update()}rebuildAll(){this.buildEnclosure(),this.buildDimensionRulers(),this.buildComponents(),this.rebuildWires()}createDimLabelSprite(e,t="#0f172a",n="#38bdf8"){const s=document.createElement("canvas");s.width=512,s.height=84;const o=s.getContext("2d");o.fillStyle=t,o.beginPath(),o.roundRect(4,4,504,76,12),o.fill(),o.strokeStyle=n,o.lineWidth=4,o.stroke(),o.fillStyle=n,o.font="bold 34px monospace",o.textAlign="center",o.textBaseline="middle",o.fillText(e,256,44);const r=new Do(s);r.colorSpace=Pt;const a=new Qc({map:r,transparent:!0,depthTest:!1}),l=new Ig(a);return l.scale.set(2.3,.38,1),l}buildDimensionRulers(){this.clearGroup(this.dimensionGroup),this.dimensionGroup.visible=this.showDimensions;const e=this.project.cabinet,t=e.plateWidth*ze,n=e.plateHeight*ze,s=e.depth*ze,o=e.outerWidth??e.plateWidth+80,r=e.outerHeight??e.plateHeight+80,a=.24,l=t+a*2,c=new go({color:"#38bdf8",transparent:!0,opacity:.85}),h=(g,b)=>{const _=new Ut().setFromPoints([g,b]);this.dimensionGroup.add(new Jc(_,c))},f=n+a+.38;h(new L(-l/2,f,0),new L(l/2,f,0)),h(new L(-l/2,n+a+.06,0),new L(-l/2,f+.12,0)),h(new L(l/2,n+a+.06,0),new L(l/2,f+.12,0));const u=this.createDimLabelSprite(`外柜宽 ${o} mm · 内板 ${e.plateWidth} mm`);u.position.set(0,f+.28,.1),this.dimensionGroup.add(u);const d=l/2+.38;h(new L(d,-a,0),new L(d,n+a,0)),h(new L(l/2+.06,-a,0),new L(d+.12,-a,0)),h(new L(l/2+.06,n+a,0),new L(d+.12,n+a,0));const p=this.createDimLabelSprite(`高 ${r} mm (内板 ${e.plateHeight})`);p.position.set(d+1.15,n/2,.1),this.dimensionGroup.add(p);const v=-a-.18;h(new L(l/2+.15,v,-.18),new L(l/2+.15,v,s));const m=this.createDimLabelSprite(`柜深 ${e.depth} mm`,"#0f172a","#10d9a0");m.scale.set(1.5,.32,1),m.position.set(l/2+.95,v-.1,s/2),this.dimensionGroup.add(m)}clearGroup(e){for(;e.children.length>0;)e.remove(e.children[0])}buildEnclosure(){this.clearGroup(this.enclosureGroup);for(let S=this.doorPivot.children.length-1;S>=0;S--)this.doorPivot.children[S]!==this.doorCompGroup&&this.doorPivot.remove(this.doorPivot.children[S]);const e=this.project.cabinet,t=e.plateWidth*ze,n=e.plateHeight*ze,s=e.depth*ze,o=.24,r=t+o*2,a=n+o*2,l=.08,c=new ft({color:"#aeb6bf",roughness:.52,metalness:.25}),h=new ft({color:"#7f8a96",roughness:.6,metalness:.2}),f=new ft({color:"#cfd6de",roughness:.42,metalness:.48}),u=new ft({color:"#d4dce5",roughness:.3,metalness:.85}),d=new ft({color:"#8896a6",roughness:.62,metalness:.08}),p=new ft({color:"#3b4654",roughness:.85,metalness:.05}),v=(S,C,M,T,E,N,U,R,V=!0)=>{const B=new nt(new Wt(C,M,T),R);return B.position.set(E,N,U),B.castShadow=V,B.receiveShadow=!0,S.add(B),B},m=n/2;v(this.enclosureGroup,r,a,l,0,m,-.18,c),v(this.enclosureGroup,l,a,s+.18,-r/2+l/2,m,s/2-.09,c),v(this.enclosureGroup,l,a,s+.18,r/2-l/2,m,s/2-.09,c),v(this.enclosureGroup,r,l,s+.18,0,n+o-l/2,s/2-.09,c),v(this.enclosureGroup,r,l,s+.18,0,-o+l/2,s/2-.09,c),v(this.enclosureGroup,r-.1,.36,s,0,-o-.18,s/2-.06,h),v(this.enclosureGroup,t,n,.06,0,m,-.03,f,!1);const g=new Gg(new Wt(t-.04,n-.04,.02)),b=new ed(g,new go({color:"#64748b",transparent:!0,opacity:.45}));b.position.set(0,m,.005),this.enclosureGroup.add(b);for(const S of e.rails){const C=(S.xEnd-S.xStart)*ze,M=((S.xStart+S.xEnd)/2-e.plateWidth/2)*ze,T=S.y*ze;v(this.enclosureGroup,C,.35,.08,M,T,.04,u),v(this.enclosureGroup,C,.18,.03,M,T,.085,h,!1)}for(const S of e.ducts){const C=S.width*ze,M=S.depth*ze;if(S.orientation==="h"){const T=Math.abs(S.x2-S.x1)*ze,E=((S.x1+S.x2)/2-e.plateWidth/2)*ze,N=S.y1*ze;v(this.enclosureGroup,T,C,.05,E,N,.025,d,!1),v(this.enclosureGroup,T,.045,M,E,N+C/2-.02,M/2,d),v(this.enclosureGroup,T,.045,M,E,N-C/2+.02,M/2,d);const U=Math.floor(T/.18);for(let R=0;R<U;R++){const V=E-T/2+.1+R*.18;v(this.enclosureGroup,.05,.052,M*.72,V,N+C/2-.02,M*.62,p,!1),v(this.enclosureGroup,.05,.052,M*.72,V,N-C/2+.02,M*.62,p,!1)}}else{const T=Math.abs(S.y2-S.y1)*ze+C,E=(S.x1-e.plateWidth/2)*ze,N=(S.y1+S.y2)/2*ze;v(this.enclosureGroup,C,T,.05,E,N,.025,d,!1),v(this.enclosureGroup,.045,T,M,E-C/2+.02,N,M/2,d),v(this.enclosureGroup,.045,T,M,E+C/2-.02,N,M/2,d)}}const _=-r/2+l*.5;this.doorPivot.position.set(_,0,s),this.doorPivot.rotation.y=-this.doorCurrentAngle;const y=.08,A=v(this.doorPivot,r-l,a-.04,y,(r-l)/2,m,y/2,c);A.name="door_panel";const x=new ft({color:"#1e293b",roughness:.4,metalness:.5});v(this.doorPivot,.14,.9,.12,r-l-.35,m,y+.06,x),v(this.doorPivot,1.4,.95,.05,r/2-.05,.95,y+.02,h,!1)}buildComponents(){this.clearGroup(this.plateCompGroup),this.clearGroup(this.doorCompGroup),this.compVisuals.clear(),this.terminalHitTargets=[],this.componentHitTargets=[];const t=this.project.cabinet.plateWidth/2;for(const n of this.project.components){const s=ot(n.model);if(!s)continue;const o=new It,r=s.widthMm*ze,a=s.heightMm*ze,l=s.depthMm*ze,c={group:o,terminalMeshes:new Map};if(n.mount!=="door"){const h=(n.x-t)*ze,f=n.y*ze,u=(n.mount==="rail"?8:0)*ze;o.position.set(h,f,u);const d=yr(s,n.tag,n.label,n.state),p=new ft({color:s.bodyColor,roughness:.52,metalness:s.category==="psu"?.55:.15}),v=new ft({map:d,roughness:.38,metalness:.1});c.frontMat=v;const m=new nt(new Wt(r,a,l),[p,p,p,p,v,p]);if(m.position.z=l/2,m.castShadow=!0,m.receiveShadow=!0,m.userData={kind:"component",compId:n.id},o.add(m),this.componentHitTargets.push(m),s.category==="mccb"||s.category==="mcb"){const g=new It;g.position.set(0,s.category==="mccb"?.12:-.08,l+.02);const b=s.category==="mccb"?r*.24:r*.72,_=s.category==="mccb"?.26:.12,y=s.category==="mccb"?.24:.16,A=new nt(new Wt(b,_,y),new ft({color:"#0f172a",roughness:.35,metalness:.2}));A.position.z=y/2,A.userData={kind:"component",compId:n.id},g.add(A),g.rotation.x=n.state.closed?-.45:.45,o.add(g),c.handleMesh=g,this.componentHitTargets.push(A)}for(const g of s.terminals){const b=this.createTerminalMesh(n.id,g);b.position.set(g.rx*ze,g.ry*ze,g.rz*ze),o.add(b),c.terminalMeshes.set(g.id,b),this.terminalHitTargets.push(b)}this.plateCompGroup.add(o)}else{const h=(n.x+18)*ze,f=n.y*ze;if(o.position.set(h,f,.08),s.category==="door_hmi"){const d=yr(s,n.tag,n.label,n.state),p=new ft({color:"#475569",roughness:.4,metalness:.4}),v=new ft({map:d,roughness:.25,metalness:.05});c.frontMat=v;const m=new nt(new Wt(r,a,.14),[p,p,p,p,v,p]);m.position.z=.07,m.userData={kind:"component",compId:n.id},o.add(m),this.componentHitTargets.push(m)}else if(s.category==="door_lamp"){const d=new nt(new Gn(.15,.16,.08,24),new ft({color:"#1e293b",roughness:.4,metalness:.5}));d.rotation.x=Math.PI/2,d.position.z=.04,o.add(d);const p=s.lampColor??"#22c55e",v=new ft({color:p,emissive:p,emissiveIntensity:n.state.energized?2.2:.08,roughness:.2,metalness:.05});c.lampMat=v;const m=new nt(new yo(.125,20,14,0,Math.PI*2,0,Math.PI/2),v);m.rotation.x=Math.PI/2,m.position.z=.06,m.userData={kind:"component",compId:n.id},o.add(m),this.componentHitTargets.push(m)}else if(s.category==="door_estop"){const d=new nt(new Gn(.28,.28,.03,28),new ft({color:"#facc15",roughness:.4}));d.rotation.x=Math.PI/2,d.position.z=.015,o.add(d);const p=new nt(new Gn(.2,.17,.18,24),new ft({color:"#dc2626",roughness:.3}));p.rotation.x=Math.PI/2,p.position.z=n.state.latched?.09:.16,p.userData={kind:"component",compId:n.id},o.add(p),c.estopCap=p,this.componentHitTargets.push(p)}else if(s.category==="door_selector"){const d=new nt(new Gn(.16,.17,.08,24),new ft({color:"#111827",roughness:.4,metalness:.4}));d.rotation.x=Math.PI/2,d.position.z=.04,o.add(d);const p=new It;p.position.z=.12;const v=new nt(new Wt(.065,.26,.12),new ft({color:"#1f2937",roughness:.35})),m=new nt(new Wt(.025,.24,.02),new ft({color:"#f8fafc",roughness:.2}));m.position.z=.06,v.userData={kind:"component",compId:n.id},p.add(v,m),p.rotation.z=(n.state.position??0)===1?-.65:.65,o.add(p),c.selectorKnob=p,this.componentHitTargets.push(v)}else{const d=new nt(new Gn(.16,.17,.08,24),new ft({color:"#334155",roughness:.35,metalness:.6}));d.rotation.x=Math.PI/2,d.position.z=.04,o.add(d);const p=new nt(new Gn(.125,.125,.1,24),new ft({color:s.accentColor,roughness:.3}));p.rotation.x=Math.PI/2,p.position.z=.09,p.userData={kind:"component",compId:n.id},o.add(p),c.handleMesh=p,this.componentHitTargets.push(p)}if(s.terminals.length>0){const d=new nt(new Wt(.28,.26,.22),new ft({color:"#1e293b",roughness:.5}));d.position.z=-.15,o.add(d);for(const p of s.terminals){const v=this.createTerminalMesh(n.id,p);v.position.set(p.rx*ze,p.ry*ze,p.rz*ze-.08),o.add(v),c.terminalMeshes.set(p.id,v),this.terminalHitTargets.push(v)}}if(s.category!=="door_hmi"){const d=E0(n.label||n.tag,n.tag),p=new nt(new Qi(.48,.15),new ps({map:d}));p.position.set(0,s.category==="door_estop"?-.37:-.26,.015),o.add(p)}this.doorCompGroup.add(o)}this.compVisuals.set(n.id,c)}}createTerminalMesh(e,t){const n=new yo(.048,12,12),s=new ft({color:"#eab308",emissive:"#a16207",emissiveIntensity:.25,roughness:.3,metalness:.75}),o=new nt(n,s);return o.userData={kind:"terminal",compId:e,termId:t.id},o}rebuildWires(){this.clearGroup(this.wiresGroup),this.wireVisuals.clear(),this.wireHitTargets=[];const e=new Map(this.project.components.map(t=>[t.id,t]));this.project.wires.forEach((t,n)=>{const s=e.get(t.from.compId),o=e.get(t.to.compId);if(!s||!o)return;const r=ds(s,t.from.termId),a=ds(o,t.to.termId);if(!r||!a)return;const l=no(this.project.cabinet,s,r,this.doorCurrentAngle),c=no(this.project.cabinet,o,a,this.doorCurrentAngle);t.unplugged&&(c.pos.z+=28,c.pos.y+=12);const h=ic(this.project.cabinet,l,c,n);t.lengthMm=h.lengthMm;const f=h.points.map(y=>y.clone().multiplyScalar(ze)),u=new pa(f,!1,"catmullrom",.12),d=parseFloat(t.gauge)||.75,p=d>=16?.044:d>=10?.038:d>=6?.033:d>=4?.029:d>=2.5?.025:d>=1.5?.021:.017,v=Math.min(90,Math.max(16,f.length*7)),m=new bo(u,v,p,7,!1),g=new ft({color:t.unplugged?"#ef4444":t.color,roughness:.42,metalness:.08,transparent:!!t.unplugged,opacity:t.unplugged?.48:1}),b=new nt(m,g);b.userData={kind:"wire",wireId:t.id},b.castShadow=!0;const _=new It;if(_.add(b),f.length>=2&&t.wireNo){const y=w0(t.wireNo),A=new ps({map:y,side:mn}),x=S=>{const C=u.getPoint(S),M=new nt(new Qi(.16,.055),A);M.position.copy(C).add(new L(0,0,.032)),M.userData={kind:"wire",wireId:t.id},_.add(M)};x(.05),x(.95)}this.wiresGroup.add(_),this.wireVisuals.set(t.id,{group:_,tubeMesh:b,mat:g}),this.wireHitTargets.push(b)}),this.refreshWireHighlights()}clearPreview(){this.clearGroup(this.previewGroup)}renderWirePreview(e,t){if(this.clearPreview(),e.compId===t.compId&&e.termId===t.termId)return;const n=new Map(this.project.components.map(m=>[m.id,m])),s=n.get(e.compId),o=n.get(t.compId);if(!s||!o)return;const r=ds(s,e.termId),a=ds(o,t.termId);if(!r||!a)return;const l=no(this.project.cabinet,s,r,this.doorCurrentAngle),c=no(this.project.cabinet,o,a,this.doorCurrentAngle),f=ic(this.project.cabinet,l,c,this.project.wires.length).points.map(m=>m.clone().multiplyScalar(ze)),u=new pa(f,!1,"catmullrom",.12),d=new bo(u,Math.max(16,f.length*6),.027,8,!1),p=new ps({color:"#f59e0b",transparent:!0,opacity:.92}),v=new nt(d,p);this.previewGroup.add(v)}refreshWireHighlights(){for(const e of this.project.wires){const t=this.wireVisuals.get(e.id);if(!t)continue;if(e.id===this.selectedWireId)t.mat.color.set("#f59e0b"),t.mat.emissive.set("#f59e0b"),t.mat.emissiveIntensity=.75;else if(e.unplugged)t.mat.color.set("#ef4444"),t.mat.emissive.set("#7f1d1d"),t.mat.emissiveIntensity=.4;else{t.mat.color.set(e.color);const s=this.lastWirePotentials.get(e.id);this.showLiveVoltage&&(s==="DC24"||s==="AC_L")?(t.mat.emissive.set(s==="AC_L"?"#f59e0b":"#0ea5e9"),t.mat.emissiveIntensity=.28):(t.mat.emissive.set("#000000"),t.mat.emissiveIntensity=0)}}}refreshLiveStates(e,t){this.lastWirePotentials=e,this.lastNodePotentials=t;for(const n of this.project.components){const s=ot(n.model),o=this.compVisuals.get(n.id);if(!(!s||!o)){if(o.frontMat){const r=yr(s,n.tag,n.label,n.state);o.frontMat.map!==r&&(o.frontMat.map=r,o.frontMat.needsUpdate=!0)}o.handleMesh&&(s.category==="mccb"||s.category==="mcb")&&(o.handleMesh.rotation.x=n.state.closed?-.45:.45),o.handleMesh&&s.category==="door_button"&&(o.handleMesh.position.z=n.state.pressed?.055:.09),o.estopCap&&(o.estopCap.position.z=n.state.latched?.085:.16),o.selectorKnob&&(o.selectorKnob.rotation.z=(n.state.position??0)===1?-.65:.65),o.lampMat&&(o.lampMat.emissiveIntensity=n.state.energized?2.4:.07);for(const[r,a]of o.terminalMeshes.entries()){const l=a.material,c=this.pendingStart?.compId===n.id&&this.pendingStart?.termId===r,h=this.hoveredTerminal?.compId===n.id&&this.hoveredTerminal?.termId===r;if(c||h)l.color.set("#fbbf24"),l.emissive.set("#f59e0b"),l.emissiveIntensity=1.4,a.scale.setScalar(1.45);else{const f=t.get(`${n.id}::${r}`);this.showLiveVoltage&&f?.has("DC24")?(l.color.set("#38bdf8"),l.emissive.set("#0284c7"),l.emissiveIntensity=.65):this.showLiveVoltage&&f?.has("AC_L")?(l.color.set("#fb923c"),l.emissive.set("#ea580c"),l.emissiveIntensity=.65):(l.color.set("#eab308"),l.emissive.set("#713f12"),l.emissiveIntensity=.2),a.scale.setScalar(1)}}}}this.refreshWireHighlights()}updateRaycaster(e){const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera)}bindEvents(){const e=this.renderer.domElement,t=r=>{if(this.updateRaycaster(r),this.mode==="layout"&&this.draggingCompId){const h=new L;if(this.raycaster.ray.intersectPlane(this.dragPlane,h)){const f=this.project.cabinet,u=this.project.components.find(d=>d.id===this.draggingCompId);if(u){let d=Math.round(h.x/ze+f.plateWidth/2),p=Math.round(h.y/ze);if(u.mount==="rail"&&f.rails.length>0){let v=f.rails[0];for(const m of f.rails)Math.abs(m.y-p)<Math.abs(v.y-p)&&(v=m);p=v.y,d=Math.max(v.xStart+22,Math.min(v.xEnd-22,d))}else d=Math.max(40,Math.min(f.plateWidth-40,d)),p=Math.max(40,Math.min(f.plateHeight-40,p));(d!==u.x||p!==u.y)&&this.callbacks.onComponentMove(u.id,d,p)}}return}const a=this.raycaster.intersectObjects(this.terminalHitTargets,!1);if(a.length>0&&this.mode==="wire"){const{compId:h,termId:f}=a[0].object.userData;this.hoveredTerminal={compId:h,termId:f},e.style.cursor="crosshair";const u=this.project.components.find(m=>m.id===h),d=u?ds(u,f):void 0,p=this.lastNodePotentials.get(`${h}::${f}`),v=p&&p.size>0?Array.from(p).join("/"):"悬空";this.callbacks.onHoverInfo(u&&d?`端子 ${u.tag}:${d.id} (${d.label}) · 电位: ${v}${this.pendingStart?" · 点击完成接线":" · 点击作为起点"}`:null),this.pendingStart&&this.renderWirePreview(this.pendingStart,this.hoveredTerminal),this.refreshLiveStates(this.lastWirePotentials,this.lastNodePotentials);return}this.hoveredTerminal&&(this.hoveredTerminal=null,this.clearPreview(),this.refreshLiveStates(this.lastWirePotentials,this.lastNodePotentials));const l=this.raycaster.intersectObjects(this.wireHitTargets,!1);if(l.length>0&&this.mode==="wire"){const h=l[0].object.userData.wireId,f=this.project.wires.find(u=>u.id===h);if(e.style.cursor="pointer",f){const u=this.lastWirePotentials.get(f.id)??"FLOATING";this.callbacks.onHoverInfo(`导线 ${f.wireNo} (${f.gauge}) · 状态: ${f.unplugged?"已拔出(断开)":u} · 点击查看属性/拔线`)}return}const c=this.raycaster.intersectObjects(this.componentHitTargets,!1);if(c.length>0){const h=c[0].object.userData.compId,f=this.project.components.find(d=>d.id===h),u=f?ot(f.model):void 0;if(e.style.cursor=this.mode==="layout"?"grab":"pointer",f&&u){const d=this.mode==="layout"?"按住拖动移动位置":u.category==="mccb"||u.category==="mcb"?"点击分/合断路器":u.category==="door_button"?"按住操作按钮":u.category==="door_estop"?"点击拍下/旋出急停":u.category==="door_selector"?"点击切换手动/自动":u.category==="thermal"?"点击模拟过载脱扣/复位":"点击选中器件";this.callbacks.onHoverInfo(`${f.tag} [${u.brand} ${u.model}] ${u.nameZh} · ${d}`)}return}e.style.cursor=(this.mode==="layout","default"),this.callbacks.onHoverInfo(null)},n=r=>{if(r.button!==0)return;if(this.pointerDownPos.set(r.clientX,r.clientY),this.updateRaycaster(r),this.mode==="layout"){const c=this.raycaster.intersectObjects(this.componentHitTargets,!1);if(c.length>0){const h=c[0].object.userData.compId,f=this.project.components.find(u=>u.id===h);f&&f.mount!=="door"&&(this.draggingCompId=h,this.controls.enabled=!1,this.dragPlane.set(new L(0,0,1),-.4),this.callbacks.onComponentSelect(h))}return}if(this.raycaster.intersectObjects(this.terminalHitTargets,!1).length>0)return;const l=this.raycaster.intersectObjects(this.componentHitTargets,!1);if(l.length>0){const c=l[0].object.userData.compId,h=this.project.components.find(u=>u.id===c);(h?ot(h.model):void 0)?.category==="door_button"&&(this.pressedCompId=c,this.controls.enabled=!1,this.callbacks.onComponentInteract(c,"press"))}},s=r=>{if(this.draggingCompId){this.draggingCompId=null,this.controls.enabled=!0;return}if(this.pressedCompId){const a=this.pressedCompId;this.pressedCompId=null,this.controls.enabled=!0,setTimeout(()=>this.callbacks.onComponentInteract(a,"release"),180);return}if(r.button===0&&!(this.pointerDownPos.distanceTo(new ge(r.clientX,r.clientY))>6)&&(this.updateRaycaster(r),this.mode==="wire")){const a=this.raycaster.intersectObjects(this.terminalHitTargets,!1);if(a.length>0){const h={compId:a[0].object.userData.compId,termId:a[0].object.userData.termId};this.pendingStart?((this.pendingStart.compId!==h.compId||this.pendingStart.termId!==h.termId)&&this.callbacks.onTerminalConnect(this.pendingStart,h),this.pendingStart=null,this.clearPreview()):(this.pendingStart=h,this.callbacks.onWireSelect(null)),this.refreshLiveStates(this.lastWirePotentials,this.lastNodePotentials);return}const l=this.raycaster.intersectObjects(this.wireHitTargets,!1);if(l.length>0){const h=l[0].object.userData.wireId;this.pendingStart=null,this.clearPreview(),this.callbacks.onWireSelect(h);return}const c=this.raycaster.intersectObjects(this.componentHitTargets,!1);if(c.length>0){const h=c[0].object.userData.compId,f=this.project.components.find(d=>d.id===h),u=f?ot(f.model):void 0;this.callbacks.onComponentSelect(h),u&&(u.category==="mccb"||u.category==="mcb"||u.category==="door_estop"||u.category==="door_selector"||u.category==="thermal")&&this.callbacks.onComponentInteract(h,"toggle");return}this.pendingStart=null,this.clearPreview(),this.callbacks.onWireSelect(null)}},o=r=>{const a=r.target?.tagName;if(a==="INPUT"||a==="TEXTAREA"||a==="SELECT")return;if(r.key==="Escape"&&this.pendingStart){this.pendingStart=null,this.clearPreview(),this.refreshLiveStates(this.lastWirePotentials,this.lastNodePotentials);return}const l=Math.max(.25,this.camera.position.distanceTo(this.controls.target)*.06),c=new L().setFromMatrixColumn(this.camera.matrix,0).normalize(),h=new L().setFromMatrixColumn(this.camera.matrix,1).normalize(),f=new L;if(r.key==="ArrowUp"||r.key==="w"||r.key==="W")f.addScaledVector(h,l);else if(r.key==="ArrowDown"||r.key==="s"||r.key==="S")f.addScaledVector(h,-l);else if(r.key==="ArrowLeft"||r.key==="a"||r.key==="A")f.addScaledVector(c,-l);else if(r.key==="ArrowRight"||r.key==="d"||r.key==="D")f.addScaledVector(c,l);else return;r.preventDefault(),this.camera.position.add(f),this.controls.target.add(f),this.controls.update()};e.addEventListener("pointermove",t),e.addEventListener("pointerdown",n),window.addEventListener("pointerup",s),window.addEventListener("keydown",o)}forceResize(){this.onResize()}onResize(){if(this.disposed)return;const e=Math.max(this.container.clientWidth,100),t=Math.max(this.container.clientHeight,100);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}animate=()=>{if(this.disposed)return;this.animFrameId=requestAnimationFrame(this.animate);const e=this.doorTargetAngle-this.doorCurrentAngle;Math.abs(e)>.004&&(this.doorCurrentAngle+=e*.14,this.doorPivot.rotation.y=-this.doorCurrentAngle,Math.abs(e)<.025&&(this.doorCurrentAngle=this.doorTargetAngle,this.doorPivot.rotation.y=-this.doorCurrentAngle,this.rebuildWires())),this.controls.update(),this.renderer.render(this.scene,this.camera)};dispose(){this.disposed=!0,cancelAnimationFrame(this.animFrameId),this.resizeObserver.disconnect(),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function Yt(i,e){return`${i}::${e}`}function hn(i,e){return`${i}::${e}`}class od{parent=new Map;find(e){let t=this.parent.get(e);return t?(t!==e&&(t=this.find(t),this.parent.set(e,t)),t):(this.parent.set(e,e),e)}union(e,t){const n=this.find(e),s=this.find(t);n!==s&&this.parent.set(n,s)}connected(e,t){return this.find(e)===this.find(t)}}function uo(i,e,t){const n=new Map(i.components.map(m=>[m.id,m])),s=new Map(i.components.map(m=>[m.tag,m])),o=i.wires.filter(m=>!m.unplugged),r=new Map;for(const m of i.components)r.set(m.id,!1);let a=new Map,l=[],c=!1,h=!1;const f={},u=new Set,d=()=>{const m=new od;for(const x of o)m.union(Yt(x.from.compId,x.from.termId),Yt(x.to.compId,x.to.termId));for(const x of i.components){const S=ot(x.model);if(S?.poles)for(const C of S.poles){let M=!1;switch(C.kind){case"passthrough":M=!0;break;case"breaker":M=!!x.state.closed;break;case"button_no":M=!!x.state.pressed;break;case"button_nc":M=!(x.state.pressed||x.state.latched);break;case"selector_a":M=(x.state.position??0)===1;break;case"selector_b":M=(x.state.position??0)===0;break;case"coil_no":M=!!r.get(x.id);break;case"coil_nc":M=!r.get(x.id);break;case"trip_nc":M=!x.state.tripped;break;case"trip_no":M=!!x.state.tripped;break}M&&m.union(Yt(x.id,C.from),Yt(x.id,C.to))}}for(const x of i.fieldDevices){if(!x.termB)continue;const S=s.get(x.compTag);if(!S)continue;let C=!1;x.kind==="feedback_auto"?C=!x.faultOpen:(x.kind==="input_switch"||x.kind==="input_push")&&(C=x.active),C&&m.union(Yt(S.id,x.termA),Yt(S.id,x.termB))}const g=new Map,b=(x,S,C)=>{const M=m.find(Yt(x,S));let T=g.get(M);T||(T=new Set,g.set(M,T)),T.add(C)},_=(x,S)=>g.get(m.find(Yt(x,S)))??new Set;for(const x of i.components){const S=ot(x.model);if(S?.isMainsSupply)for(const C of S.terminals)C.side==="top"&&(C.role==="ac_l"&&b(x.id,C.id,"AC_L"),C.role==="ac_n"&&b(x.id,C.id,"AC_N"),C.role==="pe"&&b(x.id,C.id,"PE"))}for(const x of i.components){const S=ot(x.model);if(!S?.psuAC||!S?.psuDC)continue;const C=_(x.id,S.psuAC[0]),M=_(x.id,S.psuAC[1]),T=C.has("AC_L")&&M.has("AC_N");if(x.state.powered=T,T){u.add(x.tag);for(const E of S.psuDC.pos)b(x.id,E,"DC24");for(const E of S.psuDC.neg)b(x.id,E,"DC0")}}h=!1;for(const x of i.components){const S=ot(x.model);if(S&&S.category==="plc"&&S.plcPower){const C=_(x.id,S.plcPower.pos).has("DC24"),M=_(x.id,S.plcPower.neg).has("DC0");x.state.powered=C&&M,x.state.powered&&(h=!0,u.add(x.tag))}}if(h&&t)for(const x of i.components){const S=ot(x.model);if(!(!S||S.category!=="plc"&&S.category!=="plc_io"||!(!S.plcDqPower||_(x.id,S.plcDqPower).has("DC24"))))for(const M of S.terminals)M.role==="dq"&&M.plcAddr&&e[M.plcAddr]&&b(x.id,M.id,"DC24")}let y=!1;for(const x of i.components){const S=ot(x.model);if(!S?.coilTerminals)continue;const[C,M]=S.coilTerminals,T=_(x.id,C),E=_(x.id,M),N=T.has("DC24")&&E.has("DC0")||T.has("DC0")&&E.has("DC24");r.get(x.id)!==N&&(r.set(x.id,N),y=!0),x.state.energized=N,N&&u.add(x.tag)}for(const x of i.components){const S=ot(x.model);if(!S?.lampTerminals)continue;const[C,M]=S.lampTerminals,T=_(x.id,C),E=_(x.id,M),N=T.has("DC24")&&E.has("DC0")||T.has("DC0")&&E.has("DC24");x.state.energized=N,N&&u.add(x.tag)}for(const x of i.components){const S=ot(x.model);if(!S||S.category!=="plc"&&S.category!=="plc_io")continue;const C=S.plcDiCom?_(x.id,S.plcDiCom).has("DC0"):!0;for(const M of S.terminals)M.role==="di"&&M.plcAddr&&(f[M.plcAddr]=h&&C&&_(x.id,M.id).has("DC24"))}a=new Map;for(const x of i.components){const S=ot(x.model);if(S)for(const C of S.terminals)a.set(Yt(x.id,C.id),new Set(_(x.id,C.id)))}l=[],c=!1;const A=new Set;for(const[x,S]of a.entries()){const C=m.find(x);A.has(C)||(A.add(C),S.has("AC_L")&&S.has("AC_N")&&(c=!0,l.push({severity:"error",code:"SHORT_AC",message:"严重故障：检测到 AC220V 火线(L)与零线(N)直接短路！请立即检查进线与电源接线。",nodeKeys:[x]})),S.has("DC24")&&S.has("DC0")&&(c=!0,l.push({severity:"error",code:"SHORT_DC24",message:"严重故障：检测到 DC24V+ 与 0V 直接短路！请检查 24V 母线、按钮和线圈接线。",nodeKeys:[x]})))}return y};for(let m=0;m<6&&d();m++);for(const m of i.components){const g=ot(m.model);if(g){if(g.category==="plc"||g.category==="plc_io"){const b={RUN:h&&t&&!c,ERROR:c};for(const[_,y]of Object.entries(f))b[_]=y;for(const[_,y]of Object.entries(e))b[_]=h&&t&&y;m.state.leds=b}else if(g.category==="door_hmi"){m.state.powered=h;const b={};for(const[_,y]of Object.entries(f))b[_]=y;for(const[_,y]of Object.entries(e))b[_]=h&&t&&y;m.state.leds=b}}}const p=new Map;for(const m of i.wires){if(m.unplugged){p.set(m.id,"FLOATING");continue}const g=a.get(Yt(m.from.compId,m.from.termId));!g||g.size===0?p.set(m.id,"FLOATING"):g.has("AC_L")?p.set(m.id,"AC_L"):g.has("DC24")?p.set(m.id,"DC24"):g.has("AC_N")?p.set(m.id,"AC_N"):g.has("DC0")?p.set(m.id,"DC0"):g.has("PE")?p.set(m.id,"PE"):p.set(m.id,"FLOATING")}const v=new Map;for(const m of o){const g=Yt(m.from.compId,m.from.termId),b=Yt(m.to.compId,m.to.termId);v.has(g)||v.set(g,[]),v.has(b)||v.set(b,[]),v.get(g).push(m.id),v.get(b).push(m.id)}for(const[m,g]of v.entries())if(g.length>2){const[b,_]=m.split("::"),y=n.get(b),A=y?.tag.startsWith("X")?4:2;g.length>A&&l.push({severity:"warn",code:"MAX_WIRES",message:`工艺提醒：端子 ${y?.tag??b}:${_} 接入了 ${g.length} 根线（规范建议 ≤ ${A} 根）。`,wireIds:g,nodeKeys:[m]})}return{nodePotentials:a,wirePotentials:p,warnings:l,shortCircuit:c,plcPowered:h,plcInputs:f,energizedTags:u}}function oc(i){const e=new Map(i.components.map(p=>[p.id,p])),t=p=>{const v=new od;for(const m of i.components){const g=ot(m.model);if(g?.poles)for(const b of g.poles)b.kind==="passthrough"&&v.union(hn(m.tag,b.from),hn(m.tag,b.to))}for(const[m,g]of p)v.union(m,g);return v},n=i.wires.filter(p=>!p.unplugged),s=[];for(const p of n){const v=e.get(p.from.compId),m=e.get(p.to.compId);v&&m&&s.push([hn(v.tag,p.from.termId),hn(m.tag,p.to.termId)])}const o=i.referenceWires.map(p=>[hn(p.fromTag,p.fromTerm),hn(p.toTag,p.toTerm)]),r=t(s),a=t(o),l=[];let c=0;for(const p of i.referenceWires){const v=hn(p.fromTag,p.fromTerm),m=hn(p.toTag,p.toTerm);r.connected(v,m)?c++:l.push(p)}const h=[];for(const p of n){const v=e.get(p.from.compId),m=e.get(p.to.compId);if(!v||!m)continue;const g=hn(v.tag,p.from.termId),b=hn(m.tag,p.to.termId);a.connected(g,b)||h.push(p)}const f=uo(i,{},!1),u=[...f.warnings],d=i.wires.filter(p=>p.unplugged).length;return d>0&&u.push({severity:"warn",code:"UNPLUGGED",message:`当前有 ${d} 根导线处于“已拔出(故障注入)”状态。`}),{totalExpected:i.referenceWires.length,passedCount:c,missing:l,extra:h,ruleWarnings:u,allPassed:l.length===0&&h.length===0&&!f.shortCircuit}}function Lt(i){const e=i.trim();return e.length>=2&&e.startsWith('"')&&e.endsWith('"')?e.slice(1,-1):e}function Wn(i){let e=i.trim();e.startsWith("%")&&(e=e.slice(1)),e=e.toUpperCase();const t=/^DB(\d+)\.DBX(\d+)\.([0-7])$/.exec(e);if(t){const c=parseInt(t[1],10),h=parseInt(t[2],10),f=parseInt(t[3],10);return{area:"DB",dbNumber:c,width:"BIT",byteOffset:h,bitOffset:f,canonical:`DB${c}.DBX${h}.${f}`}}const n=/^DB(\d+)\.DB([BWD])(\d+)$/.exec(e);if(n){const c=parseInt(n[1],10),h=n[2],f=parseInt(n[3],10);return{area:"DB",dbNumber:c,width:h==="B"?"BYTE":h==="W"?"WORD":"DWORD",byteOffset:f,bitOffset:0,canonical:`DB${c}.DB${h}${f}`}}const s=/^([IQM])X?(\d+)\.([0-7])$/.exec(e);if(s){const c=s[1],h=parseInt(s[2],10),f=parseInt(s[3],10);return{area:c,width:"BIT",byteOffset:h,bitOffset:f,canonical:`${c}${h}.${f}`}}const o=/^([IQM])([BWD])(\d+)$/.exec(e);if(o){const c=o[1],h=o[2],f=parseInt(o[3],10);return{area:c,width:h==="B"?"BYTE":h==="W"?"WORD":"DWORD",byteOffset:f,bitOffset:0,canonical:`${c}${h}${f}`}}const r=/^([XY])(\d+)$/.exec(e);if(r){const c=r[1]==="X"?"I":"Q",h=r[2],u=/^[0-7]+$/.test(h)?parseInt(h,8):parseInt(h,10),d=Math.floor(u/8),p=u%8;return{area:c,width:"BIT",byteOffset:d,bitOffset:p,canonical:`${c}${d}.${p}`}}const a=/^M(\d+)$/.exec(e);if(a){const c=parseInt(a[1],10),h=Math.floor(c/8),f=c%8;return{area:"M",width:"BIT",byteOffset:h,bitOffset:f,canonical:`M${h}.${f}`}}const l=/^D(\d+)$/.exec(e);if(l){const h=200+parseInt(l[1],10)*2;return{area:"M",width:"WORD",byteOffset:h,bitOffset:0,canonical:`MW${h}`}}return null}function I0(i){return i.trim().toLowerCase()==="bool"?!1:0}function P0(i){const e=i.trim().toLowerCase();return e==="bool"?{bytes:0,isBit:!0}:e==="byte"||e==="sint"||e==="usint"||e==="char"?{bytes:1,isBit:!1}:e==="word"||e==="int"||e==="uint"?{bytes:2,isBit:!1}:e==="dword"||e==="dint"||e==="udint"||e==="real"||e==="time"?{bytes:4,isBit:!1}:{bytes:4,isBit:!1}}class D0{I=new Uint8Array(256);Q=new Uint8Array(256);M=new Uint8Array(1024);tagsByLower=new Map;tagsByAddr=new Map;tagOrder=[];dbsByName=new Map;dbsByNumber=new Map;nextAutoDbNumber=100;forces=new Map;timers=new Map;counters=new Map;edges=new Map;flipFlops=new Map;virtualVars=new Map;clearTags(){this.tagsByLower.clear(),this.tagsByAddr.clear(),this.tagOrder.length=0}registerTag(e,t,n,s=""){const o=Lt(e),r=Wn(t),a=r?r.canonical:t.trim().replace(/^%/,"").toUpperCase(),l=r?r.area==="DB"?r.canonical:`%${r.canonical}`:t.trim(),c={name:o,address:l,canonicalAddress:a,dataType:n.trim()||"Bool",comment:s},h=o.toLowerCase(),f=this.tagOrder.findIndex(u=>u.name.toLowerCase()===h);return f>=0?this.tagOrder[f]=c:this.tagOrder.push(c),this.tagsByLower.set(h,c),this.tagsByAddr.set(a,c),c}getTagDefinition(e){const t=Lt(e),n=this.tagsByLower.get(t.toLowerCase());if(n)return n;const s=Wn(t);if(s)return this.tagsByAddr.get(s.canonical)}getTagInfos(){return this.tagOrder.map(e=>{const t=this.readValue(e.name),n=this.isForced(e.canonicalAddress);return{name:e.name,address:e.address,dataType:e.dataType,comment:e.comment,value:t,forced:n||void 0}})}registerDb(e,t,n){const s=Lt(e),o=t??this.nextAutoDbNumber++,r={name:s,number:o,bytes:new Uint8Array(4096),members:new Map,memberList:[]};let a=0,l=0;const c=(h,f)=>{for(const u of h){const d=f?`${f}.${u.name}`:u.name,p=u.dataType.trim().toLowerCase();if(p==="ton"||p==="ton_time"||p==="iec_timer"){this.getOrCreateTimer(`${s}.${d}`,"TON");continue}if(p==="tof"||p==="tof_time"){this.getOrCreateTimer(`${s}.${d}`,"TOF");continue}if(p==="tp"||p==="tp_time"){this.getOrCreateTimer(`${s}.${d}`,"TP");continue}if(p==="ctu"||p==="ctu_int"||p==="iec_counter"){this.getOrCreateCounter(`${s}.${d}`,"CTU");continue}if(p==="ctd"||p==="ctd_int"){this.getOrCreateCounter(`${s}.${d}`,"CTD");continue}if(p==="ctud"||p==="ctud_int"){this.getOrCreateCounter(`${s}.${d}`,"CTUD");continue}if(u.members&&u.members.length>0){c(u.members,d);continue}const v=P0(u.dataType);let m,g;v.isBit?(m=a,g=l,l++,l>=8&&(l=0,a++)):(l>0&&(l=0,a++),v.bytes>=2&&a%2!==0&&a++,m=a,g=0,a+=v.bytes);const b=u.defaultValue!==void 0?u.defaultValue:I0(u.dataType),_={name:d,dataType:u.dataType,value:b,defaultValue:b,byteOffset:m,bitOffset:g};r.members.set(d.toLowerCase(),_),r.memberList.push(_),this.syncDbMemberToBytes(r,_)}};return c(n,""),this.dbsByName.set(s.toLowerCase(),r),this.dbsByNumber.set(o,r),r}getOrCreateDbByNumber(e){let t=this.dbsByNumber.get(e);return t||(t={name:`DB${e}`,number:e,bytes:new Uint8Array(4096),members:new Map,memberList:[]},this.dbsByNumber.set(e,t),this.dbsByName.set(t.name.toLowerCase(),t)),t}syncDbMemberToBytes(e,t){const n=t.dataType.trim().toLowerCase(),s=t.byteOffset;if(s+4>e.bytes.length)return;const o=new DataView(e.bytes.buffer,e.bytes.byteOffset,e.bytes.byteLength);n==="bool"?!!t.value?e.bytes[s]|=1<<t.bitOffset:e.bytes[s]&=~(1<<t.bitOffset):n==="byte"||n==="sint"||n==="usint"?e.bytes[s]=Number(t.value)&255:n==="word"||n==="uint"?o.setUint16(s,Number(t.value)&65535,!1):n==="int"?o.setInt16(s,Number(t.value),!1):n==="real"?o.setFloat32(s,Number(t.value),!1):n==="dword"||n==="udint"?o.setUint32(s,Number(t.value)>>>0,!1):(n==="dint"||n==="time")&&o.setInt32(s,Number(t.value)|0,!1)}syncDbBytesToMember(e,t){const n=t.dataType.trim().toLowerCase(),s=t.byteOffset;if(s+4>e.bytes.length)return typeof t.value=="string"?0:t.value;const o=new DataView(e.bytes.buffer,e.bytes.byteOffset,e.bytes.byteLength);let r;return n==="bool"?r=(e.bytes[s]>>t.bitOffset&1)===1:n==="byte"||n==="usint"?r=e.bytes[s]:n==="sint"?r=o.getInt8(s):n==="word"||n==="uint"?r=o.getUint16(s,!1):n==="int"?r=o.getInt16(s,!1):n==="real"?r=o.getFloat32(s,!1):n==="dword"||n==="udint"?r=o.getUint32(s,!1):n==="dint"||n==="time"?r=o.getInt32(s,!1):r=typeof t.value=="string"?0:t.value,t.value=r,r}getBuffer(e,t){switch(e){case"I":return this.I;case"Q":return this.Q;case"M":return this.M;case"DB":return this.getOrCreateDbByNumber(t??1).bytes}}splitSymbolPath(e){const t=[];let n="",s=!1;for(let o=0;o<e.length;o++){const r=e[o];r==='"'?s=!s:r==="."&&!s?(n.trim()&&t.push(n.trim()),n=""):n+=r}return n.trim()&&t.push(n.trim()),t}resolveToCanonicalBit(e){const t=Lt(e),n=Wn(t);if(n&&n.width==="BIT")return n.canonical;const s=this.tagsByLower.get(t.toLowerCase());if(s){const o=Wn(s.canonicalAddress);if(o&&o.width==="BIT")return o.canonical}return null}readBitRaw(e){if(this.forces.has(e.canonical))return this.forces.get(e.canonical);const t=this.getBuffer(e.area,e.dbNumber);return e.byteOffset<0||e.byteOffset>=t.length?!1:(t[e.byteOffset]>>e.bitOffset&1)===1}writeBitRaw(e,t){const n=this.getBuffer(e.area,e.dbNumber);e.byteOffset<0||e.byteOffset>=n.length||(t?n[e.byteOffset]|=1<<e.bitOffset:n[e.byteOffset]&=~(1<<e.bitOffset))}readByteWithForces(e,t,n){const s=this.getBuffer(e,t);if(n<0||n>=s.length)return 0;let o=s[n];if(this.forces.size>0)for(let r=0;r<8;r++){const a=e==="DB"?`DB${t}.DBX${n}.${r}`:`${e}${n}.${r}`,l=this.forces.get(a);l!==void 0&&(l?o|=1<<r:o&=~(1<<r))}return o}readMultiByteRaw(e,t){const n=this.getBuffer(e.area,e.dbNumber),s=e.byteOffset,o=(t??"").toLowerCase();if(e.width==="BYTE"){if(s<0||s>=n.length)return 0;const r=this.readByteWithForces(e.area,e.dbNumber,s);return o==="sint"&&r>127?r-256:r}if(e.width==="WORD"){if(s<0||s+1>=n.length)return 0;const r=this.readByteWithForces(e.area,e.dbNumber,s),a=this.readByteWithForces(e.area,e.dbNumber,s+1),l=r<<8|a;return o==="word"||o==="uint"?l:l>=32768?l-65536:l}if(e.width==="DWORD"){if(s<0||s+3>=n.length)return 0;const r=new Uint8Array(4);for(let l=0;l<4;l++)r[l]=this.readByteWithForces(e.area,e.dbNumber,s+l);const a=new DataView(r.buffer);return o==="real"?a.getFloat32(0,!1):o==="dword"||o==="udint"?a.getUint32(0,!1):a.getInt32(0,!1)}return 0}writeMultiByteRaw(e,t,n){const s=this.getBuffer(e.area,e.dbNumber),o=e.byteOffset,r=(n??"").toLowerCase(),a=new DataView(s.buffer,s.byteOffset,s.byteLength);if(e.width==="BYTE"){if(o<0||o>=s.length)return;s[o]=t&255}else if(e.width==="WORD"){if(o<0||o+1>=s.length)return;r==="word"||r==="uint"?a.setUint16(o,t&65535,!1):a.setInt16(o,t,!1)}else if(e.width==="DWORD"){if(o<0||o+3>=s.length)return;r==="real"?a.setFloat32(o,t,!1):r==="dword"||r==="udint"?a.setUint32(o,t>>>0,!1):a.setInt32(o,t|0,!1)}}readBit(e){return!!this.readValue(e)}writeBit(e,t){this.writeValue(e,!!t)}readValue(e){const t=e.trim(),n=Lt(t),s=Wn(n);if(s){const c=this.tagsByAddr.get(s.canonical);return s.width==="BIT"?this.readBitRaw(s):this.readMultiByteRaw(s,c?.dataType)}const o=this.tagsByLower.get(n.toLowerCase());if(o){const c=Wn(o.canonicalAddress);if(c)return c.width==="BIT"?this.readBitRaw(c):this.readMultiByteRaw(c,o.dataType)}const r=this.splitSymbolPath(t);if(r.length>=2){const c=r[r.length-1].toUpperCase(),h=r.slice(0,-1).join(".").toLowerCase(),f=this.timers.get(h);if(f){if(c==="Q")return f.Q;if(c==="ET")return f.ET;if(c==="PT")return f.PT;if(c==="IN")return f.IN}const u=this.counters.get(h);if(u){if(c==="Q")return u.Q;if(c==="QU")return u.QU;if(c==="QD")return u.QD;if(c==="CV")return u.CV;if(c==="PV")return u.PV}const d=this.edges.get(h);if(d&&c==="Q")return d.Q;const p=this.flipFlops.get(h);if(p&&(c==="Q"||c==="Q1"))return p.Q;const v=r[0].toLowerCase();let m=this.dbsByName.get(v);if(!m){const g=/^db(\d+)$/i.exec(r[0]);g&&(m=this.dbsByNumber.get(parseInt(g[1],10)))}if(m){const g=r.slice(1).join(".").toLowerCase(),b=m.members.get(g);if(b)return this.syncDbBytesToMember(m,b)}}const a=n.toLowerCase();if(this.forces.has(a))return this.forces.get(a);const l=this.virtualVars.get(a);return l!==void 0?l:!1}writeValue(e,t){const n=e.trim(),s=Lt(n),o=Wn(s);if(o){const l=this.tagsByAddr.get(o.canonical);o.width==="BIT"?this.writeBitRaw(o,!!t):this.writeMultiByteRaw(o,Number(t),l?.dataType);return}const r=this.tagsByLower.get(s.toLowerCase());if(r){const l=Wn(r.canonicalAddress);if(l){l.width==="BIT"?this.writeBitRaw(l,!!t):this.writeMultiByteRaw(l,Number(t),r.dataType);return}}const a=this.splitSymbolPath(n);if(a.length>=2){const l=a[a.length-1].toUpperCase(),c=a.slice(0,-1).join(".").toLowerCase(),h=this.timers.get(c);if(h){if(l==="PT"){h.PT=Number(t);return}if(l==="IN"){h.IN=!!t;return}if(l==="ET"){h.ET=Number(t);return}if(l==="Q"){h.Q=!!t;return}}const f=this.counters.get(c);if(f){if(l==="PV"){f.PV=Number(t);return}if(l==="CV"){f.CV=Number(t);return}}const u=a[0].toLowerCase();let d=this.dbsByName.get(u);if(!d){const p=/^db(\d+)$/i.exec(a[0]);p&&(d=this.getOrCreateDbByNumber(parseInt(p[1],10)))}if(d){const p=a.slice(1).join(".").toLowerCase(),v=d.members.get(p);if(v){v.value=v.dataType.toLowerCase()==="bool"?!!t:Number(t),this.syncDbMemberToBytes(d,v);return}const m={name:a.slice(1).join("."),dataType:typeof t=="boolean"?"Bool":"DInt",value:t,defaultValue:typeof t=="boolean"?!1:0,byteOffset:0,bitOffset:0};d.members.set(p,m),d.memberList.push(m);return}}this.virtualVars.set(s.toLowerCase(),t)}forceBit(e,t){const s=this.resolveToCanonicalBit(e)??Lt(e).toLowerCase();this.forces.set(s,!!t)}unforceBit(e){const n=this.resolveToCanonicalBit(e)??Lt(e).toLowerCase();this.forces.delete(n)}isForced(e){const n=this.resolveToCanonicalBit(e)??Lt(e).toLowerCase();return this.forces.has(n)}clearForces(){this.forces.clear()}getOrCreateTimer(e,t){const n=Lt(e).toLowerCase();let s=this.timers.get(n);return s||(s={type:t,IN:!1,PT:0,Q:!1,ET:0,prevIn:!1,running:!1},this.timers.set(n,s)),s}getTimer(e){return this.timers.get(Lt(e).toLowerCase())}updateTimer(e,t,n,s,o){const r=this.getOrCreateTimer(e,t);r.type=t,r.IN=n,r.PT=Math.max(0,s);const a=Math.max(0,o);return t==="TON"?n?r.PT<=0?(r.ET=0,r.Q=!0,r.running=!1):(r.prevIn||(r.ET=0),r.ET=Math.min(r.PT,r.ET+a),r.ET>=r.PT?(r.Q=!0,r.running=!1):(r.Q=!1,r.running=!0)):(r.Q=!1,r.ET=0,r.running=!1):t==="TOF"?n?(r.Q=!0,r.ET=0,r.running=!1):(r.prevIn&&(r.PT<=0?(r.Q=!1,r.ET=0,r.running=!1):(r.running=!0,r.ET=0)),r.running?(r.ET=Math.min(r.PT,r.ET+a),r.ET>=r.PT?(r.Q=!1,r.running=!1):r.Q=!0):r.Q=!1):(n&&!r.prevIn&&!r.running&&(r.PT>0?(r.running=!0,r.ET=0,r.Q=!0):(r.Q=!1,r.ET=0)),r.running?(r.ET=Math.min(r.PT,r.ET+a),r.ET>=r.PT?(r.running=!1,r.Q=!1):r.Q=!0):(r.Q=!1,n||(r.ET=0))),r.prevIn=n,r}getOrCreateCounter(e,t){const n=Lt(e).toLowerCase();let s=this.counters.get(n);return s||(s={type:t,CV:0,PV:0,Q:!1,QU:!1,QD:!1,prevCu:!1,prevCd:!1},this.counters.set(n,s)),s}updateCounter(e,t,n){const s=this.getOrCreateCounter(e,t);if(s.type=t,n.PV!==void 0&&(s.PV=Math.trunc(n.PV)),t==="CTU"){const o=!!n.CU;!!n.R?s.CV=0:o&&!s.prevCu&&(s.CV+=1),s.prevCu=o,s.Q=s.CV>=s.PV,s.QU=s.Q}else if(t==="CTD"){const o=!!n.CD;!!n.LD?s.CV=s.PV:o&&!s.prevCd&&(s.CV-=1),s.prevCd=o,s.Q=s.CV<=0,s.QD=s.Q}else{const o=!!n.CU,r=!!n.CD,a=!!n.R,l=!!n.LD;a?s.CV=0:l?s.CV=s.PV:(o&&!s.prevCu&&(s.CV+=1),r&&!s.prevCd&&(s.CV-=1)),s.prevCu=o,s.prevCd=r,s.QU=s.CV>=s.PV,s.QD=s.CV<=0,s.Q=s.QU}return s}updateEdge(e,t,n){const s=Lt(e).toLowerCase();let o=this.edges.get(s);return o||(o={prev:!1,Q:!1},this.edges.set(s,o)),o.Q=t==="R_TRIG"?n&&!o.prev:!n&&o.prev,o.prev=n,o.Q}updateFlipFlop(e,t,n,s){const o=Lt(e).toLowerCase();let r=this.flipFlops.get(o);return r||(r={Q:!1},this.flipFlops.set(o,r)),t==="SR"?r.Q=!s&&(n||r.Q):r.Q=n||!s&&r.Q,r.Q}clearOutputs(){this.Q.fill(0)}resetRuntimeState(e=!1){e&&this.I.fill(0),this.Q.fill(0),this.M.fill(0),this.timers.clear(),this.counters.clear(),this.edges.clear(),this.flipFlops.clear(),this.virtualVars.clear();for(const t of this.dbsByNumber.values()){t.bytes.fill(0);for(const n of t.memberList)n.value=n.defaultValue,this.syncDbMemberToBytes(t,n)}}}function ga(){return{Input:[],Output:[],InOut:[],Temp:[],Static:[],Constant:[]}}function xo(i){const e=i.trim(),t=/^(?:TIME|T)#([+-]?)(.+)$/i.exec(e);if(!t)return null;const n=t[1]==="-"?-1:1,s=t[2].replace(/_/g,"");let o=0,r=!1;const a=/(\d+(?:\.\d+)?)(ms|d|h|m|s)/gi;let l,c=0;for(;(l=a.exec(s))!==null;){if(l.index!==c)return null;c=a.lastIndex,r=!0;const h=parseFloat(l[1]);switch(l[2].toLowerCase()){case"d":o+=h*864e5;break;case"h":o+=h*36e5;break;case"m":o+=h*6e4;break;case"s":o+=h*1e3;break;case"ms":o+=h;break}}return!r||c!==s.length?null:Math.round(n*o)}function qn(i){return Math.abs(i)>=1e3?`${(i/1e3).toFixed(1)} s`:`${Math.round(i)} ms`}function va(i){const e=i.indexOf(":");return e>=0?i.slice(e+1):i}function br(i){return i.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g,(e,t)=>{switch(t){case"lt":return"<";case"gt":return">";case"amp":return"&";case"quot":return'"';case"apos":return"'";default:return t.startsWith("#x")||t.startsWith("#X")?String.fromCodePoint(parseInt(t.slice(2),16)):t.startsWith("#")?String.fromCodePoint(parseInt(t.slice(1),10)):`&${t};`}})}function rd(i){const e={};for(let s=0;s<i.attributes.length;s++){const o=i.attributes[s];e[o.name]=o.value}const t=[];let n="";for(let s=0;s<i.childNodes.length;s++){const o=i.childNodes[s];o.nodeType===1?t.push(rd(o)):(o.nodeType===3||o.nodeType===4)&&(n+=o.nodeValue??"")}return{tag:i.tagName,localName:va(i.tagName),attrs:e,children:t,text:n}}function L0(i){let e=0;const t=i.length;function n(){for(;e<t&&/\s/.test(i[e]);)e++}function s(){for(;e<t;)if(n(),i.startsWith("<?",e)){const a=i.indexOf("?>",e+2);if(a<0)throw new Error("Unterminated XML processing instruction");e=a+2}else if(i.startsWith("<!--",e)){const a=i.indexOf("-->",e+4);if(a<0)throw new Error("Unterminated XML comment");e=a+3}else if(i.startsWith("<!DOCTYPE",e)){const a=i.indexOf(">",e+9);if(a<0)throw new Error("Unterminated DOCTYPE");e=a+1}else break}function o(){const a=e;for(;e<t&&/[A-Za-z0-9_.:-]/.test(i[e]);)e++;return i.slice(a,e)}function r(){if(i[e]!=="<")throw new Error(`Expected '<' at offset ${e}`);e++;const a=o();if(!a)throw new Error(`Invalid tag name at offset ${e}`);const l={};for(;e<t;){if(n(),i.startsWith("/>",e))return e+=2,{tag:a,localName:va(a),attrs:l,children:[],text:""};if(i[e]===">"){e++;break}const f=o();if(!f)throw new Error(`Invalid attribute in <${a}> at offset ${e}`);if(n(),i[e]!=="="){l[f]="";continue}e++,n();const u=i[e];if(u!=='"'&&u!=="'")throw new Error(`Expected quote for attribute ${f} in <${a}>`);e++;const d=e,p=i.indexOf(u,e);if(p<0)throw new Error(`Unterminated attribute value for ${f} in <${a}>`);l[f]=br(i.slice(d,p)),e=p+1}const c=[];let h="";for(;e<t;){if(i.startsWith("</",e)){e+=2;const f=o();if(n(),i[e]===">"&&e++,f!==a)throw new Error(`Mismatched closing tag </${f}> for <${a}>`);return{tag:a,localName:va(a),attrs:l,children:c,text:h}}if(i.startsWith("<!--",e)){const f=i.indexOf("-->",e+4);if(f<0)throw new Error("Unterminated XML comment");e=f+3}else if(i.startsWith("<![CDATA[",e)){const f=i.indexOf("]]>",e+9);if(f<0)throw new Error("Unterminated CDATA");h+=i.slice(e+9,f),e=f+3}else if(i.startsWith("<?",e)){const f=i.indexOf("?>",e+2);if(f<0)throw new Error("Unterminated processing instruction");e=f+2}else if(i[e]==="<")c.push(r());else{const f=i.indexOf("<",e);f<0?(h+=br(i.slice(e)),e=t):(h+=br(i.slice(e,f)),e=f)}}throw new Error(`Unclosed tag <${a}>`)}if(i.charCodeAt(0)===65279&&(e=1),s(),e>=t)throw new Error("Empty XML document");return r()}function R0(i){const e=i.charCodeAt(0)===65279?i.slice(1):i;if(typeof DOMParser<"u"){const n=new DOMParser().parseFromString(e,"application/xml"),s=n.getElementsByTagName("parsererror")[0];if(s)throw new Error(`XML parse error: ${s.textContent?.trim()??"invalid XML"}`);if(!n.documentElement)throw new Error("Empty XML document");return rd(n.documentElement)}return L0(e)}function Ge(i,e){return i.children.find(t=>t.tag===e||t.localName===e)}function Pn(i,e){return i.children.filter(t=>t.tag===e||t.localName===e)}function Wi(i,e,t=[]){for(const n of i.children)(n.tag===e||n.localName===e)&&t.push(n),Wi(n,e,t);return t}function ki(i,e){for(const t of i.children){if(t.tag===e||t.localName===e)return t;const n=ki(t,e);if(n)return n}}const N0=[":=","=>","<=",">=","<>","..","**"],U0=new Set(["(",")","[","]",",",";",":","."]),O0=new Set(["+","-","*","/","=","<",">","&"]);function B0(i){const e=[],t=[];let n=0,s=1,o=1;const r=i.length;function a(c=0){return n+c<r?i[n+c]:""}function l(){const c=i[n++];return c===`
`?(s++,o=1):o++,c}for(;n<r;){const c=a();if(/\s/.test(c)){l();continue}if(c==="/"&&a(1)==="/"){for(;n<r&&a()!==`
`;)l();continue}if(c==="("&&a(1)==="*"){const d=s;l(),l();let p=1;for(;n<r&&p>0;)a()==="("&&a(1)==="*"?(p++,l(),l()):(a()==="*"&&a(1)===")"&&(p--,l()),l());p>0&&t.push({severity:"error",message:"Unterminated block comment (* ... *)",line:d});continue}if(c==="{"){const d=s;let p=1;for(l();n<r&&p>0;)a()==="{"?p++:a()==="}"&&p--,l();p>0&&t.push({severity:"warn",message:"Unterminated attribute pragma { ... }",line:d});continue}const h=s,f=o;if(c==='"'){l();let d="";for(;n<r&&a()!=='"'&&a()!==`
`;)d+=l();a()==='"'?l():t.push({severity:"error",message:`Unterminated quoted identifier "${d}`,line:h}),e.push({kind:"QUOTED_IDENT",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(c==="'"){l();let d="";for(;n<r&&a()!=="'";)if(a()==="$"&&n+1<r){l();const p=l();d+=p==="N"||p==="n"?`
`:p}else d+=l();a()==="'"?l():t.push({severity:"error",message:"Unterminated string literal",line:h}),e.push({kind:"STRING",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(c==="#"){l();let d="";for(;n<r&&/[A-Za-z0-9_]/.test(a());)d+=l();e.push({kind:"LOCAL_IDENT",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(c==="%"){let d=l();for(;n<r&&/[A-Za-z0-9_.]/.test(a());)d+=l();e.push({kind:"ADDRESS",value:d,upper:d.toUpperCase(),line:h,col:f});continue}const u=c+a(1);if(N0.includes(u)){l(),l(),e.push({kind:"OP",value:u,upper:u,line:h,col:f});continue}if(/[0-9]/.test(c)){let d="",p=!1;for(;n<r&&/[0-9_]/.test(a());)d+=l();if(a()==="#"){for(d+=l();n<r&&/[0-9A-Fa-f_]/.test(a());)d+=l();e.push({kind:"NUMBER",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(a()==="."&&a(1)!=="."&&/[0-9]/.test(a(1)))for(p=!0,d+=l();n<r&&/[0-9_]/.test(a());)d+=l();if((a()==="e"||a()==="E")&&/[0-9+-]/.test(a(1)))for(p=!0,d+=l(),(a()==="+"||a()==="-")&&(d+=l());n<r&&/[0-9]/.test(a());)d+=l();e.push({kind:p?"FLOAT":"NUMBER",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(/[A-Za-z_\u4e00-\u9fff]/.test(c)){let d="";for(;n<r&&/[A-Za-z0-9_\u4e00-\u9fff]/.test(a());)d+=l();if(a()==="#"){const p=d.toUpperCase();l();let v="";if(p==="T"||p==="TIME"||p==="LTIME"){for((a()==="+"||a()==="-")&&(v+=l());n<r&&/[A-Za-z0-9_.]/.test(a());)v+=l();const b=`${d}#${v}`;e.push({kind:"TIME",value:b,upper:b.toUpperCase(),line:h,col:f});continue}for((a()==="+"||a()==="-")&&(v+=l());n<r&&/[A-Za-z0-9_.#]/.test(a())&&!(a()==="."&&a(1)===".");)v+=l();const m=`${d}#${v}`,g=p==="REAL"||p==="LREAL"||v.includes(".");e.push({kind:g?"FLOAT":"NUMBER",value:m,upper:m.toUpperCase(),line:h,col:f});continue}if(/^[IQM]X?\d+$/i.test(d)&&a()==="."&&/[0-7]/.test(a(1))){let p=d+l();p+=l(),e.push({kind:"ADDRESS",value:p,upper:p.toUpperCase(),line:h,col:f});continue}e.push({kind:"IDENT",value:d,upper:d.toUpperCase(),line:h,col:f});continue}if(U0.has(c)){l(),e.push({kind:"PUNCT",value:c,upper:c,line:h,col:f});continue}if(O0.has(c)){l(),e.push({kind:"OP",value:c,upper:c,line:h,col:f});continue}t.push({severity:"warn",message:`Unexpected character '${c}'`,line:h}),l()}return e.push({kind:"EOF",value:"",upper:"",line:s,col:o}),{tokens:e,diagnostics:t}}function ho(i){let e=i.replace(/_/g,"").trim();const t=e.indexOf("#");if(t>=0){const n=e.slice(0,t).toUpperCase(),s=e.slice(t+1);return/^(2|8|10|16)$/.test(n)?{value:parseInt(s,parseInt(n,10))}:n==="BOOL"?{value:s==="1"||s.toUpperCase()==="TRUE"?1:0,isBool:!0}:ho(s)}return{value:Number(e)}}function _a(i,e){const{tokens:t,diagnostics:n}=B0(i),s=[];let o=0;function r(){return t[o]??t[t.length-1]}function a(D=1){return t[Math.min(o+D,t.length-1)]}function l(){const D=r();return o<t.length-1&&o++,D}function c(D,O=r()){return O.kind==="IDENT"&&O.upper===D}function h(D){return c(D)?(l(),!0):!1}function f(D){return(r().kind==="PUNCT"||r().kind==="OP")&&r().value===D?(l(),!0):!1}function u(D){f(D)||n.push({severity:"error",message:`Expected '${D}', got '${r().value||"EOF"}'`,file:e,line:r().line})}function d(D){h(D)||n.push({severity:"error",message:`Expected keyword '${D}', got '${r().value||"EOF"}'`,file:e,line:r().line})}function p(){const D=r();if(D.kind==="QUOTED_IDENT"||D.kind==="IDENT"){l();const O=/^(?:OB|FB|FC|DB)(\d+)$/i.exec(D.value);return{name:D.value,number:O?parseInt(O[1],10):void 0}}return{name:"Main",number:1}}function v(){for(;r().kind!=="EOF";){if(c("TITLE")){const D=r().line;for(l(),r().value==="="&&l();r().kind!=="EOF"&&r().line===D;)l();continue}if(c("VERSION")||c("AUTHOR")||c("FAMILY")||c("NAME")||c("KNOW_HOW_PROTECT")){const D=r().line;if(l(),r().value===":"||r().value==="="){for(l();r().kind!=="EOF"&&r().line===D&&r().value!==";";)l();f(";")}continue}break}}function m(){if(h("STRUCT")){const O=b("END_STRUCT");return d("END_STRUCT"),{dataType:"Struct",members:O}}if(h("ARRAY")){let O="Array";if(f("[")){for(;r().kind!=="EOF"&&r().value!=="]";)l();f("]")}h("OF");const ee=m();return O=`Array of ${ee.dataType}`,{dataType:O,members:ee.members}}let D="";if((r().kind==="QUOTED_IDENT"||r().kind==="IDENT")&&(D=l().value,f("["))){let O="";for(;r().kind!=="EOF"&&r().value!=="]";)O+=l().value;f("]"),D+=`[${O}]`}return{dataType:D||"Bool"}}function g(){const D=r();if(c("TRUE"))return l(),!0;if(c("FALSE"))return l(),!1;if(D.value==="-"&&(a().kind==="NUMBER"||a().kind==="FLOAT")){l();const O=l();return-ho(O.value).value}if(D.kind==="NUMBER"||D.kind==="FLOAT"){l();const O=ho(D.value);return O.isBool?!!O.value:O.value}if(D.kind==="TIME")return l(),xo(D.value)??0;if(D.kind==="STRING")return l(),D.value}function b(D){const O=[];for(;r().kind!=="EOF"&&!c(D);){if(r().kind!=="IDENT"&&r().kind!=="QUOTED_IDENT"){l();continue}const ee=[l().value];for(;f(",");)(r().kind==="IDENT"||r().kind==="QUOTED_IDENT")&&ee.push(l().value);if(!f(":")){for(;r().kind!=="EOF"&&r().value!==";"&&!c(D);)l();f(";");continue}const q=m();let Z;if(f(":="))for(Z=g();r().kind!=="EOF"&&r().value!==";"&&!c(D);)l();f(";");for(const ae of ee)O.push({name:ae,dataType:q.dataType,defaultValue:Z,members:q.members})}return O}function _(D){for(;r().kind!=="EOF";){let O=null;if(h("VAR_INPUT"))O=D.Input;else if(h("VAR_OUTPUT"))O=D.Output;else if(h("VAR_IN_OUT"))O=D.InOut;else if(h("VAR_TEMP"))O=D.Temp;else if(h("VAR_CONSTANT"))O=D.Constant;else if(h("VAR"))h("CONSTANT")?O=D.Constant:(h("RETAIN"),h("NON_RETAIN"),O=D.Static);else break;h("RETAIN"),h("NON_RETAIN");const ee=b("END_VAR");O.push(...ee),d("END_VAR")}}function y(){return A()}function A(){let D=x();for(;c("OR");){const O=l(),ee=x();D={kind:"Binary",op:"OR",left:D,right:ee,line:O.line}}return D}function x(){let D=S();for(;c("XOR");){const O=l(),ee=S();D={kind:"Binary",op:"XOR",left:D,right:ee,line:O.line}}return D}function S(){let D=C();for(;c("AND")||r().kind==="OP"&&r().value==="&";){const O=l(),ee=C();D={kind:"Binary",op:"AND",left:D,right:ee,line:O.line}}return D}function C(){let D=M();for(;r().kind==="OP"&&(r().value==="="||r().value==="<>"||r().value==="<"||r().value===">"||r().value==="<="||r().value===">=");){const O=l(),ee=M();D={kind:"Binary",op:O.value,left:D,right:ee,line:O.line}}return D}function M(){let D=T();for(;r().kind==="OP"&&(r().value==="+"||r().value==="-");){const O=l(),ee=T();D={kind:"Binary",op:O.value,left:D,right:ee,line:O.line}}return D}function T(){let D=E();for(;r().kind==="OP"&&(r().value==="*"||r().value==="/")||c("MOD")||c("DIV");){const O=l(),ee=E();D={kind:"Binary",op:O.upper,left:D,right:ee,line:O.line}}return D}function E(){if(c("NOT")){const D=l();return{kind:"Unary",op:"NOT",operand:E(),line:D.line}}if(r().kind==="OP"&&(r().value==="-"||r().value==="+")){const D=l();return{kind:"Unary",op:D.value,operand:E(),line:D.line}}return U()}function N(){const D=[];for(u("(");r().kind!=="EOF"&&r().value!==")";){if((r().kind==="IDENT"||r().kind==="QUOTED_IDENT")&&a().kind==="OP"&&(a().value===":="||a().value==="=>")){const O=l().value,ee=l().value,q=y();D.push({name:O,direction:ee==="=>"?"out":"in",expr:q})}else{const O=y();D.push({expr:O})}if(!f(","))break}return u(")"),D}function U(){let D=R();for(;;)if(f(".")){const O=r();if(O.kind==="IDENT"||O.kind==="QUOTED_IDENT"||O.kind==="NUMBER")l(),D={kind:"Member",object:D,property:O.value,line:O.line};else{n.push({severity:"error",message:"Expected member name after '.'",file:e,line:O.line});break}}else if(f("[")){const O=y();u("]"),D={kind:"Index",object:D,index:O,line:O.line}}else if(r().kind==="PUNCT"&&r().value==="("){const O=N();D={kind:"CallExpr",callee:D,args:O,line:D.line}}else break;return D}function R(){const D=r();if(c("TRUE"))return l(),{kind:"BoolLit",value:!0,line:D.line};if(c("FALSE"))return l(),{kind:"BoolLit",value:!1,line:D.line};if(D.kind==="NUMBER"||D.kind==="FLOAT"){l();const O=ho(D.value);return O.isBool?{kind:"BoolLit",value:!!O.value,line:D.line}:{kind:"NumLit",value:O.value,isFloat:D.kind==="FLOAT",line:D.line}}if(D.kind==="TIME"){l();const O=xo(D.value);return O===null&&n.push({severity:"error",message:`Invalid TIME literal '${D.value}'`,file:e,line:D.line}),{kind:"TimeLit",valueMs:O??0,raw:D.value,line:D.line}}if(D.kind==="STRING")return l(),{kind:"StringLit",value:D.value,line:D.line};if(D.kind==="QUOTED_IDENT")return l(),{kind:"Ident",name:D.value,isLocal:!1,isQuoted:!0,isAddress:!1,line:D.line};if(D.kind==="LOCAL_IDENT")return l(),{kind:"Ident",name:D.value,isLocal:!0,isQuoted:!1,isAddress:!1,line:D.line};if(D.kind==="ADDRESS")return l(),{kind:"Ident",name:D.value,isLocal:!1,isQuoted:!1,isAddress:!0,line:D.line};if(D.kind==="IDENT")return l(),{kind:"Ident",name:D.value,isLocal:!1,isQuoted:!1,isAddress:!1,line:D.line};if(f("(")){const O=y();return u(")"),O}return n.push({severity:"error",message:`Unexpected token '${D.value||"EOF"}' in expression`,file:e,line:D.line}),D.kind!=="EOF"&&l(),{kind:"BoolLit",value:!1,line:D.line}}function V(D){return r().kind==="EOF"?!0:D.some(O=>c(O))}function B(D){const O=[];for(;!V(D);){if(f(";"))continue;const ee=o,q=G();q&&O.push(q),o===ee&&l()}return O}function G(){const D=r();if(h("IF")){const ee=[],q=y();d("THEN");const Z=B(["ELSIF","ELSE","END_IF"]);for(ee.push({cond:q,body:Z,line:D.line});h("ELSIF");){const k=r().line,K=y();d("THEN");const se=B(["ELSIF","ELSE","END_IF"]);ee.push({cond:K,body:se,line:k})}let ae=[];return h("ELSE")&&(ae=B(["END_IF"])),d("END_IF"),f(";"),{kind:"If",branches:ee,elseBody:ae,line:D.line}}if(h("CASE")){const ee=y();d("OF");const q=[];let Z=[];for(;r().kind!=="EOF"&&!c("ELSE")&&!c("END_CASE");){const ae=[];do{const K=y();if(f("..")){const se=y();ae.push({kind:"Range",from:K,to:se})}else ae.push({kind:"Single",value:K})}while(f(","));u(":");const k=[];for(;r().kind!=="EOF"&&!c("ELSE")&&!c("END_CASE");){if(f(";"))continue;if(H())break;const K=o,se=G();se&&k.push(se),o===K&&l()}q.push({selectors:ae,body:k})}return h("ELSE")&&(Z=B(["END_CASE"])),d("END_CASE"),f(";"),{kind:"Case",expr:ee,cases:q,elseBody:Z,line:D.line}}if(h("FOR")){const ee=U();u(":=");const q=y();d("TO");const Z=y();let ae;h("BY")&&(ae=y()),d("DO");const k=B(["END_FOR"]);return d("END_FOR"),f(";"),{kind:"For",variable:ee,start:q,end:Z,step:ae,body:k,line:D.line}}if(h("WHILE")){const ee=y();d("DO");const q=B(["END_WHILE"]);return d("END_WHILE"),f(";"),{kind:"While",cond:ee,body:q,line:D.line}}if(h("REPEAT")){const ee=B(["UNTIL"]);d("UNTIL");const q=y();return d("END_REPEAT"),f(";"),{kind:"Repeat",body:ee,until:q,line:D.line}}if(h("EXIT"))return f(";"),{kind:"Exit",line:D.line};if(h("CONTINUE"))return f(";"),{kind:"Continue",line:D.line};if(h("RETURN"))return f(";"),{kind:"Return",line:D.line};const O=U();if(f(":=")){const ee=y();return f(";"),{kind:"Assign",target:O,value:ee,line:D.line}}if(O.kind==="CallExpr")return f(";"),{kind:"CallStmt",callee:O.callee,args:O.args,line:D.line};for(n.push({severity:"error",message:`Unexpected statement starting with '${D.value}'`,file:e,line:D.line});r().kind!=="EOF"&&r().value!==";"&&r().line===D.line;)l();return f(";"),null}function H(){let D=0;if(!(ee=>ee.kind==="NUMBER"||ee.kind==="IDENT"||ee.kind==="QUOTED_IDENT"||ee.value==="-")(a(D)))return!1;for(;o+D<t.length;){const ee=a(D);if(ee.value===":")return!0;if(ee.value===":="||ee.value===";"||ee.value==="("||ee.kind==="EOF")return!1;if(ee.kind==="NUMBER"||ee.kind==="IDENT"||ee.kind==="QUOTED_IDENT"||ee.value===","||ee.value===".."||ee.value==="-"||ee.value==="+"){D++;continue}return!1}return!1}function te(D,O){const ee=(k,K)=>{let se=O.get(k);se||(se=[],O.set(k,se)),se.includes(K)||se.push(K)},q=k=>{if(k.kind==="Ident")return k.isLocal?`#${k.name}`:k.name;if(k.kind==="Member"){const K=q(k.object);return K?`${K}.${k.property}`:null}return null},Z=k=>{switch(k.kind){case"Ident":ee(k.line,k.isLocal?`#${k.name}`:k.name);break;case"Member":{const K=q(k);K?ee(k.line,K):Z(k.object);break}case"Index":Z(k.object),Z(k.index);break;case"Unary":Z(k.operand);break;case"Binary":Z(k.left),Z(k.right);break;case"CallExpr":{const K=q(k.callee);K&&ee(k.line,K);for(const se of k.args)Z(se.expr);break}}},ae=k=>{for(const K of k)switch(K.kind){case"Assign":Z(K.target),Z(K.value);break;case"CallStmt":{const se=q(K.callee);se&&ee(K.line,se);for(const le of K.args)Z(le.expr);break}case"If":for(const se of K.branches)Z(se.cond),ae(se.body);ae(K.elseBody);break;case"Case":Z(K.expr);for(const se of K.cases)ae(se.body);ae(K.elseBody);break;case"For":Z(K.variable),Z(K.start),Z(K.end),K.step&&Z(K.step),ae(K.body);break;case"While":Z(K.cond),ae(K.body);break;case"Repeat":ae(K.body),Z(K.until);break}};ae(D)}if(!(c("ORGANIZATION_BLOCK")||c("FUNCTION_BLOCK")||c("FUNCTION")||c("DATA_BLOCK"))){const D=ga();_(D),h("BEGIN");const O=B([]),ee=new Map;te(O,ee);const q={kind:"OB",name:"Main",number:1,interface:D,statements:O,source:i,lineIdentifiers:ee};return s.push({name:"Main",type:"OB",language:"SCL",number:1,interface:D,sclAst:q,source:i}),{blocks:s,diagnostics:n}}for(;r().kind!=="EOF";){let D=null,O="";if(h("ORGANIZATION_BLOCK"))D="OB",O="END_ORGANIZATION_BLOCK";else if(h("FUNCTION_BLOCK"))D="FB",O="END_FUNCTION_BLOCK";else if(h("FUNCTION"))D="FC",O="END_FUNCTION";else if(h("DATA_BLOCK"))D="DB",O="END_DATA_BLOCK";else{n.push({severity:"warn",message:`Skipping unexpected token '${r().value}' at top level`,file:e,line:r().line}),l();continue}const ee=r().line,{name:q,number:Z}=p();let ae;D==="FC"&&f(":")&&(ae=m().dataType),v();const k=ga();ae&&ae.toUpperCase()!=="VOID"&&(k.Return={name:q,dataType:ae});let K;if(D==="DB"){h("NON_RETAIN"),h("RETAIN"),c("STRUCT")?(l(),k.Static.push(...b("END_STRUCT")),d("END_STRUCT"),f(";")):c("VAR")?_(k):(r().kind==="QUOTED_IDENT"||r().kind==="IDENT")&&!c("BEGIN")&&!c("END_DATA_BLOCK")&&(K=l().value,f(";"));const Qe=[];h("BEGIN")&&Qe.push(...B([O])),d(O),f(";");for(const F of Qe)if(F.kind==="Assign"&&F.target.kind==="Ident"){const pt=F.target.name.toLowerCase(),Ie=k.Static.find(Fe=>Fe.name.toLowerCase()===pt);Ie&&(F.value.kind==="BoolLit"||F.value.kind==="NumLit"?Ie.defaultValue=F.value.value:F.value.kind==="TimeLit"&&(Ie.defaultValue=F.value.valueMs))}s.push({name:q,type:"DB",language:"DB",number:Z,instanceOf:K,interface:k,source:rc(i,ee,r().line)});continue}_(k),h("BEGIN");const se=B([O]);d(O),f(";");const le=new Map;te(se,le);const We=s.length===0&&r().kind==="EOF"?i:rc(i,ee,r().line),Re={kind:D,name:q,number:Z??(D==="OB"&&q.toLowerCase()==="main"?1:void 0),returnType:ae,interface:k,statements:se,source:We,lineIdentifiers:le};s.push({name:q,type:D,language:"SCL",number:Re.number,interface:k,sclAst:Re,source:We})}return{blocks:s,diagnostics:n}}function rc(i,e,t){const n=i.split(/\r?\n/);return n.slice(Math.max(0,e-1),Math.min(n.length,t)).join(`
`)}const xr=1e4;function ad(i,e,t,n,s){const o=new Map,r=new Map,a=u=>{for(const d of u){const p=d.name.toLowerCase();r.set(p,d.dataType);const v=d.defaultValue!==void 0?typeof d.defaultValue=="string"?0:d.defaultValue:d.dataType.toLowerCase()==="bool"?!1:0;o.set(p,v)}};a(i.interface.Constant),a(i.interface.Input),a(i.interface.InOut),a(i.interface.Output),a(i.interface.Temp),a(i.interface.Static),i.interface.Return&&(r.set(i.name.toLowerCase(),i.interface.Return.dataType),o.set(i.name.toLowerCase(),i.interface.Return.dataType.toLowerCase()==="bool"?!1:0));const l=s?.instanceName?Lt(s.instanceName):void 0;if(l)for(const u of i.interface.Static){const d=e.readValue(`${l}.${u.name}`);o.set(u.name.toLowerCase(),d)}if(s?.inputs)for(const[u,d]of s.inputs.entries())o.set(u.toLowerCase(),d);const c={memory:e,dtMs:t,blocks:n,locals:o,instancePrefix:l,localTypes:r,callBlock:s?.callBlock};if(Hn(i.statements,c),l)for(const u of i.interface.Static){const d=o.get(u.name.toLowerCase());d!==void 0&&e.writeValue(`${l}.${u.name}`,d)}const h=new Map;for(const u of[...i.interface.Output,...i.interface.InOut]){const d=o.get(u.name.toLowerCase());d!==void 0&&h.set(u.name,d)}const f=i.interface.Return?o.get(i.name.toLowerCase()):void 0;return{outputs:h,returnValue:f}}function Hn(i,e){for(const t of i){const n=F0(t,e);if(n!=="NONE")return n}return"NONE"}function F0(i,e){switch(i.kind){case"Assign":{const t=qe(i.value,e);return Kt(i.target,t,e),"NONE"}case"CallStmt":return ld(i.callee,i.args,e),"NONE";case"If":{for(const t of i.branches)if(qe(t.cond,e))return Hn(t.body,e);return Hn(i.elseBody,e)}case"Case":{const t=Number(qe(i.expr,e));for(const n of i.cases)if(n.selectors.some(o=>{if(o.kind==="Single")return t===Number(qe(o.value,e));const r=Number(qe(o.from,e)),a=Number(qe(o.to,e));return t>=r&&t<=a}))return Hn(n.body,e);return Hn(i.elseBody,e)}case"For":{const t=Number(qe(i.start,e)),n=Number(qe(i.end,e)),s=i.step?Number(qe(i.step,e)):1;if(s===0)return"NONE";let o=0;for(let r=t;(s>0?r<=n:r>=n)&&!(++o>xr);r+=s){Kt(i.variable,r,e);const a=Hn(i.body,e);if(a==="RETURN")return"RETURN";if(a==="EXIT")break}return"NONE"}case"While":{let t=0;for(;qe(i.cond,e)&&!(++t>xr);){const n=Hn(i.body,e);if(n==="RETURN")return"RETURN";if(n==="EXIT")break}return"NONE"}case"Repeat":{let t=0;do{if(++t>xr)break;const n=Hn(i.body,e);if(n==="RETURN")return"RETURN";if(n==="EXIT")break}while(!qe(i.until,e));return"NONE"}case"Exit":return"EXIT";case"Continue":return"CONTINUE";case"Return":return"RETURN"}}function xs(i){if(i.kind==="Ident")return{segments:[i.name],isLocal:i.isLocal};if(i.kind==="Member"){const e=xs(i.object);return e?{segments:[...e.segments,i.property],isLocal:e.isLocal}:null}return null}function Lo(i,e,t){const n=i.join(".");return e&&t.instancePrefix?`${t.instancePrefix}.${n}`:e?`#${n}`:n}function k0(i,e){const t=xs(i);if(!t)return!1;if(t.segments.length===1){const s=t.segments[0],o=s.toLowerCase();return t.isLocal||e.locals.has(o)?e.locals.get(o)??!1:e.memory.readValue(s)}const n=Lo(t.segments,t.isLocal,e);return e.memory.readValue(n)}function Kt(i,e,t){const n=xs(i);if(!n)return;if(n.segments.length===1){const o=n.segments[0],r=o.toLowerCase();if(n.isLocal||t.locals.has(r)){const a=t.localTypes.get(r)?.toLowerCase();t.locals.set(r,a==="bool"?!!e:e);return}t.memory.writeValue(o,e);return}const s=Lo(n.segments,n.isLocal,t);t.memory.writeValue(s,e)}function qe(i,e){switch(i.kind){case"BoolLit":return i.value;case"NumLit":return i.value;case"TimeLit":return i.valueMs;case"StringLit":return 0;case"Ident":case"Member":return k0(i,e);case"Index":{const t=xs(i.object),n=Math.trunc(Number(qe(i.index,e)));if(!t)return!1;const s=Lo([...t.segments,String(n)],t.isLocal,e);return e.memory.readValue(s)}case"Unary":{const t=qe(i.operand,e);return i.op==="NOT"?!t:i.op==="-"?-Number(t):+Number(t)}case"Binary":{if(i.op==="AND"){const s=qe(i.left,e),o=qe(i.right,e);return!!s&&!!o}if(i.op==="OR"){const s=qe(i.left,e),o=qe(i.right,e);return!!s||!!o}if(i.op==="XOR"){const s=qe(i.left,e),o=qe(i.right,e);return!!s!=!!o}const t=qe(i.left,e),n=qe(i.right,e);switch(i.op){case"=":return typeof t=="boolean"&&typeof n=="boolean"?t===n:Number(t)===Number(n);case"<>":return typeof t=="boolean"&&typeof n=="boolean"?t!==n:Number(t)!==Number(n);case"<":return Number(t)<Number(n);case">":return Number(t)>Number(n);case"<=":return Number(t)<=Number(n);case">=":return Number(t)>=Number(n);case"+":return Number(t)+Number(n);case"-":return Number(t)-Number(n);case"*":return Number(t)*Number(n);case"/":{const s=Number(n);return s===0?0:Number(t)/s}case"DIV":{const s=Number(n);return s===0?0:Math.trunc(Number(t)/s)}case"MOD":{const s=Number(n);return s===0?0:Number(t)%s}}return!1}case"CallExpr":return ld(i.callee,i.args,e)}}function V0(i,e,t){const n=(e??"").toUpperCase();if(n==="TON"||n==="TON_TIME"||n==="IEC_TIMER")return"TON";if(n==="TOF"||n==="TOF_TIME")return"TOF";if(n==="TP"||n==="TP_TIME")return"TP";if(n==="CTU"||n==="CTU_INT"||n==="IEC_COUNTER")return"CTU";if(n==="CTD"||n==="CTD_INT")return"CTD";if(n==="CTUD"||n==="CTUD_INT")return"CTUD";if(n==="R_TRIG")return"R_TRIG";if(n==="F_TRIG")return"F_TRIG";if(n==="SR")return"SR";if(n==="RS")return"RS";const s=i.toUpperCase(),o=t.has("IN"),r=t.has("PT");return o&&r?s.includes("TOF")?"TOF":s.includes("TP_")||s==="TP"||s.endsWith(".TP")?"TP":"TON":t.has("CU")&&t.has("CD")?"CTUD":t.has("CU")?"CTU":t.has("CD")?"CTD":t.has("CLK")?s.includes("F_TRIG")||s.includes("FTRIG")?"F_TRIG":"R_TRIG":t.has("S")&&t.has("R1")||t.has("S1")&&t.has("R")?s.startsWith("RS")||s.includes("_RS")||t.has("S1")?"RS":"SR":null}function ld(i,e,t){const n=xs(i);if(!n)return!1;const s=n.segments[n.segments.length-1],o=s.toUpperCase(),r=()=>e.map(d=>qe(d.expr,t));switch(o){case"ABS":return Math.abs(Number(r()[0]??0));case"SQRT":return Math.sqrt(Math.max(0,Number(r()[0]??0)));case"SIN":return Math.sin(Number(r()[0]??0));case"COS":return Math.cos(Number(r()[0]??0));case"TRUNC":return Math.trunc(Number(r()[0]??0));case"ROUND":return Math.round(Number(r()[0]??0));case"MIN":{const d=r().map(Number);return d.length?Math.min(...d):0}case"MAX":{const d=r().map(Number);return d.length?Math.max(...d):0}case"LIMIT":{const[d,p,v]=r().map(Number);return Math.max(d??0,Math.min(v??0,p??0))}case"SEL":{const d=r();return d[0]?d[2]??0:d[1]??0}case"MUX":{const d=r(),p=Math.trunc(Number(d[0]??0));return d[p+1]??0}case"INT_TO_REAL":case"DINT_TO_REAL":case"TIME_TO_DINT":case"DINT_TO_TIME":case"WORD_TO_INT":case"INT_TO_WORD":return Number(r()[0]??0);case"REAL_TO_INT":case"REAL_TO_DINT":return Math.round(Number(r()[0]??0));case"BOOL_TO_INT":return r()[0]?1:0;case"INT_TO_BOOL":return Number(r()[0]??0)!==0}const a=new Map;for(const d of e)d.name&&a.set(d.name.toUpperCase(),d);const l=Lo(n.segments,n.isLocal,t),c=n.isLocal&&n.segments.length===1?t.localTypes.get(n.segments[0].toLowerCase()):t.blocks.get(n.segments[0].toLowerCase())?.instanceOf,h=V0(l,c,a);if(h){if(h==="TON"||h==="TOF"||h==="TP"){const d=a.get("IN"),p=a.get("PT"),v=d?!!qe(d.expr,t):!1,m=p?Number(qe(p.expr,t)):0,g=t.memory.updateTimer(l,h,v,m,t.dtMs),b=a.get("Q");b&&b.direction==="out"&&Kt(b.expr,g.Q,t);const _=a.get("ET");return _&&_.direction==="out"&&Kt(_.expr,g.ET,t),g.Q}if(h==="CTU"||h==="CTD"||h==="CTUD"){const d=t.memory.updateCounter(l,h,{CU:a.has("CU")?!!qe(a.get("CU").expr,t):void 0,CD:a.has("CD")?!!qe(a.get("CD").expr,t):void 0,R:a.has("R")?!!qe(a.get("R").expr,t):void 0,LD:a.has("LD")?!!qe(a.get("LD").expr,t):void 0,PV:a.has("PV")?Number(qe(a.get("PV").expr,t)):void 0});return a.get("Q")?.direction==="out"&&Kt(a.get("Q").expr,d.Q,t),a.get("QU")?.direction==="out"&&Kt(a.get("QU").expr,d.QU,t),a.get("QD")?.direction==="out"&&Kt(a.get("QD").expr,d.QD,t),a.get("CV")?.direction==="out"&&Kt(a.get("CV").expr,d.CV,t),d.Q}if(h==="R_TRIG"||h==="F_TRIG"){const d=a.get("CLK")??e[0],p=d?!!qe(d.expr,t):!1,v=t.memory.updateEdge(l,h,p);return a.get("Q")?.direction==="out"&&Kt(a.get("Q").expr,v,t),v}if(h==="SR"||h==="RS"){const d=a.get("S")??a.get("S1"),p=a.get("R")??a.get("R1"),v=d?!!qe(d.expr,t):!1,m=p?!!qe(p.expr,t):!1,g=t.memory.updateFlipFlop(l,h,v,m),b=a.get("Q")??a.get("Q1");return b?.direction==="out"&&Kt(b.expr,g,t),g}}let f=t.blocks.get(s.toLowerCase()),u;if(!f&&c&&(f=t.blocks.get(c.toLowerCase()),u=l),f&&(f.type==="FC"||f.type==="FB")){const d=new Map,p=[...f.interface.Input,...f.interface.InOut];if(e.forEach((v,m)=>{v.direction!=="out"&&(v.name?d.set(v.name,qe(v.expr,t)):m<p.length&&d.set(p[m].name,qe(v.expr,t)))}),f.language==="SCL"&&f.sclAst){const v=ad(f.sclAst,t.memory,t.dtMs,t.blocks,{instanceName:u??(f.type==="FB"?l:void 0),inputs:d,callBlock:t.callBlock});for(const m of e)if(m.direction==="out"&&m.name){const g=v.outputs.get(m.name);g!==void 0&&Kt(m.expr,g,t)}return v.returnValue??!1}if(t.callBlock){const v=t.callBlock(f,u,d);for(const m of e)if(m.direction==="out"&&m.name){const g=v.get(m.name);g!==void 0&&Kt(m.expr,g,t)}return v.get(f.name)??!1}}return!1}function Sr(i,e){if(!i)return"";let t=i;if(e){const a=Ge(i,"ObjectList")??i;t=Pn(a,"MultilingualText").find(l=>l.attrs.CompositionName===e),t||(t=Wi(i,"MultilingualText").find(l=>l.attrs.CompositionName===e))}if(!t)return"";const n=Wi(t,"MultilingualTextItem");let s="",o="",r="";for(const a of n){const l=Ge(a,"AttributeList")??a,c=(Ge(l,"Culture")?.text??"").trim().toLowerCase(),h=(Ge(l,"Text")?.text??"").trim();h&&(r||(r=h),c.startsWith("zh")&&!s&&(s=h),c.startsWith("en")&&!o&&(o=h))}return s||o||r}function z0(i,e){if(!i)return;const t=i.trim();if(!t)return;const n=e.toLowerCase();if(n==="bool"){if(t.toLowerCase()==="true"||t==="1")return!0;if(t.toLowerCase()==="false"||t==="0")return!1}if(n==="time"||/^t(ime)?#/i.test(t)){const o=xo(t);if(o!==null)return o}const s=Number(t);return Number.isNaN(s)?t:s}function cd(i){const e=[];for(const t of Pn(i,"Member")){const n=t.attrs.Name??"",s=t.attrs.Datatype??t.attrs.DataType??"Bool",o=Ge(t,"StartValue")?.text,r=Ge(t,"Comment");let a="";r&&(a=(Ge(r,"MultiLanguageText")??r).text.trim());const l=cd(t);e.push({name:n,dataType:s.replace(/^"|"$/g,""),defaultValue:z0(o,s),comment:a,members:l.length>0?l:void 0})}return e}function $0(i){const e=ga(),t=Ge(i,"Interface");if(!t)return e;const n=ki(t,"Sections");if(!n)return e;for(const s of Pn(n,"Section")){const o=s.attrs.Name,r=cd(s);o==="Input"?e.Input.push(...r):o==="Output"?e.Output.push(...r):o==="InOut"?e.InOut.push(...r):o==="Temp"?e.Temp.push(...r):o==="Static"?e.Static.push(...r):o==="Constant"?e.Constant.push(...r):o==="Return"&&r.length>0&&(e.Return=r[0])}return e}function W0(i){const e=i.attrs.UId??"",t=i.attrs.Scope??"GlobalVariable",n=[],s=Ge(i,"Symbol");if(s){for(const c of Pn(s,"Component")){const h=c.attrs.Name;h&&n.push(h)}const l=Ge(s,"Address");if(l&&n.length===0){const c=l.attrs.Area??"",h=l.attrs.ByteOffset??"0",f=l.attrs.BitOffset,u=c==="PeripheryInput"||c==="Input"?"I":c==="PeripheryOutput"||c==="Output"?"Q":c==="Memory"?"M":"";if(u){const d=f!==void 0?`%${u}${h}.${f}`:`%${u}W${h}`;n.push(d)}}}let o,r;const a=Ge(i,"Constant");return a&&(r=Ge(a,"ConstantType")?.text.trim(),o=Ge(a,"ConstantValue")?.text.trim()),{uid:e,scope:t,components:n,constantValue:o,constantType:r}}function H0(i,e,t,n,s){const o=new Map,r=new Map,a=[],l=[],c=Ge(i,"Parts");if(c){for(const f of c.children)if(f.localName==="Access"){const u=W0(f);o.set(u.uid,u)}else if(f.localName==="Part"){const u=f.attrs.UId??"",d=f.attrs.Name??"",p=[],v={};let m,g;for(const b of f.children)if(b.localName==="Negated"){const _=b.attrs.Name;_&&p.push(_)}else if(b.localName==="TemplateValue"){const _=b.attrs.Name;_&&(v[_]=b.text.trim())}else if(b.localName==="Instance"){g=b.attrs.Scope??"GlobalVariable";const _=Pn(b,"Component").map(y=>y.attrs.Name).filter(y=>!!y);_.length>0&&(m=_)}r.set(u,{uid:u,name:d,negatedPins:p,templateValues:v,instanceComponents:m,instanceScope:g}),a.push(u)}else if(f.localName==="Call"){const u=f.attrs.UId??"",d=Ge(f,"CallInfo"),p=d?.attrs.Name??"",v=d?.attrs.BlockType??"FC",m=[];let g,b;if(d){const _=Ge(d,"Instance");if(_){b=_.attrs.Scope??"GlobalVariable";const y=Pn(_,"Component").map(A=>A.attrs.Name).filter(A=>!!A);y.length>0&&(g=y)}for(const y of Pn(d,"Parameter"))m.push({name:y.attrs.Name??"",section:y.attrs.Section??"Input",type:y.attrs.Type})}r.set(u,{uid:u,name:"Call",negatedPins:[],templateValues:{},instanceComponents:g,instanceScope:b,callInfo:{name:p,blockType:v,instanceComponents:g,instanceScope:b,parameters:m}}),a.push(u)}}const h=Ge(i,"Wires");if(h)for(const f of Pn(h,"Wire")){const u=f.attrs.UId??"",d=[];for(const p of f.children)p.localName==="Powerrail"?d.push({kind:"Powerrail"}):p.localName==="NameCon"?d.push({kind:"NameCon",uid:p.attrs.UId??"",name:p.attrs.Name??""}):p.localName==="IdentCon"?d.push({kind:"IdentCon",uid:p.attrs.UId??""}):p.localName==="OpenCon"&&d.push({kind:"OpenCon",uid:p.attrs.UId??""});l.push({uid:u,endpoints:d})}return{index:e,id:s,title:t,comment:n,accesses:o,parts:r,partOrder:a,wires:l}}function G0(i){const e=[];function t(n){const s=n.localName;if(s==="Token"){e.push(n.attrs.Text??"");return}if(s==="Blank"){const o=parseInt(n.attrs.Num??"1",10);e.push(" ".repeat(Number.isFinite(o)&&o>0?o:1));return}if(s==="NewLine"){const o=parseInt(n.attrs.Num??"1",10);e.push(`
`.repeat(Number.isFinite(o)&&o>0?o:1));return}if(s==="LineComment"){const o=Ge(n,"Text")?.text??n.text;e.push(`//${o}`);return}if(s==="Comment"){const o=Ge(n,"Text")?.text??n.text;e.push(`(*${o}*)`);return}if(s==="Parameter"){e.push(n.attrs.Name??"");for(const o of n.children)t(o);return}if(s==="Access"){const o=n.attrs.Scope??"",r=Ge(n,"Constant");if(r){const l=Ge(r,"ConstantValue")?.text.trim()??"";e.push(l);return}const a=Ge(n,"Symbol");if(a){const l=[];for(const c of a.children)if(c.localName==="Component"){const h=c.attrs.Name??"";l.length===0?o==="LocalVariable"?l.push(`#${h}`):o==="GlobalVariable"?l.push(`"${h}"`):l.push(h):l.push(`.${h}`)}e.push(l.join(""));return}for(const l of n.children)t(l);return}if(s==="Call"){const o=Ge(n,"CallInfo");if(o){const r=Ge(o,"Instance");if(r){const a=r.attrs.Scope??"",l=Pn(r,"Component").map(c=>c.attrs.Name??"");if(l.length>0){const c=a==="LocalVariable"?`#${l[0]}`:`"${l[0]}"`;e.push([c,...l.slice(1)].join("."))}}else e.push(`"${o.attrs.Name??""}"`)}for(const r of n.children)r.localName!=="CallInfo"&&t(r);return}for(const o of n.children)t(o)}for(const n of i.children)t(n);return e.join("")}function X0(i,e,t,n){const s=i==="OB"?`ORGANIZATION_BLOCK "${e}"`:i==="FB"?`FUNCTION_BLOCK "${e}"`:`FUNCTION "${e}" : ${t.Return?.dataType??"Void"}`,o=i==="OB"?"END_ORGANIZATION_BLOCK":i==="FB"?"END_FUNCTION_BLOCK":"END_FUNCTION",r=[s],a=(l,c)=>{if(c.length!==0){r.push(l);for(const h of c){const f=h.defaultValue!==void 0?` := ${String(h.defaultValue)}`:"";r.push(`    ${h.name} : ${h.dataType}${f};`)}r.push("END_VAR")}};return a("VAR_INPUT",t.Input),a("VAR_OUTPUT",t.Output),a("VAR_IN_OUT",t.InOut),a("VAR",t.Static),a("VAR_TEMP",t.Temp),a("VAR_CONSTANT",t.Constant),r.push("BEGIN"),r.push(n.trim()),r.push(o),r.join(`
`)}function q0(i,e){const t=[],n=[],s=i.split(/\r?\n/).filter(d=>d.trim().length>0);if(s.length===0)return{tags:t,diagnostics:n};const o=s[0].includes("	")?"	":",",r=d=>{const p=[];let v="",m=!1;for(let g=0;g<d.length;g++){const b=d[g];b==='"'?m&&d[g+1]==='"'?(v+='"',g++):m=!m:b===o&&!m?(p.push(v.trim()),v=""):v+=b}return p.push(v.trim()),p};let a=0,l=0,c=1,h=2,f=3;const u=r(s[0]).map(d=>d.toLowerCase());u.some(d=>d.includes("name")||d.includes("address")||d.includes("逻辑地址")||d.includes("名称"))&&(a=1,u.forEach((d,p)=>{d==="name"||d.includes("tag")||d.includes("名称")||d.includes("符号")?l=p:d.includes("addr")||d.includes("地址")?c=p:d.includes("type")||d.includes("类型")?h=p:(d.includes("comment")||d.includes("注释")||d.includes("备注"))&&(f=p)}));for(let d=a;d<s.length;d++){const p=r(s[d]),v=p[l]?.trim()??"",m=p[c]?.trim()??"",g=p[h]?.trim()||"Bool",b=p[f]?.trim()??"";if(!v||!m){n.push({severity:"warn",message:`Skipping incomplete tag row at line ${d+1}`,file:e,line:d+1});continue}t.push({name:v,address:m,dataType:g,comment:b})}return{tags:t,diagnostics:n}}function j0(i,e){const t=[],n=[],s=[],o=e.trim();if(!o)return{tags:t,blocks:n,diagnostics:s};const r=i.toLowerCase();if(r.endsWith(".scl")||r.endsWith(".st")||!o.startsWith("<")&&/\b(ORGANIZATION_BLOCK|FUNCTION_BLOCK|FUNCTION|DATA_BLOCK|IF|:=)\b/i.test(o)){const h=_a(e,i);return n.push(...h.blocks),s.push(...h.diagnostics),{tags:t,blocks:n,diagnostics:s}}if(r.endsWith(".csv")||r.endsWith(".tsv")||!o.startsWith("<")){const h=q0(e,i);return t.push(...h.tags),s.push(...h.diagnostics),{tags:t,blocks:n,diagnostics:s}}let a;try{a=R0(e)}catch(h){return s.push({severity:"error",message:`Failed to parse XML '${i}': ${h instanceof Error?h.message:String(h)}`,file:i}),{tags:t,blocks:n,diagnostics:s}}const l=Wi(a,"SW.Tags.PlcTag");for(const h of l){const f=Ge(h,"AttributeList");if(!f)continue;const u=Ge(f,"Name")?.text.trim()??"",d=Ge(f,"LogicalAddress")?.text.trim()??"",p=Ge(f,"DataTypeName")?.text.trim()||"Bool",v=Sr(h,"Comment");u&&d&&t.push({name:u,address:d,dataType:p,comment:v})}const c=[{tag:"SW.Blocks.OB",type:"OB"},{tag:"SW.Blocks.FC",type:"FC"},{tag:"SW.Blocks.FB",type:"FB"},{tag:"SW.Blocks.GlobalDB",type:"DB"},{tag:"SW.Blocks.InstanceDB",type:"DB"}];for(const h of c){const f=a.tag===h.tag?[a]:Wi(a,h.tag);for(const u of f){const d=Ge(u,"AttributeList");if(!d)continue;const p=Ge(d,"Name")?.text.trim()||i.replace(/\.xml$/i,""),v=Ge(d,"Number")?.text.trim(),m=v&&/^\d+$/.test(v)?parseInt(v,10):void 0,g=(Ge(d,"ProgrammingLanguage")?.text.trim()??"").toUpperCase(),b=Ge(d,"InstanceOfName")?.text.trim(),_=$0(d);if(h.type==="DB"){const S=[`DATA_BLOCK "${p}"`,...b?[`  // Instance of ${b}`]:[],"  STRUCT",..._.Static.map(C=>`    ${C.name} : ${C.dataType}${C.defaultValue!==void 0?` := ${String(C.defaultValue)}`:""};`),"  END_STRUCT;","END_DATA_BLOCK"];n.push({name:p,type:"DB",language:"DB",number:m,instanceOf:b,interface:_,source:S.join(`
`)});continue}const y=Wi(u,"SW.Blocks.CompileUnit"),A=[],x=[];if(y.forEach((S,C)=>{const M=Ge(S,"AttributeList"),T=M?Ge(M,"NetworkSource"):ki(S,"NetworkSource"),E=Sr(S,"Title")||ki(S,"NetworkTitle")?.text.trim()||`Network ${C+1}`,N=Sr(S,"Comment");if(!T)return;const U=ki(T,"FlgNet");if(U){A.push(H0(U,A.length+1,E,N,S.attrs.ID));return}const R=ki(T,"StructuredText");if(R){const V=G0(R);V.trim()&&x.push(V)}}),g==="SCL"||x.length>0&&A.length===0){const S=x.join(`

`),C=X0(h.type,p,_,S),M=_a(C,i);s.push(...M.diagnostics);const T=M.blocks[0];T&&(T.number=m??T.number,n.push(T))}else n.push({name:p,type:h.type,language:"LAD",number:m,interface:_,networks:A,source:e})}}return{tags:t,blocks:n,diagnostics:s}}const Y0={contact:new Set(["out"]),pcontact:new Set(["out"]),ncontact:new Set(["out"]),not:new Set(["out"]),o:new Set(["out"]),coil:new Set(["out"]),scoil:new Set(["out"]),rcoil:new Set(["out"]),pbox:new Set(["out"]),nbox:new Set(["out"]),r_trig:new Set(["q","out","eno"]),f_trig:new Set(["q","out","eno"]),sr:new Set(["q","out"]),rs:new Set(["q","out"]),ton:new Set(["q","et","eno"]),tof:new Set(["q","et","eno"]),tp:new Set(["q","et","eno"]),ctu:new Set(["q","cv","eno"]),ctd:new Set(["q","cv","eno"]),ctud:new Set(["qu","qd","cv","eno"]),move:new Set(["eno","out","out1","out2","out3","out4"]),eq:new Set(["out"]),ne:new Set(["out"]),gt:new Set(["out"]),lt:new Set(["out"]),ge:new Set(["out"]),le:new Set(["out"]),cmp:new Set(["out"]),add:new Set(["eno","out"]),sub:new Set(["eno","out"]),mul:new Set(["eno","out"]),div:new Set(["eno","out"])};function Ua(i,e){const t=e.toLowerCase();if(i.name==="Call"&&i.callInfo){if(t==="eno")return!0;const s=i.callInfo.parameters.find(o=>o.name.toLowerCase()===t);return s?s.section==="Output"||s.section==="Return":!1}const n=Y0[i.name.toLowerCase()];return n?n.has(t):t==="out"||t==="q"||t==="eno"}function So(i,e){if(i.components.length>0){const t=i.components.join(".");return i.scope==="LocalVariable"&&e.instancePrefix?`${e.instancePrefix}.${t}`:t}return i.address??i.constantValue??""}function Ft(i,e){if(!i)return!1;if(i.scope==="LiteralConstant"||i.scope==="TypedConstant"||i.constantValue!==void 0){const n=(i.constantValue??"").trim();if(!n)return!1;if(n.toUpperCase()==="TRUE")return!0;if(n.toUpperCase()==="FALSE")return!1;if(i.constantType?.toUpperCase()==="TIME"||/^t(ime)?#/i.test(n))return xo(n)??0;const s=Number(n.replace(/_/g,""));return Number.isNaN(s)?!1:s}if(i.scope==="LocalVariable"&&i.components.length===1&&e.locals){const n=i.components[0].toLowerCase();if(e.locals.has(n))return e.locals.get(n)}const t=So(i,e);return t?e.memory.readValue(t):!1}function rn(i,e,t){if(!i)return;if(i.scope==="LocalVariable"&&i.components.length===1&&t.locals){t.locals.set(i.components[0].toLowerCase(),e);return}const n=So(i,t);n&&t.memory.writeValue(n,e)}function Tt(i,e=!1){return typeof i=="boolean"?i?"TRUE":"FALSE":e?qn(i):Number.isInteger(i)?String(i):i.toFixed(2)}function K0(i){const e=new Map,t=new Map;for(const r of i.partOrder)e.set(r,0),t.set(r,new Set);for(const r of i.wires){const a=[],l=[];for(const c of r.endpoints){if(c.kind!=="NameCon")continue;const h=i.parts.get(c.uid);h&&(Ua(h,c.name)?a.push(c.uid):l.push(c.uid))}for(const c of a)for(const h of l){if(c===h)continue;const f=t.get(c);f&&!f.has(h)&&(f.add(h),e.set(h,(e.get(h)??0)+1))}}const n=new Map;i.partOrder.forEach((r,a)=>n.set(r,a));const s=[];for(const r of i.partOrder)(e.get(r)??0)===0&&s.push(r);const o=[];for(;s.length>0;){s.sort((a,l)=>(n.get(a)??0)-(n.get(l)??0));const r=s.shift();o.push(r);for(const a of t.get(r)??[]){const l=(e.get(a)??1)-1;e.set(a,l),l===0&&s.push(a)}}if(o.length<i.partOrder.length){const r=new Set(o);for(const a of i.partOrder)r.has(a)||o.push(a)}return o}function Q0(i,e){const t=new Map,n=new Map,s=new Map;for(const u of i.wires){const d=u.endpoints.some(p=>p.kind==="Powerrail");t.set(u.uid,d);for(const p of u.endpoints)p.kind==="NameCon"&&s.set(`${p.uid}::${p.name.toLowerCase()}`,u)}const o=(u,d)=>s.get(`${u}::${d.toLowerCase()}`),r=(u,d)=>{const p=o(u,d);if(!p)return;const v=p.endpoints.find(m=>m.kind==="IdentCon");return v?i.accesses.get(v.uid):void 0},a=(u,d)=>u.negatedPins.some(p=>p.toLowerCase()===d.toLowerCase()),l=(u,d,p=!1)=>{const v=o(u.uid,d);if(!v)return p;const m=v.endpoints.find(b=>b.kind==="IdentCon");let g;return m?g=!!Ft(i.accesses.get(m.uid),e):g=t.get(v.uid)??!1,a(u,d)?!g:g},c=(u,d,p)=>{const v=o(u,d);if(!v)return;const m=t.get(v.uid)??!1;t.set(v.uid,m||p)},h=u=>{if(!u)return{};if(u.constantValue!==void 0)return{symbol:u.constantValue};const d=So(u,e),p=e.memory.getTagDefinition(d);return p?{symbol:p.name,address:p.address,comment:p.comment,forced:e.memory.isForced(p.canonicalAddress)||void 0}:{symbol:d,forced:e.memory.isForced(d)||void 0}},f=K0(i);for(const u of f){const d=i.parts.get(u);if(!d)continue;const p=d.name.toLowerCase(),v={};if(p==="contact"){const g=l(d,"in",!1),b=r(u,"operand"),_=!!Ft(b,e),y=a(d,"operand"),x=g&&(y?!_:_);c(u,"out",x);const S=h(b);n.set(u,{uid:u,inPower:g,outPower:x,operandValue:_,operandSymbol:S.symbol,operandAddress:S.address,operandComment:S.comment,operandForced:S.forced,negated:y,pinValues:v});continue}if(p==="pcontact"||p==="ncontact"){const g=l(d,"in",!1),b=r(u,"operand"),_=r(u,"bit"),y=!!Ft(b,e);let A;if(_){const C=!!Ft(_,e);rn(_,y,e),A=p==="pcontact"?y&&!C:!y&&C}else A=e.memory.updateEdge(`__lad_edge_n${i.index}_p${u}`,p==="pcontact"?"R_TRIG":"F_TRIG",y);const x=g&&A;c(u,"out",x);const S=h(b);n.set(u,{uid:u,inPower:g,outPower:x,operandValue:y,operandSymbol:S.symbol,operandAddress:S.address,operandComment:S.comment,operandForced:S.forced,pinValues:v});continue}if(p==="not"){const g=l(d,"in",!1),b=!g;c(u,"out",b),n.set(u,{uid:u,inPower:g,outPower:b,pinValues:v});continue}if(p==="o"){const g=parseInt(d.templateValues.Card??"2",10)||2;let b=!1;for(let _=1;_<=Math.max(g,8);_++){if(!o(u,`in${_}`)){if(_>g)break;continue}l(d,`in${_}`,!1)&&(b=!0)}c(u,"out",b),n.set(u,{uid:u,inPower:b,outPower:b,pinValues:v});continue}if(p==="coil"||p==="scoil"||p==="rcoil"){const g=l(d,"in",!1),b=r(u,"operand"),_=a(d,"operand")||a(d,"out");p==="coil"?rn(b,_?!g:g,e):p==="scoil"?g&&rn(b,!0,e):p==="rcoil"&&g&&rn(b,!1,e),c(u,"out",g);const y=!!Ft(b,e),A=h(b);n.set(u,{uid:u,inPower:g,outPower:y,operandValue:y,operandSymbol:A.symbol,operandAddress:A.address,operandComment:A.comment,operandForced:A.forced,negated:_,pinValues:v});continue}if(p==="pbox"||p==="nbox"){const g=l(d,"in",!1),b=r(u,"bit");let _;if(b){const y=!!Ft(b,e);rn(b,g,e),_=p==="pbox"?g&&!y:!g&&y}else _=e.memory.updateEdge(`__lad_box_n${i.index}_p${u}`,p==="pbox"?"R_TRIG":"F_TRIG",g);c(u,"out",_),n.set(u,{uid:u,inPower:g,outPower:_,pinValues:v});continue}if(p==="r_trig"||p==="f_trig"){const g=l(d,"clk",l(d,"in",!1)),b=d.instanceComponents?.join(".")??`__lad_trig_n${i.index}_p${u}`,_=e.memory.updateEdge(b,p==="r_trig"?"R_TRIG":"F_TRIG",g);c(u,"q",_),c(u,"out",_),c(u,"eno",!0),v.CLK=Tt(g),v.Q=Tt(_),n.set(u,{uid:u,inPower:g,outPower:_,operandSymbol:b,pinValues:v});continue}if(p==="sr"||p==="rs"){const g=l(d,"s",l(d,"s1",!1)),b=l(d,"r1",l(d,"r",!1)),_=r(u,"operand"),y=(_?So(_,e):void 0)??d.instanceComponents?.join(".")??`__lad_ff_n${i.index}_p${u}`,A=e.memory.updateFlipFlop(y,p==="sr"?"SR":"RS",g,b);_&&rn(_,A,e),c(u,"q",A),c(u,"out",A);const x=h(_);v.S=Tt(g),v.R=Tt(b),v.Q=Tt(A),n.set(u,{uid:u,inPower:g||b,outPower:A,operandValue:A,operandSymbol:x.symbol??y,operandAddress:x.address,operandComment:x.comment,pinValues:v});continue}if(p==="ton"||p==="tof"||p==="tp"){const g=p.toUpperCase(),b=l(d,"in",!1),_=r(u,"pt"),y=Number(Ft(_,e))||0,A=d.instanceComponents?.join(".")??`__lad_tmr_n${i.index}_p${u}`,x=e.memory.updateTimer(A,g,b,y,e.dtMs),S=r(u,"et");S&&rn(S,x.ET,e),c(u,"q",x.Q),c(u,"eno",!0),v.IN=Tt(b),v.PT=Tt(x.PT,!0),v.Q=Tt(x.Q),v.ET=Tt(x.ET,!0),n.set(u,{uid:u,inPower:b,outPower:x.Q,operandSymbol:A,timerType:g,timerIn:b,timerQ:x.Q,timerEtMs:x.ET,timerPtMs:x.PT,timerRunning:x.running,pinValues:v});continue}if(p==="ctu"||p==="ctd"||p==="ctud"){const g=p.toUpperCase(),b=l(d,"cu",!1),_=l(d,"cd",!1),y=l(d,"r",!1),A=l(d,"ld",!1),x=r(u,"pv"),S=Number(Ft(x,e))||0,C=d.instanceComponents?.join(".")??`__lad_cnt_n${i.index}_p${u}`,M=e.memory.updateCounter(C,g,{CU:b,CD:_,R:y,LD:A,PV:S}),T=r(u,"cv");T&&rn(T,M.CV,e),c(u,"q",M.Q),c(u,"qu",M.QU),c(u,"qd",M.QD),c(u,"eno",!0),v.PV=String(M.PV),v.CV=String(M.CV),v.Q=Tt(M.Q),n.set(u,{uid:u,inPower:b||_,outPower:M.Q,operandSymbol:C,counterCv:M.CV,counterPv:M.PV,counterQ:M.Q,pinValues:v});continue}if(p==="move"){const g=l(d,"en",!0),b=r(u,"in"),_=Ft(b,e);if(g)for(const y of["out1","out2","out3","out4","out"]){const A=r(u,y);A&&rn(A,_,e)}c(u,"eno",g),v.IN=Tt(_),n.set(u,{uid:u,inPower:g,outPower:g,pinValues:v});continue}if(p==="eq"||p==="ne"||p==="gt"||p==="lt"||p==="ge"||p==="le"||p==="cmp"){const g=l(d,"pre",l(d,"en",!0)),b=Number(Ft(r(u,"in1"),e)),_=Number(Ft(r(u,"in2"),e)),y=(d.templateValues.Comparison??p).toLowerCase();let A=!1;y==="eq"||y==="=="?A=b===_:y==="ne"||y==="<>"?A=b!==_:y==="gt"||y===">"?A=b>_:y==="lt"||y==="<"?A=b<_:y==="ge"||y===">="?A=b>=_:(y==="le"||y==="<=")&&(A=b<=_);const x=g&&A;c(u,"out",x),v.IN1=Tt(b),v.IN2=Tt(_),n.set(u,{uid:u,inPower:g,outPower:x,pinValues:v});continue}if(p==="add"||p==="sub"||p==="mul"||p==="div"){const g=l(d,"en",!0),b=Number(Ft(r(u,"in1"),e)),_=Number(Ft(r(u,"in2"),e));let y=0,A=g;if(g&&(p==="add"?y=b+_:p==="sub"?y=b-_:p==="mul"?y=b*_:p==="div"&&(_===0?A=!1:y=b/_),A)){const x=r(u,"out");x&&rn(x,y,e)}c(u,"eno",A),v.IN1=Tt(b),v.IN2=Tt(_),v.OUT=Tt(y),n.set(u,{uid:u,inPower:g,outPower:A,pinValues:v});continue}if(p==="call"&&d.callInfo){const g=l(d,"en",!0);let b=g;if(g&&e.callBlock){const _=e.blocks.get(d.callInfo.name.toLowerCase());if(_){const y=new Map;for(const S of d.callInfo.parameters)if(S.section==="Input"||S.section==="InOut"){const C=r(u,S.name),M=C?Ft(C,e):l(d,S.name,!1);y.set(S.name,M),v[S.name]=Tt(M)}const A=d.callInfo.instanceComponents?.join("."),x=e.callBlock(_,A,y);for(const S of d.callInfo.parameters)if(S.section==="Output"||S.section==="InOut"||S.section==="Return"){const C=x.get(S.name);if(C!==void 0){const M=r(u,S.name);M?rn(M,C,e):c(u,S.name,!!C),v[S.name]=Tt(C)}}}}c(u,"eno",b),n.set(u,{uid:u,inPower:g,outPower:b,operandSymbol:d.callInfo.name,pinValues:v});continue}const m=l(d,"in",l(d,"en",!1));c(u,"out",m),c(u,"eno",m),n.set(u,{uid:u,inPower:m,outPower:m,pinValues:v})}return{networkIndex:i.index,wireEnergized:t,partStates:n}}class Z0{memory=new D0;blocks=new Map;blockOrder=[];ladSnapshots=new Map;listeners=new Set;running=!1;scanCount=0;lastScanTimeMs=0;loadFiles(e){const t=[],n=[],s=[];for(const o of e){const r=j0(o.name,o.text);t.push(...r.diagnostics),n.push(...r.tags),s.push(...r.blocks)}if(n.length>0){this.memory.clearTags();for(const o of n)this.memory.registerTag(o.name,o.address,o.dataType,o.comment)}if(s.length>0){this.blocks.clear(),this.blockOrder.length=0,this.ladSnapshots.clear();for(const o of s)this.registerBlock(o);this.memory.resetRuntimeState(!1)}return this.notify(),t}loadSclSource(e,t="Main.scl"){const n=_a(e,t);if(!n.diagnostics.some(o=>o.severity==="error")&&n.blocks.length>0){for(const o of n.blocks){if(o.type==="OB")for(const[r,a]of this.blocks.entries()){const l=o.number!==void 0&&a.number===o.number,c=r===o.name.toLowerCase();if(a.type==="OB"&&(l||c)){this.blocks.delete(r);const h=this.blockOrder.indexOf(r);h>=0&&this.blockOrder.splice(h,1),this.ladSnapshots.delete(r)}}this.registerBlock(o)}this.memory.resetRuntimeState(!1),this.notify()}return n.diagnostics}registerBlock(e){const t=e.name.toLowerCase();if(this.blocks.has(t)||this.blockOrder.push(t),this.blocks.set(t,e),this.ladSnapshots.delete(t),e.type==="DB")if(e.instanceOf){const n=e.instanceOf.toUpperCase();n==="TON"||n==="TON_TIME"||n==="IEC_TIMER"?this.memory.getOrCreateTimer(e.name,"TON"):n==="TOF"||n==="TOF_TIME"?this.memory.getOrCreateTimer(e.name,"TOF"):n==="TP"||n==="TP_TIME"?this.memory.getOrCreateTimer(e.name,"TP"):n==="CTU"||n==="CTU_INT"?this.memory.getOrCreateCounter(e.name,"CTU"):n==="CTD"||n==="CTD_INT"?this.memory.getOrCreateCounter(e.name,"CTD"):n==="CTUD"||n==="CTUD_INT"?this.memory.getOrCreateCounter(e.name,"CTUD"):this.memory.registerDb(e.name,e.number,e.interface.Static)}else this.memory.registerDb(e.name,e.number,e.interface.Static)}getBlocks(){const e=[];for(const t of this.blockOrder){const n=this.blocks.get(t);n&&e.push({name:n.name,type:n.type,language:n.language,number:n.number})}return e}getBlock(e){return this.blocks.get(e.toLowerCase())}getBlockSource(e){return this.blocks.get(e.toLowerCase())?.source}getTags(){return this.memory.getTagInfos()}getMemory(){return this.memory}getNetworkSnapshot(e,t){return this.ladSnapshots.get(e.toLowerCase())?.get(t)}start(){this.running||(this.running=!0,this.notify())}stop(){this.running&&(this.running=!1,this.memory.clearOutputs(),this.ladSnapshots.clear(),this.notify())}reset(){this.scanCount=0,this.lastScanTimeMs=0,this.ladSnapshots.clear(),this.memory.resetRuntimeState(!0),this.notify()}clearProgram(e="siemens"){this.blocks.clear(),this.blockOrder.length=0,this.ladSnapshots.clear(),this.scanCount=0,this.lastScanTimeMs=0,this.memory.clearForces(),this.memory.resetRuntimeState(!1),this.memory.clearTags();for(let t=0;t<8;t++){const n=e==="siemens"?`%I0.${t}`:`X${t}`;this.memory.registerTag(`DI_${t}`,n,"Bool",`硬件输入点 ${n}`)}for(let t=0;t<8;t++){const n=e==="siemens"?`%Q0.${t}`:`Y${t}`;this.memory.registerTag(`DO_${t}`,n,"Bool",`硬件输出点 ${n}（可点击直接测试接线）`)}this.notify()}hasProgram(){return this.blockOrder.length>0}isRunning(){return this.running}getScanCount(){return this.scanCount}getScanTimeMs(){return this.lastScanTimeMs}scan(e){if(!this.running)return;const t=typeof performance<"u"&&typeof performance.now=="function"?()=>performance.now():()=>Date.now(),n=t();this.scanCount+=1;const s=[];for(const a of this.blockOrder){const l=this.blocks.get(a);l&&l.type==="OB"&&s.push(l)}s.sort((a,l)=>(a.number??999)-(l.number??999));const o=Number.isFinite(e)&&e>=0?e:0;for(const a of s)this.executeBlock(a,o,void 0,void 0);const r=t();this.lastScanTimeMs=Math.max(.01,r-n),this.notify()}executeBlock(e,t,n,s){const o=(r,a,l)=>this.executeBlock(r,t,a,l);if(e.language==="SCL"&&e.sclAst){const r=ad(e.sclAst,this.memory,t,this.blocks,{instanceName:n,inputs:s,callBlock:o});return r.returnValue!==void 0&&r.outputs.set(e.name,r.returnValue),r.outputs}if(e.language==="LAD"&&e.networks){const r=new Map;for(const h of[...e.interface.Constant,...e.interface.Input,...e.interface.InOut,...e.interface.Output,...e.interface.Temp,...e.interface.Static]){const f=h.defaultValue!==void 0&&typeof h.defaultValue!="string"?h.defaultValue:h.dataType.toLowerCase()==="bool"?!1:0;r.set(h.name.toLowerCase(),f)}if(n)for(const h of e.interface.Static)r.set(h.name.toLowerCase(),this.memory.readValue(`${n}.${h.name}`));if(s)for(const[h,f]of s.entries())r.set(h.toLowerCase(),f);const a=e.name.toLowerCase();let l=this.ladSnapshots.get(a);l||(l=new Map,this.ladSnapshots.set(a,l));for(const h of e.networks){const f=Q0(h,{memory:this.memory,dtMs:t,blocks:this.blocks,locals:r,instancePrefix:n,callBlock:o});l.set(h.index,f)}if(n)for(const h of e.interface.Static){const f=r.get(h.name.toLowerCase());f!==void 0&&this.memory.writeValue(`${n}.${h.name}`,f)}const c=new Map;for(const h of[...e.interface.Output,...e.interface.InOut]){const f=r.get(h.name.toLowerCase());f!==void 0&&c.set(h.name,f)}return c}return new Map}readBit(e){return this.memory.readBit(e)}writeBit(e,t){this.memory.writeBit(e,t)}readValue(e){return this.memory.readValue(e)}writeValue(e,t){this.memory.writeValue(e,t)}forceBit(e,t){this.memory.forceBit(e,t),this.notify()}unforceBit(e){this.memory.unforceBit(e),this.notify()}isForced(e){return this.memory.isForced(e)}clearForces(){this.memory.clearForces(),this.notify()}onChange(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}notify(){for(const e of this.listeners)try{e()}catch{}}}const ac="plc-lad-monitor-styles",J0="http://www.w3.org/2000/svg";function ev(){if(typeof document>"u"||document.getElementById(ac))return;const i=document.createElement("style");i.id=ac,i.textContent=`
    .plc-mon-root {
      position: relative;
      background: #0d1520;
      color: #cbd5e1;
      font-family: ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace;
      font-size: 12px;
      height: 100%;
      overflow-y: auto;
      overflow-x: auto;
      padding: 10px;
      box-sizing: border-box;
      user-select: text;
    }
    .plc-mon-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 6px 10px;
      margin-bottom: 10px;
      background: #111c2c;
      border: 1px solid #1e293b;
      border-radius: 6px;
    }
    .plc-mon-title {
      font-weight: 600;
      color: #f1f5f9;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .plc-mon-badge {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      background: #1e293b;
      color: #38bdf8;
      letter-spacing: 0.04em;
    }
    .plc-mon-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #94a3b8;
    }
    .plc-mon-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #475569;
      transition: background 0.15s ease, box-shadow 0.15s ease;
    }
    .plc-mon-dot.run {
      background: #10d9a0;
      box-shadow: 0 0 8px rgba(16, 217, 160, 0.85);
    }
    .plc-net-card {
      background: #101a28;
      border: 1px solid #1e293b;
      border-radius: 6px;
      margin-bottom: 10px;
      overflow: hidden;
    }
    .plc-net-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      background: #142234;
      border-bottom: 1px solid #1e293b;
      font-size: 12px;
    }
    .plc-net-num {
      color: #38bdf8;
      font-weight: 700;
      white-space: nowrap;
    }
    .plc-net-title {
      color: #e2e8f0;
      font-weight: 500;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .plc-net-body {
      padding: 6px 8px;
      overflow-x: auto;
    }
    .plc-lad-svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .plc-rail {
      stroke: #475569;
      stroke-width: 3.5;
      stroke-linecap: round;
      transition: stroke 0.1s ease;
    }
    .plc-rail.energized {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.7));
    }
    .plc-wire {
      fill: none;
      stroke: #475569;
      stroke-width: 2.2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: stroke 0.1s ease;
    }
    .plc-wire.energized {
      stroke: #10d9a0;
      stroke-width: 2.6;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.65));
    }
    .plc-part {
      cursor: pointer;
    }
    .plc-part-glyph {
      fill: none;
      stroke: #64748b;
      stroke-width: 2.3;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: stroke 0.1s ease;
    }
    .plc-part.energized .plc-part-glyph {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.7));
    }
    .plc-part-lead-in, .plc-part-lead-out {
      fill: none;
      stroke: #475569;
      stroke-width: 2.2;
    }
    .plc-part.in-on .plc-part-lead-in {
      stroke: #10d9a0;
      stroke-width: 2.6;
    }
    .plc-part.out-on .plc-part-lead-out {
      stroke: #10d9a0;
      stroke-width: 2.6;
    }
    .plc-part-sym {
      fill: #cbd5e1;
      font-size: 11px;
      font-weight: 600;
      text-anchor: middle;
    }
    .plc-part.energized .plc-part-sym {
      fill: #10d9a0;
    }
    .plc-part-addr {
      fill: #64748b;
      font-size: 9.5px;
      text-anchor: middle;
    }
    .plc-part-cmt {
      fill: #94a3b8;
      font-size: 9.5px;
      text-anchor: middle;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .plc-part-char {
      fill: #cbd5e1;
      font-size: 11px;
      font-weight: 700;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .plc-part.energized .plc-part-char {
      fill: #10d9a0;
    }
    .plc-force-badge {
      fill: #f59e0b;
      font-size: 9px;
      font-weight: 700;
      text-anchor: middle;
    }
    .plc-box-rect {
      fill: #0f1d2e;
      stroke: #334155;
      stroke-width: 1.8;
      transition: stroke 0.12s ease;
    }
    .plc-part.timing .plc-box-rect {
      stroke: #f59e0b;
      filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.45));
    }
    .plc-part.energized .plc-box-rect {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 5px rgba(16, 217, 160, 0.55));
    }
    .plc-box-hdr {
      fill: #16283f;
    }
    .plc-part.timing .plc-box-hdr {
      fill: #2d2110;
    }
    .plc-part.energized .plc-box-hdr {
      fill: #0d2c28;
    }
    .plc-box-title {
      fill: #e2e8f0;
      font-size: 11px;
      font-weight: 700;
      text-anchor: middle;
    }
    .plc-pin-lbl {
      fill: #94a3b8;
      font-size: 9.5px;
    }
    .plc-pin-val {
      fill: #cbd5e1;
      font-size: 9.5px;
      font-weight: 600;
    }
    .plc-timer-bg {
      fill: #1e293b;
    }
    .plc-timer-fill {
      fill: #f59e0b;
      transition: width 0.06s linear;
    }
    .plc-part.energized .plc-timer-fill {
      fill: #10d9a0;
    }
    .plc-timer-txt {
      fill: #f8fafc;
      font-size: 9.5px;
      font-weight: 600;
      text-anchor: middle;
    }
    .plc-tooltip {
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      background: rgba(11, 18, 30, 0.96);
      border: 1px solid #334155;
      border-radius: 6px;
      padding: 6px 9px;
      color: #e2e8f0;
      font-size: 11px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
      max-width: 260px;
      display: none;
    }
    /* SCL Monitor */
    .plc-scl-wrap {
      background: #0b1320;
      border: 1px solid #1e293b;
      border-radius: 6px;
      overflow: hidden;
    }
    .plc-scl-row {
      display: grid;
      grid-template-columns: 38px minmax(260px, 1fr) auto;
      align-items: baseline;
      border-bottom: 1px solid rgba(30, 41, 59, 0.45);
      line-height: 1.65;
      padding: 1px 8px 1px 0;
    }
    .plc-scl-row:hover {
      background: rgba(30, 41, 59, 0.45);
    }
    .plc-scl-ln {
      color: #475569;
      text-align: right;
      padding-right: 10px;
      user-select: none;
      font-size: 11px;
    }
    .plc-scl-code {
      white-space: pre;
      font-size: 12px;
      color: #e2e8f0;
    }
    .plc-scl-watch {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 4px;
      padding-left: 12px;
    }
    .plc-watch-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 0 6px;
      border-radius: 4px;
      font-size: 10.5px;
      background: #172234;
      border: 1px solid #263449;
      color: #94a3b8;
      white-space: nowrap;
    }
    .plc-watch-pill.val-true {
      background: rgba(16, 217, 160, 0.14);
      border-color: rgba(16, 217, 160, 0.55);
      color: #10d9a0;
    }
    .plc-watch-pill.val-timing {
      background: rgba(245, 158, 11, 0.15);
      border-color: rgba(245, 158, 11, 0.6);
      color: #fbbf24;
    }
    .plc-watch-pill.val-num {
      background: rgba(56, 189, 248, 0.12);
      border-color: rgba(56, 189, 248, 0.45);
      color: #38bdf8;
    }
    .scl-kw { color: #38bdf8; font-weight: 600; }
    .scl-type { color: #c084fc; }
    .scl-cmt { color: #64748b; font-style: italic; }
    .scl-tag { color: #e2e8f0; }
    .scl-time { color: #fbbf24; }
    .scl-num { color: #fb923c; }
    .scl-bool { color: #10d9a0; font-weight: 600; }
    .plc-empty {
      padding: 24px;
      text-align: center;
      color: #64748b;
    }
  `,document.head.appendChild(i)}function Ne(i,e){const t=document.createElementNS(J0,i);if(e)for(const[n,s]of Object.entries(e))t.setAttribute(n,String(s));return t}function Hi(i){const e=i.name.toLowerCase();return e==="ton"||e==="tof"||e==="tp"||e==="ctu"||e==="ctd"||e==="ctud"||e==="move"||e==="add"||e==="sub"||e==="mul"||e==="div"||e==="eq"||e==="ne"||e==="gt"||e==="lt"||e==="ge"||e==="le"||e==="cmp"||e==="sr"||e==="rs"||e==="r_trig"||e==="f_trig"||e==="call"}function tv(i){const e=i.name.toLowerCase();return e==="coil"||e==="scoil"||e==="rcoil"}function Mo(i){return i.name.toLowerCase()==="o"}function nv(i){const e=new Map,t=new Map,n=new Map,s=new Set;for(const y of i.partOrder)e.set(y,new Set),t.set(y,new Set),n.set(y,new Set);for(const y of i.wires){const A=y.endpoints.some(C=>C.kind==="Powerrail"),x=[],S=[];for(const C of y.endpoints){if(C.kind!=="NameCon")continue;const M=i.parts.get(C.uid);M&&(Ua(M,C.name)?x.push(C.uid):S.push(C.uid))}if(A)for(const C of S)s.add(C);for(const C of x)for(const M of S)C!==M&&(t.get(M)?.add(C),n.get(C)?.add(M),e.get(C)?.add(M),e.get(M)?.add(C))}const o=new Set,r=[];for(const y of i.partOrder){if(o.has(y))continue;const A=[],x=[y];for(o.add(y);x.length>0;){const S=x.shift();A.push(S);for(const C of e.get(S)??[])o.has(C)||(o.add(C),x.push(C))}A.sort((S,C)=>i.partOrder.indexOf(S)-i.partOrder.indexOf(C)),r.push(A)}const a=new Map,l=44;let c=0;const h=[];for(const y of r){const A=new Map,x=new Map;let S=!0;for(const U of y)A.set(U,0);let C=0;for(;S&&C++<64;){S=!1;for(const U of y){let R=0;for(const V of t.get(U)??[])R=Math.max(R,(A.get(V)??0)+1);R>(A.get(U)??0)&&(A.set(U,R),S=!0)}}const M=new Map;let T=0;for(const U of y){const R=A.get(U)??0;T=Math.max(T,R);const V=M.get(R)??[];V.push(U),M.set(R,V)}let E=0;for(let U=0;U<=T;U++){const R=M.get(U)??[],V=new Set;for(const B of R){const G=Array.from(t.get(B)??[]);let H=0;for(G.length>0&&(H=Math.min(...G.map(te=>x.get(te)??0)));V.has(H);)H++;V.add(H),x.set(B,H),E=Math.max(E,H)}}const N=[];for(let U=0;U<=E;U++){let R=86;for(const V of y)if(x.get(V)===U){const B=i.parts.get(V);B&&Hi(B)&&(R=Math.max(R,118))}N.push(R)}c=Math.max(c,T),h.push({comp:y,cols:A,rows:x,maxCol:T,maxRow:E,rowHeights:N})}for(const y of h)for(const A of y.comp){const x=i.parts.get(A);x&&tv(x)&&(n.get(A)?.size??0)===0&&y.cols.set(A,c)}const f=[];for(let y=0;y<=c;y++){let A=132,x=!0,S=!1;for(const C of h)for(const M of C.comp)if(C.cols.get(M)===y){S=!0;const T=i.parts.get(M);Mo(T)||(x=!1),Hi(T)&&(A=Math.max(A,174))}f.push(S&&x?24:A)}const u=[];let d=l;for(let y=0;y<=c;y++)u.push(d),d+=f[y];const p=Math.max(520,d+20);let v=16;const m=[];let g=44,b=44,_=!1;return h.forEach((y,A)=>{m.push(v);const x=[];let S=v;for(let C=0;C<=y.maxRow;C++)x.push(S+y.rowHeights[C]*.46),S+=y.rowHeights[C];for(const C of y.comp){const M=i.parts.get(C),T=y.cols.get(C)??0,E=y.rows.get(C)??0,N=f[T],U=u[T]+N/2,R=x[E],V=Hi(M),G=Mo(M)?0:V?70:48,H=V?86:44;_||(g=R,_=!0),b=Math.max(b,R),a.set(C,{uid:C,part:M,rungIdx:A,col:T,row:E,cx:U,cy:R,leftX:U-G,rightX:U+G,width:G*2,height:H})}v=S+10}),_?(g=Math.max(12,g-16),b=b+16):(g=24,b=64),{width:p,height:Math.max(88,v+4),railTop:g,railBottom:b,parts:a,rungYOffsets:m}}function lc(i,e,t="operand"){for(const n of i.wires){if(!n.endpoints.some(r=>r.kind==="NameCon"&&r.uid===e&&r.name.toLowerCase()===t.toLowerCase()))continue;const o=n.endpoints.find(r=>r.kind==="IdentCon");if(o)return i.accesses.get(o.uid)}}function Oi(i,e){return i.length>e?`${i.slice(0,e-1)}…`:i}function iv(i,e,t,n){const s=document.createElement("div");s.className="plc-net-card";const o=document.createElement("div");o.className="plc-net-head";const r=document.createElement("span");r.className="plc-net-num",r.textContent=`NW ${i.index}`;const a=document.createElement("span");a.className="plc-net-title",a.textContent=i.title||`Network ${i.index}`,o.appendChild(r),o.appendChild(a),s.appendChild(o);const l=document.createElement("div");l.className="plc-net-body";const c=nv(i),h=Ne("svg",{class:"plc-lad-svg",width:c.width,height:c.height,viewBox:`0 0 ${c.width} ${c.height}`}),f=18,u=Ne("line",{class:"plc-rail",x1:f,y1:c.railTop,x2:f,y2:c.railBottom});h.appendChild(u);const d=Ne("g"),p=Ne("g");h.appendChild(d),h.appendChild(p);const v=new Map,m=(_,y)=>{const A=Ne("path",{class:"plc-wire",d:y,"data-wire-uid":_});d.appendChild(A);const x=v.get(_)??[];x.push(A),v.set(_,x)};for(const _ of i.wires){const y=_.endpoints.some(M=>M.kind==="IdentCon"),A=_.endpoints.some(M=>M.kind==="Powerrail"),x=_.endpoints.filter(M=>M.kind==="NameCon");if(y&&!A&&x.length<=1)continue;const S=[],C=[];for(const M of x){const T=c.parts.get(M.uid);if(!T)continue;if(Ua(T.part,M.name))S.push({uid:M.uid,x:T.rightX,y:T.cy});else{let N=T.cy;if(Hi(T.part)){const U=M.name.toLowerCase();U==="in"||U==="en"||U==="pre"||U==="cu"||U==="s"||U==="clk"?N=T.cy-14:(U==="r"||U==="r1"||U==="cd"||U==="s1")&&(N=T.cy+10)}C.push({uid:M.uid,x:T.leftX,y:N,pin:M.name})}}if(A){for(const M of C)m(_.uid,`M ${f} ${M.y} L ${M.x} ${M.y}`);continue}if(!(S.length===0||C.length===0))for(const M of S){const T=c.parts.get(M.uid),E=T&&Hi(T.part)?T.cy-14:M.y;if(C.length===1){const N=C[0],U=c.parts.get(N.uid);if(U&&Mo(U.part))m(_.uid,`M ${M.x} ${E} L ${U.cx} ${E} L ${U.cx} ${U.cy}`);else if(Math.abs(E-N.y)<1)m(_.uid,`M ${M.x} ${E} L ${N.x} ${N.y}`);else{const R=M.x+Math.min(20,(N.x-M.x)/2);m(_.uid,`M ${M.x} ${E} L ${R} ${E} L ${R} ${N.y} L ${N.x} ${N.y}`)}}else{const N=Math.min(...C.map(H=>H.x)),U=M.x+Math.max(14,(N-M.x)*.45),R=[E,...C.map(H=>H.y)],V=Math.min(...R),B=Math.max(...R);let G=`M ${M.x} ${E} L ${U} ${E} M ${U} ${V} L ${U} ${B}`;for(const H of C)G+=` M ${U} ${H.y} L ${H.x} ${H.y}`;m(_.uid,G)}}}const g=new Map,b=t.getMemory();for(const _ of c.parts.values()){const y=_.part;if(Mo(y))continue;const A=y.name.toLowerCase(),x=Ne("g",{class:"plc-part","data-part-uid":y.uid}),S=new Map;let C,M,T;const N=lc(i,y.uid,"operand")?.components.join(".")??y.instanceComponents?.join(".")??y.callInfo?.name??"",U=N?b.getTagDefinition(N):void 0,R=U?.name??N,V=U?.address??"",B=U?.comment??"";if(A==="contact"||A==="pcontact"||A==="ncontact"){const te=y.negatedPins.some(O=>O.toLowerCase()==="operand"),re=8;if(x.appendChild(Ne("line",{class:"plc-part-lead-in",x1:_.leftX,y1:_.cy,x2:_.cx-re,y2:_.cy})),x.appendChild(Ne("line",{class:"plc-part-lead-out",x1:_.cx+re,y1:_.cy,x2:_.rightX,y2:_.cy})),x.appendChild(Ne("path",{class:"plc-part-glyph",d:`M ${_.cx-re} ${_.cy-11} L ${_.cx-re} ${_.cy+11} M ${_.cx+re} ${_.cy-11} L ${_.cx+re} ${_.cy+11}`})),te)x.appendChild(Ne("line",{class:"plc-part-glyph",x1:_.cx-re+1,y1:_.cy+9,x2:_.cx+re-1,y2:_.cy-9}));else if(A==="pcontact"||A==="ncontact"){const O=Ne("text",{class:"plc-part-char",x:_.cx,y:_.cy});O.textContent=A==="pcontact"?"P":"N",x.appendChild(O)}const D=Ne("text",{class:"plc-part-sym",x:_.cx,y:_.cy-18});if(D.textContent=Oi(R,16),x.appendChild(D),V){const O=Ne("text",{class:"plc-part-addr",x:_.cx,y:_.cy+23});O.textContent=V,x.appendChild(O)}if(B){const O=Ne("text",{class:"plc-part-cmt",x:_.cx,y:_.cy+35});O.textContent=Oi(B,14),x.appendChild(O)}T=Ne("text",{class:"plc-force-badge",x:_.cx+28,y:_.cy-18}),x.appendChild(T)}else if(A==="coil"||A==="scoil"||A==="rcoil"){const te=y.negatedPins.some(O=>O.toLowerCase()==="operand"||O.toLowerCase()==="out"),re=12;if(x.appendChild(Ne("line",{class:"plc-part-lead-in",x1:_.leftX,y1:_.cy,x2:_.cx-re,y2:_.cy})),x.appendChild(Ne("line",{class:"plc-part-lead-out",x1:_.cx+re,y1:_.cy,x2:_.rightX,y2:_.cy})),x.appendChild(Ne("path",{class:"plc-part-glyph",d:`M ${_.cx-re+3} ${_.cy-11} A 13 13 0 0 0 ${_.cx-re+3} ${_.cy+11} M ${_.cx+re-3} ${_.cy-11} A 13 13 0 0 1 ${_.cx+re-3} ${_.cy+11}`})),A==="scoil"||A==="rcoil"||te){const O=Ne("text",{class:"plc-part-char",x:_.cx,y:_.cy});O.textContent=A==="scoil"?"S":A==="rcoil"?"R":"/",x.appendChild(O)}const D=Ne("text",{class:"plc-part-sym",x:_.cx,y:_.cy-18});if(D.textContent=Oi(R,16),x.appendChild(D),V){const O=Ne("text",{class:"plc-part-addr",x:_.cx,y:_.cy+23});O.textContent=V,x.appendChild(O)}if(B){const O=Ne("text",{class:"plc-part-cmt",x:_.cx,y:_.cy+35});O.textContent=Oi(B,14),x.appendChild(O)}T=Ne("text",{class:"plc-force-badge",x:_.cx+28,y:_.cy-18}),x.appendChild(T)}else if(A==="ton"||A==="tof"||A==="tp"){const D=_.cx-70,O=_.cy-36,ee=Ne("text",{class:"plc-part-sym",x:_.cx,y:O-6});ee.textContent=`"${Oi(R||A.toUpperCase(),18)}"`,x.appendChild(ee),x.appendChild(Ne("rect",{class:"plc-box-rect",x:D,y:O,width:140,height:82,rx:5})),x.appendChild(Ne("rect",{class:"plc-box-hdr",x:D+1,y:O+1,width:138,height:19,rx:4}));const q=Ne("text",{class:"plc-box-title",x:_.cx,y:O+14});q.textContent=`${A.toUpperCase()} (IEC)`,x.appendChild(q);const Z=(Re,Qe,F,pt)=>{const Ie=Ne("text",{class:"plc-pin-lbl",x:Qe,y:F,"text-anchor":pt});Ie.textContent=Re,x.appendChild(Ie)};Z("IN",D+7,_.cy-11,"start"),Z("PT",D+7,_.cy+8,"start"),Z("Q",D+140-7,_.cy-11,"end"),Z("ET",D+140-7,_.cy+8,"end");const ae=Ne("text",{class:"plc-pin-val",x:D+26,y:_.cy+8,"text-anchor":"start"}),k=lc(i,y.uid,"pt");ae.textContent=k?.constantValue??"0 ms",x.appendChild(ae),S.set("PT",ae);const K=Ne("text",{class:"plc-pin-val",x:D+140-26,y:_.cy+8,"text-anchor":"end"});K.textContent="0.0 s",x.appendChild(K),S.set("ET",K);const se=D+8,le=O+82-20;x.appendChild(Ne("rect",{class:"plc-timer-bg",x:se,y:le,width:124,height:13,rx:3})),C=Ne("rect",{class:"plc-timer-fill",x:se,y:le,width:0,height:13,rx:3}),x.appendChild(C),M=Ne("text",{class:"plc-timer-txt",x:_.cx,y:le+10}),M.textContent="0.0 s / 5.0 s",x.appendChild(M)}else if(Hi(y)){const D=_.cx-68,O=_.cy-32;if(R){const Z=Ne("text",{class:"plc-part-sym",x:_.cx,y:O-6});Z.textContent=Oi(R,18),x.appendChild(Z)}x.appendChild(Ne("rect",{class:"plc-box-rect",x:D,y:O,width:136,height:74,rx:5})),x.appendChild(Ne("rect",{class:"plc-box-hdr",x:D+1,y:O+1,width:134,height:19,rx:4}));const ee=Ne("text",{class:"plc-box-title",x:_.cx,y:O+14});ee.textContent=y.callInfo?y.callInfo.name:y.name.toUpperCase(),x.appendChild(ee);const q=Ne("text",{class:"plc-pin-val",x:_.cx,y:O+44,"text-anchor":"middle"});q.textContent="—",x.appendChild(q),S.set("SUMMARY",q)}else{x.appendChild(Ne("line",{class:"plc-part-lead-in",x1:_.leftX,y1:_.cy,x2:_.cx-42/2,y2:_.cy})),x.appendChild(Ne("line",{class:"plc-part-lead-out",x1:_.cx+42/2,y1:_.cy,x2:_.rightX,y2:_.cy})),x.appendChild(Ne("rect",{class:"plc-box-rect",x:_.cx-42/2,y:_.cy-24/2,width:42,height:24,rx:4}));const D=Ne("text",{class:"plc-part-char",x:_.cx,y:_.cy});D.textContent=y.name.toUpperCase(),x.appendChild(D)}const G=te=>{const D=t.getNetworkSnapshot(e,i.index)?.partStates.get(y.uid),O=[];O.push(`<strong>${y.name}${D?.negated?" (NC)":""}</strong>`),R&&O.push(`Symbol: <code>${R}</code>`),V&&O.push(`Address: <code>${V}</code>`),B&&O.push(`Comment: ${B}`),D?.operandValue!==void 0&&O.push(`Value: <strong>${String(D.operandValue).toUpperCase()}</strong>${D.operandForced?" [FORCED]":""}`),D?.timerPtMs!==void 0&&O.push(`Timer: ${qn(D.timerEtMs??0)} / ${qn(D.timerPtMs)} (Q=${D.timerQ?"TRUE":"FALSE"})`),n.innerHTML=O.join("<br/>"),n.style.display="block",n.style.left=`${Math.min(window.innerWidth-270,te.clientX+12)}px`,n.style.top=`${Math.min(window.innerHeight-110,te.clientY+12)}px`},H=()=>{n.style.display="none"};x.addEventListener("mouseenter",G),x.addEventListener("mousemove",G),x.addEventListener("mouseleave",H),x.addEventListener("click",G),p.appendChild(x),g.set(y.uid,{group:x,part:y,timerFill:C,timerText:M,pinValEls:S,forceEl:T})}return l.appendChild(h),s.appendChild(l),{card:s,handles:{networkIndex:i.index,railEl:u,wireEls:v,partEls:g}}}const sv=new Set(["ORGANIZATION_BLOCK","END_ORGANIZATION_BLOCK","FUNCTION_BLOCK","END_FUNCTION_BLOCK","FUNCTION","END_FUNCTION","DATA_BLOCK","END_DATA_BLOCK","VAR_INPUT","VAR_OUTPUT","VAR_IN_OUT","VAR_TEMP","VAR_CONSTANT","VAR","END_VAR","STRUCT","END_STRUCT","BEGIN","TITLE","VERSION","IF","THEN","ELSIF","ELSE","END_IF","CASE","OF","END_CASE","FOR","TO","BY","DO","END_FOR","WHILE","END_WHILE","REPEAT","UNTIL","END_REPEAT","EXIT","CONTINUE","RETURN","AND","OR","XOR","NOT","MOD","DIV"]),ov=new Set(["BOOL","BYTE","WORD","DWORD","INT","DINT","UINT","UDINT","REAL","LREAL","TIME","STRING","TON","TOF","TP","TON_TIME","IEC_TIMER","CTU","CTD","CTUD","R_TRIG","F_TRIG","SR","RS"]);function an(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function rv(i){let e=i,t="",n=!1,s=!1;for(let c=0;c<i.length-1;c++){const h=i[c];if(h==="'"&&!s)n=!n;else if(h==='"'&&!n)s=!s;else if(!n&&!s&&h==="/"&&i[c+1]==="/"){e=i.slice(0,c),t=i.slice(c);break}}const o=/"[^"]*"|'[^']*'|\(\*[\s\S]*?\*\)|\b(?:TIME|T)#[A-Za-z0-9_.]+\b|\b(?:TRUE|FALSE)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b/gi;let r="",a=0,l;for(;(l=o.exec(e))!==null;){r+=an(e.slice(a,l.index));const c=l[0],h=c.toUpperCase();c.startsWith('"')?r+=`<span class="scl-tag">${an(c)}</span>`:c.startsWith("(*")?r+=`<span class="scl-cmt">${an(c)}</span>`:h.startsWith("T#")||h.startsWith("TIME#")||c.startsWith("'")?r+=`<span class="scl-time">${an(c)}</span>`:h==="TRUE"||h==="FALSE"?r+=`<span class="scl-bool">${an(c)}</span>`:/^\d/.test(c)?r+=`<span class="scl-num">${an(c)}</span>`:sv.has(h)?r+=`<span class="scl-kw">${an(c)}</span>`:ov.has(h)?r+=`<span class="scl-type">${an(c)}</span>`:r+=an(c),a=o.lastIndex}return r+=an(e.slice(a)),t&&(r+=`<span class="scl-cmt">${an(t)}</span>`),r||"&nbsp;"}function av(i,e,t){ev();let n=t??"",s="";const o=document.createElement("div");o.className="plc-mon-root";const r=document.createElement("div");r.className="plc-mon-header";const a=document.createElement("div");a.className="plc-mon-title";const l=document.createElement("span");l.className="plc-mon-badge";const c=document.createElement("span");a.appendChild(l),a.appendChild(c);const h=document.createElement("div");h.className="plc-mon-status";const f=document.createElement("span");f.className="plc-mon-dot";const u=document.createElement("span");h.appendChild(f),h.appendChild(u),r.appendChild(a),r.appendChild(h);const d=document.createElement("div"),p=document.createElement("div");p.className="plc-tooltip",o.appendChild(r),o.appendChild(d),o.appendChild(p),i.innerHTML="",i.appendChild(o);let v=[],m=[];function g(){if(n){const M=e.getBlock(n);if(M)return M}const S=e.getBlocks(),C=S.find(M=>M.type==="OB")??S[0];if(C)return n=C.name,e.getBlock(C.name)}function b(){const S=g(),C=S?`${S.name}|${S.language}|${S.networks?.length??0}|${S.source.length}`:"EMPTY";if(C===s)return S;s=C;const M=o.scrollTop;if(d.innerHTML="",v=[],m=[],!S){l.textContent="NONE",c.textContent="No PLC Block Loaded";const T=document.createElement("div");T.className="plc-empty",T.textContent="Load a TIA Portal XML or SCL file to monitor live logic.",d.appendChild(T);return}if(l.textContent=`${S.type}${S.number??""} · ${S.language}`,c.textContent=S.name,S.language==="LAD"&&S.networks)for(const T of S.networks){const{card:E,handles:N}=iv(T,S.name,e,p);d.appendChild(E),v.push(N)}else{const T=document.createElement("div");T.className="plc-scl-wrap";const E=S.source.split(/\r?\n/),N=S.sclAst?.lineIdentifiers;E.forEach((U,R)=>{const V=R+1,B=document.createElement("div");B.className="plc-scl-row";const G=document.createElement("span");G.className="plc-scl-ln",G.textContent=String(V);const H=document.createElement("span");H.className="plc-scl-code",H.innerHTML=rv(U);const te=document.createElement("span");te.className="plc-scl-watch";const re=N?.get(V)??[];for(const D of re){if(D.startsWith("#"))continue;const O=document.createElement("span");O.className="plc-watch-pill",O.textContent=`${D}: —`,te.appendChild(O),m.push({ref:D,pill:O})}B.appendChild(G),B.appendChild(H),B.appendChild(te),T.appendChild(B)}),d.appendChild(T)}return o.scrollTop=M,S}function _(S,C,M){const T=S.group,E=M&&!!C?.outPower,N=M&&!!C?.inPower,U=M&&!!C?.timerRunning;if(T.classList.toggle("energized",E),T.classList.toggle("in-on",N),T.classList.toggle("out-on",E),T.classList.toggle("timing",U),S.forceEl&&(S.forceEl.textContent=C?.operandForced?"[F]":""),S.timerFill&&S.timerText){const V=C?.timerPtMs??5e3,B=M?C?.timerEtMs??0:0,G=V>0?Math.max(0,Math.min(1,B/V)):C?.timerQ?1:0;S.timerFill.setAttribute("width",String(Math.round(G*124))),S.timerText.textContent=`${qn(B)} / ${qn(V)}`;const H=S.pinValEls.get("PT");H&&C?.pinValues.PT&&(H.textContent=C.pinValues.PT);const te=S.pinValEls.get("ET");te&&(te.textContent=qn(B))}const R=S.pinValEls.get("SUMMARY");if(R&&C)if(C.counterCv!==void 0)R.textContent=`CV: ${C.counterCv} / PV: ${C.counterPv??0}`;else{const V=Object.entries(C.pinValues);R.textContent=V.length>0?V.map(([B,G])=>`${B}=${G}`).join(" "):"—"}}function y(){const S=b(),C=e.isRunning();if(f.classList.toggle("run",C),u.textContent=C?`RUN · Scan #${e.getScanCount()} (${e.getScanTimeMs().toFixed(2)} ms)`:"STOP",!!S)if(S.language==="LAD")for(const M of v){const T=e.getNetworkSnapshot(S.name,M.networkIndex);M.railEl.classList.toggle("energized",C);for(const[E,N]of M.wireEls.entries()){const U=C&&!!T?.wireEnergized.get(E);for(const R of N)R.classList.toggle("energized",U)}for(const[E,N]of M.partEls.entries())_(N,T?.partStates.get(E),C)}else{const M=e.getMemory();for(const T of m){const E=M.getTimer(T.ref);if(E){T.pill.textContent=`${T.ref}: ${qn(E.ET)} / ${qn(E.PT)}`,T.pill.classList.toggle("val-true",C&&E.Q),T.pill.classList.toggle("val-timing",C&&E.running),T.pill.classList.remove("val-num");continue}const N=e.readValue(T.ref),U=e.isForced(T.ref)?" [F]":"";typeof N=="boolean"?(T.pill.textContent=`${T.ref}=${N?"1":"0"}${U}`,T.pill.classList.toggle("val-true",N),T.pill.classList.remove("val-timing","val-num")):(T.pill.textContent=`${T.ref}=${Number.isInteger(N)?N:N.toFixed(2)}${U}`,T.pill.classList.remove("val-true","val-timing"),T.pill.classList.add("val-num"))}}}function A(S){n=S,s="",y()}function x(){p.style.display="none",o.remove()}return y(),{setBlock:A,update:y,destroy:x}}const lv=`<?xml version="1.0" encoding="utf-8"?>
<Document>
  <Engineering version="V19" />
  <SW.Tags.PlcTagTable ID="0">
    <AttributeList>
      <Name>Default tag table</Name>
    </AttributeList>
    <ObjectList>
      <SW.Tags.PlcTag ID="1" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.0</LogicalAddress>
          <Name>SB1_Start</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="2" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="3" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动按钮 NO</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="4" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.1</LogicalAddress>
          <Name>SB2_Stop</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="5" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="6" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>停止按钮 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="7" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.2</LogicalAddress>
          <Name>SB0_EStop</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="8" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="9" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>急停按钮 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="10" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.3</LogicalAddress>
          <Name>SA1_Auto</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="11" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="12" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>手自动旋钮</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="13" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.4</LogicalAddress>
          <Name>SB3_Reset</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="14" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="15" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障复位按钮 NO</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="16" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.5</LogicalAddress>
          <Name>KM1_Fbk</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="17" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="18" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KM1 运行反馈</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="19" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.6</LogicalAddress>
          <Name>FR1_Ok</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="20" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="21" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>FR1 热继正常 NC</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="22" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%I0.7</LogicalAddress>
          <Name>SQ1_Sensor</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="23" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="24" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>现场到位传感器</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="25" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.0</LogicalAddress>
          <Name>KM1_Cmd</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="26" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="27" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KM1 接触器线圈</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="28" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.1</LogicalAddress>
          <Name>KA1_Cmd</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="29" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="30" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>KA1 中间继电器</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="31" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.2</LogicalAddress>
          <Name>HL1_Run</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="32" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="33" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>运行指示灯(绿)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="34" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.3</LogicalAddress>
          <Name>HL2_Fault</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="35" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="36" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障指示灯(红)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="37" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%Q0.4</LogicalAddress>
          <Name>HL3_Ready</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="38" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="39" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>就绪指示灯(黄)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="40" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.0</LogicalAddress>
          <Name>Sys_Ready</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="41" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="42" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>系统就绪</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="43" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.1</LogicalAddress>
          <Name>Motor_Run</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="44" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="45" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>电机运行保持</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="46" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.2</LogicalAddress>
          <Name>Fault_Timeout</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="47" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="48" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动反馈超时故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="49" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.3</LogicalAddress>
          <Name>Fault_Thermal</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="50" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="51" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>热继过载故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
      <SW.Tags.PlcTag ID="52" CompositionName="Tags">
        <AttributeList>
          <DataTypeName>Bool</DataTypeName>
          <LogicalAddress>%M0.4</LogicalAddress>
          <Name>Fault_Any</Name>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="53" CompositionName="Comment">
            <ObjectList>
              <MultilingualTextItem ID="54" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>综合故障</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Tags.PlcTag>
    </ObjectList>
  </SW.Tags.PlcTagTable>
</Document>
`,cv=`<?xml version="1.0" encoding="utf-8"?>
<Document>
  <Engineering version="V19" />
  <SW.Blocks.OB ID="0">
    <AttributeList>
      <Interface>
        <Sections xmlns="http://www.siemens.com/automation/Openness/SW/Interface/v5">
          <Section Name="Input">
            <Member Name="Initial_Call" Datatype="Bool" />
          </Section>
          <Section Name="Temp" />
          <Section Name="Constant" />
        </Sections>
      </Interface>
      <MemoryLayout>Optimized</MemoryLayout>
      <Name>Main</Name>
      <Number>1</Number>
      <ProgrammingLanguage>LAD</ProgrammingLanguage>
      <SecondaryType>ProgramCycle</SecondaryType>
    </AttributeList>
    <ObjectList>
      <!-- Network 1: 系统就绪与故障汇总 -->
      <SW.Blocks.CompileUnit ID="1" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <!-- Rung 1a: NOT FR1_Ok -> SCoil Fault_Thermal -->
                <Access Scope="GlobalVariable" UId="11"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="12"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Part Name="Contact" UId="13"><Negated Name="operand" /></Part>
                <Part Name="SCoil" UId="14" />

                <!-- Rung 1b: Fault_Timeout OR Fault_Thermal -> Coil Fault_Any -->
                <Access Scope="GlobalVariable" UId="21"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="22"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="23"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Part Name="Contact" UId="24" />
                <Part Name="Contact" UId="25" />
                <Part Name="O" UId="26"><TemplateValue Name="Card" Type="Cardinality">2</TemplateValue></Part>
                <Part Name="Coil" UId="27" />

                <!-- Rung 1c: SB0_EStop AND FR1_Ok AND NOT Fault_Any -> Coil Sys_Ready -->
                <Access Scope="GlobalVariable" UId="31"><Symbol><Component Name="SB0_EStop" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="32"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="33"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="34"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Part Name="Contact" UId="35" />
                <Part Name="Contact" UId="36" />
                <Part Name="Contact" UId="37"><Negated Name="operand" /></Part>
                <Part Name="Coil" UId="38" />
              </Parts>
              <Wires>
                <!-- Rung 1a -->
                <Wire UId="101"><Powerrail /><NameCon UId="13" Name="in" /></Wire>
                <Wire UId="102"><IdentCon UId="11" /><NameCon UId="13" Name="operand" /></Wire>
                <Wire UId="103"><NameCon UId="13" Name="out" /><NameCon UId="14" Name="in" /></Wire>
                <Wire UId="104"><IdentCon UId="12" /><NameCon UId="14" Name="operand" /></Wire>

                <!-- Rung 1b -->
                <Wire UId="105"><Powerrail /><NameCon UId="24" Name="in" /><NameCon UId="25" Name="in" /></Wire>
                <Wire UId="106"><IdentCon UId="21" /><NameCon UId="24" Name="operand" /></Wire>
                <Wire UId="107"><IdentCon UId="22" /><NameCon UId="25" Name="operand" /></Wire>
                <Wire UId="108"><NameCon UId="24" Name="out" /><NameCon UId="26" Name="in1" /></Wire>
                <Wire UId="109"><NameCon UId="25" Name="out" /><NameCon UId="26" Name="in2" /></Wire>
                <Wire UId="110"><NameCon UId="26" Name="out" /><NameCon UId="27" Name="in" /></Wire>
                <Wire UId="111"><IdentCon UId="23" /><NameCon UId="27" Name="operand" /></Wire>

                <!-- Rung 1c -->
                <Wire UId="112"><Powerrail /><NameCon UId="35" Name="in" /></Wire>
                <Wire UId="113"><IdentCon UId="31" /><NameCon UId="35" Name="operand" /></Wire>
                <Wire UId="114"><NameCon UId="35" Name="out" /><NameCon UId="36" Name="in" /></Wire>
                <Wire UId="115"><IdentCon UId="32" /><NameCon UId="36" Name="operand" /></Wire>
                <Wire UId="116"><NameCon UId="36" Name="out" /><NameCon UId="37" Name="in" /></Wire>
                <Wire UId="117"><IdentCon UId="33" /><NameCon UId="37" Name="operand" /></Wire>
                <Wire UId="118"><NameCon UId="37" Name="out" /><NameCon UId="38" Name="in" /></Wire>
                <Wire UId="119"><IdentCon UId="34" /><NameCon UId="38" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="10" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="11" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>系统就绪与故障汇总</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 2: 电机启停自锁控制 -->
      <SW.Blocks.CompileUnit ID="2" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="21"><Symbol><Component Name="SB1_Start" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="22"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="23"><Symbol><Component Name="SB2_Stop" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="24"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="25"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Part Name="Contact" UId="26" />
                <Part Name="Contact" UId="27" />
                <Part Name="O" UId="28"><TemplateValue Name="Card" Type="Cardinality">2</TemplateValue></Part>
                <Part Name="Contact" UId="29" />
                <Part Name="Contact" UId="30" />
                <Part Name="Coil" UId="31" />
              </Parts>
              <Wires>
                <Wire UId="201"><Powerrail /><NameCon UId="26" Name="in" /><NameCon UId="27" Name="in" /></Wire>
                <Wire UId="202"><IdentCon UId="21" /><NameCon UId="26" Name="operand" /></Wire>
                <Wire UId="203"><IdentCon UId="22" /><NameCon UId="27" Name="operand" /></Wire>
                <Wire UId="204"><NameCon UId="26" Name="out" /><NameCon UId="28" Name="in1" /></Wire>
                <Wire UId="205"><NameCon UId="27" Name="out" /><NameCon UId="28" Name="in2" /></Wire>
                <Wire UId="206"><NameCon UId="28" Name="out" /><NameCon UId="29" Name="in" /></Wire>
                <Wire UId="207"><IdentCon UId="23" /><NameCon UId="29" Name="operand" /></Wire>
                <Wire UId="208"><NameCon UId="29" Name="out" /><NameCon UId="30" Name="in" /></Wire>
                <Wire UId="209"><IdentCon UId="24" /><NameCon UId="30" Name="operand" /></Wire>
                <Wire UId="210"><NameCon UId="30" Name="out" /><NameCon UId="31" Name="in" /></Wire>
                <Wire UId="211"><IdentCon UId="25" /><NameCon UId="31" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="20" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="21" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>电机启停自锁控制</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 3: 主接触器与运行灯输出 -->
      <SW.Blocks.CompileUnit ID="3" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="31"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="32"><Symbol><Component Name="KM1_Cmd" /></Symbol></Access>
                <Part Name="Contact" UId="33" />
                <Part Name="Coil" UId="34" />

                <Access Scope="GlobalVariable" UId="35"><Symbol><Component Name="KM1_Fbk" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="36"><Symbol><Component Name="HL1_Run" /></Symbol></Access>
                <Part Name="Contact" UId="37" />
                <Part Name="Coil" UId="38" />
              </Parts>
              <Wires>
                <Wire UId="301"><Powerrail /><NameCon UId="33" Name="in" /></Wire>
                <Wire UId="302"><IdentCon UId="31" /><NameCon UId="33" Name="operand" /></Wire>
                <Wire UId="303"><NameCon UId="33" Name="out" /><NameCon UId="34" Name="in" /></Wire>
                <Wire UId="304"><IdentCon UId="32" /><NameCon UId="34" Name="operand" /></Wire>

                <Wire UId="305"><Powerrail /><NameCon UId="37" Name="in" /></Wire>
                <Wire UId="306"><IdentCon UId="35" /><NameCon UId="37" Name="operand" /></Wire>
                <Wire UId="307"><NameCon UId="37" Name="out" /><NameCon UId="38" Name="in" /></Wire>
                <Wire UId="308"><IdentCon UId="36" /><NameCon UId="38" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="30" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="31" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>主接触器与运行灯输出</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 4: 自动模式物料触发辅助继电器 KA1 -->
      <SW.Blocks.CompileUnit ID="4" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="41"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="42"><Symbol><Component Name="SA1_Auto" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="43"><Symbol><Component Name="SQ1_Sensor" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="44"><Symbol><Component Name="KA1_Cmd" /></Symbol></Access>
                <Part Name="Contact" UId="45" />
                <Part Name="Contact" UId="46" />
                <Part Name="Contact" UId="47" />
                <Part Name="Coil" UId="48" />
              </Parts>
              <Wires>
                <Wire UId="401"><Powerrail /><NameCon UId="45" Name="in" /></Wire>
                <Wire UId="402"><IdentCon UId="41" /><NameCon UId="45" Name="operand" /></Wire>
                <Wire UId="403"><NameCon UId="45" Name="out" /><NameCon UId="46" Name="in" /></Wire>
                <Wire UId="404"><IdentCon UId="42" /><NameCon UId="46" Name="operand" /></Wire>
                <Wire UId="405"><NameCon UId="46" Name="out" /><NameCon UId="47" Name="in" /></Wire>
                <Wire UId="406"><IdentCon UId="43" /><NameCon UId="47" Name="operand" /></Wire>
                <Wire UId="407"><NameCon UId="47" Name="out" /><NameCon UId="48" Name="in" /></Wire>
                <Wire UId="408"><IdentCon UId="44" /><NameCon UId="48" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="40" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="41" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>自动模式物料触发辅助继电器 KA1</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 5: 启动反馈超时检测 (5s) -->
      <SW.Blocks.CompileUnit ID="5" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="51"><Symbol><Component Name="KM1_Cmd" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="52"><Symbol><Component Name="KM1_Fbk" /></Symbol></Access>
                <Access Scope="TypedConstant" UId="53">
                  <Constant>
                    <ConstantType>Time</ConstantType>
                    <ConstantValue>T#5s</ConstantValue>
                  </Constant>
                </Access>
                <Access Scope="GlobalVariable" UId="54"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Part Name="Contact" UId="55" />
                <Part Name="Contact" UId="56"><Negated Name="operand" /></Part>
                <Part Name="TON" Version="1.0" UId="57">
                  <Instance Scope="GlobalVariable">
                    <Component Name="TON_StartTimeout" />
                  </Instance>
                  <TemplateValue Name="time_type" Type="Type">Time</TemplateValue>
                </Part>
                <Part Name="SCoil" UId="58" />
              </Parts>
              <Wires>
                <Wire UId="501"><Powerrail /><NameCon UId="55" Name="in" /></Wire>
                <Wire UId="502"><IdentCon UId="51" /><NameCon UId="55" Name="operand" /></Wire>
                <Wire UId="503"><NameCon UId="55" Name="out" /><NameCon UId="56" Name="in" /></Wire>
                <Wire UId="504"><IdentCon UId="52" /><NameCon UId="56" Name="operand" /></Wire>
                <Wire UId="505"><NameCon UId="56" Name="out" /><NameCon UId="57" Name="IN" /></Wire>
                <Wire UId="506"><IdentCon UId="53" /><NameCon UId="57" Name="PT" /></Wire>
                <Wire UId="507"><NameCon UId="57" Name="Q" /><NameCon UId="58" Name="in" /></Wire>
                <Wire UId="508"><IdentCon UId="54" /><NameCon UId="58" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="50" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="51" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>启动反馈超时检测 (5s)</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 6: 故障复位 -->
      <SW.Blocks.CompileUnit ID="6" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="61"><Symbol><Component Name="SB3_Reset" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="62"><Symbol><Component Name="FR1_Ok" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="63"><Symbol><Component Name="Fault_Timeout" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="64"><Symbol><Component Name="Fault_Thermal" /></Symbol></Access>
                <Part Name="Contact" UId="65" />
                <Part Name="Contact" UId="66" />
                <Part Name="RCoil" UId="67" />
                <Part Name="RCoil" UId="68" />
              </Parts>
              <Wires>
                <Wire UId="601"><Powerrail /><NameCon UId="65" Name="in" /></Wire>
                <Wire UId="602"><IdentCon UId="61" /><NameCon UId="65" Name="operand" /></Wire>
                <Wire UId="603"><NameCon UId="65" Name="out" /><NameCon UId="66" Name="in" /></Wire>
                <Wire UId="604"><IdentCon UId="62" /><NameCon UId="66" Name="operand" /></Wire>
                <Wire UId="605"><NameCon UId="66" Name="out" /><NameCon UId="67" Name="in" /><NameCon UId="68" Name="in" /></Wire>
                <Wire UId="606"><IdentCon UId="63" /><NameCon UId="67" Name="operand" /></Wire>
                <Wire UId="607"><IdentCon UId="64" /><NameCon UId="68" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="60" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="61" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>故障复位</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>

      <!-- Network 7: 柜门指示灯输出 -->
      <SW.Blocks.CompileUnit ID="7" CompositionName="CompileUnits">
        <AttributeList>
          <NetworkSource>
            <FlgNet xmlns="http://www.siemens.com/automation/Openness/SW/NetworkSource/FlgNet/v4">
              <Parts>
                <Access Scope="GlobalVariable" UId="71"><Symbol><Component Name="Fault_Any" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="72"><Symbol><Component Name="HL2_Fault" /></Symbol></Access>
                <Part Name="Contact" UId="73" />
                <Part Name="Coil" UId="74" />

                <Access Scope="GlobalVariable" UId="75"><Symbol><Component Name="Sys_Ready" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="76"><Symbol><Component Name="Motor_Run" /></Symbol></Access>
                <Access Scope="GlobalVariable" UId="77"><Symbol><Component Name="HL3_Ready" /></Symbol></Access>
                <Part Name="Contact" UId="78" />
                <Part Name="Contact" UId="79"><Negated Name="operand" /></Part>
                <Part Name="Coil" UId="80" />
              </Parts>
              <Wires>
                <Wire UId="701"><Powerrail /><NameCon UId="73" Name="in" /></Wire>
                <Wire UId="702"><IdentCon UId="71" /><NameCon UId="73" Name="operand" /></Wire>
                <Wire UId="703"><NameCon UId="73" Name="out" /><NameCon UId="74" Name="in" /></Wire>
                <Wire UId="704"><IdentCon UId="72" /><NameCon UId="74" Name="operand" /></Wire>

                <Wire UId="705"><Powerrail /><NameCon UId="78" Name="in" /></Wire>
                <Wire UId="706"><IdentCon UId="75" /><NameCon UId="78" Name="operand" /></Wire>
                <Wire UId="707"><NameCon UId="78" Name="out" /><NameCon UId="79" Name="in" /></Wire>
                <Wire UId="708"><IdentCon UId="76" /><NameCon UId="79" Name="operand" /></Wire>
                <Wire UId="709"><NameCon UId="79" Name="out" /><NameCon UId="80" Name="in" /></Wire>
                <Wire UId="710"><IdentCon UId="77" /><NameCon UId="80" Name="operand" /></Wire>
              </Wires>
            </FlgNet>
          </NetworkSource>
          <ProgrammingLanguage>LAD</ProgrammingLanguage>
        </AttributeList>
        <ObjectList>
          <MultilingualText ID="70" CompositionName="Title">
            <ObjectList>
              <MultilingualTextItem ID="71" CompositionName="Items">
                <AttributeList><Culture>zh-CN</Culture><Text>柜门指示灯输出</Text></AttributeList>
              </MultilingualTextItem>
            </ObjectList>
          </MultilingualText>
        </ObjectList>
      </SW.Blocks.CompileUnit>
    </ObjectList>
  </SW.Blocks.OB>
</Document>
`,cc=[{name:"PLC_Tags.xml",text:lv},{name:"Main_OB1.xml",text:cv}],dc=`ORGANIZATION_BLOCK "Main"
TITLE = 电机启停与安全联锁控制 (SCL 等效程序)
{ S7_Optimized_Access := 'TRUE' }
VERSION : 0.1
BEGIN
    // 1. 系统就绪与故障汇总
    IF NOT "FR1_Ok" THEN
        "Fault_Thermal" := TRUE;
    END_IF;

    "Fault_Any" := "Fault_Timeout" OR "Fault_Thermal";
    "Sys_Ready" := "SB0_EStop" AND "FR1_Ok" AND NOT "Fault_Any";

    // 2. 电机启停自锁控制
    "Motor_Run" := ("SB1_Start" OR "Motor_Run") AND "SB2_Stop" AND "Sys_Ready";

    // 3. 主接触器与运行灯输出
    "KM1_Cmd" := "Motor_Run";
    "HL1_Run" := "KM1_Fbk";

    // 4. 自动模式物料触发辅助继电器 KA1
    "KA1_Cmd" := "Motor_Run" AND "SA1_Auto" AND "SQ1_Sensor";

    // 5. 启动反馈超时检测 (5s)
    "TON_StartTimeout"(
        IN := "KM1_Cmd" AND NOT "KM1_Fbk",
        PT := T#5s
    );
    IF "TON_StartTimeout".Q THEN
        "Fault_Timeout" := TRUE;
    END_IF;

    // 6. 故障复位
    IF "SB3_Reset" AND "FR1_Ok" THEN
        "Fault_Timeout" := FALSE;
        "Fault_Thermal" := FALSE;
    END_IF;

    // 7. 柜门指示灯输出
    "HL2_Fault" := "Fault_Any";
    "HL3_Ready" := "Sys_Ready" AND NOT "Motor_Run";
END_ORGANIZATION_BLOCK
`;function dv(i){if(i==="siemens")return cc;const e=i==="mitsubishi",t=["Name,Address,DataType,Comment",`SB1_Start,X0,Bool,${e?"启动按钮 NO (FX X0)":"启动按钮 NO (汇川 X0)"}`,"SB2_Stop,X1,Bool,停止按钮 NC (X1)","SB0_EStop,X2,Bool,急停按钮 NC (X2)","SA1_Auto,X3,Bool,手自动旋钮 (X3)","SB3_Reset,X4,Bool,故障复位 NO (X4)","KM1_Fbk,X5,Bool,KM1 运行反馈 (X5)","FR1_Ok,X6,Bool,FR1 热继正常 NC (X6)","SQ1_Sensor,X7,Bool,现场到位光电 (X7)",`KM1_Cmd,Y0,Bool,${e?"KM1 主接触器 (FX Y0)":"KM1 主接触器 (汇川 Y0)"}`,"KA1_Cmd,Y1,Bool,KA1 辅助继电器 (Y1)","HL1_Run,Y2,Bool,绿色运行指示灯 (Y2)","HL2_Fault,Y3,Bool,红色故障报警灯 (Y3)","HL3_Ready,Y4,Bool,黄色就绪指示灯 (Y4)","Sys_Ready,M0,Bool,系统就绪标志 (M0)","Motor_Run,M1,Bool,电机运行保持 (M1)","Fault_Timeout,M2,Bool,启动反馈超时5s故障 (M2)","Fault_Thermal,M3,Bool,热继过载故障 (M3)","Fault_Any,M4,Bool,综合故障标志 (M4)"].join(`
`);return[{name:e?"FX5U_Devices.csv":"Inovance_Tags.csv",text:t},cc[1]]}function Mr(i){return i==="siemens"?dc:(i==="mitsubishi"?`// 三菱 GX Works3 (FX5U / FX3U) ST 示例程序 — 软元件 X0~X7 / Y0~Y4 / M0~M4
`:`// 汇川 AutoShop / InoProShop (Easy521 / H5U) ST 示例程序 — 点位 X0~X7 / Y0~Y4 / M0~M4
`)+dc}const To=[{id:"siemens_1214c",brand:"siemens",brandZh:"西门子 Siemens",model:"6ES7 214-1AG40-0XB0",nameZh:"S7-1200 CPU 1214C DC/DC/DC (14DI/10DQ)",widthMm:110,heightMm:100,depthMm:75,diCount:14,dqCount:10,powerW:15,hmiModel:"KTP700-Basic",hmiNameZh:"西门子 KTP700 Basic 7寸触摸屏",diPrefix:"I0.",dqPrefix:"Q0.",octalIo:!1,importHint:"支持导入 TIA Portal V19 SimaticML XML (.xml) / SCL (.scl) / 变量表 (.csv)"},{id:"mitsubishi_fx5u",brand:"mitsubishi",brandZh:"三菱 Mitsubishi",model:"FX5U-32MT/ES",nameZh:"MELSEC iQ-F FX5U-32MT/ES (16DI/16DQ 晶体管)",widthMm:150,heightMm:90,depthMm:83,diCount:16,dqCount:16,powerW:30,hmiModel:"GS2107-WTBD-N",hmiNameZh:"三菱 GOT SIMPLE GS2107 7寸触摸屏",diPrefix:"X",dqPrefix:"Y",octalIo:!0,importHint:"采用三菱八进制 X0~X17 / Y0~Y17 寻址，支持 GX Works3 ST / 软元件 CSV 与在线梯形图监控"},{id:"mitsubishi_fx3u",brand:"mitsubishi",brandZh:"三菱 Mitsubishi",model:"FX3U-32MT/ES-A",nameZh:"MELSEC-F FX3U-32MT/ES-A (16DI/16DQ 晶体管)",widthMm:150,heightMm:90,depthMm:86,diCount:16,dqCount:16,powerW:35,hmiModel:"GS2107-WTBD-N",hmiNameZh:"三菱 GOT SIMPLE GS2107 7寸触摸屏",diPrefix:"X",dqPrefix:"Y",octalIo:!0,importHint:"采用三菱 FX3U 八进制 X0~X17 / Y0~Y17 寻址，支持在线梯形图与 ST 仿真"},{id:"inovance_easy521",brand:"inovance",brandZh:"汇川 Inovance",model:"Easy521-0808TN",nameZh:"汇川 Easy521-0808TN 小型中型PLC (8DI/8DQ EtherCAT)",widthMm:92,heightMm:100,depthMm:85,diCount:8,dqCount:8,powerW:18,hmiModel:"IT7070E",hmiNameZh:"汇川 InoTouchPad IT7070E 7寸触摸屏",diPrefix:"X",dqPrefix:"Y",octalIo:!1,importHint:"采用汇川 AutoShop/InoProShop X0~X7 / Y0~Y7 寻址，支持 ST 源码与在线梯形图监控"},{id:"inovance_h5u",brand:"inovance",brandZh:"汇川 Inovance",model:"H5U-1614MTD-A8",nameZh:"汇川 H5U-1614MTD 总线型运动控制PLC (16DI/14DQ)",widthMm:120,heightMm:100,depthMm:88,diCount:16,dqCount:14,powerW:22,hmiModel:"IT7070E",hmiNameZh:"汇川 InoTouchPad IT7070E 7寸触摸屏",diPrefix:"X",dqPrefix:"Y",octalIo:!1,importHint:"采用汇川 H5U X0~X15 / Y0~Y13 寻址，支持 AutoShop ST 源码与在线监控"}];function Jt(i){return To.find(e=>e.id===i||e.model.toLowerCase()===i.toLowerCase())??To[0]}const Gt=[{s:.5,pvc:{B1:[7,6],C:[9,8],E:[10,9]},xlpe:{B1:[8.5,7.5],C:[11,9.5],E:[12,10.5]},note:"光电/磁性开关信号线、PLC I/O线、指示灯"},{s:.75,pvc:{B1:[10,8.5],C:[12,10.5],E:[13.5,12]},xlpe:{B1:[12,10.5],C:[14.5,13],E:[16,14]},note:"24V控制回路、继电器/接触器线圈、电磁阀线"},{s:1,pvc:{B1:[13,11],C:[15,13.5],E:[17,15]},xlpe:{B1:[16,14],C:[18.5,16],E:[20.5,18]},note:"24V直流干线、220V小控制电源/风扇"},{s:1.5,pvc:{B1:[17.5,15.5],C:[19.5,17.5],E:[22,18.5]},xlpe:{B1:[23,20],C:[24,22],E:[26,23]},note:"220V小伺服/开关电源/照明、380V电机(≤2.2kW)"},{s:2.5,pvc:{B1:[24,21],C:[27,24],E:[30,25]},xlpe:{B1:[31,28],C:[33,30],E:[36,32]},note:"维修插座、1.5kW单相伺服/变频、380V电机(≤4kW)"},{s:4,pvc:{B1:[32,28],C:[36,32],E:[40,34]},xlpe:{B1:[42,37],C:[45,40],E:[49,42]},note:"单相大加热/变频、380V电机或变频器(5.5~7.5kW)"},{s:6,pvc:{B1:[41,36],C:[46,41],E:[51,43]},xlpe:{B1:[54,48],C:[58,52],E:[63,54]},note:"小型单机总进线、三相9~11kW动力回路"},{s:10,pvc:{B1:[57,50],C:[63,57],E:[70,60]},xlpe:{B1:[75,66],C:[80,71],E:[86,75]},note:"中型线体主进线(15~25kW)、15kW三相设备"},{s:16,pvc:{B1:[76,68],C:[85,76],E:[94,80]},xlpe:{B1:[100,88],C:[107,96],E:[115,100]},note:"中型主控柜进线(25~35kW)、22kW三相动力"},{s:25,pvc:{B1:[101,89],C:[112,96],E:[119,101]},xlpe:{B1:[133,117],C:[138,119],E:[149,127]},note:"产线总柜主进线(35~50kW)、100A总开关"},{s:35,pvc:{B1:[125,110],C:[138,119],E:[148,126]},xlpe:{B1:[164,144],C:[171,147],E:[185,158]},note:"中大型自动化线总进线(50~70kW)、125A总开关"},{s:50,pvc:{B1:[151,134],C:[168,144],E:[180,153]},xlpe:{B1:[198,175],C:[209,179],E:[225,192]},note:"大型产线总柜进线(70~95kW)、160A总开关"},{s:70,pvc:{B1:[192,171],C:[213,184],E:[232,196]},xlpe:{B1:[253,222],C:[269,229],E:[289,246]},note:"大型整线主配电柜(95~120kW)、200A总开关"},{s:95,pvc:{B1:[232,207],C:[258,223],E:[282,238]},xlpe:{B1:[306,269],C:[328,278],E:[352,298]},note:"整线主干进线(120~150kW)、250A塑壳断路器"},{s:120,pvc:{B1:[269,239],C:[299,259],E:[328,276]},xlpe:{B1:[354,312],C:[382,322],E:[410,346]},note:"车间级大型产线(150~180kW)、250~315A总开关"},{s:150,pvc:{B1:[309,275],C:[344,299],E:[379,319]},xlpe:{B1:[407,358],C:[441,371],E:[473,399]},note:"重型烘道/焊装线(180~220kW)、315A总进线"},{s:185,pvc:{B1:[353,314],C:[392,341],E:[434,364]},xlpe:{B1:[464,408],C:[506,424],E:[542,456]},note:"大型整线总配电(220~260kW)、400A塑壳断路器"},{s:240,pvc:{B1:[415,370],C:[461,403],E:[514,430]},xlpe:{B1:[546,481],C:[599,500],E:[641,538]},note:"超大型产线主干(>260kW，更高建议双拼或铜排)"}],uv={PVC:{25:1.03,30:1,35:.94,40:.87,45:.79,50:.71},XLPE:{25:1.04,30:1,35:.96,40:.91,45:.87,50:.82}},vs=[1,2,3,4,6,10,16,20,25,32,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1e3],hv=[9,12,18,25,32,40,50,65,80,95,115,150,185,225,265,330,400],uc=[[.63,1],[1,1.6],[1.6,2.5],[2.5,4],[4,6],[5.5,8],[7,10],[9,13],[12,18],[17,25],[23,32],[30,40],[37,50],[48,65],[63,80],[80,93]],fv=[10,25,40,60,80,100,120],ui={dol_km_fr:{label:"空开 → 接触器 → 热继 → 电机",chain:["空开 QF","接触器 KM","热继 FR","电机 M"],hasKM:!0,hasFR:!0,hasVFD:!1,hasServo:!1,hasSSR:!1},dol_km:{label:"空开 → 接触器 → 电机/负载",chain:["空开 QF","接触器 KM","负载"],hasKM:!0,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1},vfd_ctrl:{label:"空开 → 变频器 → 电机",chain:["空开 QF","变频器 VFD","电机 M"],hasKM:!1,hasFR:!1,hasVFD:!0,hasServo:!1,hasSSR:!1},vfd_km:{label:"空开 → 接触器 → 变频器 → 电机",chain:["空开 QF","主接触器 KM","变频器 VFD","电机 M"],hasKM:!0,hasFR:!1,hasVFD:!0,hasServo:!1,hasSSR:!1},servo_ctrl:{label:"空开 → 伺服控制器 → 伺服电机",chain:["空开 QF","伺服控制器 SRV","伺服电机 SM"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!0,hasSSR:!1},servo_km:{label:"空开 → 接触器 → 伺服控制器 → 电机",chain:["空开 QF","主接触器 KM","伺服控制器 SRV","电机"],hasKM:!0,hasFR:!1,hasVFD:!1,hasServo:!0,hasSSR:!1},robot_ctrl:{label:"空开 → 机器人控制柜 → 机器人本体",chain:["空开 QF","机器人控制柜","工业机器人本体"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasRobot:!0},robot_km:{label:"空开 → 安全接触器 → 机器人控制柜",chain:["空开 QF","安全接触器 KM","机器人控制柜","机器人本体"],hasKM:!0,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasRobot:!0},ssr_ctrl:{label:"空开 → 固态继电器(SSR) → 加热",chain:["空开 QF","固态继电器 SSR","加热负载"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!0},breaker_only:{label:"空开直控 (空开 → 负载)",chain:["空开 QF","负载"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1},rcbo_socket:{label:"漏电保护空开 → 插座",chain:["漏保 RCBO","维修插座"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1},dc_bus:{label:"24V电源 → DC空开 → 端子 → 器件",chain:["24V母线","DC空开","端子排","直流负载"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasKA:!1},valve_ka:{label:"电源 → PLC输出 → 中间继电器 → 电磁阀",chain:["电源","PLC DO","中间继电器 KA","电磁阀 YV"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasKA:!0},dc_sensor:{label:"24V电源 → 端子排 → 传感器/开关",chain:["24V母线","信号端子排","传感器/开关 → PLC DI"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasKA:!1},coil_ctrl:{label:"控制电源 → PLC输出 → 线圈",chain:["控制电源","PLC/按钮","继电器/接触器线圈"],hasKM:!1,hasFR:!1,hasVFD:!1,hasServo:!1,hasSSR:!1,hasKA:!1}},Qt={motor:{group:"kit",unitName:"套",name:"异步电机整套回路",icon:"⚙️",defaultName:"输送异步电机",voltages:["3P380","1P220"],wirings:["dol_km_fr","dol_km","vfd_ctrl","vfd_km","breaker_only"],defaultVoltage:"3P380",defaultWiring:"vfd_ctrl",defaultVal:1.5,defaultUnit:"kW",pf:.83,eff:.88,kx:.85,len:12,loadClass:"motor",minWire:1.5,presets:[.37,.55,.75,1.1,1.5,2.2,3,4,5.5,7.5,11,15],tip:"【整套1拖1】选2套 = 2个空开 + 2台变频器(或接触器) + 2台电机，同步3D柜内会按功率真实尺寸摆放并布线。"},servo:{group:"kit",unitName:"套",name:"伺服电机整套(驱动+电机)",icon:"🎯",defaultName:"工位伺服电机",voltages:["1P220","3P380"],wirings:["servo_ctrl","servo_km"],defaultVoltage:"1P220",defaultWiring:"servo_ctrl",defaultVal:.75,defaultUnit:"kW",pf:.82,eff:.9,kx:.75,len:10,loadClass:"drive",minWire:1.5,presets:[.2,.4,.75,1,1.5,2,3,5],tip:"【整套1拖1】自动包含支路空开 + 真实尺寸伺服驱动器 + 伺服电机 + 动力/编码器线。"},robot:{group:"kit",unitName:"台",name:"工业机器人",icon:"🤖",defaultName:"工业机器人(六轴/SCARA)",voltages:["3P380","1P220"],wirings:["robot_ctrl","robot_km"],defaultVoltage:"3P380",defaultWiring:"robot_ctrl",defaultVal:3,defaultUnit:"kW",pf:.85,eff:.9,kx:.7,len:12,loadClass:"drive",minWire:1.5,presets:[1,1.5,2,3,4.5,5.5,7.5,10],tip:"按机器人控制柜铭牌输入，自动配 D 型断路器与进线。"},heater:{group:"kit",unitName:"套",name:"加热 / 温控整套",icon:"🔥",defaultName:"加热管/烘道",voltages:["3P380","1P220"],wirings:["ssr_ctrl","dol_km","breaker_only"],defaultVoltage:"3P380",defaultWiring:"ssr_ctrl",defaultVal:6,defaultUnit:"kW",pf:1,eff:1,kx:.85,len:12,loadClass:"resistive",minWire:1.5,presets:[.5,1,1.5,2,3,6,9,12,15],tip:"含空开 + SSR固态继电器(带铝散热器)或接触器 + 加热负载。"},aux:{group:"kit",unitName:"路",name:"照明 / 风扇 / 维修插座",icon:"💡",defaultName:"机台照明与维修插座",voltages:["1P220"],wirings:["rcbo_socket","breaker_only"],defaultVoltage:"1P220",defaultWiring:"rcbo_socket",defaultVal:1,defaultUnit:"kW",pf:.9,eff:1,kx:.4,len:6,loadClass:"socket",minWire:2.5,presets:[.1,.2,.5,1,1.5,2],tip:"维修插座回路自动配 30mA 漏电保护空开 (RCBO)，线径 ≥ 2.5mm²。"},psu:{group:"single",unitName:"台",name:"24V 开关电源",icon:"🔋",defaultName:"DC24V 主开关电源",voltages:["1P220","3P380"],wirings:["breaker_only"],defaultVoltage:"1P220",defaultWiring:"breaker_only",defaultVal:240,defaultUnit:"W",pf:.8,eff:.89,kx:.85,len:3,loadClass:"control",minWire:1.5,presets:[60,120,240,360,480,960],presetUnit:"W",tip:"自动按额定瓦数决定 3D 开关电源实体宽度（120W/240W/480W），并核对 24V 直流总负载。"},valve:{group:"single",unitName:"个",name:"电磁阀 / 阀岛",icon:"💨",defaultName:"气动电磁阀",voltages:["DC24","1P220"],wirings:["valve_ka","dc_bus","breaker_only"],defaultVoltage:"DC24",defaultWiring:"valve_ka",defaultVal:3,defaultUnit:"W",pf:1,eff:1,kx:.6,len:8,loadClass:"dc24",minWire:.75,presets:[1.8,2.5,3,4.8,6,10,15],presetUnit:"W",tip:"选“PLC输出→中间继电器→电磁阀”会自动配发中间继电器 KA 并在 3D 柜内布局。"},photoelectric:{group:"single",unitName:"个",name:"光电开关",icon:"👁️",defaultName:"光电开关传感器",voltages:["DC24"],wirings:["dc_sensor"],defaultVoltage:"DC24",defaultWiring:"dc_sensor",defaultVal:.8,defaultUnit:"W",pf:1,eff:1,kx:.9,len:10,loadClass:"dc24",minWire:.5,presets:[.5,.8,1.2,2],presetUnit:"W",tip:"24V DC 供电，走 0.5mm² 信号线至底部 X2 端子排接入 PLC DI。"},magnetic:{group:"single",unitName:"个",name:"磁性开关",icon:"🧲",defaultName:"气缸磁性开关",voltages:["DC24"],wirings:["dc_sensor"],defaultVoltage:"DC24",defaultWiring:"dc_sensor",defaultVal:.3,defaultUnit:"W",pf:1,eff:1,kx:.8,len:10,loadClass:"dc24",minWire:.5,presets:[.2,.3,.5],presetUnit:"W",tip:"气缸限位磁性开关，直接填写总个数即可自动算端子位数与 24V 功耗。"},relay:{group:"single",unitName:"个",name:"中间继电器(独立)",icon:"🧷",defaultName:"中间继电器(含底座)",voltages:["DC24","1P220"],wirings:["coil_ctrl"],defaultVoltage:"DC24",defaultWiring:"coil_ctrl",defaultVal:1,defaultUnit:"W",pf:1,eff:1,kx:.7,len:2,loadClass:"dc24",minWire:.75,presets:[.5,1,1.5,2],presetUnit:"W",tip:"额外逻辑/隔离中间继电器，按数量占据导轨宽度并在 3D 柜中排布。"},contactor:{group:"single",unitName:"台",name:"交流接触器(独立)",icon:"🔲",defaultName:"安全急停主接触器",voltages:["DC24","1P220"],wirings:["coil_ctrl"],defaultVoltage:"DC24",defaultWiring:"coil_ctrl",defaultVal:8,defaultUnit:"W",pf:.8,eff:1,kx:.8,len:2,loadClass:"control",minWire:.75,presets:[5,8,12,18],presetUnit:"W",tip:"用于安全急停主接触器等独立器件。"},plc:{group:"single",unitName:"套",name:"PLC / IO / 触摸屏",icon:"🖥️",defaultName:"PLC控制器+IO+触摸屏",voltages:["DC24","1P220"],wirings:["dc_bus","breaker_only"],defaultVoltage:"DC24",defaultWiring:"dc_bus",defaultVal:60,defaultUnit:"W",pf:.85,eff:.9,kx:1,len:3,loadClass:"control",minWire:.75,presets:[30,50,80,120,250,400],presetUnit:"W",tip:"PLC 品牌型号可在上方切换（西门子 S7-1200 / 三菱 FX5U & FX3U / 汇川 Easy521 & H5U），3D 外观与梯形图寻址自动同步！"},vfd:{group:"single",unitName:"套",name:"变频器回路(按变频器填)",icon:"🎛️",defaultName:"变频器驱动回路",voltages:["3P380","1P220"],wirings:["vfd_ctrl","vfd_km"],defaultVoltage:"3P380",defaultWiring:"vfd_ctrl",defaultVal:2.2,defaultUnit:"kW",pf:.85,eff:.92,kx:.8,len:12,loadClass:"drive",minWire:1.5,presets:[.4,.75,1.5,2.2,3.7,4,5.5,7.5,11,15,22],tip:"直接按变频器功率添加一整套（含空开+变频器+出线至电机）。"},custom:{group:"single",unitName:"台",name:"其他自定义",icon:"🔧",defaultName:"自定义电气设备",voltages:["3P380","1P220","DC24"],wirings:["breaker_only","dol_km","dol_km_fr","dc_bus"],defaultVoltage:"3P380",defaultWiring:"breaker_only",defaultVal:1,defaultUnit:"kW",pf:.85,eff:.9,kx:.8,len:10,loadClass:"control",minWire:1.5,presets:[.5,1,2,3,5],tip:"可自由设定冷水机、激光打标机等任意设备。"}},ya={motor:{mult:1.5,curve:"D",minWire:1.5},drive:{mult:1.35,curve:"D",minWire:1.5},resistive:{mult:1.2,curve:"C",minWire:1.5},control:{mult:1.25,curve:"C",minWire:1},socket:{mult:1.25,curve:"C",minWire:2.5},dc24:{mult:1.25,curve:"C",minWire:.5}},ba={single_line:{projectName:"单相220V非标单机电控柜方案",supply:"1P220",coil:"DC24",plcProfileId:"mitsubishi_fx5u",items:[{type:"motor",name:"输送皮带电机 (单进三出变频)",voltage:"1P220",wiring:"vfd_ctrl",phase:"L1",qty:1,val:.75,unit:"kW",pf:.85,eff:.9,kx:.85,len:8},{type:"servo",name:"X/Y定位伺服驱动器",voltage:"1P220",wiring:"servo_km",phase:"L1",qty:2,val:.75,unit:"kW",pf:.82,eff:.9,kx:.75,len:6},{type:"psu",name:"DC24V 主开关电源",voltage:"1P220",wiring:"breaker_only",phase:"L1",qty:1,val:240,unit:"W",pf:.8,eff:.89,kx:.85,len:2},{type:"plc",name:"PLC主机 + 触摸屏",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:1,val:45,unit:"W",pf:1,eff:1,kx:1,len:2},{type:"relay",name:"输出中间继电器",voltage:"DC24",wiring:"coil_ctrl",phase:"DC",qty:4,val:1,unit:"W",pf:1,eff:1,kx:.7,len:2},{type:"photoelectric",name:"工位检测光电开关",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:6,val:.8,unit:"W",pf:1,eff:1,kx:.9,len:8},{type:"magnetic",name:"气缸限位磁性开关",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:10,val:.3,unit:"W",pf:1,eff:1,kx:.8,len:8},{type:"valve",name:"气动电磁阀",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:6,val:3,unit:"W",pf:1,eff:1,kx:.6,len:6},{type:"aux",name:"柜内照明 + 维修插座",voltage:"1P220",wiring:"rcbo_socket",phase:"L1",qty:1,val:.8,unit:"kW",pf:.9,eff:1,kx:.35,len:3}]},three_mid:{projectName:"三相380V自动化装配线主控柜方案",supply:"3P380",coil:"DC24",plcProfileId:"siemens_1214c",items:[{type:"motor",name:"倍速链主输送电机",voltage:"3P380",wiring:"vfd_ctrl",phase:"3P",qty:1,val:1.5,unit:"kW",pf:.85,eff:.92,kx:.85,len:15},{type:"motor",name:"提升机直启电机",voltage:"3P380",wiring:"dol_km_fr",phase:"3P",qty:1,val:2.2,unit:"kW",pf:.83,eff:.85,kx:.8,len:12},{type:"servo",name:"精密定位伺服轴",voltage:"1P220",wiring:"servo_ctrl",phase:"L1",qty:2,val:.75,unit:"kW",pf:.82,eff:.9,kx:.75,len:10},{type:"heater",name:"固化段三相加热器",voltage:"3P380",wiring:"ssr_ctrl",phase:"3P",qty:1,val:6,unit:"kW",pf:1,eff:1,kx:.85,len:14},{type:"psu",name:"DC24V 主开关电源",voltage:"1P220",wiring:"breaker_only",phase:"L2",qty:1,val:240,unit:"W",pf:.8,eff:.89,kx:.85,len:3},{type:"plc",name:"PLC主站 + 触摸屏",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:1,val:60,unit:"W",pf:1,eff:1,kx:1,len:3},{type:"relay",name:"逻辑控制中间继电器",voltage:"DC24",wiring:"coil_ctrl",phase:"DC",qty:4,val:1,unit:"W",pf:1,eff:1,kx:.7,len:2},{type:"photoelectric",name:"物料到位光电开关",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:8,val:.8,unit:"W",pf:1,eff:1,kx:.9,len:12},{type:"magnetic",name:"气缸动作磁性开关",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:12,val:.3,unit:"W",pf:1,eff:1,kx:.8,len:12},{type:"valve",name:"气动电磁阀组",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:8,val:3,unit:"W",pf:1,eff:1,kx:.6,len:10},{type:"aux",name:"线体照明及检修插座",voltage:"1P220",wiring:"rcbo_socket",phase:"L3",qty:1,val:1,unit:"kW",pf:.9,eff:1,kx:.4,len:8}]},three_inovance:{projectName:"汇川EtherCAT多轴伺服产线电控柜",supply:"3P380",coil:"DC24",plcProfileId:"inovance_easy521",items:[{type:"servo",name:"EtherCAT X/Y/Z三轴伺服",voltage:"1P220",wiring:"servo_km",phase:"L1",qty:3,val:.75,unit:"kW",pf:.82,eff:.9,kx:.75,len:10},{type:"motor",name:"主输送变频电机",voltage:"3P380",wiring:"vfd_ctrl",phase:"3P",qty:1,val:2.2,unit:"kW",pf:.85,eff:.92,kx:.85,len:14},{type:"motor",name:"真空吸盘直启泵",voltage:"3P380",wiring:"dol_km_fr",phase:"3P",qty:1,val:1.5,unit:"kW",pf:.83,eff:.86,kx:.8,len:12},{type:"psu",name:"DC24V 480W 开关电源",voltage:"1P220",wiring:"breaker_only",phase:"L2",qty:1,val:480,unit:"W",pf:.8,eff:.89,kx:.85,len:3},{type:"plc",name:"汇川 Easy521 + IT7070E",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:1,val:55,unit:"W",pf:1,eff:1,kx:1,len:3},{type:"relay",name:"输出隔离继电器",voltage:"DC24",wiring:"coil_ctrl",phase:"DC",qty:4,val:1,unit:"W",pf:1,eff:1,kx:.7,len:2},{type:"photoelectric",name:"光电感应开关",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:10,val:.8,unit:"W",pf:1,eff:1,kx:.9,len:10},{type:"valve",name:"气动电磁阀",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:8,val:3,unit:"W",pf:1,eff:1,kx:.6,len:8},{type:"aux",name:"柜内照明与插座",voltage:"1P220",wiring:"rcbo_socket",phase:"L3",qty:1,val:.8,unit:"kW",pf:.9,eff:1,kx:.4,len:6}]},three_large:{projectName:"三相380V大型产线主配电柜方案",supply:"3P380",coil:"DC24",plcProfileId:"siemens_1214c",items:[{type:"vfd",name:"主线变频驱动电机",voltage:"3P380",wiring:"vfd_km",phase:"3P",qty:2,val:4,unit:"kW",pf:.85,eff:.93,kx:.85,len:20},{type:"motor",name:"真空泵直启电机",voltage:"3P380",wiring:"dol_km_fr",phase:"3P",qty:2,val:3,unit:"kW",pf:.84,eff:.86,kx:.85,len:15},{type:"heater",name:"热封烘道三相加热",voltage:"3P380",wiring:"ssr_ctrl",phase:"3P",qty:1,val:12,unit:"kW",pf:1,eff:1,kx:.85,len:18},{type:"servo",name:"高速同步伺服控制器",voltage:"3P380",wiring:"servo_ctrl",phase:"3P",qty:2,val:2,unit:"kW",pf:.85,eff:.92,kx:.75,len:15},{type:"psu",name:"DC24V 冗余开关电源",voltage:"1P220",wiring:"breaker_only",phase:"L1",qty:2,val:480,unit:"W",pf:.8,eff:.89,kx:.85,len:3},{type:"plc",name:"PLC主控 + 视觉工控机",voltage:"1P220",wiring:"breaker_only",phase:"L2",qty:1,val:450,unit:"W",pf:.85,eff:.9,kx:.95,len:5},{type:"relay",name:"中间继电器排",voltage:"DC24",wiring:"coil_ctrl",phase:"DC",qty:8,val:1,unit:"W",pf:1,eff:1,kx:.7,len:3},{type:"photoelectric",name:"产线光电开关组",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:20,val:.8,unit:"W",pf:1,eff:1,kx:.9,len:15},{type:"magnetic",name:"气缸磁性开关组",voltage:"DC24",wiring:"dc_sensor",phase:"DC",qty:32,val:.3,unit:"W",pf:1,eff:1,kx:.8,len:15},{type:"valve",name:"气动电磁阀岛",voltage:"DC24",wiring:"dc_bus",phase:"DC",qty:16,val:3,unit:"W",pf:1,eff:1,kx:.6,len:12},{type:"aux",name:"柜顶空调 + 检修插座",voltage:"1P220",wiring:"rcbo_socket",phase:"L3",qty:1,val:1.8,unit:"kW",pf:.88,eff:.95,kx:.6,len:6}]}},pv=.0215,hc=8e-5;function Ro(i){const e=uv[i.insulation]?.[i.temp]??1,t=Number(i.grouping)||1;return{kt:e,kg:t,total:e*t}}function Dn(i,e,t){const n=t.insulation==="XLPE"?"xlpe":"pvc",s=i[n][t.method]||i[n].B1,o=e===3?s[1]:s[0],r=Ro(t);return{base:o,iz:o*r.total,df:r}}function Tr(i,e,t,n,s){if(!i||!e||!t)return 0;const o=Math.min(1,Math.max(.1,s||.85)),r=Math.sqrt(Math.max(0,1-o*o)),a=pv/t;return n==="3P380"?Math.sqrt(3)*i*e*(a*o+hc*r)/380*100:n==="1P220"?2*i*e*(a*o+hc*r)/220*100:2*i*e*a/24*100}function xa(i){if(i<=16)return i;if(i<=35)return 16;const e=Gt.find(t=>t.s>=i/2);return e?e.s:i/2}function Oa(i,e,t,n){const s=ya[e]||ya.control;let o=s.mult,r=s.curve;["vfd_ctrl","vfd_km","servo_ctrl","servo_km","robot_ctrl","robot_km"].includes(n)?(o=1.35,r="D"):n==="dol_km_fr"||n==="dol_km"?(o=1.5,r="D"):n==="ssr_ctrl"&&(o=1.2,r="C");const a=Math.max(.5,i*o),l=vs.find(d=>d>=a)||Math.ceil(a/100)*100,c=t==="3P380"?"3P":t==="DC24"?"2P DC":"2P",h=l<=63?"MCB":"MCCB",f=n==="rcbo_socket",u=f?`${c} C${l}A RCBO漏保`:h==="MCB"?`${c} ${r}${l}A`:`${c} ${l}A MCCB`;return{rating:l,poles:c,curve:r,frame:h,isRcbo:f,label:u}}function dd(i,e,t){const s=Math.max(6,i*(e?1.15:1.25)),o=hv.find(a=>a>=s)||Math.ceil(s/50)*50,r=t==="3P380"?"3P":"2P/3P";return{rating:o,poles:r,label:`KM ${o}A (${r})`}}function ud(i){let e=uc.find(([t,n])=>i>=t*.9&&i<=n*.95);return e||(e=uc.find(([,t])=>i<=t)),e?{range:`${e[0]}~${e[1]}A`,label:`FR ${e[0]}~${e[1]}A`}:{range:`${Math.floor(i*.8)}~${Math.ceil(i*1.2)}A`,label:`FR ${Math.ceil(i)}A`}}function mv(i,e){const t=Math.max(10,i*2),n=fv.find(o=>o>=t)||Math.ceil(t/20)*20,s=e==="3P380"?"三相SSR":"单相SSR";return{rating:n,type:s,label:`${s} ${n}A`}}function Co(i,e,t,n,s,o,r){const a=t==="3P380"?3:2,l=Number(r.vdLimit)||3,c=Math.max(i,e||0);let h=null;for(const d of Gt){if(d.s<o)continue;const{iz:p}=Dn(d,a,r);if(p>=c){h={row:d,iz:p};break}}if(!h){const d=Gt[Gt.length-1],{iz:p}=Dn(d,a,r),v=Math.ceil(c/p);let m={runs:v,row:d,iz:p*v};for(const b of Gt){if(b.s<70)continue;const{iz:_}=Dn(b,a,r);if(_*v>=c){m={runs:v,row:b,iz:_*v};break}}const g=Tr(i/m.runs,n,m.row.s,t,s);return{size:m.row.s,runs:m.runs,iz:m.iz,vd:g,pe:xa(m.row.s),upsizedByVd:!1}}let f=Tr(i,n,h.row.s,t,s),u=!1;if(f>l){const d=Gt.indexOf(h.row);for(let p=d+1;p<Gt.length;p++){const v=Gt[p],m=Tr(i,n,v.s,t,s),{iz:g}=Dn(v,a,r);if(h={row:v,iz:g},f=m,u=!0,m<=l)break}}return{size:h.row.s,runs:1,iz:h.iz,vd:f,pe:xa(h.row.s),upsizedByVd:u}}function gv(i,e,t){const n=t.insulation==="XLPE"?"YJV":i.size>=10?"VV/YJV":"RVV",s=i.runs>1?`${i.runs}×(`:"",o=i.runs>1?")":"";return e==="3P380"?i.size<=16?`${s}${n} 5×${i.size}${o} mm²`:`${s}${n} 4×${i.size}+1×${i.pe}${o} mm²`:`${s}${n} 3×${i.size}${o} mm²`}function hd(i,e){const t=Qt[i.type]||Qt.custom,n=ui[i.wiring]||ui.breaker_only,s=Math.max(1,Math.round(i.qty)||1),o=Math.max(0,Number(i.val)||0),r=i.voltage==="DC24"?1:Math.min(1,Math.max(.2,Number(i.pf)||t.pf)),a=Math.min(1,Math.max(.2,Number(i.eff)||t.eff)),l=Math.min(1,Math.max(.1,Number(i.kx)||t.kx)),c=Math.max(1,Number(i.len)||5);let h=0,f=0,u=0;i.unit==="A"?(u=o,f=i.voltage==="3P380"?Math.sqrt(3)*380*u*r/1e3:i.voltage==="1P220"?220*u*r/1e3:24*u/1e3,h=f*a):(h=i.unit==="W"?o/1e3:o,f=h/a,u=i.voltage==="3P380"?f*1e3/(Math.sqrt(3)*380*r):i.voltage==="1P220"?f*1e3/(220*r):f*1e3/24);let d=l;e.kxMode==="full"?d=1:e.kxMode==="global08"&&(d=.8);const p=h*s,v=f*s,m=u*s,g=v*d,b=Math.sqrt(Math.max(0,1-r*r))/r,_=g*b,y=i.wiring==="dc_sensor"||i.wiring==="coil_ctrl";let A=null;if(!y){const E=i.voltage==="DC24"?m:u;A=Oa(E,t.loadClass,i.voltage,i.wiring)}const x=n.hasKM?dd(u,i.type==="heater",i.voltage):null,S=n.hasFR?ud(u):null,C=n.hasSSR?mv(u,i.voltage):null,M=n.hasKA?{qty:s,label:`KA 中间继电器 ×${s}`}:null,T=y?Co(u,0,i.voltage,c,r,t.minWire||.5,e):Co(i.voltage==="DC24"?m:u,A?A.rating:0,i.voltage,c,r,t.minWire,e);return{cat:t,wm:n,qty:s,pf:r,eff:a,effKx:d,len:c,ratedKw:h,inputKw:f,unitCurrentA:u,totalInstalledKw:p,totalInputKw:v,totalCurrentA:m,demandKw:g,demandKvar:_,isSensorOrCoil:y,breaker:A,contactor:x,thermalRelay:S,ssr:C,kaRelay:M,wire:T}}function vv(i){const e=i.config,t=i.items.map(B=>({item:B,m:hd(B,e)}));let n=0,s=0,o=0,r=0,a=0,l=0,c=0,h=!1,f=0;const u={L1:0,L2:0,L3:0},d={L1:0,L2:0,L3:0};for(const{item:B,m:G}of t)if(G.contactor&&e.coil==="DC24"&&(f+=(G.contactor.rating<=32?6:12)*G.qty),G.kaRelay&&e.coil==="DC24"&&(f+=1*G.qty),B.voltage==="DC24")r+=G.totalInputKw*1e3,a+=G.demandKw*1e3,l+=G.totalCurrentA*G.effKx;else{B.type==="psu"&&(c+=G.totalInstalledKw*1e3),n+=G.totalInstalledKw,s+=G.demandKw,o+=G.demandKvar;const H=G.totalCurrentA*G.effKx;if(B.voltage==="3P380")h=!0,u.L1+=H,u.L2+=H,u.L3+=H,d.L1+=G.demandKw/3,d.L2+=G.demandKw/3,d.L3+=G.demandKw/3;else{const te=e.supply==="1P220"?"L1":B.phase==="L2"||B.phase==="L3"?B.phase:"L1";u[te]+=H,d[te]+=G.demandKw}}f>0&&(r+=f,a+=f*.85,l+=f*.85/24);const p=a>0?Math.max(60,Math.ceil(a*1.3/60)*60):0,v=a>0&&c>0&&c<a*1.15;let m=0;if(a>0&&c===0){m=a/1e3/.88,n+=r/1e3/.88,s+=m;const B=.8;o+=m*(Math.sqrt(1-B*B)/B);const G=m*1e3/(220*B),H=e.supply==="3P380"?["L1","L2","L3"].slice().sort((te,re)=>u[te]-u[re])[0]:"L1";u[H]+=G,d[H]+=m}const g=Math.sqrt(s*s+o*o),b=g>0?s/g:.85,_=1+Math.max(0,Number(e.margin)||0)/100;let y=0,A=0,x=0;if(e.supply==="3P380"){y=g>0?g*1e3/(Math.sqrt(3)*380):0;const B=[u.L1,u.L2,u.L3];A=Math.max(...B);const G=(B[0]+B[1]+B[2])/3,H=Math.max(...B.map(te=>Math.abs(te-G)));x=G>.01?H/G*100:0}else y=g>0?g*1e3/220:0,A=u.L1;const S=Math.max(y,A),C=S*_,M=Math.max(C*1.1,S*1.25),T=C>0?vs.find(B=>B>=M)||Math.ceil(M/100)*100:0,E=T<=63?"MCB":"MCCB",N=e.supply==="3P380"?"3P / 4P":"2P",U=T>0?E==="MCB"?`${N} D${T}A MCB`:`${N} ${T}A MCCB`:"--",R=T>0?Co(C,T,e.supply,Number(e.mainLen)||15,b,2.5,e):null,V=R?gv(R,e.supply,e):"--";return{rows:t,acInstalledKw:n,acDemandKw:s,acDemandKvar:o,totalKva:g,avgPf:b,dcInstalledW:r,dcDemandW:a,dcCurrentA:l,extraKmCoilW:f,psuRatedW:c,recommendedPsuW:p,psuDeficit:v,autoConvertedDcKw:m,phaseA:u,phaseKw:d,unbalancePct:x,has3PItem:h,balancedCurrentA:y,maxPhaseA:A,designCurrentBaseA:S,designCurrentA:C,mainBreakerRating:T,mainFrame:E,mainPoles:N,mainBreakerLabel:U,mainWire:R,mainCableSpec:V}}function fc(i,e,t,n){const s=i.config,o=Jt(s.plcProfileId),r=new Map,a=(d,p,v,m,g,b)=>{if(!g||g<=0)return;const _=`${d}||${p}||${v}`;r.has(_)||r.set(_,{cat:d,name:p,spec:v,unit:m,qty:0,notes:new Set});const y=r.get(_);y.qty+=g,b&&y.notes.add(b)};a("0. 电控柜体与温控散热",`工业电控柜 (${t.mountStyleZh})`,`外柜 ${t.outerW}×${t.outerH}×${t.outerD} mm · 安装底板 ${t.plateW}×${t.plateH} mm${t.doubleDoor?" (双开门)":" (单开门)"} · RAL7035`,"台",1,`按元器件真实尺寸核算 (空间占用约 ${t.utilizationPct}%，含散热与扩容余量)`),a("0. 电控柜体与温控散热","柜体散热与过滤风扇组",t.coolingAdvice,"套",1,`柜内预计总发热量 ≈ ${t.heatLoadW} W`),a("0. 电控柜体与温控散热","DIN 35mm 钢制导轨","TS35×7.5 标准安装导轨","米",t.dinRailMeters,`共 ${t.rowCount} 排安装导轨`),a("0. 电控柜体与温控散热","PVC 阻燃开孔行线槽","40×60mm 工业灰行线槽 (含槽盖)","米",t.ductMeters,"横竖走线槽汇总(含15%裁剪余量)"),e.mainBreakerRating>0&&a("1. 断路器与保护","总进线断路器 (主开关)",`${e.mainBreakerLabel} (分断能力 ≥10kA)`,"台",1,"主电源进线总保护");let l=0,c=0;const h=new Map,f=(d,p,v)=>{h.has(d)||h.set(d,{m:0,notes:new Set}),h.get(d).m+=p,v&&h.get(d).notes.add(v)};if(e.mainWire){const d=Math.ceil((Number(s.mainLen)||15)*1.15/5)*5;a("6. 电缆与电线","主进线电源电缆",e.mainCableSpec,"米",d,"主电源进线(含15%余量)")}let u=!1;for(const{item:d,m:p}of e.rows){const v=d.voltage==="3P380"?"三相380V":d.voltage==="1P220"?"单相220V":"直流24V",m=d.unit==="A"?`${d.val}A`:`${d.val}${d.unit}`;if(p.breaker){const b=d.voltage==="DC24"?1:p.qty,_=p.breaker.isRcbo?"漏电保护断路器 (RCBO)":p.breaker.frame==="MCB"?"微型断路器 (MCB)":"塑壳断路器 (MCCB)";a("1. 断路器与保护",_,p.breaker.label,"台",b,d.name)}if(p.contactor&&a("2. 接触器与继电器","交流接触器 (KM)",`${p.contactor.poles} 额定${p.contactor.rating}A / 线圈${s.coil}`,"台",p.qty,d.name),d.type==="contactor"&&a("2. 接触器与继电器","交流接触器 (独立控制)",`线圈${d.voltage==="DC24"?"DC24V":"AC220V"} (功耗${m})`,"台",p.qty,d.name),p.thermalRelay&&a("1. 断路器与保护","热过载继电器 (FR)",`整定范围 ${p.thermalRelay.range}`,"台",p.qty,d.name),p.ssr&&a("2. 接触器与继电器","固态继电器 (SSR+铝散热器)",`${p.ssr.type} 额定${p.ssr.rating}A (DC控AC)`,"套",p.qty,d.name),d.type==="relay"&&a("2. 接触器与继电器","中间继电器 (含导轨底座)",`线圈${d.voltage==="DC24"?"DC24V":"AC220V"} 2开2闭`,"套",p.qty,d.name),p.kaRelay&&a("2. 接触器与继电器","中间继电器 (含导轨底座)",`线圈${s.coil} 2开2闭 (驱动电磁阀)`,"套",p.qty,d.name),p.wm.hasVFD||d.type==="vfd"){const b=d.voltage==="3P380"?"三相380V进 / 三相380V U/V/W出":"单相220V进 / 三相220V U/V/W出";a("3. 驱动器与控制器","变频器 (VFD)",`${b} · 适配功率 ${m}`,"台",p.qty,d.name)}if(p.wm.hasServo||d.type==="servo"){const b=d.voltage==="3P380"?"三相380V进 / 三相380V U/V/W出":"单相220V进 / 三相220V U/V/W出";a("3. 驱动器与控制器","伺服驱动器 (SRV)",`${b} · 额定功率 ${m}`,"台",p.qty,d.name),a("4. 负载与执行器件","伺服电机 (含动力线+编码器线)",`三相${d.voltage==="3P380"?"380V":"220V"} · ${m}`,"台",p.qty,d.name)}if(d.type==="motor"){const b=d.voltage==="1P220"&&p.wm.hasVFD?"三相220V(Δ接法)":v;a("4. 负载与执行器件","异步电机 / 动力电机",`${b} · 铭牌功率 ${m}`,"台",p.qty,d.name)}else d.type==="robot"?a("4. 负载与执行器件","工业机器人系统 (控制柜+本体)",`${v} · ${m}`,"台",p.qty,d.name):d.type==="heater"?a("4. 负载与执行器件","加热器 / 加热管",`${v} · ${m}`,"套",p.qty,d.name):d.type==="psu"?a("3. 驱动器与控制器","DC24V 开关电源 (PSU)",`输入${v} / 输出DC24V ${m}`,"台",p.qty,d.name):d.type==="plc"?(u=!0,a("3. 驱动器与控制器",`${o.brandZh} PLC 主机`,`${o.model} · ${o.nameZh} (${o.widthMm}×${o.heightMm}×${o.depthMm}mm)`,"台",p.qty,d.name),a("3. 驱动器与控制器","柜门 HMI 触摸屏",`${o.hmiNameZh} (${o.hmiModel})`,"台",1,"柜门嵌入安装")):d.type==="photoelectric"?a("5. 传感器与现场器件","光电开关",`DC24V 三线制 NPN/PNP (${m})`,"个",p.qty,d.name):d.type==="magnetic"?a("5. 传感器与现场器件","气缸磁性开关",`DC24V 电子/磁簧式 (${m})`,"个",p.qty,d.name):d.type==="valve"?a("5. 传感器与现场器件","气动电磁阀",`线圈${v} (${m})`,"个",p.qty,d.name):d.type==="aux"?a("4. 负载与执行器件","照明 / 散热 / 维修插座",`${v} · ${m}`,"套",p.qty,d.name):d.type==="custom"&&a("4. 负载与执行器件",d.name,`${v} · ${m}`,"台",p.qty,"自定义设备");const g=d.voltage==="3P380"?4:d.voltage==="1P220"?3:2;if(d.voltage!=="DC24")l+=g*p.qty,f(`BVR/RVV 铜芯导线 ${p.wire.size} mm² (动力线)`,p.len*(d.voltage==="3P380"?3:2)*p.qty*(p.wire.runs||1),d.name),f(`BVR 黄绿双色接地线 ${p.wire.pe} mm² (PE)`,p.len*p.qty,d.name);else{c+=3*p.qty;const b=p.wire.size<=.5?`RVVP 屏蔽控制线 ${p.wire.size} mm² (信号)`:`BVR 24V直流控制线 ${p.wire.size} mm²`;f(b,p.len*2*p.qty,d.name)}}if(u||a("3. 驱动器与控制器",`${o.brandZh} PLC 主机`,`${o.model} · ${o.nameZh}`,"台",1,"已选主控品牌"),e.dcDemandW>0&&e.psuRatedW===0&&a("3. 驱动器与控制器","DC24V 开关电源 (系统自动推荐)",`输入AC220V / 输出DC24V ≥${e.recommendedPsuW}W`,"台",1,"满足已选24V控制与传感器负载"),a("5. 传感器与现场器件","柜门控制按钮/急停/旋钮/三色指示灯套件","启动(绿NO)+停止(红NC)+复位(蓝NO)+急停(自锁NC)+手自动旋钮+运行/故障/就绪灯","套",1,"标配柜门操作面板"),n&&n.length>0){const d=new Map;for(const p of n)d.set(p.gauge,(d.get(p.gauge)??0)+(p.lengthMm??450)/1e3);for(const[p,v]of d.entries())a("6. 电缆与电线","柜内一次/二次配线 (3D实测核算)",`BVR 多股铜芯线 ${p}`,"米",Math.max(5,Math.ceil(v*1.2/5)*5),"基于3D线槽实际走线长度+20%余量")}for(const[d,p]of h.entries()){const v=Math.max(5,Math.ceil(p.m*1.15/5)*5);a("6. 电缆与电线","柜外敷设与支路电缆",d,"米",v,[...p.notes].slice(0,4).join("、"))}return l>0&&a("7. 端子与辅材","导轨式强电接线端子 X1","适用 1.5~6mm² 动力出线 (含端板/固定件)","位",Math.ceil(l*1.2),"动力出线端子排"),c>0&&a("7. 端子与辅材","信号与24V分配接线端子 X2","适用 0.5~1.5mm² (含短接排)","位",Math.ceil(c*1.2),"控制/传感器端子排"),a("7. 端子与辅材","PE 铜质接地汇流排","12孔铜排 (配绝缘支架)","根",1,"底板与柜门跨接接地"),[...r.values()].sort((d,p)=>d.cat.localeCompare(p.cat,"zh-CN"))}function xe(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _v(i,e,t,n,s,o){const r=i.config,a=Ro(r),l=Jt(r.plcProfileId),c=n.map((v,m)=>`<Row>
      <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${m+1}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(v.cat)}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(v.name)}</Data></Cell>
      <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${xe(v.spec)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(v.unit)}</Data></Cell>
      <Cell ss:StyleID="cNum"><Data ss:Type="Number">${v.qty}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${xe([...v.notes].join("；"))}</Data></Cell>
    </Row>`).join(""),h=e.rows.map(({item:v,m},g)=>{const b=v.voltage==="3P380"?"380V 3P":v.voltage==="1P220"?"220V 1P":"24V DC",_=[m.contactor?.label,m.thermalRelay?.label,m.ssr?.label,m.kaRelay?.label].filter(Boolean).join(" + ")||"-";return`<Row>
        <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${g+1}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(v.name)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(m.cat.name)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${b}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(m.wm.label)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(v.voltage==="3P380"?"3P":v.voltage==="DC24"?"DC":v.phase)}</Data></Cell>
        <Cell ss:StyleID="cNum"><Data ss:Type="Number">${m.qty}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.inputKw.toFixed(3)}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.demandKw.toFixed(3)}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.unitCurrentA.toFixed(2)}</Data></Cell>
        <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${xe(m.breaker?m.breaker.label:"共用24V电源")}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(_)}</Data></Cell>
        <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${m.wire.runs>1?m.wire.runs+"×":""}${m.wire.size} mm²</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.wire.vd.toFixed(2)}</Data></Cell>
      </Row>`}).join(""),f=s.map((v,m)=>`<Row>
      <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${m+1}</Data></Cell>
      <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${xe(v.wireNo)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(`${o.get(v.from.compId)??v.from.compId}:${v.from.termId}`)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(`${o.get(v.to.compId)??v.to.compId}:${v.to.termId}`)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${xe(v.gauge)}</Data></Cell>
      <Cell ss:StyleID="cNum"><Data ss:Type="Number">${v.lengthMm??0}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${xe(v.note??"")}</Data></Cell>
    </Row>`).join(""),u=`<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Font ss:FontName="Microsoft YaHei" ss:Size="10"/></Style>
  <Style ss:ID="cTitle"><Font ss:FontName="Microsoft YaHei" ss:Size="14" ss:Bold="1" ss:Color="#0B1F3A"/></Style>
  <Style ss:ID="cSub"><Font ss:FontName="Microsoft YaHei" ss:Size="9" ss:Color="#475569"/></Style>
  <Style ss:ID="cHead"><Font ss:FontName="Microsoft YaHei" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0369A1" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/></Style>
  <Style ss:ID="cText"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cCenter"><Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cNum"><Alignment ss:Horizontal="Right"/><NumberFormat ss:Format="0"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cDec"><Alignment ss:Horizontal="Right"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cHighlight"><Font ss:FontName="Microsoft YaHei" ss:Size="10" ss:Bold="1" ss:Color="#075985"/><Interior ss:Color="#E0F2FE" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center"/></Style>
 </Styles>
 <Worksheet ss:Name="1_完整采购BOM(含柜体尺寸)">
  <Table>
   <Column ss:Width="42"/><Column ss:Width="135"/><Column ss:Width="175"/><Column ss:Width="280"/><Column ss:Width="46"/><Column ss:Width="60"/><Column ss:Width="260"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">${xe(r.projectName)} - 电控柜采购与选型 BOM 清单</Data></Cell></Row>
   <Row><Cell ss:StyleID="cSub"><Data ss:Type="String">推荐购柜: ${xe(t.specLabel)} | 主控PLC: ${xe(l.brandZh)} ${xe(l.model)} | 总开关: ${xe(e.mainBreakerLabel)} | 主进线: ${xe(e.mainCableSpec)}</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">分类</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">元器件名称</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">规格型号与尺寸参数</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">单位</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">数量</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">用途/备注</Data></Cell>
   </Row>
   ${c}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="2_支路配电与功率核算">
  <Table>
   <Column ss:Width="34"/><Column ss:Width="150"/><Column ss:Width="90"/><Column ss:Width="68"/><Column ss:Width="175"/>
   <Column ss:Width="42"/><Column ss:Width="42"/><Column ss:Width="76"/><Column ss:Width="76"/><Column ss:Width="68"/>
   <Column ss:Width="110"/><Column ss:Width="150"/><Column ss:Width="76"/><Column ss:Width="60"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">支路配电明细 (Kt=${a.kt} × Kg=${a.kg} = ${a.total.toFixed(2)})</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">回路名称</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">类别</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">电压</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">接线方式</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">相序</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">数量</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">单台kW</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">计算kW</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">电流A</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">支路断路器</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">配套件</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">线径</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">压降%</Data></Cell>
   </Row>
   ${h}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="3_3D柜内实际接线表">
  <Table>
   <Column ss:Width="40"/><Column ss:Width="90"/><Column ss:Width="110"/><Column ss:Width="110"/><Column ss:Width="80"/><Column ss:Width="85"/><Column ss:Width="260"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">3D 电控柜实际接线表 (含线号与线槽实测长度 mm)</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">线号套管</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">起点端子</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">终点端子</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">线径规格</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">实测长度(mm)</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">回路说明</Data></Cell>
   </Row>
   ${f}
  </Table>
 </Worksheet>
</Workbook>`,d=new Blob(["\uFEFF"+u],{type:"application/vnd.ms-excel;charset=utf-8"}),p=document.createElement("a");p.href=URL.createObjectURL(d),p.download=`${(r.projectName||"电控柜一体方案").replace(/[\\/:*?"<>|]/g,"_")}.xls`,document.body.appendChild(p),p.click(),setTimeout(()=>{URL.revokeObjectURL(p.href),p.remove()},500)}const Cr=[{outerW:500,outerH:600,outerD:250,plateW:440,plateH:540,mountStyle:"wall",doubleDoor:!1},{outerW:600,outerH:700,outerD:300,plateW:530,plateH:630,mountStyle:"wall",doubleDoor:!1},{outerW:600,outerH:800,outerD:300,plateW:530,plateH:730,mountStyle:"wall",doubleDoor:!1},{outerW:700,outerH:900,outerD:300,plateW:630,plateH:830,mountStyle:"wall",doubleDoor:!1},{outerW:800,outerH:1e3,outerD:300,plateW:720,plateH:920,mountStyle:"wall",doubleDoor:!1},{outerW:800,outerH:1200,outerD:350,plateW:720,plateH:1120,mountStyle:"wall",doubleDoor:!1},{outerW:800,outerH:1600,outerD:500,plateW:700,plateH:1460,mountStyle:"floor",doubleDoor:!1},{outerW:800,outerH:1800,outerD:600,plateW:700,plateH:1660,mountStyle:"floor",doubleDoor:!1},{outerW:1e3,outerH:1800,outerD:600,plateW:900,plateH:1660,mountStyle:"floor",doubleDoor:!0},{outerW:1e3,outerH:2e3,outerD:600,plateW:900,plateH:1860,mountStyle:"floor",doubleDoor:!0},{outerW:1200,outerH:2e3,outerD:600,plateW:1100,plateH:1860,mountStyle:"floor",doubleDoor:!0}];function yv(i){return i<=1.5?"VFD-0.75kW":i<=4?"VFD-2.2kW":"VFD-7.5kW"}function bv(i){return i<=1.2?"SRV-0.75kW":"SRV-2.0kW"}function pc(i){return i<=150?"NDR-120-24":i<=300?"NDR-240-24":"NDR-480-24"}function xv(i,e){return i==="3P380"||e.startsWith("3P")?"iC65N-3P-C16A":i==="DC24"?"iC65N-1P-C6A":"iC65N-2P-C10A"}function fd(i,e,t=!1){const n=Jt(i.config.plcProfileId),s=[],o=[],r=[],a=[];let l=n.powerW+15,c=n.depthMm;s.push({tag:"QF0",model:"NSX100F",label:`总开关 ${e.mainBreakerLabel}`,mount:"plate",circuitMeta:{role:"main_breaker",wireGauge:`${e.mainWire?.size??4} mm²`,voltage:i.config.supply}});let h=1,f=1,u=1,d=1,p=1,v=1,m=0;for(const{item:_,m:y}of e.rows){const A=`${y.wire.size} mm²`,x=Math.min(y.qty,4);if(_.type==="psu"){const S=_.unit==="W"?_.val:_.val*1e3;for(let C=0;C<Math.min(y.qty,2);C++){s.push({tag:`QF${h++}`,model:"iC65N-2P-C10A",label:"电源空开",mount:"rail",circuitMeta:{sourceItemId:_.id,role:"psu_mcb",wireGauge:A,voltage:_.voltage,unitIdx:C}});const M=pc(S);s.push({tag:`PS${C+1}`,model:M,label:`DC24V ${Math.round(S)}W`,mount:"rail",circuitMeta:{sourceItemId:_.id,role:"psu",wireGauge:A,voltage:_.voltage,unitIdx:C}}),l+=S*.12}continue}if(_.type==="relay"){m+=y.qty,l+=y.qty*1.2;continue}if(y.kaRelay&&(m+=y.qty,l+=y.qty*1.2),_.voltage!=="DC24")for(let S=0;S<x;S++){if(y.breaker&&s.push({tag:`QF${h++}`,model:xv(_.voltage,y.breaker.poles),label:`${_.name.slice(0,6)}${y.qty>1?"#"+(S+1):""}`,mount:"rail",circuitMeta:{sourceItemId:_.id,role:"branch_mcb",wireGauge:A,voltage:_.voltage,unitIdx:S}}),y.contactor&&(r.push({tag:`KM${d++}`,model:"LC1D12BD",label:`${_.name.slice(0,6)}接触器`,mount:"rail",circuitMeta:{sourceItemId:_.id,role:"km",wireGauge:A,voltage:_.voltage,unitIdx:S}}),l+=7),y.thermalRelay&&(r.push({tag:`FR${p++}`,model:"LRD08",label:`${_.name.slice(0,6)}热继`,mount:"rail",circuitMeta:{sourceItemId:_.id,role:"fr",wireGauge:A,voltage:_.voltage,unitIdx:S}}),l+=4),y.wm.hasVFD||_.type==="vfd"){const C=yv(y.ratedKw);o.push({tag:`VFD${f++}`,model:C,label:`${y.ratedKw.toFixed(1)}kW 变频`,mount:"plate",circuitMeta:{sourceItemId:_.id,role:"vfd",wireGauge:A,voltage:_.voltage,unitIdx:S}}),l+=y.ratedKw*1e3*.035}if(y.wm.hasServo||_.type==="servo"){const C=bv(y.ratedKw);o.push({tag:`SRV${u++}`,model:C,label:`${y.ratedKw.toFixed(2)}kW 伺服`,mount:"plate",circuitMeta:{sourceItemId:_.id,role:"servo",wireGauge:A,voltage:_.voltage,unitIdx:S}}),l+=y.ratedKw*1e3*.045}y.ssr&&(o.push({tag:`SSR${v++}`,model:"SSR-40A",label:`${y.ssr.rating}A 固态`,mount:"rail",circuitMeta:{sourceItemId:_.id,role:"ssr",wireGauge:A,voltage:_.voltage,unitIdx:S}}),l+=y.unitCurrentA*1.5)}}if(!s.some(_=>_.circuitMeta?.role==="psu")){const _=Math.max(120,e.recommendedPsuW||240);s.push({tag:`QF${h++}`,model:"iC65N-2P-C10A",label:"电源空开",mount:"rail",circuitMeta:{role:"psu_mcb",wireGauge:"1.5 mm²",voltage:"1P220"}}),s.push({tag:"PS1",model:pc(_),label:`DC24V ${_}W`,mount:"rail",circuitMeta:{role:"psu",wireGauge:"1.5 mm²",voltage:"1P220"}}),l+=_*.12}s.push({tag:"QF_DC",model:"iC65N-1P-C6A",label:"DC24V 控制空开",mount:"rail",circuitMeta:{role:"dc_mcb",wireGauge:"1.5 mm²",voltage:"DC24"}}),(e.rows.some(_=>_.item.type==="plc")||!t)&&r.unshift({tag:"A1",model:n.model,label:`${n.brandZh.split(" ")[0]} PLC`,mount:"rail",circuitMeta:{role:"plc",wireGauge:"0.75 mm²",voltage:"DC24"}}),t||(r.some(_=>_.tag==="KM1")||r.push({tag:"KM1",model:"LC1D12BD",label:"主控接触器",mount:"rail",circuitMeta:{role:"km_default",wireGauge:"1.5 mm²",voltage:"3P380"}}),r.some(_=>_.tag==="FR1")||r.push({tag:"FR1",model:"LRD08",label:"热过载保护",mount:"rail",circuitMeta:{role:"fr_default",wireGauge:"0.75 mm²",voltage:"DC24"}}));const b=t?Math.min(6,Math.ceil(m/2)):Math.max(1,Math.min(4,Math.ceil(m/2)||1));for(let _=1;_<=b;_++)r.push({tag:`KA${_}`,model:"MY2N-GS-24VDC",label:_===1?"辅助继电器":`逻辑继电器${_}`,mount:"rail",circuitMeta:{role:"ka",wireGauge:"0.75 mm²",voltage:"DC24"}});a.push({tag:"X1",model:"UK-2.5B-10",label:"动力出线端子排",mount:"rail",circuitMeta:{role:"term_power",wireGauge:"2.5 mm²",voltage:i.config.supply}}),a.push({tag:"X2",model:"UK-2.5B-10",label:"24V/信号端子排",mount:"rail",circuitMeta:{role:"term_ctrl",wireGauge:"0.75 mm²",voltage:"DC24"}}),a.push({tag:"PE1",model:"PE-BAR-12",label:"PE 接地铜排",mount:"plate",circuitMeta:{role:"pe_bar",wireGauge:"2.5 mm²",voltage:"DC24"}});for(const _ of[s,o,r,a])for(const y of _){const A=ot(y.model);A&&A.depthMm>c&&(c=A.depthMm)}return{rowTopPower:s,rowDrives:o,rowControl:r,rowTerminals:a,heatLoadW:Math.round(l),maxDepthMm:c}}function pd(i,e=14){if(i.length===0)return{width:0,height:0};let t=0,n=0;return i.forEach((s,o)=>{const r=ot(s.model);t+=(r?.widthMm??50)+(o>0?e:0),n=Math.max(n,r?.heightMm??85)}),{width:t,height:n}}function Sv(i,e){const t=fd(i,e),n=[t.rowTopPower,t.rowDrives,t.rowControl,t.rowTerminals].filter(v=>v.length>0),s=n.map((v,m)=>{const g=v===t.rowDrives,b=pd(v,g?24:12),_=g?90:54;return{width:b.width,height:b.height+_}}),o=Math.max(420,Math.round(Math.max(...s.map(v=>v.width),340)+150)),r=Math.max(520,Math.round(s.reduce((v,m)=>v+m.height,0)+(n.length+1)*42+40)),a=Math.max(250,Math.round(t.maxDepthMm+95)),l=Cr.find(v=>v.plateW>=o&&v.plateH>=r&&v.outerD>=a)??Cr[Cr.length-1],c=o*r,h=l.plateW*l.plateH,f=Math.min(96,Math.max(28,Math.round(c/h*100))),u=t.heatLoadW<120?"自然对流散热（柜门上下配防尘百叶窗即可）":t.heatLoadW<350?"强制风冷（配 150×150mm 过滤风扇 1 组 + 出风百叶 1 组）":t.heatLoadW<700?"加强强制风冷（配 250×250mm 大风量过滤风扇 2 组 + 温控开关）":"建议配置柜顶/侧挂工业机柜空调（≥1000W 制冷量）",d=Number((n.length*(l.plateW-120)/1e3*1.15).toFixed(1)),p=Number((((n.length+1)*(l.plateW-60)+2*(l.plateH-60))/1e3*1.15).toFixed(1));return{mountStyle:l.mountStyle,mountStyleZh:l.mountStyle==="wall"?"壁挂式电控箱":"仿威图落地式电控柜",outerW:l.outerW,outerH:l.outerH,outerD:l.outerD,plateW:l.plateW,plateH:l.plateH,doubleDoor:l.doubleDoor,requiredPlateW:o,requiredPlateH:r,requiredDepth:a,utilizationPct:f,heatLoadW:t.heatLoadW,coolingAdvice:u,dinRailMeters:d,ductMeters:p,specLabel:`${l.outerW}×${l.outerH}×${l.outerD} mm (${l.mountStyle==="wall"?"壁挂":"落地"} · 内板 ${l.plateW}×${l.plateH})`,rowCount:n.length}}function mc(i,e,t,n={}){const s=n.autoWire!==!1,o=n.includeDoorControls!==!1,r=n.strictUserParts??!1,a=Jt(i.config.plcProfileId),l=fd(i,e,r),c=[l.rowTopPower,l.rowDrives,l.rowControl,l.rowTerminals].filter(k=>k.length>0),h=t.plateW,f=t.plateH,u=36,d=36,p=45,v=c.map(k=>{const K=k===l.rowDrives;return pd(k).height+(K?76:48)}),m=v.reduce((k,K)=>k+K,0),g=f-34,b=34,_=g-b,y=[{id:"VD_L",orientation:"v",x1:u,y1:b,x2:u,y2:g,width:d,depth:p},{id:"VD_R",orientation:"v",x1:h-u,y1:b,x2:h-u,y2:g,width:d,depth:p}],A=[],x=[];let S=g;y.push({id:"HD_0",orientation:"h",x1:u,y1:Math.round(S),x2:h-u,y2:Math.round(S),width:d,depth:p}),c.forEach((k,K)=>{const se=v[K]/m*_,le=Math.round(S-se/2);S-=se,y.push({id:`HD_${K+1}`,orientation:"h",x1:u,y1:Math.round(S),x2:h-u,y2:Math.round(S),width:d,depth:p}),A.push({id:`RAIL_${K+1}`,y:le,xStart:u+d*.8,xEnd:h-u-d*.8});const We=u+d+18,Re=h-u-d-18,Qe=Re-We,F=k.map(ke=>ot(ke.model)?.widthMm??50),pt=F.reduce((ke,Ae)=>ke+Ae,0),Ie=k.length>1?Math.min(28,Math.max(8,(Qe-pt)/(k.length-1))):0,Fe=pt+Ie*Math.max(0,k.length-1);let Ee=We+Math.max(0,(Qe-Fe)/2);k.forEach((ke,Ae)=>{const P=F[Ae],w=Math.round(Ee+P/2);Ee+=P+Ie;const X=ot(ke.model);x.push({id:`c_${ke.tag.toLowerCase()}`,tag:ke.tag,model:ke.model,x:Math.max(We+20,Math.min(Re-20,w)),y:le,mount:ke.mount,label:ke.label,state:X?.category==="mccb"||X?.category==="mcb"?{closed:!0}:X?.category==="psu"?{powered:!0}:X?.category==="plc"?{powered:!1,leds:{}}:{}})})});const C=[{id:"c_hmi",tag:"HMI1",model:a.hmiModel,x:Math.round(h*.5),y:Math.round(f*.76),mount:"door",label:a.hmiNameZh.slice(0,10),state:{powered:!1,leds:{}}},{id:"c_hl1",tag:"HL1",model:"AD16-22DS-G",x:Math.round(h*.22),y:Math.round(f*.5),mount:"door",label:"运行",state:{energized:!1}},{id:"c_hl2",tag:"HL2",model:"AD16-22DS-R",x:Math.round(h*.4),y:Math.round(f*.5),mount:"door",label:"故障",state:{energized:!1}},{id:"c_hl3",tag:"HL3",model:"AD16-22DS-Y",x:Math.round(h*.58),y:Math.round(f*.5),mount:"door",label:"就绪",state:{energized:!1}},{id:"c_sb0",tag:"SB0",model:"XB2-BS542",x:Math.round(h*.78),y:Math.round(f*.5),mount:"door",label:"急停",state:{latched:!1}},{id:"c_sb1",tag:"SB1",model:"XB2-BA31",x:Math.round(h*.22),y:Math.round(f*.36),mount:"door",label:"启动",state:{pressed:!1}},{id:"c_sb2",tag:"SB2",model:"XB2-BA42",x:Math.round(h*.4),y:Math.round(f*.36),mount:"door",label:"停止",state:{pressed:!1}},{id:"c_sb3",tag:"SB3",model:"XB2-BA61",x:Math.round(h*.58),y:Math.round(f*.36),mount:"door",label:"复位",state:{pressed:!1}},{id:"c_sa1",tag:"SA1",model:"XB2-BD21",x:Math.round(h*.78),y:Math.round(f*.36),mount:"door",label:"手动/自动",state:{position:1}}];o&&x.push(...C);const M=[],T=new Map(x.map(k=>[k.tag,k])),E=(k,K,se,le,We,Re,Qe,F)=>{const pt=T.get(K),Ie=T.get(le);if(!pt||!Ie)return;const Fe=ot(pt.model),Ee=ot(Ie.model);!Fe?.terminals.some(ke=>ke.id===se)||!Ee?.terminals.some(ke=>ke.id===We)||M.push({wireNo:k,fromTag:K,fromTerm:se,toTag:le,toTerm:We,color:Re,gauge:Qe,note:F})},N=l.rowTopPower.find(k=>k.circuitMeta?.role==="psu_mcb"),U=`${Math.min(6,Math.max(1.5,e.mainWire?.size??2.5))} mm²`;N&&(E("AC-L1","QF0","2",N.tag,"1","#1e293b",U,`总开关 L → ${N.tag}`),E("AC-N1","QF0","4",N.tag,"3","#0284c7",U,`总开关 N → ${N.tag}`),E("AC-L2",N.tag,"2","PS1","L","#1e293b","1.5 mm²",`${N.tag} → 开关电源 AC L`),E("AC-N2",N.tag,"4","PS1","N","#0284c7","1.5 mm²",`${N.tag} → 开关电源 AC N`)),E("PE-01","QF0","6","PE1","PE1","#16a34a","2.5 mm²","总进线 PE → PE 铜排"),E("PE-PS1","PE1","PE2","PS1","PE","#16a34a","1.5 mm²","PE 铜排 → 开关电源接地");let R=1,V=1;const B=l.rowTopPower.filter(k=>k.circuitMeta?.role==="branch_mcb");for(const k of B){const K=k.circuitMeta?.wireGauge??"1.5 mm²",se=k.model.includes("3P");E(`L1-${R}`,"QF0","2",k.tag,"1","#d97706",K,`主电源 L1 → ${k.tag}`),E(`L2-${R}`,"QF0","4",k.tag,"3","#059669",K,`主电源 L2/N → ${k.tag}`),se&&E(`L3-${R}`,"QF0","2",k.tag,"5","#dc2626",K,`主电源 L3 → ${k.tag}`);const le=l.rowDrives.find(We=>We.circuitMeta?.sourceItemId===k.circuitMeta?.sourceItemId&&We.circuitMeta?.unitIdx===k.circuitMeta?.unitIdx);le&&(le.model.startsWith("VFD")?(E(`P${R}-R`,k.tag,"2",le.tag,"R","#d97706",K,`${k.tag} → ${le.tag} R`),E(`P${R}-S`,k.tag,"4",le.tag,"S","#059669",K,`${k.tag} → ${le.tag} S`),se&&E(`P${R}-T`,k.tag,"6",le.tag,"T","#dc2626",K,`${k.tag} → ${le.tag} T`),E(`PE-${le.tag}`,"PE1","PE3",le.tag,"PE","#16a34a","1.5 mm²",`PE → ${le.tag}`),V<=8&&(E(`${le.tag}-U`,le.tag,"U","X1",`${V}A`,"#1e293b",K,`${le.tag} U → X1:${V}`),E(`${le.tag}-V`,le.tag,"V","X1",`${V+1}A`,"#1e293b",K,`${le.tag} V → X1:${V+1}`),V+=2)):le.model.startsWith("SRV")?(E(`P${R}-L1`,k.tag,"2",le.tag,"L1","#d97706",K,`${k.tag} → ${le.tag} L1`),E(`P${R}-L2`,k.tag,"4",le.tag,"L2","#059669",K,`${k.tag} → ${le.tag} L2`),V<=8&&(E(`${le.tag}-U`,le.tag,"U","X1",`${V}A`,"#4f46e5",K,`${le.tag} U → X1:${V}`),V+=1)):le.model.startsWith("SSR")&&(E(`P${R}-1`,k.tag,"2",le.tag,"1","#d97706",K,`${k.tag} → ${le.tag} 1`),E(`P${R}-3`,k.tag,"4",le.tag,"3","#059669",K,`${k.tag} → ${le.tag} 3`))),R++}for(const k of B){const K=k.circuitMeta?.wireGauge??"1.5 mm²",se=l.rowControl.find(le=>le.circuitMeta?.role==="km"&&le.circuitMeta?.sourceItemId===k.circuitMeta?.sourceItemId&&le.circuitMeta?.unitIdx===k.circuitMeta?.unitIdx);se&&(E(`KM-${se.tag}-1`,k.tag,"2",se.tag,"1L1","#d97706",K,`${k.tag} → ${se.tag} 1L1`),E(`KM-${se.tag}-3`,k.tag,"4",se.tag,"3L2","#059669",K,`${k.tag} → ${se.tag} 3L2`),k.model.includes("3P")&&E(`KM-${se.tag}-5`,k.tag,"6",se.tag,"5L3","#dc2626",K,`${k.tag} → ${se.tag} 5L3`),V<=8&&(E(`${se.tag}-T1`,se.tag,"2T1","X1",`${V}A`,"#1e293b",K,`${se.tag} 2T1 → X1:${V}`),E(`${se.tag}-T2`,se.tag,"4T2","X1",`${V+1}A`,"#1e293b",K,`${se.tag} 4T2 → X1:${V+1}`),V+=2))}const G=ot(a.model),H=G.plcPower?.pos??"L+",te=G.plcPower?.neg??"M",re=G.plcDiCom??"1M",D=G.plcDqPower??"3L+",O=k=>G.terminals.find(K=>K.plcAddr===`I0.${k}`)?.id??`I0.${k}`,ee=k=>G.terminals.find(K=>K.plcAddr===`Q0.${k}`)?.id??`Q0.${k}`;E("24V-0","PS1","+V1","QF_DC","1","#1d4ed8","1.5 mm²","DC24V+ → 直流空开 QF_DC"),E("24V-1","QF_DC","2","X2","1A","#1d4ed8","1.5 mm²","QF_DC → 24V+ 分配端子 X2:1"),E("24V-2","X2","1A","X2","2A","#1d4ed8","1.5 mm²","24V+ 短接排 X2:1-2"),E("24V-PLC","X2","1A","A1",H,"#1d4ed8","1.0 mm²",`24V+ → PLC ${H}`),E("24V-DQ","X2","2A","A1",D,"#1d4ed8","1.0 mm²",`24V+ → PLC 输出公共 ${D}`),E("0V-1","PS1","-V1","X2","3A","#38bdf8","1.5 mm²","DC0V → 0V 分配端子 X2:3"),E("0V-2","X2","3A","X2","4A","#38bdf8","1.5 mm²","0V 短接排 X2:3-4"),E("0V-PLC","X2","3A","A1",te,"#38bdf8","1.0 mm²",`0V → PLC ${te}`),E("0V-DI","X2","3A","A1",re,"#38bdf8","0.75 mm²",`0V → PLC 输入公共 ${re}`),G.terminals.some(k=>k.id==="3M")&&E("0V-DQ","X2","4A","A1","3M","#38bdf8","0.75 mm²","0V → PLC 3M"),E("24V-D1","X2","2B","SB1","3","#1d4ed8","0.75 mm²","24V+ → 柜门启动按钮 SB1"),E("24V-D2","SB1","3","SB2","1","#1d4ed8","0.75 mm²","24V+ → 停止按钮 SB2"),E("24V-D3","SB2","1","SB0","1","#1d4ed8","0.75 mm²","24V+ → 急停按钮 SB0"),E("24V-D4","SB0","1","SA1","3","#1d4ed8","0.75 mm²","24V+ → 手自动旋钮 SA1"),E("24V-D5","SA1","3","SB3","3","#1d4ed8","0.75 mm²","24V+ → 复位按钮 SB3"),E("DI-0","SB1","4","A1",O(0),"#2563eb","0.75 mm²",`启动按钮 NO → PLC ${O(0)}`),E("DI-1","SB2","2","A1",O(1),"#2563eb","0.75 mm²",`停止按钮 NC → PLC ${O(1)}`),E("DI-2","SB0","2","A1",O(2),"#ef4444","0.75 mm²",`急停按钮 NC → PLC ${O(2)}`),E("DI-3","SA1","4","A1",O(3),"#2563eb","0.75 mm²",`手自动旋钮 → PLC ${O(3)}`),E("DI-4","SB3","4","A1",O(4),"#2563eb","0.75 mm²",`故障复位 NO → PLC ${O(4)}`),E("24V-FB","X2","2A","KM1","13NO","#1d4ed8","0.75 mm²","24V+ → KM1 13NO"),E("03502","KM1","14NO","X2","5A","#f59e0b","0.75 mm²","KM1 反馈 → X2:5"),E("DI-5","X2","6A","A1",O(5),"#f59e0b","0.75 mm²",`运行反馈 X2:6 → PLC ${O(5)}`),E("24V-FR","X2","2A","FR1","95NC","#1d4ed8","0.75 mm²","24V+ → 热继 FR1 95NC"),E("DI-6","FR1","96NC","A1",O(6),"#ef4444","0.75 mm²",`热继正常 → PLC ${O(6)}`),E("DI-7","X2","7A","A1",O(7),"#8b5cf6","0.5 mm²",`现场传感器 SQ1 → PLC ${O(7)}`),E("05301","A1",ee(0),"KM1","A1","#2563eb","0.75 mm²",`PLC ${ee(0)} → KM1 线圈 A1`),E("0V-KM1","KM1","A2","X2","4A","#38bdf8","0.75 mm²","KM1 线圈 A2 → 0V"),E("05302","A1",ee(1),"KA1","A1","#2563eb","0.75 mm²",`PLC ${ee(1)} → KA1 线圈 A1`),E("0V-KA1","KA1","A2","X2","4A","#38bdf8","0.75 mm²","KA1 线圈 A2 → 0V"),E("DQ-2","A1",ee(2),"HL1","X1","#22c55e","0.75 mm²",`PLC ${ee(2)} → 绿色运行灯 HL1`),E("DQ-3","A1",ee(3),"HL2","X1","#ef4444","0.75 mm²",`PLC ${ee(3)} → 红色故障灯 HL2`),E("DQ-4","A1",ee(4),"HL3","X1","#f59e0b","0.75 mm²",`PLC ${ee(4)} → 黄色就绪灯 HL3`),E("0V-HL1","HL1","X2","X2","4B","#38bdf8","0.75 mm²","指示灯公共 0V → X2:4"),E("0V-HL2","HL2","X2","HL1","X2","#38bdf8","0.75 mm²","HL2 0V 串接"),E("0V-HL3","HL3","X2","HL2","X2","#38bdf8","0.75 mm²","HL3 0V 串接");const q={name:`${i.config.projectName} (${t.outerW}×${t.outerH}×${t.outerD}mm)`,plateWidth:h,plateHeight:f,depth:t.outerD,outerWidth:t.outerW,outerHeight:t.outerH,mountStyle:t.mountStyle,plcBrand:a.brand,plcModel:a.model,heatLoadW:t.heatLoadW,rails:A,ducts:y},Z=[{id:"fd_fbk",tag:"FBK_LINK",nameZh:`KM1 投运反馈回路 (X2:5↔X2:6 → ${O(5)})`,kind:"feedback_auto",compTag:"X2",termA:"5B",termB:"6B",linkedContactorTag:"KM1",faultOpen:!1,active:!0,description:"断开可测试 5 秒启动超时报警"},{id:"fd_sq1",tag:"SQ1",nameZh:`现场到位光电传感器 (X2:7 → ${O(7)})`,kind:"input_switch",compTag:"X2",termA:"2B",termB:"7B",active:!1,description:"自动模式 + 电机运行时触发 KA1 吸合"}],ae=s?vc(x,M):[];return{version:2,cabinet:q,components:x,wires:ae,referenceWires:M,fieldDevices:Z}}class Mv{builderType="motor";builderVoltage="3P380";builderWiring="vfd_ctrl";builderName=Qt.motor.defaultName;builderVal=Qt.motor.defaultVal;builderUnit="kW";builderQty=1;builderLen=12;syncPrefs={autoWire:!0,loadSampleProgram:!1,includeDoorControls:!0};render(e,t,n,s,o){const r=t.config,a=Jt(r.plcProfileId),l=Ro(r),c=Qt[this.builderType]||Qt.motor,h=ui[this.builderWiring]||ui.breaker_only,f=Object.entries(Qt).filter(([,v])=>v.group==="kit"),u=Object.entries(Qt).filter(([,v])=>v.group!=="kit"),d=Math.max(n.phaseA.L1,n.phaseA.L2,n.phaseA.L3,1),p={"3P380":"三相 380V 进线","1P220":"单相 220V 进线",DC24:"直流 24V 供电"};e.innerHTML=`
      <div class="pw-container">
        <!-- 5-Card KPI Strip including REAL Purchasable Cabinet Size! -->
        <div class="pw-kpi-grid">
          <div class="pw-kpi" style="--kpi-bar:#0ea5e9;">
            <div class="pw-kpi-top">
              <span>总计算功率 / 装机功率</span>
              <span class="badge on">${r.supply==="3P380"?"380V 三相五线":"220V 单相三线"}</span>
            </div>
            <div class="pw-kpi-val">${n.acDemandKw.toFixed(2)} kW</div>
            <div class="pw-kpi-sub">装机 ${n.acInstalledKw.toFixed(2)} kW · 视在 ${n.totalKva.toFixed(2)} kVA · cosφ ${n.avgPf.toFixed(2)}</div>
          </div>

          <div class="pw-kpi" style="--kpi-bar:#f59e0b;">
            <div class="pw-kpi-top">
              <span>推荐总断路器 (QF0)</span>
              <span class="badge warn">${n.mainFrame}</span>
            </div>
            <div class="pw-kpi-val">${xe(n.mainBreakerLabel)}</div>
            <div class="pw-kpi-sub">设计电流 ${n.designCurrentA.toFixed(1)} A (含 ${r.margin}% 裕量)</div>
          </div>

          <div class="pw-kpi" style="--kpi-bar:#10d9a0;">
            <div class="pw-kpi-top">
              <span>推荐主进线电缆</span>
              <span class="badge ${n.mainWire&&n.mainWire.vd<=r.vdLimit?"on":"err"}">压降 ${n.mainWire?n.mainWire.vd.toFixed(2):"--"}%</span>
            </div>
            <div class="pw-kpi-val" style="font-size:17px;">${xe(n.mainCableSpec)}</div>
            <div class="pw-kpi-sub">修正载流 ${n.mainWire?n.mainWire.iz.toFixed(1):"--"} A · 24V总负载 ${n.dcInstalledW.toFixed(0)}W (${n.dcCurrentA.toFixed(1)}A)</div>
          </div>

          <div class="pw-kpi pw-kpi-highlight" style="--kpi-bar:#a855f7;">
            <div class="pw-kpi-top">
              <span>🗄️ 推荐购买电控柜实际尺寸</span>
              <span class="badge on">${s.mountStyleZh}</span>
            </div>
            <div class="pw-kpi-val" style="color:#38bdf8;">${s.outerW}×${s.outerH}×${s.outerD} mm</div>
            <div class="pw-kpi-sub">
              <span>内底板 <b>${s.plateW}×${s.plateH} mm</b> · 占用 ${s.utilizationPct}% · 发热 ${s.heatLoadW}W</span>
            </div>
            <div class="row" style="margin-top:6px;gap:8px;flex-wrap:wrap;font-size:11px;color:#cbd5e1;">
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="pref-autowire" ${this.syncPrefs.autoWire?"checked":""} /> 自动布线</label>
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="pref-door" ${this.syncPrefs.includeDoorControls?"checked":""} /> 含柜门按钮</label>
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;" title="不勾选则按你选的器件纯硬件接线，无示例程序占用"><input type="checkbox" id="pref-sample-prog" ${this.syncPrefs.loadSampleProgram?"checked":""} /> 附带示例程序</label>
            </div>
            <button class="btn primary sm" id="pw-sync-3d-kpi" style="margin-top:6px;width:100%;">🚀 按此尺寸生成 3D 电控柜 →</button>
          </div>
        </div>

        <!-- Global Supply + Multi-Brand PLC + Templates -->
        <div class="section-card">
          <div class="section-title">
            <span>⚙️ 一、进电制式、PLC 品牌型号与柜内环境参数</span>
            <div class="row">
              <input class="input" id="pw-proj-name" value="${xe(r.projectName)}" style="width:220px;" placeholder="工程名称" />
              <select class="select" id="pw-tpl-select" style="width:270px;border-color:#0ea5e9;">
                <option value="">-- 一键载入典型多品牌电控柜案例 --</option>
                ${Object.entries(ba).map(([v,m])=>`<option value="${v}">${xe(m.projectName)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="pw-cfg-grid">
            <div class="field">
              <label>总进电制式</label>
              <select class="select" id="pw-supply">
                <option value="3P380" ${r.supply==="3P380"?"selected":""}>三相五线 380V (L1/L2/L3+N+PE)</option>
                <option value="1P220" ${r.supply==="1P220"?"selected":""}>单相三线 220V (L+N+PE)</option>
              </select>
            </div>
            <div class="field" style="grid-column: span 2;">
              <label>主控 PLC 品牌与型号 (西门子 / 三菱 / 汇川 · 3D外观与寻址同步)</label>
              <select class="select" id="pw-plc-profile" style="border-color:#10d9a0;">
                ${To.map(v=>`<option value="${v.id}" ${v.id===r.plcProfileId?"selected":""}>[${v.brandZh}] ${v.model} — ${v.nameZh} (${v.widthMm}×${v.heightMm}mm)</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label>控制线圈电压</label>
              <select class="select" id="pw-coil">
                <option value="DC24" ${r.coil==="DC24"?"selected":""}>DC 24V (推荐)</option>
                <option value="AC220" ${r.coil==="AC220"?"selected":""}>AC 220V</option>
              </select>
            </div>
            <div class="field">
              <label>绝缘与敷设方式</label>
              <div class="row">
                <select class="select" id="pw-ins">
                  <option value="PVC" ${r.insulation==="PVC"?"selected":""}>PVC 70°C</option>
                  <option value="XLPE" ${r.insulation==="XLPE"?"selected":""}>XLPE 90°C</option>
                </select>
                <select class="select" id="pw-method">
                  <option value="B1" ${r.method==="B1"?"selected":""}>B1 线槽</option>
                  <option value="C" ${r.method==="C"?"selected":""}>C 桥架</option>
                  <option value="E" ${r.method==="E"?"selected":""}>E 明敷</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>柜温 / 并列系数 Kg</label>
              <div class="row">
                <select class="select" id="pw-temp">
                  ${[25,30,35,40,45,50].map(v=>`<option value="${v}" ${r.temp===v?"selected":""}>${v}°C</option>`).join("")}
                </select>
                <select class="select" id="pw-kg">
                  ${[1,.8,.7,.65,.57].map(v=>`<option value="${v.toFixed(2)}" ${Math.abs(r.grouping-v)<.01?"selected":""}>Kg ${v.toFixed(2)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="field">
              <label>进线长(m) / 压降限值</label>
              <div class="row">
                <input class="input" type="number" id="pw-main-len" value="${r.mainLen}" min="1" max="500" />
                <select class="select" id="pw-vd">
                  <option value="3" ${r.vdLimit===3?"selected":""}>≤3%</option>
                  <option value="5" ${r.vdLimit===5?"selected":""}>≤5%</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>裕量(%) / Kx模式</label>
              <div class="row">
                <input class="input" type="number" id="pw-margin" value="${r.margin}" min="0" max="50" step="5" />
                <select class="select" id="pw-kx">
                  <option value="item" ${r.kxMode==="item"?"selected":""}>按项Kx</option>
                  <option value="full" ${r.kxMode==="full"?"selected":""}>100%满载</option>
                  <option value="global08" ${r.kxMode==="global08"?"selected":""}>统一0.8</option>
                </select>
              </div>
            </div>
          </div>
          <div class="section-sub" style="margin:8px 0 0;color:#7dd3fc;">
            🤖 当前主控：<b>${xe(a.brandZh)} ${xe(a.model)}</b>（配套门板 HMI：${xe(a.hmiNameZh)}）· ${xe(a.importHint)}
          </div>
        </div>

        <!-- Smart Component Builder -->
        <div class="section-card">
          <div class="section-title"><span>➕ 二、添加电控柜元器件（自动核算功率、配套空开/接触器/热继与真实 3D 物理尺寸）</span></div>
          <div style="margin-bottom:8px;">
            <div class="section-sub" style="margin-bottom:5px;">① 整套动力回路（1拖1，自动配齐空开+接触器/驱动器+电机与动力线）</div>
            <div class="pw-btn-strip">
              ${f.map(([v,m])=>`<button class="btn sm ${v===this.builderType?"primary":""}" data-btype="${v}">${m.icon} ${m.name}</button>`).join("")}
            </div>
          </div>
          <div style="margin-bottom:10px;">
            <div class="section-sub" style="margin-bottom:5px;">② 电源 / PLC / 传感器 / 控制单件</div>
            <div class="pw-btn-strip">
              ${u.map(([v,m])=>`<button class="btn sm ${v===this.builderType?"primary":""}" data-btype="${v}">${m.icon} ${m.name}</button>`).join("")}
            </div>
          </div>

          <div class="pw-builder-box">
            <div class="pw-builder-row">
              <div class="field"><label>回路名称</label><input class="input" id="b-name" value="${xe(this.builderName)}" /></div>
              <div class="field">
                <label>供电相数/电压</label>
                <select class="select" id="b-voltage">
                  ${c.voltages.map(v=>`<option value="${v}" ${v===this.builderVoltage?"selected":""}>${p[v]}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label>控制与接线方式</label>
                <select class="select" id="b-wiring">
                  ${c.wirings.map(v=>`<option value="${v}" ${v===this.builderWiring?"selected":""}>${ui[v].label}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label>铭牌功率/电流</label>
                <div class="row">
                  <input class="input" type="number" id="b-val" value="${this.builderVal}" step="0.05" min="0" />
                  <select class="select" id="b-unit" style="width:66px;">
                    <option value="kW" ${this.builderUnit==="kW"?"selected":""}>kW</option>
                    <option value="W" ${this.builderUnit==="W"?"selected":""}>W</option>
                    <option value="A" ${this.builderUnit==="A"?"selected":""}>A</option>
                  </select>
                </div>
              </div>
              <div class="field" style="max-width:86px;"><label>数量(${c.unitName})</label><input class="input" type="number" id="b-qty" value="${this.builderQty}" min="1" /></div>
              <div class="field" style="max-width:86px;"><label>距离(m)</label><input class="input" type="number" id="b-len" value="${this.builderLen}" min="1" /></div>
              <div class="field"><label>&nbsp;</label><button class="btn primary" id="b-add-btn" style="width:100%;">+ 加入清单</button></div>
            </div>

            <div class="pw-pills-row">
              <span class="section-sub" style="margin:0;">常用铭牌档位：</span>
              ${c.presets.map(v=>{const m=c.presetUnit||"kW";return`<button class="btn sm" data-pval="${v}" data-punit="${m}" style="height:22px;font-family:var(--font-mono);">${v}${m}</button>`}).join("")}
            </div>

            <div class="section-sub" style="margin:6px 0 0;">
              🔗 接线走向：${h.chain.map(v=>`<span class="badge on" style="margin-right:4px;">${v}</span>`).join(" → ")} · ${xe(c.tip)}
            </div>
          </div>
        </div>

        <!-- Circuit List Table -->
        <div class="section-card">
          <div class="section-title">
            <span>📋 三、已选元器件与支路配电明细 (${t.items.length} 项)</span>
            <div class="row">
              <button class="btn sm" id="pw-auto-bal">⚖️ 一键三相平衡</button>
              <button class="btn sm danger" id="pw-clear-all">🗑 清空清单</button>
              <button class="btn sm primary" id="pw-sync-3d-tbl">🚀 同步生成 3D 电柜</button>
            </div>
          </div>
          <div style="overflow-x:auto;">
            <table class="io-table pw-table">
              <thead>
                <tr>
                  <th>#</th><th>回路名称</th><th>类别</th><th>电压</th><th>控制与接线方式</th>
                  <th>相序</th><th>数量</th><th>铭牌容量</th><th>Kx</th><th>线长m</th>
                  <th>单台A</th><th>支路空开</th><th>配套件</th><th>支路线径/压降</th><th>操作</th>
                </tr>
              </thead>
              <tbody id="pw-circuit-tbody">
                ${n.rows.length===0?'<tr><td colspan="15" style="text-align:center;padding:24px;color:var(--text-2);">清单为空，请使用上方添加元器件或载入典型案例。</td></tr>':n.rows.map(({item:v,m},g)=>{const b=[m.contactor?.label,m.thermalRelay?.label,m.ssr?.label,m.kaRelay?.label,m.wm.hasVFD&&v.type==="motor"?`变频器×${m.qty}`:"",m.wm.hasServo||v.type==="servo"?`伺服×${m.qty}`:""].filter(Boolean).join(" + "),_=r.supply==="1P220"&&v.voltage==="3P380";return`
                          <tr data-cid="${v.id}">
                            <td>${g+1}</td>
                            <td>
                              <input class="input" data-field="name" value="${xe(v.name)}" style="height:24px;min-width:130px;font-family:inherit;" />
                              ${_?'<div style="color:#f87171;font-size:10px;">⛔ 单相进电不可带380V</div>':""}
                            </td>
                            <td><span class="badge off">${m.cat.name}</span></td>
                            <td>
                              <select class="select" data-field="voltage" style="height:24px;width:82px;">
                                ${m.cat.voltages.map(y=>`<option value="${y}" ${v.voltage===y?"selected":""}>${y==="3P380"?"380V 3P":y==="1P220"?"220V 1P":"24V DC"}</option>`).join("")}
                              </select>
                            </td>
                            <td>
                              <select class="select" data-field="wiring" style="height:24px;min-width:155px;font-family:inherit;">
                                ${m.cat.wirings.map(y=>`<option value="${y}" ${v.wiring===y?"selected":""}>${ui[y].label}</option>`).join("")}
                              </select>
                            </td>
                            <td>
                              <select class="select" data-field="phase" style="height:24px;width:54px;">
                                ${v.voltage==="3P380"?'<option value="3P" selected>3P</option>':v.voltage==="DC24"?'<option value="DC" selected>DC</option>':r.supply==="1P220"?'<option value="L1" selected>L1</option>':["L1","L2","L3"].map(y=>`<option value="${y}" ${v.phase===y?"selected":""}>${y}</option>`).join("")}
                              </select>
                            </td>
                            <td><input class="input" type="number" data-field="qty" value="${v.qty}" min="1" style="height:24px;width:48px;" /></td>
                            <td>
                              <div class="row" style="gap:3px;">
                                <input class="input" type="number" data-field="val" value="${v.val}" step="0.05" style="height:24px;width:58px;" />
                                <select class="select" data-field="unit" style="height:24px;width:46px;padding:0 2px;">
                                  <option value="kW" ${v.unit==="kW"?"selected":""}>kW</option>
                                  <option value="W" ${v.unit==="W"?"selected":""}>W</option>
                                  <option value="A" ${v.unit==="A"?"selected":""}>A</option>
                                </select>
                              </div>
                            </td>
                            <td><input class="input" type="number" data-field="kx" value="${v.kx}" step="0.05" min="0.1" max="1" style="height:24px;width:48px;" /></td>
                            <td><input class="input" type="number" data-field="len" value="${v.len}" min="1" style="height:24px;width:46px;" /></td>
                            <td>${m.unitCurrentA.toFixed(1)}A</td>
                            <td><span class="badge warn">${m.breaker?xe(m.breaker.label):"共用24V"}</span></td>
                            <td style="font-family:inherit;color:#cbd5e1;font-size:11px;">${xe(b||"-")}</td>
                            <td>
                              <span class="badge ${m.wire.vd<=r.vdLimit?"on":"err"}">${m.wire.runs>1?m.wire.runs+"×":""}${m.wire.size}mm²</span>
                              <span style="color:#94a3b8;font-size:10.5px;">${m.wire.vd.toFixed(1)}%</span>
                            </td>
                            <td>
                              <div class="row" style="gap:3px;">
                                <button class="btn sm" data-dup="${v.id}" title="复制一行" style="height:22px;padding:0 5px;">+</button>
                                <button class="btn sm danger" data-del="${v.id}" title="删除" style="height:22px;padding:0 5px;">✕</button>
                              </div>
                            </td>
                          </tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Bottom 2-Col Summary: 3-Phase Balance & Cabinet Size/Thermal Report -->
        <div class="pw-split-2">
          <div class="section-card">
            <div class="section-title">⚖️ 三相电流分布与降容保护配合校验</div>
            ${["L1","L2","L3"].map(v=>{const m=n.phaseA[v],g=Math.min(100,m/d*100),b=v==="L1"?"#f59e0b":v==="L2"?"#10d9a0":"#ef4444";return`<div class="pw-phase-row">
                  <span style="width:28px;font-family:var(--font-mono);font-weight:700;color:${b};">${v}</span>
                  <div class="pw-phase-track"><div style="width:${g.toFixed(1)}%;height:100%;background:${b};border-radius:6px;"></div></div>
                  <span style="width:110px;text-align:right;font-family:var(--font-mono);font-size:11.5px;">${m.toFixed(1)}A / ${n.phaseKw[v].toFixed(2)}kW</span>
                </div>`}).join("")}
            <div class="section-sub" style="margin-top:8px;">
              • 不平衡度：<b>${n.unbalancePct.toFixed(1)}%</b> ${n.unbalancePct<=15?"(合格 ≤15%)":"(⚠ 建议点击“一键三相平衡”)"}<br/>
              • 降容系数：Kt(${l.kt}) × Kg(${l.kg}) = <b>${l.total.toFixed(2)}</b> · 保护配合 <code>Ib(${n.designCurrentA.toFixed(1)}A) ≤ In(${n.mainBreakerRating}A) ≤ Iz(${n.mainWire?n.mainWire.iz.toFixed(1):"--"}A)</code><br/>
              • 24V 直流总需求：<b>${n.dcDemandW.toFixed(0)} W</b>（含接触器/继电器线圈 ${n.extraKmCoilW.toFixed(0)}W），推荐 24V 电源 ≥ <b>${Math.max(120,n.recommendedPsuW)} W</b> ${n.psuDeficit?"⚠ 当前所选开关电源偏小！":"✅ 满足"}
            </div>
          </div>

          <div class="section-card" style="border-color:rgba(56,189,248,0.45);">
            <div class="section-title">📐 购买电控柜实际尺寸与散热核算报告</div>
            <div class="section-sub" style="line-height:1.7;color:var(--text-1);">
              • <b>推荐采购外柜尺寸</b>：<span style="color:#38bdf8;font-family:var(--font-mono);font-weight:700;">${s.outerW} × ${s.outerH} × ${s.outerD} mm</span>（${s.mountStyleZh}${s.doubleDoor?" · 双开门":" · 单开门"}）<br/>
              • <b>柜内安装底板尺寸</b>：<span style="color:#10d9a0;font-family:var(--font-mono);font-weight:700;">${s.plateW} × ${s.plateH} mm</span>（元件+线槽实需 ${s.requiredPlateW}×${s.requiredPlateH} mm，实需深 ${s.requiredDepth} mm）<br/>
              • <b>导轨与行线槽备料</b>：DIN35 导轨约 <b>${s.dinRailMeters} m</b>（${s.rowCount} 排） · PVC 40×60 行线槽约 <b>${s.ductMeters} m</b><br/>
              • <b>柜内发热与温控建议</b>：预计总发热约 <b>${s.heatLoadW} W</b> → ${xe(s.coolingAdvice)}
            </div>
            <button class="btn primary" id="pw-sync-3d-foot" style="width:100%;margin-top:6px;">🚀 一步到位：生成 1:1 真实尺寸 3D 柜体、器件与线槽布线 →</button>
          </div>
        </div>
      </div>
    `,this.bindEvents(e,t,o)}bindEvents(e,t,n){const s=t.config,o=(c,h)=>{const f=e.querySelector(`#${c}`);f&&f.addEventListener("change",()=>{h(f.value),n.onStateChange()})};o("pw-proj-name",c=>s.projectName=c),o("pw-supply",c=>s.supply=c),o("pw-plc-profile",c=>s.plcProfileId=c),o("pw-coil",c=>s.coil=c),o("pw-ins",c=>s.insulation=c),o("pw-method",c=>s.method=c),o("pw-temp",c=>s.temp=parseInt(c,10)||40),o("pw-kg",c=>s.grouping=parseFloat(c)||.8),o("pw-main-len",c=>s.mainLen=Math.max(1,parseFloat(c)||15)),o("pw-vd",c=>s.vdLimit=parseFloat(c)||3),o("pw-margin",c=>s.margin=Math.max(0,parseFloat(c)||0)),o("pw-kx",c=>s.kxMode=c),e.querySelector("#pw-tpl-select")?.addEventListener("change",c=>{const h=c.target.value;h&&n.onApplyTemplate(h)}),e.querySelector("#pref-autowire")?.addEventListener("change",c=>{this.syncPrefs.autoWire=c.target.checked}),e.querySelector("#pref-door")?.addEventListener("change",c=>{this.syncPrefs.includeDoorControls=c.target.checked}),e.querySelector("#pref-sample-prog")?.addEventListener("change",c=>{this.syncPrefs.loadSampleProgram=c.target.checked}),["#pw-sync-3d-kpi","#pw-sync-3d-tbl","#pw-sync-3d-foot"].forEach(c=>{const h=e.querySelector(c);h?.addEventListener("mousedown",f=>{f.preventDefault()}),h?.addEventListener("click",()=>n.onSyncTo3D(!0,{...this.syncPrefs}))}),e.querySelector("#pw-proj-name")?.addEventListener("input",c=>{s.projectName=c.target.value}),e.querySelector("#pw-main-len")?.addEventListener("input",c=>{s.mainLen=Math.max(1,parseFloat(c.target.value)||15)}),e.querySelector("#pw-margin")?.addEventListener("input",c=>{s.margin=Math.max(0,parseFloat(c.target.value)||0)}),e.querySelector("#pw-auto-bal")?.addEventListener("click",()=>n.onAutoBalance()),e.querySelector("#pw-clear-all")?.addEventListener("click",()=>n.onClearAll()),e.querySelectorAll("[data-btype]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.btype,f=Qt[h];f&&(this.builderType=h,this.builderName=f.defaultName,this.builderVoltage=s.supply==="1P220"&&f.voltages.includes("1P220")&&f.defaultVoltage==="3P380"?"1P220":f.defaultVoltage,this.builderWiring=f.defaultWiring,this.builderVal=f.defaultVal,this.builderUnit=f.defaultUnit,this.builderQty=h==="photoelectric"||h==="magnetic"?8:h==="valve"?6:1,this.builderLen=f.len,n.onStateChange())})});const r=()=>{this.builderName=e.querySelector("#b-name")?.value??this.builderName,this.builderVoltage=e.querySelector("#b-voltage")?.value??this.builderVoltage,this.builderWiring=e.querySelector("#b-wiring")?.value??this.builderWiring,this.builderVal=parseFloat(e.querySelector("#b-val")?.value)||0,this.builderUnit=e.querySelector("#b-unit")?.value??"kW",this.builderQty=Math.max(1,parseInt(e.querySelector("#b-qty")?.value,10)||1),this.builderLen=Math.max(1,parseFloat(e.querySelector("#b-len")?.value)||5)};e.querySelector("#b-wiring")?.addEventListener("change",()=>{r(),n.onStateChange()}),e.querySelector("#b-voltage")?.addEventListener("change",()=>{r(),n.onStateChange()}),e.querySelectorAll("[data-pval]").forEach(c=>{c.addEventListener("click",()=>{r(),this.builderVal=parseFloat(c.dataset.pval)||1,this.builderUnit=c.dataset.punit||"kW",n.onStateChange()})});const a=e.querySelector("#b-add-btn");a?.addEventListener("mousedown",c=>c.preventDefault()),a?.addEventListener("click",()=>{r(),n.onAddCircuit({type:this.builderType,name:this.builderName.trim()||Qt[this.builderType].defaultName,voltage:this.builderVoltage,wiring:this.builderWiring,val:this.builderVal,unit:this.builderUnit,qty:this.builderQty,len:this.builderLen})});const l=e.querySelector("#pw-circuit-tbody");l?.addEventListener("change",c=>{const h=c.target,f=h.dataset.field,u=h.closest("tr[data-cid]");!f||!u||n.onEditCircuit(parseInt(u.dataset.cid,10),f,h.value)}),l?.querySelectorAll("[data-del]").forEach(c=>{c.addEventListener("click",()=>n.onDeleteCircuit(parseInt(c.dataset.del,10)))}),l?.querySelectorAll("[data-dup]").forEach(c=>{c.addEventListener("click",()=>n.onDuplicateCircuit(parseInt(c.dataset.dup,10)))})}}function Tv(i,e){const t=i.config,n=Jt(t.plcProfileId);if(e.rows.length===0)return'<div style="padding:36px;text-align:center;color:#94a3b8;">请先在「① 配电选型与功率核算」中添加元器件，系统将自动绘制接线原理图。</div>';const s=e.rows.filter(y=>y.item.voltage!=="DC24"),o=e.rows.filter(y=>y.item.voltage==="DC24"),r=[];s.forEach(y=>{const{item:A,m:x}=y;if(!(x.qty>1&&["motor","servo","robot","vfd","heater","psu","custom"].includes(A.type)))r.push({...y,unitIdx:null,totalUnits:x.qty});else if(x.qty<=6)for(let C=1;C<=x.qty;C++)r.push({...y,unitIdx:C,totalUnits:x.qty});else r.push({...y,unitIdx:1,totalUnits:x.qty}),r.push({...y,unitIdx:2,totalUnits:x.qty}),r.push({isEllipsis:!0,label:`… 同构独立回路 共${x.qty}套`,sub:"每套均为1空开+1控+1负载"}),r.push({...y,unitIdx:x.qty,totalUnits:x.qty})}),o.length>0&&e.psuRatedW===0&&r.push({isVirtualPsu:!0,unitIdx:null,totalUnits:1,item:{name:"DC24V开关电源(推荐)",voltage:"1P220",phase:"L1",qty:1,val:e.recommendedPsuW,unit:"W",type:"psu"},m:{wm:ui.breaker_only,breaker:Oa(e.recommendedPsuW/.88/(220*.8),"control","1P220","breaker_only"),wire:{size:1.5}}});const a=178,l=Math.max(r.length,o.length,4),c=Math.max(960,l*a+100),h=o.length>0,f=h?630:455;let u=`<svg id="svg-wiring" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c} ${f}" width="${c}" height="${f}" style="background:#ffffff;font-family:'Microsoft YaHei',sans-serif;border-radius:6px;">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>`;u+=`<text x="20" y="26" font-size="15" font-weight="700" fill="#0f172a">${xe(t.projectName)} — 电气主回路与控制接线示意图 (1拖1展开)</text>`,u+=`<text x="20" y="44" font-size="11.5" fill="#64748b">进线: ${t.supply==="3P380"?"三相五线 380V":"单相三线 220V"} | 主控PLC: ${xe(n.brandZh)} ${xe(n.model)} | 总开关: ${xe(e.mainBreakerLabel)} | 主进线: ${xe(e.mainCableSpec)}</text>`;const d=128;u+='<rect x="20" y="60" width="175" height="44" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>',u+=`<text x="107" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">${t.supply==="3P380"?"厂区三相进线 380V":"厂区单相进线 220V"}</text>`,u+=`<text x="107" y="96" text-anchor="middle" font-size="10.5" fill="#475569">${xe(e.mainCableSpec)}</text>`,u+='<line x1="195" y1="82" x2="242" y2="82" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arr)"/>',u+='<rect x="246" y="58" width="190" height="48" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>',u+='<text x="341" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">QF0 总断路器</text>',u+=`<text x="341" y="96" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#92400e">${xe(e.mainBreakerLabel)}</text>`,u+=`<line x1="341" y1="106" x2="341" y2="${d}" stroke="#0f172a" stroke-width="2.5"/>`;const p=c-26;(t.supply==="3P380"?[{y:d,color:"#d97706",lbl:"L1",dash:""},{y:d+10,color:"#059669",lbl:"L2",dash:""},{y:d+20,color:"#dc2626",lbl:"L3",dash:""},{y:d+30,color:"#0284c7",lbl:"N",dash:""},{y:d+40,color:"#16a34a",lbl:"PE",dash:"6,3"}]:[{y:d,color:"#d97706",lbl:"L",dash:""},{y:d+14,color:"#0284c7",lbl:"N",dash:""},{y:d+28,color:"#16a34a",lbl:"PE",dash:"6,3"}]).forEach(y=>{u+=`<line x1="46" y1="${y.y}" x2="${p}" y2="${y.y}" stroke="${y.color}" stroke-width="2.2" ${y.dash?`stroke-dasharray="${y.dash}"`:""}/>`,u+=`<text x="22" y="${y.y+4}" font-size="10.5" font-weight="700" font-family="monospace" fill="${y.color}">${y.lbl}</text>`});const m=t.supply==="3P380"?d+40:d+28;let g=null,b=null,_=0;if(r.forEach((y,A)=>{const x=118+A*a;if(y.isEllipsis){u+=`<rect x="${x-72}" y="${m+95}" width="144" height="60" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="5,3"/>`,u+=`<text x="${x}" y="${m+120}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${xe(y.label)}</text>`,u+=`<text x="${x}" y="${m+140}" text-anchor="middle" font-size="9.5" fill="#64748b">${xe(y.sub)}</text>`;return}_++;const{item:S,m:C,isVirtualPsu:M,unitIdx:T}=y,E=S.voltage==="3P380"?"#334155":S.phase==="L2"?"#059669":S.phase==="L3"?"#dc2626":"#d97706",N=S.voltage==="3P380"?d+10:t.supply==="1P220"?d:S.phase==="L2"?d+10:S.phase==="L3"?d+20:d,U=S.voltage==="3P380"?`L1/L2/L3 ${C.wire.size}mm²`:`${t.supply==="1P220"?"L/N":S.phase+"/N"} ${C.wire.size}mm²`;u+=`<circle cx="${x}" cy="${N}" r="4" fill="${E}"/>`,u+=`<line x1="${x}" y1="${N}" x2="${x}" y2="${m+32}" stroke="${E}" stroke-width="2"/>`,u+=`<text x="${x+5}" y="${m+20}" font-size="9.5" font-family="monospace" fill="#475569">${U}</text>`;let R=m+32;const V=152,B=T?` #${T}`:"";C.breaker&&(u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="34" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>`,u+=`<text x="${x}" y="${R+14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">QF${_} ${xe(C.breaker.label)}</text>`,u+=`<text x="${x}" y="${R+28}" text-anchor="middle" font-size="9.5" fill="#64748b">独立支路空开 · ${C.wire.size}mm²</text>`,R+=34,u+=`<line x1="${x}" y1="${R}" x2="${x}" y2="${R+16}" stroke="#475569" stroke-width="1.6"/>`,R+=16),C.contactor&&(u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="30" rx="5" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>`,u+=`<text x="${x}" y="${R+13}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">${xe(C.contactor.label)}${B}</text>`,u+=`<text x="${x}" y="${R+25}" text-anchor="middle" font-size="9.5" fill="#64748b">线圈 ${t.coil}</text>`,R+=30,u+=`<line x1="${x}" y1="${R}" x2="${x}" y2="${R+16}" stroke="#475569" stroke-width="1.6"/>`,R+=16),C.thermalRelay&&(u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="26" rx="5" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>`,u+=`<text x="${x}" y="${R+17}" text-anchor="middle" font-size="10" font-weight="700" fill="#a16207">${xe(C.thermalRelay.label)}</text>`,R+=26,u+=`<line x1="${x}" y1="${R}" x2="${x}" y2="${R+18}" stroke="#475569" stroke-width="1.6"/>`,R+=18),C.ssr&&(u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="28" rx="5" fill="#fdf4ff" stroke="#a21caf" stroke-width="1.3"/>`,u+=`<text x="${x}" y="${R+18}" text-anchor="middle" font-size="10" font-weight="700" fill="#86198f">${xe(C.ssr.label)}</text>`,R+=28,u+=`<line x1="${x}" y1="${R}" x2="${x}" y2="${R+18}" stroke="#475569" stroke-width="1.6"/>`,R+=18);const G=C.wm.hasVFD||S.type==="vfd",H=C.wm.hasServo||S.type==="servo";if(G){u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="36" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>`,u+=`<text x="${x}" y="${R+15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">变频器 VFD${B}</text>`,u+=`<text x="${x}" y="${R+29}" text-anchor="middle" font-size="9.2" fill="#475569">${S.voltage==="3P380"?"进:380V 3P":"进:220V单相"} ${S.val}${S.unit}</text>`,R+=36,u+=`<line x1="${x}" y1="${R}" x2="${x}" y2="${R+34}" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>`;const D=S.voltage==="3P380"?"U/V/W+PE (三相380V)":"U/V/W+PE (三相220V Δ)";u+=`<rect x="${x-62}" y="${R+7}" width="124" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7"/>`,u+=`<text x="${x}" y="${R+18}" text-anchor="middle" font-size="8.8" font-family="monospace" font-weight="700" fill="#047857">${D}</text>`,R+=34}if(H){u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="36" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>`,u+=`<text x="${x}" y="${R+15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4338ca">伺服驱动器 SRV${B}</text>`,u+=`<text x="${x}" y="${R+29}" text-anchor="middle" font-size="9.2" fill="#475569">${S.voltage==="3P380"?"进:380V 3P":"进:220V 1P"} · ${S.val}${S.unit}</text>`,R+=36,u+=`<line x1="${x-10}" y1="${R}" x2="${x-10}" y2="${R+36}" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>`,u+=`<line x1="${x+16}" y1="${R}" x2="${x+16}" y2="${R+36}" stroke="#6366f1" stroke-width="1.4" stroke-dasharray="3,2"/>`;const D=S.voltage==="3P380"?"U/V/W(380V)+编码器":"U/V/W(三相220V)+编码器";u+=`<rect x="${x-66}" y="${R+8}" width="132" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7"/>`,u+=`<text x="${x}" y="${R+19}" text-anchor="middle" font-size="8.6" font-family="monospace" font-weight="700" fill="#047857">${D}</text>`,R+=36}const te=S.type==="psu"||M,re=(S.name.length>10?S.name.slice(0,10)+"…":S.name)+B;u+=`<rect x="${x-V/2}" y="${R}" width="${V}" height="44" rx="7" fill="${te?"#ecfeff":"#f8fafc"}" stroke="${te?"#0891b2":"#334155"}" stroke-width="1.6"/>`,u+=`<text x="${x}" y="${R+18}" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f172a">${xe(re)}</text>`,u+=`<text x="${x}" y="${R+34}" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${S.val}${S.unit} | ${C.wire.size}mm²</text>`,te&&g===null&&(g=x,b=R+44)}),h){const A=g||118;b&&(u+=`<line x1="${A}" y1="${b}" x2="${A}" y2="468" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arr)"/>`),u+=`<line x1="56" y1="468" x2="${c-26}" y2="468" stroke="#4f46e5" stroke-width="2.5"/>`,u+=`<line x1="56" y1="478" x2="${c-26}" y2="478" stroke="#64748b" stroke-width="2" stroke-dasharray="5,3"/>`,u+='<text x="16" y="472" font-size="10.5" font-weight="700" font-family="monospace" fill="#4f46e5">+24V</text>',u+='<text x="20" y="482" font-size="10.5" font-weight="700" font-family="monospace" fill="#64748b">0V</text>';const x=Math.min(185,(c-100)/Math.max(o.length,1));o.forEach(({item:S,m:C},M)=>{const T=118+M*x;u+=`<circle cx="${T}" cy="468" r="3.5" fill="#4f46e5"/>`,u+=`<line x1="${T}" y1="468" x2="${T}" y2="500" stroke="#4f46e5" stroke-width="1.6"/>`;const E=C.kaRelay?`PLC DO → KA×${C.qty}`:C.breaker?`DC空开 ${C.breaker.rating}A`:"端子排分线 X2";u+=`<rect x="${T-66}" y="500" width="132" height="24" rx="4" fill="#eef2ff" stroke="#6366f1" stroke-width="1.2"/>`,u+=`<text x="${T}" y="516" text-anchor="middle" font-size="9.8" font-weight="700" fill="#4338ca">${xe(E)}</text>`,u+=`<line x1="${T}" y1="524" x2="${T}" y2="540" stroke="#4f46e5" stroke-width="1.5"/>`;const N=S.name.length>10?S.name.slice(0,10)+"…":S.name;u+=`<rect x="${T-70}" y="540" width="140" height="46" rx="6" fill="#f8fafc" stroke="#4f46e5" stroke-width="1.4"/>`,u+=`<text x="${T}" y="559" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${xe(N)}</text>`,u+=`<text x="${T}" y="575" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${S.qty}个 · ${C.totalCurrentA.toFixed(2)}A · ${C.wire.size}mm²</text>`})}return u+="</svg>",u}function Cv(i,e,t){const n=Jt(i.config.plcProfileId),s=980,o=610,r=e.rows.filter(b=>b.m.wm.hasVFD||b.item.type==="vfd"),a=e.rows.filter(b=>b.m.wm.hasServo||b.item.type==="servo"),l=e.rows.filter(b=>b.m.contactor||b.item.type==="contactor"),c=e.rows.filter(b=>b.item.type==="relay"),h=e.rows.filter(b=>b.item.type==="psu"),f=e.rows.filter(b=>b.m.breaker).reduce((b,_)=>b+(_.item.voltage==="DC24"?1:_.m.qty),0);let u=`<svg id="svg-layout" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" width="${s}" height="${o}" style="background:#ffffff;font-family:'Microsoft YaHei',sans-serif;border-radius:6px;">`;u+=`<text x="${s/2}" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">◄———— 推荐购买外柜宽 ${t.outerW} mm · 内安装底板宽 ${t.plateW} mm ————►</text>`,u+=`<rect x="46" y="30" width="${s-92}" height="${o-56}" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>`,u+=`<rect x="60" y="44" width="${s-120}" height="${o-84}" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>`,u+=`<text x="74" y="65" font-size="13" font-weight="700" fill="#0f172a">真实尺寸安装底板布局 (${t.outerW}×${t.outerH}×${t.outerD}mm ${t.mountStyleZh} · 散热 ${t.heatLoadW}W)</text>`,u+=`<text x="${s-74}" y="65" text-anchor="end" font-size="11" fill="#64748b">内板 ${t.plateW}×${t.plateH}mm · 占用率 ${t.utilizationPct}%</text>`;const d=(b,_,y,A,x)=>{u+=`<rect x="${b}" y="${_}" width="${y}" height="${A}" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>`,x&&(u+=`<text x="${b+y/2}" y="${_+A/2+4}" text-anchor="middle" font-size="9.5" fill="#475569">${x}</text>`)};d(496,94,18,336,""),d(72,76,s-144,18,"顶部主行线槽 (40×60mm)"),d(72,200,s-144,18,"中上横行线槽 (强电与控制分槽)"),d(72,430,s-144,20,"底部主横行线槽 (60×80mm)"),u+='<rect x="80" y="102" width="125" height="88" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>',u+='<text x="142" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">QF0 主断路器</text>',u+=`<text x="142" y="149" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#92400e">${xe(e.mainBreakerLabel)}</text>`,u+=`<text x="142" y="170" text-anchor="middle" font-size="9.5" fill="#78716c">${xe(e.mainCableSpec)}</text>`,u+='<rect x="218" y="102" width="268" height="88" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>',u+=`<text x="352" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">支路断路器排 (共 ${Math.max(1,f)} 台)</text>`,u+='<text x="352" y="154" text-anchor="middle" font-size="10" fill="#64748b">3P / 2P / 1P DIN35 导轨安装</text>';const p=h.length>0?`${e.psuRatedW}W DC24V`:`推荐 ≥${Math.max(120,e.recommendedPsuW)}W`;u+='<rect x="526" y="102" width="148" height="88" rx="5" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>',u+='<text x="600" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e7490">DC24V 开关电源</text>',u+=`<text x="600" y="152" text-anchor="middle" font-size="11" font-family="monospace" fill="#155e75">${p}</text>`,u+='<rect x="686" y="102" width="214" height="88" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>',u+=`<text x="793" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">${xe(n.brandZh)} PLC 区</text>`,u+=`<text x="793" y="148" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#4338ca">${xe(n.model)}</text>`,u+=`<text x="793" y="168" text-anchor="middle" font-size="9.5" fill="#64748b">${n.widthMm}×${n.heightMm}×${n.depthMm}mm</text>`,u+='<rect x="80" y="228" width="406" height="192" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>',u+='<text x="92" y="248" font-size="11.5" font-weight="700" fill="#1d4ed8">动力驱动区 (变频器/伺服/SSR · 上下预留≥100mm散热)</text>';const v=[];if(r.forEach(b=>{for(let _=0;_<Math.min(b.m.qty,4);_++)v.push({t:"变频器",p:`${b.item.val}${b.item.unit}`,c:"#dbeafe",s:"#2563eb"})}),a.forEach(b=>{for(let _=0;_<Math.min(b.m.qty,4);_++)v.push({t:"伺服",p:`${b.item.val}${b.item.unit}`,c:"#e0e7ff",s:"#4f46e5"})}),v.length===0)u+='<text x="283" y="330" text-anchor="middle" font-size="12" fill="#64748b">（当前无变频/伺服，可作扩展空间）</text>';else{const b=v.slice(0,6),_=Math.min(58,376/b.length-8);b.forEach((y,A)=>{const x=94+A*(_+8);u+=`<rect x="${x}" y="268" width="${_}" height="130" rx="4" fill="${y.c}" stroke="${y.s}" stroke-width="1.5"/>`,u+=`<text x="${x+_/2}" y="320" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${y.t}</text>`,u+=`<text x="${x+_/2}" y="340" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${y.p}</text>`})}const m=Math.max(1,l.reduce((b,_)=>b+_.m.qty,0)),g=Math.max(1,c.reduce((b,_)=>b+_.m.qty,0));return u+='<rect x="526" y="228" width="374" height="90" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>',u+=`<text x="538" y="250" font-size="11.5" font-weight="700" fill="#15803d">交流接触器 KM & 热继 FR 区 (共 ${m} 台)</text>`,u+='<rect x="526" y="330" width="374" height="90" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>',u+=`<text x="538" y="352" font-size="11.5" font-weight="700" fill="#a16207">中间继电器排 KA (共 ${g} 组 · 线圈 ${i.config.coil})</text>`,u+='<rect x="80" y="462" width="340" height="84" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>',u+='<text x="250" y="494" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">X1 强电动力出线端子排</text>',u+='<text x="250" y="518" text-anchor="middle" font-size="10" fill="#64748b">U/V/W 动力电缆出口</text>',u+='<rect x="432" y="462" width="110" height="84" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>',u+='<text x="487" y="498" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">PE 接地铜排</text>',u+='<rect x="554" y="462" width="346" height="84" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>',u+='<text x="727" y="494" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">X2 24V 控制与传感器端子排</text>',u+='<text x="727" y="518" text-anchor="middle" font-size="10" fill="#4338ca">+24V / 0V / 光电 / 磁开 / 电磁阀</text>',u+=`<text x="22" y="${o/2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1" transform="rotate(-90 22 ${o/2})">外柜高 ${t.outerH} mm · 内板高 ${t.plateH} mm</text>`,u+="</svg>",u}function wv(i,e){const t=i.config,n=Gt.map(v=>({s:v.s,iz2:Dn(v,2,t).iz,iz3:Dn(v,3,t).iz})),s=960,o=220,r=48,a=16,l=22,c=36,h=Math.max(...n.map(v=>v.iz2),100),f=(s-r-a)/n.length,u=v=>l+(o-l-c)*(1-v/(h*1.12));let d="";for(let v=0;v<=4;v++){const m=h*1.12/4*v,g=u(m);d+=`<line x1="${r}" y1="${g}" x2="${s-a}" y2="${g}" stroke="#253650" stroke-dasharray="3,3"/>`,d+=`<text x="${r-6}" y="${g+3}" text-anchor="end" font-size="10" fill="#94a3b8" font-family="monospace">${Math.round(m)}A</text>`}let p="";return n.forEach((v,m)=>{const g=r+m*f+4,b=Math.max(6,(f-10)/2),_=o-c;p+=`<rect x="${g}" y="${u(v.iz2)}" width="${b}" height="${Math.max(1,_-u(v.iz2))}" rx="2" fill="${e===v.s?"#38bdf8":"#0284c7"}"><title>${v.s}mm² (2芯): ${v.iz2.toFixed(1)}A</title></rect>`,p+=`<rect x="${g+b+2}" y="${u(v.iz3)}" width="${b}" height="${Math.max(1,_-u(v.iz3))}" rx="2" fill="${e===v.s?"#34d399":"#059669"}"><title>${v.s}mm² (3芯): ${v.iz3.toFixed(1)}A</title></rect>`,p+=`<text x="${g+b}" y="${_+14}" text-anchor="middle" font-size="10" fill="#cbd5e1" font-family="monospace">${v.s}</text>`}),`<svg viewBox="0 0 ${s} ${o}" style="width:100%;min-width:620px;height:auto;display:block;">${d}<line x1="${r}" y1="${o-c}" x2="${s-a}" y2="${o-c}" stroke="#475569"/>${p}<rect x="${s-265}" y="3" width="11" height="9" rx="2" fill="#0284c7"/><text x="${s-250}" y="11" font-size="10.5" fill="#cbd5e1">2芯修正载流(220V/24V)</text><rect x="${s-120}" y="3" width="11" height="9" rx="2" fill="#059669"/><text x="${s-105}" y="11" font-size="10.5" fill="#cbd5e1">3芯修正载流(380V)</text></svg>`}function io(i,e,t){const n=document.getElementById(i);if(!n)return;const s=`<?xml version="1.0" encoding="UTF-8"?>
`+new XMLSerializer().serializeToString(n),o=(l,c)=>{const h=document.createElement("a");h.href=URL.createObjectURL(l),h.download=c,document.body.appendChild(h),h.click(),setTimeout(()=>{URL.revokeObjectURL(h.href),h.remove()},500)};if(!t){o(new Blob([s],{type:"image/svg+xml;charset=utf-8"}),`${e}.svg`);return}const r=new Image,a=URL.createObjectURL(new Blob([s],{type:"image/svg+xml;charset=utf-8"}));r.onload=()=>{const l=document.createElement("canvas"),c=n.viewBox.baseVal;l.width=(c.width||1e3)*2,l.height=(c.height||600)*2;const h=l.getContext("2d");h.fillStyle="#ffffff",h.fillRect(0,0,l.width,l.height),h.scale(2,2),h.drawImage(r,0,0),URL.revokeObjectURL(a),l.toBlob(f=>{f&&o(f,`${e}.png`)},"image/png")},r.src=a}function Ev(i,e,t,n){i.innerHTML=`
    <div class="pw-container">
      <div class="section-card">
        <div class="section-title">
          <span>🔀 一、电气主回路与 24V 控制接线示意图（自动展开 1 拖 1 回路）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-dl-w-svg">⬇ 导出 SVG</button>
            <button class="btn sm" id="btn-dl-w-png">🖼 导出高清 PNG</button>
          </div>
        </div>
        <div style="overflow-x:auto;padding:8px;background:#080d14;border-radius:6px;border:1px solid var(--border);">
          ${Tv(e,t)}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>🗄️ 二、真实尺寸电控柜安装底板布局图（外柜 ${n.outerW}×${n.outerH}×${n.outerD} mm · 内板 ${n.plateW}×${n.plateH} mm）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-dl-l-svg">⬇ 导出 SVG</button>
            <button class="btn sm" id="btn-dl-l-png">🖼 导出高清 PNG</button>
          </div>
        </div>
        <div style="overflow-x:auto;padding:8px;background:#080d14;border-radius:6px;border:1px solid var(--border);">
          ${Cv(e,t,n)}
        </div>
      </div>
    </div>
  `,i.querySelector("#btn-dl-w-svg")?.addEventListener("click",()=>io("svg-wiring","电控柜接线原理图",!1)),i.querySelector("#btn-dl-w-png")?.addEventListener("click",()=>io("svg-wiring","电控柜接线原理图",!0)),i.querySelector("#btn-dl-l-svg")?.addEventListener("click",()=>io("svg-layout","电控柜真实尺寸底板布局图",!1)),i.querySelector("#btn-dl-l-png")?.addEventListener("click",()=>io("svg-layout","电控柜真实尺寸底板布局图",!0))}function Av(i,e,t,n){let s="",o="",r=1;for(const a of e)a.cat!==o&&(s+=`<tr><td colspan="7" style="background:#132338;color:#38bdf8;font-weight:700;padding:7px 8px;">${xe(a.cat)}</td></tr>`,o=a.cat),s+=`
      <tr>
        <td>${r++}</td>
        <td style="color:#94a3b8;">${xe(a.cat.replace(/^\d+\.\s*/,""))}</td>
        <td style="font-weight:600;color:#f1f5f9;">${xe(a.name)}</td>
        <td style="color:#7dd3fc;">${xe(a.spec)}</td>
        <td>${xe(a.unit)}</td>
        <td style="font-weight:700;color:#10d9a0;">${a.qty}</td>
        <td style="font-family:inherit;color:#94a3b8;">${xe([...a.notes].join("；"))}</td>
      </tr>`;i.innerHTML=`
    <div class="pw-container">
      <div class="section-card">
        <div class="section-title">
          <span>📦 完整电控柜采购 BOM 清单（含推荐电控柜尺寸 ${t.outerW}×${t.outerH}×${t.outerD} mm、PLC、元器件与 3D 实测线缆）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-bom-xlsx">📊 导出 Excel 总表 (含BOM与3D接线表)</button>
            <button class="btn sm" id="btn-bom-copy">📋 复制 BOM 文本</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="io-table">
            <thead>
              <tr><th>序号</th><th>分类</th><th>名称</th><th>规格型号 / 实际尺寸参数</th><th>单位</th><th>数量</th><th>用途 / 对应回路</th></tr>
            </thead>
            <tbody>${s}</tbody>
          </table>
        </div>
      </div>
    </div>
  `,i.querySelector("#btn-bom-xlsx")?.addEventListener("click",n),i.querySelector("#btn-bom-copy")?.addEventListener("click",()=>{const a=["序号	分类	名称	规格参数	单位	数量	备注",...e.map((c,h)=>`${h+1}	${c.cat}	${c.name}	${c.spec}	${c.unit}	${c.qty}	${[...c.notes].join("；")}`)].join(`
`);navigator.clipboard?.writeText(a);const l=i.querySelector("#btn-bom-copy");l.textContent="✅ 已复制",setTimeout(()=>l.textContent="📋 复制 BOM 文本",2e3)})}class Iv{inType="kw";val=4;voltage="3P380";loadType="drive";pf=.85;len=15;revSize=4;revCores=3;revPf=.85;render(e,t){const n=t.config,s=Ro(n);let o=0;if(this.inType==="a")o=this.val;else{const m=this.inType==="w"?this.val/1e3:this.val;o=this.voltage==="3P380"?m*1e3/(Math.sqrt(3)*380*this.pf):this.voltage==="1P220"?m*1e3/(220*this.pf):m*1e3/24}const r=this.voltage==="DC24"?"dc24":this.loadType,a=Oa(o,r,this.voltage,r==="motor"?"dol_km_fr":r==="drive"?"vfd_ctrl":"breaker_only"),l=Co(o,a.rating,this.voltage,this.len,this.pf,ya[r]?.minWire??1.5,n),c=r==="motor"?dd(o,!1,this.voltage):null,h=Gt.find(m=>m.s===this.revSize)??Gt[5],f=Dn(h,this.revCores,n),u=[...vs].reverse().find(m=>m<=f.iz)||1,d=this.revCores===3?Math.sqrt(3)*380*f.iz*this.revPf/1e3:220*f.iz*this.revPf/1e3;e.innerHTML=`
      <div class="pw-container">
        <div class="pw-split-2">
          <div class="section-card">
            <div class="section-title">🔎 正向速算：输入功率/电流 → 选空开与线径</div>
            <div class="pw-cfg-grid" style="grid-template-columns:repeat(3,1fr);">
              <div class="field"><label>输入方式</label>
                <select class="select" id="qc-type">
                  <option value="kw" ${this.inType==="kw"?"selected":""}>功率 (kW)</option>
                  <option value="w" ${this.inType==="w"?"selected":""}>功率 (W)</option>
                  <option value="a" ${this.inType==="a"?"selected":""}>电流 (A)</option>
                </select>
              </div>
              <div class="field"><label>数值</label><input class="input" type="number" id="qc-val" value="${this.val}" step="0.1" /></div>
              <div class="field"><label>供电电压</label>
                <select class="select" id="qc-v">
                  <option value="3P380" ${this.voltage==="3P380"?"selected":""}>380V 三相</option>
                  <option value="1P220" ${this.voltage==="1P220"?"selected":""}>220V 单相</option>
                  <option value="DC24" ${this.voltage==="DC24"?"selected":""}>24V 直流</option>
                </select>
              </div>
              <div class="field"><label>负载性质</label>
                <select class="select" id="qc-lc">
                  <option value="motor" ${this.loadType==="motor"?"selected":""}>电机直启 (D型)</option>
                  <option value="drive" ${this.loadType==="drive"?"selected":""}>伺服/变频 (D型)</option>
                  <option value="resistive" ${this.loadType==="resistive"?"selected":""}>加热/照明 (C型)</option>
                  <option value="control" ${this.loadType==="control"?"selected":""}>电源/控制 (C型)</option>
                </select>
              </div>
              <div class="field"><label>cosφ</label><input class="input" type="number" id="qc-pf" value="${this.pf}" step="0.05" /></div>
              <div class="field"><label>距离 (m)</label><input class="input" type="number" id="qc-len" value="${this.len}" /></div>
            </div>
            <div class="pw-builder-box" style="margin-top:10px;">
              <div class="pw-kpi-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:4px;">
                <div><div class="part-meta">计算电流 Ib</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#38bdf8;">${o.toFixed(2)} A</div></div>
                <div><div class="part-meta">推荐断路器</div><div style="font-size:15px;font-weight:700;font-family:var(--font-mono);color:#f59e0b;">${a.label}</div></div>
                <div><div class="part-meta">推荐铜线截面</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#10d9a0;">${l.runs>1?l.runs+"×":""}${l.size} mm²</div></div>
                <div><div class="part-meta">载流 / 压降</div><div style="font-size:14px;font-weight:700;font-family:var(--font-mono);">${l.iz.toFixed(1)}A / ${l.vd.toFixed(2)}%</div></div>
              </div>
              <div class="section-sub" style="margin:0;">${c?`直启配接触器 <b>${c.label}</b> + 热继 <b>${ud(o).label}</b> · `:""}PE ≥ ${l.pe}mm²</div>
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">📏 反向速查：选定线径 → 安全载流与带载上限</div>
            <div class="pw-cfg-grid" style="grid-template-columns:repeat(3,1fr);">
              <div class="field"><label>铜导线截面</label>
                <select class="select" id="qc-rs">
                  ${Gt.map(m=>`<option value="${m.s}" ${m.s===this.revSize?"selected":""}>${m.s} mm²</option>`).join("")}
                </select>
              </div>
              <div class="field"><label>芯数</label>
                <select class="select" id="qc-rc">
                  <option value="3" ${this.revCores===3?"selected":""}>3芯 (三相 380V)</option>
                  <option value="2" ${this.revCores===2?"selected":""}>2芯 (220V / 24V)</option>
                </select>
              </div>
              <div class="field"><label>参考 cosφ</label><input class="input" type="number" id="qc-rpf" value="${this.revPf}" step="0.05" /></div>
            </div>
            <div class="pw-builder-box" style="margin-top:10px;">
              <div class="pw-kpi-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:4px;">
                <div><div class="part-meta">安全载流 Iz</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#10d9a0;">${f.iz.toFixed(1)} A</div></div>
                <div><div class="part-meta">最大空开</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#f59e0b;">≤ ${u} A</div></div>
                <div><div class="part-meta">${this.revCores===3?"380V 上限":"220V 上限"}</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#38bdf8;">${d.toFixed(2)} kW</div></div>
                <div><div class="part-meta">24V 上限</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);">${(24*f.iz).toFixed(0)} W</div></div>
              </div>
              <div class="section-sub" style="margin:0;">30°C基准 ${f.base}A → 修正后 ${f.iz.toFixed(1)}A · ${h.note}</div>
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>📈 铜线线径 (mm²) 与安全载流量 (A) 对照表 (IEC 60364)</span>
            <span class="badge on">${n.insulation} · ${n.method} · ${n.temp}°C · Kt×Kg=${s.total.toFixed(2)}</span>
          </div>
          <div style="overflow-x:auto;margin-bottom:10px;">${wv(t,this.revSize)}</div>
          <div style="overflow-x:auto;">
            <table class="io-table">
              <thead>
                <tr><th>截面(mm²)</th><th>2芯基准</th><th>2芯修正A</th><th>3芯基准</th><th>3芯修正A</th><th>最大空开(3P/1P)</th><th>220V上限kW</th><th>380V上限kW</th><th>24V上限W</th><th>PE(mm²)</th><th>典型用途</th></tr>
              </thead>
              <tbody>
                ${Gt.map(m=>{const g=Dn(m,2,n),b=Dn(m,3,n),_=[...vs].reverse().find(A=>A<=g.iz)||1,y=[...vs].reverse().find(A=>A<=b.iz)||1;return`<tr style="${m.s===this.revSize?"background:rgba(14,165,233,0.16);":""}">
                    <td style="font-weight:700;">${m.s}</td>
                    <td style="color:#94a3b8;">${g.base}</td>
                    <td style="color:#38bdf8;font-weight:700;">${g.iz.toFixed(1)}</td>
                    <td style="color:#94a3b8;">${b.base}</td>
                    <td style="color:#10d9a0;font-weight:700;">${b.iz.toFixed(1)}</td>
                    <td><span class="badge warn">${y}A / ${_}A</span></td>
                    <td>${(220*g.iz*.85/1e3).toFixed(2)}</td>
                    <td>${(Math.sqrt(3)*380*b.iz*.85/1e3).toFixed(2)}</td>
                    <td>${(24*g.iz).toFixed(0)}</td>
                    <td>${xa(m.s)}</td>
                    <td style="font-family:inherit;color:#94a3b8;">${m.note}</td>
                  </tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;const p=()=>this.render(e,t),v=(m,g)=>{e.querySelector(`#${m}`)?.addEventListener("change",b=>{g(b.target.value),p()})};v("qc-type",m=>this.inType=m),v("qc-val",m=>this.val=Math.max(.01,parseFloat(m)||1)),v("qc-v",m=>this.voltage=m),v("qc-lc",m=>this.loadType=m),v("qc-pf",m=>this.pf=Math.min(1,Math.max(.2,parseFloat(m)||.85))),v("qc-len",m=>this.len=Math.max(1,parseFloat(m)||10)),v("qc-rs",m=>this.revSize=parseFloat(m)||4),v("qc-rc",m=>this.revCores=parseInt(m,10)===2?2:3),v("qc-rpf",m=>this.revPf=Math.min(1,Math.max(.5,parseFloat(m)||.85)))}}const Pv=[{name:"黑 (AC/动力)",hex:"#1e293b"},{name:"深蓝 (DC24V+)",hex:"#1d4ed8"},{name:"浅蓝 (DC0V/N)",hex:"#38bdf8"},{name:"红 (急停/报警)",hex:"#ef4444"},{name:"黄/橙 (反馈/控制)",hex:"#f59e0b"},{name:"绿 (运行/PE)",hex:"#16a34a"},{name:"紫 (传感器)",hex:"#8b5cf6"}],gc=["0.5 mm²","0.75 mm²","1.0 mm²","1.5 mm²","2.5 mm²","4.0 mm²","6.0 mm²","10 mm²","16 mm²"];class Dv{mainTab="power";powerState;nextCircuitId=1;powerSum;cabRec;project;plc;scene;ladMonitor=null;powerView=new Mv;wireCalcView=new Iv;mode="wire";leftTab="door";rightTab="lad";rightCollapsed=!1;activeWireColor="#1d4ed8";activeWireGauge="0.75 mm²";selectedWireId=null;selectedCompId=null;partFilter="";selectedBlockName="";lastSolve;lastCheck;lastDiagnostics=[];autoWireTimer=null;sclDraft="";activePlcBrand="siemens";hasCustomImportedProgram=!1;toastTimer=null;elToast;elPowerPane;elStudioPane;elDiagramsPane;elBomPane;elWireCalcPane;elViewport;elHudHover;elFaultBanner;elWireCardWrap;elPlcPill;elWireCounter;elLeftBody;elRightBody;fileInputPlc;fileInputJson;constructor(){this.powerState=this.createInitialPowerState(),this.recomputePowerAndSize(),this.plc=new Z0,this.project=mc(this.powerState,this.powerSum,this.cabRec,{autoWire:!0,includeDoorControls:!0,strictUserParts:!1});const e=Jt(this.powerState.config.plcProfileId).brand;this.activePlcBrand=e,this.plc.clearProgram(e),this.plc.start(),this.sclDraft=Mr(e),this.lastSolve=uo(this.project,{},!0),this.lastCheck=oc(this.project),this.mountShell(),this.initScene(),this.renderCurrentMainTab(),this.renderLeftPanel(),this.renderRightPanel(),this.updateWireCounter(),this.startSimLoop()}createInitialPowerState(){const e=ba.three_mid;return{config:{projectName:e.projectName,supply:e.supply,coil:e.coil,plcProfileId:e.plcProfileId,insulation:"PVC",method:"B1",temp:40,grouping:.8,mainLen:15,vdLimit:3,margin:15,kxMode:"item"},items:e.items.map(t=>({...t,id:this.nextCircuitId++}))}}recomputePowerAndSize(){this.powerSum=vv(this.powerState),this.cabRec=Sv(this.powerState,this.powerSum)}showToast(e,t=!1){this.elToast&&(this.elToast.textContent=e,this.elToast.classList.toggle("warn",t),this.elToast.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove("show")},3600))}clearPlcProgram(e=!1){const t=Jt(this.powerState.config.plcProfileId);this.activePlcBrand=t.brand,this.hasCustomImportedProgram=!1,this.plc.clearProgram(t.brand),this.plc.start(),this.selectedBlockName="",this.stepSimulation(0),this.renderRightPanel(),e||this.showToast(`🗑 已清空 PLC 程序 — 进入纯硬件接线与 I/O 查点模式 (${t.brandZh})`)}loadBrandPlcProgram(e){this.activePlcBrand=e,this.hasCustomImportedProgram=!1,this.lastDiagnostics=this.plc.loadFiles(dv(e)),this.sclDraft=Mr(e);const t=this.plc.getBlocks();this.selectedBlockName=t.find(n=>n.type==="OB")?.name??t[0]?.name??"Main",this.plc.start()}syncPowerPlanTo3D(e,t){this.stopAutoWire(),this.recomputePowerAndSize();const n=t??this.powerView.syncPrefs,s=Jt(this.powerState.config.plcProfileId);this.project=mc(this.powerState,this.powerSum,this.cabRec,{autoWire:n.autoWire,includeDoorControls:n.includeDoorControls,strictUserParts:!n.loadSampleProgram}),n.loadSampleProgram?this.loadBrandPlcProgram(s.brand):this.hasCustomImportedProgram||(this.activePlcBrand=s.brand,this.plc.clearProgram(s.brand),this.plc.start(),this.sclDraft=Mr(s.brand)),this.selectedWireId=null,this.selectedCompId=null,this.scene.setProject(this.project),this.renderWireCard(),this.recheckAndRefreshUI(),this.syncPlcBrandSelector(),this.renderLeftPanel(),this.renderRightPanel(),e?(this.switchMainTab("studio3d"),requestAnimationFrame(()=>{this.scene.forceResize(),this.scene.setCameraPreset("front")})):this.scene.setCameraPreset("front");const o=this.plc.hasProgram()?this.hasCustomImportedProgram?"保留已导入程序":"含示例程序":"无程序纯接线模式";this.showToast(`🚀 已同步 3D 电柜：外柜 ${this.cabRec.outerW}×${this.cabRec.outerH}×${this.cabRec.outerD}mm · ${this.project.components.length} 个器件 · ${this.project.wires.length} 根线 (${o})`)}mountShell(){const e=document.getElementById("app");e.innerHTML=`
      <div class="studio-shell">
        <header class="topbar">
          <div class="topbar-group">
            <div class="brand">
              <span class="brand-dot"></span>
              <span>电控柜一体工程台</span>
            </div>
            <nav class="main-nav">
              <button class="main-nav-btn active" data-mtab="power">① 配电与购柜选型</button>
              <button class="main-nav-btn" data-mtab="studio3d">② 3D 实景电柜与PLC仿真</button>
              <button class="main-nav-btn" data-mtab="diagrams">③ 2D 原理与布局图</button>
              <button class="main-nav-btn" data-mtab="bom">④ 采购 BOM 清单</button>
              <button class="main-nav-btn" data-mtab="wirecalc">⑤ 线径速算表</button>
            </nav>
          </div>
          <div class="topbar-group">
            <button class="btn sm primary" id="btn-global-sync3d" title="按当前配电清单与计算尺寸重建 3D 电柜及接线">🚀 同步生成 3D 电柜</button>
            <button class="btn sm success" id="btn-global-excel">📊 导出 Excel</button>
            <button class="btn sm" id="btn-save-json">💾 保存工程</button>
            <button class="btn sm" id="btn-load-json">📥 载入</button>
            <a class="btn sm" href="https://github.com/FeiH1128/plc-cabinet-sim/issues/new" target="_blank" rel="noopener noreferrer" style="text-decoration:none;" title="在 GitHub 提交修改建议或新元器件需求">💬 提建议</a>
          </div>
        </header>

        <div class="main-view-host">
          <!-- TAB 1: Power & Cabinet Sizing -->
          <div class="tab-scroll-pane" id="pane-power"></div>

          <!-- TAB 2: 3D Cabinet & Multi-Brand PLC Studio -->
          <div id="pane-studio3d" style="display:none;flex:1;flex-direction:column;min-height:0;">
            <div class="sub-toolbar">
              <div class="topbar-group">
                <button class="btn sm active" id="btn-mode-wire" title="点击端子连线、左键旋转、右键或中键上下左右平移">🔌 接线与操作</button>
                <button class="btn sm" id="btn-mode-pan" title="直接按住左键上下左右拖动电柜">✋ 拖动画布</button>
                <button class="btn sm" id="btn-mode-layout" title="按住左键拖动调整元器件位置">📐 摆放布局</button>
                <span class="divider"></span>
                <button class="btn sm" id="btn-cam-front">正面接线</button>
                <button class="btn sm" id="btn-cam-door">柜门操作</button>
                <button class="btn sm" id="btn-cam-iso">3D 透视</button>
                <button class="btn sm" id="btn-cam-plc">PLC 特写</button>
                <button class="btn sm warn" id="btn-door-toggle">🚪 关柜门</button>
                <button class="btn sm active" id="btn-dim-toggle">📏 尺寸标尺</button>
              </div>
              <div class="topbar-group">
                <select class="select" id="sel-3d-plc-brand" style="height:26px;width:138px;font-size:11px;border-color:#10d9a0;">
                  ${To.map(t=>`<option value="${t.id}">${t.brandZh.split(" ")[0]} · ${t.model.replace("6ES7 214-1AG40-0XB0","1214C").split("/")[0].split("-")[0]}</option>`).join("")}
                </select>
                <span class="hud-pill" id="hud-wire-count" style="padding:2px 8px;font-family:var(--font-mono);">--</span>
                <button class="btn sm primary" id="btn-autowire">⚡ 自动接线</button>
                <button class="btn sm" id="btn-clear-wires">🧹 清空导线</button>
                <button class="btn sm success" id="btn-check-wires">✓ 校线</button>
                <button class="plc-pill running" id="btn-plc-run"><span class="led"></span><span id="plc-pill-text">无程序(查点)</span></button>
                <button class="btn sm" id="btn-import-plc" title="导入西门子 TIA .xml/.scl 或 三菱/汇川 .st/.csv">📂 导入程序</button>
                <button class="btn sm warn" id="btn-clear-plc" title="清空 PLC 程序，纯元器件接线与手动 I/O 查点">🗑 清空程序</button>
                <button class="btn sm" id="btn-toggle-right">右侧面板</button>
              </div>
            </div>

            <div class="workspace">
              <aside class="sidebar-left">
                <div class="panel-tabs">
                  <button class="panel-tab" data-ltab="parts">柜体与器件</button>
                  <button class="panel-tab active" data-ltab="door">柜门与仿真</button>
                  <button class="panel-tab" data-ltab="wires">导线与校线</button>
                </div>
                <div class="panel-body" id="left-panel-body"></div>
              </aside>

              <main class="viewport-wrap">
                <div class="viewport-canvas" id="viewport-canvas"></div>
                <div class="hud-top-left">
                  <div class="hud-pill">
                    <span>线色</span>
                    <div class="color-picker-row" id="wire-color-picker"></div>
                    <select class="select" id="wire-gauge-select" style="width:82px;height:22px;font-size:11px;padding:0 4px;"></select>
                  </div>
                </div>
                <div class="fault-banner" id="fault-banner" style="display:none;"></div>
                <div id="wire-card-wrap"></div>
                <div class="hud-bottom" id="hud-hover">提示：点击两个金色端子即可沿线槽布线 · 点击断路器/按钮实时操作 · 点击导线可拔线注入故障</div>
              </main>

              <aside class="sidebar-right" id="sidebar-right">
                <div class="panel-tabs">
                  <button class="panel-tab active" data-rtab="lad">梯形图监控 (LAD)</button>
                  <button class="panel-tab" data-rtab="io">I/O 监控与强制</button>
                  <button class="panel-tab" data-rtab="scl">ST / SCL 编辑器</button>
                </div>
                <div class="panel-body" id="right-panel-body"></div>
              </aside>
            </div>
          </div>

          <!-- TAB 3: 2D Schematics & Layout -->
          <div class="tab-scroll-pane" id="pane-diagrams" style="display:none;"></div>

          <!-- TAB 4: Aggregated BOM -->
          <div class="tab-scroll-pane" id="pane-bom" style="display:none;"></div>

          <!-- TAB 5: Wire Quick Calc -->
          <div class="tab-scroll-pane" id="pane-wirecalc" style="display:none;"></div>
        </div>

        <input type="file" id="file-plc" multiple accept=".xml,.scl,.st,.csv,.txt" style="display:none" />
        <input type="file" id="file-json" accept=".json" style="display:none" />
        <div class="app-toast" id="app-toast"></div>
      </div>
    `,this.elPowerPane=document.getElementById("pane-power"),this.elStudioPane=document.getElementById("pane-studio3d"),this.elDiagramsPane=document.getElementById("pane-diagrams"),this.elBomPane=document.getElementById("pane-bom"),this.elWireCalcPane=document.getElementById("pane-wirecalc"),this.elViewport=document.getElementById("viewport-canvas"),this.elHudHover=document.getElementById("hud-hover"),this.elFaultBanner=document.getElementById("fault-banner"),this.elWireCardWrap=document.getElementById("wire-card-wrap"),this.elPlcPill=document.getElementById("btn-plc-run"),this.elWireCounter=document.getElementById("hud-wire-count"),this.elLeftBody=document.getElementById("left-panel-body"),this.elRightBody=document.getElementById("right-panel-body"),this.fileInputPlc=document.getElementById("file-plc"),this.fileInputJson=document.getElementById("file-json"),this.elToast=document.getElementById("app-toast"),this.setupWireStyleHud(),this.bindGlobalAndStudioEvents(),this.syncPlcBrandSelector()}syncPlcBrandSelector(){const e=document.getElementById("sel-3d-plc-brand");e&&(e.value=this.powerState.config.plcProfileId)}switchMainTab(e){this.mainTab=e,document.querySelectorAll("[data-mtab]").forEach(t=>{t.classList.toggle("active",t.dataset.mtab===e)}),this.elPowerPane.style.display=e==="power"?"block":"none",this.elStudioPane.style.display=e==="studio3d"?"flex":"none",this.elDiagramsPane.style.display=e==="diagrams"?"block":"none",this.elBomPane.style.display=e==="bom"?"block":"none",this.elWireCalcPane.style.display=e==="wirecalc"?"block":"none",this.renderCurrentMainTab()}renderCurrentMainTab(){if(this.recomputePowerAndSize(),this.mainTab==="power")this.powerView.render(this.elPowerPane,this.powerState,this.powerSum,this.cabRec,{onStateChange:()=>{this.recomputePowerAndSize(),this.renderCurrentMainTab(),this.syncPlcBrandSelector()},onSyncTo3D:(e,t)=>this.syncPowerPlanTo3D(e,t),onApplyTemplate:e=>{const t=ba[e];t&&(this.powerState.config.projectName=t.projectName,this.powerState.config.supply=t.supply,this.powerState.config.coil=t.coil,this.powerState.config.plcProfileId=t.plcProfileId,this.powerState.items=t.items.map(n=>({...n,id:this.nextCircuitId++})),this.syncPowerPlanTo3D(!1),this.renderCurrentMainTab())},onAutoBalance:()=>{if(this.powerState.config.supply!=="3P380")return;const e=this.powerState.items.filter(n=>n.voltage==="1P220").map(n=>({it:n,loadA:hd(n,this.powerState.config).totalCurrentA*n.kx})).sort((n,s)=>s.loadA-n.loadA),t={L1:0,L2:0,L3:0};e.forEach(({it:n,loadA:s})=>{const o=["L1","L2","L3"].slice().sort((r,a)=>t[r]-t[a])[0];n.phase=o,t[o]+=s}),this.renderCurrentMainTab()},onClearAll:()=>{this.powerState.items=[],this.renderCurrentMainTab()},onAddCircuit:e=>{const t=Qt[e.type]||Qt.custom;let n=e.voltage==="3P380"?"3P":e.voltage==="DC24"?"DC":"L1";e.voltage==="1P220"&&this.powerState.config.supply==="3P380"&&(n=["L1","L2","L3"].slice().sort((s,o)=>this.powerSum.phaseA[s]-this.powerSum.phaseA[o])[0]),this.powerState.items.push({id:this.nextCircuitId++,...e,phase:n,pf:e.voltage==="DC24"?1:t.pf,eff:t.eff,kx:t.kx}),this.renderCurrentMainTab()},onEditCircuit:(e,t,n)=>{const s=this.powerState.items.find(o=>o.id===e);s&&(t==="qty"?s.qty=Math.max(1,parseInt(n,10)||1):t==="val"?s.val=Math.max(0,parseFloat(n)||0):t==="kx"?s.kx=Math.min(1,Math.max(.1,parseFloat(n)||.8)):t==="len"?s.len=Math.max(1,parseFloat(n)||5):t==="voltage"?(s.voltage=n,s.phase=n==="3P380"?"3P":n==="DC24"?"DC":"L1"):s[t]=n,this.renderCurrentMainTab())},onDeleteCircuit:e=>{this.powerState.items=this.powerState.items.filter(t=>t.id!==e),this.renderCurrentMainTab()},onDuplicateCircuit:e=>{const t=this.powerState.items.findIndex(n=>n.id===e);t>=0&&(this.powerState.items.splice(t+1,0,{...this.powerState.items[t],id:this.nextCircuitId++}),this.renderCurrentMainTab())}});else if(this.mainTab==="diagrams")Ev(this.elDiagramsPane,this.powerState,this.powerSum,this.cabRec);else if(this.mainTab==="bom"){const e=fc(this.powerState,this.powerSum,this.cabRec,this.project.wires);Av(this.elBomPane,e,this.cabRec,()=>this.doExportExcel())}else this.mainTab==="wirecalc"?this.wireCalcView.render(this.elWireCalcPane,this.powerState):this.mainTab==="studio3d"&&requestAnimationFrame(()=>this.scene.forceResize())}doExportExcel(){this.recomputePowerAndSize();const e=fc(this.powerState,this.powerSum,this.cabRec,this.project.wires),t=new Map(this.project.components.map(n=>[n.id,n.tag]));_v(this.powerState,this.powerSum,this.cabRec,e,this.project.wires,t)}setupWireStyleHud(){const e=document.getElementById("wire-color-picker");e.innerHTML=Pv.map(n=>`<span class="color-chip ${n.hex===this.activeWireColor?"active":""}" data-color="${n.hex}" title="${n.name}" style="background:${n.hex}"></span>`).join(""),e.addEventListener("click",n=>{const s=n.target.closest(".color-chip");s&&(this.activeWireColor=s.dataset.color||"#1d4ed8",e.querySelectorAll(".color-chip").forEach(o=>o.classList.toggle("active",o===s)))});const t=document.getElementById("wire-gauge-select");t.innerHTML=gc.map(n=>`<option value="${n}" ${n===this.activeWireGauge?"selected":""}>${n}</option>`).join(""),t.addEventListener("change",()=>{this.activeWireGauge=t.value})}bindGlobalAndStudioEvents(){document.querySelectorAll("[data-mtab]").forEach(l=>{l.addEventListener("click",()=>{this.switchMainTab(l.dataset.mtab)})}),document.getElementById("btn-global-sync3d").onclick=()=>this.syncPowerPlanTo3D(!0),document.getElementById("btn-global-excel").onclick=()=>this.doExportExcel(),document.getElementById("sel-3d-plc-brand").addEventListener("change",l=>{this.powerState.config.plcProfileId=l.target.value,this.syncPowerPlanTo3D(!1)});const e=document.getElementById("btn-mode-wire"),t=document.getElementById("btn-mode-pan"),n=document.getElementById("btn-mode-layout"),s=l=>{this.mode=l,this.scene.setMode(l),e.classList.toggle("active",l==="wire"),t.classList.toggle("active",l==="pan"),n.classList.toggle("active",l==="layout")};e.onclick=()=>s("wire"),t.onclick=()=>s("pan"),n.onclick=()=>s("layout");const o=document.getElementById("btn-door-toggle"),r=()=>{o.textContent=this.scene.isDoorOpen()?"🚪 关柜门":"🚪 开柜门"};document.getElementById("btn-cam-front").onclick=()=>{this.scene.setCameraPreset("front"),r()},document.getElementById("btn-cam-door").onclick=()=>{this.scene.setCameraPreset("door"),r()},document.getElementById("btn-cam-iso").onclick=()=>{this.scene.setCameraPreset("iso"),r()},document.getElementById("btn-cam-plc").onclick=()=>{this.scene.setCameraPreset("plc"),r()},o.onclick=()=>{this.scene.setDoorOpen(!this.scene.isDoorOpen()),r()};const a=document.getElementById("btn-dim-toggle");a.onclick=()=>{const l=!this.scene.isShowingDimensions();this.scene.setShowDimensions(l),a.classList.toggle("active",l)},document.getElementById("btn-autowire").onclick=()=>this.startAnimatedAutoWire(),document.getElementById("btn-clear-wires").onclick=()=>{this.stopAutoWire(),this.project.wires=[],this.selectedWireId=null,this.scene.rebuildWires(),this.renderWireCard(),this.recheckAndRefreshUI()},document.getElementById("btn-check-wires").onclick=()=>{this.leftTab="wires",this.syncTabButtons(),this.recheckAndRefreshUI()},this.elPlcPill.onclick=()=>{this.plc.isRunning()?this.plc.stop():this.plc.start(),this.updateStatusIndicators()},document.getElementById("btn-clear-plc").onclick=()=>this.clearPlcProgram(),document.getElementById("btn-import-plc").onclick=()=>this.fileInputPlc.click(),this.fileInputPlc.onchange=async()=>{const l=Array.from(this.fileInputPlc.files??[]);if(l.length===0)return;const c=await Promise.all(l.map(async u=>({name:u.name,text:await u.text()})));this.lastDiagnostics=this.plc.loadFiles(c),this.hasCustomImportedProgram=this.plc.hasProgram();const h=this.plc.getBlocks();this.selectedBlockName=h.find(u=>u.type==="OB")?.name??h[0]?.name??"";const f=h.find(u=>u.language==="SCL");if(f){const u=this.plc.getBlockSource(f.name);u&&(this.sclDraft=u)}this.plc.start(),this.rightTab="lad",this.syncTabButtons(),this.renderRightPanel(),this.showToast(`📂 已导入 ${l.map(u=>u.name).join("、")} (${h.length} 个程序块)`),this.fileInputPlc.value=""},document.getElementById("btn-save-json").onclick=()=>{const l={version:2,powerState:this.powerState,project3D:this.project},c=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),h=URL.createObjectURL(c),f=document.createElement("a");f.href=h,f.download=`${(this.powerState.config.projectName||"cabinet").replace(/[\\/:*?"<>|]/g,"_")}.json`,f.click(),URL.revokeObjectURL(h)},document.getElementById("btn-load-json").onclick=()=>this.fileInputJson.click(),this.fileInputJson.onchange=async()=>{const l=this.fileInputJson.files?.[0];if(l){try{const c=JSON.parse(await l.text());c.powerState&&c.project3D?(this.powerState=c.powerState,this.project=c.project3D,this.project.components.forEach(h=>Ga(h.model)),this.recomputePowerAndSize(),this.scene.setProject(this.project),this.renderCurrentMainTab(),this.recheckAndRefreshUI()):c.config&&Array.isArray(c.items)&&(this.powerState={config:{...this.powerState.config,...c.config},items:c.items},this.syncPowerPlanTo3D(!1),this.renderCurrentMainTab())}catch(c){alert(`工程 JSON 解析失败：${String(c)}`)}this.fileInputJson.value=""}},document.getElementById("btn-toggle-right").onclick=()=>{this.rightCollapsed=!this.rightCollapsed,document.getElementById("sidebar-right").classList.toggle("collapsed",this.rightCollapsed)},document.querySelectorAll("[data-ltab]").forEach(l=>{l.addEventListener("click",()=>{this.leftTab=l.dataset.ltab,this.syncTabButtons(),this.renderLeftPanel()})}),document.querySelectorAll("[data-rtab]").forEach(l=>{l.addEventListener("click",()=>{this.rightTab=l.dataset.rtab,this.syncTabButtons(),this.renderRightPanel()})})}syncTabButtons(){document.querySelectorAll("[data-ltab]").forEach(e=>{e.classList.toggle("active",e.dataset.ltab===this.leftTab)}),document.querySelectorAll("[data-rtab]").forEach(e=>{e.classList.toggle("active",e.dataset.rtab===this.rightTab)})}initScene(){this.scene=new A0(this.elViewport,this.project,{onTerminalConnect:(e,t)=>this.addUserWire(e,t),onWireSelect:e=>{this.selectedWireId=e,this.scene.setSelectedWire(e),this.renderWireCard(),this.leftTab==="wires"&&this.renderLeftPanel()},onComponentSelect:e=>{this.selectedCompId=e,this.scene.setSelectedComp(e),this.leftTab==="parts"&&this.renderLeftPanel()},onComponentInteract:(e,t)=>this.handleComponentInteract(e,t),onComponentMove:(e,t,n)=>{const s=this.project.components.find(o=>o.id===e);s&&(s.x=t,s.y=n,this.scene.buildComponents(),this.scene.rebuildWires())},onHoverInfo:e=>{this.elHudHover.textContent=e??`外柜 ${this.project.cabinet.outerWidth??this.project.cabinet.plateWidth+80}×${this.project.cabinet.outerHeight??this.project.cabinet.plateHeight+80}×${this.project.cabinet.depth}mm · 鼠标右键/中键或按「✋ 拖动画布」可上下左右平移 · 滚轮缩放 · 方向键/WASD平移`}})}handleComponentInteract(e,t){const n=this.project.components.find(o=>o.id===e),s=n?ot(n.model):void 0;!n||!s||(s.category==="mccb"||s.category==="mcb"?n.state.closed=!n.state.closed:s.category==="door_button"?n.state.pressed=t==="press":s.category==="door_estop"?n.state.latched=!n.state.latched:s.category==="door_selector"?n.state.position=(n.state.position??0)===1?0:1:s.category==="thermal"&&(n.state.tripped=!n.state.tripped),this.stepSimulation(0),this.leftTab==="door"&&this.syncDoorPanelLive())}addUserWire(e,t){if(this.project.wires.some(r=>r.from.compId===e.compId&&r.from.termId===e.termId&&r.to.compId===t.compId&&r.to.termId===t.termId||r.from.compId===t.compId&&r.from.termId===t.termId&&r.to.compId===e.compId&&r.to.termId===e.termId))return;const s=this.project.wires.length+1,o={id:`w_u_${Date.now()}_${s}`,wireNo:`W${String(s).padStart(3,"0")}`,from:e,to:t,color:this.activeWireColor,gauge:this.activeWireGauge};this.project.wires.push(o),this.selectedWireId=o.id,this.scene.rebuildWires(),this.scene.setSelectedWire(o.id),this.renderWireCard(),this.recheckAndRefreshUI()}stopAutoWire(){this.autoWireTimer!==null&&(window.clearInterval(this.autoWireTimer),this.autoWireTimer=null)}startAnimatedAutoWire(){this.stopAutoWire();const t=vc(this.project.components,this.project.referenceWires).filter(s=>!this.project.wires.some(o=>!o.unplugged&&(o.from.compId===s.from.compId&&o.from.termId===s.from.termId&&o.to.compId===s.to.compId&&o.to.termId===s.to.termId||o.from.compId===s.to.compId&&o.from.termId===s.to.termId&&o.to.compId===s.from.compId&&o.to.termId===s.from.termId)));if(this.project.wires.forEach(s=>{s.unplugged=!1}),t.length===0){this.scene.rebuildWires(),this.recheckAndRefreshUI();return}let n=0;this.autoWireTimer=window.setInterval(()=>{if(n>=t.length){this.stopAutoWire(),this.recheckAndRefreshUI();return}this.project.wires.push(t[n++]),this.scene.rebuildWires(),this.updateWireCounter()},45)}updateWireCounter(){const e=this.project.wires.filter(n=>!n.unplugged).length,t=this.project.referenceWires.length;this.elWireCounter.textContent=`${e} / ${t} 根线`}recheckAndRefreshUI(){this.lastCheck=oc(this.project),this.updateWireCounter(),this.stepSimulation(0),this.leftTab==="wires"&&this.renderLeftPanel()}renderWireCard(){const e=this.project.wires.find(r=>r.id===this.selectedWireId);if(!e){this.elWireCardWrap.innerHTML="";return}const t=this.project.components.find(r=>r.id===e.from.compId),n=this.project.components.find(r=>r.id===e.to.compId),s=this.lastSolve.wirePotentials.get(e.id)??"FLOATING",o=e.unplugged?"已拔出 (断路)":s==="AC_L"?"AC 220/380V":s==="AC_N"?"AC 0V (N)":s==="DC24"?"DC +24V":s==="DC0"?"DC 0V":s==="PE"?"PE 接地":"悬空";this.elWireCardWrap.innerHTML=`
      <div class="wire-card">
        <div class="wire-card-head">
          <span>🔌 导线属性</span>
          <button class="btn sm" id="wc-close" style="height:22px;padding:0 6px;">✕</button>
        </div>
        <div class="wire-prop-row"><span>线号</span><input class="input" id="wc-wireno" value="${e.wireNo}" style="width:125px;height:24px;" /></div>
        <div class="wire-prop-row"><span>线径</span>
          <select class="select" id="wc-gauge" style="width:125px;height:24px;">
            ${gc.map(r=>`<option value="${r}" ${r===e.gauge?"selected":""}>${r}</option>`).join("")}
          </select>
        </div>
        <div class="wire-prop-row"><span>起点</span><span class="wire-prop-val">${t?.tag??"?"}:${e.from.termId}</span></div>
        <div class="wire-prop-row"><span>终点</span><span class="wire-prop-val">${n?.tag??"?"}:${e.to.termId}</span></div>
        <div class="wire-prop-row"><span>长度</span><span class="wire-prop-val">${e.lengthMm??"--"} mm (3D实测)</span></div>
        <div class="wire-prop-row"><span>电位</span><span class="badge ${e.unplugged?"err":s==="DC24"||s==="AC_L"?"on":"off"}">${o}</span></div>
        ${e.note?`<div class="section-sub" style="margin:6px 0 8px;">${e.note}</div>`:""}
        <div class="row" style="margin-top:8px;">
          <button class="btn sm ${e.unplugged?"success":"warn"}" id="wc-unplug" style="flex:1;">${e.unplugged?"🔌 插回端子":"⚡ 拔线(故障注入)"}</button>
          <button class="btn sm danger" id="wc-delete">🗑 删除</button>
        </div>
      </div>
    `,document.getElementById("wc-close").onclick=()=>{this.selectedWireId=null,this.scene.setSelectedWire(null),this.renderWireCard()},document.getElementById("wc-wireno").addEventListener("change",r=>{e.wireNo=r.target.value.trim()||e.wireNo,this.scene.rebuildWires()}),document.getElementById("wc-gauge").addEventListener("change",r=>{e.gauge=r.target.value,this.scene.rebuildWires()}),document.getElementById("wc-unplug").onclick=()=>{e.unplugged=!e.unplugged,this.scene.rebuildWires(),this.renderWireCard(),this.recheckAndRefreshUI()},document.getElementById("wc-delete").onclick=()=>{this.project.wires=this.project.wires.filter(r=>r.id!==e.id),this.selectedWireId=null,this.scene.rebuildWires(),this.scene.setSelectedWire(null),this.renderWireCard(),this.recheckAndRefreshUI()}}renderLeftPanel(){this.leftTab==="parts"?this.renderPartsTab():this.leftTab==="door"?this.renderDoorAndFieldTab():this.renderWiresAndCheckTab()}renderPartsTab(){const e=this.project.cabinet,t=this.project.components.find(s=>s.id===this.selectedCompId),n=Md().filter(s=>{if(!this.partFilter)return!0;const o=this.partFilter.toLowerCase();return s.model.toLowerCase().includes(o)||s.brand.toLowerCase().includes(o)||s.nameZh.toLowerCase().includes(o)});this.elLeftBody.innerHTML=`
      <div class="section-card">
        <div class="section-title">📐 实际柜体与内板尺寸</div>
        <div class="section-sub">外柜 ${e.outerWidth??e.plateWidth+80}×${e.outerHeight??e.plateHeight+80}×${e.depth} mm（支持手动微调）</div>
        <div class="form-grid">
          <div class="field"><label>内板宽 mm</label><input class="input" id="cab-w" type="number" min="400" max="1400" step="20" value="${e.plateWidth}" /></div>
          <div class="field"><label>内板高 mm</label><input class="input" id="cab-h" type="number" min="500" max="1900" step="20" value="${e.plateHeight}" /></div>
          <div class="field"><label>柜深 mm</label><input class="input" id="cab-d" type="number" min="220" max="650" step="20" value="${e.depth}" /></div>
        </div>
        <button class="btn primary sm" id="btn-gen-cab" style="width:100%;">应用自定义尺寸</button>
      </div>

      <div class="section-card">
        <div class="section-title">🏷 按真实型号自动生成器件</div>
        <div class="section-sub">如 FX5U-32MT/ES、Easy521、3RT2016、VFD-2.2kW、SRV-0.75kW</div>
        <div class="row">
          <input class="input" id="custom-model-input" placeholder="输入真实型号..." />
          <button class="btn primary sm" id="btn-add-custom">放置</button>
        </div>
      </div>

      ${t?`<div class="section-card" style="border-color:var(--accent);">
              <div class="section-title"><span>已选中：${t.tag}</span><button class="btn sm danger" id="btn-del-comp">删除</button></div>
              <div class="section-sub">${t.model} · (${t.x}, ${t.y}) mm</div>
              <div class="row">
                <input class="input" id="edit-comp-tag" value="${t.tag}" style="width:76px;" />
                <input class="input" id="edit-comp-label" value="${t.label??""}" />
              </div>
            </div>`:""}

      <div class="section-card">
        <div class="section-title">📦 工业元器件库 (${n.length})</div>
        <input class="input" id="part-search" value="${this.partFilter}" placeholder="搜索西门子/三菱/汇川/施耐德..." style="margin-bottom:8px;" />
        ${n.map(s=>`
          <div class="part-item">
            <div class="part-info">
              <div class="part-model">${s.brand} ${s.model}</div>
              <div class="part-meta">${s.nameZh} · ${s.widthMm}×${s.heightMm}mm</div>
            </div>
            <button class="btn sm" data-add-model="${s.model}">+ 放置</button>
          </div>`).join("")}
      </div>
    `,document.getElementById("btn-gen-cab").onclick=()=>{const s=Number(document.getElementById("cab-w").value)||720,o=Number(document.getElementById("cab-h").value)||920,r=Number(document.getElementById("cab-d").value)||300;this.project=Cd(this.project,s,o,r),this.project.cabinet.outerWidth=s+80,this.project.cabinet.outerHeight=o+80,this.scene.setProject(this.project),this.scene.setCameraPreset("front"),this.renderPartsTab()},document.getElementById("btn-add-custom").onclick=()=>{const s=document.getElementById("custom-model-input");s.value.trim()&&(this.placeComponentByModel(s.value.trim()),s.value="")},document.getElementById("part-search").addEventListener("input",s=>{this.partFilter=s.target.value,this.renderPartsTab()}),this.elLeftBody.querySelectorAll("[data-add-model]").forEach(s=>{s.addEventListener("click",()=>this.placeComponentByModel(s.dataset.addModel))}),t&&(document.getElementById("edit-comp-tag")?.addEventListener("change",s=>{t.tag=s.target.value.trim()||t.tag,this.scene.buildComponents(),this.renderPartsTab()}),document.getElementById("edit-comp-label")?.addEventListener("change",s=>{t.label=s.target.value,this.scene.buildComponents()}),document.getElementById("btn-del-comp")?.addEventListener("click",()=>{this.project.components=this.project.components.filter(s=>s.id!==t.id),this.project.wires=this.project.wires.filter(s=>s.from.compId!==t.id&&s.to.compId!==t.id),this.selectedCompId=null,this.scene.buildComponents(),this.scene.rebuildWires(),this.renderPartsTab(),this.recheckAndRefreshUI()}))}placeComponentByModel(e){const t=Ga(e);let n=1;for(;this.project.components.some(c=>c.tag===`${t.defaultTagPrefix}${n}`);)n++;const s=`${t.defaultTagPrefix}${n}`,o=this.project.cabinet;let r=Math.round(o.plateWidth*.5),a=o.rails[Math.min(1,o.rails.length-1)]?.y??Math.round(o.plateHeight*.5);if(t.mount==="door")a=Math.round(o.plateHeight*.24);else if(o.rails.length>0){const c=o.rails.map(h=>({r:h,n:this.project.components.filter(f=>f.mount!=="door"&&Math.abs(f.y-h.y)<35).length}));c.sort((h,f)=>h.n-f.n),a=c[0].r.y,r=Math.min(c[0].r.xEnd-45,Math.max(c[0].r.xStart+45,Math.round(c[0].r.xStart+60+c[0].n*72)))}const l={id:`c_${Date.now()}_${n}`,tag:s,model:t.model,x:r,y:a,mount:t.mount,label:t.nameZh.split(" ")[0].slice(0,10),state:t.category==="mccb"||t.category==="mcb"?{closed:!0}:t.category==="door_selector"?{position:0}:{}};this.project.components.push(l),this.selectedCompId=l.id,this.scene.buildComponents(),this.renderPartsTab()}renderDoorAndFieldTab(){const e=Jt(this.powerState.config.plcProfileId),t=o=>e.brand==="siemens"?`I0.${o}`:`X${o}`,n=o=>e.brand==="siemens"?`Q0.${o}`:`Y${o}`;this.elLeftBody.innerHTML=`
      <div class="section-card">
        <div class="section-title">
          <span>🎛 柜门快捷操作台</span>
          <span class="badge on" id="door-pwr-badge">24V OK</span>
        </div>
        <div class="section-sub">主控：${e.brandZh} ${e.model} · 与 3D 柜门 1:1 同步</div>
        <div class="door-panel-sim">
          <div class="lamp-row">
            <div class="sim-lamp"><div class="sim-lamp-bulb green" id="sim-hl1"></div><span>运行 HL1</span></div>
            <div class="sim-lamp"><div class="sim-lamp-bulb red" id="sim-hl2"></div><span>故障 HL2</span></div>
            <div class="sim-lamp"><div class="sim-lamp-bulb yellow" id="sim-hl3"></div><span>就绪 HL3</span></div>
            <button class="sim-push" id="sim-sb0"><span class="dot-swatch" style="background:#dc2626;border-color:#facc15;"></span><span>急停 SB0</span></button>
          </div>
          <div class="btn-row">
            <button class="sim-push" id="sim-sb1"><span class="dot-swatch" style="background:#16a34a;"></span><span>启动 SB1</span></button>
            <button class="sim-push" id="sim-sb2"><span class="dot-swatch" style="background:#dc2626;"></span><span>停止 SB2</span></button>
            <button class="sim-push" id="sim-sb3"><span class="dot-swatch" style="background:#2563eb;"></span><span>复位 SB3</span></button>
            <button class="sim-push" id="sim-sa1"><span class="dot-swatch" style="background:#94a3b8;"></span><span id="sim-sa1-lbl">自动 SA1</span></button>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">⚡ 柜内断路器快控</div>
        <div class="row" id="breaker-quick-row" style="flex-wrap:wrap;"></div>
      </div>

      <div class="section-card">
        <div class="section-title">🧪 现场输入仿真 & 故障注入</div>
        <div id="field-sim-list" data-di5="${t(5)}" data-di6="${t(6)}" data-di7="${t(7)}"></div>
      </div>

      <div class="section-card">
        <div class="section-title">📡 输出信号状态观察</div>
        <div id="output-obs-list" data-dq0="${n(0)}" data-dq1="${n(1)}" data-dq2="${n(2)}" data-dq3="${n(3)}" data-dq4="${n(4)}"></div>
      </div>
    `;const s=(o,r)=>{const a=document.getElementById(o);if(!a)return;const l=()=>this.project.components.find(h=>h.tag===r)?.id;a.addEventListener("pointerdown",()=>{const h=l();h&&this.handleComponentInteract(h,"press")});const c=()=>{const h=l();h&&setTimeout(()=>this.handleComponentInteract(h,"release"),140)};a.addEventListener("pointerup",c),a.addEventListener("pointerleave",c)};s("sim-sb1","SB1"),s("sim-sb2","SB2"),s("sim-sb3","SB3"),document.getElementById("sim-sb0").onclick=()=>{const o=this.project.components.find(r=>r.tag==="SB0")?.id;o&&this.handleComponentInteract(o,"toggle")},document.getElementById("sim-sa1").onclick=()=>{const o=this.project.components.find(r=>r.tag==="SA1")?.id;o&&this.handleComponentInteract(o,"toggle")},this.syncDoorPanelLive()}syncDoorPanelLive(){if(this.leftTab!=="door")return;const e=new Map(this.project.components.map(a=>[a.tag,a])),t=document.getElementById("door-pwr-badge");t&&(t.className=`badge ${this.lastSolve.plcPowered?"on":"err"}`,t.textContent=this.lastSolve.plcPowered?"PLC 24V ON":"PLC 未供电"),document.getElementById("sim-hl1")?.classList.toggle("on",!!e.get("HL1")?.state.energized),document.getElementById("sim-hl2")?.classList.toggle("on",!!e.get("HL2")?.state.energized),document.getElementById("sim-hl3")?.classList.toggle("on",!!e.get("HL3")?.state.energized),document.getElementById("sim-sb0")?.classList.toggle("estop-tripped",!!e.get("SB0")?.state.latched);const n=document.getElementById("sim-sa1-lbl");n&&(n.textContent=(e.get("SA1")?.state.position??0)===1?"自动 SA1":"手动 SA1");const s=document.getElementById("breaker-quick-row");if(s){const a=this.project.components.filter(l=>{const c=ot(l.model);return c?.category==="mccb"||c?.category==="mcb"});s.innerHTML=a.slice(0,6).map(l=>`<button class="btn sm ${l.state.closed?"success":"danger"}" data-brk="${l.id}">${l.tag}:${l.state.closed?"合":"分"}</button>`).join(""),s.querySelectorAll("[data-brk]").forEach(l=>{l.addEventListener("click",()=>this.handleComponentInteract(l.dataset.brk,"toggle"))})}const o=document.getElementById("field-sim-list");if(o){const a=e.get("FR1"),l=this.project.fieldDevices.find(d=>d.id==="fd_fbk"),c=this.project.fieldDevices.find(d=>d.id==="fd_sq1"),h=o.dataset.di5||"I0.5",f=o.dataset.di6||"I0.6",u=o.dataset.di7||"I0.7";o.innerHTML=`
        ${l?`<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">KM1 投运反馈 (${h})</div><div class="part-meta">断开测试 5s 启动超时</div></div><button class="btn sm ${l.faultOpen?"danger":"success"}" id="btn-fd-fbk">${l.faultOpen?"⚠ 已断开":"正常闭合"}</button></div>`:""}
        ${c?`<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">SQ1 现场到位 (${u})</div><div class="part-meta">自动模式触发 KA1</div></div><button class="btn sm ${c.active?"success":""}" id="btn-fd-sq1">${c.active?"● 触发(1)":"○ 未触发(0)"}</button></div>`:""}
        ${a?`<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">FR1 热继保护 (${f})</div><div class="part-meta">95-96 常闭触点</div></div><button class="btn sm ${a.state.tripped?"danger":"success"}" id="btn-fd-fr1">${a.state.tripped?"⚠ 过载脱扣":"正常"}</button></div>`:""}
      `,document.getElementById("btn-fd-fbk")?.addEventListener("click",()=>{l&&(l.faultOpen=!l.faultOpen,this.stepSimulation(0),this.syncDoorPanelLive())}),document.getElementById("btn-fd-sq1")?.addEventListener("click",()=>{c&&(c.active=!c.active,this.stepSimulation(0),this.syncDoorPanelLive())}),document.getElementById("btn-fd-fr1")?.addEventListener("click",()=>{a&&this.handleComponentInteract(a.id,"toggle")})}const r=document.getElementById("output-obs-list");if(r){const a=[{tag:"KM1",title:`主接触器 KM1 (${r.dataset.dq0})`,on:!!e.get("KM1")?.state.energized},{tag:"KA1",title:`辅助继电器 KA1 (${r.dataset.dq1})`,on:!!e.get("KA1")?.state.energized},{tag:"HL1",title:`绿色运行灯 HL1 (${r.dataset.dq2})`,on:!!e.get("HL1")?.state.energized},{tag:"HL2",title:`红色故障灯 HL2 (${r.dataset.dq3})`,on:!!e.get("HL2")?.state.energized},{tag:"HL3",title:`黄色就绪灯 HL3 (${r.dataset.dq4})`,on:!!e.get("HL3")?.state.energized}];r.innerHTML=a.map(l=>`<div class="signal-row"><span style="font-size:12px;">${l.title}</span><span class="badge ${l.on?l.tag==="HL2"?"err":"on":"off"}">${l.on?"吸合 / 亮":"释放 / 灭"}</span></div>`).join("")}}renderWiresAndCheckTab(){const e=this.lastCheck,t=new Map(this.project.components.map(n=>[n.id,n]));this.elLeftBody.innerHTML=`
      <div class="check-banner ${e.allPassed?"pass":"fail"}">
        <span>${e.allPassed?"✅ 校线通过":"⚠ 校线存在差异"}</span>
        <span style="font-family:var(--font-mono);">${e.passedCount} / ${e.totalExpected} 正确</span>
      </div>
      ${e.ruleWarnings.length>0?`<div class="section-card" style="border-color:var(--red);">${e.ruleWarnings.map(n=>`<div class="section-sub" style="color:#fca5a5;">• ${n.message}</div>`).join("")}</div>`:""}
      <div class="section-card">
        <div class="section-title"><span>已接导线清单 (${this.project.wires.length})</span><span class="part-meta">点击选中</span></div>
        ${this.project.wires.map(n=>{const s=t.get(n.from.compId),o=t.get(n.to.compId),r=this.lastSolve.wirePotentials.get(n.id)??"FLOATING";return`<div class="wire-list-item ${n.id===this.selectedWireId?"selected":""}" data-wid="${n.id}">
              <span class="wire-color-bar" style="background:${n.unplugged?"#ef4444":n.color}"></span>
              <div class="part-info">
                <div class="part-model">${n.wireNo} · ${s?.tag??"?"}:${n.from.termId} → ${o?.tag??"?"}:${n.to.termId}</div>
                <div class="part-meta">${n.gauge} · ${n.lengthMm??"--"}mm · ${n.unplugged?"已拔出":r}</div>
              </div>
            </div>`}).join("")}
      </div>
    `,this.elLeftBody.querySelectorAll("[data-wid]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.wid;this.selectedWireId=s,this.scene.setSelectedWire(s),this.renderWireCard(),this.renderWiresAndCheckTab()})})}renderRightPanel(){if(this.ladMonitor&&(this.ladMonitor.destroy(),this.ladMonitor=null),this.rightTab==="lad"){const e=this.plc.getBlocks(),t=Jt(this.powerState.config.plcProfileId);if(e.length===0){const s=this.plc.getTags(),o=s.filter(a=>a.address.includes("I")||a.address.startsWith("X")),r=s.filter(a=>a.address.includes("Q")||a.address.startsWith("Y"));this.elRightBody.innerHTML=`
          <div class="section-card" style="border-color:rgba(16,217,160,0.5);">
            <div class="section-title">
              <span>🔌 纯硬件接线与 I/O 查点模式（无 PLC 程序）</span>
              <span class="badge on">免程序</span>
            </div>
            <div class="section-sub">
              当前 PLC（<b>${t.brandZh} ${t.model}</b>）未载入任何用户程序。你可以完全自由地按所选元器件完成接线、校线，并通过下方直接点动输出点测试每个接触器 / 继电器 / 指示灯接线是否通畅；随时导入你的程序即可立即进入梯形图监控。
            </div>
            <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px;">
              <button class="btn sm primary" id="btn-empty-import">📂 导入我的 PLC 程序</button>
              <button class="btn sm" id="btn-empty-scl">✍ 编写 ST / SCL</button>
              <button class="btn sm success" id="btn-empty-sample">▶ 载入 ${t.brandZh.split(" ")[0]} 启停示例</button>
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">📥 实时输入信号监视 (DI · 反映物理接线状态)</div>
            <div class="section-sub">合上断路器并按下柜门按钮或接通 24V 线，对应输入点会实时变绿</div>
            <div class="no-prog-grid" id="noprog-di-grid">
              ${o.map(a=>`<div class="io-chip-btn ${a.value?"on":""}" data-np-di="${a.address}">
                    <span>${a.address}</span>
                    <span style="font-size:10px;opacity:0.8;">${a.value?"ON 24V":"OFF"}</span>
                  </div>`).join("")}
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">
              <span>📤 手动点动输出测线 (DO · 点击直接发 24V)</span>
              <button class="btn sm warn" id="btn-noprog-alloff">全部断开</button>
            </div>
            <div class="section-sub">无需写程序，直接点击下方任意输出端子即可给对应 3D 端子送 24V，验证 KM / KA / 指示灯接线</div>
            <div class="no-prog-grid" id="noprog-dq-grid">
              ${r.map(a=>`<button class="io-chip-btn ${a.value?"on":""}" data-np-dq="${a.address}">
                    <span>${a.address}</span>
                    <span style="font-size:10px;">${a.value?"● 输出 24V":"○ 断开"}</span>
                  </button>`).join("")}
            </div>
          </div>
        `,document.getElementById("btn-empty-import").onclick=()=>this.fileInputPlc.click(),document.getElementById("btn-empty-scl").onclick=()=>{this.rightTab="scl",this.syncTabButtons(),this.renderRightPanel()},document.getElementById("btn-empty-sample").onclick=()=>{this.loadBrandPlcProgram(t.brand),this.renderRightPanel(),this.showToast(`▶ 已载入 ${t.brandZh} 启停与超时报警示例程序`)},document.getElementById("btn-noprog-alloff").onclick=()=>{this.plc.clearForces(),r.forEach(a=>this.plc.writeBit(a.address,!1)),this.stepSimulation(0),this.renderRightPanel()},this.elRightBody.querySelectorAll("[data-np-dq]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.npDq,c=!this.plc.readBit(l);this.plc.writeBit(l,c),this.stepSimulation(0),this.syncNoProgramIoGrid()})});return}this.elRightBody.innerHTML=`
        <div class="row" style="margin-bottom:8px;">
          <select class="select" id="lad-block-select" style="flex:1;">
            ${e.map(s=>`<option value="${s.name}" ${s.name===this.selectedBlockName?"selected":""}>${s.type} ${s.name} (${s.language})</option>`).join("")}
          </select>
          <button class="btn sm warn" id="btn-clear-plc-2" title="清空当前程序，切回纯接线模式">清空程序</button>
          <button class="btn sm" id="btn-import-plc-2">导入程序</button>
        </div>
        <div id="lad-monitor-host"></div>
      `;const n=document.getElementById("lad-block-select");n.onchange=()=>{this.selectedBlockName=n.value,this.ladMonitor?.setBlock(n.value)},document.getElementById("btn-import-plc-2").onclick=()=>this.fileInputPlc.click(),document.getElementById("btn-clear-plc-2").onclick=()=>this.clearPlcProgram(),this.ladMonitor=av(document.getElementById("lad-monitor-host"),this.plc,this.selectedBlockName)}else this.rightTab==="io"?this.renderIoWatchTable():this.renderSclEditorTab()}renderIoWatchTable(){const e=this.plc.getTags();this.elRightBody.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <span class="section-sub" style="margin:0;">实时监控与点位强制（支持西门子 I/Q、三菱/汇川 X/Y）</span>
        <button class="btn sm warn" id="btn-clear-forces">解除全部强制</button>
      </div>
      <table class="io-table">
        <thead><tr><th>符号名</th><th>地址</th><th>当前值</th><th>强制调试</th></tr></thead>
        <tbody id="io-watch-tbody">
          ${e.map(t=>`<tr data-addr="${t.address}">
                <td title="${t.comment}">${t.name}</td>
                <td style="color:#94a3b8;">${t.address}</td>
                <td class="io-val-cell"><span class="badge ${t.value?"on":"off"}">${t.value?"TRUE":"FALSE"}</span></td>
                <td>
                  <div class="row" style="gap:3px;">
                    <button class="btn sm" data-f1="${t.address}" style="height:21px;padding:0 5px;">1</button>
                    <button class="btn sm" data-f0="${t.address}" style="height:21px;padding:0 5px;">0</button>
                    <button class="btn sm ${t.forced?"warn":""}" data-fu="${t.address}" style="height:21px;padding:0 5px;">解</button>
                  </div>
                </td>
              </tr>`).join("")}
        </tbody>
      </table>
    `,document.getElementById("btn-clear-forces").onclick=()=>{this.plc.clearForces(),this.renderIoWatchTable()},this.elRightBody.querySelectorAll("[data-f1]").forEach(t=>t.addEventListener("click",()=>{this.plc.forceBit(t.dataset.f1,!0),this.renderIoWatchTable()})),this.elRightBody.querySelectorAll("[data-f0]").forEach(t=>t.addEventListener("click",()=>{this.plc.forceBit(t.dataset.f0,!1),this.renderIoWatchTable()})),this.elRightBody.querySelectorAll("[data-fu]").forEach(t=>t.addEventListener("click",()=>{this.plc.unforceBit(t.dataset.fu),this.renderIoWatchTable()}))}syncIoWatchValues(){if(this.rightTab!=="io")return;const e=document.getElementById("io-watch-tbody");if(!e)return;const t=new Map(this.plc.getTags().map(n=>[n.address,n]));e.querySelectorAll("tr[data-addr]").forEach(n=>{const s=t.get(n.dataset.addr),o=n.querySelector(".io-val-cell");s&&o&&(o.innerHTML=`<span class="badge ${s.value?"on":"off"}">${s.value?"TRUE":"FALSE"}</span>${s.forced?' <span class="badge warn">F</span>':""}`)})}renderSclEditorTab(){this.elRightBody.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <span class="section-sub" style="margin:0;">支持西门子 SCL / 三菱与汇川 ST 结构化文本，一键下载运行</span>
        <button class="btn sm primary" id="btn-download-scl">⬇ 下载到 PLC</button>
      </div>
      <textarea class="scl-editor" id="scl-textarea" spellcheck="false"></textarea>
      <div id="scl-diag" style="margin-top:8px;"></div>
    `;const e=document.getElementById("scl-textarea");e.value=this.sclDraft,e.addEventListener("input",()=>{this.sclDraft=e.value}),document.getElementById("btn-download-scl").onclick=()=>{this.sclDraft=e.value;const n=this.plc.loadSclSource(this.sclDraft,"Main.scl").filter(o=>o.severity==="error"),s=document.getElementById("scl-diag");if(n.length>0)s.innerHTML=n.map(o=>`<div class="section-sub" style="color:#fca5a5;">❌ ${o.message}</div>`).join("");else{this.hasCustomImportedProgram=!0,this.plc.start();const o=this.plc.getBlocks();this.selectedBlockName=o.find(r=>r.type==="OB")?.name??o[0]?.name??"Main",s.innerHTML='<div class="section-sub" style="color:var(--teal);">✅ 已下载并启动扫描！</div>',this.showToast("✅ 已将 ST/SCL 程序下载到 PLC 并启动扫描")}}}collectPlcOutputs(){const e={};for(const t of this.project.components){const n=ot(t.model);if(!(!n||n.category!=="plc"&&n.category!=="plc_io"))for(const s of n.terminals)s.role==="dq"&&s.plcAddr&&(e[s.plcAddr]=this.plc.readBit(s.plcAddr))}return e}stepSimulation(e){const t=this.collectPlcOutputs();let n=uo(this.project,t,this.plc.isRunning());for(const[o,r]of Object.entries(n.plcInputs))this.plc.writeBit(o,r);n.plcPowered&&this.plc.isRunning()&&!n.shortCircuit&&e>0&&this.plc.scan(e);const s=this.collectPlcOutputs();n=uo(this.project,s,n.plcPowered&&this.plc.isRunning()),this.lastSolve=n,this.mainTab==="studio3d"&&(this.scene.refreshLiveStates(n.wirePotentials,n.nodePotentials),this.updateStatusIndicators(),this.ladMonitor?.update(),this.syncNoProgramIoGrid(),this.syncDoorPanelLive(),this.syncIoWatchValues())}syncNoProgramIoGrid(){if(this.rightTab!=="lad"||this.plc.hasProgram())return;const e=document.getElementById("noprog-di-grid");e&&e.querySelectorAll("[data-np-di]").forEach(n=>{const s=n.dataset.npDi,o=this.plc.readBit(s);n.classList.toggle("on",o);const r=n.querySelectorAll("span")[1];r&&(r.textContent=o?"ON 24V":"OFF")});const t=document.getElementById("noprog-dq-grid");t&&t.querySelectorAll("[data-np-dq]").forEach(n=>{const s=n.dataset.npDq,o=this.plc.readBit(s);n.classList.toggle("on",o);const r=n.querySelectorAll("span")[1];r&&(r.textContent=o?"● 输出 24V":"○ 断开")})}updateStatusIndicators(){const e=document.getElementById("plc-pill-text"),t=this.lastSolve.plcPowered,n=this.plc.isRunning(),s=this.plc.hasProgram();this.elPlcPill.classList.toggle("running",t&&n&&!this.lastSolve.shortCircuit),this.elPlcPill.classList.toggle("nopower",!t),e&&(e.textContent=t?this.lastSolve.shortCircuit?"CPU 短路":s?n?`RUN · ${this.plc.getScanCount()}`:"STOP":"无程序(I/O查点)":"CPU 断电"),this.lastSolve.shortCircuit?(this.elFaultBanner.style.display="flex",this.elFaultBanner.textContent=`⚠ ${this.lastSolve.warnings[0]?.message??"电路短路！"}`):this.plc.readBit("M0.2")?(this.elFaultBanner.style.display="flex",this.elFaultBanner.textContent="⚠ 启动超时报警：发出 KM1 命令 5.0s 内未收到运行反馈！请恢复反馈后按“复位 SB3”"):this.plc.readBit("M0.3")?(this.elFaultBanner.style.display="flex",this.elFaultBanner.textContent="⚠ 热过载报警：FR1 热继电器脱扣！请复位 FR1 后按“复位 SB3”"):this.elFaultBanner.style.display="none"}startSimLoop(){let e=performance.now();window.setInterval(()=>{const t=performance.now(),n=Math.min(120,Math.max(10,t-e));e=t,this.stepSimulation(n)},50)}}new Dv;
