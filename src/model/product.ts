export interface Product {
    id: string;
    storeId: string;
    name: string;
    price: number;
    description: string;
    imageUrl?: string; // Optional field for product image URL
}

export interface ProductCategory {
    id: string;
    storeId: string;
    name: string;
    description: string;
    subcategory: ProductSubCategory[]; // Array of subcategories related to this category
}

export interface ProductSubCategory {
    id: string;
    categoryId: string; // Reference to the ProductCategory
    name: string;
}