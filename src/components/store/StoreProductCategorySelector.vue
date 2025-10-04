<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { ProductCategory } from 'src/model/product';
import { StoreDataSource } from 'src/data/StoreDataSource';
import { LEPDebug, DebugLevel } from 'src/general/debug';

const categories = ref<ProductCategory[]>();
const isLoading = ref(false);
const error = ref<string | null>(null);

const props = defineProps<{
    storeId?: string;
    onCategorySelected?: (categoryId: string, subcategoryId: string) => void;
}>();

const selectedCategoryId = ref('0');
const selectedSubcategoryId = ref('0');
const subCategoryName = ref('');

const fetchCategories = async () => {
    try {
        isLoading.value = true;

        // Get products for the store
        if (props.storeId) {
            const categoriesResult = await StoreDataSource.GetProductCategoriesByStoreId(props.storeId);
            categories.value = categoriesResult ?? [];
        } else {
            categories.value = [];
        }
        error.value = null;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load categories';
    } finally {
        isLoading.value = false;
    }
};

const categorySelected = (categoryId: string, subcategoryId: string, subName: string) => {
    LEPDebug.log(`[Category Selector]: Category selected: ${categoryId}, Subcategory: ${subcategoryId}`, DebugLevel.trace);
    selectedCategoryId.value = categoryId;
    selectedSubcategoryId.value = subcategoryId;
    subCategoryName.value = subName;
    if (props.onCategorySelected) {
        props.onCategorySelected(categoryId, subcategoryId);
    }
};

onMounted(async () => {
    LEPDebug.log(`[StoreProductCategorySelector]: Fetching categories for store ID: ${props.storeId}`, DebugLevel.trace);
    await fetchCategories();
});
</script>


<template>
    <div class="q-pa-md row item-center justify-center">
        <span class="color-secondary7">Choose a product category:</span>
        <q-btn flat no-caps :class="'q-mx-xs border-secondary6 text-secondary7 ' + (selectedCategoryId === '0' ? 'bg-primary2' : '')" label="All" split 
            @click="categorySelected('0', '0', '')">
        </q-btn>
        <q-btn-dropdown flat no-caps split v-for="category in categories" :key="category.id"
            :class="'q-mx-xs border-secondary6 text-secondary7 ' + (selectedCategoryId === category.id ? 'bg-primary2' : '')" 
            :label="category.name + ((selectedCategoryId === category.id) && subCategoryName ? ' / ' + subCategoryName : '')"
            @click="categorySelected(category.id, '0', '')" >
            <q-list class="border-secondary6">
                <q-item clickable v-close-popup class="text-secondary9"
                    @click="categorySelected(category.id, '0', '')">
                    <q-item-section>
                        <q-item-label>All</q-item-label>
                    </q-item-section>
                </q-item>
                <q-item v-for="subcategory in category.subcategory" :key="subcategory.id" clickable v-close-popup 
                    @click="categorySelected(category.id, subcategory.id, subcategory.name)" class="text-secondary9">
                    <q-item-section>
                        <q-item-label>{{ subcategory.name }}</q-item-label>
                    </q-item-section>
                </q-item>
            </q-list>
        </q-btn-dropdown>
    </div>
</template>

<style scoped>
.q-btn {
    min-width: 80px;
    max-height: 30px;
}
</style>