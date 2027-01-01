/* Unraveled public games only. Optional, first-party choice; no names, answers, case data or ad targeting. */
(() => {
  'use strict';
  const script=document.currentScript;
  const game=script?.dataset.game||'';
  const ID='G-FM31FSY80T', pref='ur-game-stats-v1', owner='ur-notrack', disable='ga-disable-'+ID;
  const host=location.hostname;
  const production=(host==='theunraveledreview.github.io'&&location.pathname.startsWith('/puzzle-room/'))||
    host==='thirteenth-hour-masquerade.ripplingflame1.chatgpt.site'||host==='wicked-valentine.ripplingflame1.chatgpt.site';
  const blocked=()=>!production||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const write=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
  const override=new URLSearchParams(location.search).get('notrack');
  if(override==='1'){write(owner,'1');write(pref,'no')}
  if(override==='0'){write(owner,null);write(pref,null)}
  let choice=override==='1'?'no':read(pref),loaded=false,dismissed=false,started=false,finished=false,ended=new Set(),base={};
  window[disable]=true;
  const allowed=()=>!blocked()&&override!=='1'&&!read(owner)&&choice==='yes';
  const fields=new Set(['game_mode','game_ending','puzzle_id','hint_kind','hint_level','level','score','result','hints_used','puzzles_solved','elapsed_seconds']);
  function safe(p={}) {
    const out={};
    for(const [k,v] of Object.entries(p)) if(fields.has(k)){
      if(typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100000)out[k]=Math.round(v);
      else if(typeof v==='string'&&/^[a-z0-9_\-]{1,40}$/.test(v))out[k]=v;
    }
    return out;
  }
  const queue=()=>{window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};return window.gtag};
  function configure(){
    if(!allowed())return false;
    window[disable]=false;
    if(!loaded){
      loaded=true;
      const g=queue();
      g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      g('js',new Date());
      let ref='';try{ref=document.referrer?new URL(document.referrer).origin:''}catch{}
      g('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:ref});
      g('event','page_view',{game_id:game,page_location:location.origin+location.pathname,page_referrer:ref});
      const t=document.createElement('script');t.src='https://www.googletagmanager.com/gtag/js?id='+ID;t.async=true;document.head.append(t);
    }
    return true;
  }
  function emit(kind,p={}){
    try{
      if(!allowed()||!configure()||!game||!/^([a-z0-9_]{1,32})$/.test(game))return;
      const event=game+'_'+kind;
      if(event.length>40||!/^[a-z0-9_]+$/.test(event))return;
      window.gtag('event',event,{game_id:game,...safe(base),...safe(p)});
    }catch{/* Analytics must never interrupt gameplay. */}
  }
  function prepare(p={}){base=safe(p);started=false;finished=false;ended=new Set()}
  function touch(p={}){if(!started){base={...base,...safe(p)};started=true;emit('start')}}
  function start(p={}){prepare(p);touch()}
  function resume(p={}){if(!started){base={...base,...safe(p)};started=true;emit('resume')}}
  function complete(p={},suffix='complete'){if(!started||finished)return;finished=true;emit(suffix,p)}
  function hint(p={}){touch();emit('hint',p)}
  function mode(v){base.game_mode=v;emit('mode',{game_mode:v})}
  function solved(p){if(started)emit('puzzle_solved',p)}
  function ending(v,p={}){if(!started||ended.has(v))return;ended.add(v);if(/^[a-z0-9_]{1,20}$/.test(v))emit('ending_'+v,{...p,game_ending:v})}
  function choose(v){choice=v;write(pref,v);if(v==='yes'&&override!=='1')write(owner,null);window[disable]=!allowed();if(allowed()){if(loaded)queue()('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});configure()}else if(loaded)queue()('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});draw()}
  let notice;
  function draw(){
    if(!document.body||!production)return;
    if(!notice){notice=document.createElement('aside');notice.id='ur-analytics';notice.setAttribute('aria-label','Gameplay statistics preferences');
      notice.style.cssText='position:fixed;right:8px;bottom:8px;max-width:min(340px,calc(100% - 16px));z-index:2147483000;background:#fffaf1;color:#30271f;border:1px solid #a58e6c;border-radius:9px;padding:8px;box-shadow:0 3px 14px #0003;font:14px/1.35 system-ui,sans-serif;text-align:left';document.body.append(notice)}
    notice.replaceChildren();
    const btn=(label,fn)=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='display:inline-block;min-height:36px;margin:3px;padding:6px 10px;font:14px system-ui,sans-serif;background:#fff;color:#3a251c;border:1px solid #a58e6c;border-radius:5px;cursor:pointer';b.addEventListener('click',fn);return b};
    const show=()=>{notice.replaceChildren();let p=document.createElement('p');p.style.cssText='margin:0 0 4px;font:14px/1.35 system-ui,sans-serif;color:#30271f';p.textContent=blocked()||override==='1'?'Gameplay statistics are disabled by your privacy or test setting.':'Help us improve these games? Optional Google Analytics cookies count visits, starts, hints and endings. No answers or names are sent.';notice.append(p);
      if(!blocked()&&override!=='1')notice.append(btn('Allow stats',()=>choose('yes')),btn('No thanks',()=>choose('no')));
      const a=document.createElement('a');a.href='https://policies.google.com/technologies/partner-sites';a.target='_blank';a.rel='noopener noreferrer';a.textContent='How Google uses data';a.style.cssText='display:inline;color:#65432b;text-decoration:underline;font:12px system-ui,sans-serif;margin:4px';notice.append(a,btn('Close',()=>{dismissed=true;draw()}))};
    if(!choice&&!dismissed&&!blocked()&&override!=='1'){show()}else notice.append(btn('Gameplay stats: '+(allowed()?'on':'off'),show));
  }
  window.UAA={prepare,touch,start,resume,complete,hint,mode,solved,ending,event:emit};
  if(allowed())configure();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',draw,{once:true});else draw();
})();
