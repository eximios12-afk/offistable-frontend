import { fetchAPI } from '../lib/api';

export default function About({ about }){
  return (
    <section className="section seg-dark">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">About Offistable</h2>
        <p className="mt-4 text-white/80">{about?.intro || 'Offistable was born from a vision...'} </p>
      </div>
    </section>
  )
}

export async function getServerSideProps(){ 
  const about = await fetchAPI('/api/content/about').catch(()=>null);
  return { props: { about } }
}
