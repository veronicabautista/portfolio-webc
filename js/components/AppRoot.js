import { BaseComponent } from './BaseComponent.js';

export class AppRoot extends BaseComponent {
    constructor() {
        super();
        console.log('AppRoot: Constructor ejecutado');
        if (document.getElementById('debug-status')) {
            document.getElementById('debug-status').innerText += '\nAppRoot: Instanciado';
        }
    }
    render() {
        this.shadowRoot.innerHTML = `
            ${this.getStyles()}
            <style>
                section { padding: 8rem 0; position: relative; }
                .section-header { margin-bottom: 4rem; text-align: left; }
                .section-header h2 { font-size: 3rem; margin-bottom: 1rem; }
                .big-number {
                    font-size: 10rem;
                    font-weight: 900;
                    color: rgba(255,255,255,0.03);
                    position: absolute;
                    top: 0;
                    left: -2rem;
                    line-height: 1;
                    z-index: -1;
                }

                /* Grid para galería */
                .gallery-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 2.5rem;
                }
                
                /* Design Section */
                .design-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 4rem;
                    align-items: center;
                }
                @media(max-width: 768px) { .design-grid { grid-template-columns: 1fr; } }

                /* Marquee infinito para stack */
                .tech-marquee {
                    display: flex;
                    overflow: hidden;
                    gap: 4rem;
                    padding: 2rem 0;
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
                .tech-track {
                    display: flex;
                    gap: 4rem;
                    animation: scroll 20s linear infinite;
                    white-space: nowrap;
                }
                .tech-icon { font-size: 3rem; color: #444; transition: 0.3s; }
                .tech-icon:hover { color: var(--primary); transform: scale(1.2); }
                @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                
                /* Interactivo React */
                .lab-panel {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 4rem;
                    align-items: center;
                }
                @media(max-width: 768px) { .lab-panel { grid-template-columns: 1fr; } }
            </style>

            <app-nav></app-nav>
            <app-hero></app-hero>

            <main class="container">
                
                <!-- MARQUEE TECH (Updated with Figma) -->
                <div class="tech-marquee reveal">
                    <div class="tech-track">
                        <i class="fab fa-react tech-icon"></i>
                        <i class="fab fa-js tech-icon"></i>
                        <i class="fab fa-figma tech-icon" style="color: #444;"></i>
                        <i class="fab fa-html5 tech-icon"></i>
                        <i class="fab fa-css3-alt tech-icon"></i>
                        <i class="fab fa-git-alt tech-icon"></i>
                        <i class="fab fa-node tech-icon"></i>
                        <i class="fab fa-sass tech-icon"></i>
                        <i class="fas fa-cube tech-icon"></i>
                        <!-- Duplicados para loop -->
                        <i class="fab fa-react tech-icon"></i>
                        <i class="fab fa-js tech-icon"></i>
                        <i class="fab fa-figma tech-icon" style="color: #444;"></i>
                        <i class="fab fa-html5 tech-icon"></i>
                    </div>
                </div>

                <!-- SECCIÓN 01: TRABAJOS -->
                <section id="work">
                    <span class="big-number">01</span>
                    <div class="section-header reveal">
                        <span style="color:var(--secondary); font-family:var(--font-code);">// SELECTED WORKS</span>
                        <h2>Proyectos <span class="gradient-text">Destacados</span></h2>
                    </div>

                    <projects-section>
            
                        <project-item 
                            category="wordpress" 
                            title="Wordpress template" 
                            description="Desarollo de template dinámico con JS para Wordpress" 
                            image="img/project17.jpg" 
                            link="https://illumibook.com/">
                        </project-item>

                        <project-item 
                            category="javascript" 
                            title="Consultar Clima" 
                            description="Buscador del clima actual a través de API" 
                            image="img/project14.jpg" 
                            link="https://veronicabautista.github.io/clima/">
                        </project-item>

                        <project-item 
                            category="react" 
                            title="Pokédex" 
                            description="Buscador de Pokémon con API" 
                            image="img/project05.jpg" 
                            link="https://veronicabautista.github.io/pokemon/">
                        </project-item>
                        
                    </projects-section>
                </section>

                <!-- FOOTER -->
                <section id="contact" style="text-align:center; padding-top:4rem;">
                    <h2 class="reveal" style="font-size:3.5rem; margin-bottom:2rem;">¿Interesado?  <span class="gradient-text">Trabajemos</span>.</h2>
                    <a href="mailto:veronicabautista87@gmail.com" class="reveal stagger-1" style="font-size:1.5rem; color:white; text-decoration:none; border-bot tom:1px solid var(--accent); padding-bottom:5px;">veronicabautista87@gmail.com</a>
                    <div style="margin-top:4rem; color:#444; font-size:0.8rem;" class="reveal stagger-2">
                        Copyright © 2026 Verónica Bautista
                    </div>
                </section>

            </main>
        `;
    }

    componentDidLoad() {
        // Lógica simple para la demo del Lab
        let energy = 0;
        const btn = this.shadowRoot.getElementById('charge-btn');
        const bar = this.shadowRoot.getElementById('energy-bar');

        if (btn && bar) {
            btn.addEventListener('click', () => {
                energy += 20;
                if (energy > 100) energy = 0;
                bar.style.width = `${energy}%`;
                btn.innerText = energy === 0 ? "Reiniciado - Cargar de nuevo" : `Cargando... ${energy}%`;
            });
        }
    }
}
customElements.define('veronica-portfolio', AppRoot);
