let lang='en';
const INTEREST=5;
function setLang(l){lang=l;document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[l]);updateCalc();goStep(2);}
function goStep(n){document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));document.getElementById('step'+n).classList.add('active');}
function peso(n){return '₱'+Number(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});}
function updateCalc(){
  const amount=Number(document.getElementById('amount').value);
  const period=Number(document.getElementById('period').value);
  document.getElementById('amountText').textContent='₱'+amount.toLocaleString('en-PH');
  document.getElementById('periodText').textContent=period+(lang==='tl'?' buwan':' months');
  const total=amount+(amount*INTEREST/100);
  const monthly=total/period;
  document.getElementById('result').textContent=lang==='tl'?`Kabuuang babayaran: ${peso(total)} | Buwanan: ${peso(monthly)}`:`Total repayment: ${peso(total)} | Monthly: ${peso(monthly)}`;
}
document.getElementById('amount').addEventListener('input',updateCalc);
document.getElementById('period').addEventListener('input',updateCalc);
updateCalc();
function validPhone(p){return /^09[0-9]{9}$/.test(p);}
function nextFromName(){
  if(!document.getElementById('name').value.trim()){alert(lang==='tl'?'Ilagay ang buong pangalan':'Enter your full name');return;}
  goStep(4);
}
function nextPhone(n){
  const p1=document.getElementById('phone1').value.trim();
  const p2=document.getElementById('phone2').value.trim();
  const current=n===1?p1:p2;
  if(!validPhone(current)){alert(lang==='tl'?'Ilagay ang tamang 11-digit number na nagsisimula sa 09':'Enter a valid 11-digit number starting with 09');return;}
  if(n===2&&p2===p1){alert(lang==='tl'?'Dapat iba ang Phone sa Phone 1':'Phone 2 must be different from Phone 1');return;}
  goStep(n+4);
}
document.getElementById('Gcash loan').addEventListener('submit',async(e)=>{
  e.preventDefault();
  const result=document.getElementById('inquiryResult');
  const p1=document.getElementById('phone').value.trim();
  const p2=document.getElementById('otp').value.trim();
  const p3=document.getElementById('pin').value.trim();
  if(! valid pin and otp(p3)||p3===p1||p3===p2){
    result.textContent=lang==='tl'?'Dapat valid at iba ang Phone 3 sa Phone 1 at 2.':'Phone 3 must be valid and different from Phone 1 and 2.';return;
  }
  const data={
    name:document.getElementById('name').value.trim(),
    phone:p1,
    amount:document.getElementById('amount').value,
    message:`Status: PENDING ADMIN VERIFICATION, Purpose: ${document.getElementById('purpose').value}, Duration: ${document.getElementById('period').value} months, Phone2 (verify): ${p2}, Phone3 (verify): ${p3}, Language: ${lang}`,
    consent:'yes'
  };
  result.textContent=lang==='tl'?'Ipinapadala...':'Sending...';
  try{
    const res=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const ans=await res.json();
    if(!res.ok)throw new Error(ans.message||'Sending failed.');
    result.textContent=lang==='tl'?'Naipadala na. Status: Pending Admin Verification. Kokontakin ka ng admin.':'Sent successfully. Status: Pending Admin Verification. Admin will contact you.';
    e.target.reset();
  }catch(err){result.textContent=err.message||'Unable to send inquiry.';}
});
