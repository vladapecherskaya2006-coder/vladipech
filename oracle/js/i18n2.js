/* UI strings for the extended sections (all 4 languages). Content falls back to EN for DE/UK. */
window.SECTIONS = [
 // id, icon, group
 ['home', '池', 0], ['chat', '明', 0],
 ['chinese', '命', 1], ['natal', '星', 1], ['matrix', '數', 1],
 ['tarot', '牌', 2], ['runes', '符', 2], ['oracle', '易', 2],
 ['dreams', '夢', 3], ['ts', '道', 3], ['med', '靜', 3], ['aff', '願', 3], ['witch', '巫', 3], ['minerals', '石', 3]
];
window.UI2 = {
ru: {
 groups: ['Пруд', 'Ты', 'Гадание', 'Путь'],
 sec: { home: ['Пруд', 'Главная'], chat: ['Мин Синь', 'Личный помощник'], chinese: ['Китай', 'Животное, стихия, Ба Цзы'], natal: ['Натал', 'Натальная карта'], matrix: ['Матрица', 'Матрица судьбы'], tarot: ['Таро', 'Карта дня и расклад'], runes: ['Руны', 'Старший Футарк'], oracle: ['Оракул', 'И-Цзин Koi'], dreams: ['Сонник', 'Толкование снов'], ts: ['Трансерфинг', 'Практики Зеланда'], med: ['Медитации', 'Слушать, засыпать, дышать'], aff: ['Аффирмации', 'Слова-намерения'], witch: ['Ведьма', 'Советы и ритуалы'], minerals: ['Минералы', 'Камни и их силы'] },
 homeTitle2: 'Всё о тебе — в одном пруду', moonNow: 'Луна сейчас', moonIn: 'в знаке', cardToday: 'Карта дня', runeToday: 'Руна дня', affToday: 'Аффирмация дня',
 draw: 'Вытянуть', cast: 'Бросить руны', again: 'Ещё раз', reversed: 'перевёрнута', advice: 'Совет', noRev: 'не переворачивается',
 interpret: 'Растолковать сон', dreamPh: 'Опиши сон: где ты был(а), кто был рядом, что происходило и что ты чувствовал(а)…', symbols: 'Символы твоего сна', logic: 'Логика', askYou: 'Спроси себя', feelKey: 'Ключ — чувство', overall: 'Общий смысл', action: 'Что сделать (по Кехо)', principles: 'Принципы толкования', recurring: 'Этот сон повторяется', dreamAction: 'Перед сном скажи себе: «Сегодня я пойму, что хочет сказать мне этот сон». Утром запиши первое, что вспомнишь. Если сон повторяется — значит, послание ещё не услышано; когда поймёшь его и сделаешь шаг наяву, сон уйдёт.', dreamSum: 'Главные темы: {list}. Сон говорит о тебе и твоём нынешнем состоянии — это не предсказание, а подсказка подсознания.', history: 'Мои сны',
 steps: 'Шаги', when: 'Когда применять', book: 'Источник', need: 'Понадобится', time: 'Время', note: 'Традиция',
 start: 'Начать', stop: 'Стоп', inhale: 'Вдох', hold: 'Пауза', exhale: 'Выдох', min: 'мин', voice: 'Озвучивать шаги', sound: 'Звук пруда', done: 'Практика завершена. Побудь в тишине ещё немного.',
 next: 'Следующая', readAloud: 'Прочитать вслух', fav: 'В избранное', favs: 'Избранное', repeat: 'Повторено', all: 'Все',
 formula: 'Формула', mohs: 'Твёрдость (Моос)', color: 'Цвет', origin: 'Месторождения', lore: 'Традиция', use: 'Для чего', care: 'Факт и уход', search: 'Поиск камня…',
 matrixCalc: 'Рассчитать', plus: 'В плюсе', minus: 'В минусе', moneyL: 'Деньги', loveL: 'Отношения', matrixMain: 'Главные энергии', purposes: 'Предназначения',
 send: 'Отправить', photo: 'Фото', aiOn: 'ИИ подключён', aiOff: 'Офлайн-режим', topic: 'Тема',
 contentNote: '', sourcesTitle: 'Источники', birthNeeded: 'Для этого раздела нужна дата рождения.'
},
en: {
 groups: ['Pond', 'You', 'Divination', 'Path'],
 sec: { home: ['Pond', 'Home'], chat: ['Ming Xin', 'Personal guide'], chinese: ['Chinese', 'Animal, element, BaZi'], natal: ['Natal', 'Natal chart'], matrix: ['Matrix', 'Destiny Matrix'], tarot: ['Tarot', 'Daily card & spread'], runes: ['Runes', 'Elder Futhark'], oracle: ['Oracle', 'Koi I Ching'], dreams: ['Dreams', 'Dream interpretation'], ts: ['Transurfing', 'Zeland\'s practices'], med: ['Meditation', 'Listen, sleep, breathe'], aff: ['Affirmations', 'Words of intention'], witch: ['Witch', 'Tips & rituals'], minerals: ['Minerals', 'Stones & their powers'] },
 homeTitle2: 'Everything about you — in one pond', moonNow: 'Moon now', moonIn: 'in', cardToday: 'Card of the day', runeToday: 'Rune of the day', affToday: 'Affirmation of the day',
 draw: 'Draw', cast: 'Cast runes', again: 'Again', reversed: 'reversed', advice: 'Advice', noRev: 'not reversible',
 interpret: 'Interpret dream', dreamPh: 'Describe your dream: where you were, who was there, what happened and what you felt…', symbols: 'Symbols in your dream', logic: 'Logic', askYou: 'Ask yourself', feelKey: 'Key — the feeling', overall: 'Overall meaning', action: 'What to do (per Kehoe)', principles: 'Principles of interpretation', recurring: 'This dream recurs', dreamAction: 'Before sleep tell yourself: "Tonight I will understand what this dream is telling me." In the morning write down the first thing you remember. If a dream recurs, its message hasn\'t been heard yet; once you understand it and take a step in waking life, the dream will go.', dreamSum: 'Main themes: {list}. The dream is about you and your current state — not a prediction, but a hint from your subconscious.', history: 'My dreams',
 steps: 'Steps', when: 'When to use', book: 'Source', need: 'You\'ll need', time: 'Timing', note: 'Tradition',
 start: 'Start', stop: 'Stop', inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale', min: 'min', voice: 'Read steps aloud', sound: 'Pond sound', done: 'Practice complete. Stay in the silence a little longer.',
 next: 'Next', readAloud: 'Read aloud', fav: 'Favourite', favs: 'Favourites', repeat: 'Repeated', all: 'All',
 formula: 'Formula', mohs: 'Hardness (Mohs)', color: 'Colour', origin: 'Deposits', lore: 'Tradition', use: 'Used for', care: 'Fact & care', search: 'Search a stone…',
 matrixCalc: 'Calculate', plus: 'In balance', minus: 'Out of balance', moneyL: 'Money', loveL: 'Relationships', matrixMain: 'Main energies', purposes: 'Purposes',
 send: 'Send', photo: 'Photo', aiOn: 'AI connected', aiOff: 'Offline mode', topic: 'Topic',
 contentNote: '', sourcesTitle: 'Sources', birthNeeded: 'This section needs your birth date.'
},
de: {
 groups: ['Teich', 'Du', 'Orakel', 'Weg'],
 sec: { home: ['Teich', 'Start'], chat: ['Ming Xin', 'Persönliche Begleiterin'], chinese: ['China', 'Tier, Element, BaZi'], natal: ['Radix', 'Geburtshoroskop'], matrix: ['Matrix', 'Schicksalsmatrix'], tarot: ['Tarot', 'Tageskarte & Legung'], runes: ['Runen', 'Älteres Futhark'], oracle: ['Orakel', 'Koi-I-Ging'], dreams: ['Träume', 'Traumdeutung'], ts: ['Transurfing', 'Zelands Praktiken'], med: ['Meditation', 'Hören, schlafen, atmen'], aff: ['Affirmationen', 'Worte der Absicht'], witch: ['Hexe', 'Tipps & Rituale'], minerals: ['Mineralien', 'Steine & ihre Kräfte'] },
 homeTitle2: 'Alles über dich — in einem Teich', moonNow: 'Mond jetzt', moonIn: 'in', cardToday: 'Tageskarte', runeToday: 'Rune des Tages', affToday: 'Affirmation des Tages',
 draw: 'Ziehen', cast: 'Runen werfen', again: 'Nochmal', reversed: 'umgekehrt', advice: 'Rat', noRev: 'nicht umkehrbar',
 interpret: 'Traum deuten', dreamPh: 'Beschreibe deinen Traum: wo du warst, wer da war, was geschah und was du gefühlt hast…', symbols: 'Symbole deines Traums', logic: 'Logik', askYou: 'Frag dich', feelKey: 'Schlüssel — das Gefühl', overall: 'Gesamtbedeutung', action: 'Was tun (nach Kehoe)', principles: 'Prinzipien der Deutung', recurring: 'Dieser Traum wiederholt sich', dreamAction: 'Sag dir vor dem Schlafen: „Heute verstehe ich, was mir dieser Traum sagen will.“ Schreib morgens das Erste auf, woran du dich erinnerst. Wiederholt sich ein Traum, ist seine Botschaft noch nicht gehört; wenn du sie verstehst und im Wachleben einen Schritt machst, verschwindet er.', dreamSum: 'Hauptthemen: {list}. Der Traum handelt von dir und deinem jetzigen Zustand — keine Vorhersage, sondern ein Hinweis des Unterbewusstseins.', history: 'Meine Träume',
 steps: 'Schritte', when: 'Wann anwenden', book: 'Quelle', need: 'Du brauchst', time: 'Zeitpunkt', note: 'Tradition',
 start: 'Start', stop: 'Stopp', inhale: 'Einatmen', hold: 'Halten', exhale: 'Ausatmen', min: 'Min', voice: 'Schritte vorlesen', sound: 'Teichklang', done: 'Übung beendet. Bleib noch einen Moment in der Stille.',
 next: 'Weiter', readAloud: 'Vorlesen', fav: 'Favorit', favs: 'Favoriten', repeat: 'Wiederholt', all: 'Alle',
 formula: 'Formel', mohs: 'Härte (Mohs)', color: 'Farbe', origin: 'Vorkommen', lore: 'Tradition', use: 'Wofür', care: 'Fakt & Pflege', search: 'Stein suchen…',
 matrixCalc: 'Berechnen', plus: 'Im Gleichgewicht', minus: 'Aus dem Gleichgewicht', moneyL: 'Geld', loveL: 'Beziehungen', matrixMain: 'Hauptenergien', purposes: 'Bestimmungen',
 send: 'Senden', photo: 'Foto', aiOn: 'KI verbunden', aiOff: 'Offline-Modus', topic: 'Thema',
 contentNote: 'Die Inhalte dieses Bereichs sind vorerst auf Englisch — die deutsche Fassung folgt.', sourcesTitle: 'Quellen', birthNeeded: 'Für diesen Bereich brauchst du dein Geburtsdatum.'
},
uk: {
 groups: ['Ставок', 'Ти', 'Ворожіння', 'Шлях'],
 sec: { home: ['Ставок', 'Головна'], chat: ['Мін Сінь', 'Особистий помічник'], chinese: ['Китай', 'Тварина, стихія, Ба Цзи'], natal: ['Натал', 'Натальна карта'], matrix: ['Матриця', 'Матриця долі'], tarot: ['Таро', 'Карта дня і розклад'], runes: ['Руни', 'Старший Футарк'], oracle: ['Оракул', 'І-Цзин Koi'], dreams: ['Сонник', 'Тлумачення снів'], ts: ['Трансерфінг', 'Практики Зеланда'], med: ['Медитації', 'Слухати, засинати, дихати'], aff: ['Афірмації', 'Слова-наміри'], witch: ['Відьма', 'Поради й ритуали'], minerals: ['Мінерали', 'Камені та їхня сила'] },
 homeTitle2: 'Усе про тебе — в одному ставку', moonNow: 'Місяць зараз', moonIn: 'у знаку', cardToday: 'Карта дня', runeToday: 'Руна дня', affToday: 'Афірмація дня',
 draw: 'Витягнути', cast: 'Кинути руни', again: 'Ще раз', reversed: 'перевернута', advice: 'Порада', noRev: 'не перевертається',
 interpret: 'Розтлумачити сон', dreamPh: 'Опиши сон: де ти був(ла), хто був поруч, що відбувалося і що ти відчував(ла)…', symbols: 'Символи твого сну', logic: 'Логіка', askYou: 'Запитай себе', feelKey: 'Ключ — почуття', overall: 'Загальний зміст', action: 'Що зробити (за Кехо)', principles: 'Принципи тлумачення', recurring: 'Цей сон повторюється', dreamAction: 'Перед сном скажи собі: «Сьогодні я зрозумію, що хоче сказати мені цей сон». Уранці запиши перше, що згадаєш. Якщо сон повторюється — послання ще не почуте; коли зрозумієш його і зробиш крок наяву, сон піде.', dreamSum: 'Головні теми: {list}. Сон про тебе і твій нинішній стан — це не передбачення, а підказка підсвідомості.', history: 'Мої сни',
 steps: 'Кроки', when: 'Коли застосовувати', book: 'Джерело', need: 'Знадобиться', time: 'Час', note: 'Традиція',
 start: 'Почати', stop: 'Стоп', inhale: 'Вдих', hold: 'Пауза', exhale: 'Видих', min: 'хв', voice: 'Озвучувати кроки', sound: 'Звук ставка', done: 'Практику завершено. Побудь у тиші ще трохи.',
 next: 'Наступна', readAloud: 'Прочитати вголос', fav: 'В обране', favs: 'Обране', repeat: 'Повторено', all: 'Усі',
 formula: 'Формула', mohs: 'Твердість (Моос)', color: 'Колір', origin: 'Родовища', lore: 'Традиція', use: 'Для чого', care: 'Факт і догляд', search: 'Пошук каменю…',
 matrixCalc: 'Розрахувати', plus: 'У плюсі', minus: 'У мінусі', moneyL: 'Гроші', loveL: 'Стосунки', matrixMain: 'Головні енергії', purposes: 'Призначення',
 send: 'Надіслати', photo: 'Фото', aiOn: 'ШІ підключено', aiOff: 'Офлайн-режим', topic: 'Тема',
 contentNote: 'Тексти цього розділу поки англійською — українська версія буде згодом.', sourcesTitle: 'Джерела', birthNeeded: 'Для цього розділу потрібна дата народження.'
}
};
window.UI2.de.chat = {
 name: 'Ming Xin',
 welcome: 'Hallo. Ich bin Ming Xin, 明心 — „das klare Herz“.\n\nIch bin deine persönliche Begleiterin in diesem stillen Teich: Astrologie und BaZi, Schicksalsmatrix, Tarot und Runen, Träume, Transurfing-Praktiken und Meditation.\n\nIch bin hier, um dir Klarheit zu schenken: zu sehen, was geschieht, zu verstehen, woher es kommt, und den nächsten behutsamen Schritt zu wählen.\n\nErzähl mir, was dir auf dem Herzen liegt, oder wähle unten ein Thema. Du kannst auch ein Foto schicken — eine Legung, eine Handfläche, einen Kristall oder ein Zeichen, das dir aufgefallen ist.',
 topics: { general: 'Jede Frage', dream: 'Träume', tarot: 'Tarot', runes: 'Runen', iching: 'I Ging', love: 'Liebe & Beziehung', money: 'Geld & Arbeit', feel: 'Gefühle', chart: 'Mein Horoskop', ts: 'Transurfing' },
 placeholder: 'Schreib Ming Xin…',
 offlineNote: 'Offline-Modus: Ich antworte aus dem Wissen der App. Freies Gespräch mit KI und Fotodeutung gibt es in der Version mit KI.',
 thinking: 'Ming Xin blickt in den Teich…',
 clear: 'Neues Gespräch'
};
window.UI2.uk.chat = {
 name: 'Мін Сінь',
 welcome: 'Вітаю. Я — Мін Сінь, 明心, що означає «ясне серце».\n\nЯ твій особистий провідник у цьому тихому ставку: астрологія і Ба Цзи, матриця долі, Таро й руни, сни, практики Трансерфінгу та медитації.\n\nЯ тут, щоб допомогти тобі внести ясність: побачити, що відбувається, зрозуміти, звідки це прийшло, і обрати наступний дбайливий крок.\n\nРозкажи, що в тебе на серці, або обери тему нижче. Можеш надіслати фото — розкладу, долоні, кристала чи знаку, який тебе зачепив.',
 topics: { general: 'Будь-яке питання', dream: 'Сонник', tarot: 'Таро', runes: 'Руни', iching: 'І-Цзин', love: 'Кохання і стосунки', money: 'Гроші й робота', feel: 'Емоції й почуття', chart: 'Моя карта', ts: 'Трансерфінг' },
 placeholder: 'Напиши Мін Сінь…',
 offlineNote: 'Офлайн-режим: відповідаю на основі знань застосунку. Вільна розмова з ШІ та розбір фото працюють у версії з підключеним ШІ.',
 thinking: 'Мін Сінь дивиться у ставок…',
 clear: 'Нова розмова'
};
window.UI2.de.moonPhases = ['Neumond', 'Zunehmende Sichel', 'Erstes Viertel', 'Zunehmender Mond', 'Vollmond', 'Abnehmender Mond', 'Letztes Viertel', 'Abnehmende Sichel'];
window.UI2.de.moonAdvice = ['Zeit für Absichten und neue Wünsche.', 'Säe Samen: beginne kleine Dinge.', 'Handle, überwinde Widerstand.', 'Zeit der Anziehung: Geld, Liebe, Wachstum.', 'Höhepunkt der Energie: Dankbarkeit, Bilanz, Fülle-Rituale.', 'Lass Überflüssiges los, gib, vergib.', 'Reinigung und Ordnung.', 'Ruhe, Stille, Vorbereitung auf den neuen Zyklus.'];
window.UI2.uk.moonPhases = ['Молодик', 'Молодий серп', 'Перша чверть', 'Зростаючий Місяць', 'Повня', 'Спадний Місяць', 'Остання чверть', 'Старий серп'];
window.UI2.uk.moonAdvice = ['Час намірів і нових бажань.', 'Сій зерна: починай маленькі справи.', 'Дій, долай опір.', 'Час притягання: гроші, кохання, зростання.', 'Пік енергії: вдячність, підсумки, ритуали достатку.', 'Відпускай зайве, віддавай, прощай.', 'Очищення і наведення ладу.', 'Відпочинок, тиша, підготовка до нового циклу.'];
Object.assign(window.UI2.ru, { nowFits: 'Сейчас подходит', otherPhases: 'Практики других фаз', phaseG: { new: 'Новолуние', wax: 'Растущая Луна', full: 'Полнолуние', wane: 'Убывающая Луна', any: 'В любую фазу' }, nextPhase: 'Следующая смена фазы' });
Object.assign(window.UI2.en, { nowFits: 'Right for now', otherPhases: 'Practices for other phases', phaseG: { new: 'New Moon', wax: 'Waxing Moon', full: 'Full Moon', wane: 'Waning Moon', any: 'Any phase' }, nextPhase: 'Next phase change' });
Object.assign(window.UI2.de, { nowFits: 'Passt jetzt', otherPhases: 'Praktiken anderer Phasen', phaseG: { new: 'Neumond', wax: 'Zunehmender Mond', full: 'Vollmond', wane: 'Abnehmender Mond', any: 'Jede Phase' }, nextPhase: 'Nächster Phasenwechsel' });
Object.assign(window.UI2.uk, { nowFits: 'Підходить зараз', otherPhases: 'Практики інших фаз', phaseG: { new: 'Молодик', wax: 'Зростаючий Місяць', full: 'Повня', wane: 'Спадний Місяць', any: 'Будь-яка фаза' }, nextPhase: 'Наступна зміна фази' });
Object.assign(window.UI2.ru, { datePh: 'ДД.ММ.ГГГГ', dateHint: 'Например: 14.03.1995 — можно писать просто цифрами, точки появятся сами. Годы с 1000 по 2100.', precNote: 'Для дат до 1800 или после 2050 года положения планет рассчитываются приблизительно (точность — около градуса). Матрица, Ба Цзы и Таро работают для любых дат.' });
Object.assign(window.UI2.en, { datePh: 'DD.MM.YYYY', dateHint: 'For example: 14.03.1995 — you can just type the digits, the dots appear by themselves. Years 1000–2100.', precNote: 'For dates before 1800 or after 2050 planetary positions are approximate (about one degree). The matrix, BaZi and tarot work for any date.' });
Object.assign(window.UI2.de, { datePh: 'TT.MM.JJJJ', dateHint: 'Zum Beispiel: 14.03.1995 — einfach Ziffern tippen, die Punkte erscheinen automatisch. Jahre 1000–2100.', precNote: 'Für Daten vor 1800 oder nach 2050 sind die Planetenpositionen nur näherungsweise (etwa ein Grad). Matrix, BaZi und Tarot funktionieren für jedes Datum.' });
Object.assign(window.UI2.uk, { datePh: 'ДД.ММ.РРРР', dateHint: 'Наприклад: 14.03.1995 — можна писати просто цифри, крапки з’являться самі. Роки з 1000 по 2100.', precNote: 'Для дат до 1800 або після 2050 року положення планет розраховуються приблизно (точність — близько градуса). Матриця, Ба Цзи і Таро працюють для будь-яких дат.' });
window.UI2.ru.onb = { skip: 'Пропустить', next: 'Далее', start: 'Начать',
 slides: [['锦鲤', 'Добро пожаловать в Koi Oracle', 'Тихий пруд, где восточная мудрость встречается с западной астрологией. Всё о тебе — в одном месте.'], ['命', 'Твоя карта судьбы', 'Китайский гороскоп и Ба Цзы, точная натальная карта и матрица судьбы — с понятным разбором и ответами на твои вопросы.'], ['牌', 'Таро, руны и оракул', 'Карта дня, расклады до 6 карт, руны Старшего Футарка и И-Цзин — с подробными трактовками, как на консультации.'], ['明', 'Мин Синь и практики', 'Личный помощник, сонник, трансерфинг, медитации для сна, частоты, аффирмации и советы ведьмы по фазам Луны.']],
 formTitle: 'Создай свой профиль', formLead: 'Так приложение будет обращаться к тебе лично.', name: 'Имя', namePh: 'Как тебя зовут?', email: 'E-mail', emailPh: 'you@example.com',
 consent: 'Я согласна(ен), что мои данные хранятся на этом устройстве для работы приложения.', enter: 'Войти в пруд', errName: 'Напиши своё имя.', errEmail: 'Проверь e-mail.', errConsent: 'Нужно согласие на хранение данных.',
 privacy: 'Сейчас данные хранятся только на твоём устройстве и никуда не отправляются.', hello: 'Привет, {name}', profile: 'Профиль', edit: 'Сохранить', logout: 'Выйти', close: 'Закрыть', resetAll: 'Удалить все мои данные', confirmReset: 'Удалить имя, e-mail, данные рождения, сны и избранное с этого устройства?' };
