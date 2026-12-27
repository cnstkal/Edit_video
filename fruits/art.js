/* 로고(실제 사이트의 후루츠 로고 경로)와 선 아이콘(직접 그림, 24칸) */
(function(){
const e=React.createElement,html=FF.html=htm.bind((t,p,...c)=>{if(p&&p.class!=null){p.className=p.class;delete p.class}return e(t,p,...c)});
const{I,LG}=FFP;
FF.Ic=({n,s=24,f,w=1.8})=>html`<svg class='ic' width=${s} height=${s} viewBox='0 0 24 24' fill=${f?'currentColor':'none'} stroke='currentColor' strokeWidth=${n==='more'?2.800:w} strokeLinecap='round' strokeLinejoin='round'><path d=${I[n]}/></svg>`;
FF.Logo=({h=30,c})=>html`<svg class=${'lg '+(c||'')} height=${h} width=${h*2.107} viewBox='0 0 325.98 154.74' fill='currentColor' aria-label='fruits'><path d=${LG}/></svg>`;
/* 당도: 과일 하나. 높을수록 붉어짐 */
FF.Fruit=({v,s=22})=>html`<svg width=${s} height=${s} viewBox='0 0 24 24'><path d='M12 7c-6-3-9.500 1-9 6 .5 5 4 8.500 9 8.500s8.500-3.500 9-8.500c.5-5-3-9-9-6z' fill=${v>=75?'#f0402b':v>=60?'#ff6a13':v>=50?'#ff9a1f':'#f4c430'}/><path d='M12 7c0-3 2-5 6-5 0 3-2 5-6 5z' fill='#22a45d'/><path d=${v>=60?'M8.500 13.200h.01M15.500 13.200h.01M9.500 16.300c1.500 1.400 3.500 1.400 5 0':'M8.500 13.200h.01M15.500 13.200h.01M9.800 16.500h4.400'} stroke='#3b1200' strokeWidth='1.600' strokeLinecap='round' fill='none'/></svg>`;
})();
