import apiServices from '../../../services/api';
import BrandCard from '@/components/brands/BrandCard';


export default async function allBrands() {
  const brands = await apiServices.allBrands();
    console.log(brands);
  return (
    <div className='container mx-auto'>
        <div className='contaniner mx-auto pb-10'>
        <div className="grid grid-cols-6 gap-4">
          {
            brands.map((brand) => {
              return (
              <BrandCard key={brand._id} _id={brand._id} name={brand.name} image={brand.image} />
            );
            })}
        </div>
        </div>
    </div>
  );
}


