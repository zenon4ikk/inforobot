const svg = {
  vars: `<svg viewBox="0 0 420 130">
    <rect x="20" y="25" width="110" height="75" rx="12" fill="#1e1b4b" stroke="#818cf8" stroke-width="2"/>
    <text x="75" y="55" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">a = 15</text>
    <text x="75" y="80" text-anchor="middle" fill="#a5b4fc" font-size="11">Ячейка памяти</text>
    <path d="M140 62 L185 62" stroke="#38bdf8" stroke-width="2.5"/>
    <polygon points="188,62 178,56 178,68" fill="#38bdf8"/>
    <rect x="198" y="25" width="200" height="75" rx="12" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/>
    <text x="298" y="55" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">print(a + 5) → 20</text>
    <text x="298" y="80" text-anchor="middle" fill="#7dd3fc" font-size="11">Экран компьютера</text>
  </svg>`,

  branch: `<svg viewBox="0 0 420 140">
    <polygon points="210,10 290,48 210,86 130,48" fill="#2e1065" stroke="#c084fc" stroke-width="2"/>
    <text x="210" y="52" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">x &gt; 0 ?</text>
    <polyline points="130,48 75,48 75,95" fill="none" stroke="#34d399" stroke-width="2"/>
    <polyline points="290,48 345,48 345,95" fill="none" stroke="#f43f5e" stroke-width="2"/>
    <rect x="20" y="95" width="110" height="32" rx="8" fill="#064e3b" stroke="#34d399"/>
    <text x="75" y="115" text-anchor="middle" fill="#34d399" font-size="12" font-weight="bold">Да (if)</text>
    <rect x="290" y="95" width="110" height="32" rx="8" fill="#4c0519" stroke="#f43f5e"/>
    <text x="345" y="115" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="bold">Нет (else)</text>
  </svg>`,

  turtle: `<svg viewBox="0 0 420 135">
    <rect x="30" y="20" width="70" height="70" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2.5"/>
    <text x="65" y="112" text-anchor="middle" fill="#7dd3fc" font-size="11">forward / right</text>
    <circle cx="210" cy="55" r="35" fill="#064e3b" stroke="#10b981" stroke-width="2.5"/>
    <text x="210" y="112" text-anchor="middle" fill="#6ee7b7" font-size="11">circle(35)</text>
    <polygon points="315,90 355,20 395,90" fill="#4c0519" stroke="#f43f5e" stroke-width="2.5"/>
    <text x="355" y="112" text-anchor="middle" fill="#fda4af" font-size="11">begin_fill()</text>
  </svg>`,

  coords: `<svg viewBox="0 0 420 140">
    <line x1="30" y1="70" x2="390" y2="70" stroke="#475569" stroke-width="1.5"/>
    <line x1="210" y1="12" x2="210" y2="128" stroke="#475569" stroke-width="1.5"/>
    <text x="220" y="24" fill="#94a3b8" font-size="11">+Y (Вверх)</text>
    <text x="340" y="62" fill="#94a3b8" font-size="11">+X (Вправо)</text>
    <line x1="210" y1="70" x2="300" y2="32" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,4"/>
    <circle cx="300" cy="32" r="6" fill="#f43f5e"/>
    <rect x="255" y="8" width="95" height="20" rx="5" fill="#1e293b"/>
    <text x="302" y="22" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">goto(90, 40)</text>
  </svg>`,
  sensors: `<svg viewBox="0 0 420 135">
    <rect x="196" y="10" width="28" height="100" rx="4" fill="#f8fafc"/>
    <rect x="130" y="35" width="48" height="48" rx="10" fill="#1e1b4b" stroke="#818cf8" stroke-width="2"/>
    <circle cx="154" cy="59" r="7" fill="#f43f5e"/>
    <text x="154" y="100" text-anchor="middle" fill="#a5b4fc" font-size="11">S1 (Левый)</text>
    <rect x="242" y="35" width="48" height="48" rx="10" fill="#1e1b4b" stroke="#818cf8" stroke-width="2"/>
    <circle cx="266" cy="59" r="7" fill="#f43f5e"/>
    <text x="266" y="100" text-anchor="middle" fill="#a5b4fc" font-size="11">S2 (Правый)</text>
    <text x="210" y="126" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">Ошибка err = S1 - S2</text>
  </svg>`,

  cross: `<svg viewBox="0 0 420 135">
    <rect x="196" y="10" width="28" height="115" fill="#f8fafc"/>
    <rect x="90" y="54" width="240" height="26" fill="#f8fafc"/>
    <circle cx="170" cy="67" r="8" fill="#07090f" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="250" cy="67" r="8" fill="#07090f" stroke="#38bdf8" stroke-width="2.5"/>
    <text x="210" y="30" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="bold">Оба датчика на чёрном: S1 &lt; grey и S2 &lt; grey</text>
  </svg>`,

  gears: `<svg viewBox="0 0 420 135">
    <circle cx="150" cy="60" r="24" fill="#451a03" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5,3"/>
    <circle cx="150" cy="60" r="6" fill="#fbbf24"/>
    <text x="150" y="115" text-anchor="middle" fill="#fbbf24" font-size="11">z1 (Ведущая)</text>
    <circle cx="245" cy="60" r="42" fill="#064e3b" stroke="#10b981" stroke-width="2.5" stroke-dasharray="7,4"/>
    <circle cx="245" cy="60" r="8" fill="#10b981"/>
    <text x="245" y="118" text-anchor="middle" fill="#34d399" font-size="11">z2 (Ведомая) • i = z2 / z1</text>
  </svg>`,

  maze: `<svg viewBox="0 0 420 135">
    <polyline points="90,115 90,18 330,18 330,115" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="195" y1="115" x2="195" y2="62" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="128" y="62" width="32" height="32" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/>
    <line x1="144" y1="62" x2="144" y2="26" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="160" y1="78" x2="190" y2="78" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3"/>
    <text x="132" y="42" fill="#7dd3fc" font-size="11">S1</text>
    <text x="168" y="72" fill="#7dd3fc" font-size="11">S2</text>
    <text x="262" y="72" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="bold">Правило правой руки</text>
  </svg>`,
  bStart: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#eab308" stroke="#fef08a" stroke-width="2"/><rect x="168" y="23" width="24" height="44" rx="10" fill="#18181b"/><circle cx="180" cy="35" r="6" fill="#22c55e"/><circle cx="180" cy="53" r="6" fill="#3f3f46"/><text x="180" y="96" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="bold">Зелёный / Красный светофор</text></svg>`,
  bFunc: `<svg viewBox="0 0 360 110"><rect x="145" y="15" width="70" height="60" rx="12" fill="#eab308" stroke="#fef08a" stroke-width="2"/><text x="180" y="53" text-anchor="middle" fill="#18181b" font-size="24" font-weight="bold" font-style="italic">f=</text><text x="180" y="96" text-anchor="middle" fill="#fde047" font-size="12" font-weight="bold">Блок «Выражение» (Формулы)</text></svg>`,
  bIf: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#eab308" stroke="#fef08a" stroke-width="2"/><text x="180" y="53" text-anchor="middle" fill="#18181b" font-size="22" font-weight="bold">IF</text><text x="180" y="96" text-anchor="middle" fill="#fde047" font-size="12" font-weight="bold">Блок «Условие» (Если — Иначе)</text></svg>`,
  bWhile: `<svg viewBox="0 0 360 110"><rect x="140" y="15" width="80" height="60" rx="12" fill="#eab308" stroke="#fef08a" stroke-width="2"/><text x="180" y="51" text-anchor="middle" fill="#18181b" font-size="16" font-weight="bold">WHILE</text><text x="180" y="96" text-anchor="middle" fill="#fde047" font-size="12" font-weight="bold">Циклы WHILE и FOR</text></svg>`,
  bSub: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#eab308" stroke="#fef08a" stroke-width="2"/><rect x="162" y="27" width="36" height="36" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><text x="180" y="96" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="bold">Блок «Подпрограмма»</text></svg>`,
  bMotFwd: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#6b21a8" stroke="#c084fc" stroke-width="2"/><circle cx="180" cy="40" r="14" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-dasharray="6 3"/><path d="M162 63 L198 63" stroke="#22c55e" stroke-width="4"/><text x="180" y="96" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="bold">Моторы вперёд / назад</text></svg>`,
  bMotStop: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#6b21a8" stroke="#c084fc" stroke-width="2"/><circle cx="180" cy="45" r="18" fill="#ef4444"/><text x="180" y="50" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">STOP</text><text x="180" y="96" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="bold">Моторы стоп и Сброс энкодера</text></svg>`,
  bTimer: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#ea580c" stroke="#fdba74" stroke-width="2"/><circle cx="180" cy="45" r="17" fill="#f8fafc"/><path d="M180 45 L180 33 M180 45 L189 45" stroke="#0f172a" stroke-width="2.5"/><text x="180" y="96" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="bold">Таймер и Блоки «Ждать»</text></svg>`,
  bAbc: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="60" rx="12" fill="#15803d" stroke="#86efac" stroke-width="2"/><text x="180" y="52" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">ABC</text><text x="180" y="96" text-anchor="middle" fill="#86efac" font-size="12" font-weight="bold">Экран (ABC) и Звук</text></svg>`,
  sDist: `<svg viewBox="0 0 360 110"><rect x="135" y="20" width="90" height="45" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><circle cx="160" cy="42" r="11" fill="#090d16" stroke="#ef4444" stroke-width="2.5"/><circle cx="200" cy="42" r="11" fill="#090d16" stroke="#ef4444" stroke-width="2.5"/><path d="M235 30 Q250 42 235 55" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="180" y="94" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="bold">Ультразвуковой датчик расстояния</text></svg>`,
  sLight: `<svg viewBox="0 0 360 110"><rect x="150" y="15" width="60" height="48" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/><polygon points="180,63 162,84 198,84" fill="rgba(239,68,68,0.45)"/><text x="180" y="102" text-anchor="middle" fill="#fde047" font-size="12" font-weight="bold">Датчик Света и Датчик Цвета</text></svg>`,
  sTouch: `<svg viewBox="0 0 360 110"><rect x="150" y="20" width="60" height="50" rx="8" fill="#1e293b" stroke="#c084fc" stroke-width="2"/><rect x="132" y="34" width="18" height="22" rx="4" fill="#ef4444"/><text x="180" y="96" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="bold">Датчик Касания и Гиродатчик</text></svg>`
};

