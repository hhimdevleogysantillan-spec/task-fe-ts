<script setup lang="ts">
import type { Task } from '@/types/tasks'
import { reactive, watch } from 'vue'

const dialog = defineModel<boolean>()

const props = defineProps<{
  task: Task | null
}>()

const emit = defineEmits<{
  (e: 'confirmUpdate', task: Task): void
}>()

const form = reactive<Task>({
  id: 0,
  title: '',
  description: '',
  created_at: '',
})

//watch open dialog or task change -> clone data
watch(
  () => props.task,
  (task) => {
    if (task) Object.assign(form, task)
  },
  { immediate: true },
)
const confirm = () => {
  emit('confirmUpdate', { ...form })
  dialog.value = false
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
      <v-card-actions>
        <v-btn variant="text" @click="dialog = false">Cancel</v-btn>
        <v-btn color="primary" @click="confirm">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
