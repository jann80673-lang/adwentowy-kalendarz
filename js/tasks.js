/* Baza 96 zweryfikowanych zadań maturalnych (24 dni x 4 poziomy) */
window.LEVELS_META = {
  "1": {
    "id": 1,
    "name": "Rozgrzewka",
    "exam": "Matura Podstawowa",
    "points": 1,
    "maxPoints": 24,
    "short": "P1",
    "badge": "Poziom 1 • Podstawowa",
    "desc": "Pewne podstawy i klasyczne zadania za 1 pkt"
  },
  "2": {
    "id": 2,
    "name": "Pewny Wynik",
    "exam": "Matura Podstawowa",
    "points": 2,
    "maxPoints": 48,
    "short": "P2",
    "badge": "Poziom 2 • Podstawowa+",
    "desc": "Wymagające zadania matury podstawowej"
  },
  "3": {
    "id": 3,
    "name": "Wyzwanie",
    "exam": "Matura Rozszerzona",
    "points": 3,
    "maxPoints": 72,
    "short": "P3",
    "badge": "Poziom 3 • Rozszerzona",
    "desc": "Solidny poziom matury rozszerzonej"
  },
  "4": {
    "id": 4,
    "name": "Mistrz Matury",
    "exam": "Matura Rozszerzona",
    "points": 4,
    "maxPoints": 96,
    "short": "P4",
    "badge": "Poziom 4 • Rozszerzona+",
    "desc": "Zadania z parametrem, dowodowe i finałowe"
  }
};

