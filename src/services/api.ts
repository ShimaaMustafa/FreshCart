import { IProduct } from "@/interfaces/IProduct";
import { ResponseType } from "../types/ResponseType";
import { AddToCartResponse } from "@/interfaces/cart/IAddToCartResponse";
import { ShippingAddress } from "@/interfaces/IShippingAddress";
import { Checkout } from "@/interfaces/ICheckout";
import { SignInResponse } from "@/types/SignInResponse";
import { OrdersResponse } from "@/types/OrdersResponse";
import { jwtDecode } from "jwt-decode";
import { getHeaders } from "./getHeaders";
import { fetchWithAuth } from "./fetchWithAuth";

class ApiServices{
    #BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    // #headers = {
    //             'content-type':'application/json',
    //             token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YmFjY2Y2MTcxMzlhZWEyYjA4ZjZjNiIsIm5hbWUiOiJBaG1lZCBzYW1pciIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzczODQ5ODQ2LCJleHAiOjE3ODE2MjU4NDZ9.z64y_A_4CYpq2iIIGKFCPfSTLV_SRgUpQfsvValUkXo',
    //         }

    async getProdects(): Promise<IProduct[]> {
        const response = await fetch(this.#BASE_URL + '/api/v1/products')
        const data: ResponseType<IProduct> = await response.json();
        return data.data;
    }
    
    async getProductDetails(productId: string): Promise<IProduct>{
    const response = await fetch(this.#BASE_URL+'/api/v1/products/'+ productId)
    const {data: product} = await response.json();
    return product;
}
    async addProductToCart(productId: string): Promise<AddToCartResponse>{
        const response = await fetchWithAuth(this.#BASE_URL + '/api/v2/cart',{
            method:'post',
            body: JSON.stringify({
                productId: productId
            }),
        })
        const data = await response.json()
        return data;
    }

    async getCart(): Promise<AddToCartResponse>{
        const response = await fetchWithAuth(this.#BASE_URL + '/api/v2/cart',{
            // headers:this.#headers
        })
        const data = await response.json()
        return data;
    }

    async removeProductFromCart(productId: string){
    const response = await fetchWithAuth(this.#BASE_URL + '/api/v2/cart/'+ productId, {
        method:'delete',
        // headers: this.#headers
    })
    const data = await response.json()
    return data;
    }

    async clearCart(): Promise<any>{
        const response = await fetchWithAuth(this.#BASE_URL + '/api/v2/cart', {
            method: 'delete',
            // headers: this.#headers
        })
        const data = await response.json()
        return data;
    }

    async updateProductCount(productId: string , count: number ):Promise<AddToCartResponse>{
    const response = await fetchWithAuth(this.#BASE_URL + '/api/v2/cart/' + productId, {
        // headers: this.#headers,
        method:'put',
        body: JSON.stringify({
            count: count,
        })
    })
    const data = await response.json()
    return data
    }

    async checkout(cartId: string, shippingAddress: ShippingAddress ): Promise<Checkout> {
        const response = await fetchWithAuth(this.#BASE_URL + `/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {
            method: 'post',
            // headers: this.#headers,
            body: JSON.stringify({
                shippingAddress
            }),
        })
        const data = await response.json()
        return data;
    }

    async getOrders(): Promise<OrdersResponse> {
        // const headers = await getHeaders();
        const { token }  = await getHeaders();
        if (!token) {
            throw new Error("No token found - user not authenticated");}
        
        interface DecodedData {
            id: string;
            name: string;
            role: string;
        }
        const decoded: DecodedData = jwtDecode(token as string);

        const response = await fetch(this.#BASE_URL + "/api/v1/orders/user/" + decoded.id)
        const data = await response.json()
        return data
    }

    
    async signIn(email: string, password: string): Promise<SignInResponse> {
        const response = await fetchWithAuth(this.#BASE_URL + "/api/v1/auth/signin", {
            method: 'post',
            // headers: this.#headers,
            body: JSON.stringify({
                email,
                password
            })
        })
        const data = await response.json()
        return data;
    }
    
    // {
    //     return await fetch(this.#BASE_URL +'/api/v1/orders/checkout-session/'+ cartId + '?url=http://localhost:3000', {
    //         method: 'post',
    //         body: JSON.stringify({
    //         "shippingAddress":{
    //         "details": "details",
    //         "phone": "01010700999",
    //         "city": "Cairo"
    //         }
    //         }),
    //         headers: this.#headers
    //     }).then(res => res.json())
    // }
}
const apiServices = new ApiServices()
export default apiServices;