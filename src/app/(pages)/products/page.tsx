import { log } from 'console';
import apiServices from '../../../services/api';
import { ProductCard } from '@/components/productsComponents/ProductCard';

export default async function Products() {
    // async function getProducts() {
    // return await apiServices.getProdects();
    // }

    // const products = await getProducts();
    // console.log(products);
    const products = await apiServices.getProdects();
    console.log(products);
    
  return (
    <div>
        <div className='contaniner mx-auto py-10'>
        {/* <h1>Products</h1> */}
        <div className="grid grid-cols-4 gap-4">
          {
            products.map((product) => {
              return (
              <ProductCard key={product._id} id={product._id} name={product.title} images={product.images} rating={product.ratingsAverage} reviewCount={product.ratingsQuantity} price={product.price} originalPrice={product.price + 100} />
            );
            })}
        </div>
        </div>
    </div>
  );
}
