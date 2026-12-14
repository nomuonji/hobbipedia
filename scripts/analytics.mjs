// Only an explicitly configured GA4 web stream on the canonical production host.
export function analyticsMarkup(origin, measurementId) {
  if (!measurementId) return '';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) throw Error('Invalid GA4 measurement ID');
  if (origin !== 'https://hobbipedia.antonbase.com') return '';
  const id=JSON.stringify(measurementId), expected=JSON.stringify(origin);
  return '<script>(function(){if(location.origin!=='+expected+'||navigator.globalPrivacyControl===true)return;var id='+id+';window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}window.gtag=gtag;var ref="";try{ref=new URL(document.referrer).origin}catch(e){}var clean=location.origin+location.pathname;gtag("js",new Date());gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:clean,page_referrer:ref});gtag("event","page_view",{send_to:id,page_location:clean,page_referrer:ref});var script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(script)})();</script>';
}
