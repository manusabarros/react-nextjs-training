"use client";
import { SubmitEventHandler, useState } from "react";

interface ShippingFormProps {
    onSubmit: (data: ShippingData) => void;
}

interface OrderReviewProps {
    shipping: ShippingData;
    items: CartItem[];
    onConfirm: () => void;
    onBack: () => void;
}

type CheckoutStep = 'shipping' | 'review' | 'confirmed';

interface ShippingData {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
}

interface CartItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
}

const mockCart: CartItem[] = [
    { id: '1', name: 'Mechanical Keyboard', quantity: 1, price: 149 },
    { id: '2', name: 'USB-C Hub', quantity: 2, price: 79 },
];

function ShippingForm({ onSubmit }: ShippingFormProps) {
    const onFormSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
        const form = e.currentTarget;
        const data = new FormData(form);
        onSubmit({
            fullName: data.get("fullName") as string,
            address: data.get("address") as string,
            city: data.get("city") as string,
            postalCode: data.get("postalCode") as string,
            country: data.get("country") as string,
        });
    };

    return <form onSubmit={onFormSubmit}>
        <input type="text" name="fullName" placeholder="Full name" required />
        <input type="text" name="address" placeholder="Address" required />
        <input type="text" name="city" placeholder="City" required />
        <input type="text" name="postalCode" placeholder="Postal code" required />
        <input type="text" name="country" placeholder="Country" required />
        <button type="submit">Submit</button>
    </form>;
}

function OrderReview({ shipping, items, onConfirm, onBack }: OrderReviewProps) {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // Your implementation
    return <div>
        <p>{shipping.fullName}</p>
        <p>{shipping.address}</p>
        <p>{shipping.city}</p>
        <p>{shipping.postalCode}</p>
        <p>{shipping.country}</p>
        <div>
            <h5>{items[0].name}</h5>
            <p>{items[0].quantity}</p>
            <h6>{items[0].price}</h6>
        </div>
        <div>
            <h5>{items[1].name}</h5>
            <p>{items[1].quantity}</p>
            <h6>{items[1].price}</h6>
        </div>
        <h4>{total}</h4>
        <button onClick={onConfirm}>Confirm</button>
        <button onClick={onBack}>Go Back</button>
    </div>;
}

export default function Checkout() {
    const [step, setStep] = useState<CheckoutStep>('shipping');
    const [shippingData, setShippingData] = useState<ShippingData | null>(null);

    function handleShippingSubmit(data: ShippingData) {
        setShippingData(data);
        setStep('review');
    }

    const handleConfirm = () => {
        setStep('confirmed');
    };

    const handleBack = () => {
        setStep("shipping");
    };

    // Your implementation
    return <div>
        {step === "shipping" && <ShippingForm onSubmit={handleShippingSubmit} />}
        {step === "review" && shippingData && <OrderReview shipping={shippingData} items={mockCart} onConfirm={handleConfirm} onBack={handleBack} />}
        {step === "confirmed" && <h3>Confirmed</h3>}
    </div>;
}
