// Both pages: the invitation (/i/#number/code/name) and the front page. What stands behind the # goes nowhere from here, except with the
// person who presses a button: into the app, or into Google Play and the clipboard, where the app finds it once it is installed.
const APP = 'com.berloga.privatewave'
const FILE = 'https://github.com/privatewave-app/privatewave-app.github.io/releases/latest/download/PrivateWave.apk'
const PLAY = 'https://play.google.com/store/apps/details?id=' + APP

const WORDS = {
  en: {
    invites: (name) => `${name} invites you to Private Wave`, isThere: (name) => `${name} is in Private Wave`, invited: 'You are invited to Private Wave', number: 'Number',
    about: 'Calls, video calls and messages with your family and friends',
    install: 'Install the app', play: 'Google Play', file: 'Download the file, 110 MB',
    unknown: 'If you take the file, the phone asks whether it may be installed. Allow it: it is the same app as in Google Play.',
    open: 'Come back here and press', start: 'Open the app, write your name and press “Start”', then: 'You will be in each other\'s contacts at once.', has: (name) => `Is the app here already, or does it not name ${name}? Come back and press`, add: (name) => name ? `Add ${name}` : 'Add the contact', openApp: 'Open Private Wave',
    missing: 'Private Wave is not on this phone yet, or the version is too old. Begin with step 1.',
    phone: 'Open this link on a phone.', apple: 'Private Wave for iPhone is not in the App Store yet. If it is on this iPhone already, press the button.', policy: 'Privacy policy'
  },
  ru: {
    invites: (name) => `${name} приглашает вас в Private Wave`, isThere: (name) => `${name} в Private Wave`, invited: 'Вас приглашают в Private Wave', number: 'Номер',
    about: 'Звонки, видеозвонки и сообщения с родными и друзьями',
    install: 'Установите приложение', play: 'Google Play', file: 'Скачать файл, 110 МБ',
    unknown: 'Если скачать файл, телефон спросит, можно ли его установить. Разрешите: это то же приложение, что и в Google Play.',
    open: 'Вернитесь сюда и нажмите', start: 'Откройте приложение, напишите своё имя и нажмите «Начать»', then: 'Вы сразу будете друг у друга в контактах.', has: (name) => `Приложение уже стоит, или ${name} там не появится? Вернитесь сюда и нажмите`, add: (name) => name ? `Добавить: ${name}` : 'Добавить контакт', openApp: 'Открыть Private Wave',
    missing: 'Private Wave на этом телефоне ещё нет, или версия слишком старая. Начните с шага 1.',
    phone: 'Откройте эту ссылку на телефоне.', apple: 'Private Wave для iPhone пока нет в App Store. Если приложение на этом iPhone уже стоит, нажмите кнопку.', policy: 'Политика конфиденциальности'
  },
  uk: {
    invites: (name) => `${name} запрошує вас до Private Wave`, isThere: (name) => `${name} у Private Wave`, invited: 'Вас запрошують до Private Wave', number: 'Номер',
    about: 'Дзвінки, відеодзвінки та повідомлення з рідними й друзями',
    install: 'Встановіть застосунок', play: 'Google Play', file: 'Завантажити файл, 110 МБ',
    unknown: 'Якщо завантажити файл, телефон запитає, чи можна його встановити. Дозвольте: це той самий застосунок, що й у Google Play.',
    open: 'Поверніться сюди й натисніть', start: 'Відкрийте застосунок, напишіть своє ім’я та натисніть «Почати»', then: 'Ви одразу будете одне в одного в контактах.', has: (name) => `Застосунок уже є, або ${name} там не з’явиться? Поверніться сюди й натисніть`, add: (name) => name ? `Додати: ${name}` : 'Додати контакт', openApp: 'Відкрити Private Wave',
    missing: 'Private Wave на цьому телефоні ще немає, або версія застаріла. Почніть із кроку 1.',
    phone: 'Відкрийте це посилання на телефоні.', apple: 'Private Wave для iPhone поки немає в App Store. Якщо застосунок на цьому iPhone вже є, натисніть кнопку.', policy: 'Політика конфіденційності'
  },
  de: {
    invites: (name) => `${name} lädt dich zu Private Wave ein`, isThere: (name) => `${name} ist in Private Wave`, invited: 'Du bist zu Private Wave eingeladen', number: 'Nummer',
    about: 'Anrufe, Videoanrufe und Nachrichten mit Familie und Freunden',
    install: 'Installiere die App', play: 'Google Play', file: 'Datei laden, 110 MB',
    unknown: 'Bei der Datei fragt das Telefon, ob sie installiert werden darf. Erlaube es: Es ist dieselbe App wie in Google Play.',
    open: 'Komm hierher zurück und drücke', start: 'Öffne die App, schreibe deinen Namen und drücke „Los geht’s“', then: 'Ihr seid sofort gegenseitig in den Kontakten.', has: (name) => `Ist die App schon da, oder nennt sie ${name} nicht? Komm zurück und drücke`, add: (name) => name ? `${name} hinzufügen` : 'Kontakt hinzufügen', openApp: 'Private Wave öffnen',
    missing: 'Private Wave ist noch nicht auf diesem Telefon, oder die Version ist zu alt. Beginne mit Schritt 1.',
    phone: 'Öffne diesen Link auf einem Telefon.', apple: 'Private Wave für das iPhone ist noch nicht im App Store. Ist die App schon auf diesem iPhone, drücke den Knopf.', policy: 'Datenschutzerklärung'
  }
}

