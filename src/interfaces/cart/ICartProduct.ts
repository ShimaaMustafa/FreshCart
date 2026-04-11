import { IBrand } from "../IBrand";
import { ICategory } from "../ICategory";
import { ISubcategory } from "../ISubcategory";

export interface CartProduct {
    count: number;
    _id: string;
    product: Product;
    price: number;
}


interface Product {
    _id : string ;
    id: string;
    title:string;
    slug: string;
    quntity: number;
    imageCover: string;
    category: ICategory;
    brand: IBrand;
    subcategory: ISubcategory[];
    ratingsAverage: number;
}