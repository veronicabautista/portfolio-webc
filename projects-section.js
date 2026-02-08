class ProjectsSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; background-color: #050505; color: white; padding: 60px 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        
        .title { 
          text-align: center; 
          font-family: sans-serif; 
          font-size: 2.5rem; 
          margin-bottom: 10px;
          font-weight: 700;
        }

        .subtitle {
          text-align: center;
          color: #8a2be2;
          font-family: sans-serif;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 40px;
        }

        #filter {
          display: flex;
          justify-content: center;
          gap: 10px;
          list-style: none;
          padding: 0;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        #filter button {
          background: #111;
          border: 1px solid #222;
          color: #aaa;
          padding: 8px 18px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: sans-serif;
          font-size: 0.9rem;
        }

        #filter button:hover, #filter button.active {
          background-color: #8a2be2;
          border-color: #8a2be2;
          color: white;
        }

        #references-masonry {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); /* Tarjetas más grandes */
          gap: 10px;
        }
      </style>

      <section id="projects">
        <div class="container">
            <span class="big-number">01</span>
            <div class="section-header reveal">
                <span style="color:var(--accent); font-family:var(--font-code);">// SELECTED WORKS</span>
                <h2>Proyectos <span class="gradient-text">Destacados</span></h2>
            </div>

          <div class="subtitle">// Selected Works</div>
          <h2 class="title">Proyectos Destacados</h2>
          
          <ul id="filter">
            <li><button data-filter="all" class="active">All</button></li>
            <li><button data-filter="layout">Layout</button></li>
            <li><button data-filter="javascript">JavaScript</button></li>
            <li><button data-filter="react">React</button></li>
            <li><button data-filter="wordpress">Wordpress</button></li>
          </ul>

          <div id="references-masonry">
            <slot></slot>
          </div>
        </div>
      </section>
    `;

    this.initFilters();
  }

  initFilters() {
    const buttons = this.shadowRoot.querySelectorAll('#filter button');
    const items = this.querySelectorAll('project-item');

    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        this.shadowRoot.querySelector('#filter button.active').classList.remove('active');
        e.target.classList.add('active');

        const filter = e.target.getAttribute('data-filter');

        items.forEach(item => {
          if (filter === 'all' || item.getAttribute('category') === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
}

customElements.define('projects-section', ProjectsSection);