// isme get api ka data hoga kaise retieve kr skte h data fom mongodb
import DeleteProduct from "@/database/DeleteProduct";
import Link from "next/link";
const getProducts = async () => {
  let data = await fetch("http://localhost:3000/api/products",{cache:"no-cache"});
  data = await data.json();
  if (data.success) {
    return data.result;
  } else {
    return { success: false };
  }
};
export default async function Page() {
  const products = await getProducts();
  console.log(products);
  return (
    <div>
      <h1>Product List</h1>
      <table>
        <thead>
          <tr>
            <td>name</td>
            <td>price</td>
            <td>color</td>
            <td>company</td>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr key={item.id || index}>
              {item.name}

              <td>{item.price}</td>
              <td>{item.color}</td>
              <td>{item.company}</td>
              <td><Link href={'products/'+item._id}>Edit</Link></td>
              <td><DeleteProduct id={item._id}/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