const language = (navigator.languages || [navigator.language]).map((l) => l.slice(0, 2)).find((l) => WORDS[l]) || 'en'
const words = WORDS[language]
document.documentElement.lang = language
const at = (id) => document.getElementById(id)
const intent = (what, scheme, app, otherwise) =>
  `intent://${what}#Intent;scheme=${scheme};package=${app};S.browser_fallback_url=${encodeURIComponent(otherwise)};end`

// Anybody can write a link to this page, and what it shows must not look like a message of ours: no other number than one of nine digits or an
// email address, and no name in which there is a number or a link.
function invitation() {
  const said = location.hash.slice(1)
  if (!/^[\w%.~@+*-]+(\/[\w%.~+*-]*){0,2}$/.test(said)) return null
  try {
    const [address, code, name] = said.split('/').map(decodeURIComponent)
    if (!/^([1-9]\d{8}|[\w.+-]{1,64}@[\w-]{1,63}(\.[\w-]{2,63}){1,3})$/.test(address)) return null
    const isName = name && name.length <= 32 && !/[\p{Cc}\u202A-\u202E\u2066-\u2069:/@]/u.test(name) && !/\d{3}|www/i.test(name.replace(/[\s-]/g, ''))
    // Without a code of the sender it is about somebody else, who need not know of it.
    return { said, address, name: isName ? name : '', isTheirs: /^[a-z]{10}$/.test(code) }
  } catch (e) {
    return null
  }
}

// Where the app is taken as a file, it finds the invitation in the clipboard when it is opened for the first time, and nobody has to come back.
function keep(link) {
  const byHand = () => {
    const field = document.createElement('textarea')
    field.value = link
    document.body.append(field)
    field.select()
    document.execCommand('copy')
    field.remove()
  }
  if (navigator.clipboard) navigator.clipboard.writeText(link).catch(byHand)
  else byHand()
}

function show() {
  // Another page could put this one under a finger that means something else.
  if (window.top !== window) return
  const from = invitation()
  const name = from && from.name
  const named = name && (from.isTheirs ? words.invites(name) : words.isThere(name))
  document.title = named || 'Private Wave'
  at('title').textContent = named || (from ? words.invited : 'Private Wave')
  at('about').textContent = from ? `${words.number}: ${from.address.replace(/^(\d{3})(\d{3})(\d{3})$/, '$1\u00A0$2\u00A0$3')}` : words.about
  at('install').textContent = words.install
  at('play').textContent = words.play
  at('play').href = intent(`details?id=${APP}` + (from ? '&referrer=' + encodeURIComponent('from-' + from.said) : ''), 'market', 'com.android.vending', PLAY)
  at('file').textContent = words.file
  at('file').href = FILE
  at('unknown').textContent = words.unknown
  // The app adds the two by itself. The button is only for those who have it already.
  const isAdded = Boolean(from && from.isTheirs && name)
  at('back').textContent = isAdded ? words.start : words.open
  at('then').textContent = words.then
  at('has').textContent = words.has(name)
  at('then').hidden = at('has').hidden = !isAdded
  at('open').className = isAdded ? 'button quiet' : 'button yes'
  at('play').onclick = at('file').onclick = () => { if (from) keep(location.origin + '/i/#' + from.said) }
  at('open').textContent = from ? words.add(name) : words.openApp
  at('open').href = from ? intent('add/' + from.said, 'privatewave', APP, location.origin + '/i/?missing#' + from.said) : intent('open', 'privatewave', APP, location.origin + '/?missing')
  at('missing').textContent = words.missing
  at('missing').hidden = !location.search.includes('missing')
  at('phone').textContent = words.phone
  at('policy').textContent = words.policy
  // A tablet that asks for the pages of a computer calls itself one.
  const isAndroid = /Android/i.test(navigator.userAgent) || /Linux/i.test(navigator.userAgent) && navigator.maxTouchPoints > 0
  const isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent) || /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1
  at('steps').hidden = !isAndroid
  at('phone').hidden = isAndroid
  // An iPhone opens the app by its own kind of link, and asks before it does.
  if (isApple) at('phone').textContent = words.apple
  at('apple').hidden = !isApple
  at('apple').textContent = at('open').textContent
  at('apple').href = from ? 'privatewave://add/' + from.said : 'privatewave://open'
}

addEventListener('hashchange', show)
// Whoever comes back to this page may have installed the app meanwhile.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden' || !location.search) return
  history.replaceState(null, '', location.pathname + location.hash)
  show()
})
show()
