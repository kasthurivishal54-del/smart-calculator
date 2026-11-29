const $ = (id) => document.getElementById(id);
let expression = "";
let currentResult = 0;
let sessionRecords = [];
const sampleRecords = [
  {expr:"125 × 10",type:"Multiplication",result:"1,250",time:"29 Nov 2026, 10:42 AM"},
  {expr:"850 + 275.50",type:"Addition",result:"1,125.50",time:"29 Nov 2026, 10:18 AM"},
  {expr:"15% of 2,400",type:"Percentage",result:"360",time:"28 Nov 2026, 04:35 PM"},
  {expr:"945 ÷ 9",type:"Division",result:"105",time:"28 Nov 2026, 02:12 PM"},
  {expr:"72.5 − 18.25",type:"Subtraction",result:"54.25",time:"27 Nov 2026, 11:06 AM"},
  {expr:"48 × 12.5",type:"Multiplication",result:"600",time:"27 Nov 2026, 09:40 AM"},
  {expr:"560 + 440",type:"Addition",result:"1,000",time:"26 Nov 2026, 03:22 PM"},
  {expr:"12.5% of 800",type:"Percentage",result:"100",time:"26 Nov 2026, 10:14 AM"}
];
let records = [...sampleRecords];
function fmt(n){return Number(n.toFixed(8)).toLocaleString("en-IN",{maximumFractionDigits:8});}
function updateDisplay(){ $("expression").textContent=expression||"0"; $("displayResult").textContent=expression?preview():"0"; }
function preview(){try{return fmt(evaluate(expression));}catch{return "—";}}
function evaluate(raw){
  let s=raw.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/,/g,"").trim();
  if(!s) return 0;
  // Percentage is treated as a postfix percentage: 200 × 10% = 20, and standalone 10% = 0.1.
  s=s.replace(/(\d+(?:\.\d+)?)%/g,"($1/100)");
  if(!/^[0-9+\-*/().\s]+$/.test(s)) throw Error("Invalid expression");
  const result=Function('"use strict";return ('+s+')')();
  if(!Number.isFinite(result)) throw Error("Invalid calculation");
  return result;
}
function addValue(v){
  if(v==="." && /(?:^|[+\-×÷])\d*\.\d*$/.test(expression)) return;
  if(/[+\-×÷]/.test(v) && !expression && v!=="−") return;
  if(/[+\-×÷]/.test(v) && /[+\-×÷]$/.test(expression)) expression=expression.slice(0,-1);
  expression+=v; updateDisplay();
}
function getType(s){if(s.includes("%"))return "Percentage";if(s.includes("+"))return "Addition";if(s.includes("−"))return "Subtraction";if(s.includes("×"))return "Multiplication";if(s.includes("÷"))return "Division";return "Calculation";}
function calculate(){
  if(!expression)return;
  try{
    const value=evaluate(expression), result=fmt(value);
    const now=new Date().toLocaleString("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
    records.unshift({expr:expression,type:getType(expression),result,time:now});
    sessionRecords.unshift(records[0]); currentResult=value;
    expression=result.replace(/,/g,""); updateDisplay(); render();
    toast("Calculation saved to history");
  }catch{toast("Please enter a valid calculation");}
}
function render(){
  $("totalCount").textContent=String(records.length).padStart(2,"0");
  $("latestResult").textContent=records[0]?.result||"—";
  $("recentList").innerHTML=records.slice(0,5).map(r=>`<div class="activity-item"><div class="activity-symbol">${r.type==="Percentage"?"%":"∑"}</div><div class="activity-info"><b>${r.expr}</b><small>${r.type} · ${r.time}</small></div><div class="activity-result">${r.result}</div></div>`).join("");
  $("historyRows").innerHTML=records.map(r=>`<tr><td>${r.expr}</td><td><span class="type-pill">${r.type}</span></td><td>${r.result}</td><td>${r.time}</td><td><span class="success">● Completed</span></td></tr>`).join("");
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900);}
document.querySelectorAll(".key").forEach(k=>k.addEventListener("click",()=>{
  const a=k.dataset.action,v=k.dataset.value;
  if(a==="clear"){expression="";updateDisplay();}
  else if(a==="backspace"){expression=expression.slice(0,-1);updateDisplay();}
  else if(a==="equals")calculate();
  else if(a==="sign"){if(expression)expression=expression.startsWith("-")?expression.slice(1):"-"+expression;updateDisplay();}
  else if(v)addValue(v);
}));
document.addEventListener("keydown",e=>{
  if(/^[0-9.]$/.test(e.key))addValue(e.key);
  else if(e.key==="+")addValue("+");
  else if(e.key==="-")addValue("−");
  else if(e.key==="*")addValue("×");
  else if(e.key==="/"){e.preventDefault();addValue("÷");}
  else if(e.key==="%")addValue("%");
  else if(e.key==="Enter"||e.key==="=")calculate();
  else if(e.key==="Backspace"){expression=expression.slice(0,-1);updateDisplay();}
  else if(e.key==="Escape"){expression="";updateDisplay();}
});
function showHistory(){ $("calculatorView").classList.add("hidden");$("historyView").classList.remove("hidden");$("navHistory").classList.add("active");$("navCalculator").classList.remove("active");}
function showCalculator(){ $("historyView").classList.add("hidden");$("calculatorView").classList.remove("hidden");$("navCalculator").classList.add("active");$("navHistory").classList.remove("active");}
$("navHistory").onclick=showHistory;$("viewAll").onclick=showHistory;$("backToCalc").onclick=showCalculator;$("navCalculator").onclick=showCalculator;
$("clearHistory").onclick=()=>{records=[];render();toast("History cleared");};
$("helpBtn").onclick=()=>toast("Use the keypad or your keyboard. Press Enter to calculate.");
render();updateDisplay();