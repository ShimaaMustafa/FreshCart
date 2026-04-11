import { CartProduct } from "./cart/ICartProduct";
import { ShippingAddress } from "./IShippingAddress";
import { User } from "./IUser";

export interface Order {
    shippingAddress: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;
    _id: string;
    user: User;
    cartItems: CartProduct[];
    paidAt: string;
    createdAt: string;
    updatedAt: string;
    id: number;
    __v: number;
}