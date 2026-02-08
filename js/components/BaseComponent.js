export class BaseComponent extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }
    connectedCallback() {
        console.log(`BaseComponent: ${this.tagName} conectado`);
        this.render();
        this.setupIntersectionObserver();
        this.componentDidLoad();
    }
    componentDidLoad() { }

    setupIntersectionObserver() {
        // Animación automática de entrada para elementos con clase .reveal
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        setTimeout(() => {
            this.shadowRoot.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }, 100);
    }

    getStyles() {
        return `
            <style>
                :host { display: block; }
                * { box-sizing: border-box; }
                .glass-panel {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    transition: transform 0.3s ease, border-color 0.3s ease;
                }
                .glass-panel:hover {
                    border-color: rgba(255,255,255,0.15);
                    transform: translateY(-5px);
                }
                .gradient-text {
                    background: linear-gradient(135deg, var(--primary), var(--secondary));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                h1, h2, h3 { margin: 0; font-weight: 700; letter-spacing: -0.03em; }
                p { color: var(--text-dim); line-height: 1.7; font-size: 1.1rem; }
                
                /* Animaciones de Entrada - DEBUG: SIEMPRE VISIBLE */
                .reveal {
                    opacity: 1;
                    transform: translateY(0);
                    transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
                }
                .reveal.stagger-1 { transition-delay: 0.1s; }
                .reveal.stagger-2 { transition-delay: 0.2s; }
                .reveal.stagger-3 { transition-delay: 0.3s; }

                /* Utilidades Grid */
                .container { max-width: 1400px; margin: 0 auto; padding: 0 2rem; }
                .flex { display: flex; }
                .flex-col { flex-direction: column; }
                .items-center { align-items: center; }
                .justify-between { justify-content: space-between; }
                .grid { display: grid; }
                
                /* Listas con estilo */
                ul.feature-list { list-style: none; padding: 0; }
                ul.feature-list li { margin-bottom: 1rem; display: flex; align-items: center; color: var(--text-dim); }
                ul.feature-list li::before {
                    content: ''; width: 6px; height: 6px; background: var(--secondary);
                    border-radius: 50%; margin-right: 1rem; box-shadow: 0 0 10px var(--secondary);
                }
            </style>
        `;
    }

    render() { }
}
