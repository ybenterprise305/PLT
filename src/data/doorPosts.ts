import type { BlogPost } from './blogData';
import stories from './doorStories.json';

const topics = {
  home: ['residential-locksmith','House lockouts','Apertura de viviendas','residential-entry-handle-and-deadbolt','Entry handle and deadbolt','Manija y cerrojo de entrada','Residential'],
  business: ['commercial-locksmith','Business lockouts','Apertura de locales','commercial-door-lock-hardware','Commercial door hardware','Cerradura de una puerta comercial','Commercial'],
  rekey: ['lock-rekeying','Lock rekeying','Cambio de combinación','lock-rekeying-pin-kit','Pins used to rekey a cylinder','Pernos para cambiar la combinación de un cilindro','Residential'],
  change: ['lock-replacement','Lock replacement','Cambio de cerraduras','satin-deadbolt-and-door-hardware','Deadbolt and door hardware','Cerrojo y herrajes de una puerta','Residential'],
} as const;

const featured: Record<string,[string,string,string]> = {
  'coconut-creek-keypad-home-lockout':['keypad-deadbolt-on-door','Entry keypad and deadbolt','Teclado y cerrojo de entrada'],
  'coconut-creek-smart-lock-upgrade':['electronic-door-lever','Electronic door lever','Manija electrónica'],
  'north-lauderdale-house-key-snapped':['metal-door-lever-and-cylinder','Door lever and key cylinder','Manija y cilindro de la puerta'],
  'margate-old-handle-new-lock':['brass-entry-door-handle','Brass entry handle','Manija de latón'],
  'tamarac-lever-handle-lock-change':['metal-door-lever-and-cylinder','Lever handle and cylinder','Manija de palanca y cilindro'],
  'tamarac-business-badge-lockout':['electronic-door-lever','Electronic door hardware','Cerradura electrónica'],
  'parkland-multipoint-door-lock-change':['entry-door-lock-hardware','Hardware on an entry door','Herrajes de una puerta de entrada'],
  'margate-key-turns-door-stuck':['entry-door-lock-hardware','Door handle and lock','Manija y cerradura'],
};
export const doorGuides = stories.map(story => {
  const [service,en,es,stem,alt,altEs,category] = topics[story.topic as keyof typeof topics];
  const path = '/service-areas/' + story.city.toLowerCase().replaceAll(' ', '-') + '/';
  const area = {name:story.city,path};
  const photo = featured[story.slug] ?? (story.topic === 'rekey' && ['Coral Springs','Tamarac','Parkland'].includes(story.city)
    ? ['lock-rekeying-at-workbench','Rekeying a lock at the workbench','Cambio de combinación en el banco de trabajo'] : [stem,alt,altEs]);
  const common = {slug:story.slug,date:'January 1, 2027',image:'/real-service-media/'+photo[0]+'-720.webp'};
  const english: BlogPost = {...common,...story.en,id:story.slug,author:'PLT LLC',category,readTime:'1 min read',imageAlt:photo[1],
    keywords:[en+' in '+story.city],excerpt:story.en.quickAnswer,relatedAreas:[area],relatedServices:[{slug:service,name:en}]};
  const spanish = {...common,...story.es,area,imageAlt:photo[2],service:{slug:service,name:es},sources:undefined};
  return {english,spanish,area,topic:story.topic};
});
