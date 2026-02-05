import { computed, Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TimeService {

  time: WritableSignal<Date> = signal(new Date());      //*1
  secondsToMidnight = computed(() => {

    const todayAtMidnight = new Date();
    todayAtMidnight.setHours(24,0,0,0);

    const todayAtMidnightInSeconds = Math.round( todayAtMidnight.getTime() / 1000 ) ;

    const timeInSeconds = Math.round(this.time().getTime() / 1000);

    const secondsleft = todayAtMidnightInSeconds - timeInSeconds;

    return secondsleft;
  });
  
  constructor(){
     //voglio avere la data e ora attuale
      setInterval(() => {                          //*1
        this.time.set(new Date());
      }, 1000);
  }
}


//export class TimeService: Definisce un servizio Angular, cioè una classe pensata per contenere logica condivisa tra più componenti.

//I service si occupano di tutta la logica