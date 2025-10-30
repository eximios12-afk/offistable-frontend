import { useState } from 'react';

export default function Contact(){ 
  const [status, setStatus] = useState('');
  async function submit(e){ 
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());
    try {
      await fetch(process.env.NEXT_PUBLIC_API_BASE + '/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      setStatus('Sent');
    } catch(err){ setStatus('Error'); }
  }
  return (
    <section className="section seg-dark">
      <div className="container">
        <h2 className="font-serif text-3xl text-gold">Contact</h2>
        <form onSubmit={submit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="phone" placeholder="Phone" />
          <input name="company" placeholder="Company" />
          <select name="workspaceType"><option>Built-to-Suit</option><option>Private Cabin</option><option>Virtual Office</option></select>
          <textarea name="message" placeholder="Message"></textarea>
          <div><button type="submit" className="btn gold">Send</button><div className="mt-3 text-white/80">{status}</div></div>
        </form>
      </div>
    </section>
  )
}