const topics = [
  {
    cat: "info", tag: "Информатика • Основы Python",
    title: "1. Переменные, ввод чисел и остаток от деления",
    visual: svg.vars,
    short: "Как научить программу спрашивать числа, считать и находить последнюю цифру.",
    theory: "Переменная — это подписанная коробка, куда компьютер кладёт число.\n\n1. Чтобы спросить число с клавиатуры, пишут: a = int(input()). Без слова int компьютер подумает, что это просто текст, и не сможет складывать.\n2. Обычное деление / даёт дробь (17 / 5 = 3.4). А в задачах часто нужны два хитрых знака:\n   • // (деление нацело) — отбрасывает всё после запятой: 17 // 5 = 3.\n   • % (остаток от деления) — показывает, что осталось: 17 % 5 = 2.\n\nЛайфхак: если любое число разделить с остатком на 10 (x % 10), ты всегда получишь его последнюю цифру!",
    code: "a = int(input('Первое число: '))\nb = int(input('Второе число: '))\nprint('Сумма:', a + b)\nprint('Целая часть:', a // b)\nprint('Остаток:', a % b)"
  },
  {
    cat: "info", tag: "Информатика • Условия",
    title: "2. Ветвление: если — иначе (if / elif / else)",
    visual: svg.branch,
    short: "Как заставить программу выбирать действие в зависимости от ситуации.",
    theory: "Ветвление — это развилка на дороге. Компьютер проверяет условие и идёт только по одной ветке:\n\n• if (если) — первая проверка. В конце строки обязательно ставится двоеточие (:), а команды внутри пишутся с отступом (4 пробела или клавиша Tab).\n• elif (иначе если) — запасная проверка, если первая не подошла.\n• else (иначе) — срабатывает во всех остальных случаях.\n\nВажно: чтобы проверить, равны ли два числа, пиши двойное равно == (одно равно = только кладёт значение в переменную).",
    code: "x = int(input('Введи число: '))\nif x > 0:\n    print('Число больше нуля')\nelif x < 0:\n    print('Число меньше нуля')\nelse:\n    print('Это ровно ноль')"
  },
  {
    cat: "info", tag: "Информатика • Циклы",
    title: "3. Цикл повторений: for i in range()",
    visual: svg.vars,
    short: "Как не писать одну и ту же команду 100 раз подряд.",
    theory: "Цикл for — это конвейер, который повторяет одни и те же команды нужное количество раз.\n\n• for i in range(5): — повторит всё, что написано с отступом ниже, ровно 5 раз.\n• for i in range(1, 11): — переменная i по очереди станет 1, 2, 3... и так до 10 (последнее число 11 не включается!).\n\nЭто главный инструмент для рисования многоугольников в Черепашке и подсчёта суммы чисел.",
    code: "s = 0\nfor i in range(1, 11):\n    s = s + i\nprint('Сумма чисел от 1 до 10:', s)"
  },
  {
    cat: "info", tag: "Информатика • Черепашка",
    title: "4. Черепашка (turtle): рисование фигур и заливка",
    visual: svg.turtle,
    short: "Команды движения, поворотов на нужный угол и закрашивание фигур.",
    theory: "Модуль turtle (Черепашка) позволяет рисовать кодом. Представь робота с маркером на бумаге:\n\n• t.forward(100) — пройти вперёд 100 шагов.\n• t.right(90) / t.left(90) — повернуться направо или налево на 90 градусов.\n• Секрет любого многоугольника с n углами: в цикле на n шагов делай forward(длина) и поворот на угол 360 / n.\n• Чтобы закрасить фигуру: перед рисованием включи t.begin_fill(), а в конце закрой t.end_fill().",
    code: "import turtle as t\nt.speed(5); t.width(3)\nt.fillcolor('cyan')\nt.begin_fill()\nfor i in range(4):\n    t.forward(100)\n    t.right(90)\nt.end_fill()\nt.circle(50)"
  },
  {
    cat: "info", tag: "Информатика • Координаты",
    title: "5. Перенос пера по координатам: goto(x, y)",
    visual: svg.coords,
    short: "Как перепрыгнуть в любое место экрана без лишней полосы.",
    theory: "Центр экрана Черепашки — это поле в клеточку с центром в точке (0, 0). Первое число X двигает вправо или влево, второе число Y — вверх или вниз.\n\nЧтобы перенести её «по воздуху» без следа:\n1. t.penup() — поднять маркер от бумаги.\n2. t.goto(x, y) — перелететь в нужную точку.\n3. t.pendown() — снова опустить маркер и рисовать новую фигуру!",
    code: "import turtle as t\nt.penup()\nt.goto(-100, 60)\nt.pendown()\nt.fillcolor('yellow')\nt.begin_fill()\nt.circle(45)\nt.end_fill()"
  },
  {
    cat: "info", tag: "Информатика • Функции",
    title: "6. Свои команды в Черепашке: функции (def)",
    visual: svg.turtle,
    short: "Как создать свою кнопку для рисования целого объекта в любом месте.",
    theory: "Если нужно нарисовать 10 одинаковых звёзд или домиков в разных местах экрана, создай свою команду через def!\n\nВ скобках укажи параметры: (x, y, c, a) — куда лететь, каким цветом закрасить и какого размера сделать.",
    code: "import turtle as t\ndef kv(x, y, c, a):\n    t.penup(); t.goto(x, y); t.pendown()\n    t.fillcolor(c); t.begin_fill()\n    for i in range(4):\n        t.forward(a); t.right(90)\n    t.end_fill()\n\nkv(-80, 40, 'lime', 70)"
  },
  {
    cat: "robot", tag: "Робототехника • Датчики",
    title: "7. Датчики TRIK / EV3 и граница серого (grey)",
    visual: svg.sensors,
    short: "Какие числа выдают датчики Света, Цвета и Расстояния и как считать grey.",
    theory: "В TRIK Studio датчики подключаются в порты 1–4 (в формулах sensor1..sensor4), а левый и правый моторы — в порты B и C.\n\n• Датчик СВЕТ: измеряет яркость от 0 (абсолютно чёрный) до 99 (ярко-белый). Чтобы робот видел границу линии, находим середину (порог серого): grey = (white + black) / 2.\n• Датчик ЦВЕТ: возвращает точный номер цвета: 1 — чёрный, 2 — синий, 3 — зелёный, 4 — жёлтый, 5 — красный, 6 — белый. В условии IF обязательно ставим двойное равно: sensor1 == 5.",
    code: "white = 85\nblack = 15\ngrey = (white + black) / 2  # получится 50"
  },
  {
    cat: "robot", tag: "Робототехника • Линия",
    title: "8. Пропорциональный регулятор (П-регулятор)",
    visual: svg.sensors,
    short: "Как робот плавно и быстро едет по линии без дёрганий.",
    theory: "П-регулятор работает умно: чем сильнее робот съехал с линии, тем сильнее он подруливает обратно.\n\n• Если датчика два (линия между ними), ошибка равна их разнице: err = sensor1 - sensor2.\n• Если датчик один (едем по краю линии), ошибка: err = sensor1 - grey.\n• Умножаем ошибку на коэффициент резкости k (обычно 1.2–2): u = k * err.\n• Одному мотору добавляем u (v + u), у другого отнимаем (v - u).",
    code: "err = sensor1 - sensor2\nu = k * err\nМотор B: v + u\nМотор C: v - u"
  },
  {
    cat: "robot", tag: "Робототехника • Перекрёстки",
    title: "9. Подсчёт перекрёстков (по сбросу флага) и действия",
    visual: svg.cross,
    short: "Как считать перекрёстки без ошибок, вводить число X и поворачивать.",
    theory: "Перекрёсток — это место, где оба датчика одновременно наехали на чёрную линию: sensor1 < grey and sensor2 < grey.\n\nРешение против двойного счёта — переменная-флаг (flag):\n• Пока робот едет по белому полю, flag = 1 (флажок поднят).\n• Как только оба датчика увидели чёрный перекрёсток, прибавляем flag к счётчику (count = count + flag) и сразу опускаем флажок (flag = 0).",
    code: "Если (sensor1 < grey and sensor2 < grey):\n    count = count + flag\n    flag = 0\nИначе:\n    flag = 1"
  },
  {
    cat: "robot", tag: "Робототехника • Соревнования",
    title: "10. Сумо, Кегельринг и Танцующий робот",
    visual: svg.sensors,
    short: "Готовые алгоритмы для школьных соревнований из твоих презентаций.",
    theory: "1. СУМО: Ждём нажатия датчика касания (sensor1 == 1) → пауза 3 сек → в цикле проверяем ультразвук: если врага не видно (sensor2 > 30), крутимся на месте (B: 40, C: -40); как только увидели врага — таран вперёд на скорости 100!\n2. КЕГЕЛЬРИНГ: Цикл FOR на 8 банок → едем вперёд до чёрной границы круга (sensor1 == 1) → стоп, сдаём назад в центр и поворачиваем.\n3. ТАНЦУЮЩИЙ РОБОТ: Цепочка из 6 блоков IF проверяет цвет под датчиком (1..6) и вызывает нужную подпрограмму движения.",
    code: "Если sensor2 > 30:\n    Мотор B = 40; Мотор C = -40  // ищем соперника\nИначе:\n    Мотор B = 100; Мотор C = 100 // выталкиваем!"
  },
  {
    cat: "robot", tag: "Робототехника • Механика",
    title: "11. Рычаги (1, 2, 3 рода) и Зубчатые передачи",
    visual: svg.gears,
    short: "Как увеличить силу робота с помощью шестерёнок и рычагов.",
    theory: "Передаточное отношение i = z2 / z1 (делим число зубьев ведомой шестерни на число зубьев ведущей на моторе).\n\n• Если маленькая шестерня крутит большую (i > 1) — робот едет медленнее, но становится сильнее.\n• Паразитная шестерня (стоит посередине) не меняет передаточное отношение, но меняет направление вращения колеса на противоположное.\n• Рычаги: 1 род — опора посередине (качели, ножницы); 2 род — груз посередине (тачка); 3 род — сила приложена посередине (рука человека, подъём кузова самосвала).",
    code: "i = z2 / z1\nПравило равновесия рычага: F1 * L1 = F2 * L2"
  },
  {
    cat: "robot", tag: "Робототехника • Одометрия",
    title: "12. Расчёт пути в см и точного поворота по энкодеру",
    visual: svg.coords,
    short: "Как проехать ровно нужное количество клеток и повернуться на 90°.",
    theory: "В TRIK Studio стандартное колесо имеет диаметр dk = 5.6 см, ширина колеи dr = 14 см, а одна клетка поля равна 17.5 см.\n\n• За один оборот (360°) колесо проходит путь C = π * dk (примерно 17.58 см).\n• Чтобы проехать ровно S сантиметров, мотор должен повернуться на угол: angle = (S / (pi * dk)) * 360.\n• Чтобы сделать танковый поворот на gr градусов (моторы B: 30, C: -30), ждём по энкодеру угол: angle2 = (dr / dk) * gr.",
    code: "dk = 5.6; dr = 14\nangle = (S / (pi * dk)) * 360\nangle2 = (dr / dk) * gr"
  },
  {
    cat: "robot", tag: "Робототехника • Лабиринт",
    title: "13. Лабиринт (Правило правой руки) и Гиродатчик",
    visual: svg.maze,
    short: "Как выйти из любого лабиринта и не сбиться с курса.",
    theory: "Для лабиринта ставим два датчика расстояния: sensor1 смотрит вперёд, sensor2 — направо. Датчик цвета sensor3 ищет красную клетку финиша (код 5).\n\nАлгоритм «Правило правой руки» в цикле (пока sensor3 != 5):\n1. Если справа пусто (sensor2 > 25) → поворачиваем направо на 90° и проезжаем 1 клетку вперёд.\n2. Иначе если спереди пусто (sensor1 > 25) → едем 1 клетку вперёд.\n3. Иначе (тупик) → поворачиваем налево на 90°.",
    code: "Пока sensor3 != 5:\n  Если sensor2 > 25: Направо -> Вперёд\n  Иначе если sensor1 > 25: Вперёд\n  Иначе: Налево"
  },
  {
    cat: "robot", tag: "Робототехника • Олимпиада",
    title: "14. Инверсная линия и Массивы (Олимпиада ЦПМ)",
    visual: svg.cross,
    short: "Езда по белой линии на чёрном фоне и запоминание маршрута в массив.",
    theory: "1. ИНВЕРСНАЯ ЛИНИЯ: Когда трасса меняет цвет с чёрного на белый, оба датчика видят чёрный фон (sensor1 < grey и sensor2 < grey). Программа просто меняет знак коррекции u на противоположный.\n\n2. МАССИВЫ (colors): В задаче ЦПМ робот едет мимо 10 цветных кубиков и записывает их в память: colors[i] = sensor3. Доехав до финиша, он разворачивается на 180° и читает массив с конца (от i = 9 до 0 с шагом i = i - 1), возвращаясь на старт!",
    code: "colors = {}\ncolors[i] = sensor3  // записали цвет кубика\n// Обратный путь: от i = 9 до 0 (i = i - 1)"
  },
  {
    cat: "explain", tag: "Блоки TRIK Studio • Старт и Финиш",
    title: "15. Зелёный светофор (Начало) и Красный светофор (Конец)",
    visual: svg.bStart,
    short: "Обязательные блоки, с которых начинается и которыми заканчивается любая схема.",
    theory: "• ЗЕЛЁНЫЙ СВЕТОФОР (Начало): точка запуска программы. Робот начинает выполнять команды строго от этого блока по стрелкам.\n• КРАСНЫЙ СВЕТОФОР (Конец): завершает работу программы или возвращает робота из подпрограммы обратно в главную схему.",
    code: "Правило: Любая схема начинается с Зелёного светофора и приходит в Красный."
  },
  {
    cat: "explain", tag: "Блоки TRIK Studio • Математика",
    title: "16. Жёлтый блок «f=» (Выражение)",
    visual: svg.bFunc,
    short: "Главный блок для создания переменных, формул и расчётов.",
    theory: "Внутри жёлтого блока «f=» мы создаём переменные и пишем любые формулы (v = 50; grey = (white + black) / 2). Чтобы написать несколько формул на новой строчке, нажми Shift + Enter.",
    code: "Пример внутри f=:\nv = 40; k = 1.2; count = 0"
  },
  {
    cat: "explain", tag: "Блоки TRIK Studio • Ветвление и Циклы",
    title: "17. Блоки «IF» (Условие), «WHILE», «FOR» и «Подпрограмма»",
    visual: svg.bIf,
    short: "Как робот принимает решения, повторяет действия и вызывает подпрограммы.",
    theory: "• IF (Условие): имеет две ветки — «истина» (Да) и «ложь» (Нет). В конце обе ветки соединяют в «Конец условия».\n• WHILE: повторяет «тело цикла», пока условие истинно (например, count < 5).\n• FOR: повторяет действия строго заданное число раз (например, Итераций: 8).\n• ПОДПРОГРАММА: упаковывает большой кусок схемы в один квадрат.",
    code: "Знаки в IF / WHILE: == (равно) | != (не равно) | < | > | and | or"
  },
  {
    cat: "explain", tag: "Блоки TRIK Studio • Моторы",
    title: "18. Фиолетовые блоки Моторов и Сброс энкодера",
    visual: svg.bMotFwd,
    short: "Моторы вперёд/назад, Моторы стоп и Сброс показаний энкодера.",
    theory: "• МОТОРЫ ВПЕРЁД / НАЗАД: подаёт мощность (от -100 до 100) на порты (обычно B, C) и СРАЗУ передаёт ход дальше. После него всегда ставят «Таймер» или «Ждать»!\n• МОТОРЫ СТОП (красная ладонь): резко тормозит моторы.\n• СБРОС ЭНКОДЕРА (0↻): обнуляет счётчик оборотов колеса перед замером пути.",
    code: "Порты колёс: B, C | Порты клешни: A, D"
  },
  {
    cat: "explain", tag: "Блоки TRIK Studio • Ожидание и Экран",
    title: "19. Оранжевый «Таймер», «Ждать», Зелёный «ABC» и «Звук»",
    visual: svg.bTimer,
    short: "Пауза в миллисекундах, ожидание датчика, вывод текста на экран и гудок.",
    theory: "• ТАЙМЕР (часы): ждёт время в миллисекундах (1000 мс = 1 секунда), пока моторы крутятся.\n• ЖДАТЬ ЭНКОДЕР / ДАТЧИК: держит программу, пока датчик не покажет нужное число.\n• ЗЕЛЁНЫЙ БЛОК «ABC»: печатает текст на экране. Чтобы вывелось число из переменной, поставь галочку «Вычислять = истина»!\n• СИРЕНЕВЫЙ ЗВУК: издаёт гудок.",
    code: "Вывод переменной в ABC: Текст: 'Счёт: '..count (галочка Вычислять)"
  },
  {
    cat: "explain", tag: "Датчики робота • Дистанция",
    title: "20. Ультразвуковой датчик расстояния (Сонар)",
    visual: svg.sDist,
    short: "Измеряет расстояние до стен и препятствий в сантиметрах (0–255 см).",
    theory: "Посылает ультразвуковую волну, ловит эхо от стены и вычисляет дистанцию в сантиметрах. Подключается в любой порт 1–4 (sensor1..sensor4). Применяется в лабиринте (sensor1 > 25) и Сумо.",
    code: "Если sensor1 < 20:  // стена ближе 20 см -> Стоп"
  },
  {
    cat: "explain", tag: "Датчики робота • Яркость и Цвет",
    title: "21. Датчик освещённости (СВЕТ) и Датчик Цвета (ЦВЕТ)",
    visual: svg.sLight,
    short: "Отличие чёрного от белого (0–99) и распознавание кодов цветов (1–6).",
    theory: "• Режим СВЕТ: выдаёт яркость от 0 (чёрный) до 99 (белый). Середина: grey = (white + black) / 2.\n• Режим ЦВЕТ: выдаёт код цвета: 1-Чёрный, 2-Синий, 3-Зелёный, 4-Жёлтый, 5-Красный, 6-Белый. Проверяется через двойное равно: sensor1 == 5.",
    code: "Свет: 0..99 | Цвет: 1-Чёрн, 2-Син, 3-Зел, 4-Жёлт, 5-Красн, 6-Бел"
  },
  {
    cat: "explain", tag: "Датчики робота • Кнопка и Угол",
    title: "22. Датчик касания (Кнопка) и Гиродатчик (Угол)",
    visual: svg.sTouch,
    short: "Нажатие кнопки (0 или 1) и точный угол поворота в градусах.",
    theory: "• ДАТЧИК КАСАНИЯ: кнопка с красным крестиком. Выдаёт 0 (отпущена) или 1 (нажата: sensor1 == 1).\n• ГИРОДАТЧИК: измеряет угол поворота робота в градусах. Позволяет поворачиваться строго на 90° без проскальзывания колёс.",
    code: "Касание: sensor1 == 1 | Гиродатчик: угол в градусах"
  }
];
const contentArea = document.getElementById("contentArea");
const settingsArea = document.getElementById("settingsArea");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("topicModal");
const modalBody = document.getElementById("modalBody");
let currentCat = "all";

