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
