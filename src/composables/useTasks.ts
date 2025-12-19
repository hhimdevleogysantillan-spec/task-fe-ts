import type { CreateTaskDto, ModifyTaskDto, Task } from '@/types/tasks'
import axios from 'axios'
import { ref } from 'vue'

interface FetchTaskResponse {
  tasks: Task[]
  next_cursor: string | null
  prev_cursor: string | null
}

export function useTasks() {
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  //fetch task params
  const prevCursor = ref<string | null>(null)
  const nextCursor = ref<string | null>(null)
  const itemsPerPage = ref(5)
  const search = ref<string | null>(null)
  const sortBy = ref('id')
  const sortDir = ref<'asc' | 'desc'>('desc')

  //fetch tasks
  const fetchTasks = async (cursor: string | null = null) => {
    try {
      loading.value = true
      const { data } = await axios.get<FetchTaskResponse>('/api/tasks', {
        params: {
          cursor,
          itemsPerPage: itemsPerPage.value,
          search: search.value,
          sortBy: sortBy.value,
          sortDir: sortDir.value,
        },
      })

      //assign values
      tasks.value = data.tasks
      nextCursor.value = data.next_cursor
      prevCursor.value = data.prev_cursor
    } catch {
      //state the error
      error.value = 'Failed to fetch tasks.'
      throw new Error()
    } finally {
      //stop loading
      loading.value = false
    }
  }

  const createTask = async (payload: CreateTaskDto) => {
    try {
      const { data } = await axios.post<Task>('/api/tasks', payload)

      tasks.value.unshift(data)
    } catch {
      error.value = 'Failed to create task.'
      throw new Error()
    }
  }

  //delete task
  const deleteTask = async (payload: Task['id']) => {
    if (!payload) throw new Error('Id is required.')
    try {
      await axios.delete(`/api/tasks/${payload}`)

      //remove in the table
      tasks.value = tasks.value.filter((t) => t.id !== payload)
    } catch {
      error.value = 'Failed to delete task.'
      throw new Error()
    }
  }

  //modify task
  const modifyTask = async (payload: ModifyTaskDto) => {
    loading.value = true
    if (!payload.id) throw new Error('ID is required.')
    try {
      const { data } = await axios.put<Task>(`/api/tasks/${payload.id}`, payload)

      console.log('data ', data)

      //dynamically change upon editing
      tasks.value = tasks.value.map((t) =>
        t.id === data.id ? { ...t, title: data.title, description: data.description } : t,
      )
    } catch {
      error.value = 'Unable to modify task.'
      throw new Error('Unable to modify task.')
    } finally {
      loading.value = false
    }
  }

  return {
    //states
    tasks,
    loading,
    error,
    search,
    prevCursor,
    nextCursor,

    // actions
    fetchTasks,
    createTask,
    deleteTask,
    modifyTask,
  }
}
