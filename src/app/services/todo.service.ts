import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { AlertController } from '@ionic/angular';

@Injectable({
    providedIn: 'root'
})
export class TodoService {
    private tasks: Task[] = [];
    private tasksSubject: BehaviorSubject<Task[]> = new BehaviorSubject<Task[]>([]);
    private intervalId: any;

    constructor(private alertController: AlertController) {
        this.loadTasks();
        this.initDeadlineCheck();
    }

    getTasks(): Observable<Task[]> {
        return this.tasksSubject.asObservable();
    }

    getTasksSnapshot(): Task[] {
        return this.tasks;
    }

    addTask(title: string, description: string, deadline: string): void {
        const newTask: Task = {
            id: Date.now().toString(),
            title,
            description,
            deadline,
            isCompleted: false,
            notified: false
        };
        this.tasks.push(newTask);
        this.saveTasks();
        this.notify();
    }

    deleteTask(id: string): void {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.notify();
    }

    updateTask(task: Task): void {
        const index = this.tasks.findIndex(t => t.id === task.id);
        if (index !== -1) {
            this.tasks[index] = task;
            this.saveTasks();
            this.notify();
        }
    }

    toggleComplete(id: string): void {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.isCompleted = !task.isCompleted;
            this.saveTasks();
            this.notify();
        }
    }

    clearAllTasks(): void {
        this.tasks = [];
        this.saveTasks();
        this.notify();
    }

    private saveTasks(): void {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    private loadTasks(): void {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
            this.notify();
        }
    }

    private notify(): void {
        this.tasksSubject.next([...this.tasks]);
    }

    private initDeadlineCheck() {
        this.intervalId = setInterval(() => {
            this.checkDeadlines();
        }, 30000); // Check every 30 seconds
    }

    private checkDeadlines() {
        const now = new Date().getTime();
        let tasksChanged = false;

        this.tasks.forEach(async (task) => {
            if (task.deadline && !task.isCompleted) {
                const deadlineTime = new Date(task.deadline).getTime();
                const timeDiff = deadlineTime - now;

                // Auto-complete if deadline passed
                if (timeDiff < 0) {
                    task.isCompleted = true;
                    tasksChanged = true;
                    // Optional: Notify user that task was auto-completed? 
                    // User just said "pindah otomatis ke bagian completed", so silent move is fine.
                }
                // Alert if within 2 minutes and not passed yet (and not already alerted)
                else if (timeDiff <= 120000 && !task.notified) {
                    task.notified = true;
                    tasksChanged = true;

                    const timeString = new Date(task.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    const alert = await this.alertController.create({
                        header: 'Deadline Task!',
                        message: `Deadline dari Tugas '${task.title}' akan berakhir pada pukul '${timeString}'`,
                        buttons: ['OK'],
                        cssClass: 'custom-alert-pink'
                    });
                    await alert.present();
                }
            }
        });

        if (tasksChanged) {
            this.saveTasks();
            this.notify();
        }
    }
}
