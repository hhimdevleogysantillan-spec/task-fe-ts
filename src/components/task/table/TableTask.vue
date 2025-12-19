<template>
  <v-data-table
    class="whitespace-nowrap max-h-8/12"
    :headers="headers"
    :items="tasks"
    :loading="loading"
    hide-default-footer
  >
    <!-- actions -->
    <template #[`item.actions`]="{ item }">
      <!-- edit action -->
      <v-tooltip :text="`Modify ${(item as Task).title} `">
        <template #activator="{ props }">
          <v-btn color="info" v-bind="props" icon variant="text" @click="modifyTask(item)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
        </template>
      </v-tooltip>

      <!-- delete  -->
      <v-tooltip text="Delete task">
        <template #activator="{ props }">
          <v-btn
            color="error"
            v-bind="props"
            icon
            variant="text"
            @click="deleteTask((item as Task).id)"
          >
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-tooltip>
    </template>

    <!-- created at adate formmatter -->
    <template #[`item.created_at`]="{ item }">
      {{ dateFormatter((item as Task).created_at) }}
    </template>
  </v-data-table>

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
import type { Task } from '@/types/tasks'
import { dateFormatter } from '@/utils/dateFormatter'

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
  deleteTask: {
    type: Function,
    required: true,
  },
  modifyTask: {
    type: Function,
    required: true,
  },
})

const headers = [
  { title: 'ID', key: 'id', sortable: true },
  { title: 'Title', key: 'title', sortable: true },
  { title: 'Description', key: 'description', sortable: true },
  { title: 'Created at', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false },
]
</script>
