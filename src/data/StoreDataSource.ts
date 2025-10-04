import { storeService } from 'src/services/StoreService';
import type { Store } from 'src/model/store';
import type { Product, ProductCategory } from 'src/model/product';


const StoreDataSource = {
    async GetCurrentCustomerStore(): Promise<Store[] | null> {
        return (await storeService.GetAllStores()).data;
    },
    async GetStoreByUrlName(url_name: string): Promise<Store | null> {
        return (await storeService.GetByUrlName(url_name)).data;
    },
    async GetProductsByStoreId(storeId: string, categoryId: string, subcategoryId: string): Promise<Product[] | null> {
        return (await storeService.GetProductsByStoreId(storeId, categoryId, subcategoryId)).data;
    },
    async GetProductCategoriesByStoreId(storeId: string): Promise<ProductCategory[] | null> {
        return (await storeService.GetProductCategoriesByStoreId(storeId)).data;
    },
}

export { StoreDataSource };