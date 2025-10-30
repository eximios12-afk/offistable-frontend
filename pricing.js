import { fetchAPI } from '../lib/api';

export default function Pricing({ plans }){
  return (
    <section className="section seg-gold">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Plans & Pricing</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans?.map((p, i)=>(
            <div key={i} className="info-card">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-white/80">{p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){
  const plans = await fetchAPI('/api/pricing').catch(()=>[]);
  return { props: { plans } }
}
