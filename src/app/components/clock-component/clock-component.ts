import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-clock-component',
  imports: [],
  templateUrl: './clock-component.html',
  styleUrl: './clock-component.scss',
})
export class ClockComponent {
  //time = input<Date>();                //*1
  time = input<Date>(new Date());        //*2

    formattedTime = computed(() => {     //*2
    const clock = this.time();
    return clock.toLocaleDateString('it-IT', {
      // weekday: 'long',
      day: '2-digit',
      month: 'short',   //long = febbraio, short = feb
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(',', ' - ')
  });
}
