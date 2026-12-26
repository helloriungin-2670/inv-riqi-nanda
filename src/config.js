// Konfigurasi Undangan Pernikahan — Nanda & Riqi (Tema: The Hills)
export const INVITATION_CONFIG = {
  theme: 'The Hills',
  slug: 'inv-riqi-nanda',

  api: {
    baseUrl: 'https://api.riungin.id',
    eventSlug: 'riqi-nanda',
    eventName: 'Nanda & Riqi',
  },

  couple: {
    displayOrder: 'bride-first',
    shortNames: 'Nanda & Riqi',
    groom: {
      shortName: 'Riqi',
      fullName: 'Fath Thaariq Ramadhan',
      childLabel: 'Putra dari',
      parents: 'Bpk. Yani (Alm.) dan Ibu Endah',
    },
    bride: {
      shortName: 'Nanda',
      fullName: 'Ananda Putri Yudhistira',
      childLabel: 'Putri dari',
      parents: 'Bpk. Abdi dan Ibu Wanda',
    },
  },

  event: {
    dateISO: '2027-01-09',
    timezone: 'Asia/Jakarta',
    startTimeISO: '2027-01-09T17:00:00+07:00',
    endTimeISO: '2027-01-09T21:00:00+07:00',
    dateLabelId: 'Sabtu, 9 Januari 2027',
    dateLabelEn: 'Saturday, 9 January 2027',
    shortDateId: '9 Januari 2027',
    akadTime: '17.00 WIB',
    resepsiTime: '18.30 WIB',
    venueName: 'IBS Food and Coffee',
    venueArea: 'Tangerang, Banten',
    venueAddress: 'Jl. Jenderal Sudirman, RT.005/RW.006, Babakan, Kec. Tangerang, Kota Tangerang, Banten',
    mapsUrl: 'https://maps.app.goo.gl/dsGk7K4XhRP3oxCbA?g_st=ic',
  },

  quote: {
    text: 'Somewhere between two hearts, we found a forever worth choosing.',
    attribution: 'Nanda & Riqi',
  },

  dressCode: {
    enabled: true,
    colorName: 'Hitam',
    subtitle: 'All Black · Evening Attire',
    description:
      'We’d love for everyone to wear black, but if you don’t have anything black, no worries at all! Feel free to wear whatever you like. Just come as you are and enjoy the night with us! ❤️',
  },

  music: {
    enabled: true,
    src: '/assets/wedding-hills-music.mp3?v=20261211c',
  },

  sections: {
    openingQuote: true,
    countdownAndCalendar: true,
    loveStory: false,
    photoGallery: false,
    couplePhotos: false,
    songRequest: false,
    weddingGift: false,
    rsvp: true,
    wishes: true,
    dressCode: true,
    timeline: true,
  },
};

export function getGoogleCalendarUrl() {
  const title = 'Pernikahan Nanda & Riqi';
  const dates = '20270109T170000/20270109T210000';
  const location = `${INVITATION_CONFIG.event.venueName}, ${INVITATION_CONFIG.event.venueAddress}`;
  const details =
    `Pernikahan ${INVITATION_CONFIG.couple.bride.fullName} (Nanda) & ` +
    `${INVITATION_CONFIG.couple.groom.fullName} (Riqi) di ${INVITATION_CONFIG.event.venueName}. ` +
    `Akad Nikah: ${INVITATION_CONFIG.event.akadTime} | Resepsi: ${INVITATION_CONFIG.event.resepsiTime}. ` +
    `Dress Code: ${INVITATION_CONFIG.dressCode.colorName}. ` +
    `Lokasi: ${INVITATION_CONFIG.event.mapsUrl}`;

  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${dates}` +
    '&ctz=Asia%2FJakarta' +
    `&location=${encodeURIComponent(location)}` +
    `&details=${encodeURIComponent(details)}`
  );
}
