<script setup lang="ts">
import { useSnackbarStore } from '@/stores/snackbar'

const snackbar = useSnackbarStore()
</script>

<template>
  <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="snackbar.timeout">
    {{ snackbar.text }}

    <template #actions>
      <v-btn variant="text" @click="snackbar.show = false"> Close</v-btn>
    </template>
  </v-snackbar>
</template>
