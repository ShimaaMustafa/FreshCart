import apiServices from '@/services/api'
import { ShoppingCart } from './ShoppingCart';

export default async function Cart() {

  const cart = await apiServices.getCart()
  
  return (
    <div className='container mx-auto py-10'>
      <ShoppingCart cart={cart} />
    </div>
  )
}
