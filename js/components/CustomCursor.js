export class CustomCursor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    this.render();
    this.initCursor();
  }
  initCursor() {
    const cursor = this.shadowRoot.querySelector('.cursor');
    const follower = this.shadowRoot.querySelector('.follower');

    document.addEventListener('mousemove', (e) => {
      // Mover el punto central instantáneamente
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      // Mover el seguidor con un poco de retraso (efecto fluido)
      follower.animate({
        transform: `translate3d(${e.clientX - 15}px, ${e.clientY - 15}px, 0)`
      }, { duration: 500, fill: "forwards" });
    });

    document.addEventListener('mousedown', () => follower.classList.add('expand'));
    document.addEventListener('mouseup', () => follower.classList.remove('expand'));
  }
  render() {
    this.shadowRoot.innerHTML = `
            <style>
                .cursor, .follower {
                    position: fixed;
                    top: 0; left: 0;
                    pointer-events: none;
                    z-index: 9999;
                    border-radius: 50%;
                    mix-blend-mode: difference;
                }
                .cursor {
                    width: 8px; height: 8px;
                    background: white;
                    margin-top: -4px; margin-left: -4px;
                }
                .follower {
                    width: 30px; height: 30px;
                    border: 1px solid rgba(255,255,255,0.5);
                    transition: width 0.3s, height 0.3s, background 0.3s;
                }
                .follower.expand {
                    width: 50px; height: 50px;
                    background: rgba(255,255,255,0.2);
                    border-color: transparent;
                }
                @media (max-width: 768px) { :host { display: none; } }
            </style>
            <div class="cursor"></div>
            <div class="follower"></div>
        `;
  }
}
customElements.define('custom-cursor', CustomCursor);
