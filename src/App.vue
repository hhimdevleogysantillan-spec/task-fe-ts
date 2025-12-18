<script lang="ts" setup>
import TasksPage from './components/task/TasksPage.vue'
import AppSnackbar from './components/ui/AppSnackbar.vue'
import ViewWeather from './components/weather/ViewWeather.vue'
</script>

<template>
  <main>
    <v-container
      ><div class="flex flex-col">
        <!-- weather  -->
        <view-weather />
        <tasks-page />
        <app-snackbar />
      </div>
    </v-container>
  </main>
</template>
