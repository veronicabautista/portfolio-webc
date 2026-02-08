export class ProjectItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || '';
    const description = this.getAttribute('description') || '';
    const image = this.getAttribute('image') || '';
    const link = this.getAttribute('link') || '#';
    const category = this.getAttribute('category') || '';

    this.classList.add('reference-item');
    this.setAttribute('data-category', category);

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          padding: 10px;
          box-sizing: border-box;
        }

        .reference {
          position: relative;
          overflow: hidden;
          border-radius: 16px; /* Bordes más redondeados */
          background: #111;
          height: 100%;
          border: 1px solid #222;
          transition: border-color 0.3s ease;
        }

        .reference:hover {
          border-color: #8a2be2; /* Borde morado al hacer hover */
        }

        .reference a { text-decoration: none; display: block; }

        img {
          width: 100%;
          height: 280px; /* Altura ajustada a la imagen */
          object-fit: cover;
          display: block;
        }

        .overlay {
          position: absolute;
          bottom: 0; left: 0; width: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          color: white;
          padding: 20px;
          box-sizing: border-box;
        }

        h3 { margin: 0 0 5px 0; font-family: sans-serif; font-size: 1.1rem; }
        p { margin: 0; font-family: sans-serif; font-size: 0.85rem; color: #ccc; }
      </style>

      <div class="reference">
        <a href="${link}" target="_blank">
          <img src="${image}" alt="${title}">
          <div class="overlay">
            <h3>${title}</h3>
            <p>${description}</p>
          </div>
        </a>
      </div>
    `;
  }
}

customElements.define('project-item', ProjectItem);