window.TASKS_DB = {
  "1": [
    {
      "topic": "Potęgi i pierwiastki",
      "question": "Wartość wyrażenia 2<sup>3</sup> · 2<sup>4</sup> : 2<sup>5</sup> jest równa:",
      "options": [
        "2",
        "4",
        "8",
        "16"
      ],
      "correct": 1,
      "hint": "Zastosuj wzory: a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup> oraz a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup>.",
      "solution": "2<sup>3+4−5</sup> = 2<sup>2</sup> = 4."
    },
    {
      "topic": "Potęgi i pierwiastki",
      "question": "Liczba (27<sup>1/3</sup> + 16<sup>1/2</sup>)<sup>2</sup> jest równa:",
      "options": [
        "25",
        "49",
        "64",
        "81"
      ],
      "correct": 1,
      "hint": "Zamień potęgi o wykładnikach wymiernych na pierwiastki: a<sup>1/n</sup> = <sup>n</sup>√a.",
      "solution": "27<sup>1/3</sup> = <sup>3</sup>√27 = 3 oraz 16<sup>1/2</sup> = √16 = 4. Zatem (3 + 4)<sup>2</sup> = 7<sup>2</sup> = 49."
    },
    {
      "topic": "Potęgi i pierwiastki",
      "question": "Wartość wyrażenia √(7 − 4√3) + √(7 + 4√3) wynosi:",
      "options": [
        "2",
        "4",
        "2√3",
        "4√3"
      ],
      "correct": 1,
      "hint": "Zapisz wyrażenia pod pierwiastkami jako kwadraty: (2 ± √3)<sup>2</sup>.",
      "solution": "(2 − √3)<sup>2</sup> = 7 − 4√3. Ponieważ 2 > √3, mamy |2 − √3| + |2 + √3| = 2 − √3 + 2 + √3 = 4."
    },
    {
      "topic": "Potęgi i pierwiastki",
      "question": "Niech x = <sup>3</sup>√(20 + 14√2) + <sup>3</sup>√(20 − 14√2). Wartość liczby x wynosi:",
      "options": [
        "2",
        "4",
        "6",
        "2√2"
      ],
      "correct": 1,
      "hint": "Sprawdź rozwinięcie wzoru (2 ± √2)<sup>3</sup>.",
      "solution": "(2 + √2)<sup>3</sup> = 8 + 12√2 + 12 + 2√2 = 20 + 14√2, analogicznie (2 − √2)<sup>3</sup> = 20 − 14√2. Stąd x = (2 + √2) + (2 − √2) = 4."
    }
  ],
  "2": [
    {
      "topic": "Logarytmy",
      "question": "Wartość wyrażenia log<sub>2</sub> 16 − log<sub>3</sub> 9 jest równa:",
      "options": [
        "1",
        "2",
        "3",
        "6"
      ],
      "correct": 1,
      "hint": "Definicja logarytmu: log<sub>a</sub> b = c ⇔ a<sup>c</sup> = b.",
      "solution": "log<sub>2</sub> 16 = 4 (bo 2<sup>4</sup> = 16), log<sub>3</sub> 9 = 2 (bo 3<sup>2</sup> = 9). Zatem 4 − 2 = 2."
    },
    {
      "topic": "Logarytmy",
      "question": "Liczba log<sub>6</sub> 9 + 2 log<sub>6</sub> 2 jest równa:",
      "options": [
        "1",
        "2",
        "3",
        "6"
      ],
      "correct": 1,
      "hint": "Użyj własności: r·log<sub>a</sub> x = log<sub>a</sub> x<sup>r</sup> oraz log<sub>a</sub> x + log<sub>a</sub> y = log<sub>a</sub>(x·y).",
      "solution": "log<sub>6</sub> 9 + log<sub>6</sub> 2<sup>2</sup> = log<sub>6</sub> 9 + log<sub>6</sub> 4 = log<sub>6</sub> 36 = 2."
    },
    {
      "topic": "Logarytmy",
      "question": "Jeżeli log<sub>2</sub> 3 = a, to log<sub>12</sub> 18 w zależności od a jest równy:",
      "options": [
        "(1 + 2a) / (2 + a)",
        "(2 + a) / (1 + 2a)",
        "(1 + a) / (2 + a)",
        "2a / (2 + a)"
      ],
      "correct": 0,
      "hint": "Zmień podstawę logarytmu na 2: log<sub>12</sub> 18 = log<sub>2</sub> 18 / log<sub>2</sub> 12.",
      "solution": "log<sub>2</sub> 18 = log<sub>2</sub>(2 · 3<sup>2</sup>) = 1 + 2a, a log<sub>2</sub> 12 = log<sub>2</sub>(2<sup>2</sup> · 3) = 2 + a. Wynik: (1 + 2a) / (2 + a)."
    },
    {
      "topic": "Logarytmy",
      "question": "Wartość iloczynu log<sub>2</sub> 3 · log<sub>3</sub> 4 · log<sub>4</sub> 5 · ... · log<sub>31</sub> 32 jest równa:",
      "options": [
        "4",
        "5",
        "6",
        "31"
      ],
      "correct": 1,
      "hint": "Zamień każdy czynnik na iloraz logarytmów naturalnych: log<sub>a</sub> b = ln b / ln a.",
      "solution": "Po skróceniu czynników teleskopowych zostaje ln 32 / ln 2 = log<sub>2</sub> 32 = 5."
    }
  ],
  "3": [
    {
      "topic": "Procenty",
      "question": "Cena prezentu świątecznego po obniżce o 20% wynosi 160 zł. Ile kosztował prezent przed obniżką?",
      "options": [
        "180 zł",
        "192 zł",
        "200 zł",
        "220 zł"
      ],
      "correct": 2,
      "hint": "Nowa cena stanowi 80% ceny wyjściowej (0,8 · x = 160).",
      "solution": "0,8x = 160 ⇒ x = 160 / 0,8 = 200 zł."
    },
    {
      "topic": "Wzory skróconego mnożenia",
      "question": "Wyrażenie (2x − 3)<sup>2</sup> − (2x + 3)(2x − 3) po uproszczeniu jest równe:",
      "options": [
        "−12x + 18",
        "−12x",
        "18 − 6x",
        "−12x − 18"
      ],
      "correct": 0,
      "hint": "Zastosuj wzory na kwadrat różnicy oraz różnicę kwadratów.",
      "solution": "(4x<sup>2</sup> − 12x + 9) − (4x<sup>2</sup> − 9) = 4x<sup>2</sup> − 12x + 9 − 4x<sup>2</sup> + 9 = −12x + 18."
    },
    {
      "topic": "Wyrażenia algebraiczne",
      "question": "Wiadomo, że x + 1/x = 3. Wartość wyrażenia x<sup>3</sup> + 1/x<sup>3</sup> wynosi:",
      "options": [
        "18",
        "21",
        "24",
        "27"
      ],
      "correct": 0,
      "hint": "Podnieś obie strony równania x + 1/x = 3 do sześcianu.",
      "solution": "(x + 1/x)<sup>3</sup> = x<sup>3</sup> + 1/x<sup>3</sup> + 3(x + 1/x) ⇒ 27 = x<sup>3</sup> + 1/x<sup>3</sup> + 9 ⇒ x<sup>3</sup> + 1/x<sup>3</sup> = 18."
    },
    {
      "topic": "Tożsamości algebraiczne",
      "question": "Jeżeli liczby rzeczywiste a, b, c spełniają warunki a + b + c = 0 oraz abc = 4, to a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> wynosi:",
      "options": [
        "0",
        "4",
        "12",
        "16"
      ],
      "correct": 2,
      "hint": "Wykorzystaj tożsamość: a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> − 3abc = (a + b + c)(a<sup>2</sup> + b<sup>2</sup> + c<sup>2</sup> − ab − bc − ca).",
      "solution": "Gdy a + b + c = 0, prawa strona znika, więc a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> = 3abc = 3 · 4 = 12."
    }
  ],
  "4": [
    {
      "topic": "Wartość bezwzględna",
      "question": "Suma wszystkich rozwiązań równania |x − 3| = 5 jest równa:",
      "options": [
        "0",
        "3",
        "6",
        "8"
      ],
      "correct": 2,
      "hint": "Rozpisz na dwa przypadki: x − 3 = 5 lub x − 3 = −5.",
      "solution": "x = 8 lub x = −2. Suma rozwiązań: 8 + (−2) = 6."
    },
    {
      "topic": "Nierówności z wartością bezwzględną",
      "question": "Ile liczb całkowitych spełnia nierówność |2x − 1| ≤ 5?",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "correct": 2,
      "hint": "Zapisz nierówność w postaci podwójnej: −5 ≤ 2x − 1 ≤ 5.",
      "solution": "−4 ≤ 2x ≤ 6 ⇒ −2 ≤ x ≤ 3. Liczby całkowite: −2, −1, 0, 1, 2, 3 (razem 6)."
    },
    {
      "topic": "Równania z wartością bezwzględną",
      "question": "Liczba wszystkich rozwiązań równania ||x − 2| − 3| = 1 wynosi:",
      "options": [
        "2",
        "3",
        "4",
        "6"
      ],
      "correct": 2,
      "hint": "Najpierw zdejmij zewnętrzny moduł: |x − 2| − 3 = 1 lub |x − 2| − 3 = −1.",
      "solution": "Otrzymujemy |x − 2| = 4 (x = 6, x = −2) oraz |x − 2| = 2 (x = 4, x = 0). Łącznie 4 rozwiązania."
    },
    {
      "topic": "Równania z parametrem",
      "question": "Dla jakiej wartości parametru m równanie |x − 1| + |x + 3| = m ma nieskończenie wiele rozwiązań?",
      "options": [
        "m = 2",
        "m = 3",
        "m = 4",
        "m = 6"
      ],
      "correct": 2,
      "hint": "Zinterpretuj wyrażenie jako sumę odległości punktu x od punktów 1 i −3 na osi liczbowej.",
      "solution": "Dla każdego x ∈ ⟨−3, 1⟩ suma odległości od −3 i 1 jest stała i równa odległości między tymi punktami, czyli 1 − (−3) = 4."
    }
  ],
  "5": [
    {
      "topic": "Funkcja kwadratowa",
      "question": "Wierzchołek paraboli będącej wykresem funkcji f(x) = (x − 2)<sup>2</sup> + 5 ma współrzędne:",
      "options": [
        "(−2, 5)",
        "(2, 5)",
        "(2, −5)",
        "(−2, −5)"
      ],
      "correct": 1,
      "hint": "W postaci kanonicznej f(x) = a(x − p)<sup>2</sup> + q wierzchołek ma współrzędne W = (p, q).",
      "solution": "Odczytujemy bezpośrednio: p = 2, q = 5, czyli W = (2, 5)."
    },
    {
      "topic": "Funkcja kwadratowa",
      "question": "Najmniejsza wartość funkcji f(x) = x<sup>2</sup> − 6x + 5 w przedziale ⟨0, 4⟩ jest równa:",
      "options": [
        "−4",
        "−3",
        "0",
        "5"
      ],
      "correct": 0,
      "hint": "Oblicz pierwszą współrzędną wierzchołka p = −b/(2a) i sprawdź, czy leży w przedziale ⟨0, 4⟩.",
      "solution": "p = 6 / 2 = 3 ∈ ⟨0, 4⟩. Ramiona są skierowane w górę (a = 1 > 0), więc minimum to f(3) = 9 − 18 + 5 = −4."
    },
    {
      "topic": "Wzory Viète'a",
      "question": "Pierwiastkami równania x<sup>2</sup> − 5x + 3 = 0 są liczby x<sub>1</sub> i x<sub>2</sub>. Wartość wyrażenia x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> wynosi:",
      "options": [
        "19",
        "22",
        "25",
        "28"
      ],
      "correct": 0,
      "hint": "Przekształć: x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub>.",
      "solution": "Δ = 13 > 0. Ze wzorów Viète'a: x<sub>1</sub> + x<sub>2</sub> = 5, x<sub>1</sub>x<sub>2</sub> = 3. Stąd 5<sup>2</sup> − 2·3 = 25 − 6 = 19."
    },
    {
      "topic": "Funkcja kwadratowa z parametrem",
      "question": "Dla jakich wartości parametru m równanie x<sup>2</sup> − 2mx + m + 2 = 0 ma dwa różne pierwiastki dodatnie?",
      "options": [
        "m > 2",
        "m ∈ (−2, −1)",
        "m ∈ (−∞, −1) ∪ (2, +∞)",
        "m > −2"
      ],
      "correct": 0,
      "hint": "Zapisz 3 warunki: Δ > 0, x<sub>1</sub> + x<sub>2</sub> > 0 oraz x<sub>1</sub>x<sub>2</sub> > 0.",
      "solution": "Δ = 4m<sup>2</sup> − 4(m+2) > 0 ⇒ m ∈ (−∞, −1) ∪ (2, +∞). Dalej 2m > 0 ⇒ m > 0 i m + 2 > 0 ⇒ m > −2. Część wspólna to m > 2."
    }
  ],
  "6": [
    {
      "topic": "Wielomiany",
      "question": "Reszta z dzielenia wielomianu W(x) = x<sup>3</sup> − 2x + 5 przez dwumian (x − 2) wynosi:",
      "options": [
        "5",
        "7",
        "9",
        "11"
      ],
      "correct": 2,
      "hint": "Twierdzenie Bézouta: reszta z dzielenia W(x) przez (x − a) jest równa W(a).",
      "solution": "W(2) = 2<sup>3</sup> − 2·2 + 5 = 8 − 4 + 5 = 9."
    },
    {
      "topic": "Równania wielomianowe",
      "question": "Iloczyn wszystkich rozwiązań równania x<sup>3</sup> − 3x<sup>2</sup> − 4x + 12 = 0 jest równy:",
      "options": [
        "−12",
        "−6",
        "6",
        "12"
      ],
      "correct": 0,
      "hint": "Zastosuj grupowanie wyrazów: x<sup>2</sup>(x − 3) − 4(x − 3) = 0.",
      "solution": "(x − 3)(x<sup>2</sup> − 4) = 0 ⇒ (x − 3)(x − 2)(x + 2) = 0. Pierwiastki: 3, 2, −2. Iloczyn: 3 · 2 · (−2) = −12."
    },
    {
      "topic": "Wielomiany",
      "question": "Wielomian W(x) przy dzieleniu przez (x − 1) daje resztę 3, a przy dzieleniu przez (x + 1) resztę 5. Reszta z dzielenia W(x) przez (x<sup>2</sup> − 1) to:",
      "options": [
        "−x + 4",
        "x + 4",
        "−x + 2",
        "2x + 1"
      ],
      "correct": 0,
      "hint": "Reszta z dzielenia przez wielomian stopnia 2 jest postaci R(x) = ax + b.",
      "solution": "Z tw. Bézouta: W(1) = a + b = 3 oraz W(−1) = −a + b = 5. Dodając stronami: 2b = 8 ⇒ b = 4, a = −1. Reszta: −x + 4."
    },
    {
      "topic": "Nierówności wymierne",
      "question": "Ile liczb całkowitych z przedziału ⟨−5, 5⟩ spełnia nierówność (x<sup>2</sup> − 9) / (x − 2) ≤ 0?",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "correct": 1,
      "hint": "Dziedzina: x ≠ 2. Zamień znak ilorazu na iloczyn: (x − 3)(x + 3)(x − 2) ≤ 0.",
      "solution": "Rozwiązanie nierówności to (−∞, −3⟩ ∪ (2, 3⟩. W przedziale ⟨−5, 5⟩ leżą liczby całkowite: −5, −4, −3 oraz 3 — łącznie 4 liczby."
    }
  ],
  "7": [
    {
      "topic": "Układy równań",
      "question": "Rozwiązaniem układu równań { x + y = 7 ; x − y = 3 } jest para liczb (x, y) równa:",
      "options": [
        "(5, 2)",
        "(2, 5)",
        "(4, 3)",
        "(6, 1)"
      ],
      "correct": 0,
      "hint": "Dodaj oba równania stronami, aby wyeliminować y.",
      "solution": "2x = 10 ⇒ x = 5, a stąd y = 7 − 5 = 2."
    },
    {
      "topic": "Układy równań",
      "question": "Dla jakiej wartości parametru a układ { 2x − y = 4 ; ax − 3y = 12 } ma nieskończenie wiele rozwiązań?",
      "options": [
        "a = 2",
        "a = 4",
        "a = 6",
        "a = −6"
      ],
      "correct": 2,
      "hint": "Układ ma nieskończenie wiele rozwiązań, gdy drugie równanie jest wielokrotnością pierwszego.",
      "solution": "Mnożąc pierwsze równanie przez 3, otrzymujemy 6x − 3y = 12. Porównując z ax − 3y = 12, dostajemy a = 6."
    },
    {
      "topic": "Układy równań nieliniowych",
      "question": "Ile rozwiązań w zbiorze par liczb rzeczywistych ma układ { x<sup>2</sup> + y<sup>2</sup> = 25 ; x + y = 7 }?",
      "options": [
        "0",
        "1",
        "2",
        "4"
      ],
      "correct": 2,
      "hint": "Wyznacz y = 7 − x i podstaw do równania okręgu.",
      "solution": "x<sup>2</sup> + (7 − x)<sup>2</sup> = 25 ⇒ 2x<sup>2</sup> − 14x + 24 = 0 ⇒ x<sup>2</sup> − 7x + 12 = 0 ⇒ x = 3 lub x = 4. Daje to 2 pary: (3, 4) i (4, 3)."
    },
    {
      "topic": "Układy równań z parametrem",
      "question": "Dla jakiej dodatniej wartości parametru m prosta y = x + m jest styczna do okręgu x<sup>2</sup> + y<sup>2</sup> = 8?",
      "options": [
        "m = 2",
        "m = 2√2",
        "m = 4",
        "m = 4√2"
      ],
      "correct": 2,
      "hint": "Styczność oznacza dokładnie jedno rozwiązanie (Δ = 0) lub odległość środka (0,0) od prostej równą promieniowi r = 2√2.",
      "solution": "Odległość (0,0) od x − y + m = 0 to |m|/√2 = √8 = 2√2 ⇒ |m| = 4. Ponieważ m > 0, otrzymujemy m = 4."
    }
  ],
  "8": [
    {
      "topic": "Funkcja liniowa",
      "question": "Miejscem zerowym funkcji liniowej f(x) = −3x + 12 jest liczba:",
      "options": [
        "−4",
        "3",
        "4",
        "12"
      ],
      "correct": 2,
      "hint": "Rozwiąż równanie f(x) = 0.",
      "solution": "−3x + 12 = 0 ⇒ 3x = 12 ⇒ x = 4."
    },
    {
      "topic": "Funkcja liniowa",
      "question": "Funkcja liniowa f(x) = (2m − 6)x + 5 jest malejąca wtedy i tylko wtedy, gdy:",
      "options": [
        "m < 3",
        "m > 3",
        "m < −3",
        "m ≤ 3"
      ],
      "correct": 0,
      "hint": "Funkcja liniowa y = ax + b jest malejąca, gdy współczynnik kierunkowy a < 0.",
      "solution": "2m − 6 < 0 ⇒ 2m < 6 ⇒ m < 3."
    },
    {
      "topic": "Przekształcenia wykresów",
      "question": "Wykres funkcji f(x) = 1/x przesunięto o 3 jednostki w prawo i 2 w górę, otrzymując wykres funkcji g(x). Ile wynosi g(5)?",
      "options": [
        "2",
        "2,5",
        "3",
        "3,5"
      ],
      "correct": 1,
      "hint": "Przesunięcie o wektor [3, 2] daje wzór g(x) = f(x − 3) + 2.",
      "solution": "g(x) = 1/(x − 3) + 2. Zatem g(5) = 1/(5 − 3) + 2 = 0,5 + 2 = 2,5."
    },
    {
      "topic": "Funkcje złożone",
      "question": "Niech f(x) = 2x − 1 oraz g(x) = x<sup>2</sup> + 1. Wartość złożenia f(g(−2)) wynosi:",
      "options": [
        "7",
        "9",
        "10",
        "26"
      ],
      "correct": 1,
      "hint": "Najpierw oblicz wartość funkcji wewnętrznej g(−2), a wynik podstaw do f.",
      "solution": "g(−2) = (−2)<sup>2</sup> + 1 = 5. Następnie f(5) = 2·5 − 1 = 9."
    }
  ],
  "9": [
    {
      "topic": "Funkcja wykładnicza",
      "question": "Rozwiązaniem równania 3<sup>x</sup> = 81 jest liczba:",
      "options": [
        "3",
        "4",
        "9",
        "27"
      ],
      "correct": 1,
      "hint": "Zapisz liczbę 81 jako potęgę liczby 3.",
      "solution": "81 = 3<sup>4</sup>, więc 3<sup>x</sup> = 3<sup>4</sup> ⇒ x = 4."
    },
    {
      "topic": "Funkcja wykładnicza",
      "question": "Zbiór rozwiązań nierówności (1/2)<sup>x</sup> > 8 to przedział:",
      "options": [
        "(−∞, −3)",
        "(−3, +∞)",
        "(3, +∞)",
        "(−∞, 3)"
      ],
      "correct": 0,
      "hint": "Ponieważ podstawa 1/2 ∈ (0, 1), przy opuszczaniu podstaw zmieniamy znak nierówności.",
      "solution": "(1/2)<sup>x</sup> > (1/2)<sup>−3</sup> ⇒ x < −3, czyli x ∈ (−∞, −3)."
    },
    {
      "topic": "Równania wykładnicze",
      "question": "Suma rozwiązań równania 4<sup>x</sup> − 5 · 2<sup>x</sup> + 4 = 0 jest równa:",
      "options": [
        "1",
        "2",
        "3",
        "5"
      ],
      "correct": 1,
      "hint": "Podstaw zmienną pomocniczą t = 2<sup>x</sup> (t > 0).",
      "solution": "t<sup>2</sup> − 5t + 4 = 0 ⇒ (t − 1)(t − 4) = 0 ⇒ t = 1 (x = 0) lub t = 4 (x = 2). Suma: 0 + 2 = 2."
    },
    {
      "topic": "Równania logarytmiczne",
      "question": "Rozwiązaniem równania log<sub>2</sub>(x − 1) + log<sub>2</sub>(x + 1) = 3 jest liczba:",
      "options": [
        "−3",
        "3",
        "4",
        "√10"
      ],
      "correct": 1,
      "hint": "Wyznacz dziedzinę: x > 1. Następnie połącz logarytmy w jeden: log<sub>2</sub>((x−1)(x+1)) = 3.",
      "solution": "x<sup>2</sup> − 1 = 2<sup>3</sup> = 8 ⇒ x<sup>2</sup> = 9 ⇒ x = 3 lub x = −3. Z dziedziny (x > 1) zostaje tylko x = 3."
    }
  ],
  "10": [
    {
      "topic": "Ciąg arytmetyczny",
      "question": "W ciągu arytmetycznym a<sub>1</sub> = 4 oraz różnica r = 3. Dziesiąty wyraz a<sub>10</sub> jest równy:",
      "options": [
        "27",
        "30",
        "31",
        "34"
      ],
      "correct": 2,
      "hint": "Wzór na n-ty wyraz ciągu arytmetycznego: a<sub>n</sub> = a<sub>1</sub> + (n − 1)r.",
      "solution": "a<sub>10</sub> = 4 + 9 · 3 = 4 + 27 = 31."
    },
    {
      "topic": "Ciąg arytmetyczny",
      "question": "Liczby (x + 1), 2x, (4x − 5) tworzą w podanej kolejności ciąg arytmetyczny. Wartość x wynosi:",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "correct": 2,
      "hint": "Skorzystaj z własności trzech kolejnych wyrazów: 2b = a + c.",
      "solution": "2 · (2x) = (x + 1) + (4x − 5) ⇒ 4x = 5x − 4 ⇒ x = 4."
    },
    {
      "topic": "Suma ciągu arytmetycznego",
      "question": "Suma pierwszych n wyrazów pewnego ciągu arytmetycznego dana jest wzorem S<sub>n</sub> = 2n<sup>2</sup> + 3n. Wyraz a<sub>5</sub> wynosi:",
      "options": [
        "19",
        "21",
        "23",
        "25"
      ],
      "correct": 1,
      "hint": "Wykorzystaj zależność: a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>.",
      "solution": "S<sub>5</sub> = 2·25 + 15 = 65, S<sub>4</sub> = 2·16 + 12 = 44. Zatem a<sub>5</sub> = 65 − 44 = 21."
    },
    {
      "topic": "Ciąg arytmetyczny",
      "question": "W ciągu arytmetycznym o dodatnich wyrazach a<sub>3</sub> + a<sub>7</sub> = 20 oraz a<sub>4</sub> · a<sub>6</sub> = 96. Ile wynosi |r|?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "correct": 1,
      "hint": "Zauważ, że a<sub>3</sub> + a<sub>7</sub> = 2a<sub>5</sub> oraz a<sub>4</sub> = a<sub>5</sub> − r, a<sub>6</sub> = a<sub>5</sub> + r.",
      "solution": "2a<sub>5</sub> = 20 ⇒ a<sub>5</sub> = 10. Wtedy (10 − r)(10 + r) = 96 ⇒ 100 − r<sup>2</sup> = 96 ⇒ r<sup>2</sup> = 4 ⇒ |r| = 2."
    }
  ],
  "11": [
    {
      "topic": "Ciąg geometryczny",
      "question": "W ciągu geometrycznym a<sub>1</sub> = 3 oraz iloraz q = 2. Piąty wyraz a<sub>5</sub> wynosi:",
      "options": [
        "24",
        "32",
        "48",
        "96"
      ],
      "correct": 2,
      "hint": "Wzór na n-ty wyraz: a<sub>n</sub> = a<sub>1</sub> · q<sup>n−1</sup>.",
      "solution": "a<sub>5</sub> = 3 · 2<sup>4</sup> = 3 · 16 = 48."
    },
    {
      "topic": "Ciąg geometryczny",
      "question": "W ciągu geometrycznym o wyrazach dodatnich a<sub>2</sub> = 4 i a<sub>4</sub> = 36. Trzeci wyraz a<sub>3</sub> jest równy:",
      "options": [
        "12",
        "16",
        "18",
        "20"
      ],
      "correct": 0,
      "hint": "Dla trzech kolejnych wyrazów zachodzi a<sub>3</sub><sup>2</sup> = a<sub>2</sub> · a<sub>4</sub>.",
      "solution": "a<sub>3</sub><sup>2</sup> = 4 · 36 = 144. Ponieważ wyrazy są dodatnie, a<sub>3</sub> = 12."
    },
    {
      "topic": "Szereg geometryczny",
      "question": "Suma nieskończonego szeregu geometrycznego 6 + 4 + 8/3 + 16/9 + ... jest równa:",
      "options": [
        "12",
        "15",
        "18",
        "24"
      ],
      "correct": 2,
      "hint": "Dla |q| < 1 suma szeregu wynosi S = a<sub>1</sub> / (1 − q).",
      "solution": "a<sub>1</sub> = 6, q = 4/6 = 2/3 (|q| < 1). S = 6 / (1 − 2/3) = 6 / (1/3) = 18."
    },
    {
      "topic": "Granice ciągów",
      "question": "Granica ciągu lim<sub>n→∞</sub> (√(n<sup>2</sup> + 6n) − n) jest równa:",
      "options": [
        "0",
        "2",
        "3",
        "6"
      ],
      "correct": 2,
      "hint": "Pomnóż i podziel wyrażenie przez sprzężenie: (√(n<sup>2</sup> + 6n) + n).",
      "solution": "(n<sup>2</sup> + 6n − n<sup>2</sup>) / (√(n<sup>2</sup> + 6n) + n) = 6n / (n√(1 + 6/n) + n) → 6 / (1 + 1) = 3."
    }
  ],
  "12": [
    {
      "topic": "Trygonometria",
      "question": "Wartość wyrażenia sin 30° + cos 60° jest równa:",
      "options": [
        "1/2",
        "1",
        "√3/2",
        "√3"
      ],
      "correct": 1,
      "hint": "Sprawdź wartości dla kątów 30° i 60° w tablicach CKE.",
      "solution": "sin 30° = 1/2 oraz cos 60° = 1/2. Suma: 1/2 + 1/2 = 1."
    },
    {
      "topic": "Trygonometria",
      "question": "Kąt α jest ostry i sin α = 3/5. Ile wynosi tg α?",
      "options": [
        "3/4",
        "4/3",
        "4/5",
        "3/5"
      ],
      "correct": 0,
      "hint": "Wyznacz cos α z jedynki trygonometrycznej: sin<sup>2</sup>α + cos<sup>2</sup>α = 1.",
      "solution": "cos α = √(1 − 9/25) = 4/5. Zatem tg α = sin α / cos α = (3/5) / (4/5) = 3/4."
    },
    {
      "topic": "Tożsamości trygonometryczne",
      "question": "Kąt α jest ostry i sin α + cos α = 7/5. Wartość iloczynu sin α · cos α jest równa:",
      "options": [
        "6/25",
        "12/25",
        "24/25",
        "7/25"
      ],
      "correct": 1,
      "hint": "Podnieś obie strony równania sin α + cos α = 7/5 do kwadratu.",
      "solution": "sin<sup>2</sup>α + 2sin α cos α + cos<sup>2</sup>α = 49/25 ⇒ 1 + 2sin α cos α = 49/25 ⇒ 2sin α cos α = 24/25 ⇒ sin α cos α = 12/25."
    },
    {
      "topic": "Wzory redukcyjne i podwojony kąt",
      "question": "Wartość wyrażenia cos 15° · sin 15° wynosi:",
      "options": [
        "1/4",
        "1/2",
        "√3/4",
        "√2/4"
      ],
      "correct": 0,
      "hint": "Skorzystaj ze wzoru na sinus kąta podwojonego: sin 2α = 2 sin α cos α.",
      "solution": "sin 15° · cos 15° = (1/2) · sin 30° = (1/2) · (1/2) = 1/4."
    }
  ],
  "13": [
    {
      "topic": "Trygonometria w trójkącie",
      "question": "W trójkącie prostokątnym przeciwprostokątna ma długość 10, a jeden z kątów ostrych ma miarę 30°. Długość krótszej przyprostokątnej wynosi:",
      "options": [
        "5",
        "5√2",
        "5√3",
        "10√3"
      ],
      "correct": 0,
      "hint": "Krótsza przyprostokątna leży naprzeciw kąta 30° (użyj funkcji sinus).",
      "solution": "a / 10 = sin 30° = 1/2 ⇒ a = 5."
    },
    {
      "topic": "Twierdzenie cosinusów",
      "question": "W trójkącie dwa boki mają długości 4 i 6, a kąt między nimi ma miarę 60°. Długość trzeciego boku wynosi:",
      "options": [
        "√28",
        "√52",
        "√76",
        "6"
      ],
      "correct": 0,
      "hint": "Zastosuj twierdzenie cosinusów: c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab cos γ.",
      "solution": "c<sup>2</sup> = 16 + 36 − 2·4·6·(1/2) = 52 − 24 = 28 ⇒ c = √28 (= 2√7)."
    },
    {
      "topic": "Równania trygonometryczne",
      "question": "Ile rozwiązań w przedziale ⟨0, 2π⟩ ma równanie sin 2x = 1/2?",
      "options": [
        "2",
        "3",
        "4",
        "6"
      ],
      "correct": 2,
      "hint": "Dla x ∈ ⟨0, 2π⟩ kąt 2x przebiega przedział ⟨0, 4π⟩ (dwa pełne okresy sinusa).",
      "solution": "W każdym okresie ⟨0, 2π⟩ równanie sin t = 1/2 ma 2 rozwiązania. W dwóch okresach ⟨0, 4π⟩ są więc 2 · 2 = 4 rozwiązania."
    },
    {
      "topic": "Twierdzenie sinusów",
      "question": "W trójkącie ABC bok AB ma długość 6√3, a kąt ACB ma miarę 120°. Promień R okręgu opisanego na tym trójkącie wynosi:",
      "options": [
        "3",
        "6",
        "6√3",
        "12"
      ],
      "correct": 1,
      "hint": "Twierdzenie sinusów: c / sin γ = 2R.",
      "solution": "2R = 6√3 / sin 120° = 6√3 / (√3/2) = 12 ⇒ R = 6."
    }
  ],
  "14": [
    {
      "topic": "Planimetria",
      "question": "Pole trójkąta równobocznego o boku długości 6 wynosi:",
      "options": [
        "9√3",
        "12√3",
        "18√3",
        "36√3"
      ],
      "correct": 0,
      "hint": "Wzór na pole trójkąta równobocznego: P = (a<sup>2</sup>√3) / 4.",
      "solution": "P = (6<sup>2</sup> · √3) / 4 = 36√3 / 4 = 9√3."
    },
    {
      "topic": "Podobieństwo figur",
      "question": "Stosunek pól dwóch figur podobnych wynosi 9 : 4. Jaki jest stosunek ich obwodów?",
      "options": [
        "9 : 4",
        "3 : 2",
        "81 : 16",
        "3 : 4"
      ],
      "correct": 1,
      "hint": "Stosunek pól figur podobnych jest równy kwadratowi skali podobieństwa (k<sup>2</sup>), a obwodów — samej skali k.",
      "solution": "k<sup>2</sup> = 9/4 ⇒ k = √(9/4) = 3/2, czyli 3 : 2."
    },
    {
      "topic": "Trójkąty",
      "question": "W trójkącie o bokach 5, 7 i 8 promień r okręgu wpisanego w ten trójkąt jest równy:",
      "options": [
        "√3",
        "2√3",
        "√3 / 2",
        "3√3 / 2"
      ],
      "correct": 0,
      "hint": "Oblicz pole ze wzoru Herona P = √(p(p−a)(p−b)(p−c)), a następnie użyj P = p · r.",
      "solution": "p = (5+7+8)/2 = 10. P = √(10·5·3·2) = √300 = 10√3. Zatem r = P / p = 10√3 / 10 = √3."
    },
    {
      "topic": "Twierdzenie o dwusiecznej",
      "question": "W trójkącie ABC boki mają długości AC = 6, BC = 9 oraz AB = 10. Dwusieczna kąta C dzieli bok AB na dwa odcinki. Długość krótszego z nich to:",
      "options": [
        "3",
        "4",
        "4,5",
        "5"
      ],
      "correct": 1,
      "hint": "Twierdzenie o dwusiecznej kąta wewnętrznego: x / y = AC / BC.",
      "solution": "x / (10 − x) = 6 / 9 = 2 / 3 ⇒ 3x = 20 − 2x ⇒ 5x = 20 ⇒ x = 4."
    }
  ],
  "15": [
    {
      "topic": "Okręgi i kąty",
      "question": "Kąt środkowy oparty na pewnym łuku okręgu ma miarę 110°. Kąt wpisany oparty na tym samym łuku ma miarę:",
      "options": [
        "55°",
        "70°",
        "110°",
        "220°"
      ],
      "correct": 0,
      "hint": "Kąt wpisany ma miarę równą połowie miary kąta środkowego opartego na tym samym łuku.",
      "solution": "α = 110° / 2 = 55°."
    },
    {
      "topic": "Czworokąt wpisany w okrąg",
      "question": "Czworokąt ABCD jest wpisany w okrąg. Kąt przy wierzchołku A ma miarę 74°. Miara kąta przy wierzchołku C wynosi:",
      "options": [
        "74°",
        "96°",
        "106°",
        "116°"
      ],
      "correct": 2,
      "hint": "W czworokącie wpisanym w okrąg sumy przeciwległych kątów wynoszą 180°.",
      "solution": "∠C = 180° − 74° = 106°."
    },
    {
      "topic": "Twierdzenie o siecznej i stycznej",
      "question": "Z punktu P leżącego poza okręgiem poprowadzono styczną PA (A — punkt styczności) oraz sieczną przecinającą okrąg w punktach B i C, gdzie PB = 4 i BC = 5. Długość odcinka PA wynosi:",
      "options": [
        "4",
        "5",
        "6",
        "9"
      ],
      "correct": 2,
      "hint": "Z twierdzenia o stycznej i siecznej: PA<sup>2</sup> = PB · PC.",
      "solution": "PC = PB + BC = 4 + 5 = 9. Zatem PA<sup>2</sup> = 4 · 9 = 36 ⇒ PA = 6."
    },
    {
      "topic": "Czworokąt opisany na okręgu",
      "question": "Trapez równoramienny o podstawach 4 i 16 jest opisany na okręgu. Pole tego trapezu wynosi:",
      "options": [
        "64",
        "80",
        "96",
        "100"
      ],
      "correct": 1,
      "hint": "W czworokącie opisanym na okręgu sumy przeciwległych boków są równe (2c = a + b), a wysokość h znajdziesz z tw. Pitagorasa.",
      "solution": "2c = 4 + 16 ⇒ ramię c = 10. Odcinek (16−4)/2 = 6, więc h = √(10<sup>2</sup> − 6<sup>2</sup>) = 8. Pole: P = (4+16)/2 · 8 = 80."
    }
  ],
  "16": [
    {
      "topic": "Geometria analityczna",
      "question": "Środkiem odcinka o końcach A = (−2, 5) oraz B = (6, −1) jest punkt:",
      "options": [
        "(2, 2)",
        "(4, 2)",
        "(2, 3)",
        "(4, 4)"
      ],
      "correct": 0,
      "hint": "Współrzędne środka to średnie arytmetyczne współrzędnych końców.",
      "solution": "S = ((−2+6)/2, (5+(−1))/2) = (4/2, 4/2) = (2, 2)."
    },
    {
      "topic": "Proste prostopadłe",
      "question": "Prosta przechodząca przez punkt (0, 3) i prostopadła do prostej y = 2x − 5 ma równanie:",
      "options": [
        "y = −2x + 3",
        "y = (1/2)x + 3",
        "y = −(1/2)x + 3",
        "y = 2x + 3"
      ],
      "correct": 2,
      "hint": "Warunek prostopadłości prostych: a<sub>1</sub> · a<sub>2</sub> = −1.",
      "solution": "a<sub>2</sub> = −1/2. Punkt (0, 3) wyznacza b = 3. Równanie: y = −(1/2)x + 3."
    },
    {
      "topic": "Odległość punktu od prostej",
      "question": "Odległość punktu P = (2, −1) od prostej o równaniu 3x − 4y + 5 = 0 wynosi:",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "correct": 1,
      "hint": "Wzór z tablic: d = |Ax<sub>0</sub> + By<sub>0</sub> + C| / √(A<sup>2</sup> + B<sup>2</sup>).",
      "solution": "d = |3·2 − 4·(−1) + 5| / √(3<sup>2</sup> + (−4)<sup>2</sup>) = |6 + 4 + 5| / 5 = 15 / 5 = 3."
    },
    {
      "topic": "Pole trójkąta z wektorów",
      "question": "Pole trójkąta o wierzchołkach A = (1, 1), B = (5, 2) i C = (3, 6) jest równe:",
      "options": [
        "7",
        "8",
        "9",
        "10"
      ],
      "correct": 2,
      "hint": "Wyznacz wektory AB i AC, a następnie zastosuj wzór P = (1/2)|det(AB, AC)|.",
      "solution": "AB = [4, 1], AC = [2, 5]. Pole P = (1/2)|4·5 − 1·2| = (1/2)|20 − 2| = 9."
    }
  ],
  "17": [
    {
      "topic": "Równanie okręgu",
      "question": "Okrąg o równaniu (x + 3)<sup>2</sup> + (y − 4)<sup>2</sup> = 25 ma środek S i promień r równe:",
      "options": [
        "S = (3, −4), r = 5",
        "S = (−3, 4), r = 5",
        "S = (−3, 4), r = 25",
        "S = (3, 4), r = 5"
      ],
      "correct": 1,
      "hint": "Postać kanoniczna: (x − a)<sup>2</sup> + (y − b)<sup>2</sup> = r<sup>2</sup>.",
      "solution": "a = −3, b = 4 oraz r = √25 = 5."
    },
    {
      "topic": "Symetria osiowa",
      "question": "Obrazem punktu P = (−4, 7) w symetrii względem osi OX jest punkt:",
      "options": [
        "(4, 7)",
        "(−4, −7)",
        "(4, −7)",
        "(7, −4)"
      ],
      "correct": 1,
      "hint": "Symetria względem osi OX zmienia znak drugiej współrzędnej (y).",
      "solution": "P' = (−4, −7)."
    },
    {
      "topic": "Równanie okręgu",
      "question": "Promień okręgu opisanego równaniem x<sup>2</sup> + y<sup>2</sup> − 6x + 8y = 0 wynosi:",
      "options": [
        "3",
        "4",
        "5",
        "10"
      ],
      "correct": 2,
      "hint": "Sprowadź równanie do postaci kanonicznej, dopełniając do kwadratów.",
      "solution": "(x − 3)<sup>2</sup> − 9 + (y + 4)<sup>2</sup> − 16 = 0 ⇒ (x − 3)<sup>2</sup> + (y + 4)<sup>2</sup> = 25. Zatem r = 5."
    },
    {
      "topic": "Wzajemne położenie okręgów",
      "question": "Okręgi o<sub>1</sub>: x<sup>2</sup> + y<sup>2</sup> = 9 oraz o<sub>2</sub>: (x − 5)<sup>2</sup> + y<sup>2</sup> = r<sup>2</sup> (r > 0) są styczne zewnętrznie. Ile wynosi r?",
      "options": [
        "2",
        "3",
        "5",
        "8"
      ],
      "correct": 0,
      "hint": "Dwa okręgi są styczne zewnętrznie, gdy odległość ich środków |S<sub>1</sub>S<sub>2</sub>| = r<sub>1</sub> + r<sub>2</sub>.",
      "solution": "S<sub>1</sub> = (0,0), r<sub>1</sub> = 3; S<sub>2</sub> = (5,0). Odległość |S<sub>1</sub>S<sub>2</sub>| = 5. Zatem 3 + r = 5 ⇒ r = 2."
    }
  ],
  "18": [
    {
      "topic": "Stereometria",
      "question": "Objętość sześcianu o przekątnej ściany równej 4√2 wynosi:",
      "options": [
        "16",
        "32",
        "64",
        "128"
      ],
      "correct": 2,
      "hint": "Przekątna kwadratu o boku a wynosi a√2.",
      "solution": "a√2 = 4√2 ⇒ a = 4. Objętość V = a<sup>3</sup> = 4<sup>3</sup> = 64."
    },
    {
      "topic": "Ostrosłupy",
      "question": "Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku 6, a wysokość ostrosłupa wynosi 5. Jego objętość to:",
      "options": [
        "30",
        "60",
        "90",
        "180"
      ],
      "correct": 1,
      "hint": "Wzór na objętość ostrosłupa: V = (1/3) · P<sub>p</sub> · H.",
      "solution": "P<sub>p</sub> = 6<sup>2</sup> = 36. V = (1/3) · 36 · 5 = 60."
    },
    {
      "topic": "Graniastosłupy",
      "question": "W graniastosłupie prawidłowym trójkątnym krawędź podstawy ma długość 4, a przekątna ściany bocznej tworzy z krawędzią podstawy kąt 60°. Objętość bryły wynosi:",
      "options": [
        "16",
        "24",
        "32",
        "48"
      ],
      "correct": 3,
      "hint": "Wyznacz wysokość H z trójkąta prostokątnego na ścianie bocznej (tg 60° = H / 4).",
      "solution": "H = 4√3. Pole podstawy P<sub>p</sub> = (4<sup>2</sup>√3)/4 = 4√3. Objętość V = 4√3 · 4√3 = 48."
    },
    {
      "topic": "Ostrosłupy – kąty",
      "question": "W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość 6, a kąt nachylenia ściany bocznej do podstawy wynosi 60°. Wysokość H tego ostrosłupa to:",
      "options": [
        "3",
        "3√2",
        "3√3",
        "6√3"
      ],
      "correct": 2,
      "hint": "Rozważ trójkąt prostokątny utworzony przez wysokość H, połowę boku podstawy (3) i wysokość ściany bocznej.",
      "solution": "tg 60° = H / 3 ⇒ √3 = H / 3 ⇒ H = 3√3."
    }
  ],
  "19": [
    {
      "topic": "Walec",
      "question": "Objętość walca o promieniu podstawy r = 3 i wysokości H = 5 jest równa:",
      "options": [
        "15π",
        "30π",
        "45π",
        "75π"
      ],
      "correct": 2,
      "hint": "Wzór na objętość walca: V = πr<sup>2</sup>H.",
      "solution": "V = π · 3<sup>2</sup> · 5 = 45π."
    },
    {
      "topic": "Stożek",
      "question": "Promień podstawy stożka wynosi 3, a jego wysokość 4. Pole powierzchni bocznej tego stożka to:",
      "options": [
        "12π",
        "15π",
        "20π",
        "24π"
      ],
      "correct": 1,
      "hint": "Oblicz tworzącą l z tw. Pitagorasa, a potem użyj P<sub>b</sub> = πrl.",
      "solution": "l = √(3<sup>2</sup> + 4<sup>2</sup>) = 5. P<sub>b</sub> = π · 3 · 5 = 15π."
    },
    {
      "topic": "Kula i walec",
      "question": "Kula o promieniu R jest wpisana w walec (styczna do obu podstaw i powierzchni bocznej). Stosunek objętości kuli do objętości walca wynosi:",
      "options": [
        "1 : 2",
        "2 : 3",
        "3 : 4",
        "1 : 3"
      ],
      "correct": 1,
      "hint": "Wysokość takiego walca wynosi H = 2R, a jego promień r = R.",
      "solution": "V<sub>kuli</sub> = (4/3)πR<sup>3</sup>, V<sub>walca</sub> = πR<sup>2</sup>(2R) = 2πR<sup>3</sup>. Stosunek: (4/3) / 2 = 2/3."
    },
    {
      "topic": "Stożek – siatka",
      "question": "Powierzchnia boczna stożka po rozwinięciu na płaszczyznę jest półkolem o promieniu 8. Promień podstawy r tego stożka wynosi:",
      "options": [
        "2",
        "4",
        "4√2",
        "8"
      ],
      "correct": 1,
      "hint": "Długość łuku półkola (πl) jest równa obwodowi podstawy stożka (2πr).",
      "solution": "2πr = π · 8 ⇒ r = 4."
    }
  ],
  "20": [
    {
      "topic": "Kombinatoryka",
      "question": "Ile jest wszystkich liczb dwucyfrowych o różnych cyfrach?",
      "options": [
        "72",
        "81",
        "90",
        "100"
      ],
      "correct": 1,
      "hint": "Pierwsza cyfra: 9 możliwości (1–9), druga cyfra: 9 możliwości (0–9 bez użytej pierwszej).",
      "solution": "Z reguły mnożenia: 9 · 9 = 81."
    },
    {
      "topic": "Kombinatoryka",
      "question": "Na ile sposobów można wybrać 2-osobową delegację z grupy 6 uczniów?",
      "options": [
        "12",
        "15",
        "30",
        "36"
      ],
      "correct": 1,
      "hint": "Kolejność nie ma znaczenia — użyj kombinacji C(6, 2) = 6! / (2! · 4!).",
      "solution": "(6 · 5) / 2 = 15 sposobów."
    },
    {
      "topic": "Kombinatoryka",
      "question": "Ile jest wszystkich liczb czterocyfrowych parzystych, w których zapisie występują wyłącznie cyfry 1, 2, 3, 4, 5 (cyfry mogą się powtarzać)?",
      "options": [
        "125",
        "250",
        "375",
        "625"
      ],
      "correct": 1,
      "hint": "Ostatnia cyfra musi być parzysta (2 lub 4 — 2 wybory), a każda z pierwszych trzech może być dowolną z 5 cyfr.",
      "solution": "5 · 5 · 5 · 2 = 250 liczb."
    },
    {
      "topic": "Dwumian Newtona",
      "question": "Współczynnik przy x<sup>3</sup> w rozwinięciu dwumianu (x + 2)<sup>5</sup> jest równy:",
      "options": [
        "10",
        "20",
        "40",
        "80"
      ],
      "correct": 2,
      "hint": "Wyraz z x<sup>3</sup> to C(5, 2) · x<sup>3</sup> · 2<sup>2</sup>.",
      "solution": "C(5, 2) · 4 = 10 · 4 = 40."
    }
  ],
  "21": [
    {
      "topic": "Prawdopodobieństwo",
      "question": "Rzucamy raz symetryczną sześcienną kostką do gry. Prawdopodobieństwo wyrzucenia liczby podzielnej przez 3 wynosi:",
      "options": [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      "correct": 1,
      "hint": "Liczby podzielne przez 3 na kostce to 3 oraz 6.",
      "solution": "P(A) = 2 / 6 = 1/3."
    },
    {
      "topic": "Prawdopodobieństwo",
      "question": "Rzucamy dwa razy symetryczną kostką. Prawdopodobieństwo otrzymania sumy oczek równej 9 wynosi:",
      "options": [
        "1/12",
        "1/9",
        "1/6",
        "5/36"
      ],
      "correct": 1,
      "hint": "Wypisz pary dające sumę 9: (3,6), (4,5), (5,4), (6,3). Wszystkich par jest 36.",
      "solution": "P(A) = 4 / 36 = 1/9."
    },
    {
      "topic": "Prawdopodobieństwo warunkowe",
      "question": "Wiadomo, że P(A) = 0,5, P(B) = 0,4 oraz P(A ∪ B) = 0,7. Ile wynosi prawdopodobieństwo warunkowe P(A | B)?",
      "options": [
        "0,2",
        "0,4",
        "0,5",
        "0,6"
      ],
      "correct": 2,
      "hint": "Najpierw wyznacz P(A ∩ B) = P(A) + P(B) − P(A ∪ B), a potem P(A | B) = P(A ∩ B) / P(B).",
      "solution": "P(A ∩ B) = 0,5 + 0,4 − 0,7 = 0,2. Zatem P(A | B) = 0,2 / 0,4 = 0,5."
    },
    {
      "topic": "Schemat Bernoulliego",
      "question": "Rzucamy 4 razy symetryczną monetą. Prawdopodobieństwo wyrzucenia dokładnie trzech orłów wynosi:",
      "options": [
        "1/8",
        "1/4",
        "3/8",
        "1/2"
      ],
      "correct": 1,
      "hint": "Użyj wzoru Bernoulliego: P<sub>4</sub>(3) = C(4, 3) · (1/2)<sup>3</sup> · (1/2)<sup>1</sup>.",
      "solution": "C(4, 3) · (1/2)<sup>4</sup> = 4 / 16 = 1/4."
    }
  ],
  "22": [
    {
      "topic": "Statystyka",
      "question": "Mediana zestawu liczb: 2, 7, 3, 10, 5 wynosi:",
      "options": [
        "3",
        "5",
        "5,4",
        "7"
      ],
      "correct": 1,
      "hint": "Najpierw uporządkuj liczby rosnąco, a potem wybierz środkową.",
      "solution": "Po uporządkowaniu: 2, 3, 5, 7, 10. Środkowa wartość (mediana) to 5."
    },
    {
      "topic": "Statystyka",
      "question": "Średnia arytmetyczna pięciu liczb wynosi 12. Gdy dodamy szóstą liczbę, średnia wzrośnie do 14. Jaka jest szósta liczba?",
      "options": [
        "16",
        "20",
        "24",
        "26"
      ],
      "correct": 2,
      "hint": "Porównaj sumę pięciu liczb (5 · 12) z sumą sześciu liczb (6 · 14).",
      "solution": "Suma 5 liczb: 60. Suma 6 liczb: 84. Szósta liczba: 84 − 60 = 24."
    },
    {
      "topic": "Statystyka – wariancja",
      "question": "Odchylenie standardowe zestawu liczb {2, 4, 6, 8} jest równe:",
      "options": [
        "√5",
        "2",
        "2,5",
        "5"
      ],
      "correct": 0,
      "hint": "Średnia wynosi 5. Oblicz średnią z kwadratów odchyleń od 5 (wariancję), a potem wyciągnij pierwiastek.",
      "solution": "σ<sup>2</sup> = ((−3)<sup>2</sup> + (−1)<sup>2</sup> + 1<sup>2</sup> + 3<sup>2</sup>) / 4 = 20 / 4 = 5. Stąd σ = √5."
    },
    {
      "topic": "Średnia ważona",
      "question": "W klasie średnia ocen dziewcząt (12 osób) wyniosła 4,5, a chłopców (8 osób) wyniosła 3,5. Średnia ocen całej klasy to:",
      "options": [
        "4,0",
        "4,1",
        "4,2",
        "4,25"
      ],
      "correct": 1,
      "hint": "Oblicz średnią ważoną: (12 · 4,5 + 8 · 3,5) / (12 + 8).",
      "solution": "(54 + 28) / 20 = 82 / 20 = 4,1."
    }
  ],
  "23": [
    {
      "topic": "Optymalizacja",
      "question": "Dwie liczby dodatnie mają sumę równą 20. Maksymalna wartość ich iloczynu wynosi:",
      "options": [
        "64",
        "96",
        "99",
        "100"
      ],
      "correct": 3,
      "hint": "Zapisz iloczyn jako funkcję kwadratową P(x) = x(20 − x) = −x<sup>2</sup> + 20x i znajdź wierzchołek.",
      "solution": "Wierzchołek dla x = 10: P(10) = 10 · 10 = 100."
    },
    {
      "topic": "Optymalizacja",
      "question": "Prostokątny ogródek o obwodzie 24 m ma największe możliwe pole, gdy jego boki wynoszą:",
      "options": [
        "4 m i 8 m",
        "5 m i 7 m",
        "6 m i 6 m",
        "3 m i 9 m"
      ],
      "correct": 2,
      "hint": "Dla ustalonego obwodu spośród wszystkich prostokątów największe pole ma kwadrat.",
      "solution": "2a + 2b = 24 ⇒ b = 12 − a. Pole P(a) = a(12 − a) osiąga maksimum dla a = 6, więc b = 6."
    },
    {
      "topic": "Rachunek różniczkowy",
      "question": "Współczynnik kierunkowy stycznej do wykresu funkcji f(x) = x<sup>3</sup> − 4x + 1 w punkcie o odciętej x<sub>0</sub> = 2 wynosi:",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "correct": 1,
      "hint": "Współczynnik kierunkowy stycznej w punkcie x<sub>0</sub> to wartość pochodnej f'(x<sub>0</sub>).",
      "solution": "f'(x) = 3x<sup>2</sup> − 4. Zatem f'(2) = 3·4 − 4 = 8."
    },
    {
      "topic": "Ekstrema funkcji",
      "question": "Funkcja f(x) = x<sup>3</sup> − 3x<sup>2</sup> − 9x + 5 osiąga maksimum lokalne dla argumentu:",
      "options": [
        "x = −1",
        "x = 1",
        "x = 3",
        "x = −3"
      ],
      "correct": 0,
      "hint": "Wyznacz miejsca zerowe pochodnej f'(x) = 0 i zbadaj zmianę znaku z + na −.",
      "solution": "f'(x) = 3x<sup>2</sup> − 6x − 9 = 3(x + 1)(x − 3). Pochodna zmienia znak z + na − w x = −1 (maksimum lokalne)."
    }
  ],
  "24": [
    {
      "topic": "Wigilijny Mix Maturalny",
      "question": "Mikołaj zapakował 24 prezenty. 1/3 z nich jest dla uczniów klasy 4A, a 25% pozostałych dla klasy 4B. Ile prezentów zostało dla innych klas?",
      "options": [
        "8",
        "10",
        "12",
        "14"
      ],
      "correct": 2,
      "hint": "Oblicz najpierw ile zostało po odjęciu prezentów dla 4A, a potem odejmij 25% tej reszty.",
      "solution": "Dla 4A: 24/3 = 8, zostaje 16. Dla 4B: 25% z 16 = 4. Zostaje: 16 − 4 = 12 prezentów."
    },
    {
      "topic": "Wigilijny Mix Maturalny",
      "question": "Bombka choinkowa w kształcie kuli ma pole powierzchni równe 36π cm<sup>2</sup>. Jej objętość wynosi:",
      "options": [
        "18π cm<sup>3</sup>",
        "27π cm<sup>3</sup>",
        "36π cm<sup>3</sup>",
        "54π cm<sup>3</sup>"
      ],
      "correct": 2,
      "hint": "Ze wzoru P = 4πR<sup>2</sup> wyznacz promień R, a potem oblicz V = (4/3)πR<sup>3</sup>.",
      "solution": "4πR<sup>2</sup> = 36π ⇒ R<sup>2</sup> = 9 ⇒ R = 3. V = (4/3)π · 27 = 36π cm<sup>3</sup>."
    },
    {
      "topic": "Wigilijny Mix Maturalny",
      "question": "Na choince wisi 6 bombek czerwonych i 4 złote. Losujemy jednocześnie 2 bombki. Prawdopodobieństwo, że obie są tego samego koloru, wynosi:",
      "options": [
        "7/15",
        "8/15",
        "1/3",
        "2/5"
      ],
      "correct": 0,
      "hint": "Oblicz liczbę par (2 czerwone lub 2 złote) i podziel przez C(10, 2) = 45.",
      "solution": "C(6,2) + C(4,2) = 15 + 6 = 21. P(A) = 21 / 45 = 7/15."
    },
    {
      "topic": "Wigilijny Finał Mistrza",
      "question": "Świąteczna funkcja f(x) = (x<sup>2</sup> + 1) / x dla x > 0 osiąga najmniejszą wartość równą:",
      "options": [
        "1",
        "√2",
        "2",
        "4"
      ],
      "correct": 2,
      "hint": "Zapisz f(x) = x + 1/x i użyj nierówności między średnią arytmetyczną a geometryczną (lub pochodnej).",
      "solution": "Z nierówności AM-GM: x + 1/x ≥ 2√(x · 1/x) = 2 (równość zachodzi dla x = 1). Minimum wynosi 2."
    }
  ]
};
