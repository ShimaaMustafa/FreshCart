import ProductDetail from '@/components/e-commerce-product-detail';
import apiServices from '@/services/api';

export default async function ProductDetails({
    params,
}: {
    params: Promise<{ productId: string }>;
}) {
    const productId = await params.then((res) => res.productId);
    console.log(productId);
    const product = await apiServices.getProductDetails(productId)
    console.log(product);
    
    return (
    <ProductDetail product={product} />
    )
}
