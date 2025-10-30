import { fetchAPI } from '../lib/api';

export default function Gallery({ items }){
  return (
    <section className="section">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Gallery</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {items?.map((it, i)=>(<img key={i} src={it.url} alt={it.alt||'image'} className="rounded" />))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){
  const items = await fetchAPI('/api/gallery').catch(()=>[]);
  return { props: { items } }
}
