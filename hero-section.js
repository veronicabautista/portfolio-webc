class HeroSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #050505;
          color: white;
          padding: 100px 20px;
          text-align: center;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .container {
          max-width: 900px;
          margin: 0 auto;
        }

        .tag {
          border: 1px solid #00f2fe;
          color: #00f2fe;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          display: inline-block;
          margin-bottom: 20px;
        }

        h1 {
          font-size: 4rem;
          line-height: 1.1;
          margin: 0 0 20px 0;
          font-weight: 800;
        }

        .highlight-purple { color: #8a2be2; }
        .highlight-blue { color: #00f2fe; }

        p {
          font-size: 1.2rem;
          color: #ccc;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .btn-group {
          display: flex;
          gap: 15px;
          justify-content: center;
        }

        button {
          padding: 12px 24px;
          border-radius: 30px;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: #8a2be2;
          color: white;
          border: none;
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border: 1px solid white;
        }
      </style>

      <div class="container">
        <div class="tag">&lt; Frontend_Architect /&gt;</div>
        <h1>Creando el futuro de la <span class="highlight-purple">Web</span> <span class="highlight-blue">Inmersiva</span></h1>
        <p>Soy Veronica Bautista. Especialista en arquitecturas escalables, Design Systems y experiencias de usuario de alto impacto.</p>
        
        <div class="btn-group">
          <button class="btn-primary">Ver Portfolio</button>
          <button class="btn-secondary">Descargar CV</button>
        </div>
      </div>
    `;
  }
}

customElements.define('hero-section', HeroSection);