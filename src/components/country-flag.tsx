/** Flagi krajów, niezależne od platformy; złożone godło Arabii Saudyjskiej jako emoji + kod kraju. */
export function CountryFlag({ country }: { country: string | null }) {
  if (!country) return <span aria-hidden="true">🌐</span>;
  const c = country === "GE-admin" ? "GE" : country;
  if (c === "SA") return <span className="flag-emoji" aria-hidden="true">🇸🇦</span>;
  const crosses = [[5,4],[19,4],[5,12],[19,12]];
  return <svg className="country-flag" viewBox="0 0 24 16" width="22" height="15" aria-hidden="true" focusable="false">
    {c==="PL" ? <><rect width="24" height="16" fill="#fff"/><rect y="8" width="24" height="8" fill="#dc143c"/></> :
    c==="GE" ? <><rect width="24" height="16" fill="#fff"/><path stroke="#d40000" strokeWidth="3" d="M12 0v16M0 8h24"/>{crosses.map(([x,y])=><path key={x+":"+y} stroke="#d40000" strokeWidth="1.25" d={`M${x-1.6} ${y}h3.2M${x} ${y-1.6}v3.2`}/>)}</> :
    c==="DE" ? <><rect width="24" height="16" fill="#ffce00"/><rect width="24" height="5.33" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/></> :
    c==="RU" ? <><rect width="24" height="16" fill="white"/><rect y="5.33" width="24" height="5.34" fill="#0039a6"/><rect y="10.67" width="24" height="5.33" fill="#d52b1e"/></> :
    c==="GB" ? <><rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3"/><path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.2"/><path d="M12 0v16M0 8h24" stroke="white" strokeWidth="5"/><path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3"/></> :
    c==="UA" ? <><rect width="24" height="8" fill="#0057b7"/><rect y="8" width="24" height="8" fill="#ffd700"/></> :
    c==="ES" ? <><rect width="24" height="16" fill="#aa151b"/><rect y="4" width="24" height="8" fill="#f1bf00"/><path d="M7 6h3v4l-1.5 1L7 10z" fill="#aa151b" stroke="#fff" strokeWidth=".35"/></> :
    c==="TR" ? <><rect width="24" height="16" fill="#e30a17"/><circle cx="8.5" cy="8" r="4.3" fill="white"/><circle cx="9.8" cy="8" r="3.45" fill="#e30a17"/><path d="m15 5.2 .7 2.1 2.2 0-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1-1.8-1.3 2.2 0z" fill="white"/></> :
    c==="IL" ? <><rect width="24" height="16" fill="white"/><path stroke="#0038b8" strokeWidth="2" d="M0 3h24M0 13h24"/><path fill="none" stroke="#0038b8" strokeWidth=".8" d="m12 5 3 5H9z m0 6 3-5H9z"/></> :
    c==="AE" ? <><rect width="24" height="16" fill="white"/><rect width="24" height="5.33" fill="#00732f"/><rect y="10.67" width="24" height="5.33" fill="#000"/><rect width="6" height="16" fill="#ff0000"/></> : null}
  </svg>;
}
