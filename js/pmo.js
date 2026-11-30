/* © 2026 Иван Селиховкин · https://iselihovkin.com/ · km-license
   Код — лицензия MIT: можно использовать и изменять при сохранении этой строки. */
(()=>{
const D=window.PMO_DATA,P=D.P,$=s=>document.getElementById(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mln=v=>(v/1e6).toFixed(2).replace('.',',')+' млн ₽';
const tys=v=>Math.round(v/1000).toLocaleString('ru-RU')+' тыс. ₽';
const fx=(v,n=2)=>v.toFixed(n).replace('.',',');
const C={g:'#2f9e5b',y:'#e0a21b',r:'#d4472f',grey:'#9aa1ad',ink:'#1a2130',ink2:'#5d6573',line:'#e3e6ec',acc:'#3b5bdb',pv:'#8a93a6',ev:'#2f9e5b',ac:'#d4472f'};

/* 1. Светофоры */
const L=[['Сроки','y','Новый базовый план: закрытие Д118 при сроке устава Д120. SPI 0,59 — из-за закупки датчиков по правилу 0/100'],
 ['Бюджет','y','CPI 0,95; прогноз EAC 17,15 млн ₽ при бюджете 16,23 млн ₽ — в пределах резерва'],
 ['Содержание','g','Компьютерное зрение возвращено в ИСР, бронирование привязано к сети и кампании'],
 ['Риски','r','2 высоких риска по животным без готового плана Б — нарушен аппетит к риску'],
 ['Стейкхолдеры','y','Пульс-опрос: NPS −7, дежурные — критики системы'],
 ['Коммуникации','y','За 2 недели: 1 встреча пропущена, 1 перенесена'],
 ['Качество','grey','Нет данных: испытания инкубаторного модуля Д50–Д53']];
$('lights').innerHTML=L.map(([n,c,t])=>`<div class="lt"><span class="dot ${c}"></span><div><b>${n}</b><span>${esc(t)}</span></div></div>`).join('');

/* 2. Обратный отсчёт */
$('cd').innerHTML=[['15','рабочих дней','до закладки яиц','Д60 · 11.03.2027','r'],['8','рабочих дней','до приёмки инкубаторного модуля','Д53 · срок устава Д55','y'],['73','рабочих дня','до закрытия проекта','Д118 · устав Д120','g']]
 .map(([n,u,t,d,c])=>`<div class="cdi ${c}"><div class="cdn">${n}</div><div class="cdu">${u}</div><div class="cdt">${t}</div><div class="cdd">${d}</div></div>`).join('');

/* 3. EVA: спидометры и плитки */
function gauge(v,label){const W=200,H=120,cx=100,cy=105,r=80;const a=x=>Math.PI*(1-(Math.max(0.5,Math.min(1.5,x))-0.5));
  const arc=(x0,x1,col)=>{const p=t=>[cx+r*Math.cos(a(t)),cy-r*Math.sin(a(t))];const [x,y]=p(x0),[X,Y]=p(x1);return`<path d="M${x},${y} A${r},${r} 0 0 1 ${X},${Y}" stroke="${col}" stroke-width="16" fill="none"/>`};
  const ang=a(v),nx=cx+(r-6)*Math.cos(ang),ny=cy-(r-6)*Math.sin(ang);
  const col=v<0.9?C.r:v<0.97?C.y:C.g;
  return`<svg viewBox="0 0 ${W} ${H}" class="gauge">${arc(0.5,0.9,C.r)}${arc(0.9,0.97,C.y)}${arc(0.97,1.5,C.g)}
  <line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="${C.ink}"/>
  <text x="${cx}" y="${cy-28}" text-anchor="middle" class="gv" fill="${col}">${fx(v)}</text><text x="${cx}" y="${H-1}" text-anchor="middle" class="gl">${label}</text>
  <text x="14" y="${H-1}" class="gs">0,5</text><text x="${W-14}" y="${H-1}" text-anchor="end" class="gs">1,5</text></svg>`;}
$('gauges').innerHTML=gauge(P.spi,'SPI — сроки')+gauge(P.cpi,'CPI — стоимость');
const T=[['PV','плановый объём',tys(P.pv)],['EV','освоенный объём',tys(P.ev)],['AC','фактические затраты',tys(P.ac)],
 ['SV','EV − PV',tys(P.sv),'r'],['CV','EV − AC',tys(P.cv),'r'],['BAC','бюджет',mln(P.bac)],['EAC','прогноз затрат',mln(P.eac),'r'],['ETC','осталось потратить',mln(P.etc)],['VAC','BAC − EAC',tys(P.vac),'r'],['TCPI','нужная эффективность',fx(P.tcpi),'y']];
$('evt').innerHTML=T.map(([k,n,v,c])=>`<div class="evt ${c||''}"><b>${k}</b><span class="v">${v}</span><span class="n">${n}</span></div>`).join('');
/* спарклайны */
const sp=(arr,col)=>{const w=90,h=26,mn=0.5,mx=1.1;const pts=arr.map((v,i)=>`${4+i*(w-8)/(arr.length-1)},${h-4-(v-mn)/(mx-mn)*(h-8)}`).join(' ');return`<svg viewBox="0 0 ${w} ${h}" class="spark"><line x1="0" x2="${w}" y1="${h-4-(1-mn)/(mx-mn)*(h-8)}" y2="${h-4-(1-mn)/(mx-mn)*(h-8)}" stroke="${C.line}" stroke-dasharray="3 2"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2"/>${arr.map((v,i)=>`<circle cx="${4+i*(w-8)/(arr.length-1)}" cy="${h-4-(v-mn)/(mx-mn)*(h-8)}" r="2.5" fill="${col}"/>`).join('')}</svg>`};
$('sparks').innerHTML=`<div><span>SPI Д15 → Д30 → Д45</span>${sp([1,0.93,0.59],C.r)}<b>1,00 → 0,93 → 0,59</b></div><div><span>CPI Д15 → Д30 → Д45</span>${sp([1,0.97,0.95],C.y)}<b>1,00 → 0,97 → 0,95</b></div>`;

/* 4. S-кривая */
(()=>{const W=560,H=250,pl=54,pr=12,pt=12,pb=28,c=D.curve,n=c.pv.length-1,mx=Math.max(...c.pv,P.eac);
 const x=d=>pl+(W-pl-pr)*d/n,y=v=>pt+(H-pt-pb)*(1-v/mx);
 const line=(a,col,dash)=>`<polyline points="${a.map((v,d)=>`${x(d)},${y(v)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5" ${dash?'stroke-dasharray="5 4"':''}/>`;
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`;
 [0,5e6,10e6,15e6].forEach(v=>s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end">${v/1e6} млн</text>`);
 [0,30,60,90,120].forEach(d=>s+=`<text x="${x(d)}" y="${H-8}" text-anchor="middle">Д${d}</text>`);
 s+=line(c.pv,C.pv)+line(c.ev,C.ev)+line(c.ac,C.ac);
 s+=`<line x1="${x(45)}" x2="${x(45)}" y1="${pt}" y2="${H-pb}" stroke="${C.y}" stroke-width="2"/><text x="${x(45)+4}" y="${pt+12}" fill="${C.y}" style="font-weight:700">статус Д45</text>`;
 s+=`<line x1="${x(118)}" x2="${x(n)}" y1="${y(P.eac)}" y2="${y(P.eac)}" stroke="${C.ac}" stroke-dasharray="4 3"/><text x="${x(n)}" y="${y(P.eac)-5}" text-anchor="end" fill="${C.ac}">EAC ${mln(P.eac)}</text>`;
 s+=`<text x="${x(n)}" y="${y(P.bac)+14}" text-anchor="end" fill="${C.pv}">BAC ${mln(P.bac)}</text></svg>`;
 $('scurve').innerHTML=s+`<div class="lg"><span><i style="background:${C.pv}"></i>PV — план</span><span><i style="background:${C.ev}"></i>EV — освоено</span><span><i style="background:${C.ac}"></i>AC — потрачено</span></div>`;})();

/* 5. MTA */
(()=>{const pts=['Д15','Д30','Д45','Д45 новый план'],M=[['Инкубатор принят',[55,57,59,53],'#3b5bdb'],['Первый eВСД',[85,86,88,83],'#2f9e5b'],['Закрытие проекта',[120,121,123,118],'#d4472f']];
 const W=560,H=250,pl=44,pr=120,pt=14,pb=30,lo=50,hi=126;
 const x=i=>pl+(W-pl-pr)*i/(pts.length-1),y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo));
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`;
 [50,60,70,80,90,100,110,120].forEach(v=>s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end">Д${v}</text>`);
 pts.forEach((p,i)=>s+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle">${p}</text>`);
 s+=`<rect x="${(x(2)+x(3))/2-2}" y="${pt}" width="4" height="${H-pt-pb}" fill="${C.y}" opacity=".45"/><text x="${(x(2)+x(3))/2}" y="${y(105)}" text-anchor="middle" style="font-size:10.5px;font-weight:700" fill="#a06f00"><tspan x="${(x(2)+x(3))/2}">Д45: решения РП,</tspan><tspan x="${(x(2)+x(3))/2}" dy="13">новый базовый</tspan><tspan x="${(x(2)+x(3))/2}" dy="13">план утверждён</tspan></text>`;
 [['Срок устава Д55',55],['Срок устава Д85',85],['Устав Д120',120]].forEach(([t,v])=>s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${C.ink2}" stroke-dasharray="2 3"/>`);
 M.forEach(([n,a,col])=>{s+=`<polyline points="${a.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="2.5"/>`+a.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${col}"/><text x="${x(i)}" y="${y(v)-8}" text-anchor="middle" style="font-size:10px" fill="${col}">${v}</text>`).join('')+`<text x="${W-pr+8}" y="${y(a[3])+4}" fill="${col}" style="font-weight:600">${n}</text>`;});
 s+=`</svg>`;$('mta').innerHTML=s+`<p class="cap">Линия ползёт вверх — веха съезжает. Пунктир — сроки устава. Жёлтая полоса — день статуса Д45: до неё прогноз по исходному плану, после — по новому базовому плану с решениями РП.</p>`;})();

/* 6. Лента вех */
const MS=[['Требования и архитектура','Д15','Д15','done'],['Протокол шкафов получен','Д20','Д24','late'],['Площадка в ВетИС','Д30','Д30','done'],['Инкубатор принят','Д55','Д53','ok'],['Закладка яиц (внешняя)','Д60','Д60','ext'],['Сеть и связь готовы','Д56','Д56','ok'],['Первый eВСД','Д85','Д83','ok'],['Климат принят','Д88','Д88','ok'],['Вода принята','Д94','Д94','ok'],['Закрытие проекта','Д120','Д118','ok']];
const MSN={done:'✓ выполнено',late:'✓ с опозданием',ok:'в плане',ext:'не зависит от нас'};
const MI={done:'✓',late:'⚠',ok:'◇',ext:'◇'};
$('ms').innerHTML=MS.map(([n,p,f,s])=>`<span class="msc ${s}" title="${MSN[s]}">${MI[s]} ${n} · ${p==f?`<b>${f}</b>`:`${p} → <b>${f}</b>`}</span>`).join('');

/* 7. Риски и аппетит */
const cells={'3,3':0,'3,2':1,'3,1':0,'2,3':4,'2,2':3,'2,1':0,'1,3':1,'1,2':0,'1,1':0};
const LV=(p,i)=>[[0,0,0,0],[0,1,1,2],[0,1,2,3],[0,2,3,3]][p][i],ZC=['','zl','zo','zr'];
let mx=`<div class="mini">`;for(let p=3;p>=1;p--){mx+=`<span class="ax">${['','низк.','сред.','выс.'][p]}</span>`;for(let i=1;i<=3;i++){const n=cells[p+','+i];mx+=`<span class="mc ${ZC[LV(p,i)]}">${n||''}</span>`;}}
mx+=`<span></span><span class="ax">низк.</span><span class="ax">сред.</span><span class="ax">выс.</span></div><div class="cap">вероятность ↑ / влияние →</div>`;
$('rk').innerHTML=`<div class="rkrow">${mx}<div class="idx"><div class="cap">Индекс рисков (Н×1 + С×3 + В×9)</div>
 <div class="therm"><span class="fill" style="width:${57/80*100}%"></span><span class="thr" style="left:${60/80*100}%"></span></div>
 <div class="thl"><span>Д1: <b>24</b></span><span>сейчас: <b class="warn">57</b></span><span>порог спонсора: <b>60</b></span><span>цель после мер: <b>13</b></span></div></div></div>
 <div class="chk">
 <div class="ck bad">✕<span><b>Животные:</b> 2 высоких риска без готового плана Б (R-04 датчики, R-07 связь) — аппетит «низкий» нарушен</span></div>
 <div class="ck warn">!<span><b>Общий уровень:</b> 57 из 60 — у порога, рост за счёт новых рисков команды</span></div></div>`;

/* 8. Парето */
(()=>{const R=[['Частичная поставка датчиков (2.6)',9],['Протокол шкафов от производителя',4],['Простой разработчиков без протокола',3],['Праздники не учтены в плане подрядчика',2],['Доступность зоотехника',1]];
 const tot=R.reduce((s,x)=>s+x[1],0),W=560,H=250,pl=34,pr=40,pt=12,pb=58,bw=(W-pl-pr)/R.length,mxv=10;
 const y=v=>pt+(H-pt-pb)*(1-v/mxv),yc=p=>pt+(H-pt-pb)*(1-p);
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`,acc=0,pts=[];
 [0,5,10].forEach(v=>s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`);
 s+=`<line x1="${pl}" x2="${W-pr}" y1="${yc(.8)}" y2="${yc(.8)}" stroke="${C.r}" stroke-dasharray="4 3"/><text x="${W-pr+4}" y="${yc(.8)+4}" fill="${C.r}">80 %</text>`;
 R.forEach(([n,v],i)=>{acc+=v;const X=pl+i*bw+8;s+=`<rect x="${X}" y="${y(v)}" width="${bw-16}" height="${y(0)-y(v)}" fill="${i<2?'#5468c9':'#b9c1e6'}" rx="3"/><text x="${X+(bw-16)/2}" y="${y(v)-5}" text-anchor="middle" style="font-weight:700">${v}</text>`;
  s+=`<foreignObject x="${pl+i*bw+2}" y="${H-pb+4}" width="${bw-4}" height="${pb}"><div xmlns="http://www.w3.org/1999/xhtml" class="fo">${esc(n)}</div></foreignObject>`;pts.push([X+(bw-16)/2,yc(acc/tot),Math.round(acc/tot*100)]);});
 s+=`<polyline points="${pts.map(p=>p[0]+','+p[1]).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="2"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${C.ink}"/><text x="${p[0]+6}" y="${p[1]-6}" style="font-size:10px">${p[2]}%</text>`).join('');
 $('pareto').innerHTML=s+`</svg><p class="cap">Рабочие дни, потерянные на критическом пути, по причинам. Две причины дают две трети потерь — обе у внешних поставщиков.</p>`;})();

/* 9. Пульс-опрос */
const SV=[['Сорокина',9],['Калинин',9],['Ершов',8],['Гончаров',7],['Лаптева',7],['Ахмедов',6],['Дежурный 1',10],['Дежурный 2',9],['Дежурный 3',8],['Дежурный 4',7],['Дежурный 5',6],['Дежурный 6',6],['Дежурный 7',5],['Дежурный 8',3]];
const pr=SV.filter(x=>x[1]>=9).length,de=SV.filter(x=>x[1]<=6).length,pa=SV.length-pr-de,nps=Math.round((pr-de)/SV.length*100);
$('nps').innerHTML=`<div class="npsv"><button type="button" class="big ${nps<0?'bad':''} npsbtn" data-tip="npstip" aria-expanded="false" title="Как рассчитан">${nps>0?'+':''}${nps}</button><button type="button" class="ib" data-tip="npstip" aria-label="Как рассчитан NPS">i</button><div class="cap">NPS ключевых пользователей<br>«Насколько вы уверены, что система будет вам полезна?» 0–10</div></div>
 <div class="npsb"><span style="flex:${de};background:${C.r}">${de} критиков</span><span style="flex:${pa};background:${C.grey}">${pa} нейтр.</span><span style="flex:${pr};background:${C.g}">${pr} сторонн.</span></div>
 <div class="dots">${SV.map(([n,v])=>`<span class="sd" title="${esc(n)}: ${v}" style="background:${v>=9?C.g:v<=6?C.r:C.grey}">${v}</span>`).join('')}</div>
 <div class="tip" id="npstip" hidden><b>Как получилось ${nps}</b><br>Опрошено ${SV.length} человек, оценки 0–10.<br>Сторонники (9–10): <b>${pr}</b> из ${SV.length} = ${Math.round(pr/SV.length*100)} %<br>Нейтральные (7–8): <b>${pa}</b> — в формулу не входят, но считаются в общем числе<br>Критики (0–6): <b>${de}</b> из ${SV.length} = ${Math.round(de/SV.length*100)} %<br>NPS = доля сторонников − доля критиков = ${Math.round(pr/SV.length*100)} % − ${Math.round(de/SV.length*100)} % ≈ <b>${nps}</b></div>
 <p class="cap">Руководители — сторонники, а половина дежурных — критики. Это подтверждает риск R-08 «дежурные не доверяют алертам».</p>
 <p class="cap">Метод NPS: один вопрос по шкале 0–10, итог — доля сторонников минус доля критиков, от −100 до +100; выше нуля — сторонников больше.</p>`;


/* 10. Резерв — водопад */
(()=>{const S=[['Резерв по уставу',1600,'base'],['Израсходовано (2.1)',-140,'neg'],['Прогноз перерасхода по CPI',-788,'neg'],['Нужно на планы Б',-37,'neg'],['Свободно',635,'end']];
 const W=560,H=230,pl=40,pr=10,pt=14,pb=46,bw=(W-pl-pr)/S.length,y=v=>pt+(H-pt-pb)*(1-v/1700);
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`,cur=0;
 S.forEach(([n,v,t],i)=>{let a,b;if(t==='base'){a=0;b=v;cur=v}else if(t==='end'){a=0;b=cur}else{a=cur+v;b=cur;cur=cur+v}
  const X=pl+i*bw+10,col=t==='neg'?C.r:t==='end'?C.g:'#5468c9';
  s+=`<rect x="${X}" y="${y(b)}" width="${bw-20}" height="${Math.max(2,y(a)-y(b))}" fill="${col}" rx="3"/><text x="${X+(bw-20)/2}" y="${y(b)-5}" text-anchor="middle" style="font-weight:700">${t==='neg'?'−'+Math.abs(v):t==='end'?cur:v}</text>`;
  s+=`<foreignObject x="${pl+i*bw}" y="${H-pb+4}" width="${bw}" height="${pb}"><div xmlns="http://www.w3.org/1999/xhtml" class="fo">${esc(n)}</div></foreignObject>`;});
 $('wf').innerHTML=s+`</svg><p class="cap">Тыс. ₽. Резерв на непредвиденные расходы 1,6 млн ₽: если перерасход продолжится в том же темпе (CPI 0,95), от резерва останется меньше половины. Управленческий резерв спонсора (900 тыс. ₽) не тронут.</p>`;})();

/* 11. Загрузка */
const WK=['Д41–45','Д46–50','Д51–55','Д56–60','Д61–65'],PPL=[['Гончаров',[3,6,7,5,2]],['Ахмедов',[2,2,3,3,6]]];
$('load').innerHTML=PPL.map(([n,a])=>`<div class="lr"><b>${n}</b><div class="lbars">${a.map((v,i)=>`<div class="lb"><span style="height:${v/8*100}%;background:${v>4?C.r:C.g}"></span><em>${v}</em></div>`).join('')}<span class="lim" style="bottom:${4/8*100}%"></span></div></div>`).join('')+`<div class="lw">${WK.map(w=>`<span>${w}</span>`).join('')}</div><p class="cap">Часов в неделю на проект. Красная линия — лимит 4 ч из устава. У Гончарова перегруз как раз на приёмке и закладке.</p>`;

/* 12. Прогресс по результатам ИСР */
$('wbs').innerHTML=D.l2.map(r=>{const pc=Math.round(r.ev/r.bac*100),st=r.ef<=45?'done':r.es>=45?'fut':'now';
 return`<div class="wr"><span class="wc">${r.c}</span><span class="wn">${esc(r.n)}</span><div class="wbar"><span class="wt" style="left:${r.es/120*100}%;width:${(r.ef-r.es)/120*100}%"><i style="width:${pc}%"></i></span><span class="wnow" style="left:${45/120*100}%"></span></div><b class="wp">${pc}%</b></div>`}).join('')+`<p class="cap">Полоса — срок результата по новому базовому плану, заливка — освоено (EV / BAC). Жёлтая линия — день статуса.</p>`;

/* 13. Выгоды */
const BEN=[['B1','Выход молодняка','y','закладка Д60 — риски R-01, R-04'],['B2','Продажи в рестораны','g','первый eВСД Д83, раньше устава'],['B3','Рост без найма','y','дежурные не доверяют алертам (R-08)'],['B4','Насосы и фильтры','g','модуль воды Д94'],['B5','Онлайн-экскурсии','g','бронирование Д60'],['B6','Предотвращённые потери','y','второй датчик ещё не закуплен']];
$('ben').innerHTML=BEN.map(([k,n,c,t])=>`<div class="bn"><span class="dot ${c}"></span><b>${k}</b><span>${n}</span><em>${t}</em></div>`).join('')+`<div class="bn as"><span class="dot g"></span><b>A4</b><span>Кампания холдинга 30.09.2027</span><em>допущение держится: сверка в феврале</em></div>`;

/* 14. Коммуникации */
(()=>{const v=[13,1,1],col=[C.g,C.y,C.r],tot=15;let a=0,s=`<svg viewBox="0 0 120 120" class="donut">`;
 v.forEach((x,i)=>{const a0=a/tot*2*Math.PI,a1=(a+x)/tot*2*Math.PI;a+=x;const p=t=>[60+48*Math.sin(t),60-48*Math.cos(t)];const [x0,y0]=p(a0),[x1,y1]=p(a1);
  s+=`<path d="M${x0},${y0} A48,48 0 ${a1-a0>Math.PI?1:0} 1 ${x1},${y1}" stroke="${col[i]}" stroke-width="16" fill="none"/>`;});
 s+=`<text x="60" y="66" text-anchor="middle" class="dv">87%</text></svg>`;
 $('cm').innerHTML=`<div class="cmw">${s}<div><div><span class="dot g"></span>проведено <b>13</b></div><div><span class="dot y"></span>перенесено <b>1</b> (зоотехник)</div><div><span class="dot r"></span>пропущено <b>1</b> (ветврач — обучение 6.6 не согласовано)</div><p class="cap">Исполнение плана коммуникаций за две недели до статуса.</p></div></div>`;})();

/* 15. Решения */
$('dec').innerHTML=[['Спонсор','Принять прогноз перерасхода 0,93 млн ₽ (EAC 17,15 млн ₽) или указать, где экономить','до Д50'],
 ['Заказчик','Назначить дублёра главного зоотехника на сезон закладки','до Д47'],
 ['Спонсор','Закупить запасные датчики для плана Б по R-04 (30 тыс. ₽) — красная линия «животные»','до Д50']]
 .map(([w,t,d],i)=>`<li><span class="dn">${i+1}</span><div><b>${esc(t)}</b><span>${w} · ${d}</span></div></li>`).join('');



/* Контрольная карта: температура шкафа №7 в опытном прогоне на стенде */
(()=>{let seed=11;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 const g=()=>{let u=0;for(let k=0;k<6;k++)u+=rnd();return (u-3)/Math.sqrt(0.5)};   // ≈ N(0,1)
 const pts=[];for(let i=0;i<48;i++){let v=32+0.022*g();if(i>=38&&i<=45)v=32.022+Math.abs(0.008*g());pts.push(+v.toFixed(3));}
 pts[30]=32.13;
 const base=pts.slice(0,24),m=base.reduce((a,b)=>a+b,0)/24,sd=Math.sqrt(base.reduce((a,b)=>a+(b-m)**2,0)/23);
 const UCL=m+3*sd,LCL=m-3*sd,USL=32.1,LSL=31.9;
 const W=1100,H=300,pl=50,pr=230,pt=14,pb=28,lo=31.86,hi=32.16,x=i=>pl+(W-pl-pr)*i/47,y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo));
 const out=v=>v>UCL||v<LCL;
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`;
 s+=`<rect x="${pl}" y="${y(UCL)}" width="${W-pl-pr}" height="${y(LCL)-y(UCL)}" fill="#7048b8" opacity=".06"/>`;
 s+=`<rect x="${x(37.5)}" y="${pt}" width="${x(45.5)-x(37.5)}" height="${H-pt-pb}" fill="#e0a21b" opacity=".12"/><text x="${(x(37.5)+x(45.5))/2}" y="${pt+12}" text-anchor="middle" fill="#a06f00" style="font-weight:700">8 точек подряд выше средней</text>`;
 [[USL,'USL 32,10 — требование устава',C.r,''],[LSL,'LSL 31,90 — требование устава',C.r,''],[UCL,`UCL ${fx(UCL)} — среднее + 3σ`,'#7048b8','6 4'],[LCL,`LCL ${fx(LCL)} — среднее − 3σ`,'#7048b8','6 4'],[m,`среднее ${fx(m)} °C`,C.ink2,'2 3']]
  .forEach(([v,t,c,d])=>s+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${c}" stroke-width="${d?1.5:2}" ${d?`stroke-dasharray="${d}"`:''}/><text x="${W-pr+6}" y="${y(v)+4}" fill="${c}" style="font-weight:600">${t}</text>`);
 s+=`<polyline points="${pts.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${C.acc}" stroke-width="1.6"/>`+pts.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${out(v)?5:2.6}" fill="${out(v)?C.r:(i>=38&&i<=45)?'#e0a21b':C.acc}"/>`).join('');
 s+=`<text x="${x(30)+8}" y="${y(32.13)+4}" fill="${C.r}" style="font-weight:700">30-й час: 32,13 °C</text>`;
 [0,6,12,18,24,30,36,42,47].forEach(i=>s+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${i} ч</text>`);
 s+=`<line x1="${x(23.5)}" x2="${x(23.5)}" y1="${pt}" y2="${H-pb}" stroke="${C.line}" stroke-dasharray="3 3"/><text x="${x(23.5)-4}" y="${H-pb-6}" text-anchor="end" style="font-size:10px">← по этим 24 ч посчитаны контрольные границы</text>`;
 $('spc').innerHTML=s+`</svg><div class="lg"><span><i style="background:${C.r}"></i>границы требований (specification limits): что нужно заказчику</span><span><i style="background:#7048b8"></i>контрольные границы (control limits): как реально работает процесс</span></div>
 <p class="cap">Опытный прогон на стенде (3.4), шкаф №7: температура раз в час, уставка 32,0 °C. Процесс укладывается в требование ±0,1 °C (контрольные границы внутри границ требований), но карта даёт два сигнала: выброс на 30-м часу и сдвиг вверх на 38–45 часах. Оба — повод искать причину, а не крутить регулятор после каждой точки.</p>`;})();

/* всплывающие подсказки: кнопка с data-tip="id" открывает и закрывает элемент с этим id */
const tips=()=>document.querySelectorAll('.tip');
document.addEventListener('click',e=>{const b=e.target.closest('[data-tip]');
 if(b){const t=document.getElementById(b.dataset.tip),open=t.hidden;tips().forEach(x=>x.hidden=true);t.hidden=!open;return}
 if(!e.target.closest('.tip'))tips().forEach(x=>x.hidden=true);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tips().forEach(x=>x.hidden=true)});
})();
