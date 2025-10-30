import { fetchAPI } from '../lib/api';

export default function Workspaces({ workspaces }){
  return (
    <section className="section">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Workspace Solutions</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {workspaces?.map((w, idx)=> (
            <div key={idx} className="p-4 bg-white/5 rounded-lg">
              <h3 className="font-semibold">{w.title}</h3>
              <p className="text-sm text-white/70">{w.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export async function getServerSideProps(){
  const workspaces = await fetchAPI('/api/workspaces').catch(()=>[]);
  return { props: { workspaces } }
}