window.UI2.en.onb = { skip: 'Skip', next: 'Next', start: 'Start',
 slides: [['锦鲤', 'Welcome to Koi Oracle', 'A quiet pond where Eastern wisdom meets Western astrology. Everything about you — in one place.'], ['命', 'Your chart of destiny', 'Chinese astrology and BaZi, an exact natal chart and the Destiny Matrix — with clear readings and answers to your questions.'], ['牌', 'Tarot, runes and the oracle', 'Card of the day, spreads of up to 6 cards, Elder Futhark runes and the I Ching — with detailed readings, like a consultation.'], ['明', 'Ming Xin and practices', 'A personal guide, dream book, Transurfing, sleep meditations, frequencies, affirmations and moon-phase witch tips.']],
 formTitle: 'Create your profile', formLead: 'So the app can speak to you personally.', name: 'Name', namePh: 'What\'s your name?', email: 'E-mail', emailPh: 'you@example.com',
 consent: 'I agree that my data is stored on this device for the app to work.', enter: 'Enter the pond', errName: 'Please enter your name.', errEmail: 'Please check your e-mail.', errConsent: 'Consent to store data is required.',
 privacy: 'For now your data stays only on your device and is not sent anywhere.', hello: 'Hello, {name}', profile: 'Profile', edit: 'Save', logout: 'Log out', close: 'Close', resetAll: 'Delete all my data', confirmReset: 'Delete your name, e-mail, birth data, dreams and favourites from this device?' };
