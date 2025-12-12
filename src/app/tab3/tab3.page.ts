import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonIcon, IonFabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { play, pause, refresh } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonIcon, IonFabButton
  ]
})
export class Tab3Page implements OnDestroy {
  timeLeft: number = 25 * 60; // 25 minutes in seconds
  isRunning: boolean = false;
  interval: any;
  initialTime: number = 25 * 60;

  // Real-time clock properties
  currentDate: Date = new Date();
  clockInterval: any;

  constructor() {
    addIcons({ play, pause, refresh });
    this.startClock();
  }

  ngOnDestroy() {
    this.pauseTimer();
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  startClock() {
    this.clockInterval = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  get formattedTime(): string {
    const minutes: number = Math.floor(this.timeLeft / 60);
    const seconds: number = this.timeLeft % 60;
    return `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  pad(val: number): string {
    return val < 10 ? `0${val}` : val.toString();
  }

  toggleTimer() {
    if (this.isRunning) {
      this.pauseTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.interval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
      } else {
        this.pauseTimer();
        // Play sound or alert?
      }
    }, 1000);
  }

  pauseTimer() {
    this.isRunning = false;
    clearInterval(this.interval);
  }

  resetTimer() {
    this.pauseTimer();
    this.timeLeft = this.initialTime;
  }
}
