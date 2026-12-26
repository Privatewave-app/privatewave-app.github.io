// Both pages: the invitation (/i/#number/code/name) and the front page. What stands behind the # never leaves the browser.
const APP = 'com.berloga.privatewave'
const FILE = 'https://github.com/privatewave-app/privatewave-app.github.io/releases/latest/download/PrivateWave.apk'
const PLAY = 'https://play.google.com/store/apps/details?id=' + APP

const WORDS = {
  en: {
    invites: (name) => `${name} invites you to Private Wave`, invited: 'You are invited to Private Wave', number: 'Number',
    about: 'Calls, video calls and messages with your family and friends',
    install: 'Install the app', play: 'Google Play', file: 'Download the file, 110 MB',
    unknown: 'If you take the file, the phone asks whether it may be installed. Allow it: it is the same app as in Google Play.',
    open: 'Come back here and press', add: (name) => name ? `Add ${name}` : 'Add the contact', openApp: 'Open Private Wave',
    missing: 'Private Wave is not on this phone yet. Begin with step 1.',
    phone: 'Open this link on a phone with Android. The version for iPhone is on its way.', policy: 'Privacy policy'
  },
  ru: {
    invites: (name) => `${name} приглашает вас в Private Wave`, invited: 'Вас приглашают в Private Wave', number: 'Номер',
    about: 'Звонки, видеозвонки и сообщения с родными и друзьями',
    install: 'Установите приложение', play: 'Google Play', file: 'Скачать файл, 110 МБ',
    unknown: 'Если скачать файл, телефон спросит, можно ли его установить. Разрешите: это то же приложение, что и в Google Play.',
    open: 'Вернитесь сюда и нажмите', add: (name) => name ? `Добавить: ${name}` : 'Добавить контакт', openApp: 'Открыть Private Wave',
    missing: 'Private Wave на этом телефоне ещё нет. Начните с шага 1.',
    phone: 'Откройте эту ссылку на телефоне с Android. Версия для iPhone готовится.', policy: 'Политика конфиденциальности'
  },
  uk: {
    invites: (name) => `${name} запрошує вас до Private Wave`, invited: 'Вас запрошують до Private Wave', number: 'Номер',
    about: 'Дзвінки, відеодзвінки та повідомлення з рідними й друзями',
    install: 'Встановіть застосунок', play: 'Google Play', file: 'Завантажити файл, 110 МБ',
    unknown: 'Якщо завантажити файл, телефон запитає, чи можна його встановити. Дозвольте: це той самий застосунок, що й у Google Play.',
    open: 'Поверніться сюди й натисніть', add: (name) => name ? `Додати: ${name}` : 'Додати контакт', openApp: 'Відкрити Private Wave',
    missing: 'Private Wave на цьому телефоні ще немає. Почніть із кроку 1.',
    phone: 'Відкрийте це посилання на телефоні з Android. Версія для iPhone готується.', policy: 'Політика конфіденційності'
  },
  de: {
    invites: (name) => `${name} lädt dich zu Private Wave ein`, invited: 'Du bist zu Private Wave eingeladen', number: 'Nummer',
    about: 'Anrufe, Videoanrufe und Nachrichten mit Familie und Freunden',
    install: 'Installiere die App', play: 'Google Play', file: 'Datei laden, 110 MB',
    unknown: 'Bei der Datei fragt das Telefon, ob sie installiert werden darf. Erlaube es: Es ist dieselbe App wie in Google Play.',
    open: 'Komm hierher zurück und drücke', add: (name) => name ? `${name} hinzufügen` : 'Kontakt hinzufügen', openApp: 'Private Wave öffnen',
    missing: 'Private Wave ist noch nicht auf diesem Telefon. Beginne mit Schritt 1.',
    phone: 'Öffne diesen Link auf einem Telefon mit Android. Die Version für das iPhone ist unterwegs.', policy: 'Datenschutzerklärung'
  }
}

const language = (navigator.languages || [navigator.language]).map((l) => l.slice(0, 2)).find((l) => WORDS[l]) || 'en'
const words = WORDS[language]
document.documentElement.lang = language
const at = (id) => document.getElementById(id)
const intent = (what, scheme, app, otherwise) =>
  `intent://${what}#Intent;scheme=${scheme};package=${app};S.browser_fallback_url=${encodeURIComponent(otherwise)};end`

function invitation() {
  const said = location.hash.slice(1)
  // Nothing else goes into a link that opens the app.
  if (!/^[\w%.~@+-]+(\/[\w%.~+-]*){0,2}$/.test(said)) return null
  try {
    const [address, , name] = said.split('/').map(decodeURIComponent)
    return { said, address, name: (name || '').slice(0, 32) }
  } catch (e) {
    return null
  }
}

function show() {
  const from = invitation()
  const name = from && from.name
  document.title = name ? words.invites(name) : 'Private Wave'
  at('title').textContent = name ? words.invites(name) : from ? words.invited : 'Private Wave'
  at('about').textContent = from ? `${words.number}: ${/^\d{9}$/.test(from.address) ? from.address.replace(/(...)(?=.)/g, '$1\u00A0') : from.address}` : words.about
  at('install').textContent = words.install
  at('play').textContent = words.play
  at('play').href = intent(`details?id=${APP}` + (from ? '&referrer=' + encodeURIComponent('from-' + from.said) : ''), 'market', 'com.android.vending', PLAY)
  at('file').textContent = words.file
  at('file').href = FILE
  at('unknown').textContent = words.unknown
  at('back').textContent = words.open
  at('open').textContent = from ? words.add(name) : words.openApp
  at('open').href = from ? intent('add/' + from.said, 'privatewave', APP, location.origin + '/i/?missing#' + from.said) : intent('open', 'privatewave', APP, location.origin + '/?missing')
  at('missing').textContent = words.missing
  at('missing').hidden = !location.search.includes('missing')
  at('phone').textContent = words.phone
  at('policy').textContent = words.policy
  const isAndroid = /Android/i.test(navigator.userAgent)
  at('steps').hidden = !isAndroid
  at('phone').hidden = isAndroid
}

addEventListener('hashchange', show)
show()
