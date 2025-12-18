<script lang="ts" setup>
const model = defineModel<boolean>()

defineProps<{
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  loading?: boolean
}>()

const emitConfirm = defineEmits<{
  (e: 'confirm'): void
}>()

const onConfirm = () => {
  emitConfirm('confirm')
  model.value = false
}
</script>

<template>
  <v-dialog v-model="model" max-width="420">
    <v-card>
      <v-card-title class="text-lg font-semibold">
        {{ title ?? 'Confirm action' }}
      </v-card-title>

      <v-card-text>
        {{ message ?? 'Are you sure' }}
      </v-card-text>

      <v-card-actions class="justify-end gap-2">
        <v-btn @click="model = false">{{ cancelText ?? 'Cancel' }}</v-btn>

        <v-btn color="error" :loading="loading" @click="onConfirm">{{
          confirmText ?? 'Delete'
        }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
