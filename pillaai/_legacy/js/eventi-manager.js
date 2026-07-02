/**
 * PILLAAI Eventi Manager
 * Sistema per gestire dinamicamente gli eventi passati e futuri
 */

class EventiManager {
    constructor() {
        this.eventiPassati = [
            {
                id: 'tutta-altra-musica-2024',
                data: '2024-08-19',
                dataFormatted: '19 Agosto 2024',
                titolo: 'Tutta un\'Altra Musica',
                sottotitolo: 'Concerto itinerante nel centro storico',
                immagine: 'img/eventi/evento1.jpg',
                logo: 'img/logo2.png',
                logoAlt: 'Logo Tutta un\'Altra Musica',
                descrizione: [
                    'Un percorso emozionale tra le vie di Oria, guidato dalle note e dal silenzio. I musicisti, posizionati su balconi storici e scorci suggestivi, hanno trasformato la città in un palcoscenico a cielo aperto, spingendo i visitatori ad alzare lo sguardo, ascoltare e meravigliarsi.',
                    'Un\'esperienza intima per riscoprire il fascino nascosto dei vicoli, accompagnati solo dalla musica e dalla luce.'
                ],
                stato: 'completato'
            }
        ];

        this.eventiProssimi = [
            {
                id: 'botteghe-aperte-2025',
                data: '2025-06-01', // Data stimata
                dataFormatted: 'Giugno 2025',
                titolo: 'Botteghe Aperte – Oria Pop Up Shops',
                sottotitolo: 'Rigenerazione urbana e creatività diffusa',
                immagine: 'img/botteghe.jpeg?v=2',
                descrizione: [
                    'Artigiani e commercianti daranno nuova vita ai locali sfitti con temporary shops, installazioni, allestimenti e piccole magie quotidiane. Un progetto di rigenerazione urbana e sociale firmato PILLAAI.',
                    'Il progetto include la cura del verde, la valorizzazione di Via Roma e zone limitrofe, eventi musicali e degustazioni. Un\'azione corale per restituire bellezza a uno dei luoghi più amati e dimenticati di Oria.'
                ],
                stato: 'in_programma',
                callToAction: {
                    testo: 'Sei un artigiano o hai un locale sfitto? Partecipa al progetto!',
                    link: 'mailto:info@pillaai.it',
                    buttonText: 'Scrivici ora'
                }
            }
        ];
    }

    // Template per evento passato
    templateEventoPassato(evento) {
        const descrizioneHTML = evento.descrizione.map(p =>
            `<p class="text-justify lh-lg mb-0 mt-3" style="font-size: 1rem; color: #666;">${p}</p>`
        ).join('');

        const logoHTML = evento.logo ?
            `<div class="evento-logo text-center">
                <img src="${evento.logo}"
                     alt="${evento.logoAlt || evento.titolo}"
                     class="img-fluid"
                     style="max-width: 280px; max-height: 120px; object-fit: contain;"
                     loading="lazy">
            </div>` : '';

        return `
        <div class="item" data-cues="slideInUp" data-delay="300" data-evento-id="${evento.id}">
            <a data-fslightbox="gallery_eventi" data-type="image" href="${evento.immagine}"
                class="box_cat_rooms d-block mb-4">
                <figure class="mb-0">
                    <div class="background-image" data-background="url(${evento.immagine})"></div>
                    <div class="info">
                        <small>${evento.dataFormatted}</small>
                        <h3>${evento.titolo}</h3>
                        <span>${evento.sottotitolo}</span>
                    </div>
                </figure>
            </a>
            <div class="evento-content">
                <div class="evento-description mb-4">
                    ${descrizioneHTML}
                </div>
                ${logoHTML}
            </div>
        </div>`;
    }

    // Template per evento futuro
    templateEventoFuturo(evento) {
        const descrizioneHTML = evento.descrizione.map(p =>
            `<p style="text-align: justify;">${p}</p>`
        ).join('');

        const ctaHTML = evento.callToAction ?
            `<div class="call_to_action text-center mb-5">
                <h3>${evento.callToAction.testo}</h3>
                <a href="${evento.callToAction.link}" class="btn_1 mt-3">${evento.callToAction.buttonText}</a>
            </div>` : '';

        return `
        <div class="container margin_120_95" data-evento-id="${evento.id}">
            <div class="row justify-content-between d-flex align-items-center add_bottom_90">
                <div class="col-lg-6">
                    <div class="pinned-image rounded_container pinned-image--small mb-4">
                        <div class="pinned-image__container">
                            <img src="${evento.immagine}" alt="${evento.titolo}" loading="lazy">
                        </div>
                    </div>
                </div>
                <div class="col-lg-5">
                    <div class="title">
                        <small>Prossimo Evento</small>
                        <h3>${evento.titolo}</h3>
                        ${descrizioneHTML}
                    </div>
                </div>
            </div>
            ${ctaHTML}
        </div>`;
    }

    // Renderizza eventi passati
    renderEventiPassati() {
        const container = document.querySelector('#eventi-passati .owl-carousel');
        if (!container) return;

        const eventiHTML = this.eventiPassati
            .sort((a, b) => new Date(b.data) - new Date(a.data)) // Ordina per data decrescente
            .map(evento => this.templateEventoPassato(evento))
            .join('');

        container.innerHTML = eventiHTML;

        // Reinitializza il carousel se Owl Carousel è disponibile
        if (typeof $.fn.owlCarousel !== 'undefined') {
            $(container).owlCarousel('destroy').owlCarousel({
                items: 1,
                margin: 30,
                nav: true,
                dots: false,
                loop: true,
                autoplay: false,
                responsive: {
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }
    }

    // Renderizza eventi futuri
    renderEventiFuturi() {
        const container = document.querySelector('#prossimo-evento');
        if (!container || this.eventiProssimi.length === 0) return;

        const prossimoEvento = this.eventiProssimi
            .sort((a, b) => new Date(a.data) - new Date(b.data))[0]; // Prende il prossimo evento

        container.innerHTML = this.templateEventoFuturo(prossimoEvento);
    }

    // Aggiungi evento
    aggiungiEvento(evento, tipo = 'passato') {
        if (tipo === 'passato') {
            this.eventiPassati.push(evento);
            this.renderEventiPassati();
        } else {
            this.eventiProssimi.push(evento);
            this.renderEventiFuturi();
        }
    }

    // Rimuovi evento
    rimuoviEvento(eventoId) {
        this.eventiPassati = this.eventiPassati.filter(e => e.id !== eventoId);
        this.eventiProssimi = this.eventiProssimi.filter(e => e.id !== eventoId);
        this.renderEventiPassati();
        this.renderEventiFuturi();
    }

    // Inizializza il manager
    init() {
        // Aspetta che il DOM sia pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.renderEventiPassati();
                this.renderEventiFuturi();
            });
        } else {
            this.renderEventiPassati();
            this.renderEventiFuturi();
        }
    }
}

// Crea istanza globale
window.eventiManager = new EventiManager();

// Auto-inizializzazione
window.eventiManager.init();

// Esporta per uso come modulo se necessario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EventiManager;
}