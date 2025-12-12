export interface Task {
    id: string;
    title: string;
    description?: string;
    deadline?: string; // ISO Date string
    isCompleted: boolean;
    notified?: boolean; // To track if alert has been shown
}