const root = document.documentElement;
const pickAccent = document.getElementById("pickAccent");
const pickAccent2 = document.getElementById("pickAccent2");
const pickBg = document.getElementById("pickBg");
const pickFont = document.getElementById("pickFont");

function applyColors() {
  root.style.setProperty("--accent", pickAccent.value);
  root.style.setProperty("--accent-2", pickAccent2.value);
  root.style.setProperty("--bg", pickBg.value);
  root.style.setProperty("--base-font", pickFont.value);
}
[pickAccent, pickAccent2, pickBg, pickFont].forEach(el => { if (el) el.oninput = applyColors; });

const resetBtn = document.getElementById("resetThemeBtn");
if (resetBtn) {
  resetBtn.onclick = () => {
    pickAccent.value = "#6366f1"; pickAccent2.value = "#38bdf8";
    pickBg.value = "#07090f"; pickFont.value = "15px"; applyColors();
  };
}

function renderCards() {
  if (currentCat === "settings") {
    contentArea.classList.add("hidden"); settingsArea.classList.remove("hidden"); return;
  }
  settingsArea.classList.add("hidden"); contentArea.classList.remove("hidden");
  const q = searchInput.value.toLowerCase();
  const filtered = topics.filter(t => (currentCat === "all" || t.cat === currentCat) &&
    (t.title + t.short + t.theory + t.code).toLowerCase().includes(q));

  contentArea.innerHTML = "";
  filtered.forEach(t => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<span class="pill">${t.tag}</span><h3>${t.title}</h3>${t.visual ? `<div class="visual-box">${t.visual}</div>` : ""}<p>${t.short}</p><div class="open-hint">Нажми, чтобы открыть крупным планом →</div>`;
    card.onclick = () => openTopic(t);
    contentArea.appendChild(card);
  });
}
function openTopic(t) {
  const isPython = t.cat === "info";
  modalBody.innerHTML = `
    <span class="pill">${t.tag}</span>
    <h2>${t.title}</h2>
    ${t.visual ? `<div class="visual-box">${t.visual}</div>` : ""}
    <div class="theory-box">${t.theory}</div>
    <div class="code-block" id="mCode"></div>
    ${isPython ? '<button class="btn sec" id="mCopy">📋 Скопировать код Python</button>' : ""}
  `;
  document.getElementById("mCode").textContent = t.code;
  if (isPython) {
    document.getElementById("mCopy").onclick = (e) => {
      navigator.clipboard.writeText(t.code);
      e.target.textContent = "Скопировано ✓";
    };
  }
  modal.classList.remove("hidden");
}

document.getElementById("closeModal").onclick = () => modal.classList.add("hidden");
modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };

document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    renderCards();
  };
});
searchInput.oninput = renderCards;
renderCards();
