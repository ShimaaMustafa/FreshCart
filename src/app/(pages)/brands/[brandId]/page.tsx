import apiServices from '@/services/api';
import { CardItem } from './CardItem';

export default async function page({
    params,
}: {
    params: Promise<{ brandId: string }>;
}) {
    const { brandId } = await params;
    const item = await apiServices.getbrandDetails(brandId);
    
    return (
    <div>
            <div className="mx-auto">
            <CardItem 
                name={item?.name}
                image={item?.image}
                id={brandId}
            />
            </div>
        </div>
    );
}