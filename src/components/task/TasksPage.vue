<script lang="ts" setup>
import type { Task } from '@/types/tasks'
import axios from 'axios'
import { onMounted, ref } from 'vue'
import TableTask from './table/TableTask.vue'

const tasks = ref<Task[]>([])
const loading = ref(false)

const nextCursor = ref<string | null>(null)
const prevCursor = ref<string | null>(null)

const itemsPerPage = ref(5)
const search = ref('')
const sortBy = ref('id')
const sortDir = ref<'asc' | 'desc'>('desc')

const fetchTasks = async (cursor: string | null = null) => {
  loading.value = true

  const { data } = await axios.get('/api/tasks', {
    params: {
      cursor,
      itemsPerPage: itemsPerPage.value,
      search: search.value,
      sortBy: sortBy.value,
      sortDir: sortDir.value,
    },
  })

  tasks.value = data.items
  nextCursor.value = data.next_cursor
  prevCursor.value = data.prev_cursor

  loading.value = false
}

// const createTask = async() => {
//   try {
//     const response =await axios.post('/api/tasks', {

//     })
//   } catch (error) {
//     console.error("Unable to create tasks. ", error);

//   }
// }

onMounted(() => fetchTasks())
</script>

<template>
  <v-text-field v-model="search" label="Search" clearable @update:model-value="fetchTasks()" />

  <TableTask
    :tasks="tasks"
    :loading="loading"
    :fetch-tasks="fetchTasks"
    :prev-cursor="prevCursor"
    :next-cursor="nextCursor"
  />
</template>
