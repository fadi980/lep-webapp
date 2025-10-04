import type { Product } from './product';

export interface CustomerCart {
    id: string;
    userid: string;
    carts: CustomerStoreCart[];
}

export interface CustomerStoreCart {
    storeId: string;
    storeName: string;
    totalPrice: number;
    products: CartProduct[];
 }

 export interface CartProduct {
    productId: string;
    quantity: number;
    product?: Product; // Optional field to include product details
 }