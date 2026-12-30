'use strict';
(() => {
  const cfg = window.CITRAS;
  const $ = s => document.querySelector(s);
  const create = (tag, cls, value) => {const el=document.createElement(tag); if(cls)el.className=cls; if(value)el.textContent=value;return el;};
  const safeLink = (value, emailOK=false) => {try{const u=new URL(value);return u.protocol==='https:'||(emailOK&&u.protocol==='mailto:')?u.href:'';}catch{return '';}};
  const modelURL = safeLink(cfg.modelFormUrl), creatorURL = safeLink(cfg.creatorFormUrl);
  $('#phase').textContent = modelURL || creatorURL ? '参加受付中' : 'サービス準備中';
  let role = 'all';
  const search = $('#search'), list = $('#listings'), count = $('#listing-count');
  function render(){
    const q=search.value.trim().toLocaleLowerCase('ja');
    const items=cfg.listings.filter(x=>['model','creator'].includes(x.role)&&safeLink(x.contact)&&(role==='all'||role===x.role)&&[x.name,x.area,x.genre,x.description].join(' ').toLocaleLowerCase('ja').includes(q));
    list.replaceChildren();count.textContent=items.length+'件の掲載';
    if(!items.length){
      const empty=$('#empty-template').content.cloneNode(true);
      const hasPublished=cfg.listings.some(x=>['model','creator'].includes(x.role)&&safeLink(x.contact));
      if(hasPublished){empty.querySelector('h3').textContent='条件に合う掲載がありません。';empty.querySelector('p').textContent='検索条件や掲載種別を変えてみてください。';}
      list.append(empty);return;
    }
    for(const x of items){
      const article=create('article','listing');
      article.append(create('div','tag',x.role==='model'?'MODEL':'CREATOR'),create('h3','',x.name),create('p','',[x.area,x.genre].filter(Boolean).join(' / ')),create('p','',x.description));
      const a=create('a','button outline small','公開連絡先へ ↗');a.href=safeLink(x.contact);a.target='_blank';a.rel='noopener noreferrer';article.append(a);list.append(article);
    }
  }
  document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{role=btn.dataset.role;document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});render();}));
  search.addEventListener('input',render);render();
  const dialog=$('#dialog'), content=$('#dialog-content');
  function modal(title,paras,link,label){
    const div=create('div','dialog-body');div.append(create('div','eyebrow','CitraS'),create('h2','',title));for(const p of paras)div.append(create('p','',p));
    if(link){const a=create('a','button dark',label+' ↗');a.href=link;if(!link.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer';}div.append(a);}
    content.replaceChildren(div);dialog.showModal();
  }
  document.querySelectorAll('[data-join]').forEach(btn=>btn.addEventListener('click',()=>{
    const model=btn.dataset.join==='model',url=model?modelURL:creatorURL,title=model?'モデルとして参加':'クリエイターとして参加';
    if(!url){modal(title,['現在、こちらの参加受付は準備中です。受付開始までお待ちください。','この画面から個人情報が送信されることはありません。']);return;}
    modal(title,['18歳以上の方が対象です。外部フォームに移動し、活動情報と公開に同意する内容を入力してください。','フォーム送信だけで掲載やマッチングが確定するものではありません。'],url,'参加フォームを開く');
  }));
  $('#privacy').addEventListener('click',()=>modal('個人情報の取り扱い',['このサイト自体はログインや個人情報の入力・保存機能を備えていません。','外部フォームの送信前に、そのフォームに記載された運営者・利用目的・公開範囲・お問い合わせ先をご確認ください。公開掲載は本人が同意した内容に限ります。']));
  $('#contact').addEventListener('click',()=>{const u=safeLink(cfg.contactUrl,true);modal('お問い合わせ',[u?'掲載の修正・削除依頼、トラブル報告などはこちらからご連絡ください。':'お問い合わせ窓口は準備中です。'],u,'お問い合わせ窓口を開く');});
  $('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
})();