window.UI2.de.onb = { skip: 'Überspringen', next: 'Weiter', start: 'Los',
 slides: [['锦鲤', 'Willkommen bei Koi Oracle', 'Ein stiller Teich, in dem östliche Weisheit auf westliche Astrologie trifft. Alles über dich — an einem Ort.'], ['命', 'Deine Schicksalskarte', 'Chinesische Astrologie und BaZi, ein genaues Geburtshoroskop und die Schicksalsmatrix — klar erklärt, mit Antworten auf deine Fragen.'], ['牌', 'Tarot, Runen und Orakel', 'Tageskarte, Legungen mit bis zu 6 Karten, Runen und I Ging — mit ausführlichen Deutungen wie bei einer Beratung.'], ['明', 'Ming Xin und Praktiken', 'Persönliche Begleiterin, Traumdeutung, Transurfing, Schlafmeditationen, Frequenzen, Affirmationen und Hexentipps nach Mondphase.']],
 formTitle: 'Erstelle dein Profil', formLead: 'So kann dich die App persönlich ansprechen.', name: 'Name', namePh: 'Wie heißt du?', email: 'E-Mail', emailPh: 'du@beispiel.at',
 consent: 'Ich stimme zu, dass meine Daten für die App auf diesem Gerät gespeichert werden.', enter: 'In den Teich', errName: 'Bitte gib deinen Namen ein.', errEmail: 'Bitte prüfe deine E-Mail.', errConsent: 'Die Zustimmung ist erforderlich.',
 privacy: 'Deine Daten bleiben vorerst nur auf deinem Gerät und werden nirgendwohin gesendet.', hello: 'Hallo, {name}', profile: 'Profil', edit: 'Speichern', logout: 'Abmelden', close: 'Schließen', resetAll: 'Alle meine Daten löschen', confirmReset: 'Name, E-Mail, Geburtsdaten, Träume und Favoriten von diesem Gerät löschen?' };
