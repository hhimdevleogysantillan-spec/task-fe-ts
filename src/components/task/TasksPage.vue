<script lang="ts" setup>
import type { CreateTaskDto, Task } from '@/types/tasks'
import axios from 'axios'
import { onMounted, ref } from 'vue'
import TableTask from './table/TableTask.vue'
import CreateTask from './form/CreateTask.vue'
import { useSnackbarStore } from '@/stores/snackbar'

const tasks = ref<Task[]>([])
const loading = ref(false)

const nextCursor = ref<string | null>(null)
const prevCursor = ref<string | null>(null)

const itemsPerPage = ref(3)
const search = ref('')
const sortBy = ref('id')
const sortDir = ref<'asc' | 'desc'>('desc')

//creat task
const formData = ref<CreateTaskDto>({
  title: '',
  description: '',
})
//form dialog
const dialog = ref(false)

//snackbar
const snackbar = useSnackbarStore()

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

const createTask = async () => {
  try {
    await axios.post('/api/tasks', formData.value)

    //reset form
    formData.value = {
      title: '',
      description: '',
    }

    snackbar.notify('Task created successfully', 'success')
  } catch (error) {
    console.error('Unable to create tasks. ', error)
    snackbar.notify('Failed to create task', 'error')
  }
}

onMounted(() => fetchTasks())
</script>

<template>
  <div class="flex justify-between gap-4">
    <v-text-field
      class="max-w-3/4"
      v-model="search"
      label="Search"
      clearable
      @update:model-value="fetchTasks()"
    />
    <CreateTask v-model:dialog="dialog" v-model:formData="formData" :create-task="createTask" />
  </div>

  <TableTask
    :tasks="tasks"
    :loading="loading"
    :fetch-tasks="fetchTasks"
    :prev-cursor="prevCursor"
    :next-cursor="nextCursor"
  />
</template>
