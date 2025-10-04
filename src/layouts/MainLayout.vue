<template>
  <!--
  <q-layout view="hHh Lhr lFf" class="bg-white">-->
  <q-layout view="hHh Lpr lFf" class="shadow-2 rounded-borders">
    <AppHeader />

    <!-- Left Drawer -->
    <q-drawer v-model="leftDrawerOpen" side="left" bordered :width="sidebarWidth" class="bg-white">
      <q-list padding class="menu-list">
        <q-item-label header>menu</q-item-label>
        <q-item clickable v-for="link in merchantLinks" :key="link.title" @click="navigate(link.name)">
          <q-item-section>{{link.i18nKey}}</q-item-section>
        </q-item>

        <q-separator class="q-my-sm" />

        <q-item-label header>menu</q-item-label>
        <q-item clickable v-for="link in customerLinks" :key="link.title" @click="navigate(link.name)">
          <q-item-section>{{ link.i18nKey }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- Right Drawer -->
    <q-drawer v-model="rightDrawerOpen" side="right" bordered :width="sidebarWidth" class="bg-white">
      <q-list padding>
        <q-item-label header>quickActions</q-item-label>
        <q-item clickable>
          <q-item-section>newStore</q-item-section>
        </q-item>
        <q-item clickable>
          <q-item-section>addProduct</q-item-section>
        </q-item>
        <q-item clickable>
          <q-item-section>viewReports</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>
    <!-- Page Content -->
    <q-page-container class="bg-grey-1">
      <q-page>
        <router-view />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router'
import AppHeader from './AppHeader.vue';

const router = useRouter()
const sidebarWidth = ref(Math.floor(window.innerWidth * 0.12))
const merchantLinks = [
  { title: 'Dashboard', name: 'dashboard', i18nKey: 'dashboard' },
  { title: 'Store Management', name: 'stores', i18nKey: 'storeManagement' },
  { title: 'User Management', name: 'users', i18nKey: 'userManagement' },
  { title: 'Reports', name: 'reports', i18nKey: 'reports' }
]

const customerLinks = [
  { title: 'Browse Stores', name: 'browseStores', i18nKey: 'browseStores' },
  { title: 'My Cart', name: 'cart', i18nKey: 'cart' },
  { title: 'Order History', name: 'orders', i18nKey: 'orderHistory' }
]

const leftDrawerOpen = ref(true);
const rightDrawerOpen = ref(true);

// === Methods ===
function navigate(linkName: string) {
  void router.push(linkName)
}

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}
</script>


<style lang="sass" scoped>
.menu-list a
  text-decoration: none
  color: inherit

.content-wrapper
  margin-left: 5%
  margin-right: 5%
  padding: 0 2rem
  height: calc(100vh - 8vh)
  overflow-y: auto
</style>