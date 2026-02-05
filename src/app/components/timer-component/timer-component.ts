import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-timer-component',
  imports: [],
  templateUrl: './timer-component.html',
  styleUrl: './timer-component.scss',
})
export class TimerComponent {

  title = input<string>();

  seconds = input.required<number>();

  timestep = 1;   //timestep è una variabile che indica di quanti secondi aumentare il timer ad ogni intervallo
  //in questo caso, il timer aumenterà di 1 secondo ad ogni intervallo

  timeToDisplay = computed(() => {
    const newTime = this.seconds() / this.timestep;   //newTime calcola il tempo in secondi dividendo i secondi totali per il timestep
    //in altre parole, se timestep è 1, newTime sarà uguale a seconds; se timestep è 2, newTime sarà la metà di seconds, e così via
    const to1Decimal = Math.round(newTime * 10) / 10;  //to1Decimal arrotonda newTime a una cifra decimale
    return to1Decimal;
  })

  changeTimeStep(step: number){    //cambia il valore di timestep in base al parametro step passato alla funzione
    this.timestep = step;    //ad esempio, se viene chiamata changeTimeStep(2), timestep diventerà 2
  } //graz 
}
