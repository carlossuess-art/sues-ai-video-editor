import {createHeyGen} from '../src/heygen-avatar.js';
const client=createHeyGen({allowCharge:false});
try{
 if(!client.configured())throw new Error('HEYGEN_API_KEY not configured');
 const p=(await client.getProfile()).data;
 if(!p||typeof p.billing_type!=='string')throw new Error('Unknown account response');
 const looks=(await client.listLooks()).data.map(l=>({id:l.id,name:l.name,status:l.status,engines:l.supported_api_engines}));
 console.log(JSON.stringify({authenticated:true,billingType:p.billing_type,wallet:p.wallet?{remaining:p.wallet.remaining_balance,currency:p.wallet.currency,autoReload:p.wallet.auto_reload?.enabled}:null,plan:p.subscription?.plan,usageCap:p.usage_based?.spending_cap_usd,looks},null,2));
}catch(e){console.error(JSON.stringify({authenticated:false,error:e.message,status:e.status??null}));process.exitCode=2;}
