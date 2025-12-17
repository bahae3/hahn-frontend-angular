export interface Task {
    id?: number;
    title: string;
    description: string;
    dueDate: string; // Format: 'YYYY-MM-DD'
    isCompleted: boolean;
    projectId: number;
}
