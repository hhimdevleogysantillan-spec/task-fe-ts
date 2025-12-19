<script lang="ts" setup>
import type { CreateTaskDto, Task } from '@/types/tasks'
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
  deleteTask,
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

//creating task
const submitCreate = async () => {
  await createTask(formData.value)

  //reset
  formData.value = { title: '', description: '' }
  dialog.value = false
  snackbar.notify('New task has been created', 'success')
}

//deleting task
const handleDeleteTask = async () => {
  if (!askId.value) return
  await deleteTask(askId.value)

  //reset
  deleteDialog.value = false
  snackbar.notify('Task has been deleted successfully.', 'info')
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
    @confirm="handleDeleteTask"
  />
</template>
