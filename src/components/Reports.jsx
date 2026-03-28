import { useContext } from "react";
import { Store } from "../context/StoreContext";

export default function Reports(){

  const { orders } = useContext(Store);

  const total = orders.reduce((s,o)=>s+o.total,0);

  return(
    <div style={{padding:20,background:"#f5f5f5"}}>
      <h2>📊 Analytics</h2>

      <p>Total Revenue: ₹{total}</p>
      <p>Total Orders: {orders.length}</p>

      <h3>Orders</h3>
      {orders.map(o=>(
        <div key={o.id}>
          {o.customer} - ₹{o.total} - {o.status}
        </div>
      ))}
    </div>
  );
}