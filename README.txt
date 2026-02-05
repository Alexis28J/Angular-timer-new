Spiegazione codice https://copilot.microsoft.com/chats/7woasyudBWwYCzNPCTsCt

Pipes https://angular.dev/guide/templates/pipes  (vedi Built-in Pipes)

I pipes sono un modo semplice per trasformare i valori nei template di Angular. Un pipe prende in input un valore, lo elabora e restituisce un valore trasformato.
Ad esempio, il pipe "date" può essere utilizzato per formattare una data in un formato leggibile:

{{ today | date:'fullDate' }}

ng g p /pipes/badWordPipe  -  crea un pipe personalizzato di nome badWordPipe nella cartella pipes
