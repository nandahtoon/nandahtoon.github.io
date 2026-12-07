import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';

const options = [['all','All work'],['infrastructure','Infrastructure & operations'],['systems','Enterprise systems'],['data','Data & reporting']];
const cards = Array.from(document.querySelectorAll<HTMLElement>('.case[data-category]'));
function Filters(){
  const [selected, setSelected] = useState('all');
  function select(category:string){
    for(const card of cards) card.hidden = category !== 'all' && card.dataset.category !== category;
    setSelected(category);
  }
  return <><div className="filters" aria-label="Filter case studies" role="group">
    {options.map(([key,label])=><button key={key} type="button" aria-pressed={key===selected} onClick={()=>select(key)}>{label}</button>)}
  </div><p role="status" className="sr-only">{cards.filter(card=>!card.hidden).length} case studies shown</p></>;
}
const mount = document.getElementById('filter-root');
if(mount) createRoot(mount).render(<Filters/>);
