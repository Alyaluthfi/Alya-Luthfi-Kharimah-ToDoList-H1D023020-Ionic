import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonCheckbox,
  IonIcon, IonBadge, IonButton, IonButtons,
  IonFab, IonFabButton, IonModal, IonDatetime,
  IonInput, IonTextarea, IonPopover, IonNote
} from '@ionic/angular/standalone';
import { TodoService } from '../services/todo.service';
import { Task } from '../models/task.model';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { add, trash, timeOutline, createOutline, close, calendarOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonCheckbox,
    IonIcon, IonBadge, IonButton, IonButtons,
    IonFab, IonFabButton, IonModal, IonDatetime,
    IonInput, IonTextarea, IonPopover, IonNote
  ]
})
export class Tab2Page implements OnInit {
  tasks$: Observable<Task[]>;

  // Modal state
  isModalOpen = false;
  isEditing = false;
  editingTask: Task | null = null;

  // Form fields
  taskTitle = '';
  taskDescription = '';
  taskDeadline = new Date().toISOString();

  constructor(private todoService: TodoService) {
    addIcons({ add, trash, timeOutline, createOutline, close, calendarOutline });
    this.tasks$ = this.todoService.getTasks();
  }

  ngOnInit() { }

  openAddModal() {
    this.isEditing = false;
    this.editingTask = null;
    this.taskTitle = '';
    this.taskDescription = '';
    this.taskDeadline = new Date().toISOString();
    this.isModalOpen = true;
  }

  openEditModal(task: Task) {
    this.isEditing = true;
    this.editingTask = task;
    this.taskTitle = task.title;
    this.taskDescription = task.description || '';
    this.taskDeadline = task.deadline || new Date().toISOString();
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  saveTask() {
    if (!this.taskTitle.trim()) return;

    if (this.isEditing && this.editingTask) {
      const updatedTask: Task = {
        ...this.editingTask,
        title: this.taskTitle,
        description: this.taskDescription,
        deadline: this.taskDeadline,
        notified: false
      };
      this.todoService.updateTask(updatedTask);
    } else {
      this.todoService.addTask(this.taskTitle, this.taskDescription, this.taskDeadline);
    }

    this.closeModal();
  }

  toggleComplete(task: Task) {
    this.todoService.toggleComplete(task.id);
  }

  deleteTask(task: Task) {
    this.todoService.deleteTask(task.id);
  }
}
