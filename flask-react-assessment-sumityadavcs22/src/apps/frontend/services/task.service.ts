import APIService from 'frontend/services/api.service';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskListResponse, AccessToken, ApiResponse } from 'frontend/types';

export default class TaskService extends APIService {
  getTasks = async (
    userAccessToken: AccessToken,
    page: number = 1,
    size: number = 10,
  ): Promise<ApiResponse<TaskListResponse>> => {
    const response = await this.apiClient.get(`/accounts/${userAccessToken.accountId}/tasks?page=${page}&size=${size}`, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse(response.data);
  };

  getTask = async (
    userAccessToken: AccessToken,
    taskId: string,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.get(`/accounts/${userAccessToken.accountId}/tasks/${taskId}`, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse(response.data);
  };

  createTask = async (
    userAccessToken: AccessToken,
    taskData: CreateTaskRequest,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.post(`/accounts/${userAccessToken.accountId}/tasks`, taskData, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse(response.data);
  };

  updateTask = async (
    userAccessToken: AccessToken,
    taskId: string,
    taskData: UpdateTaskRequest,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.patch(`/accounts/${userAccessToken.accountId}/tasks/${taskId}`, taskData, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse(response.data);
  };

  deleteTask = async (
    userAccessToken: AccessToken,
    taskId: string,
  ): Promise<ApiResponse<void>> => {
    const response = await this.apiClient.delete(`/accounts/${userAccessToken.accountId}/tasks/${taskId}`, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse(response.data);
  };
}