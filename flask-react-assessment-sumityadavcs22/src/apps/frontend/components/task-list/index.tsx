import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import Button from 'frontend/components/button';
import { ButtonKind } from 'frontend/types/button';
import { Task } from 'frontend/types';
import { useAuthContext } from 'frontend/contexts';
import { TaskService } from 'frontend/services';

const TaskList: React.FC = () => {
  const { loginResult: accessToken } = useAuthContext();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });

  const taskService = new TaskService();

  const fetchTasks = async () => {
    if (!accessToken) {
      console.log('No access token available');
      return;
    }

    setLoading(true);
    try {
      console.log('Fetching tasks...');
      const response = await taskService.getTasks(accessToken);
      console.log('Tasks response:', response);

      if (response.data && response.data.items) {
        setTasks(response.data.items);
        console.log('Tasks loaded:', response.data.items);
      } else {
        console.log('No items in response');
        setTasks([]);
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [accessToken]);

  const handleCreate = async () => {
    if (!accessToken || !formData.title || !formData.description) return;

    try {
      const response = await taskService.createTask(accessToken, formData);
      if (response.data) {
        toast.success('Task created successfully');
        setFormData({ title: '', description: '' });
        setShowCreateForm(false);
        fetchTasks();
      }
    } catch (error) {
      console.error('Failed to create task:', error);
      toast.error('Failed to create task');
    }
  };

  const handleUpdate = async () => {
    if (!accessToken || !editingTask || !formData.title || !formData.description) return;

    try {
      const response = await taskService.updateTask(accessToken, editingTask.id, formData);
      if (response.data) {
        toast.success('Task updated successfully');
        setEditingTask(null);
        setFormData({ title: '', description: '' });
        fetchTasks();
      }
    } catch (error) {
      console.error('Failed to update task:', error);
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!accessToken) return;

    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(accessToken, taskId);
      toast.success('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error('Failed to delete task');
    }
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({ title: task.title, description: task.description });
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setFormData({ title: '', description: '' });
  };

  const cancelCreate = () => {
    setShowCreateForm(false);
    setFormData({ title: '', description: '' });
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Task Management</h1>
        <Button
          kind={ButtonKind.PRIMARY}
          onClick={() => setShowCreateForm(true)}
          disabled={showCreateForm || editingTask !== null}
        >
          Add Task
        </Button>
      </div>

      {(showCreateForm || editingTask) && (
        <div className="mb-6 rounded-lg border bg-white p-4 shadow">
          <h2 className="mb-4 text-lg font-semibold">
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                placeholder="Enter task title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                rows={3}
                placeholder="Enter task description"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                kind={ButtonKind.PRIMARY}
                onClick={editingTask ? handleUpdate : handleCreate}
                disabled={!formData.title || !formData.description}
              >
                {editingTask ? 'Update' : 'Create'}
              </Button>
              <Button
                kind={ButtonKind.SECONDARY}
                onClick={editingTask ? cancelEdit : cancelCreate}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center">Loading tasks...</div>
      ) : (
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center text-gray-500">No tasks found. Create your first task!</div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="rounded-lg border bg-white p-4 shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{task.title}</h3>
                    <p className="mt-1 text-gray-600">{task.description}</p>
                  </div>
                  <div className="ml-4 flex space-x-2">
                    <Button
                      kind={ButtonKind.SECONDARY}
                      onClick={() => startEdit(task)}
                      disabled={showCreateForm || editingTask !== null}
                    >
                      Edit
                    </Button>
                    <Button
                      kind={ButtonKind.SECONDARY}
                      onClick={() => handleDelete(task.id)}
                      disabled={showCreateForm || editingTask !== null}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default TaskList;