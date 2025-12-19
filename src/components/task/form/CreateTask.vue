<script setup lang="ts">
import type { CreateTaskDto } from '@/types/tasks'

const dialog = defineModel<boolean>('dialog')
const formData = defineModel<CreateTaskDto>('formData', {
  default: () => ({
    title: '',
    description: '',
  }),
})

const emit = defineEmits<{ (e: 'submit'): void }>()
</script>

<template>
  <v-tooltip text="Add new task">
    <template #activator="{ props }">
      <v-btn variant="tonal" color="info" @click="dialog = true" v-bind="props">
        <v-icon>mdi-plus</v-icon>
      </v-btn>
    </template>
  </v-tooltip>
  <v-dialog v-model="dialog" max-width="420">
    <v-card>
      <v-form>
        <v-card-title class="px-6 pt-6 text-lg font-extrabold">Add new task</v-card-title>

        <v-card-text class="grid gap-3 px-6 pb-6">
          <v-text-field v-model="formData.title" label="Title" />
          <v-text-field v-model="formData.description" label="Description" />
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-btn variant="text" @click="dialog = false">Cancel</v-btn>
          <v-btn variant="elevated" color="primary" @click="emit('submit')">Submit</v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>
