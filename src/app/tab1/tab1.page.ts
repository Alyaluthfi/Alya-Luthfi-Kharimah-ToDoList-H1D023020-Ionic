import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonBadge, IonIcon
} from '@ionic/angular/standalone';
import { TodoService } from '../services/todo.service';
import { Task } from '../models/task.model';
import { Observable, map } from 'rxjs';
import { addIcons } from 'ionicons';
import { timeOutline, checkmarkCircleOutline, alertCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonGrid, IonRow, IonCol, IonList, IonItem, IonLabel, IonBadge, IonIcon
  ],
  providers: [DatePipe]
})
export class Tab1Page implements OnInit {
  stats$: Observable<any>;
  upcomingTasks$: Observable<Task[]>;

  constructor(private todoService: TodoService) {
    addIcons({ timeOutline, checkmarkCircleOutline, alertCircleOutline });

    this.stats$ = this.todoService.getTasks().pipe(
      map(tasks => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.isCompleted).length;
        const pending = total - completed;
        return { total, completed, pending };
      })
    );

    this.upcomingTasks$ = this.todoService.getTasks().pipe(
      map(tasks => {
        return tasks
          .filter(t => !t.isCompleted && t.deadline)
          .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
          .slice(0, 3);
      })
    );
  }

  ngOnInit() { }
}
