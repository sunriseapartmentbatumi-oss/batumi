"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { convertCurrency, currencies, nbgSource, nbgNotice, type ConversionCode, type RateSnapshot } from "@/lib/exchange-rates";
import { getExchangeUi, preferredCurrency, exchangeImageAlt } from "@/lib/exchange-ui";
import { languageInfo, type Locale } from "@/lib/languages";
import { CountryFlag } from "./country-flag";
import styles from "./exchange-panels.module.css";

const options = [{code:"GEL",country:"GE"},...currencies] as const;
function isSnapshot(value:unknown): value is RateSnapshot {
 if(!value||typeof value!=="object") return false;
 const s=value as RateSnapshot;
 return /^\d{4}-\d{2}-\d{2}$/.test(s.asOf) && Number.isFinite(Date.parse(s.asOf)) && typeof s.checkedAt==="string" && !!s.rates && typeof s.rates==="object" && currencies.some(c=>typeof s.rates[c.code]==="number" && Number.isFinite(s.rates[c.code]) && s.rates[c.code]!>0);
}
export function ExchangePanels({locale}:{locale:Locale}) {
 const t=getExchangeUi(locale), lang=languageInfo[locale].intl;
 const [snapshot,setSnapshot]=useState<RateSnapshot|null>(null);
 const [loading,setLoading]=useState(true);
 const [failure,setFailure]=useState(false);
 const [unit,setUnit]=useState(100);
 const [amount,setAmount]=useState("100");
 const [from,setFrom]=useState<ConversionCode>("GEL");
 const [to,setTo]=useState<ConversionCode>(preferredCurrency[locale]);
 const refresh=useCallback(async(signal?:AbortSignal)=>{
  setLoading(true); setFailure(false);
  try {
   const r=await fetch("/api/exchange-rates",{cache:"no-store",signal});
   if(!r.ok)throw new Error("rates-unavailable");
   const payload:unknown=await r.json();
   if(!isSnapshot(payload))throw new Error("rates-unavailable");
   if(!signal?.aborted) setSnapshot(payload);
  }catch{
   if(!signal?.aborted){setFailure(true);setSnapshot(null);}
  }finally{if(!signal?.aborted)setLoading(false);}
 },[]);
 useEffect(()=>{
  const controller=new AbortController();
  void refresh(controller.signal);
  const timer=window.setInterval(()=>void refresh(controller.signal),15*60*1000);
  return ()=>{controller.abort();window.clearInterval(timer);};
 },[refresh]);
 const num=new Intl.NumberFormat(lang,{maximumFractionDigits:4,minimumFractionDigits:2});
 const names=new Intl.DisplayNames([lang],{type:"currency"});
 const validAmount=amount.trim()!==""&&Number.isFinite(Number(amount))&&Number(amount)>=0&&Number(amount)<=1e9;
 const result=snapshot&&validAmount?convertCurrency(Number(amount),from,to,snapshot.rates):null;
 const date=snapshot?new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(snapshot.asOf+"T00:00:00Z")):null;
 return <section className={`wrap ${styles.section}`} id="kantor" aria-labelledby="exchange-heading">
  <div className={styles.panel}>
   <div className={styles.hero}>
    <div className={styles.heroCopy}><h2 id="exchange-heading">{t.title}</h2><p>{t.intro}</p><div className={styles.base}><CountryFlag country="GE"/><b dir="ltr">{unit} GEL</b><span>₾</span></div></div>
    <figure className={styles.image}><Image src="/sunrise-media/exchange/batumi-kantor.webp?v=20270102-50" alt={exchangeImageAlt[locale]} width={1200} height={800} sizes="(max-width: 720px) 100vw, 45vw"/><figcaption>{t.illustration}</figcaption></figure>
   </div>
   <div className={styles.content}>
    <div className={styles.controls}>
     <div className={styles.unit}><span>{t.unit}</span><div className={styles.toggle} dir="ltr">{[1,100].map(value=><button type="button" key={value} aria-pressed={unit===value} onClick={()=>setUnit(value)}>{value} GEL</button>)}</div></div>
     <div className={styles.refresh}><span aria-live="polite">{loading?t.loading:failure?t.unavailable:date? t.date+": "+date:t.unavailable}</span><button type="button" disabled={loading} onClick={()=>void refresh()}>{t.refresh} ↻</button></div>
    </div>
    <div className={styles.rates} aria-busy={loading}>
     {currencies.map(({code,country})=>{
      const value=snapshot?convertCurrency(unit,"GEL",code,snapshot.rates):null;
      return <div key={code} className={styles.rate}><div className={styles.currency}><CountryFlag country={country}/><strong dir="ltr">{code}</strong></div><span className={styles.currencyName}>{names.of(code)}</span><b className={styles.rateNumber} dir="ltr">{value===null?"—":num.format(value)}</b></div>;
     })}
    </div>
    <p className={styles.note}><a href={nbgSource} target="_blank" rel="noopener noreferrer">{t.source}</a> · {t.estimate}</p>
    <div className={styles.converter} id="kalkulator-walut">
     <h3>{t.calc}</h3>
     <div className={styles.fields}>
      <label>{t.amount}<input type="number" inputMode="decimal" min="0" max={1e9} step="any" value={amount} onChange={e=>setAmount(e.target.value)}/></label>
      <label>{t.from}<select value={from} onChange={e=>setFrom(e.target.value as ConversionCode)}>{options.map(({code})=><option key={code} value={code}>{code} — {names.of(code)}</option>)}</select></label>
      <button className={styles.swap} type="button" aria-label={t.swap} title={t.swap} onClick={()=>{setFrom(to);setTo(from);}}>⇄</button>
      <label>{t.to}<select value={to} onChange={e=>setTo(e.target.value as ConversionCode)}>{options.map(({code})=><option key={code} value={code}>{code} — {names.of(code)}</option>)}</select></label>
      <div className={styles.result}><span>{t.result}</span><output aria-live="polite" dir="ltr">{result===null?"—":num.format(result)+" "+to}</output></div>
     </div>
     {!validAmount&&<p role="status">{t.invalid}</p>}
    </div>
    <aside className={styles.tips}><h3>{t.tips}</h3><p>{t.advice}</p><p><strong>{t.identity}</strong></p><p>{t.receipt} <a href={nbgNotice} target="_blank" rel="noopener noreferrer">{t.notice}.</a></p></aside>
   </div>
  </div>
 </section>;
}