window.UI2.uk.onb = { skip: 'Пропустити', next: 'Далі', start: 'Почати',
 slides: [['锦鲤', 'Ласкаво просимо до Koi Oracle', 'Тихий ставок, де східна мудрість зустрічається із західною астрологією. Усе про тебе — в одному місці.'], ['命', 'Твоя карта долі', 'Китайський гороскоп і Ба Цзи, точна натальна карта й матриця долі — зі зрозумілим розбором і відповідями на твої питання.'], ['牌', 'Таро, руни й оракул', 'Карта дня, розклади до 6 карт, руни і І-Цзин — з докладними тлумаченнями, як на консультації.'], ['明', 'Мін Сінь і практики', 'Особистий помічник, сонник, трансерфінг, медитації для сну, частоти, афірмації та поради відьми за фазами Місяця.']],
 formTitle: 'Створи свій профіль', formLead: 'Так застосунок звертатиметься до тебе особисто.', name: 'Ім’я', namePh: 'Як тебе звати?', email: 'E-mail', emailPh: 'you@example.com',
 consent: 'Я погоджуюся, що мої дані зберігаються на цьому пристрої для роботи застосунку.', enter: 'Увійти у ставок', errName: 'Напиши своє ім’я.', errEmail: 'Перевір e-mail.', errConsent: 'Потрібна згода на зберігання даних.',
 privacy: 'Наразі дані зберігаються лише на твоєму пристрої й нікуди не надсилаються.', hello: 'Привіт, {name}', profile: 'Профіль', edit: 'Зберегти', logout: 'Вийти', close: 'Закрити', resetAll: 'Видалити всі мої дані', confirmReset: 'Видалити ім’я, e-mail, дані народження, сни й обране з цього пристрою?' };
Object.assign(window.UI2.ru, { loadingCities: 'Загружаю все города…', noCity: 'Город не найден — попробуй написать по-английски или введи координаты.', loading: 'Загрузка…' });
Object.assign(window.UI2.en, { loadingCities: 'Loading all cities…', noCity: 'City not found — try another spelling or enter coordinates.', loading: 'Loading…' });
Object.assign(window.UI2.de, { loadingCities: 'Alle Städte werden geladen…', noCity: 'Stadt nicht gefunden — versuche eine andere Schreibweise oder gib Koordinaten ein.', loading: 'Lädt…' });
Object.assign(window.UI2.uk, { loadingCities: 'Завантажую всі міста…', noCity: 'Місто не знайдено — спробуй написати англійською або введи координати.', loading: 'Завантаження…' });
