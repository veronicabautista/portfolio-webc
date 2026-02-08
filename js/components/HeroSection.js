export class HeroSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
                :host {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    overflow: hidden;
                }
                .content {
                    position: relative;
                    z-index: 10;
                    text-align: center;
                    max-width: 900px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                h1 {
                    font-size: 4.5rem;
                    line-height: 1;
                    margin-bottom: 1.5rem;
                    font-weight: 900;
                }
                .role-tag {
                    display: inline-block;
                    padding: 0.5rem 1.5rem;
                    border: 1px solid var(--secondary);
                    color: var(--secondary);
                    border-radius: 50px;
                    font-family: var(--font-code);
                    font-size: 0.9rem;
                    margin-bottom: 2rem;
                    background: rgba(6, 182, 212, 0.1);
                }
                .cta-group {
                    margin-top: 3rem;
                    display: flex;
                    gap: 1.5rem;
                    justify-content: center;
                }
                button {
                    padding: 1rem 2.5rem;
                    border-radius: 8px;
                    font-weight: 700;
                    cursor: pointer;
                    font-family: var(--font-display);
                    transition: 0.3s;
                    font-size: 1rem;
                }
                .btn-primary {
                    background: var(--primary);
                    color: white;
                    border: none;
                    box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
                }
                .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 0 40px rgba(139, 92, 246, 0.6); }
                .btn-outline {
                    background: transparent;
                    border: 1px solid rgba(255,255,255,0.3);
                    color: white;
                }
                .btn-outline:hover { border-color: white; background: rgba(255,255,255,0.05); }

                @media(max-width: 768px) {
                    h1 { font-size: 3rem; }
                }
            </style>

      <div class="content">
                <div class="reveal stagger-1">
                    <span class="role-tag">&lt; Frontend_Architect /&gt;</span>
                </div>
                <h1 class="reveal stagger-2">
                    Creando el futuro de la<br>
                    <span class="gradient-text">Web Inmersiva</span>
                </h1>
                <p class="reveal stagger-3" style="font-size: 1.25rem; max-width: 600px; margin: 0 auto;">
                    Soy Veronica Bautista. Especialista en arquitecturas escalables, 
                    Design Systems y experiencias de usuario de alto impacto.
                </p>
                
                <div class="cta-group reveal stagger-3">
                    <button class="btn-primary">Ver Portfolio</button>
                    <button class="btn-outline">Descargar CV</button>
                </div>
            </div>
    `;
  }
}

customElements.define('hero-section', HeroSection);