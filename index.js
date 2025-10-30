import { fetchAPI } from '../lib/api';

export default function Home({ content }) {
  return (
    <section className="section">
      <div className="container">
        <h1 className="text-4xl font-serif text-gold mb-4">{content?.hero?.title || 'Curated Workspaces'}</h1>
        <p className="max-w-2xl text-white/80">{content?.hero?.subtitle || 'Offistable brings together premium workspaces.'}</p>
      </div>
    </section>
  )
}

export async function getServerSideProps() {
  const content = await fetchAPI('/api/content/home').catch(()=>null);
  return { props: { content } }
}
