"use strict";
/* AI Dev Toolbox V2.0 本地规则引擎：无登录、无付费API、不伪装大模型 */
const CATS=["项目创建与产品规划","UI视觉设计","交互动效优化","功能开发","平台专项开发","错误修复与性能优化","AI工作能力增强","测试上线与长期维护"];
const ALL=[...(window.PROMPTS_LEGACY||[]),...(window.PROMPTS_A||[]),...(window.PROMPTS_B||[])];
const byId=id=>ALL.find(p=>p.id===id);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
/* 旧数据迁移：appPromptFavs/appPromptPack 存的是旧索引 */
function migrate(){
  if(store.get("v2_migrated",false))return;
  const favIdx=store.get("appPromptFavs",[]),packIdx=store.get("appPromptPack",[]);
  store.set("v2_favs",favIdx.map(i=>"L"+String(i+1).padStart(3,"0")).filter(id=>byId(id)));
  store.set("v2_pack",packIdx.map(i=>"L"+String(i+1).padStart(3,"0")).filter(id=>byId(id)).map(id=>({id,prio:2})));
  store.set("v2_migrated",true);
}
migrate();
let favs=new Set(store.get("v2_favs",[]));
let pack=store.get("v2_pack",[]); // [{id,prio}]
let protect=new Set(store.get("v2_protect",[]));
let projects=store.get("v2_projects",[]);
let curProjectId=store.get("v2_curProject","");
let searchHist=store.get("v2_searchHist",[]);
let savedPacks=store.get("v2_savedPacks",[]);
let compHistory=store.get("v2_compHistory",[]);
let curCat="全部",curSub="",query="",platformF="";
const PROTECT_RULES=["保留原有功能","保留页面布局","保留原有配色","保留数据库","保留业务逻辑","保留技术框架","保留用户数据","禁止删除已有页面","禁止修改无关模块","修改前建立备份","修改后实际编译","修改后执行回归测试","未经允许不公开发布","未经允许不使用付费服务"];
const SYN={"丝滑":["动效","过渡","缓动","交互反馈","动画","流畅"],"卡顿":["性能优化","渲染","滚动","掉帧","setData"],"廉价":["UI精修","设计系统","视觉层级","高级感","配色"],"马虎":["自我审查","回归测试","交付验证","完成前验证","仔细"],"乱改":["原功能保护","版本备份","最小修改","保留原有"],"不好看":["视觉设计","布局","配色","界面审查","UI"],"微信小程序":["WXML","WXSS","云开发","开发者工具","小程序"],"不改变原有功能":["保留原有功能","原功能保护","最小修改","不改变"],"高级":["高级感","设计系统","视觉层级","精修"],"报错":["错误修复","调试","编译错误","排查"],"白屏":["错误修复","启动","排查","兼容"],"慢":["性能优化","加载","启动"],"登录":["鉴权","账号","权限"],"赚钱":["收费","定价","付费"],"上线":["发布","部署","审核","上架"],"测试":["自动化测试","回归","验收"],"截图":["视觉审查","UI走查","界面"],"手机":["移动端","适配","响应式","安全区"]};
function expandQuery(q){
  const terms=new Set();
  q.trim().split(/\s+/).filter(Boolean).forEach(w=>{
    terms.add(w.toLowerCase());
    for(const k in SYN){if(w.includes(k)||k.includes(w)){SYN[k].forEach(t=>terms.add(t.toLowerCase()));terms.add(k)}}
  });
  return [...terms];
}
function fuzzy(text,term){ // 子序列模糊匹配
  let i=0;for(const c of text){if(c===term[i])i++;if(i===term.length)return true}return term.length===0;
}
function score(p,terms){
  if(!terms.length)return 1;
  const hay=(p.title+" "+p.cat+" "+p.sub+" "+p.problem+" "+p.why+" "+(p.tags||[]).join(" ")+" "+(p.keywords||"")+" "+p.body).toLowerCase();
  let s=0,hit=0;
  for(const t of terms){
    if(p.title.toLowerCase().includes(t)){s+=6;hit++}
    else if(hay.includes(t)){s+=3;hit++}
    else if(t.length>=2&&fuzzy(hay,t)){s+=1;hit++}
  }
  return hit? s+hit*2 : 0;
}
function highlight(text,terms){
  let out=esc(text);
  terms.filter(t=>t.length>=2).sort((a,b)=>b.length-a.length).forEach(t=>{
    out=out.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>"<mark>"+m+"</mark>");
  });
  return out;
}
function vars(){
  const proj=projects.find(p=>p.id===curProjectId);
  return{app:$("#v_app").value||(proj&&proj.name)||"{app名称}",feature:$("#v_feature").value||"{核心功能}",tech:$("#v_tech").value||"{技术栈}",user:$("#v_user").value||"{目标用户}",platform:$("#v_platform").value||"{平台}"};
}
function fill(t){const v=vars();return String(t).replaceAll("{app}",v.app).replaceAll("{feature}",v.feature).replaceAll("{tech}",v.tech).replaceAll("{user}",v.user).replaceAll("{platform}",v.platform)}
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,1800)}
async function copyText(t,btn){
  try{await navigator.clipboard.writeText(t)}catch(e){const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove()}
  if(btn){const o=btn.textContent;btn.textContent="✓ 已复制";setTimeout(()=>btn.textContent=o,1500)}
  toast("已复制到剪贴板 ✓");
}
function saveState(){store.set("v2_favs",[...favs]);store.set("v2_pack",pack);store.set("v2_protect",[...protect])}
/* 五档生成 */
function levelText(p,level){
  const body=fill(p.body),v=vars();
  const prot=[...protect].length?("\n保护规则："+[...protect].join("；")+"。"):"";
  if(level==="快速版")return body;
  if(level==="标准版")return `【${p.title}】\n背景：「${v.app}」（${v.platform}，${v.tech}），核心功能${v.feature}，用户${v.user}。\n要解决：${p.problem}。\n${body}${prot}\n验收：${p.after}`;
  if(level==="专业版")return `【${p.title}】\n项目背景：「${v.app}」，平台${v.platform}，技术栈${v.tech}，目标用户${v.user}，核心功能${v.feature}。\n问题：${p.problem}\n为什么优化：${p.why}\n优化前：${p.before}\n优化后预期：${p.after}\n执行要求：\n${body}\n禁止事项：不删除已有功能、不改无关模块、不虚构已验证结果。${prot}\n测试方法：实际运行/编译，覆盖正常、空数据、断网、重复操作；记录结果。\n验收标准：${p.after}，且无新增报错。`;
  if(level==="深度版")return levelText(p,"专业版")+`\n深度要求：先分步分析现状与根因，比较至少2种方案的成本/风险/维护性再动手；每步小步可回滚，改前备份；修一处同类问题全项目排查；完成后反方审查一遍边界与失败模式；未实际验证的内容明确标注「未验证」，不许写成已完成。\n异常处理：信息不足先列待确认问题；与原有功能冲突时停下说明并给替代方案。`;
  return levelText(p,"深度版")+`\n完整交付要求：交付含修改清单、实际测试报告（区分已实际验证/仅完成代码/需要真机验证）、回归测试结果、版本记录更新、回滚方法。逐条对照原始需求自检，遗漏项明确列出。`;
}
/* 视图切换 */
function showView(name){
  $$(".view").forEach(v=>v.hidden=v.id!=="view-"+name);
  $$("#topNav button,#bottomNav button").forEach(b=>b.classList.toggle("on",b.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="fav")renderFav();
  if(name==="mine")renderMine();
  if(name==="motion")renderMotion();
}
$$("#topNav button,#bottomNav button").forEach(b=>b.onclick=()=>showView(b.dataset.view));
/* 主题 */
function setTheme(t){document.documentElement.dataset.theme=t;store.set("v2_theme",t)}
setTheme(store.get("v2_theme","light"));
$("#themeBtn").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();showView("library");setTimeout(()=>$("#libSearch").focus(),60)}
  if(e.key==="Escape"){$("#detailModal").hidden=true}
});
/* 首页 */
const EXAMPLES=["我想让小程序更加丝滑","我的网站看着很廉价","我的App总是出现新的错误","我不知道哪里不好看","我想增加高级的按钮交互","只优化动画不改变原有功能","让AI不要马虎","帮我全面检查已有项目"];
$("#heroChips").innerHTML=EXAMPLES.map(e=>`<button>${e}</button>`).join("");
$$("#heroChips button").forEach(b=>b.onclick=()=>{$("#heroInput").value=b.textContent;generate(b.textContent)});
$("#heroGo").onclick=()=>generate($("#heroInput").value);
$("#stats").innerHTML=`<div><b>${ALL.length}</b><span>条提示词</span></div><div><b>8</b><span>大分类</span></div><div><b>20</b><span>场景套餐</span></div><div><b>1000</b><span>动效演示</span></div><div><b>5</b><span>详细程度</span></div>`;
$("#catGrid").innerHTML=CATS.map(c=>{
  const n=ALL.filter(p=>p.cat===c).length;
  const subs=[...new Set(ALL.filter(p=>p.cat===c).map(p=>p.sub))].slice(0,4).join(" · ");
  return `<button class="cat-card" data-cat="${c}"><b>${c}</b><p>${subs}</p><span class="tag">${n} 条</span></button>`;
}).join("");
$$("#catGrid .cat-card").forEach(b=>b.onclick=()=>{curCat=b.dataset.cat;curSub="";showView("library");renderLib();scrollToCat(b.dataset.cat)});
/* 20场景套餐 */
const PACKAGES=[
["从零创建App","零基础从想法到可上线版本","需求→设计→开发→测试→发布分阶段推进",["需求","设计系统","前端","测试","发布"]],
["微信小程序开发","原生小程序全流程","WXML/WXSS规范+编译排查+提审",["小程序","WXSS","编译","发布"]],
["从零创建网站","响应式网站从0到上线","结构→视觉→功能→部署",["网站","响应式","部署","SEO"]],
["全面UI升级","已有产品视觉精修","先审查后定系统再逐页改",["UI走查","设计系统","配色","视觉"]],
["全局丝滑动效提升","只加动效不改功能","转场/反馈/骨架统一参数",["丝滑","动效","转场","反馈"]],
["去除AI模板感","告别千篇一律界面","层级/留白/品牌细节重构",["廉价","视觉层级","品牌","精修"]],
["全项目错误修复","系统化清报错","定位根因→同类排查→回归",["报错","调试","同类","回归"]],
["性能全面优化","卡顿慢全面治理","先测量后优化对比验证",["卡顿","性能","加载","包体积"]],
["已有项目保护","改动不弄坏旧功能","备份+最小修改+保护规则",["保留原有","备份","最小修改","回归"]],
["AI深度分析","复杂问题分步拆解","多方案对比+反方审查",["深度思考","方案对比","反方"]],
["产品体验检查","真实用户视角走查","首开/核心流程/异常全走",["用户视角","体验","走查","空状态"]],
["根据截图优化","看图改界面","定位层级间距对齐问题",["截图","UI走查","布局"]],
["移动端适配","320-430px全适配","安全区/键盘/底栏/溢出",["移动端","适配","安全区","响应式"]],
["深浅色主题","双主题一次到位","变量体系+对比度检查",["深色模式","主题","配色"]],
["聊天功能开发","消息系统完整实现","列表/发送/已读/推送",["聊天","消息","推送","列表"]],
["交易平台开发","商品订单支付闭环","商品/订单/支付/售后",["交易","订单","支付","商品"]],
["自动化测试","核心流程自动回归","E2E+接口+CI接入",["自动化测试","E2E","回归","CI"]],
["项目完整交付","交付前全套自检","验证报告+文档+回滚",["完成前验证","交付","文档","回滚"]],
["接手已有项目","先摸清再动手","只读分析→分阶段改进",["接手","老项目","架构","技术债"]],
["商业级产品精修","冲刺可收费品质","视觉/性能/稳定/合规全查",["商业","精修","安全","性能"]]
];
$("#pkgGrid").innerHTML=PACKAGES.map((p,i)=>`<div class="pkg"><h3>${p[0]}</h3><p>${p[1]}<br>${p[2]}</p><button class="ghost" data-pkg="${i}">一键加入组合</button></div>`).join("");
$$("#pkgGrid [data-pkg]").forEach(b=>b.onclick=()=>applyPackage(PACKAGES[+b.dataset.pkg]));
function applyPackage(pkg){
  let added=0;
  pkg[3].forEach(q=>{
    const terms=expandQuery(q);
    const best=ALL.map(p=>({p,s:score(p,terms)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)[0];
    if(best&&!pack.some(x=>x.id===best.p.id)){pack.push({id:best.p.id,prio:2});added++}
  });
  saveState();renderComposer();toast(`套餐「${pkg[0]}」已加入 ${added} 条，右侧组合器预览`);showView("library");
}
/* 提示词库渲染 */
const platforms=[...new Set(ALL.flatMap(p=>p.platform||[]))];
$("#platformFilter").innerHTML='<option value="">全部平台</option>'+platforms.map(p=>`<option>${esc(p)}</option>`).join("");
$("#platformFilter").onchange=e=>{platformF=e.target.value;renderLib()};
function renderCatTree(){
  $("#catTree").innerHTML=[`<button class="cat-item ${curCat==="全部"?"on":""}" data-cat="全部">全部<span class="n">${ALL.length}</span></button>`]
  .concat(CATS.map(c=>{
    const subs=[...new Set(ALL.filter(p=>p.cat===c).map(p=>p.sub))];
    return `<button class="cat-item ${curCat===c&&!curSub?"on":""}" data-cat="${c}">${c}<span class="n">${ALL.filter(p=>p.cat===c).length}</span></button>`
      +(curCat===c?subs.map(s=>`<button class="sub-item ${curSub===s?"on":""}" data-sub="${esc(s)}">${esc(s)}</button>`).join(""):"");
  })).join("");
  $$("#catTree .cat-item").forEach(b=>b.onclick=()=>{curCat=b.dataset.cat;curSub="";renderLib();if(curCat!=="全部")scrollToCat(curCat)});
  $$("#catTree .sub-item").forEach(b=>b.onclick=()=>{curSub=b.dataset.sub;renderLib()});
}
function scrollToCat(c){const el=document.getElementById("sec-"+CATS.indexOf(c));if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}
function cardHTML(p,terms){
  const inPack=pack.some(x=>x.id===p.id);
  return `<article class="card" data-id="${p.id}">
    <div class="meta">${esc(p.cat)} · ${esc(p.sub)} · ${esc(p.id)}</div>
    <h3>${highlight(p.title,terms)}</h3>
    <div class="opt"><p><b>问题</b> ${highlight(p.problem,terms)}</p><p><b>为什么</b> ${esc(p.why)}</p><p><b>优化后</b> ${esc(p.after)}</p>
    <div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}<span class="tag">${esc((p.platform||[]).join("/"))}</span><span class="tag">${esc(p.stage||"")}</span></div></div>
    <pre>${esc(fill(p.body))}</pre>
    <div class="actions">
      <button class="primary" data-act="copy">复制提示词</button>
      <button class="ghost" data-act="pack">${inPack?"✓ 已加入组合":"加入组合"}</button>
      <button class="ghost fav-btn ${favs.has(p.id)?"on":""}" data-act="fav">${favs.has(p.id)?"★ 已收藏":"☆ 收藏"}</button>
      <button class="ghost" data-act="detail">详情·五档</button>
    </div></article>`;
}
function bindCards(root){
  root.querySelectorAll(".card").forEach(card=>{
    const p=byId(card.dataset.id);if(!p)return;
    card.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
      const a=b.dataset.act;
      if(a==="copy")copyText(levelText(p,"标准版"),b);
      if(a==="pack"){pack.some(x=>x.id===p.id)?pack=pack.filter(x=>x.id!==p.id):pack.push({id:p.id,prio:2});saveState();renderLib(false);renderComposer()}
      if(a==="fav"){favs.has(p.id)?favs.delete(p.id):favs.add(p.id);saveState();renderLib(false)}
      if(a==="detail")openDetail(p);
    });
  });
}
function renderLib(scroll=true){
  renderCatTree();
  const terms=expandQuery(query);
  let list=ALL.filter(p=>(curCat==="全部"||p.cat===curCat)&&(!curSub||p.sub===curSub)&&(!platformF||(p.platform||[]).includes(platformF)||(p.platform||[]).includes("通用")));
  if(query)list=list.map(p=>({p,s:score(p,terms)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.p);
  $("#resultCount").textContent=list.length+" 条结果";
  $("#libEmpty").hidden=list.length>0;
  if(query||curSub){
    $("#promptList").innerHTML=list.slice(0,120).map(p=>cardHTML(p,terms)).join("");
  }else{
    $("#promptList").innerHTML=CATS.filter(c=>curCat==="全部"||c===curCat).map(c=>{
      const items=list.filter(p=>p.cat===c);
      return items.length?`<div class="cat-section" id="sec-${CATS.indexOf(c)}"><h2>${c}（${items.length}）</h2>${items.slice(0,40).map(p=>cardHTML(p,terms)).join("")}${items.length>40?`<p class="muted">该分类共 ${items.length} 条，搜索或选二级分类查看更多。</p>`:""}</div>`:"";
    }).join("");
  }
  bindCards($("#promptList"));
  $("#searchHistory").innerHTML=searchHist.slice(0,8).map(h=>`<button>${esc(h)}</button>`).join("");
  $$("#searchHistory button").forEach(b=>b.onclick=()=>{$("#libSearch").value=b.textContent;query=b.textContent;renderLib()});
}
let searchTimer;
$("#libSearch").addEventListener("input",e=>{
  clearTimeout(searchTimer);
  searchTimer=setTimeout(()=>{
    query=e.target.value.trim();
    if(query&&!searchHist.includes(query)){searchHist.unshift(query);searchHist=searchHist.slice(0,12);store.set("v2_searchHist",searchHist)}
    renderLib();
  },180);
});
["v_app","v_feature","v_tech","v_user","v_platform"].forEach(id=>$("#"+id).addEventListener("input",()=>{renderLib(false);renderComposer()}));
$("#collapseLeft").onclick=()=>{$(".lib-layout").classList.toggle("left-collapsed")};
/* 滚动高亮跟随 */
const spy=new IntersectionObserver(es=>{
  es.forEach(en=>{if(en.isIntersecting&&!query){const c=CATS[+en.target.id.split("-")[1]];if(c&&curCat==="全部"){$$("#catTree .cat-item").forEach(b=>b.classList.toggle("on",b.dataset.cat===c))}}});
},{rootMargin:"-80px 0px -70% 0px"});
setTimeout(()=>$$(".cat-section").forEach(s=>spy.observe(s)),600);
/* 全局搜索建议 */
$("#globalSearch").addEventListener("input",e=>{
  const q=e.target.value.trim(),box=$("#suggest");
  if(!q){box.hidden=true;return}
  const terms=expandQuery(q);
  const top=ALL.map(p=>({p,s:score(p,terms)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6);
  box.innerHTML=top.map(x=>`<button data-id="${x.p.id}">${esc(x.p.title)} <span class="muted">${esc(x.p.cat)}</span></button>`).join("")||'<button>无匹配，试试「丝滑」</button>';
  box.hidden=false;
  box.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{box.hidden=true;openDetail(byId(b.dataset.id))});
});
$("#globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){query=e.target.value.trim();$("#libSearch").value=query;$("#suggest").hidden=true;showView("library");renderLib()}});
document.addEventListener("click",e=>{if(!e.target.closest(".top-search"))$("#suggest").hidden=true});
/* 详情五档 */
function openDetail(p){
  if(!p)return;
  const related=ALL.filter(x=>x.id!==p.id&&x.cat===p.cat).slice(0,4);
  $("#detailCard").innerHTML=`
    <div class="row" style="justify-content:space-between"><span class="meta" style="color:var(--indigo);font-weight:700;font-size:12px">${esc(p.id)} · ${esc(p.cat)} · ${esc(p.sub)}</span><button class="mini" id="closeDetail">✕ 关闭</button></div>
    <h2 style="margin:8px 0">${esc(p.title)}</h2>
    <dl class="kv">
      <dt>适用平台</dt><dd>${esc((p.platform||[]).join("、"))}</dd>
      <dt>开发阶段</dt><dd>${esc(p.stage||"")}</dd>
      <dt>技术栈</dt><dd>${esc((p.stack||[]).join("、"))}</dd>
      <dt>解决的问题</dt><dd>${esc(p.problem)}</dd>
      <dt>为什么优化</dt><dd>${esc(p.why)}</dd>
      <dt>优化前</dt><dd>${esc(p.before)}</dd>
      <dt>优化后</dt><dd>${esc(p.after)}</dd>
      <dt>禁止修改</dt><dd>已有功能、业务逻辑、无关模块；不删除页面充当修复。</dd>
      <dt>异常处理</dt><dd>空数据/断网/重复操作/权限不足均需兜底；信息不足先提问。</dd>
      <dt>测试方法</dt><dd>实际运行或编译验证，覆盖正常与异常流程，记录结果。</dd>
      <dt>验收标准</dt><dd>${esc(p.after)}，且无新增报错。</dd>
      <dt>使用示例</dt><dd>${esc(p.example||"填变量后复制给AI执行。")}</dd>
    </dl>
    <div class="level-tabs">${["快速版","标准版","专业版","深度版","完整交付版"].map((l,i)=>`<button data-level="${l}" class="${i===1?"on":""}">${l}</button>`).join("")}</div>
    <pre id="levelPre" style="white-space:pre-wrap;background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;font-size:13.5px;line-height:1.8;max-height:320px;overflow:auto;font-family:inherit">${esc(levelText(p,"标准版"))}</pre>
    <div class="actions"><button class="primary" id="copyLevel">复制当前档位</button><button class="ghost" id="addPackDetail">加入组合</button></div>
    <h4>相关推荐</h4><div class="tags">${related.map(r=>`<button class="tag" data-rel="${r.id}" style="cursor:pointer">${esc(r.title)}</button>`).join("")}</div>`;
  $("#detailModal").hidden=false;
  let curLevel="标准版";
  $$("#detailCard .level-tabs button").forEach(b=>b.onclick=()=>{curLevel=b.dataset.level;$$("#detailCard .level-tabs button").forEach(x=>x.classList.toggle("on",x===b));$("#levelPre").textContent=levelText(p,curLevel)});
  $("#copyLevel").onclick=e=>copyText(levelText(p,curLevel),e.target);
  $("#addPackDetail").onclick=()=>{if(!pack.some(x=>x.id===p.id))pack.push({id:p.id,prio:2});saveState();renderComposer();toast("已加入组合")};
  $("#closeDetail").onclick=()=>$("#detailModal").hidden=true;
  $$("#detailCard [data-rel]").forEach(b=>b.onclick=()=>openDetail(byId(b.dataset.rel)));
}
$("#detailModal").addEventListener("click",e=>{if(e.target.id==="detailModal")e.target.hidden=true});
/* 组合器 */
function buildPackText(){
  const v=vars(),proj=projects.find(p=>p.id===curProjectId);
  const items=[...pack].sort((a,b)=>a.prio-b.prio).map(x=>byId(x.id)).filter(Boolean);
  const prot=[...protect];
  const sec=(t,c)=>c?`【${t}】\n${c}\n`:"";
  return [
    sec("项目背景",proj?`项目「${proj.name}」：${proj.intro||""} 类型${proj.type||""}，阶段${proj.stage||""}，目标用户${proj.users||v.user}，核心功能${proj.features||v.feature}，版本${proj.version||""}。`:`「${v.app}」，核心功能${v.feature}，目标用户${v.user}。`),
    sec("开发目标",items.map(p=>"- "+p.title+"："+p.after).join("\n")),
    sec("当前环境",`平台${v.platform}，技术栈${v.tech}${proj?`，前端${proj.front||""}，后端${proj.back||""}，数据库${proj.db||""}，开发工具${proj.tool||""}`:""}。`),
    sec("核心需求",items.map((p,i)=>`${i+1}. ${p.problem}`).join("\n")),
    sec("具体执行步骤",items.map((p,i)=>`步骤${i+1}【${p.title}】\n${fill(p.body)}`).join("\n\n")),
    sec("技术约束",`遵循${v.platform}平台规范与${v.tech}当前推荐写法；不确定API先查官方文档；小步修改、改前备份。`),
    sec("禁止事项",[...prot,"不删除已有功能充当修复","不虚构已验证结果","不把密钥写进代码"].join("；")+"。"),
    sec("质量标准","视觉层级清晰、交互有反馈、异常有兜底、性能不卡顿、代码可维护。"),
    sec("实际测试要求","实际编译/运行验证；覆盖正常、空数据、断网、重复点击、权限不足、小屏尺寸；改后回归核心流程。"),
    sec("最终验收标准",items.map(p=>"- "+p.after).join("\n")+"\n- 无新增报错，未验证项明确标注。"),
    sec("交付内容","修改清单、实际测试报告（已验证/未验证分类）、版本记录、回滚方法。")
  ].filter(Boolean).join("\n");
}
function compWarnings(){
  const w=[],items=pack.map(x=>byId(x.id)).filter(Boolean);
  const titles=items.map(p=>p.title);
  if(new Set(titles).size!==titles.length)w.push("重复内容：有同名提示词被重复加入。");
  const allText=items.map(p=>p.title+p.body).join(" ");
  if(/只优化动画|只加动效/.test(allText)&&/全面重构|推倒|重写/.test(allText))w.push("指令冲突：「只优化动画」与「全面重构」同时存在，请确认范围。");
  if(/深色/.test(allText)&&/浅色主题|只做浅色/.test(allText))w.push("指令冲突：深色与只做浅色同时出现。");
  const plats=[...new Set(items.flatMap(p=>p.platform||[]).filter(x=>x!=="通用"))];
  if(plats.length>2)w.push("平台兼容提醒：组合跨多个平台（"+plats.join("、")+"），确认技术栈不混用。");
  const v=vars();
  if([v.app,v.feature,v.tech].some(x=>x.includes("{")))w.push("变量未填写：左侧变量有空项，复制前请补齐。");
  return w;
}
function composerHTML(){
  const text=pack.length?buildPackText():"";
  const chars=text.length,tokens=Math.ceil(chars/1.6);
  return `<div class="composer"><h3>组合器</h3><p class="muted">已选 ${pack.length} 条 · ${chars} 字 · 约 ${tokens} Token。拖拽排序，↑↓ 调优先级。</p>
  <div id="compItems">${pack.map((x,i)=>{const p=byId(x.id);return p?`<div class="comp-item" draggable="true" data-i="${i}"><span>⠿</span><span class="t">${esc(p.title)}<br><span class="muted">优先级${x.prio}</span></span><button data-cact="up" data-i="${i}">↑</button><button data-cact="down" data-i="${i}">↓</button><button data-cact="del" data-i="${i}">✕</button></div>`:""}).join("")||'<p class="muted">从左侧「加入组合」添加提示词，或用场景套餐/生成器一键组合。</p>'}</div>
  ${compWarnings().map(w=>`<div class="warn">⚠ ${esc(w)}</div>`).join("")}
  <textarea id="compPreview" placeholder="组合预览（可自定义编辑）">${esc(text)}</textarea>
  <div class="comp-tools">
    <button data-cact="copyAll">复制全部</button><button data-cact="copyStage">分阶段复制</button>
    <button data-cact="savePack">保存套餐</button><button data-cact="clear">清空</button>
    <button data-cact="expTxt">导出TXT</button><button data-cact="expMd">导出MD</button>
    <button data-cact="expJson">导出JSON</button><button data-cact="impJson">导入JSON</button>
  </div>
  ${savedPacks.length?`<p class="muted">已保存套餐：${savedPacks.map((s,i)=>`<button class="mini" data-loadpack="${i}">${esc(s.name)}</button>`).join(" ")}</p>`:""}
  ${compHistory.length?`<p class="muted">历史组合 ${compHistory.length} 次，最近：${esc(compHistory[0].time)}（${compHistory[0].count}条）</p>`:""}
  </div>`;
}
function download(name,content,type="text/plain"){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href);
}
function bindComposer(root){
  if(!root)return;
  root.innerHTML=composerHTML();
  root.querySelectorAll("[data-cact]").forEach(b=>b.onclick=()=>{
    const a=b.dataset.cact,i=+b.dataset.i,prev=root.querySelector("#compPreview");
    if(a==="del")pack.splice(i,1);
    if(a==="up"&&i>0)[pack[i-1],pack[i]]=[pack[i],pack[i-1]];
    if(a==="down"&&i<pack.length-1)[pack[i+1],pack[i]]=[pack[i],pack[i+1]];
    if(a==="clear")pack=[];
    if(a==="copyAll"){copyText(prev.value,b);compHistory.unshift({time:new Date().toLocaleString(),count:pack.length});compHistory=compHistory.slice(0,10);store.set("v2_compHistory",compHistory)}
    if(a==="copyStage"){const parts=prev.value.split(/(?=【)/).filter(Boolean);copyText(parts[0]||prev.value,b);toast("已复制第1段，共"+parts.length+"段，可在预览里逐段复制")}
    if(a==="savePack"){const name=prompt("套餐名称","我的套餐"+(savedPacks.length+1));if(name){savedPacks.push({name,pack:JSON.parse(JSON.stringify(pack))});store.set("v2_savedPacks",savedPacks)}}
    if(a==="expTxt")download("开发指令.txt",prev.value);
    if(a==="expMd")download("开发指令.md","# AI开发指令\n\n"+prev.value,"text/markdown");
    if(a==="expJson")download("toolbox-export.json",JSON.stringify({pack,favs:[...favs],protect:[...protect],projects},null,2),"application/json");
    if(a==="impJson"){
      const inp=document.createElement("input");inp.type="file";inp.accept=".json";
      inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(d.pack)pack=d.pack;if(d.favs)favs=new Set(d.favs);if(d.protect)protect=new Set(d.protect);if(d.projects)projects=d.projects;saveState();store.set("v2_projects",projects);renderAll();toast("导入成功")}catch(e){alert("JSON格式不正确，导入失败")}})};
      inp.click();return;
    }
    saveState();renderComposer();renderLib(false);
  });
  root.querySelectorAll("[data-loadpack]").forEach(b=>b.onclick=()=>{pack=JSON.parse(JSON.stringify(savedPacks[+b.dataset.loadpack].pack));saveState();renderComposer();renderLib(false)});
  let dragI=null;
  root.querySelectorAll(".comp-item").forEach(el=>{
    el.addEventListener("dragstart",()=>{dragI=+el.dataset.i;el.classList.add("dragging")});
    el.addEventListener("dragend",()=>el.classList.remove("dragging"));
    el.addEventListener("dragover",e=>e.preventDefault());
    el.addEventListener("drop",e=>{e.preventDefault();const to=+el.dataset.i;if(dragI===null||dragI===to)return;const[m]=pack.splice(dragI,1);pack.splice(to,0,m);saveState();renderComposer()});
  });
}
function renderComposer(){bindComposer($("#libRight"));bindComposer($("#composerMobile"))}
/* 自然语言生成器 */
const INTENTS=[
[/丝滑|流畅|动画|动效|高级.*按钮|交互/,"交互动效优化","丝滑 动效"],
[/廉价|不好看|高级|丑|模板感|精修|UI/,"UI视觉设计","廉价 不好看"],
[/错误|报错|bug|崩溃|白屏|总是出现/,"错误修复与性能优化","报错 调试"],
[/卡顿|慢|性能/,"错误修复与性能优化","卡顿 性能"],
[/马虎|仔细|认真|检查|全面检查/,"AI工作能力增强","马虎 审查"],
[/小程序/,"平台专项开发","微信小程序"],
[/上线|发布|上架/,"测试上线与长期维护","发布 上线"],
[/测试|验收/,"测试上线与长期维护","测试 验收"],
[/登录|支付|聊天|搜索|列表|表单/,"功能开发","功能"],
[/从零|新建|创建|做一个/,"项目创建与产品规划","需求 规划"]
];
function generate(text){
  text=(text||"").trim();if(!text){toast("先输入一句口语需求");return}
  showView("generator");$("#genInput").value=text;
  const matched=[],basis=[];
  INTENTS.forEach(([re,cat,q])=>{if(re.test(text)){matched.push({cat,q});basis.push(`命中「${text.match(re)[0]}」→ ${cat}`)}});
  if(/不改变|不要乱改|保留|只优化|只加/.test(text)){["保留原有功能","保留页面布局","禁止修改无关模块","修改前建立备份"].forEach(r=>protect.add(r));basis.push("命中保护意图 → 自动勾选保护规则");saveState()}
  if(!matched.length){matched.push({cat:"AI工作能力增强",q:text});basis.push("未命中特定意图 → 按关键词全文匹配")}
  const picked=[];
  matched.forEach(m=>{
    const terms=expandQuery(m.q+" "+text);
    ALL.filter(p=>p.cat===m.cat).map(p=>({p,s:score(p,terms)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,3)
      .forEach(x=>{if(!picked.some(y=>y.id===x.p.id))picked.push(x.p)});
  });
  $("#genBasis").textContent="匹配依据（本地规则，非大模型）："+basis.join("；");
  $("#genResult").innerHTML=`<h3>推荐 ${picked.length} 条（已可一键加入组合）</h3>`+picked.map(p=>cardHTML(p,expandQuery(text))).join("")
    +`<div class="row"><button class="primary" id="genAddAll">全部加入组合并预览</button></div>`;
  bindCards($("#genResult"));
  $("#genAddAll").onclick=()=>{picked.forEach(p=>{if(!pack.some(x=>x.id===p.id))pack.push({id:p.id,prio:2})});saveState();renderProtect();renderComposer();showView("library");toast("已组合，右侧预览最终指令")};
  renderProtect();
}
$("#genGo").onclick=()=>generate($("#genInput").value);
/* 保护模式 */
function renderProtect(){
  $("#protectBox").innerHTML=PROTECT_RULES.map(r=>`<label><input type="checkbox" data-rule="${r}" ${protect.has(r)?"checked":""}>${r}</label>`).join("");
  $$("#protectBox input").forEach(c=>c.onchange=()=>{c.checked?protect.add(c.dataset.rule):protect.delete(c.dataset.rule);saveState();renderComposer()});
}
/* 项目档案 */
const PRESETS={"微信原生小程序":{front:"WXML/WXSS/JS原生",back:"微信云开发/自有后端",db:"云数据库/MySQL",platform:"微信小程序"},"React":{front:"React+TypeScript",back:"Node.js",db:"PostgreSQL",platform:"Web"},"Vue":{front:"Vue3+TypeScript",back:"Node.js",db:"MySQL",platform:"Web"},"Flutter":{front:"Flutter/Dart",back:"Node.js",db:"PostgreSQL",platform:"iOS/Android"},"React Native":{front:"React Native",back:"Node.js",db:"PostgreSQL",platform:"iOS/Android"},"uni-app":{front:"uni-app/Vue",back:"uniCloud/Node.js",db:"云数据库",platform:"小程序/App"},"iOS":{front:"Swift/SwiftUI",back:"Node.js",db:"PostgreSQL",platform:"iOS"},"Android":{front:"Kotlin",back:"Node.js",db:"PostgreSQL",platform:"Android"},"HTML":{front:"HTML/CSS/JS",back:"无/静态",db:"localStorage",platform:"Web"}};
function renderProjects(){
  const cur=projects.find(p=>p.id===curProjectId)||{};
  $("#projectBox").innerHTML=`
  <div class="row"><select id="projSelect"><option value="">（未选择项目）</option>${projects.map(p=>`<option value="${p.id}" ${p.id===curProjectId?"selected":""}>${esc(p.name)}</option>`).join("")}</select>
  <button class="ghost" id="projNew">新建项目</button><button class="ghost" id="projDel">删除当前</button>
  <select id="presetSelect"><option value="">技术预设…</option>${Object.keys(PRESETS).map(k=>`<option>${k}</option>`).join("")}<option>自动识别/暂不指定</option></select></div>
  <div class="proj-form" style="margin-top:12px">
  ${[["name","项目名称"],["intro","项目介绍"],["type","项目类型"],["stage","开发阶段"],["users","目标用户"],["features","核心功能"],["front","前端技术栈"],["back","后端技术栈"],["db","数据库"],["platform","运行平台"],["style","设计风格"],["color","品牌颜色"],["version","当前版本"],["github","GitHub地址"],["url","体验网址"],["tool","开发工具"],["longterm","长期要求"],["forbid","禁止修改内容"]].map(([k,label])=>`<label>${label}<input data-proj="${k}" value="${esc(cur[k]||"")}"></label>`).join("")}
  </div><p class="muted">选择预设只填技术栈字段，前端框架不会被替换成后端框架；未知可选「自动识别/暂不指定」。项目数据只存本机。</p>`;
  $("#projSelect").onchange=e=>{curProjectId=e.target.value;store.set("v2_curProject",curProjectId);renderProjects();renderComposer()};
  $("#projNew").onclick=()=>{const id="p"+Date.now();projects.push({id,name:"新项目"+(projects.length+1)});curProjectId=id;store.set("v2_projects",projects);store.set("v2_curProject",id);renderProjects()};
  $("#projDel").onclick=()=>{projects=projects.filter(p=>p.id!==curProjectId);curProjectId="";store.set("v2_projects",projects);store.set("v2_curProject","");renderProjects();renderComposer()};
  $("#presetSelect").onchange=e=>{
    const preset=PRESETS[e.target.value];let proj=projects.find(p=>p.id===curProjectId);
    if(!proj){toast("先新建或选择项目");return}
    if(preset)Object.assign(proj,preset);
    store.set("v2_projects",projects);renderProjects();renderComposer();toast("已应用预设："+e.target.value);
  };
  $$("#projectBox [data-proj]").forEach(inp=>inp.oninput=()=>{
    let proj=projects.find(p=>p.id===curProjectId);
    if(!proj){proj={id:"p"+Date.now(),name:"我的项目"};projects.push(proj);curProjectId=proj.id;store.set("v2_curProject",curProjectId)}
    proj[inp.dataset.proj]=inp.value;store.set("v2_projects",projects);renderComposer();
  });
}
/* 动效专区：20精品 + 980参数化变体 = 1000，分页懒加载每次50 */
let motionState={shown:50,q:"",fam:"",bound:false};
function motionAll(){
  const prem=(window.MOTION_DEMOS||[]).map(d=>Object.assign({},d,{family:"精品",premium:true}));
  return prem.concat(window.MOTION_VARIANTS||[]);
}
function motionFiltered(){
  const q=motionState.q.trim().toLowerCase();
  return motionAll().filter(d=>{
    if(motionState.fam&&d.family!==motionState.fam)return false;
    if(!q)return true;
    return (d.name+" "+d.family+" "+d.desc+" "+d.params+" "+d.scope).toLowerCase().includes(q);
  });
}
function renderMotion(){
  const sel=$("#motionFamily");
  if(sel&&sel.options.length<=2&&(window.MOTION_FAMILIES||[]).length){
    window.MOTION_FAMILIES.forEach(f=>{const o=document.createElement("option");o.value=f;o.textContent=f+"（49）";sel.appendChild(o)});
  }
  if(!motionState.bound){
    motionState.bound=true;
    const si=$("#motionSearch"),more=$("#motionMore");
    if(si)si.oninput=()=>{motionState.q=si.value;motionState.shown=50;renderMotion()};
    if(sel)sel.onchange=()=>{motionState.fam=sel.value;motionState.shown=50;renderMotion()};
    if(more)more.onclick=()=>{motionState.shown+=50;renderMotion()};
    const sen=$("#motionSentinel");
    if(sen&&window.IntersectionObserver){
      new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!$("#view-motion").hidden&&motionFiltered().length>motionState.shown){motionState.shown+=50;renderMotion()}})},{rootMargin:"600px"}).observe(sen);
    }
  }
  const list=motionFiltered(),slice=list.slice(0,motionState.shown);
  $("#motionCount").textContent="共 "+list.length+" 种 · 已显示 "+slice.length;
  $("#motionGrid").innerHTML=slice.map(d=>`<div class="card motion-card" data-mid="${d.id}">
    <h3>${d.premium?"★ ":""}${esc(d.name)}</h3><p class="muted">${esc(d.desc)}</p>
    <div class="md-stage">${d.demoHTML}</div>
    <div class="opt"><p><b>优化前</b> ${esc(d.before)}</p><p><b>优化后</b> ${esc(d.after)}</p>
    <p><b>参数</b> ${esc(d.params)}</p><p><b>适用</b> ${esc(d.scope)}</p><p><b>实现</b> ${esc(d.impl)}</p></div>
    <pre>${esc(fill(d.prompt))}</pre>
    <div class="actions"><button class="primary" data-mact="copy">复制提示词</button><button class="ghost" data-mact="pack">加入组合</button></div>
  </div>`).join("")||'<p class="empty">没有匹配的动效，换个关键词试试。</p>';
  const more=$("#motionMore");if(more)more.hidden=list.length<=motionState.shown;
  slice.forEach(d=>{
    const card=document.querySelector(`[data-mid="${d.id}"]`);
    if(!card)return;
    try{
      if(d.premium){window.MotionInit&&window.MotionInit[d.id]&&window.MotionInit[d.id](card.querySelector(".md-stage"))}
      else{window.MotionVariantInit&&window.MotionVariantInit(card.querySelector(".mv-stage"),d)}
    }catch(e){console.warn(d.id,e)}
    card.querySelector('[data-mact="copy"]').onclick=e=>copyText(fill(d.prompt),e.target);
    card.querySelector('[data-mact="pack"]').onclick=()=>{
      const terms=expandQuery(d.family+" 动效 "+d.name);
      const best=ALL.map(p=>({p,s:score(p,terms)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)[0];
      if(best&&!pack.some(x=>x.id===best.p.id))pack.push({id:best.p.id,prio:2});
      saveState();renderComposer();toast("已把对应动效提示词加入组合");
    };
  });
}
/* 收藏/我的 */
function renderFav(){
  const list=[...favs].map(byId).filter(Boolean);
  $("#favEmpty").hidden=list.length>0;
  $("#favList").innerHTML=list.map(p=>cardHTML(p,[])).join("");
  bindCards($("#favList"));
}
function renderMine(){
  $("#mineBox").innerHTML=`<p class="muted">收藏 ${favs.size} 条 · 组合 ${pack.length} 条 · 项目 ${projects.length} 个 · 保护规则 ${protect.size} 条。数据保存在本机浏览器 localStorage，不上传。</p>
  <div class="row"><button class="ghost" id="mineTheme">切换深浅色</button><button class="ghost" id="mineGen">去生成器</button><button class="ghost" id="mineLib">去提示词库</button></div>`;
  $("#mineTheme").onclick=()=>$("#themeBtn").click();
  $("#mineGen").onclick=()=>showView("generator");
  $("#mineLib").onclick=()=>showView("library");
  renderComposer();
}
function renderAll(){renderLib(false);renderComposer();renderProtect();renderProjects()}
renderAll();
