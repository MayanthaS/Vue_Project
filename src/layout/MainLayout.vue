<template>
  <v-app>
    <!-- NAVBAR -->
    <v-app-bar color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>My App</v-toolbar-title>
    </v-app-bar>

    <!-- SIDEBAR -->
    <v-navigation-drawer
      v-model="drawer"
      color="grey-light-4"
    >
      <v-list>
        <v-list-item 
          v-for="item in menuItems"
          :key="item.title"
          :to="item.to"
          link
        >
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- MAIN CONTENT -->
    <v-main>
      <v-container class="pa-4">
        <router-view />
      </v-container>
    </v-main>

  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import NoteView from '@/views/NoteView.vue'

const drawer = ref(true)

const menuItems = [
  { title: "Dashboard", to: "/dashboard" },
  { title: "Notes", to: "/notes" },
  { title: "Profile", to: "/profile" },
  { title: "Settings", to: "/settings" },
]
{
  path: '/';
  component : () => import('../layout/MainLayout.vue');
  children: [
   { path: 'dashboard', component: () => import('../views/DashboardView.vue')} ,
   {  path: 'notes', component: () => import('../views/NoteView.vue') },
   {  path: 'profile', component: () => import('../views/ProfileView.vue') }
 
 
  ]
}


</script>
