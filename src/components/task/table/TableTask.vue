<template>
  <v-data-table
    :headers="[
      { title: 'ID', key: 'id', sortable: true },
      { title: 'Title', key: 'title', sortable: true },
      { title: 'Description', key: 'description', sortable: true },
    ]"
    :items="tasks"
    :loading="loading"
    hide-default-footer
  />

  <!-- paginate -->
  <div class="flex gap-2 mt-4">
    <BaseButton
      :disabled="loading || !prevCursor"
      @click="fetchTasks(prevCursor)"
      :loading="loading"
    >
      <template #prepend>mdi-arrow-left-thin</template>
    </BaseButton>

    <BaseButton
      :loading="loading"
      :disabled="!nextCursor || loading"
      @click="fetchTasks(nextCursor)"
    >
      <template #append> mdi-arrow-right-thin</template>
    </BaseButton>
  </div>
</template>
<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps({
  fetchTasks: {
    type: Function,
    required: true,
  },
  tasks: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    required: true,
  },
  prevCursor: {
    type: [String, null],
    required: true,
  },
  nextCursor: {
    type: [String, null],
    required: true,
  },
})
</script>
