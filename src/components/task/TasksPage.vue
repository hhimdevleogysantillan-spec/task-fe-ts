<script lang="ts" setup>
import type { CreateTaskDto, Task } from '@/types/tasks'
import axios from 'axios'
import { onMounted, ref } from 'vue'
import TableTask from './table/TableTask.vue'
import CreateTask from './form/CreateTask.vue'
import { useSnackbarStore } from '@/stores/snackbar'
import ConfirmDialog from '../ui/ConfirmDialog.vue'
import { useTasks } from '@/composables/useTasks'

//fetch tasks
const {
  tasks,
  search,
  loading,
  prevCursor,
  nextCursor,

  //actions
  fetchTasks,
  createTask,
} = useTasks()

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

//modifying task
const modifyDialog = ref<boolean>(false)
const modifyId = ref<number | null>(null)
// const modifyForm = ref({
//   title: '',
//   description: '',
// })

//creating task
const submitCreate = async () => {
  await createTask(formData.value)

  //reset
  formData.value = { title: '', description: '' }
  dialog.value = false
  snackbar.notify('New task has been created', 'success')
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

const openModifyDialog = (task: Task) => {
  modifyDialog.value = true
  modifyId.value = task.id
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
    <CreateTask v-model:dialog="dialog" v-model:formData="formData" @submit="submitCreate" />
  </div>

  <TableTask
    :tasks="tasks"
    :loading="loading"
    :fetch-tasks="fetchTasks"
    :prev-cursor="prevCursor"
    :next-cursor="nextCursor"
    :delete-task="confirmDelete"
    :modify-task="openModifyDialog"
  />

  <ConfirmDialog
    v-model="deleteDialog"
    title="Confirm delete task?"
    message="This action cannot be undone"
    confirm-text="Proceed"
    @confirm="deleteTask"
  />

  <ModifyTask />
</template>
