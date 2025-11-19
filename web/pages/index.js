import useSWR from 'swr';
import ProductCard from '../components/ProductCard';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function Home() {
  const { data: products } = useSWR('/api/proxy/products', fetcher);

  return (
    <div style={{maxWidth:1200, margin:'0 auto', padding:20}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>MarketAgro</h1>
        <div>Login</div>
      </header>

      <section style={{marginTop:20}}>
        <div style={{background:'#2f6f3f', color:'#fff', padding:40, borderRadius:8}}>
          <h2>O agro da região conectado em um só lugar.</h2>
          <p>Compare preços, frete e prazos das lojas locais.</p>
        </div>
      </section>

      <section style={{marginTop:20}}>
        <h3>Produtos</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16}}>
          {products?.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
