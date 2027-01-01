import { localReading } from '../data/localReading';
import { doorGuides } from '../data/doorPosts';
import { spanishDriverPosts } from '../data/spanishDriverPosts';
import { LocalizedA } from '../components/LocalizedA';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { StructuredData } from '../components/StructuredData';
import { ResourceLinks } from '../components/ResourceLinks';
import { PhoneText } from '../components/WebsitePhone';
import { TEL } from '../config/business';
import { trackPhoneClick } from '../utils/analytics';
import { articleData } from '../utils/structuredData';

const posts = [...spanishDriverPosts, ...doorGuides.map(item => item.spanish)];
const link = 'text-amber-300 underline underline-offset-4';
const panel = 'mx-auto max-w-4xl px-5 py-10 space-y-7 text-slate-200 leading-7';
const heading = 'font-heading text-3xl font-bold text-white sm:text-4xl';

export function SpanishDriverBlog({slug}: {slug?:string}) {
  const post = posts.find(p => p.slug === slug);
  if (!post) return <div className={panel}>
    <SEOHead title="Blog de cerrajería móvil en Broward | Pro Locksmith Tech" description="Guías sobre llaves, aperturas y cerraduras para autos, casas y negocios en Coral Springs, Margate, North Lauderdale, Coconut Creek, Tamarac y Parkland." canonicalPath="/blog" />
    <Breadcrumbs trail={[['Blog', '/blog']]} />
    <h1 className={heading}>Cerrajería para autos, casas y negocios en Broward</h1>
    <nav className="flex flex-wrap gap-4" aria-label="Ir a una ciudad">
      {Array.from(new Set(posts.map(p => p.area.name))).map(name =>
        <a key={name} className={link} href={'#'+name.replaceAll(' ','-')}>{name}</a>)}
    </nav>
    <div className="grid gap-5 lg:grid-cols-2">
      {Array.from(new Set(posts.map(p => p.area.name))).map((name,i) => {
        const guides = posts.filter(p => p.area.name === name);
        const photo = guides[i % guides.length];
        return <section id={name.replaceAll(' ','-')} className="scroll-mt-28 rounded-xl border border-slate-700 p-5 space-y-4" key={name}>
          <div className="flex items-center gap-3">
            <img src={photo.image.replace('-720.', '-360.')} alt={photo.imageAlt} width={108} height={72}
              className="rounded-lg w-24" loading={i === 0 ? 'eager' : 'lazy'} />
            <h2 className="text-xl font-bold text-white">{name}</h2>
          </div>
          <ul className="space-y-4">{guides.map(p =>
            <li key={p.slug}><LocalizedA className={link} href={'/blog/'+p.slug+'/'}>{localReading.find(item => item.slug === p.slug)?.es ?? p.title}</LocalizedA></li>
          )}</ul>
          <LocalizedA className="block font-bold text-white underline" href={photo.area.path}>Servicio móvil en {name}</LocalizedA>
        </section>;
      })}
    </div>
  </div>;
  const path = '/blog/' + post.slug;
  const date = new Date(post.date + ' UTC');
  const published = date.toISOString().slice(0,10);
  const door = doorGuides.find(item => item.spanish.slug === slug);
  const other = door ? doorGuides.find(item => item.area.name === door.area.name &&
    item.topic === ({home:'rekey',business:'change',rekey:'change',change:'rekey'} as Record<string,string>)[door.topic])?.spanish : spanishDriverPosts.find(p => p.slug !== slug && p.area.path === post.area.path);
  const emergency = slug === 'parkland-child-locked-in-car';
  return <article className={panel}>
    <SEOHead title={localReading.find(item => item.slug === slug)?.es ?? post.title} description={post.metaDescription} canonicalPath={path} ogType="article" />
    <StructuredData data={articleData({type:'BlogPosting',path,language:'es',headline:post.title,description:post.quickAnswer,
      author:'PLT LLC',datePublished:published,image:post.image})} />
    <Breadcrumbs trail={[['Blog','/blog'],[post.title,path]]} />
    <h1 className={heading}>{post.title}</h1>
    <p className="text-sm"><span className="article-byline">PLT LLC</span> · <time dateTime={published}>{date.toLocaleDateString('es-US',{dateStyle:'long',timeZone:'UTC'})}</time></p>
    <p className="text-lg font-semibold text-white">{post.quickAnswer}</p>
    <LocalizedA className={link} href={post.area.path}>Cerrajero móvil en {post.area.name}</LocalizedA>
    <img className="w-full rounded-xl" src={post.image} alt={post.imageAlt} width={720} height={480} />
    {post.content.map(block => <section key={block.heading} className="space-y-3">
      <h2 className="text-2xl font-bold text-white">{block.heading}</h2>
      {block.paragraphs.map(p => <p key={p}>{p}</p>)}
    </section>)}
    <div className="space-y-4 border-t border-slate-700 pt-5">
      <LocalizedA href={'/services/'+post.service.slug+'/'} className={link}>{post.service.name}</LocalizedA>
      {!emergency && <div><LocalizedA href={TEL} onClick={()=>trackPhoneClick({ctaLocation:'blog_post_bottom_call',pagePath:'/es'+path})}
        className="inline-block rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950">Llamar al <PhoneText /></LocalizedA></div>}
    </div>
    {other && <ResourceLinks title={'Más sobre '+post.area.name} links={[[other.title,'/blog/'+other.slug+'/']]} />}
    {post.sources && <ResourceLinks title="Fuentes en inglés" links={post.sources} />}
    <LocalizedA href="/blog/" className={link}>Ver todos los artículos</LocalizedA>
  </article>;
}
