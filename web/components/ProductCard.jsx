export default function ProductCard({ product }) {
  return (
    <div style={{border:'1px solid #eee', padding:12, borderRadius:8, background:'#fff'}}>
      <img src={product.image_url || '/placeholder.png'} alt={product.name} style={{width:'100%', height:140, objectFit:'cover', borderRadius:6}} />
      <h4 style={{margin:'8px 0'}}>{product.name}</h4>
      <div>Loja: {product.store_name} — {product.city}</div>
      <div style={{marginTop:8, fontWeight:700}}>R$ {Number(product.price).toFixed(2)}</div>
      <button style={{marginTop:10, width:'100%'}}>Adicionar ao carrinho</button>
    </div>
  );
}
