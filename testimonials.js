import { fetchAPI } from '../lib/api';

export default function Testimonials({ items }){
  return (
    <section className="section seg-dark">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Testimonials</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items?.map((t,i)=>(<div key={i} className="testi"> <strong>{t.name}</strong><p className="mt-2 text-white/70">{t.message}</p></div>))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){ const items = await fetchAPI('/api/testimonials').catch(()=>[]); return { props:{ items } } }
