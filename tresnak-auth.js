(() => {
'use strict';
const root=document.documentElement;
root.style.setProperty('visibility','hidden','important');
const allowed=new Set(['bizkaia@tresnak.example','araba@tresnak.example','gipuzkoa@tresnak.example']);
const redirect=()=>location.replace('erne.html?destino='+encodeURIComponent(location.pathname.split('/').pop()));
const fail=()=>{redirect()};
const timer=setTimeout(fail,12000);
const script=document.createElement('script');
script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
script.onerror=fail;
script.onload=async()=>{try{
const client=window.supabase.createClient('https://kyrhqkvjcswimyejruyz.supabase.co','sb_publishable_a8vqFoOv4Zsl7GDgowZl0Q_rHdTas4d',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'tresnak-auth-v2',storage:sessionStorage}});
const {data,error}=await client.auth.getUser();
if(error||!allowed.has(data.user?.email?.toLowerCase()))return fail();
clearTimeout(timer);root.style.removeProperty('visibility');
window.addEventListener('pageshow',async e=>{if(e.persisted){root.style.setProperty('visibility','hidden','important');try{const r=await client.auth.getUser();if(r.error||!allowed.has(r.data.user?.email?.toLowerCase()))return fail();root.style.removeProperty('visibility')}catch{fail()}}});
}catch{fail()}};
document.head.appendChild(script);
})();
