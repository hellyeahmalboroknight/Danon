import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      title: 'Music Library',
      uploadTitle: 'Upload new track',
      searchLabel: 'Search tracks',
      genreLabel: 'Genre',
      clear: 'Clear',
      uploadButton: 'Upload Track',
      playerReady: 'Select a track to start',
      authorPlaceholder: 'Artist name',
      titlePlaceholder: 'Song name',
      languageToggle: 'UA / EN',
      noTracks: 'No tracks found',
      allGenres: 'All genres',
      selectAudio: 'Select MP3 file',
      selectCover: 'Select cover image',
      uploadedSuccess: 'Track uploaded successfully.',
      uploadError: 'Upload failed, please check your files and try again.',
      audioRequired: 'Please select an MP3 file before uploading.',
      play: 'Play',
      trackAuthor: 'Author',
      noCover: 'No cover',
    },
  },
  ua: {
    translation: {
      title: 'Музична бібліотека',
      uploadTitle: 'Завантажити новий трек',
      searchLabel: 'Пошук треків',
      genreLabel: 'Жанр',
      clear: 'Очистити',
      uploadButton: 'Завантажити трек',
      playerReady: 'Оберіть трек для відтворення',
      authorPlaceholder: 'Ім’я виконавця',
      titlePlaceholder: 'Назва пісні',
      languageToggle: 'UA / EN',
      noTracks: 'Треків не знайдено',
      allGenres: 'Всі жанри',
      selectAudio: 'Оберіть MP3 файл',
      selectCover: 'Оберіть обкладинку',
      uploadedSuccess: 'Трек успішно завантажено.',
      uploadError: 'Завантаження не вдалося, перевірте форму та спробуйте ще раз.',
      audioRequired: 'Будь ласка, оберіть MP3 файл для завантаження.',
      play: 'Програти',
      trackAuthor: 'Автор',
      noCover: 'Немає обкладинки',
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'ua',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
