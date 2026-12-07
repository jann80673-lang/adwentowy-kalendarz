/* =========================================================
   Sklep świąteczny — 12 ozdób wiszących, 2 czubki, 4 efekty specjalne
   Wszystkie ozdoby to wektorowe grafiki SVG (idealne również do eksportu PNG)
   ========================================================= */
(function () {
  "use strict";

  const ORNAMENTS = [
    {
      id: "bauble_red",
      name: "Bombka rubinowa",
      category: "ornament",
      price: 2,
      desc: "Klasyczna czerwona bombka z połyskiem",
      svg: `<g>
        <rect x="-4" y="-17" width="8" height="4" rx="1.5" fill="#f5c542"/>
        <circle cx="0" cy="-18" r="2.2" fill="none" stroke="#f5c542" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="14" fill="#d62828" stroke="#8f1414" stroke-width="1.2"/>
        <path d="M-12,-2 Q0,5 12,-2" fill="none" stroke="#f5c542" stroke-width="2" opacity="0.85"/>
        <ellipse cx="-5" cy="-5" rx="3.5" ry="5" fill="#ffffff" opacity="0.35" transform="rotate(-25 -5 -5)"/>
      </g>`
    },
    {
      id: "bauble_gold",
      name: "Bombka złota",
      category: "ornament",
      price: 3,
      desc: "Lśniąca złota bombka z brokatową opaską",
      svg: `<g>
        <rect x="-4" y="-17" width="8" height="4" rx="1.5" fill="#fff2b2"/>
        <circle cx="0" cy="-18" r="2.2" fill="none" stroke="#fff2b2" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="14" fill="#f5c542" stroke="#b58511" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="5" fill="none" stroke="#fff7d6" stroke-width="1.6" stroke-dasharray="2 2"/>
        <ellipse cx="-5" cy="-5" rx="3.5" ry="5" fill="#ffffff" opacity="0.45" transform="rotate(-25 -5 -5)"/>
      </g>`
    },
    {
      id: "bauble_blue",
      name: "Bombka lodowa",
      category: "ornament",
      price: 3,
      desc: "Błękitna bombka ze śnieżynką",
      svg: `<g>
        <rect x="-4" y="-17" width="8" height="4" rx="1.5" fill="#d9f0ff"/>
        <circle cx="0" cy="-18" r="2.2" fill="none" stroke="#d9f0ff" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="14" fill="#219ebc" stroke="#126782" stroke-width="1.2"/>
        <path d="M0,-7 L0,7 M-7,0 L7,0 M-5,-5 L5,5 M-5,5 L5,-5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
        <ellipse cx="-5" cy="-6" rx="3" ry="4" fill="#ffffff" opacity="0.3" transform="rotate(-25 -5 -6)"/>
      </g>`
    },
    {
      id: "bauble_purple",
      name: "Bombka królewska",
      category: "ornament",
      price: 4,
      desc: "Purpurowa bombka z gwiazdkami",
      svg: `<g>
        <rect x="-4" y="-17" width="8" height="4" rx="1.5" fill="#f5c542"/>
        <circle cx="0" cy="-18" r="2.2" fill="none" stroke="#f5c542" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="14" fill="#9b5de5" stroke="#5a189a" stroke-width="1.2"/>
        <circle cx="-4" cy="2" r="1.8" fill="#ffe66d"/>
        <circle cx="5" cy="-2" r="1.8" fill="#ffe66d"/>
        <circle cx="2" cy="6" r="1.5" fill="#ffffff"/>
        <ellipse cx="-5" cy="-5" rx="3.2" ry="4.5" fill="#ffffff" opacity="0.32" transform="rotate(-25 -5 -5)"/>
      </g>`
    },
    {
      id: "candy_cane",
      name: "Laska cukrowa",
      category: "ornament",
      price: 3,
      desc: "Słodka biało-czerwona laska cukrowa",
      svg: `<g>
        <path d="M-3,15 L-3,-5 C-3,-13 9,-13 9,-5" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M-3,15 L-3,-5 C-3,-13 9,-13 9,-5" fill="none" stroke="#e63946" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="4 5"/>
      </g>`
    },
    {
      id: "gingerbread",
      name: "Pierniczek",
      category: "ornament",
      price: 5,
      desc: "Świąteczny ludzik z piernika z lukrem",
      svg: `<g>
        <circle cx="0" cy="-9" r="6.5" fill="#b5651d" stroke="#7f4311" stroke-width="1"/>
        <rect x="-6" y="-3" width="12" height="12" rx="4" fill="#b5651d" stroke="#7f4311" stroke-width="1"/>
        <line x1="-11" y1="0" x2="11" y2="0" stroke="#b5651d" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="-4" y1="8" x2="-6" y2="15" stroke="#b5651d" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="4" y1="8" x2="6" y2="15" stroke="#b5651d" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="-2.2" cy="-10" r="1.1" fill="#ffffff"/>
        <circle cx="2.2" cy="-10" r="1.1" fill="#ffffff"/>
        <path d="M-2.5,-7 Q0,-5 2.5,-7" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="0" cy="1" r="1.4" fill="#e63946"/>
        <circle cx="0" cy="5" r="1.4" fill="#2ecc71"/>
      </g>`
    },
    {
      id: "snowflake",
      name: "Kryształowa śnieżynka",
      category: "ornament",
      price: 4,
      desc: "Delikatny lodowy płatek śniegu",
      svg: `<g stroke="#caf0f8" stroke-width="2" stroke-linecap="round">
        <line x1="0" y1="-14" x2="0" y2="14"/>
        <line x1="-14" y1="0" x2="14" y2="0"/>
        <line x1="-10" y1="-10" x2="10" y2="10"/>
        <line x1="-10" y1="10" x2="10" y2="-10"/>
        <circle cx="0" cy="0" r="3.5" fill="#ffffff" stroke="none"/>
      </g>`
    },
    {
      id: "bell",
      name: "Złoty dzwoneczek",
      category: "ornament",
      price: 5,
      desc: "Dzwoneczek z czerwoną kokardką",
      svg: `<g>
        <path d="M0,-13 C-8,-13 -11,-4 -13,8 L13,8 C11,-4 8,-13 0,-13 Z" fill="#f5c542" stroke="#b58511" stroke-width="1.2"/>
        <circle cx="0" cy="10" r="3.2" fill="#d49b1a"/>
        <path d="M-6,-13 L0,-9 L6,-13 L4,-17 L0,-13 L-4,-17 Z" fill="#e63946"/>
        <circle cx="0" cy="-12" r="2.2" fill="#ff595e"/>
      </g>`
    },
    {
      id: "bow",
      name: "Czerwona kokarda",
      category: "ornament",
      price: 4,
      desc: "Elegancka wstążka świąteczna",
      svg: `<g>
        <path d="M0,0 L-13,-9 C-16,-2 -14,5 -10,6 Z" fill="#e63946" stroke="#9b1c26" stroke-width="1"/>
        <path d="M0,0 L13,-9 C16,-2 14,5 10,6 Z" fill="#e63946" stroke="#9b1c26" stroke-width="1"/>
        <path d="M-2,2 L-9,15 L-4,13 L0,4 Z" fill="#d62828"/>
        <path d="M2,2 L9,15 L4,13 L0,4 Z" fill="#d62828"/>
        <circle cx="0" cy="0" r="3.6" fill="#ff595e" stroke="#9b1c26" stroke-width="1"/>
      </g>`
    },
    {
      id: "star_mini",
      name: "Złota gwiazdka",
      category: "ornament",
      price: 4,
      desc: "Błyszcząca zawieszka w kształcie gwiazdki",
      svg: `<g>
        <polygon points="0,-15 4.2,-5 15,-4.5 6.8,2.5 9.2,13.5 0,7.8 -9.2,13.5 -6.8,2.5 -15,-4.5 -4.2,-5"
          fill="#ffca3a" stroke="#c78b00" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="3" fill="#fff7d6" opacity="0.8"/>
      </g>`
    },
    {
      id: "sock",
      name: "Skarpeta Mikołaja",
      category: "ornament",
      price: 6,
      desc: "Ciepła skarpeta pełna drobiazgów",
      svg: `<g>
        <path d="M-5,-13 L6,-13 L6,2 C6,9 -1,14 -8,13 C-13,12 -14,6 -9,3 L-5,1 Z" fill="#e63946" stroke="#9b1c26" stroke-width="1.2"/>
        <rect x="-7" y="-15" width="15" height="6" rx="2.5" fill="#ffffff"/>
        <circle cx="-8" cy="8" r="2.5" fill="#f5c542" opacity="0.85"/>
      </g>`
    },
    {
      id: "math_pi",
      name: "Medal Maturzysty π",
      category: "ornament",
      price: 8,
      desc: "Limitowana złota zawieszka z symbolem π",
      svg: `<g>
        <circle cx="0" cy="0" r="14" fill="#1d3557" stroke="#f5c542" stroke-width="2.4"/>
        <text x="0" y="6" text-anchor="middle" fill="#f5c542" font-family="Georgia, serif" font-size="18" font-weight="bold">π</text>
      </g>`
    }
  ];

  const TOPPERS = [
    {
      id: "topper_star",
      name: "Gwiazda Betlejemska",
      category: "topper",
      price: 12,
      desc: "Klasyczna świetlista gwiazda na sam czubek choinki",
      svg: `<g>
        <circle cx="0" cy="0" r="24" fill="#ffca3a" opacity="0.22"/>
        <polygon points="0,-24 6.5,-8 23,-7 10,3 14,20 0,10 -14,20 -10,3 -23,-7 -6.5,-8"
          fill="#ffca3a" stroke="#fff3b0" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="5" fill="#ffffff" opacity="0.85"/>
      </g>`
    },
    {
      id: "topper_crown",
      name: "Korona Mistrza Matury",
      category: "topper",
      price: 18,
      desc: "Królewska korona dla ambitnych maturzystów",
      svg: `<g>
        <circle cx="0" cy="0" r="25" fill="#e056fd" opacity="0.2"/>
        <path d="M-18,12 L-22,-10 L-9,0 L0,-18 L9,0 L22,-10 L18,12 Z"
          fill="#f5c542" stroke="#fff3b0" stroke-width="1.5"/>
        <rect x="-18" y="10" width="36" height="6" rx="2.5" fill="#d49b1a"/>
        <circle cx="0" cy="-18" r="3" fill="#4cc9f0"/>
        <circle cx="-22" cy="-10" r="2.6" fill="#ff595e"/>
        <circle cx="22" cy="-10" r="2.6" fill="#ff595e"/>
        <circle cx="0" cy="4" r="3.2" fill="#e056fd"/>
      </g>`
    }
  ];

  const EFFECTS = [
    {
      id: "effect_garland",
      name: "Złoty łańcuch",
      category: "effect",
      price: 10,
      desc: "Lśniące girlandy oplatające gałęzie choinki"
    },
    {
      id: "effect_lights",
      name: "Migoczące lampki LED",
      category: "effect",
      price: 14,
      desc: "Kolorowe, pulsacyjne światełka na całym drzewku"
    },
    {
      id: "effect_presents",
      name: "Prezenty pod choinką",
      category: "effect",
      price: 12,
      desc: "Stos kolorowych paczek ułożonych pod pniem"
    },
    {
      id: "effect_aura",
      name: "Magiczna poświata",
      category: "effect",
      price: 16,
      desc: "Złoto-zimowa aura i rozgwieżdżone tło za choinką"
    }
  ];

  window.SHOP_DATA = {
    ornaments: ORNAMENTS,
    toppers: TOPPERS,
    effects: EFFECTS,
    all: [...ORNAMENTS, ...TOPPERS, ...EFFECTS],
    byId: function (id) {
      return this.all.find((item) => item.id === id) || null;
    }
  };
})();
