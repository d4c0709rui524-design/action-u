// ACTION U VALUE CALCULATOR — pure calculation functions (no DOM).
// Every function returns plain numbers; invalid input yields null instead of Infinity/NaN.
const VC=(()=>{
 const num=v=>{const n=Number(v);return Number.isFinite(n)?n:0};
 const pos=v=>Math.max(0,num(v));
 const div=(a,b)=>b>0?a/b:null;
 return{
  // 01 TIME VALUE
  timeValue(cost,years){cost=pos(cost);years=pos(years);
   const y=div(cost,years);return{total:cost,perYear:y,perMonth:y==null?null:y/12,perDay:y==null?null:y/365,perHour:y==null?null:y/365/24}},
  // 02 BREAK-EVEN
  breakEven(cost,profitPerCustomer,years,annualRunning=0){
   const invest=pos(cost)+pos(annualRunning)*pos(years),p=pos(profitPerCustomer),yr=pos(years);
   const need=p>0?Math.ceil(invest/p):null;
   return{invest,need,perYear:need==null?null:div(need,yr),perMonth:need==null||!(yr>0)?null:need/yr/12}},
  // 03 COST PER VISIT
  costPerVisit(cost,monthlyVisits,years){const perYear=pos(monthlyVisits)*12,total=perYear*pos(years);
   return{perYear,total,perVisit:div(pos(cost),total)}},
  // 04 INVISIBLE COST (rates in %)
  improvement({monthlyVisits,rateNow,rateAfter,closeRate,profitPerDeal,cost,annualRunning}){
   const visits=pos(monthlyVisits)*12,now=visits*pos(rateNow)/100,after=visits*pos(rateAfter)/100,
    addInq=after-now,addDeals=addInq*pos(closeRate)/100,addProfit=addDeals*pos(profitPerDeal),
    net=addProfit-pos(annualRunning),payback=net>0?pos(cost)/net:null;
   return{visits,now,after,addInq,addDeals,addProfit,net,payback}},
  // 05 COST COMPARISON — how many months/units of another cost equal the web cost
  compare(cost,amount){const a=pos(amount);return a>0?pos(cost)/a:null},
  // 06 TOTAL COST OF OWNERSHIP
  tco({initial,maintMonthly,serverMonthly,domainYearly,updateYearly,otherYearly,years}){
   const annual=(pos(maintMonthly)+pos(serverMonthly))*12+pos(domainYearly)+pos(updateYearly)+pos(otherYearly),
    y=pos(years),total=pos(initial)+annual*y;
   return{initial:pos(initial),annual,running:annual*y,total,perDay:y>0?total/(y*365):null}},
  // 07 PAYMENT PLAN (example split, does not change the total)
  split(cost,ratios=[.3,.3,.4]){const c=pos(cost);const parts=ratios.map(r=>Math.round(c*r));parts[parts.length-1]=c-parts.slice(0,-1).reduce((a,b)=>a+b,0);return parts}
 }
})();
if(typeof module!=='undefined')module.exports=VC;
