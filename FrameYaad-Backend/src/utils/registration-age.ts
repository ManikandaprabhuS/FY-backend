/** Date-only eligibility using the store's Asia/Kolkata calendar, not elapsed milliseconds. */
export const ADULT_REGISTRATION_MESSAGE='You must be 18 or older to create an account. Customers under 18 may use the service with a parent or guardian.';
export function latestAdultBirthDate(now=new Date()):string{
 const today=new Date(now.getTime()+330*60_000),year=today.getUTCFullYear()-18,month=today.getUTCMonth();
 const day=Math.min(today.getUTCDate(),new Date(Date.UTC(year,month+1,0)).getUTCDate());
 return `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}
export function isAdultBirthDate(value:string,now=new Date()):boolean{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const parsed=new Date(`${value}T00:00:00.000Z`);
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value&&value>='0001-01-01'&&value<=latestAdultBirthDate(now);
}
