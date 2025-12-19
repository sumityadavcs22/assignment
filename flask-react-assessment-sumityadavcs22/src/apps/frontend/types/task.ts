export type Task = {
  id: string;
  account_id: string;
  description: string;
  title: string;
};

export type CreateTaskRequest = {
  title: string;
  description: string;
};

export type UpdateTaskRequest = {
  title: string;
  description: string;
};

export type TaskListResponse = {
  items: Task[];
  pagination_params: {
    page: number;
    size: number;
    offset: number;
  };
  total_count: number;
  total_pages: number;
};