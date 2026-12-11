export function priority(r){const score=(['Hazardous','Sanitary'].includes(r.category)?3:0)+(Number(r.quantity)>=20?2:0)+(r.urgency==='High'?3:0)+Math.min(3,Math.floor((Date.now()-new Date(r.createdAt||Date.now()))/86400000));return score>=7?'Urgent':score>=4?'High':score>=2?'Medium':'Low'}
export const transitions={Pending:['Approved','Rejected','Cancelled'],Approved:['Assigned','Cancelled'],Assigned:['In Progress'], 'In Progress':['Collected'],Collected:['Completed']};
export const forecast=values=>values.length?values.slice(-3).reduce((a,b)=>a+b,0)/Math.min(3,values.length):0;
