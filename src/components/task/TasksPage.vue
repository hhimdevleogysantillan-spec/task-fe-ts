<script lang="ts" setup>
import type { CreateTaskDto, Task } from '@/types/tasks'
import axios from 'axios'
import { onMounted, ref } from 'vue'
import TableTask from './table/TableTask.vue'
import CreateTask from './form/CreateTask.vue'
import { useSnackbarStore } from '@/stores/snackbar'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const tasks = ref<Task[]>([])
const loading = ref(false)

const nextCursor = ref<string | null>(null)
const prevCursor = ref<string | null>(null)

const itemsPerPage = ref(5)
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

const askId = ref<number | null>(null)

//snackbar
const snackbar = useSnackbarStore()

//confirm delete dialog
const deleteDialog = ref<boolean>(false)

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
    const response = await axios.post('/api/tasks', formData.value)

    //reset form
    formData.value = {
      title: '',
      description: '',
    }

    tasks.value.unshift(response.data)

    snackbar.notify('Task created successfully', 'success')
  } catch (error) {
    console.error('Unable to create tasks. ', error)
    snackbar.notify('Failed to create task', 'error')
  }
}

const deleteTask = async () => {
  if (!askId.value) return

  try {
    await axios.delete(`/api/tasks/${askId.value}`)

    tasks.value = tasks.value.filter((t) => t.id !== askId.value)
    snackbar.notify('Task has been deleted. ', 'info')

    //
  } catch (error) {
    console.error('Unable to delete task. ', error)
  } finally {
    //reset
    askId.value = null
  }
}

const confirmDelete = async (taskId: number) => {
  askId.value = taskId
  deleteDialog.value = true
}

onMounted(() => fetchTasks())
</script>

<template>
  <h2 class="text-xl font-bold mb-8">Task Manager</h2>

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
    :delete-task="confirmDelete"
  />

  <ConfirmDialog
    v-model="deleteDialog"
    title="Confirm delete task?"
    message="This action cannot be undone"
    confirm-text="Proceed"
    @confirm="deleteTask"
  />
</template>
