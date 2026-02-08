export class ProjectCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    // Obtenemos atributos para imágenes y títulos
    const title = this.getAttribute('title') || 'Proyecto';
    const image = this.getAttribute('image') || 'https://via.placeholder.com/400x250';
    const tags = this.getAttribute('tags') || '';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin: 20px;
          flex: 1 1 300px; /* Flexibilidad para Grid */
        }
        .card {
          background-color: #111;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #222;
          transition: transform 0.3s ease, border-color 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .card:hover {
          transform: translateY(-5px);
          border-color: #8a2be2;
        }
        .card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .card-content {
          padding: 20px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        h3 {
          color: white;
          margin: 0 0 10px 0;
          font-family: sans-serif;
        }
        p {
          color: #aaa;
          font-size: 0.9rem;
          line-height: 1.5;
          margin: 0 0 15px 0;
        }
        .tags {
          margin-top: auto;
          color: #00f2fe;
          font-size: 0.8rem;
          font-weight: bold;
        }
      </style>

      <div class="card">
        <img src="${image}" alt="${title}" class="card-image">
        <div class="card-content">
          <h3>${title}</h3>
          <p>
            <slot></slot>
          </p>
          <div class="tags">${tags}</div>
        </div>
      </div>
    `;
  }
}

customElements.define('project-card', ProjectCard);