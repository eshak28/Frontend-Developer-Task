import { supabase, Task } from '../lib/supabase';

export type CreateTaskData = {
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
};

export type UpdateTaskData = Partial<CreateTaskData>;

export const taskService = {
  async getTasks(userId: string): Promise<{ data: Task[] | null; error: Error | null }> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  },

  async createTask(
    userId: string,
    taskData: CreateTaskData
  ): Promise<{ data: Task | null; error: Error | null }> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert({
          user_id: userId,
          ...taskData,
        })
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  },

  async updateTask(
    taskId: string,
    updates: UpdateTaskData
  ): Promise<{ data: Task | null; error: Error | null }> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId)
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  },

  async deleteTask(taskId: string): Promise<{ error: Error | null }> {
    try {
      const { error } = await supabase.from('tasks').delete().eq('id', taskId);

      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  },

  async searchTasks(
    userId: string,
    searchTerm: string
  ): Promise<{ data: Task[] | null; error: Error | null }> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  },

  async filterTasks(
    userId: string,
    filters: { status?: string; priority?: string }
  ): Promise<{ data: Task[] | null; error: Error | null }> {
    try {
      let query = supabase.from('tasks').select('*').eq('user_id', userId);

      if (filters.status) {
        query = query.eq('status', filters.status);
      }
      if (filters.priority) {
        query = query.eq('priority', filters.priority);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  },
};
