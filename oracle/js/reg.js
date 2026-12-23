/* Koi Oracle — registration: language & region, about you (live zodiac), e-mail with a 6-digit code, welcome.
   E-mails (code + welcome) are built here in the user's language and sent with EmailJS (window.KOI_EMAIL in welcome.js).
   Without EmailJS keys the app runs in test mode and shows the code on screen. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem('koi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('koi:' + k, JSON.stringify(v)); } catch (e) { } };
  const APP_URL = 'https://vladapecherskaya2006-coder.github.io/vladipech/oracle/';
  const LANGS = [['en', 'English', 'Language'], ['ru', 'Русский', 'Язык'], ['de', 'Deutsch', 'Sprache'], ['uk', 'Українська', 'Мова'], ['es', 'Español', 'Idioma'], ['it', 'Italiano', 'Lingua']];
  const lang = () => { const l = (window.__koi && window.__koi.lang) || (document.documentElement.lang || 'en').slice(0, 2); return R[l] ? l : 'en'; };

  /* ---------- texts ---------- */
  const R = {
    es: {
      langTitle: 'Elige tu idioma', langLead: 'Toda la app, tus lecturas y nuestros correos hablarán en este idioma.', region: 'País / región', regionNone: 'Elegir…', cont: 'Continuar', back: 'Atrás', step: 'Paso {a} de {b}',
      aboutTitle: 'Cuéntales a los Koi sobre ti', aboutLead: 'Con esto, la app adapta a ti el horóscopo, las cartas y las prácticas.',
      first: 'Nombre', firstPh: 'Tu nombre', last: 'Apellido', lastPh: 'Tu apellido', birth: 'Fecha de nacimiento', day: 'Día', month: 'Mes', year: 'Año',
      time: 'Hora de nacimiento', noTime: 'No sé la hora', city: 'Lugar de nacimiento', cityPh: 'Empieza a escribir una ciudad…', cityHint: 'Opcional: se necesita para una carta natal exacta. Puedes añadir este dato después.',
      signsTitle: 'Tus signos', western: 'Signo del zodiaco', chinese: 'Signo chino', elem: 'elemento', tune: 'El estanque se sintoniza contigo: la carta del día, el horóscopo y las meditaciones serán personales.',
      errFirst: 'Escribe tu nombre.', errDate: 'Indica tu fecha de nacimiento completa.', errFuture: 'Esta fecha está en el futuro.',
      mailTitle: 'Confirma tu correo', mailLead: 'Te enviaremos un código de 6 cifras: así solo tú podrás entrar en tu perfil.', email: 'Correo electrónico', emailPh: 'tu@ejemplo.com',
      consent: 'Acepto que mi perfil se guarde en este dispositivo y que Koi Oracle me envíe correos para iniciar sesión y una carta de bienvenida con un descuento para la tienda.', sendCode: 'Enviar código',
      errEmail: 'Esto no parece un correo electrónico real.', errConsent: 'Acepta las condiciones para que podamos enviarte el código.', typo: '¿Querías decir {s}?', disposable: 'No se permiten correos temporales: usa tu correo real.',
      codeTitle: 'Introduce el código', codeLead: 'Hemos enviado un código de 6 cifras a {email}. Revisa la bandeja de entrada y la carpeta de spam.', verify: 'Confirmar', resendIn: 'Reenviar en {s} s', resend: 'Reenviar el código', changeMail: 'Cambiar el correo',
      errCode: 'Código incorrecto. Intentos restantes: {n}.', errExpired: 'El código ha caducado. Pide uno nuevo.', errTries: 'Demasiados intentos. Pide un código nuevo.', sending: 'Enviando…', sent: 'Código enviado ✓',
      sendFail: 'No pudimos enviar el correo. Revisa la dirección e inténtalo de nuevo.', testMode: 'Modo de prueba: el servicio de correo aún no está conectado. Tu código: {code}',
      verified: 'Correo confirmado', welTitle: '¡Gracias, {name}!', welText: 'Tu perfil está listo y una carta de bienvenida va camino de {email}. Que este estanque tranquilo te traiga claridad y, paso a paso, iluminación.', welBtn: 'Entrar en el estanque', notif: 'Activar las notificaciones',
      privacy: 'Tu perfil se queda en este dispositivo. Tu correo solo se usa para enviarte el código y nuestras cartas.',
      mail: {
        codeSubj: 'Tu código de Koi Oracle: {code}', codePre: 'Dentro está tu código de confirmación.', codeH: 'Confirma tu correo', codeP: '{name}, introduce este código en Koi Oracle para completar el registro:',
        codeNote: 'El código es válido durante 10 minutos. Si recibiste este correo por error, ignóralo.',
        welSubj: 'Koi Oracle te da la bienvenida, {name}', welPre: 'Gracias por elegir Koi Oracle.', welH: 'El estanque te da la bienvenida, {name}',
        welP1: 'Gracias por elegir Koi Oracle. Lo creamos como un lugar tranquilo donde se encuentran la sabiduría de Oriente y las estrellas de Occidente, y ahora también es tuyo.',
        welP2: 'Deseamos de corazón que con Koi Oracle encuentres respuestas, calma interior y, paso a paso, tu propia iluminación.',
        signs: 'Tus signos', tryH: 'Por dónde empezar', tryList: ['Saca tu carta del día en el Tarot Koi', 'Lee tu horóscopo chino y los Cuatro Pilares', 'Duérmete con una meditación guiada'],
        cta: 'Abrir Koi Oracle', bye: 'Con cariño,', team: 'el equipo de Koi Oracle', foot: 'Recibes este correo porque esta dirección se usó para registrarse en Koi Oracle.'
      }
    }, it: {
      langTitle: 'Scegli la tua lingua', langLead: 'Tutta l\'app, le tue letture e le nostre e-mail parleranno questa lingua.', region: 'Paese / regione', regionNone: 'Scegli…', cont: 'Continua', back: 'Indietro', step: 'Passo {a} di {b}',
      aboutTitle: 'Racconta ai Koi di te', aboutLead: 'Con questi dati l\'app adatta a te oroscopo, carte e pratiche.',
      first: 'Nome', firstPh: 'Il tuo nome', last: 'Cognome', lastPh: 'Il tuo cognome', birth: 'Data di nascita', day: 'Giorno', month: 'Mese', year: 'Anno',
      time: 'Ora di nascita', noTime: 'Non conosco l\'ora', city: 'Luogo di nascita', cityPh: 'Inizia a scrivere una città…', cityHint: 'Facoltativo: serve per un tema natale esatto. Puoi aggiungere questo dato più tardi.',
      signsTitle: 'I tuoi segni', western: 'Segno zodiacale', chinese: 'Segno cinese', elem: 'elemento', tune: 'Lo stagno si sintonizza con te: carta del giorno, oroscopo e meditazioni saranno personali.',
      errFirst: 'Scrivi il tuo nome.', errDate: 'Indica la tua data di nascita completa.', errFuture: 'Questa data è nel futuro.',
      mailTitle: 'Conferma la tua e-mail', mailLead: 'Ti invieremo un codice di 6 cifre: così solo tu potrai entrare nel tuo profilo.', email: 'E-mail', emailPh: 'tu@esempio.com',
      consent: 'Accetto che il mio profilo sia salvato su questo dispositivo e che Koi Oracle mi invii e-mail per l\'accesso e una lettera di benvenuto con uno sconto per il negozio.', sendCode: 'Invia codice',
      errEmail: 'Questo non sembra un indirizzo e-mail reale.', errConsent: 'Dai il consenso, così possiamo inviarti il codice.', typo: 'Intendevi {s}?', disposable: 'Le caselle temporanee non sono ammesse: usa la tua e-mail reale.',
      codeTitle: 'Inserisci il codice', codeLead: 'Abbiamo inviato un codice di 6 cifre a {email}. Controlla la posta in arrivo e lo spam.', verify: 'Conferma', resendIn: 'Invia di nuovo tra {s} s', resend: 'Invia di nuovo il codice', changeMail: 'Cambia e-mail',
      errCode: 'Codice errato. Tentativi rimasti: {n}.', errExpired: 'Il codice è scaduto. Richiedine uno nuovo.', errTries: 'Troppi tentativi. Richiedi un nuovo codice.', sending: 'Invio in corso…', sent: 'Codice inviato ✓',
      sendFail: 'Non siamo riusciti a inviare l\'e-mail. Controlla l\'indirizzo e riprova.', testMode: 'Modalità di prova: il servizio e-mail non è ancora collegato. Il tuo codice: {code}',
      verified: 'E-mail confermata', welTitle: 'Grazie, {name}!', welText: 'Il tuo profilo è pronto e una lettera di benvenuto è in viaggio verso {email}. Che questo stagno tranquillo ti porti chiarezza e, passo dopo passo, illuminazione.', welBtn: 'Entra nello stagno', notif: 'Attiva le notifiche',
      privacy: 'Il tuo profilo resta su questo dispositivo. La tua e-mail serve solo per inviarti il codice e le nostre lettere.',
      mail: {
        codeSubj: 'Il tuo codice Koi Oracle: {code}', codePre: 'All\'interno trovi il tuo codice di conferma.', codeH: 'Conferma la tua e-mail', codeP: '{name}, inserisci questo codice in Koi Oracle per completare la registrazione:',
        codeNote: 'Il codice è valido per 10 minuti. Se hai ricevuto questa e-mail per errore, ignorala.',
        welSubj: 'Koi Oracle ti dà il benvenuto, {name}', welPre: 'Grazie per aver scelto Koi Oracle.', welH: 'Lo stagno ti dà il benvenuto, {name}',
        welP1: 'Grazie per aver scelto Koi Oracle. Lo abbiamo creato come un luogo tranquillo dove si incontrano la saggezza d\'Oriente e le stelle d\'Occidente, e ora è anche tuo.',
        welP2: 'Speriamo di cuore che con Koi Oracle tu trovi risposte, calma interiore e, passo dopo passo, la tua illuminazione.',
        signs: 'I tuoi segni', tryH: 'Da dove cominciare', tryList: ['Estrai la tua carta del giorno nei Tarocchi Koi', 'Leggi il tuo oroscopo cinese e i Quattro Pilastri', 'Addormentati con una meditazione guidata'],
        cta: 'Apri Koi Oracle', bye: 'Con affetto,', team: 'il team di Koi Oracle', foot: 'Ricevi questa e-mail perché questo indirizzo è stato usato per registrarsi a Koi Oracle.'
      }
    }, en: {
      langTitle: 'Choose your language', langLead: 'The whole app, your readings and our e-mails will speak this language.', region: 'Country / region', regionNone: 'Choose…', cont: 'Continue', back: 'Back', step: 'Step {a} of {b}',
      aboutTitle: 'Tell the Koi about you', aboutLead: 'From this, the app tunes your horoscope, cards and practices to you.',
      first: 'First name', firstPh: 'Your name', last: 'Last name', lastPh: 'Your surname', birth: 'Date of birth', day: 'Day', month: 'Month', year: 'Year',
      time: 'Time of birth', noTime: 'I don’t know the time', city: 'Place of birth', cityPh: 'Start typing a city…', cityHint: 'Optional — needed for an exact natal chart. You can add it later.',
      signsTitle: 'Your signs', western: 'Zodiac sign', chinese: 'Chinese sign', elem: 'element', tune: 'The pond is tuning to you: card of the day, horoscope and meditations will be personal.',
      errFirst: 'Write your first name.', errDate: 'Choose your full date of birth.', errFuture: 'This date is in the future.',
      mailTitle: 'Confirm your e-mail', mailLead: 'We will send you a 6-digit code — this way only you can enter your profile.', email: 'E-mail', emailPh: 'you@example.com',
      consent: 'I agree that my profile is stored on this device and that Koi Oracle sends me sign-in e-mails and a welcome letter with a shop discount.', sendCode: 'Send code',
      errEmail: 'This doesn’t look like a real e-mail address.', errConsent: 'Please agree so we can send you the code.', typo: 'Did you mean {s}?', disposable: 'Temporary inboxes are not allowed — use your real e-mail.',
      codeTitle: 'Enter the code', codeLead: 'We sent a 6-digit code to {email}. Check your inbox and the spam folder.', verify: 'Confirm', resendIn: 'Send again in {s} s', resend: 'Send the code again', changeMail: 'Change e-mail',
      errCode: 'Wrong code. Attempts left: {n}.', errExpired: 'The code has expired. Send a new one.', errTries: 'Too many attempts. Send a new code.', sending: 'Sending…', sent: 'Code sent ✓',
      sendFail: 'We couldn’t send the e-mail. Check the address and try again.', testMode: 'Test mode — the mail service is not connected yet. Your code: {code}',
      verified: 'E-mail confirmed', welTitle: 'Thank you, {name}!', welText: 'Your profile is ready and a welcome letter is on its way to {email}. May this quiet pond bring you clarity — and, step by step, enlightenment.', welBtn: 'Enter the pond', notif: 'Turn on notifications',
      privacy: 'Your profile stays on this device. Your e-mail is used only to send you the code and our letters.',
      mail: {
        codeSubj: 'Your Koi Oracle code: {code}', codePre: 'Your confirmation code is inside.', codeH: 'Confirm your e-mail', codeP: '{name}, enter this code in Koi Oracle to finish signing up:',
        codeNote: 'The code is valid for 10 minutes. If this e-mail reached you by mistake, simply ignore it.',
        welSubj: 'Welcome to Koi Oracle, {name}', welPre: 'Thank you for choosing Koi Oracle.', welH: 'Welcome to the pond, {name}',
        welP1: 'Thank you for choosing Koi Oracle. We created it as a quiet place where Eastern wisdom and the stars of the West meet — and now it belongs to you as well.',
        welP2: 'We sincerely hope that with Koi Oracle you will find answers, inner calm and, step by step, your own enlightenment.',
        signs: 'Your signs', tryH: 'Where to begin', tryList: ['Draw your card of the day in Koi Tarot', 'Read your Chinese horoscope and Four Pillars', 'Fall asleep with a guided meditation'],
        cta: 'Open Koi Oracle', bye: 'With warmth,', team: 'the Koi Oracle team', foot: 'You received this e-mail because this address was used to sign up for Koi Oracle.'
      }
    },
    ru: {
      langTitle: 'Выбери язык', langLead: 'На этом языке будет всё приложение, твои толкования и наши письма.', region: 'Страна / регион', regionNone: 'Выбрать…', cont: 'Продолжить', back: 'Назад', step: 'Шаг {a} из {b}',
      aboutTitle: 'Расскажи Кои о себе', aboutLead: 'По этим данным приложение настроит под тебя гороскоп, карты и практики.',
      first: 'Имя', firstPh: 'Как тебя зовут?', last: 'Фамилия', lastPh: 'Твоя фамилия', birth: 'Дата рождения', day: 'День', month: 'Месяц', year: 'Год',
      time: 'Время рождения', noTime: 'Не знаю время', city: 'Место рождения', cityPh: 'Начни вводить город…', cityHint: 'Необязательно — нужно для точной натальной карты. Можно добавить позже.',
      signsTitle: 'Твои знаки', western: 'Знак зодиака', chinese: 'Китайский знак', elem: 'стихия', tune: 'Пруд настраивается под тебя: карта дня, гороскоп и медитации станут личными.',
      errFirst: 'Напиши своё имя.', errDate: 'Выбери полную дату рождения.', errFuture: 'Эта дата ещё не наступила.',
      mailTitle: 'Подтверди e-mail', mailLead: 'Мы пришлём 6-значный код — так войти в твой профиль сможешь только ты.', email: 'E-mail', emailPh: 'you@example.com',
      consent: 'Соглашаюсь, что мой профиль хранится на этом устройстве, а Koi Oracle присылает мне письма для входа и приветственное письмо со скидкой в магазин.', sendCode: 'Получить код',
      errEmail: 'Похоже, это не настоящий адрес e-mail.', errConsent: 'Нужно согласие, чтобы отправить код.', typo: 'Может быть, {s}?', disposable: 'Временные ящики не подходят — укажи свою настоящую почту.',
      codeTitle: 'Введи код', codeLead: 'Мы отправили 6-значный код на {email}. Проверь «Входящие» и папку «Спам».', verify: 'Подтвердить', resendIn: 'Отправить снова через {s} с', resend: 'Отправить код ещё раз', changeMail: 'Изменить e-mail',
      errCode: 'Неверный код. Осталось попыток: {n}.', errExpired: 'Срок кода истёк. Запроси новый.', errTries: 'Слишком много попыток. Запроси новый код.', sending: 'Отправляем…', sent: 'Код отправлен ✓',
      sendFail: 'Не получилось отправить письмо. Проверь адрес и попробуй ещё раз.', testMode: 'Тестовый режим — почтовый сервис ещё не подключён. Твой код: {code}',
      verified: 'E-mail подтверждён', welTitle: 'Спасибо, {name}!', welText: 'Твой профиль готов, а приветственное письмо уже летит на {email}. Пусть этот тихий пруд дарит тебе ясность — и шаг за шагом ведёт к просветлению.', welBtn: 'Войти в пруд', notif: 'Включить уведомления',
      privacy: 'Профиль хранится на твоём устройстве. E-mail нужен только для кода и наших писем.',
      mail: {
        codeSubj: 'Твой код Koi Oracle: {code}', codePre: 'Внутри — код подтверждения.', codeH: 'Подтверди свой e-mail', codeP: '{name}, введи этот код в Koi Oracle, чтобы завершить регистрацию:',
        codeNote: 'Код действует 10 минут. Если письмо пришло по ошибке, просто проигнорируй его.',
        welSubj: 'Добро пожаловать в Koi Oracle, {name}', welPre: 'Спасибо, что ты теперь с Koi Oracle.', welH: 'Добро пожаловать в пруд, {name}',
        welP1: 'Спасибо, что ты теперь с Koi Oracle. Мы создали его как тихое место, где восточная мудрость встречается со звёздами Запада, — и теперь оно принадлежит и тебе.',
        welP2: 'Мы искренне надеемся, что вместе с Koi Oracle ты найдёшь ответы, внутренний покой и, шаг за шагом, своё просветление.',
        signs: 'Твои знаки', tryH: 'С чего начать', tryList: ['Вытяни карту дня в Таро Кои', 'Прочитай свой китайский гороскоп и Четыре столпа', 'Засыпай под медитацию с голосом'],
        cta: 'Открыть Koi Oracle', bye: 'С теплом,', team: 'команда Koi Oracle', foot: 'Это письмо пришло, потому что этот адрес указали при регистрации в Koi Oracle.'
      }
    },
    de: {
      langTitle: 'Wähle deine Sprache', langLead: 'In dieser Sprache sprechen die App, deine Deutungen und unsere E-Mails mit dir.', region: 'Land / Region', regionNone: 'Auswählen…', cont: 'Weiter', back: 'Zurück', step: 'Schritt {a} von {b}',
      aboutTitle: 'Erzähl den Koi von dir', aboutLead: 'Damit stimmt die App Horoskop, Karten und Übungen auf dich ab.',
      first: 'Vorname', firstPh: 'Dein Vorname', last: 'Nachname', lastPh: 'Dein Nachname', birth: 'Geburtsdatum', day: 'Tag', month: 'Monat', year: 'Jahr',
      time: 'Geburtszeit', noTime: 'Ich kenne die Uhrzeit nicht', city: 'Geburtsort', cityPh: 'Stadt eingeben…', cityHint: 'Optional — nötig für ein genaues Geburtshoroskop. Du kannst ihn später ergänzen.',
      signsTitle: 'Deine Zeichen', western: 'Sternzeichen', chinese: 'Chinesisches Zeichen', elem: 'Element', tune: 'Der Teich stimmt sich auf dich ein: Tageskarte, Horoskop und Meditationen werden persönlich.',
      errFirst: 'Bitte gib deinen Vornamen ein.', errDate: 'Bitte wähle dein vollständiges Geburtsdatum.', errFuture: 'Dieses Datum liegt in der Zukunft.',
      mailTitle: 'Bestätige deine E-Mail', mailLead: 'Wir senden dir einen 6-stelligen Code — so kommst nur du in dein Profil.', email: 'E-Mail', emailPh: 'du@beispiel.at',
      consent: 'Ich bin einverstanden, dass mein Profil auf diesem Gerät gespeichert wird und Koi Oracle mir E-Mails zur Anmeldung und eine Willkommens-Mail mit einem Shop-Rabatt sendet.', sendCode: 'Code senden',
      errEmail: 'Das sieht nicht nach einer echten E-Mail-Adresse aus.', errConsent: 'Bitte stimme zu, damit wir dir den Code senden können.', typo: 'Meintest du {s}?', disposable: 'Wegwerf-Adressen sind nicht erlaubt — bitte nutze deine echte E-Mail.',
      codeTitle: 'Code eingeben', codeLead: 'Wir haben einen 6-stelligen Code an {email} gesendet. Schau auch im Spam-Ordner nach.', verify: 'Bestätigen', resendIn: 'Erneut senden in {s} s', resend: 'Code erneut senden', changeMail: 'E-Mail ändern',
      errCode: 'Falscher Code. Verbleibende Versuche: {n}.', errExpired: 'Der Code ist abgelaufen. Fordere einen neuen an.', errTries: 'Zu viele Versuche. Fordere einen neuen Code an.', sending: 'Wird gesendet…', sent: 'Code gesendet ✓',
      sendFail: 'Die E-Mail konnte nicht gesendet werden. Prüfe die Adresse und versuche es erneut.', testMode: 'Testmodus — der Mail-Dienst ist noch nicht verbunden. Dein Code: {code}',
      verified: 'E-Mail bestätigt', welTitle: 'Danke, {name}!', welText: 'Dein Profil ist fertig und ein Willkommensbrief ist unterwegs an {email}. Möge dir dieser stille Teich Klarheit schenken — und Schritt für Schritt Erleuchtung.', welBtn: 'Zum Teich', notif: 'Benachrichtigungen erlauben',
      privacy: 'Dein Profil bleibt auf diesem Gerät. Deine E-Mail nutzen wir nur für den Code und unsere Briefe.',
      mail: {
        codeSubj: 'Dein Koi Oracle Code: {code}', codePre: 'Hier ist dein Bestätigungscode.', codeH: 'Bestätige deine E-Mail', codeP: '{name}, gib diesen Code in Koi Oracle ein, um die Registrierung abzuschließen:',
        codeNote: 'Der Code ist 10 Minuten gültig. Falls dich diese E-Mail irrtümlich erreicht hat, ignoriere sie einfach.',
        welSubj: 'Willkommen bei Koi Oracle, {name}', welPre: 'Danke, dass du dich für Koi Oracle entschieden hast.', welH: 'Willkommen am Teich, {name}',
        welP1: 'Danke, dass du dich für Koi Oracle entschieden hast. Wir haben es als stillen Ort geschaffen, an dem östliche Weisheit und die Sterne des Westens zusammenfinden — und jetzt gehört er auch dir.',
        welP2: 'Wir hoffen von Herzen, dass du mit Koi Oracle Antworten, innere Ruhe und Schritt für Schritt deine eigene Erleuchtung findest.',
        signs: 'Deine Zeichen', tryH: 'Womit du beginnen kannst', tryList: ['Zieh deine Tageskarte im Koi-Tarot', 'Lies dein chinesisches Horoskop und die Vier Säulen', 'Schlaf mit einer geführten Meditation ein'],
        cta: 'Koi Oracle öffnen', bye: 'Herzlich,', team: 'dein Koi Oracle Team', foot: 'Du erhältst diese E-Mail, weil diese Adresse bei der Registrierung für Koi Oracle angegeben wurde.'
      }
    },
    uk: {
      langTitle: 'Обери мову', langLead: 'Цією мовою буде весь застосунок, твої тлумачення й наші листи.', region: 'Країна / регіон', regionNone: 'Обрати…', cont: 'Продовжити', back: 'Назад', step: 'Крок {a} з {b}',
      aboutTitle: 'Розкажи Коі про себе', aboutLead: 'За цими даними застосунок налаштує під тебе гороскоп, карти й практики.',
      first: 'Імʼя', firstPh: 'Як тебе звати?', last: 'Прізвище', lastPh: 'Твоє прізвище', birth: 'Дата народження', day: 'День', month: 'Місяць', year: 'Рік',
      time: 'Час народження', noTime: 'Не знаю часу', city: 'Місце народження', cityPh: 'Почни вводити місто…', cityHint: 'Необовʼязково — потрібно для точної натальної карти. Можна додати пізніше.',
      signsTitle: 'Твої знаки', western: 'Знак зодіаку', chinese: 'Китайський знак', elem: 'стихія', tune: 'Ставок налаштовується під тебе: карта дня, гороскоп і медитації стануть особистими.',
      errFirst: 'Напиши своє імʼя.', errDate: 'Обери повну дату народження.', errFuture: 'Ця дата ще не настала.',
      mailTitle: 'Підтверди e-mail', mailLead: 'Ми надішлемо 6-значний код — так увійти до твого профілю зможеш лише ти.', email: 'E-mail', emailPh: 'you@example.com',
      consent: 'Погоджуюся, що мій профіль зберігається на цьому пристрої, а Koi Oracle надсилає мені листи для входу і вітальний лист зі знижкою в магазин.', sendCode: 'Отримати код',
      errEmail: 'Схоже, це не справжня адреса e-mail.', errConsent: 'Потрібна згода, щоб надіслати код.', typo: 'Можливо, {s}?', disposable: 'Тимчасові скриньки не підходять — вкажи свою справжню пошту.',
      codeTitle: 'Введи код', codeLead: 'Ми надіслали 6-значний код на {email}. Перевір «Вхідні» та папку «Спам».', verify: 'Підтвердити', resendIn: 'Надіслати знову через {s} с', resend: 'Надіслати код ще раз', changeMail: 'Змінити e-mail',
      errCode: 'Невірний код. Залишилось спроб: {n}.', errExpired: 'Термін дії коду минув. Запроси новий.', errTries: 'Забагато спроб. Запроси новий код.', sending: 'Надсилаємо…', sent: 'Код надіслано ✓',
      sendFail: 'Не вдалося надіслати лист. Перевір адресу й спробуй ще раз.', testMode: 'Тестовий режим — поштовий сервіс ще не підключено. Твій код: {code}',
      verified: 'E-mail підтверджено', welTitle: 'Дякуємо, {name}!', welText: 'Твій профіль готовий, а вітальний лист уже летить на {email}. Нехай цей тихий ставок дарує тобі ясність — і крок за кроком веде до просвітлення.', welBtn: 'Увійти до ставка', notif: 'Увімкнути сповіщення',
      privacy: 'Профіль зберігається на твоєму пристрої. E-mail потрібен лише для коду та наших листів.',
      mail: {
        codeSubj: 'Твій код Koi Oracle: {code}', codePre: 'Усередині — код підтвердження.', codeH: 'Підтверди свій e-mail', codeP: '{name}, введи цей код у Koi Oracle, щоб завершити реєстрацію:',
        codeNote: 'Код дійсний 10 хвилин. Якщо лист прийшов помилково, просто проігноруй його.',
        welSubj: 'Ласкаво просимо до Koi Oracle, {name}', welPre: 'Дякуємо, що ти тепер із Koi Oracle.', welH: 'Ласкаво просимо до ставка, {name}',
        welP1: 'Дякуємо, що ти тепер із Koi Oracle. Ми створили його як тихе місце, де східна мудрість зустрічається із зорями Заходу, — і тепер воно належить і тобі.',
        welP2: 'Ми щиро сподіваємося, що разом із Koi Oracle ти знайдеш відповіді, внутрішній спокій і, крок за кроком, своє просвітлення.',
        signs: 'Твої знаки', tryH: 'З чого почати', tryList: ['Витягни карту дня в Таро Коі', 'Прочитай свій китайський гороскоп і Чотири стовпи', 'Засинай під медитацію з голосом'],
        cta: 'Відкрити Koi Oracle', bye: 'З теплом,', team: 'команда Koi Oracle', foot: 'Цей лист прийшов, бо цю адресу вказали під час реєстрації в Koi Oracle.'
      }
    }
  };
  const R2 = {
    es: { haveAcc: 'Ya tengo un perfil: entrar', loginTitle: 'Qué bueno verte de nuevo', loginLead: 'Escribe el correo con el que te registraste y te enviaremos un código para entrar.', loginBtn: 'Enviar código',
      noProfile: 'Correo confirmado. En este dispositivo aún no hay un perfil con esta dirección: complétalo una vez, tarda un minuto.', welBack: '¡Qué bueno verte de nuevo, {name}!',
      fallback: 'Ahora mismo no se pudo entregar la carta ({why}). Para que no te quedes a medias, aquí tienes tu código:', whyBlocked: 'el servicio de correo no está disponible desde esta vista previa', whyHttp: 'el servicio de correo respondió con el error {s}',
      newHere: '¿Primera vez aquí? Crea un perfil', welNoMail: 'Tu perfil está listo. Que este estanque tranquilo te traiga claridad y, paso a paso, iluminación.', timeHint: 'Formato de 24 horas' }, it: { haveAcc: 'Ho già un profilo: accedi', loginTitle: 'Che bello rivederti', loginLead: 'Scrivi l\'e-mail con cui ti sei registrato: ti invieremo un codice per accedere.', loginBtn: 'Invia codice',
      noProfile: 'E-mail confermata. Su questo dispositivo non c\'è ancora un profilo con questo indirizzo: compilalo una volta, ci vuole un minuto.', welBack: 'Che bello rivederti, {name}!',
      fallback: 'In questo momento la lettera non può essere consegnata ({why}). Per non bloccarti, ecco il tuo codice:', whyBlocked: 'il servizio e-mail non è raggiungibile da questa anteprima', whyHttp: 'il servizio e-mail ha risposto con l\'errore {s}',
      newHere: 'Prima volta qui? Crea un profilo', welNoMail: 'Il tuo profilo è pronto. Che questo stagno tranquillo ti porti chiarezza e, passo dopo passo, illuminazione.', timeHint: 'Formato 24 ore' }, en: { haveAcc: 'I already have a profile — sign in', loginTitle: 'Welcome back', loginLead: 'Enter the e-mail you signed up with — we’ll send a code to sign you in.', loginBtn: 'Send code',
      noProfile: 'E-mail confirmed. There’s no profile with this address on this device yet — fill it in once, it takes a minute.', welBack: 'Welcome back, {name}!',
      fallback: 'The letter could not be delivered right now ({why}). So you don’t get stuck, here is your code:', whyBlocked: 'the mail service can’t be reached from this preview', whyHttp: 'the mail service replied with error {s}',
      newHere: 'New here? Create a profile', welNoMail: 'Your profile is ready. May this quiet pond bring you clarity — and, step by step, enlightenment.', timeHint: '24-hour format' },
    ru: { haveAcc: 'У меня уже есть профиль — войти', loginTitle: 'С возвращением', loginLead: 'Введи e-mail, с которым ты регистрировалась(ся), — пришлём код для входа.', loginBtn: 'Получить код',
      noProfile: 'E-mail подтверждён. На этом устройстве ещё нет профиля с этим адресом — заполни его один раз, это минута.', welBack: 'С возвращением, {name}!',
      fallback: 'Письмо сейчас не удалось доставить ({why}). Чтобы тебе не ждать, вот твой код:', whyBlocked: 'из этого предпросмотра почтовый сервис недоступен', whyHttp: 'почтовый сервис ответил ошибкой {s}',
      newHere: 'Впервые здесь? Создать профиль', welNoMail: 'Твой профиль готов. Пусть этот тихий пруд дарит тебе ясность — и шаг за шагом ведёт к просветлению.', timeHint: '24-часовой формат' },
    de: { haveAcc: 'Ich habe schon ein Profil — anmelden', loginTitle: 'Willkommen zurück', loginLead: 'Gib die E-Mail ein, mit der du dich registriert hast — wir senden dir einen Code zum Anmelden.', loginBtn: 'Code senden',
      noProfile: 'E-Mail bestätigt. Auf diesem Gerät gibt es noch kein Profil mit dieser Adresse — füll es einmal aus, das dauert eine Minute.', welBack: 'Willkommen zurück, {name}!',
      fallback: 'Die E-Mail konnte gerade nicht zugestellt werden ({why}). Damit du nicht hängen bleibst, hier dein Code:', whyBlocked: 'der Mail-Dienst ist aus dieser Vorschau nicht erreichbar', whyHttp: 'der Mail-Dienst antwortete mit Fehler {s}',
      newHere: 'Neu hier? Profil anlegen', welNoMail: 'Dein Profil ist bereit. Möge dieser stille Teich dir Klarheit schenken — und Schritt für Schritt Erleuchtung.', timeHint: '24-Stunden-Format' },
    uk: { haveAcc: 'У мене вже є профіль — увійти', loginTitle: 'З поверненням', loginLead: 'Введи e-mail, з яким ти реєструвалася(вся), — надішлемо код для входу.', loginBtn: 'Отримати код',
      noProfile: 'E-mail підтверджено. На цьому пристрої ще немає профілю з цією адресою — заповни його один раз, це хвилина.', welBack: 'З поверненням, {name}!',
      fallback: 'Лист зараз не вдалося доставити ({why}). Щоб ти не застрягла(застряг), ось твій код:', whyBlocked: 'з цього попереднього перегляду поштовий сервіс недоступний', whyHttp: 'поштовий сервіс відповів помилкою {s}',
      newHere: 'Вперше тут? Створити профіль', welNoMail: 'Твій профіль готовий. Нехай цей тихий ставок дарує тобі ясність — і крок за кроком веде до просвітлення.', timeHint: '24-годинний формат' }
  };
  Object.keys(R2).forEach(l => Object.assign(R[l], R2[l]));
  const T = () => R[lang()];
  const acctKey = e => 'acct:' + String(e || '').trim().toLowerCase();
  function saveAcct(u) { if (u && u.email) set(acctKey(u.email), { user: u, birth: get('birth', null) }); }
  const fmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : ''));

  /* ---------- zodiac ---------- */
  const ZG = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map(g => g + '\uFE0E');
  const ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
  const HANZI = ['鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '豬'];
  const ELS = ['wood', 'fire', 'earth', 'metal', 'water'];
  function signsOf(y, m, d) {
    let sun;
    try { const A = window.Astro, jd = A.julianDay(y, m, d, 12), Tc = (jd - 2451545) / 36525; sun = A.norm(A.sunLon(Tc)); } catch (e) { sun = null; }
    let zi;
    if (sun != null) zi = Math.floor(sun / 30);
    else { const md = m * 100 + d, cut = [120, 219, 321, 420, 521, 621, 723, 823, 923, 1023, 1122, 1222]; zi = (cut.filter(c => md >= c).length + 9) % 12; }
    let cy = y; if (m < 2 || (m === 2 && (sun != null ? (sun >= 270 && sun < 315) : d < 4))) cy--;
    const ai = ((cy - 4) % 12 + 12) % 12, ei = Math.floor((((cy - 4) % 10 + 10) % 10) / 2);
    return { zi, ai, ei, animal: ANIMALS[ai], element: ELS[ei], cy };
  }
  function signNames(sg, l) {
    const I = (window.I18N || {})[l] || (window.I18N || {}).en;
    return { sign: I.signs[sg.zi][0], animal: I.animals[sg.animal][0], element: I.elements[sg.element][0], glyph: ZG[sg.zi], hanzi: HANZI[sg.ai] };
  }

  /* ---------- e-mail checks ---------- */
  const DISPOSABLE = /(^|\.)(mailinator|guerrillamail|10minutemail|tempmail|temp-mail|yopmail|trashmail|sharklasers|getnada|dispostable|maildrop|fakeinbox|throwawaymail|mintemail|emailondeck|mohmal|tempail|moakt|burnermail)\./i;
  const TYPO = { 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gnail.com': 'gmail.com',
    'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com',
    'icloud.co': 'icloud.com', 'iclod.com': 'icloud.com', 'yandex.ry': 'yandex.ru', 'mail.ry': 'mail.ru', 'gmx.ar': 'gmx.at', 'gmx.dee': 'gmx.de', 'ukr.nt': 'ukr.net' };
  /* invisible characters, spaces and a trailing dot come from phone keyboards, copy-paste and autofill */
  const cleanMail = s => String(s || '').normalize('NFKC').replace(/^mailto:/i, '').replace(/[\s\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/[.,;]+$/, '').toLowerCase();
  const validMail = m => /^[^\s@"'<>()]+@[^\s@"'<>()]+\.[a-z]{2,}$/i.test(m) && m.length <= 120 && !/\.\./.test(m);

  /* ---------- code ---------- */
  async function sha(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h; }
  }
  const newCode = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(100000 + (a[0] % 900000)); };
  let pend = null, mailDown = false; // { email, hash, exp, tries, sentAt }

  /* ---------- wording of the letters and of the sign-up messages (v22) ---------- */
  const MAILS = {
    ru: {"codeSubj": "{code} — твой код Koi Oracle", "codePre": "Шесть цифр, и пруд откроется.", "codeH": "Твой ключ от пруда", "codeP": "Введи эти шесть цифр в приложении, и пруд откроется для тебя.", "codeNote": "Код действует 10 минут. Если это не твой запрос, просто закрой письмо.", "welSubj": "{name}, пруд ждёт тебя", "welPre": "Твой профиль готов.", "welH": "Добро пожаловать, {name}", "welP1": "Теперь у тебя есть тихое место, куда можно прийти с вопросом. Мы уже настроили его под твою дату рождения.", "tryH": "С чего начать", "tryList": ["Вытяни карту дня", "Посмотри свои Четыре столпа", "Засыпай под медитацию"], "cta": "Войти в пруд", "bye": "Ясной воды,", "team": "Koi Oracle", "foot": "Письмо отправлено на адрес, указанный при регистрации в Koi Oracle."},
    uk: {"codeSubj": "{code} — твій код Koi Oracle", "codePre": "Шість цифр, і ставок відкриється.", "codeH": "Твій ключ від ставка", "codeP": "Введи ці шість цифр у застосунку, і ставок відкриється для тебе.", "codeNote": "Код дійсний 10 хвилин. Якщо це не твій запит, просто закрий цей лист.", "welSubj": "{name}, ставок чекає на тебе", "welPre": "Твій профіль готовий.", "welH": "Ласкаво просимо, {name}", "welP1": "Тепер у тебе є тихе місце, куди можна прийти із запитанням. Ми вже налаштували його під твою дату народження.", "tryH": "З чого почати", "tryList": ["Витягни карту дня", "Подивись свої Чотири стовпи", "Засинай під медитацію"], "cta": "Увійти до ставка", "bye": "Ясної води,", "team": "Koi Oracle", "foot": "Лист надіслано на адресу, вказану під час реєстрації в Koi Oracle."},
    de: {"codeSubj": "{code} ist dein Koi Oracle Code", "codePre": "Sechs Ziffern, und der Teich öffnet sich.", "codeH": "Dein Schlüssel zum Teich", "codeP": "Gib diese sechs Ziffern in der App ein, und der Teich öffnet sich für dich.", "codeNote": "Der Code gilt 10 Minuten. Falls du ihn nicht angefordert hast, schließ diese E-Mail einfach.", "welSubj": "{name}, der Teich erwartet dich", "welPre": "Dein Profil ist bereit.", "welH": "Willkommen, {name}", "welP1": "Du hast jetzt einen stillen Ort, an den du mit deinen Fragen kommen kannst. Er ist schon auf dein Geburtsdatum abgestimmt.", "tryH": "Womit du beginnen kannst", "tryList": ["Zieh deine Tageskarte", "Lies deine Vier Säulen", "Schlaf mit einer Meditation ein"], "cta": "Zum Teich", "bye": "Klares Wasser wünscht dir", "team": "Koi Oracle", "foot": "Gesendet an die Adresse, die bei der Registrierung für Koi Oracle angegeben wurde."},
    en: {"codeSubj": "{code} is your Koi Oracle code", "codePre": "Six digits, and the pond opens.", "codeH": "Your key to the pond", "codeP": "Enter these six digits in the app and the pond will open for you.", "codeNote": "The code is valid for 10 minutes. If you didn’t request it, simply close this e-mail.", "welSubj": "{name}, the pond is waiting for you", "welPre": "Your profile is ready.", "welH": "Welcome, {name}", "welP1": "You now have a quiet place to bring your questions. It is already attuned to your date of birth.", "tryH": "Where to begin", "tryList": ["Draw your card of the day", "Read your Four Pillars", "Fall asleep to a meditation"], "cta": "Enter the pond", "bye": "Wishing you clear water,", "team": "Koi Oracle", "foot": "Sent to the address given when signing up for Koi Oracle."},
    es: {"codeSubj": "{code} es tu código de Koi Oracle", "codePre": "Seis cifras y el estanque se abre.", "codeH": "Tu llave del estanque", "codeP": "Escribe estas seis cifras en la app y el estanque se abrirá para ti.", "codeNote": "El código es válido durante 10 minutos. Si no lo has pedido, simplemente cierra este correo.", "welSubj": "{name}, el estanque te espera", "welPre": "Tu perfil está listo.", "welH": "Te damos la bienvenida, {name}", "welP1": "Ahora tienes un lugar tranquilo al que traer tus preguntas. Ya está adaptado a tu fecha de nacimiento.", "tryH": "Por dónde empezar", "tryList": ["Saca tu carta del día", "Lee tus Cuatro Pilares", "Duérmete con una meditación"], "cta": "Entrar en el estanque", "bye": "Te deseamos aguas claras,", "team": "Koi Oracle", "foot": "Enviado a la dirección indicada al registrarse en Koi Oracle."},
    it: {"codeSubj": "{code} è il tuo codice Koi Oracle", "codePre": "Sei cifre e lo stagno si apre.", "codeH": "La tua chiave dello stagno", "codeP": "Inserisci queste sei cifre nell'app e lo stagno si aprirà per te.", "codeNote": "Il codice è valido per 10 minuti. Se non l'hai richiesto, chiudi semplicemente questa e-mail.", "welSubj": "{name}, lo stagno ti aspetta", "welPre": "Il tuo profilo è pronto.", "welH": "Ti diamo il benvenuto, {name}", "welP1": "Ora hai un luogo tranquillo dove portare le tue domande. È già in sintonia con la tua data di nascita.", "tryH": "Da dove cominciare", "tryList": ["Estrai la tua carta del giorno", "Leggi i tuoi Quattro Pilastri", "Addormentati con una meditazione"], "cta": "Entra nello stagno", "bye": "Ti auguriamo acque limpide,", "team": "Koi Oracle", "foot": "Inviata all'indirizzo indicato durante la registrazione a Koi Oracle."}
  };
  const SCREEN = {
    ru: {"yourCode": "Твой код", "fallback": "Почта сейчас недоступна, поэтому код здесь.", "fallbackPrev": "Это открыт предпросмотр, письма из него не уходят. Поэтому код здесь.", "welText": "Твой профиль готов, а письмо уже в пути на {email}.", "welNoMail": "Твой профиль готов. Пруд настроен под тебя."},
    uk: {"yourCode": "Твій код", "fallback": "Пошта зараз недоступна, тому код тут.", "fallbackPrev": "Це попередній перегляд, листи з нього не надсилаються. Тому код тут.", "welText": "Твій профіль готовий, а лист уже летить на {email}.", "welNoMail": "Твій профіль готовий. Ставок налаштовано під тебе."},
    de: {"yourCode": "Dein Code", "fallback": "Die Post ist gerade nicht erreichbar, deshalb steht der Code hier.", "fallbackPrev": "Das ist eine Vorschau, aus der keine E-Mails verschickt werden. Deshalb steht der Code hier.", "welText": "Dein Profil ist bereit, und ein Brief ist unterwegs an {email}.", "welNoMail": "Dein Profil ist bereit. Der Teich ist auf dich abgestimmt."},
    en: {"yourCode": "Your code", "fallback": "Mail is unavailable right now, so here is your code.", "fallbackPrev": "This is a preview and can’t send e-mail, so here is your code.", "welText": "Your profile is ready, and a letter is on its way to {email}.", "welNoMail": "Your profile is ready. The pond is attuned to you."},
    es: {"yourCode": "Tu código", "fallback": "El correo no está disponible ahora, así que aquí tienes el código.", "fallbackPrev": "Esto es una vista previa y no puede enviar correos, así que aquí tienes el código.", "welText": "Tu perfil está listo y una carta va camino de {email}.", "welNoMail": "Tu perfil está listo. El estanque está en sintonía contigo."},
    it: {"yourCode": "Il tuo codice", "fallback": "La posta non è disponibile in questo momento, quindi ecco il codice.", "fallbackPrev": "Questa è un'anteprima e non può inviare e-mail, quindi ecco il codice.", "welText": "Il tuo profilo è pronto e una lettera è in viaggio verso {email}.", "welNoMail": "Il tuo profilo è pronto. Lo stagno è in sintonia con te."}
  };
  const GIFT = {
    ru: {"h": "Подарок за регистрацию", "p": "На первый заказ в магазине Koi Oracle: карты, камни, благовония и наборы для ритуалов.", "soon": "Магазин скоро откроется. Сохрани код, он пригодится в день открытия.", "open": "Введи код при оформлении заказа.", "copy": "Скопировать код", "copied": "Скопировано ✓", "shop": "Перейти в магазин", "note": "Спасибо за регистрацию! Твой подарок: −10 % в магазине Koi Oracle, код {c}."},
    uk: {"h": "Подарунок за реєстрацію", "p": "На перше замовлення в магазині Koi Oracle: карти, камені, пахощі й набори для ритуалів.", "soon": "Магазин скоро відкриється. Збережи код, він знадобиться в день відкриття.", "open": "Введи код під час оформлення замовлення.", "copy": "Скопіювати код", "copied": "Скопійовано ✓", "shop": "Перейти до магазину", "note": "Дякуємо за реєстрацію! Твій подарунок: −10 % у магазині Koi Oracle, код {c}."},
    de: {"h": "Dein Geschenk zur Anmeldung", "p": "Auf deine erste Bestellung im Koi Oracle Shop: Karten, Steine, Räucherwerk und Ritual-Sets.", "soon": "Der Shop öffnet bald. Heb dir den Code für die Eröffnung auf.", "open": "Gib den Code an der Kasse ein.", "copy": "Code kopieren", "copied": "Kopiert ✓", "shop": "Zum Shop", "note": "Danke für deine Anmeldung! Dein Geschenk: −10 % im Koi Oracle Shop, Code {c}."},
    en: {"h": "Your sign-up gift", "p": "Off your first order in the Koi Oracle shop: cards, crystals, incense and ritual sets.", "soon": "The shop opens soon. Keep the code for opening day.", "open": "Enter the code at checkout.", "copy": "Copy code", "copied": "Copied ✓", "shop": "Visit the shop", "note": "Thank you for signing up! Your gift: −10% in the Koi Oracle shop, code {c}."},
    es: {"h": "Tu regalo por registrarte", "p": "En tu primer pedido en la tienda Koi Oracle: cartas, cristales, incienso y sets de rituales.", "soon": "La tienda abre pronto. Guarda el código para el día de la apertura.", "open": "Introduce el código al finalizar la compra.", "copy": "Copiar código", "copied": "Copiado ✓", "shop": "Ir a la tienda", "note": "¡Gracias por registrarte! Tu regalo: −10 % en la tienda Koi Oracle, código {c}."},
    it: {"h": "Il tuo regalo di benvenuto", "p": "Sul tuo primo ordine nel negozio Koi Oracle: carte, cristalli, incensi e set per rituali.", "soon": "Il negozio apre presto. Conserva il codice per il giorno dell'apertura.", "open": "Inserisci il codice al momento dell'ordine.", "copy": "Copia il codice", "copied": "Copiato ✓", "shop": "Vai al negozio", "note": "Grazie per la registrazione! Il tuo regalo: −10% nel negozio Koi Oracle, codice {c}."}
  };
  /* the shop: set open to true on opening day (texts and link then change by themselves) */
  const SHOP = Object.assign({ url: 'https://www.koioracle.com/', code: 'KOIORACLE10', open: false }, window.KOI_SHOP || {});
  const SHOPLANG = { de: '', en: 'en', ru: 'ru', uk: 'uk', es: 'en', it: 'en' };
  const shopUrl = l => SHOP.open ? SHOP.url + 'discount/' + SHOP.code + '?redirect=/' + (SHOPLANG[l] || '') : SHOP.url;
  function giftCard() {
    const l = lang(), g = GIFT[l];
    return `<div class="rgift"><small>${esc(g.h)}</small><strong>−10${l === 'en' || l === 'it' ? '' : ' '}%</strong><p>${esc(g.p)}</p>
      <button type="button" class="rgcode" data-gcopy><b>${esc(SHOP.code)}</b><span>${esc(g.copy)}</span></button>
      <p class="rgn">${esc(SHOP.open ? g.open : g.soon)}</p><a class="rgshop" href="${shopUrl(l)}" target="_blank" rel="noopener">${esc(g.shop)} →</a></div>`;
  }
  function bindGift(host) {
    const b = host.querySelector('[data-gcopy]'); if (!b) return;
    b.onclick = async () => {
      const s = b.querySelector('span'); let ok = false;
      try { await navigator.clipboard.writeText(SHOP.code); ok = true; } catch (e) { }
      if (!ok) { const w = getSelection(), q = document.createRange(); q.selectNodeContents(b.querySelector('b')); w.removeAllRanges(); w.addRange(q); try { ok = document.execCommand('copy'); } catch (e) { } }
      if (ok) { s.textContent = GIFT[lang()].copied; setTimeout(() => { s.textContent = GIFT[lang()].copy; }, 2200); }
    };
  }
  Object.keys(MAILS).forEach(l => { Object.assign(R[l].mail, MAILS[l]); Object.assign(R[l], SCREEN[l]); });

  /* ---------- e-mail HTML ---------- */
  const mailConfigured = () => { const C = window.KOI_EMAIL; return !!(C && C.service && C.template && C.publicKey); };
  /* one quiet lacquer card: eclipse picture, hairlines, one thought, one action. Tables + inline styles only (Gmail, Outlook, Apple Mail) */
  const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif", SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";
  const LBL = `font:400 11px/1.5 ${SANS};letter-spacing:3px;text-transform:uppercase;color:#c9a574;`;
  const RULE = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:1px;background-color:#4a2320;">&nbsp;</td></tr></table>`;
  function shell(l, pre, inner) {
    return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>Koi Oracle</title></head>
<body style="margin:0;padding:0;background-color:#0d0405;" bgcolor="#0d0405">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(pre)}${'&#847;&zwnj;&nbsp;'.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0d0405" style="background-color:#0d0405;"><tr><td align="center" style="padding:28px 12px 40px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" bgcolor="#1a0809" style="width:100%;max-width:560px;background-color:#1a0809;border:1px solid #6b3a2c;">
<tr><td style="padding:0;"><a href="${APP_URL}" target="_blank"><img src="${APP_URL}img/mail-eclipse.jpg" width="560" alt="Koi Oracle" style="display:block;width:100%;height:auto;border:0;font:400 30px ${SERIF};color:#f4e6d2;text-align:center;"></a></td></tr>
${inner}
<tr><td style="padding:0 40px;">${RULE}</td></tr>
<tr><td align="center" style="padding:24px 40px 34px;font:400 12px/1.7 ${SANS};color:#a08072;">${esc(R[l].mail.foot)}<br><a href="${APP_URL}" style="color:#c9a574;text-decoration:none;">Koi Oracle</a> &nbsp;·&nbsp; <a href="${APP_URL}legal/privacy.html#${l}" style="color:#c9a574;text-decoration:none;">${esc(PRIV[l] || PRIV.en)}</a></td></tr>
</table></td></tr></table></body></html>`;
  }
  const PRIV = { ru: 'Конфиденциальность', uk: 'Конфіденційність', de: 'Datenschutz', es: 'Privacidad', it: 'Privacy', en: 'Privacy' };
  const H1 = t => `<h1 style="margin:0;font:400 32px/1.25 ${SERIF};color:#f8ecda;">${t}</h1>`;
  const P = t => `<p style="margin:16px 0 0;font:400 16px/1.7 ${SANS};color:#d9c3b0;">${t}</p>`;
  function codeMail(l, name, code) {
    const M = R[l].mail;
    const inner = `<tr><td align="center" style="padding:14px 40px 0;">${name ? `<div style="${LBL}margin:0 0 14px;">${esc(name)}</div>` : ''}${H1(esc(M.codeH))}${P(esc(M.codeP))}</td></tr>
<tr><td align="center" style="padding:32px 24px 0;"><table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr><td align="center" bgcolor="#f6ead9" style="background-color:#f6ead9;border:1px solid #d8b27c;padding:20px 20px 20px 32px;font:400 42px/1 ${SERIF};letter-spacing:12px;color:#8f0f18;white-space:nowrap;">${esc(code)}</td></tr></table></td></tr>
<tr><td align="center" style="padding:22px 48px 38px;font:400 13px/1.7 ${SANS};color:#a08072;">${esc(M.codeNote)}</td></tr>`;
    return { subject: fmt(M.codeSubj, { code }), html: shell(l, M.codePre, inner) };
  }
  function welcomeMail(l, u) {
    const M = R[l].mail, name = u.first || u.name;
    let signs = '';
    if (u.birthDate) {
      const [y, m, d] = u.birthDate.split('-').map(Number), n = signNames(signsOf(y, m, d), l);
      const cell = (g, a, b, c, br) => `<td width="50%" align="center" valign="top" style="width:50%;padding:26px 10px 24px;${br ? 'border-right:1px solid #4a2320;' : ''}"><div style="font:400 38px/1 ${SERIF};color:#d9342f;">${g}</div><div style="font:400 21px/1.3 ${SERIF};color:#f8ecda;margin-top:14px;">${esc(b)}</div><div style="font:400 12px/1.6 ${SANS};color:#a08072;margin-top:5px;">${esc(c || a)}</div></td>`;
      signs = `<tr><td style="padding:30px 40px 0;">${RULE}<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${cell(n.glyph, R[l].western, n.sign, '', true)}${cell(n.hanzi, R[l].chinese, n.animal, `${R[l].elem}: ${n.element}`)}</tr></table>${RULE}</td></tr>`;
    }
    const list = M.tryList.map((x, i) => `<div style="font:400 17px/1.4 ${SERIF};color:#f8ecda;padding:9px 0;">${esc(x)}</div>`).join('');
    const inner = `<tr><td align="center" style="padding:14px 40px 0;">${H1(esc(fmt(M.welH, { name })))}${P(esc(M.welP1))}</td></tr>${signs}
<tr><td style="padding:32px 24px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f6ead9" style="background-color:#f6ead9;border:1px solid #d8b27c;"><tr><td align="center" style="padding:28px 24px 30px;">
<div style="font:400 15px/1.5 ${SANS};color:#7a3a30;">${esc(GIFT[l].h)}</div><div style="font:400 54px/1.1 ${SERIF};color:#8f0f18;margin:6px 0 8px;">&minus;10&nbsp;%</div><div style="font:400 15px/1.6 ${SANS};color:#4a2a24;">${esc(GIFT[l].p)}</div>
<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:18px auto 14px;"><tr><td align="center" style="border:1px dashed #8f0f18;padding:12px 22px;font:400 22px/1 ${SERIF};letter-spacing:2px;color:#8f0f18;white-space:nowrap;">${esc(SHOP.code)}</td></tr></table>
<div style="font:400 13px/1.6 ${SANS};color:#7a5a50;">${esc(SHOP.open ? GIFT[l].open : GIFT[l].soon)}</div><div style="margin-top:14px;"><a href="${shopUrl(l)}" target="_blank" style="font:400 15px/1.5 ${SANS};color:#8f0f18;text-decoration:underline;">${esc(GIFT[l].shop)}</a></div></td></tr></table></td></tr>
<tr><td align="center" style="padding:32px 40px 0;"><div style="${LBL}margin:0 0 10px;">${esc(M.tryH)}</div>${list}</td></tr>
<tr><td align="center" style="padding:28px 40px 0;"><table role="presentation" align="center" cellpadding="0" cellspacing="0"><tr><td bgcolor="#f6ead9" style="background-color:#f6ead9;"><a href="${APP_URL}" target="_blank" style="display:inline-block;padding:17px 44px;font:400 16px/1 ${SANS};letter-spacing:.5px;color:#8f0f18;text-decoration:none;">${esc(M.cta)}</a></td></tr></table></td></tr>
<tr><td align="center" style="padding:34px 40px 36px;font:italic 400 16px/1.6 ${SERIF};color:#d9c3b0;">${esc(M.bye)}<br>${esc(M.team)}</td></tr>`;
    return { subject: fmt(M.welSubj, { name }), html: shell(l, M.welPre, inner) };
  }
  async function send(mail, to, name) {
    const C = window.KOI_EMAIL;
    const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ service_id: C.service, template_id: C.template, user_id: C.publicKey, template_params: { to_email: to, to_name: name, subject: mail.subject, html: mail.html } }) });
    if (!r.ok) { const e = new Error('mail ' + r.status); e.status = r.status; throw e; }
  }

  /* ---------- state & render ---------- */
  let el = null, step = 'lang', slide = 0, draft = {}, mode = 'signup', timer = null, onDone = null;
  const FORM_STEPS = ['about', 'email', 'code'];
  function topbar(showBack) {
    const i = FORM_STEPS.indexOf(step);
    return `<div class="rtop">${showBack ? `<button class="rback" data-back aria-label="${esc(T().back)}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : '<span></span>'}
      ${i >= 0 && mode === 'signup' ? `<div class="rprog"><span>${esc(fmt(T().step, { a: i + 1, b: 3 }))}</span><i><b style="width:${((i + 1) / 3) * 100}%"></b></i></div>` : '<span></span>'}<span class="rsp"></span></div>`;
  }
  function regionOptions(sel) {
    const codes = 'AT DE CH LI LU BE NL FR IT ES PT GB IE US CA AU NZ UA PL CZ SK HU SI HR RS BA ME MK AL BG RO MD GR CY MT DK NO SE FI IS EE LV LT BY RU GE AM AZ KZ UZ KG TJ TM TR IL AE SA QA EG MA TN ZA NG KE IN PK BD LK TH VN MY SG ID PH CN HK TW JP KR MX BR AR CL CO PE UY VE EC'.split(' ');
    let dn = null; try { dn = new Intl.DisplayNames([lang()], { type: 'region' }); } catch (e) { }
    const items = codes.map(c => [c, dn ? dn.of(c) : c]).sort((a, b) => a[1].localeCompare(b[1], lang()));
    return `<option value="">${esc(T().regionNone)}</option>` + items.map(([c, n]) => `<option value="${c}" ${c === sel ? 'selected' : ''}>${esc(n)}</option>`).join('');
  }
  function guessRegion() { const m = (navigator.language || '').match(/-([A-Z]{2})$/i); if (m) return m[1].toUpperCase(); try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return ({ 'Europe/Vienna': 'AT', 'Europe/Berlin': 'DE', 'Europe/Zurich': 'CH', 'Europe/Kyiv': 'UA', 'Europe/Kiev': 'UA', 'Europe/London': 'GB', 'Europe/Warsaw': 'PL', 'Europe/Moscow': 'RU' })[tz] || ''; } catch (e) { return ''; } }

  function render() {
    clearInterval(timer);
    const S = T(), O = ((window.UI2 || {})[lang()] || (window.UI2 || {}).en || {}).onb || {};
    if (step === 'lang') {
      if (!draft.region) draft.region = guessRegion();
      el.innerHTML = `<div class="rwrap rfade"><div class="rseal">锦鲤</div><p class="rkicker">${LANGS.map(x => x[2]).join(' · ')}</p><h1>${esc(S.langTitle)}</h1><p class="rlead">${esc(S.langLead)}</p>
        <div class="rlangs">${LANGS.map(([c, n]) => `<button class="rlang ${c === lang() ? 'on' : ''}" data-l="${c}"><b>${esc(n)}</b><span>${c.toUpperCase()}</span></button>`).join('')}</div>
        <label class="rfield"><span>${esc(S.region)}</span><select id="rRegion">${regionOptions(draft.region)}</select></label>
        <button class="btn rbtn" data-next>${esc(S.cont)} →</button>
        <button type="button" class="link rswitch" data-login>${esc(S.haveAcc)}</button></div>`;
      $('[data-login]', el).onclick = () => { draft.region = $('#rRegion', el).value; mode = 'login'; step = 'email'; render(); };
      $$('[data-l]', el).forEach(b => b.onclick = () => { draft.region = $('#rRegion', el).value; setAppLang(b.dataset.l); render(); });
      $('#rRegion', el).onchange = e => { draft.region = e.target.value; };
      $('[data-next]', el).onclick = () => { draft.region = $('#rRegion', el).value; step = 'slides'; slide = 0; render(); };
      return;
    }
    if (step === 'slides') {
      const SL = O.slides || [];
      if (slide >= SL.length) { step = 'about'; return render(); }
      const [ch, t, d] = SL[slide];
      el.innerHTML = `<div class="rtop"><button class="rback" data-back aria-label="${esc(S.back)}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span></span><button class="rskip" data-skip>${esc(O.skip || '›')}</button></div>
        <div class="rwrap rfade rslide"><div class="rseal big">${ch}</div><h1>${esc(t)}</h1><p class="rlead">${esc(d)}</p>
        <div class="rdots">${SL.map((_, i) => `<i class="${i === slide ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn rbtn" data-next>${esc(slide === SL.length - 1 ? (O.start || S.cont) : (O.next || S.cont))} →</button></div>`;
      $('[data-next]', el).onclick = () => { slide++; render(); };
      $('[data-skip]', el).onclick = () => { step = 'about'; render(); };
      $('[data-back]', el).onclick = () => { if (slide > 0) slide--; else step = 'lang'; render(); };
      return;
    }
    if (step === 'about') return renderAbout();
    if (step === 'email') return renderEmail();
    if (step === 'code') return renderCode();
    if (step === 'welcome') return renderWelcome();
  }

  function renderAbout() {
    const S = T(), l = lang(), b = draft;
    const F = window.KoiFields, PH = F.ph(l), pad2 = n => String(n).padStart(2, '0');
    const dVal = b.d && b.m && b.y ? `${pad2(b.d)}.${pad2(b.m)}.${b.y}` : (b.dRaw || '');
    el.innerHTML = `${topbar(true)}<form class="rwrap rfade rform" novalidate autocomplete="on">
      <h1>${esc(S.aboutTitle)}</h1>${b.note ? `<p class="rnote">✓ ${esc(b.note)}</p>` : `<p class="rlead">${esc(S.aboutLead)}</p>`}
      <div class="rrow2"><label class="rfield"><span>${esc(S.first)}</span><input id="rFirst" autocomplete="given-name" placeholder="${esc(S.firstPh)}" value="${esc(b.first || '')}"></label>
      <label class="rfield"><span>${esc(S.last)}</span><input id="rLast" autocomplete="family-name" placeholder="${esc(S.lastPh)}" value="${esc(b.last || '')}"></label></div>
      <div class="rrow2 rdt"><label class="rfield"><span>${esc(S.birth)}</span><input id="rDate" class="kf" type="text" inputmode="numeric" autocomplete="bday" maxlength="10" placeholder="${esc(PH.date)}" value="${esc(dVal)}"><small>${esc(PH.dHint)}</small></label>
      <label class="rfield"><span>${esc(S.time)}</span><input id="rTime" class="kf" type="text" inputmode="numeric" maxlength="5" placeholder="${esc(PH.time)}" value="${esc(b.time || '')}" ${b.noTime ? 'disabled' : ''}><small>${esc(PH.tHint)}</small></label></div>
      <label class="rcheck rnot"><input type="checkbox" id="rNoT" ${b.noTime ? 'checked' : ''}><span>${esc(S.noTime)}</span></label>
      <div id="rSigns" class="rsigns" hidden></div>
      <label class="rfield rcity"><span>${esc(S.city)}</span><input id="rCity" autocomplete="off" placeholder="${esc(S.cityPh)}" value="${esc(b.place ? b.place.name : '')}"><div class="rsug" id="rSug" hidden></div><small>${esc(S.cityHint)}</small></label>
      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit">${esc(S.cont)} →</button></form>`;
    const DI = F.date($('#rDate', el)), box = $('#rSigns', el);
    const paint = () => {
      const p = F.parseDate(DI.value);
      if (!p) { box.hidden = true; return; }
      const d = p.d, m = p.m, y = p.y;
      const sg = signsOf(y, m, d), n = signNames(sg, l);
      box.innerHTML = `<div class="rsg"><span class="rgl">${n.glyph}</span><small>${esc(S.western)}</small><b>${esc(n.sign)}</b></div><div class="rsg"><span class="rgl cn">${n.hanzi}</span><small>${esc(S.chinese)}</small><b>${esc(n.animal)}</b><em>${esc(S.elem)}: ${esc(n.element)}</em></div><p>${esc(S.tune)}</p>`;
      box.hidden = false; box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
    };
    let lastP = ''; DI.addEventListener('kf:change', () => { const k = (F.parseDate(DI.value) || {}).iso || ''; if (k !== lastP) { lastP = k; paint(); } }); paint(); lastP = (F.parseDate(DI.value) || {}).iso || '';
    const nt = $('#rNoT', el), ti = F.time($('#rTime', el)); nt.onchange = () => { ti.disabled = nt.checked; if (nt.checked) ti.value = ''; ti.classList.remove('kf-bad'); };
    /* city search uses the app's city base */
    const city = $('#rCity', el), sug = $('#rSug', el), K = window.__koi; let last = [];
    const show = () => {
      if (!K || !K.searchCities) return;
      draft.place = null;
      const q = K.normCity(city.value.trim()); if (q.length < 2) { sug.hidden = true; return; }
      last = K.searchCities(q);
      sug.innerHTML = last.length ? last.map((c, i) => `<div data-k="${i}">${esc(c.label)} <small>${esc(c.sub)}</small></div>`).join('') : `<div class="rload">…</div>`;
      sug.hidden = false;
    };
    city.onfocus = () => K && K.loadGeo && K.loadGeo();
    city.oninput = () => { show(); if (K && !K.geoReady && K.loadGeo) K.loadGeo().then(show); };
    sug.onclick = e => { const d = e.target.closest('[data-k]'); if (!d) return; const c = last[+d.dataset.k]; draft.place = { name: c.label + (c.cc ? ', ' + c.cc : ''), lat: c.lat, lon: c.lon, tz: c.tz }; city.value = draft.place.name; sug.hidden = true; };
    $('[data-back]', el).onclick = () => { keepAbout(); step = 'slides'; slide = Math.max(0, (((window.UI2 || {})[lang()] || {}).onb || { slides: [] }).slides.length - 1); render(); };
    $('form', el).onsubmit = e => {
      e.preventDefault(); keepAbout(); const err = $('#rErr', el);
      if (!draft.first) { err.textContent = S.errFirst; return $('#rFirst', el).focus(); }
      if (!draft.d || !draft.m || !draft.y) { err.textContent = PH.errDate; DI.classList.add('kf-bad'); return DI.focus(); }
      const dt = new Date(draft.y, draft.m - 1, draft.d);
      if (dt > new Date()) { err.textContent = S.errFuture; DI.classList.add('kf-bad'); return DI.focus(); }
      if (!nt.checked && ti.value.trim() && !F.parseTime(ti.value)) { err.textContent = PH.errTime; ti.classList.add('kf-bad'); return ti.focus(); }
      if (draft.verifiedEmail) return finish(draft.verifiedEmail);
      step = 'email'; render();
    };
    function keepAbout() {
      draft.first = $('#rFirst', el).value.trim().replace(/\s+/g, ' ').slice(0, 40); draft.last = $('#rLast', el).value.trim().replace(/\s+/g, ' ').slice(0, 60);
      const pd = F.parseDate(DI.value); draft.dRaw = DI.value; draft.d = pd ? pd.d : null; draft.m = pd ? pd.m : null; draft.y = pd ? pd.y : null;
      const pt = F.parseTime(ti.value); draft.noTime = nt.checked; draft.time = nt.checked ? '' : (pt ? pt.hhmm : ti.value.trim());
      if (!city.value.trim()) draft.place = null;
    }
  }

  function renderEmail() {
    const S = T();
    el.innerHTML = `${topbar(mode !== 'change')}<form class="rwrap rfade rform" novalidate>
      <div class="rseal">${mode === 'login' ? '归' : '信'}</div><h1>${esc(mode === 'login' ? S.loginTitle : S.mailTitle)}</h1><p class="rlead">${esc(mode === 'login' ? S.loginLead : S.mailLead)}</p>
      <label class="rfield"><span>${esc(S.email)}</span><input id="rMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${esc(S.emailPh)}" value="${esc(draft.email || '')}"></label>
      <button type="button" class="rtypo" id="rTypo" hidden></button>
      ${mode === 'signup' ? `<label class="rcheck"><input type="checkbox" id="rOk" ${draft.ok ? 'checked' : ''}><span>${esc(S.consent)}</span></label>` : ''}
      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit" id="rSend">${esc(mode === 'login' ? S.loginBtn : S.sendCode)} →</button>
      ${mode === 'login' ? `<button type="button" class="link rswitch" id="rNew">${esc(S.newHere)}</button>` : ''}<p class="rpriv">${esc(S.privacy)} <a href="legal/privacy.html#${lang()}" target="_blank" rel="noopener">${esc(({ ru: 'Политика конфиденциальности', uk: 'Політика конфіденційності', de: 'Datenschutzerklärung', es: 'Política de privacidad', it: 'Informativa sulla privacy', en: 'Privacy Policy' })[lang()] || 'Privacy Policy')}</a><br><span class="rver">v24</span></p></form>`;
    const nw = $('#rNew', el); if (nw) nw.onclick = () => { mode = 'signup'; step = 'lang'; render(); };
    const inp = $('#rMail', el), ty = $('#rTypo', el);
    const check = () => { const v = cleanMail(inp.value), dom = v.split('@')[1]; if (dom && TYPO[dom]) { const s = v.split('@')[0] + '@' + TYPO[dom]; ty.textContent = fmt(S.typo, { s }); ty.dataset.s = s; ty.hidden = false; } else ty.hidden = true; };
    inp.oninput = check; check();
    ty.onclick = () => { inp.value = ty.dataset.s; check(); };
    const bk = $('[data-back]', el); if (bk) bk.onclick = () => { draft.email = inp.value.trim(); if (mode === 'login') { mode = 'signup'; step = 'lang'; } else step = 'about'; render(); };
    $('form', el).onsubmit = async e => {
      e.preventDefault(); const err = $('#rErr', el), v = cleanMail(inp.value); draft.email = v; err.textContent = '';
      if (!validMail(v)) { err.textContent = S.errEmail; return inp.focus(); }
      if (DISPOSABLE.test(v.split('@')[1] + '.')) { err.textContent = S.disposable; return inp.focus(); }
      const ok = $('#rOk', el); if (ok) { draft.ok = ok.checked; if (!ok.checked) { err.textContent = S.errConsent; return; } }
      const btn = $('#rSend', el); btn.disabled = true; btn.textContent = S.sending;
      const res = await sendCode(v);
      if (!res.ok) { btn.disabled = false; btn.textContent = (mode === 'login' ? S.loginBtn : S.sendCode) + ' →'; err.textContent = S.sendFail; return; }
      step = 'code'; render();
    };
  }

  async function sendCode(email) {
    const code = newCode(), l = lang(), name = draft.first || (get('user', {}) || {}).first || (get('user', {}) || {}).name || '';
    pend = { email, hash: await sha(code + '|' + email), exp: Date.now() + 10 * 60e3, tries: 5, sentAt: Date.now(), test: !mailConfigured() ? code : null };
    if (!mailConfigured()) return { ok: true };
    try { await send(codeMail(l, name, code), email, name); return { ok: true }; }
    catch (e) {
      /* the person must never get stuck: show the code on screen and say why the letter did not arrive */
      pend.test = code; pend.why = e && e.status ? 'http' : (/claude/i.test(location.hostname) || window.top !== window ? 'preview' : 'net');
      try { console.warn('[Koi Oracle] e-mail not sent:', e && e.message); } catch (x) { }
      return { ok: true, fallback: true };
    }
  }

  function renderCode() {
    const S = T();
    if (!pend) { step = 'email'; return render(); }
    el.innerHTML = `${topbar(true)}<form class="rwrap rfade rform" novalidate>
      <div class="rseal">印</div><h1>${esc(S.codeTitle)}</h1><p class="rlead">${pend.why ? `<b>${esc(pend.email)}</b>` : fmt(esc(S.codeLead), { email: `<b>${esc(pend.email)}</b>` })}</p>
      ${pend.test ? (pend.why ? `<div class="rkey"><small>${esc(S.yourCode)}</small><b>${esc(pend.test)}</b><p>${esc(pend.why === 'preview' ? S.fallbackPrev : S.fallback)}</p></div>` : `<p class="rtest">${esc(fmt(S.testMode, { code: pend.test }))}</p>`) : ''}
      <div class="rcode" id="rCodeBox">${[...Array(6)].map(() => '<i></i>').join('')}<input id="rCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" aria-label="${esc(S.codeTitle)}"></div>
      <div class="rerr" id="rErr" role="alert"></div>
      <button class="btn rbtn" type="submit" id="rVer">${esc(S.verify)}</button>
      <div class="rlinks"><button type="button" class="link" id="rRe"></button><button type="button" class="link" id="rChg">${esc(S.changeMail)}</button></div></form>`;
    const inp = $('#rCode', el), cells = $$('#rCodeBox i', el), re = $('#rRe', el), err = $('#rErr', el);
    const paintCells = () => { const v = inp.value; cells.forEach((c, i) => { c.textContent = v[i] || ''; c.classList.toggle('on', i === Math.min(v.length, 5) && document.activeElement === inp); c.classList.toggle('fill', !!v[i]); }); };
    inp.oninput = () => { inp.value = inp.value.replace(/\D/g, '').slice(0, 6); err.textContent = ''; $('#rCodeBox', el).classList.remove('bad'); paintCells(); if (inp.value.length === 6) $('form', el).requestSubmit ? $('form', el).requestSubmit() : $('#rVer', el).click(); };
    inp.onfocus = inp.onblur = paintCells; $('#rCodeBox', el).onclick = () => inp.focus();
    setTimeout(() => inp.focus(), 250); paintCells();
    const tick = () => { if (!pend) return clearInterval(timer); const left = Math.ceil((pend.sentAt + 45e3 - Date.now()) / 1000); if (left > 0) { re.disabled = true; re.textContent = fmt(S.resendIn, { s: left }); } else { re.disabled = false; re.textContent = S.resend; clearInterval(timer); } };
    tick(); timer = setInterval(tick, 1000);
    re.onclick = async () => { re.disabled = true; re.textContent = S.sending; const r = await sendCode(pend.email); if (!r.ok) { err.textContent = S.sendFail; re.disabled = false; return; } render(); };
    $('#rChg', el).onclick = () => { step = 'email'; render(); };
    $('[data-back]', el).onclick = () => { step = 'email'; render(); };
    $('form', el).onsubmit = async e => {
      e.preventDefault();
      const box = $('#rCodeBox', el), bad = m => { err.textContent = m; box.classList.remove('bad'); void box.offsetWidth; box.classList.add('bad'); inp.value = ''; paintCells(); inp.focus(); };
      if (Date.now() > pend.exp) return bad(S.errExpired);
      if (pend.tries <= 0) return bad(S.errTries);
      if (inp.value.length !== 6) return bad(fmt(S.errCode, { n: pend.tries }));
      const h = await sha(inp.value + '|' + pend.email);
      if (h !== pend.hash) { pend.tries--; return bad(pend.tries > 0 ? fmt(S.errCode, { n: pend.tries }) : S.errTries); }
      box.classList.add('good'); clearInterval(timer);
      const email = pend.email; mailDown = !!pend.why; pend = null;
      setTimeout(() => finish(email), 450);
    };
  }

  function finish(email) {
    const l = lang();
    if (mode === 'login') {
      const cur = get('user', null), arc = get(acctKey(email), null);
      const found = cur && (cur.email || '').toLowerCase() === email ? { user: cur, birth: get('birth', null) } : arc;
      if (found && found.user) {
        set('user', { ...found.user, email, verified: true });
        if (found.birth && window.__koi && window.__koi.setBirth) window.__koi.setBirth(found.birth); else if (found.birth) set('birth', found.birth);
        if (found.user.lang && found.user.lang !== l) setAppLang(found.user.lang);
        close(); window.dispatchEvent(new Event('koi:user'));
        try { if (window.KoiV16 && KoiV16.toast) KoiV16.toast(fmt(T().welBack, { name: found.user.first || found.user.name || '' })); } catch (e) { }
        return;
      }
      /* verified, but no profile on this device yet -> fill "about you" once, no second code */
      mode = 'signup'; draft.email = email; draft.verifiedEmail = email; draft.note = T().noProfile; step = 'about'; render(); return;
    }
    if (mode === 'change') {
      const u = get('user', {}) || {}; set('user', { ...u, email, verified: true });
      close(); window.dispatchEvent(new Event('koi:user')); if (onDone) onDone(); return;
    }
    const b = draft, birthDate = `${b.y}-${String(b.m).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`;
    const u = { name: b.first, first: b.first, last: b.last || '', email, verified: true, birthDate, birthTime: b.noTime ? null : (b.time || null), birthPlace: b.place || null, region: b.region || '', lang: l, created: new Date().toISOString() };
    set('user', u); draft.verifiedEmail = null; draft.note = null;
    if (b.place && window.__koi && window.__koi.setBirth) window.__koi.setBirth({ date: birthDate, time: u.birthTime, place: b.place });
    saveAcct(u);
    step = 'welcome'; render();
    if (mailConfigured() && !mailDown) send(welcomeMail(l, u), email, u.first).catch(() => { });
  }

  function renderWelcome() {
    const S = T(), u = get('user', {}) || {}, l = lang();
    let sig = '';
    if (u.birthDate) { const [y, m, d] = u.birthDate.split('-').map(Number), n = signNames(signsOf(y, m, d), l); sig = `<div class="rsigns pop"><div class="rsg"><span class="rgl">${n.glyph}</span><small>${esc(S.western)}</small><b>${esc(n.sign)}</b></div><div class="rsg"><span class="rgl cn">${n.hanzi}</span><small>${esc(S.chinese)}</small><b>${esc(n.animal)}</b><em>${esc(S.elem)}: ${esc(n.element)}</em></div></div>`; }
    const showNotif = 'Notification' in window && Notification.permission === 'default';
    el.innerHTML = `<div class="rwrap rfade rwel"><div class="rseal big glow">锦鲤</div>${mailDown ? "" : `<p class="rok">✓ ${esc(S.verified)}</p>`}<h1>${esc(fmt(S.welTitle, { name: u.first || u.name }))}</h1>
      <p class="rlead">${mailDown ? esc(S.welNoMail) : fmt(esc(S.welText), { email: `<b>${esc(u.email)}</b>` })}</p>${sig}
      ${giftCard()}
      <button class="btn rbtn" id="rGo">${esc(S.welBtn)} →</button>
      ${showNotif ? `<button class="link rnotif" id="rNot">${esc(S.notif)}</button>` : ''}</div>`;
    bindGift(el);
    const nb = $('#rNot', el); if (nb) nb.onclick = () => { try { Notification.requestPermission().then(p => { if (p === 'granted' && navigator.serviceWorker) navigator.serviceWorker.ready.then(r => r.showNotification(fmt(S.welTitle, { name: u.first }), { body: fmt(GIFT[lang()].note, { c: SHOP.code }), icon: 'icons/icon-192.png' })); }); } catch (e) { } nb.remove(); };
    $('#rGo', el).onclick = () => { close(); window.dispatchEvent(new Event('koi:user')); };
  }

  function setAppLang(l) {
    const s = document.getElementById('lang');
    if (s) { s.value = l; s.dispatchEvent(new Event('change')); }
    else if (window.__koi && window.__koi.setLang) window.__koi.setLang(l);
    document.documentElement.lang = l;
  }

  /* ---------- open / close ---------- */
  function ensure() {
    if (!el) { el = document.createElement('div'); el.id = 'reg'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    el.hidden = false; document.body.classList.add('onb-open');
    el.onclick = e => { if (!e.target.closest('.rcity')) { const s = $('#rSug', el); if (s) s.hidden = true; } };
  }
  function open(at) {
    mode = 'signup'; onDone = null; ensure();
    const u = get('user', null);
    draft = u ? { first: u.first || u.name, last: u.last, email: u.email, region: u.region } : {};
    step = at === 'about' ? 'about' : 'lang'; slide = 0; render();
  }
  function changeEmail(email, cb) {
    mode = 'change'; onDone = cb || null; ensure(); draft = { email };
    if (email) { step = 'code'; el.innerHTML = '<div class="rwrap"><p class="rlead">…</p></div>'; sendCode(email).then(r => { if (!r.ok) { step = 'email'; } render(); if (!r.ok) { const e = $('#rErr', el); if (e) e.textContent = T().sendFail; } }); }
    else { step = 'email'; render(); }
  }
  function close() { clearInterval(timer); if (el) el.hidden = true; document.body.classList.remove('onb-open'); }
  function profile() { if (!get('user', null)) return open(); if (window.__koi) window.__koi.go('profile'); }

  window.KoiOnb = { open, close, profile, changeEmail, user: () => get('user', null), signsOf, signNames, giftCard, bindGift, _mail: { codeMail, welcomeMail } };
})();
