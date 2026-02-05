import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClockComponent } from "./components/clock-component/clock-component";
import { TimeService } from './services/time-service/time-service';
import { TimerComponent } from "./components/timer-component/timer-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ClockComponent, TimerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  timeServ = inject(TimeService);     //*1
}
