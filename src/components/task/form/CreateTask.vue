<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import type { CreateTaskDto } from '@/types/tasks'
import { ref } from 'vue'

const loading = ref(false)
const formRef = ref()

const props = defineProps<{ createTask: () => void }>()

// ✅ defineModel
const formData = defineModel<CreateTaskDto>('formData', {
  required: true,
})

const dialog = defineModel<boolean>('dialog', {
  default: false,
})

const onSubmit = async () => {
  const { valid } = await formRef.value.validate()

  if (!valid) return
  props.createTask()
  dialog.value = false
}
</script>

<template>
  <BaseButton @click="dialog = true" :loading="loading">
    <v-icon>mdi-plus</v-icon>Create new Task
  </BaseButton>
  <v-dialog v-model="dialog">
    <v-form ref="formRef">
      <v-card>
        <v-card-title class="font-bold text-xl">Create Task</v-card-title>
        <v-card-text>
          <div class="grid gap-3">
            <!-- title -->
            <v-text-field
              label="Title"
              v-model="formData.title"
              :rules="[(v) => !!v || 'Title is required']"
            />
            <!-- description -->
            <v-text-field label="Description" v-model="formData.description" />
          </div>
          <v-card-actions>
            <BaseButton variant="tonal" @click="onSubmit" :loading="loading">Submit</BaseButton>
          </v-card-actions>
        </v-card-text>
      </v-card>
    </v-form>
  </v-dialog>
</template>
