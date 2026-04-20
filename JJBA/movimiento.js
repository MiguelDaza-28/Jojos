document.addEventListener('DOMContentLoaded', () => {
    const ring   = document.getElementById('carouselRing');
    const cards  = ring.querySelectorAll('.card-item');
    const total  = cards.length;
    const radio  = 320;

    const colores = [
        { bg: '#fc00009d',  border: '#ff044fcb'                },
        { bg: '#ebb30aba',  border: '#f9fd0ce4'                },
        { bg: '#f18aeed5',  border: '#f703ce'                  },
        { bg: '#007aa7cd',  border: '#ffffff'                  },
        { bg: '#510488a6',  border: 'rgba(127,0,246,0.686)'   },
        { bg: '#1c8850a2',  border: 'rgba(66,224,35,0.841)'   },
        { bg: '#f5f5f584',  border: 'rgba(160,110,225,0.798)' },
        { bg: '#1A1B26',    border: 'rgba(114,116,123,0.739)' },
        { bg: '#8b0000ae',  border: 'rgba(161,132,34,0.686)'  },
    ];

    cards.forEach((card, i) => {
        const angulo = (360 / total) * i;
        card.style.transform       = `rotateY(${angulo}deg) translateZ(${radio}px)`;
        card.style.backgroundColor = colores[i].bg;
        card.style.borderBottom    = `5px solid ${colores[i].border}`;
    });

    let angulo = 0;

    function girar() {
        angulo += 0.15;
        ring.style.transform = `rotateY(${angulo}deg)`;
        requestAnimationFrame(girar);
    }

    girar();

    window.irAStand = function(indice) {
        const paso = 360 / total;
        angulo = -(paso * indice);
    };
});