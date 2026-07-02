# Sistema di Gestione Eventi PILLAAI

Questo sistema permette di gestire dinamicamente gli eventi passati e futuri del sito PILLAAI senza modificare il codice HTML.

## File Coinvolti

- `js/eventi-manager.js` - Logica JavaScript per renderizzare eventi
- `eventi-config.json` - Configurazione eventi in formato JSON
- `EVENTI-README.md` - Questa documentazione

## Come Aggiungere un Nuovo Evento

### 1. Evento Passato

Modifica `eventi-config.json` e aggiungi un nuovo oggetto alla sezione `eventiPassati`:

```json
{
  "id": "nome-evento-unico",
  "data": "2024-12-15",
  "dataFormatted": "15 Dicembre 2024",
  "titolo": "Nome dell'Evento",
  "sottotitolo": "Breve descrizione",
  "immagine": "img/eventi/evento2.jpg",
  "logo": "img/logo-evento.png",
  "logoAlt": "Alt text per il logo",
  "descrizione": [
    "Primo paragrafo della descrizione dell'evento.",
    "Secondo paragrafo se necessario."
  ],
  "stato": "completato"
}
```

### 2. Evento Futuro

Aggiungi alla sezione `eventiProssimi`:

```json
{
  "id": "evento-futuro-2025",
  "data": "2025-03-20",
  "dataFormatted": "Marzo 2025",
  "titolo": "Nuovo Evento 2025",
  "sottotitolo": "Descrizione breve",
  "immagine": "img/eventi/futuro1.jpg",
  "descrizione": [
    "Descrizione dell'evento futuro.",
    "Dettagli aggiuntivi."
  ],
  "stato": "in_programma",
  "callToAction": {
    "testo": "Vuoi partecipare?",
    "sottotesto": "Informazioni su come partecipare all'evento.",
    "link": "mailto:info@pillaai.it",
    "buttonText": "Contattaci"
  }
}
```

## Struttura Dati Evento

### Campi Obbligatori
- `id`: Identificatore univoco (stringa)
- `data`: Data in formato YYYY-MM-DD
- `dataFormatted`: Data formattata per visualizzazione
- `titolo`: Titolo dell'evento
- `immagine`: Path dell'immagine principale
- `descrizione`: Array di paragrafi descrittivi

### Campi Opzionali
- `sottotitolo`: Sottotitolo dell'evento
- `logo`: Path del logo specifico dell'evento
- `logoAlt`: Alt text per il logo
- `stato`: Stato dell'evento (completato, in_programma, annullato)
- `callToAction`: Oggetto con call-to-action per eventi futuri

## Gestione Immagini

1. Carica le immagini nella cartella `img/eventi/`
2. Usa formati ottimizzati (WebP quando possibile)
3. Dimensioni consigliate:
   - Immagine principale: 800x600px
   - Logo evento: 280x120px (max)

## API JavaScript

Il sistema espone un oggetto globale `eventiManager` con i seguenti metodi:

```javascript
// Aggiungere evento dinamicamente
eventiManager.aggiungiEvento(oggettoEvento, 'passato');

// Rimuovere evento
eventiManager.rimuoviEvento('id-evento');

// Re-renderizzare eventi
eventiManager.renderEventiPassati();
eventiManager.renderEventiFuturi();
```

## Configurazioni Avanzate

Nel file `eventi-config.json`, sezione `impostazioni`:

```json
{
  "maxEventiPassatiVisualizzati": 10,
  "autoplayCarousel": false,
  "intervalloCarousel": 5000,
  "animazioniAbilitate": true
}
```

## Note per lo Sviluppo

1. **Fallback HTML**: Il contenuto HTML statico rimane come fallback se JavaScript è disabilitato
2. **Performance**: Gli eventi sono ordinati automaticamente per data
3. **Accessibilità**: Tutti i template generati includono attributi ARIA appropriati
4. **Mobile**: I template sono completamente responsive

## Risoluzione Problemi

### Evento Non Visualizzato
1. Verifica che il JSON sia valido
2. Controlla che l'ID evento sia univoco
3. Verifica che i path delle immagini siano corretti

### Carousel Non Funziona
1. Assicurati che Owl Carousel sia caricato
2. Verifica che ci siano almeno 2 eventi per attivare il carousel

### Immagini Mancanti
1. Controlla i path relativi delle immagini
2. Verifica che i file esistano nella cartella corretta