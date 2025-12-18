<script lang="ts" setup>
import TasksPage from './components/task/TasksPage.vue'
import AppSnackbar from './components/ui/AppSnackbar.vue'
</script>

<template>
  <main>
    <v-container>
      <tasks-page />
      <app-snackbar />
    </v-container>
  </main>
</template>
