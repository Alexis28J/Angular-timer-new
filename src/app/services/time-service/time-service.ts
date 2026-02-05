import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TimeService {

  time: WritableSignal<Date> = signal(new Date());      //*1

  constructor(){
     //voglio avere la data e ora attuale
      setInterval(() => {                          //*1
        this.time.set(new Date());
      }, 1000);
  }
}


//export class TimeService: Definisce un servizio Angular, cioè una classe pensata per contenere logica condivisa tra più componenti.