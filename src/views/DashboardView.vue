<template>
  <div>
    <!-- PAGE TITLE -->
    <h1 class="text-h4 mb-4 "style="text-align: center;">Dashboard</h1>

    <!-- STATS CARDS -->
    <v-row>
      <v-col cols="12" sm="6" md="3" v-for="(stat, i) in stats" :key="i">
        <v-card class="pa-4" elevation="2">
          <h2 class="text-h5">{{ stat.value }}</h2>
          <p class="text-caption">{{ stat.label }}</p>
        </v-card>
      </v-col>
    </v-row>

    <!-- CHART (placeholder for now) -->
    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card class="pa-4" height="320px" elevation="2">
          <h2 class="text-h6 mb-2">Sales Analytics</h2>
          <div
            class="d-flex align-center justify-center"
            style="height: 100%"
          >
            <p class="text-grey">Chart will go here</p>
          </div>
        </v-card>
      </v-col>

      <!-- Recent Activity -->
      <v-col cols="12" md="4">
        <v-card class="pa-4" elevation="2">
          <h2 class="text-h6 mb-2">Recent Activity</h2>

          <v-list density="compact">
            <v-list-item v-for="(item, i) in activities" :key="i">
              <v-list-item-title>{{ item }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
const stats = [
  { label: "Users", value: "1,200" },
  { label: "Orders", value: "560" },
  { label: "Revenue", value: "$24,500" },
  { label: "Satisfaction", value: "95%" },
]

const activities = [
  "User John placed an order",
  "New user registered",
  "Payment received",
  "Server backup completed",
  "Email campaign sent"
]
</script>
<style scoped>
 *{
    background-color: #0da7e5;
 }
</style>
