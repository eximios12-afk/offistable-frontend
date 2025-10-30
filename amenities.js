import { fetchAPI } from '../lib/api';

export default function Amenities({ amenities }){
  return (
    <section className="section seg-dark">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Amenities</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {amenities?.map((a, i)=> (
            <div key={i} className="amen-card">{a.name}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){
  const amenities = await fetchAPI('/api/amenities').catch(()=>[]);
  return { props: { amenities } }
}
