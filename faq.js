import { fetchAPI } from '../lib/api';

export default function FAQ({ faqs }){
  return (
    <section className="section">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">FAQ</h2>
        <div className="mt-6 space-y-4">
          {faqs?.map((f,i)=>(<details key={i} className="bg-white/5 p-4 rounded"><summary className="font-semibold text-gold">{f.q}</summary><div className="mt-2 text-white/80">{f.a}</div></details>))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){ const faqs = await fetchAPI('/api/faqs').catch(()=>[]); return { props:{ faqs } } }
