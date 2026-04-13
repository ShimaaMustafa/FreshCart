"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShippingAddress } from "@/interfaces/IShippingAddress";
import apiServices from "@/services/api";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function Checkout() {
    const [city, setCity] = useState("");
    const [details, setDetails] = useState("");
    const [phone, setPhone] = useState("");
    const { cartId } = useParams<{ cartId: string }>();
    const [isLoading, setIsLoading] = useState(false);

    async function handleCheckout() {
    const shippingAddress: ShippingAddress = {
    city: city,
    details: details,
    phone: phone,
    };
    setIsLoading(true);
    const response = await apiServices.checkout(cartId, shippingAddress);
    setIsLoading(false);
    location.href = response.session.url;
    }

    return (
    <div className="container mx-auto py-10">
    <div className="max-w-3xl mx-auto grid gap-4">
        <h1 className="text-3xl font-extrabold">Checkout</h1>
        <div className="">
        <label>City</label>
        <Input value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <div className="">
        <label>Details</label>
        <Input value={details} onChange={(e) => setDetails(e.target.value)} />
        </div>
        <div className="">
        <label>Phone</label>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <Button disabled={isLoading} onClick={handleCheckout}>
        {
            isLoading ? "Checkout..." : "Checkout"
        }
        </Button>
    </div>
    </div>
    );
}
