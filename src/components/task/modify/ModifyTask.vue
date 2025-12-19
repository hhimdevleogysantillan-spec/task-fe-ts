<script setup lang="ts">
import type { Task } from '@/types/tasks'
import { reactive, watch } from 'vue'

const dialog = defineModel<boolean>('dialog')
const loading = defineModel<boolean>('loading')

const props = defineProps<{
  task: Task | null
}>()

const emit = defineEmits<{
  (e: 'confirmUpdate', task: Task): void
}>()

//local editable copy
const form = reactive<Task>({
  id: 0,
  title: '',
  description: '',
  created_at: '',
})

// sync when task changes
watch(
  () => props.task,
  (task) => {
    if (!task) return
    Object.assign(form, task)
  },
  { immediate: true },
)

const confirmUpdate = () => {
  console.log('form emit ', form)
  emit('confirmUpdate', { ...form })
}
</script>

<template>
  <v-dialog v-model="dialog" max-width="420">
    <v-card>
      <v-card-title primary-title> Modify Task </v-card-title>
      <v-card-text class="grid gap-3">
        <v-text-field v-model="form.title" label="Title" />
        <v-text-field v-model="form.description" label="Description" />
      </v-card-text>
      <v-card-actions class="px-6 pb-6">
        <v-btn :loading="loading" :disabled="loading" variant="text" @click="dialog = false"
          >Cancel</v-btn
        >
        <v-btn :loading="loading" :disabled="loading" color="primary" @click="confirmUpdate"
          >Save</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
