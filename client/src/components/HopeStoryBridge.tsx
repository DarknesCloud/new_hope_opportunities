import { useId } from "react";
import { Link } from "wouter";
import { ArrowRight, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { stories, categories, storyDate } from "@/data/hopeStories";
import "@/pages/hope-in-action.css";

type Variant = "education" | "institution" | "missions" | "transparency" | "community" | "program";
const labels: Record<Variant,{es:string;en:string}> = {
 education:{es:"El aprendizaje, en acción",en:"Learning in action"},
 institution:{es:"Nuestra historia sigue creciendo",en:"Our story continues to grow"},
 missions:{es:"Historias de servicio y colaboración",en:"Stories of service and partnership"},
 transparency:{es:"Conoce nuestro trabajo en acción",en:"See our work in action"},
 community:{es:"El impacto que construimos juntos",en:"The impact we build together"},
 program:{es:"Historias de nuestra comunidad",en:"Stories from our community"},
};
export function HopeStoryBridge({slugs,variant}:{slugs:string[];variant:Variant}){
 const {language}=useLanguage();
 const heading=useId();
 const selected=slugs.map(slug=>stories.find(s=>s.slug===slug)).filter((s):s is (typeof stories)[number]=>!!s);
 if(!selected.length)return null;
 return <section className="hia-root hia-bridge" aria-labelledby={heading}>
 <div className="hia-wrap">
 <div className="hia-bridge-heading"><div><span className="hia-kicker"><Sun size={18} aria-hidden="true"/> {language==="es"?"Hope en Acción":"Hope in Action"}</span><h2 id={heading}>{labels[variant][language]}</h2></div><Link className="hia-button" href="/hope-in-action">{language==="es"?"Todas las historias":"All stories"}<ArrowRight size={18} aria-hidden="true"/></Link></div>
 <div className="hia-bridge-grid" data-count={selected.length}>{selected.map(s=><Link className="hia-bridge-card" key={s.slug} href={"/hope-in-action/"+s.slug}>
 {s.gallery?.[0]?<img src={s.gallery[0].src} alt="" loading="lazy" decoding="async"/>:<div className="hia-bridge-mark" aria-hidden="true"><Sun size={40}/></div>}
 <div className="hia-bridge-text"><span>{categories[s.category][language]} · {storyDate(s.date,language)}</span><h3>{s.title[language]}</h3><span className="hia-read">{language==="es"?"Leer historia":"Read story"}<ArrowRight size={16} aria-hidden="true"/></span></div></Link>)}</div>
 </div></section>;
}
