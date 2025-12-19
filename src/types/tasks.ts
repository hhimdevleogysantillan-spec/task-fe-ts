export interface Task {
  id: number
  title: string
  description: string
  created_at: string
}

export interface CreateTaskDto {
  title: string
  description: string
}

export interface ModifyTaskDto {
  id: number | null
  title: string
  description: string
  created_at: string
}
