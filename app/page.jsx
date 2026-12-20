import {Suspense} from 'react';
export const dynamic='force-dynamic';
async function Sales(){
  await new Promise(resolve=>setTimeout(resolve,1200));
  return <p>18 orders</p>;
}
export default function Dashboard(){
  return <main><h1>Today</h1><Suspense fallback={<p role="status">Loading orders…</p>}><Sales/></Suspense></main>
}
