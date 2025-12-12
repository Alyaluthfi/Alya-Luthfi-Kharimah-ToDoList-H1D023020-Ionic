import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton,
    IonItem, IonLabel, IonInput, IonTextarea, IonDatetime, IonDatetimeButton, IonModal
} from '@ionic/angular/standalone';
import { ModalController } from '@ionic/angular';
import { Task } from '../../models/task.model';

@Component({
    selector: 'app-task-modal',
    templateUrl: './task-modal.component.html',
    styleUrls: ['./task-modal.component.scss'],
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton,
        IonItem, IonLabel, IonInput, IonTextarea, IonDatetime, IonDatetimeButton, IonModal
    ]
})
export class TaskModalComponent implements OnInit {
    @Input() task?: Task;

    title: string = '';
    description: string = '';
    deadline: string = '';

    constructor(private modalCtrl: ModalController) { }

    ngOnInit() {
        if (this.task) {
            this.title = this.task.title;
            this.description = this.task.description || '';
            this.deadline = this.task.deadline || new Date().toISOString();
        } else {
            // Default to now
            this.deadline = new Date().toISOString();
        }
    }

    cancel() {
        return this.modalCtrl.dismiss(null, 'cancel');
    }

    confirm() {
        if (!this.title.trim()) return;

        this.modalCtrl.dismiss({
            title: this.title,
            description: this.description,
            deadline: this.deadline
        }, 'confirm');
    }
}
