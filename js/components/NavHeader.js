export class NavHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 20px; /* Separación superior */
          left: 0;
          width: 100%;
          z-index: 1000;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 20px;
          max-width: 600px; /* Contenedor más estrecho y centrado */
          margin: 0 auto;
          background-color: rgba(0, 0, 0, 0.6); /* Fondo oscuro transparente */
          backdrop-filter: blur(10px); /* Efecto cristal */
          border-radius: 50px; /* Borde muy redondeado */
          border: 1px solid rgba(255, 255, 255, 0.1); /* Borde fino sutil */
          box-sizing: border-box;
        }

        .logo {
          font-size: 1.2rem;
          font-weight: bold;
          text-decoration: none;
          color: white;
          font-family: sans-serif;
          margin-left: 10px;
        }

        .nav-links {
          display: flex;
          gap: 20px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          text-decoration: none;
          color: white;
          font-size: 0.9rem;
          font-family: sans-serif;
          transition: color 0.3s ease;
        }

        .nav-links a:hover {
          color: #00f2fe;
        }

        .btn-contact {
          background-color: #8a2be2; /* Fondo morado sólido */
          color: white;
          padding: 8px 18px;
          border-radius: 20px;
          text-decoration: none;
          font-size: 0.9rem;
          font-family: sans-serif;
          transition: background-color 0.3s ease;
        }

        .btn-contact:hover {
          background-color: #7a26c9;
        }
      </style>

      <nav class="navbar">
        <a href="#" class="logo">VB.</a>
        <ul class="nav-links">
          <li><a href="#trabajos">Trabajos</a></li>
          <li><a href="#design">Design</a></li>
          <li><a href="#lab">Lab</a></li>
        </ul>
        <a href="#contactar" class="btn-contact">Contactar</a>
      </nav>
    `;
  }
}

customElements.define('nav-header', NavHeader);