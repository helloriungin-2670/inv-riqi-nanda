import { INVITATION_CONFIG, getGoogleCalendarUrl } from './config.js?v=20261210';
import { submitGuestRsvp } from './riungin-api.js?v=20261210';

export function HillsHero({ React: R, Motion: M, name1, name2, showText, onVideoEnded, language }) {
  const h = R.createElement;
  const reduced = useReducedMotion(R);
  R.useEffect(() => { if (showText) onVideoEnded?.(); }, [showText, onVideoEnded]);
  const id = language === 'id';
  return h('section', { className: 'hills-hero', 'aria-label': id ? `Undangan pernikahan ${name1} dan ${name2}` : `${name1} and ${name2} wedding invitation` },
    h('img', { className: 'hills-hero-art', src: '/assets/lembang-hero.jpg', alt: '', fetchPriority: 'high', decoding: 'async' }),
    h('div', { className: `hills-hero-ivory-wash ${showText ? 'active' : ''}`, 'aria-hidden': true }),
    h('img', { className: 'hills-cloud hills-cloud-one', src: '/assets/nubes-impasto.png', alt: '', decoding: 'async', 'aria-hidden': true }),
    h('img', { className: 'hills-cloud hills-cloud-two', src: '/assets/nubes-impasto.png', alt: '', decoding: 'async', 'aria-hidden': true }),
    h('img', { className: 'hills-branch hills-branch-top', src: '/assets/hydrangea-spray.webp', alt: '', decoding: 'async', 'aria-hidden': true }),
    h('img', { className: 'hills-branch hills-branch-bottom', src: '/assets/hydrangea-spray.webp', alt: '', decoding: 'async', 'aria-hidden': true }),
    h(M.div, {
      className: 'hills-hero-copy',
      initial: { opacity: 0, y: reduced ? 0 : 20 },
      animate: { opacity: showText ? 1 : 0, y: showText ? 0 : 20 },
      transition: { duration: reduced ? 0 : 2.2, ease: [0.25, 0.1, 0.25, 1], delay: reduced ? 0 : 0.3 }
    },
      h('h1', { className: 'hills-names' }, h('span', null, name1), h('span', { className: 'hills-ampersand' }, '&'), h('span', null, name2)),
      h('p', { className: 'hills-invite' }, 'WE INVITE YOU TO', h('br'), 'CELEBRATE OUR WEDDING'),
      h('div', { className: 'hills-date' }, h('span', { className: 'hills-month' }, 'January'), h('span', { className: 'hills-day' }, '9'), h('span', { className: 'hills-weekday' }, 'Saturday'), h('span', { className: 'hills-year' }, '2027')),
      h('p', { className: 'hills-venue-label' }, INVITATION_CONFIG.event.venueName.toUpperCase())
    ),
    h('button', { className: 'hills-scroll', 'aria-label': id ? 'Lihat undangan' : 'Explore invitation', onClick: () => document.getElementById('countdown')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' }) }, h('span', null, '↓')),
    h('div', { className: 'hills-hero-petals', 'aria-hidden': true }, [0, 1, 2, 3, 4].map((i) => h('img', { key: i, className: 'hills-floating-petal', src: `/assets/petalo-${i % 3 + 1}.png`, alt: '', style: { left: `${12 + i * 19}%`, animationDelay: `${-i * 4}s`, animationDuration: `${17 + i * 2}s` } })))
  );
}

function useReducedMotion(R) {
  const [reduced, setReduced] = R.useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  R.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => setReduced(media.matches);
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  }, []);
  return reduced;
}

export function HillsAccessFallback({ React: R, status, errorMessage, onRetry }) {
  const h = R.createElement;

  const fallbackFooter = h('footer', { className: 'hills-fallback-footer' },
    h('a', { href: 'https://riungin.id', target: '_blank', rel: 'noopener noreferrer' },
      'Developed by ',
      h('span', { className: 'font-semibold' }, 'riungin.id')
    )
  );

  if (status === 'loading') {
    return h('div', { className: 'hills-fallback-screen', role: 'status', 'aria-live': 'polite' },
      h('img', { src: '/assets/petalo-crema.png', alt: '', 'aria-hidden': 'true', className: 'pointer-events-none absolute -left-4 top-8 w-20 opacity-75 select-none' }),
      h('img', { src: '/assets/petalo-azul.png', alt: '', 'aria-hidden': 'true', className: 'pointer-events-none absolute -right-4 bottom-8 w-20 opacity-70 select-none' }),
      h('div', { className: 'relative z-10 flex flex-col items-center gap-4' },
        h('img', { src: '/assets/ramita-capullos.png', alt: '', 'aria-hidden': 'true', className: 'w-14 h-auto opacity-85 animate-pulse' }),
        h('p', { className: 'font-display text-4xl md:text-5xl text-foreground' }, INVITATION_CONFIG.couple.shortNames),
        h('p', { className: 'font-body text-xs uppercase tracking-[0.3em] text-olive' }, 'Memuat Undangan…')
      ),
      fallbackFooter
    );
  }

  const copyMap = {
    locked: {
      badge: 'Akses Terbatas · Device Locked',
      title: 'Undangan Privat',
      desc: errorMessage || 'Undangan ini bersifat privat dan sudah dibuka di perangkat lain.',
      hint: 'Jika Anda berganti perangkat atau membutuhkan akses ulang, silakan hubungi Riqi & Nanda untuk membuka kunci perangkat.',
    },
    not_found: {
      badge: 'Tidak Ditemukan',
      title: 'Data Tamu Tidak Ditemukan',
      desc: errorMessage || 'Mohon maaf, kode tamu atau tautan undangan yang Anda gunakan tidak terdaftar.',
      hint: 'Pastikan Anda membuka tautan lengkap yang dibagikan secara resmi oleh kedua mempelai.',
    },
    no_uid: {
      badge: 'Undangan Privat',
      title: 'Tautan Tidak Lengkap',
      desc: errorMessage || 'Undangan pernikahan ini bersifat privat dan memerlukan kode tamu unik (UID) pada tautan URL.',
      hint: 'Silakan buka tautan undangan lengkap yang dikirimkan langsung kepada Anda.',
    },
    error: {
      badge: 'Terjadi Gangguan',
      title: 'Gagal Memuat Undangan',
      desc: errorMessage || 'Terjadi kendala saat menghubungi server undangan. Silakan periksa koneksi internet Anda.',
      hint: 'Silakan coba muat ulang halaman ini dalam beberapa saat.',
    },
  };

  const copy = copyMap[status] || copyMap.error;

  return h('div', { className: 'hills-fallback-screen' },
    h('img', { src: '/assets/petalo-crema.png', alt: '', 'aria-hidden': 'true', className: 'pointer-events-none absolute -left-4 top-8 w-20 opacity-75 select-none md:w-28' }),
    h('img', { src: '/assets/petalo-azul.png', alt: '', 'aria-hidden': 'true', className: 'pointer-events-none absolute -right-4 bottom-8 w-20 opacity-70 select-none md:w-28' }),
    h('article', { className: 'hills-fallback-card' },
      h('span', { className: 'hills-fallback-badge' }, copy.badge),
      h('h1', { className: 'hills-fallback-title' }, copy.title),
      h('div', { 'aria-hidden': 'true', className: 'my-4 flex items-center justify-center gap-3' },
        h('span', { className: 'h-px w-10 bg-olive/35' }),
        h('span', { className: 'h-1.5 w-1.5 rotate-45 border border-olive/55' }),
        h('span', { className: 'h-px w-10 bg-olive/35' })
      ),
      h('p', { className: 'hills-fallback-desc' }, copy.desc),
      h('p', { className: 'hills-fallback-hint' }, copy.hint),
      onRetry && h('button', { type: 'button', onClick: onRetry, className: 'hills-fallback-btn' }, 'Coba Lagi')
    ),
    fallbackFooter
  );
}

export function HillsOpening({ React: R, Motion: M, guestName, onEnter, onStartMusic, onShowHeroText }) {
  const h = R.createElement;
  const [phase, setPhase] = R.useState('idle'); // 'idle' | 'playing' | 'fading' | 'done'
  const [buttonVisible, setButtonVisible] = R.useState(true);
  const [ivoryFade, setIvoryFade] = R.useState(false);
  const videoRef = R.useRef(null);
  const reduced = useReducedMotion(R);
  const transitionStarted = R.useRef(false);
  const fadeTimerRef = R.useRef(null);

  const startTransition = R.useCallback(() => {
    if (transitionStarted.current) return;
    transitionStarted.current = true;
    setIvoryFade(true);
    onShowHeroText?.();
    onEnter?.();
    setPhase('fading');
    fadeTimerRef.current = window.setTimeout(() => {
      setPhase('done');
    }, reduced ? 50 : 1200);
  }, [onShowHeroText, onEnter, reduced]);

  R.useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState === 0) {
      video.load();
    }
    return () => {
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
      if (video) video.pause();
    };
  }, []);

  R.useEffect(() => {
    if (phase !== 'playing') return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let rafId = 0;
    let vfcId = 0;

    const checkFrame = () => {
      if (cancelled || transitionStarted.current) return;
      if (video.currentTime >= 3.4 || video.ended) {
        startTransition();
        return;
      }
      if (typeof video.requestVideoFrameCallback === 'function') {
        vfcId = video.requestVideoFrameCallback(checkFrame);
      } else {
        rafId = window.requestAnimationFrame(checkFrame);
      }
    };

    if (typeof video.requestVideoFrameCallback === 'function') {
      vfcId = video.requestVideoFrameCallback(checkFrame);
    } else {
      rafId = window.requestAnimationFrame(checkFrame);
    }

    return () => {
      cancelled = true;
      if (vfcId && typeof video.cancelVideoFrameCallback === 'function') {
        video.cancelVideoFrameCallback(vfcId);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [phase, startTransition]);

  const open = () => {
    if (phase !== 'idle') {
      if (phase === 'playing') startTransition();
      return;
    }
    setButtonVisible(false);
    setPhase('playing');
    onStartMusic?.();

    const video = videoRef.current;
    if (video) {
      if (video.currentTime > 0.05) {
        video.currentTime = 0;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          startTransition();
        });
      }
    } else {
      startTransition();
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || transitionStarted.current) return;
    if (video.currentTime >= 3.4) {
      startTransition();
    }
  };

  R.useEffect(() => {
    const isOpaque = phase === 'idle' || phase === 'playing';
    document.documentElement.classList.toggle('hills-opening-active', isOpaque);
    const main = document.querySelector('main');
    if (main) main.inert = phase !== 'done';
    return () => {
      document.documentElement.classList.remove('hills-opening-active');
      if (main) main.inert = false;
    };
  }, [phase]);

  if (phase === 'done') return null;

  const displayGuest = guestName && guestName.trim() ? guestName.trim() : '';

  return h('div', {
    className: `hills-opening hills-opening-${phase}`,
    role: 'dialog',
    'aria-modal': true,
    'aria-label': 'Buka undangan pernikahan',
    style: {
      pointerEvents: phase === 'fading' ? 'none' : 'auto',
      transitionDuration: reduced ? '0ms' : undefined
    }
  },
    h('video', {
      ref: videoRef,
      className: 'hills-opening-video',
      src: '/assets/lembang-opening.mp4?v=20261121',
      poster: '/assets/lembang-envelope.jpg',
      playsInline: true,
      'webkit-playsinline': 'true',
      muted: true,
      preload: 'auto',
      disablePictureInPicture: true,
      disableRemotePlayback: true,
      onTimeUpdate: handleTimeUpdate,
      onEnded: startTransition,
      onError: startTransition
    }),

    h('div', {
      className: `hills-ivory-fade ${ivoryFade ? 'hills-ivory-fade-active' : ''}`,
      'aria-hidden': true
    }),

    buttonVisible && h('button', {
      className: 'hills-open-button',
      onClick: open,
      autoFocus: true,
      disabled: phase !== 'idle'
    },
      displayGuest && h('div', { className: 'hills-open-guest' },
        h('span', { className: 'hills-open-guest-prefix' }, 'Kepada Yth.'),
        h('span', { className: 'hills-open-guest-name' }, displayGuest)
      ),
      h('span', { className: 'hills-open-caption' }, INVITATION_CONFIG.couple.shortNames),
      h('span', { className: 'hills-open-hint' }, 'Ketuk untuk membuka undangan')
    ),

    phase === 'playing' && h('button', {
      className: 'hills-skip',
      onClick: startTransition
    }, 'Buka undangan')
  );
}

export function HillsQuote({ React: R, Motion: M }) {
  const h = R.createElement;
  return h('section', {
    id: 'opening-quote',
    className: 'hills-quote-section relative isolate px-6 py-14 md:py-20 overflow-hidden text-center',
    'aria-label': 'Kutipan Pembuka'
  },
    h('img', {
      src: '/assets/petalo-crema.png',
      alt: '',
      'aria-hidden': 'true',
      loading: 'lazy',
      className: 'pointer-events-none absolute -left-4 top-4 z-0 w-16 select-none opacity-80 md:-left-2 md:top-8 md:w-24'
    }),
    h('img', {
      src: '/assets/petalo-azul.png',
      alt: '',
      'aria-hidden': 'true',
      loading: 'lazy',
      className: 'pointer-events-none absolute -right-4 bottom-4 z-0 w-14 select-none opacity-70 md:-right-2 md:bottom-8 md:w-20'
    }),
    h('div', { className: 'relative z-10 mx-auto max-w-2xl' },
      h(M.div, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.8, ease: 'easeOut' }
      },
        h('blockquote', {
          'data-anim': 'pop',
          'data-no-scroll-reveal': 'true',
          className: 'hills-quote-translation max-w-xl mx-auto px-4 text-balance text-lg md:text-2xl'
        }, `“${INVITATION_CONFIG.quote.text}”`),

        h('div', {
          'aria-hidden': 'true',
          'data-anim-ornament': 'true',
          className: 'my-6 flex items-center justify-center gap-3'
        },
          h('span', { className: 'h-px w-12 bg-olive/35' }),
          h('span', { className: 'h-1.5 w-1.5 rotate-45 border border-olive/55' }),
          h('span', { className: 'h-px w-12 bg-olive/35' })
        ),

        h('p', {
          className: 'hills-quote-ref'
        }, `— ${INVITATION_CONFIG.quote.attribution} —`)
      )
    )
  );
}

export function HillsCouple({ React: R, Motion: M }) {
  const h = R.createElement;
  const { groom, bride } = INVITATION_CONFIG.couple;

  return h('section', {
    id: 'couple',
    className: 'hills-couple-section relative isolate',
    'aria-label': 'Mempelai'
  },
    h('div', { 'aria-hidden': true, className: 'pointer-events-none absolute inset-x-0 top-8 -z-20 flex justify-center' },
      h(M.div, {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 1.2 }
      },
        h(M.img, {
          src: '/assets/nubes-impasto.png',
          alt: '',
          animate: { x: [0, 18, -12, 0], y: [0, -6, 4, 0], scale: [1, 1.015, 1.005, 1] },
          transition: { duration: 24, repeat: Infinity, ease: 'easeInOut' },
          className: 'w-[160vw] max-w-none md:w-[95vw] select-none',
          draggable: false
        })
      )
    ),
    h('div', { className: 'relative z-10 mx-auto max-w-2xl' },
      h(M.div, {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: 'mb-10'
      },
        h('h2', { className: 'font-display text-5xl md:text-7xl text-foreground mb-2' }, 'The Couple'),
        h('p', { className: 'font-body text-sm tracking-[0.25em] uppercase text-foreground/60 mb-4' }, 'Mempelai'),
        h('p', {
          'data-anim': 'pop',
          'data-no-scroll-reveal': 'true',
          className: 'font-body text-[15px] md:text-base text-olive/90 max-w-md mx-auto leading-relaxed'
        },
          'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:'
        )
      ),

      h(M.div, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7, delay: 0.1 },
        className: 'hills-couple-person'
      },
        h('h3', { className: 'hills-couple-fullname' }, groom.fullName),
        h('p', {
          'data-anim': 'pop',
          'data-no-scroll-reveal': 'true',
          className: 'hills-couple-parents'
        },
          `${groom.childLabel} ${groom.parents}`
        )
      ),

      h('div', { className: 'my-2' },
        h('span', { className: 'hills-couple-amp', 'data-anim-ornament': 'true' }, '&')
      ),

      h(M.div, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7, delay: 0.2 },
        className: 'hills-couple-person'
      },
        h('h3', { className: 'hills-couple-fullname' }, bride.fullName),
        h('p', {
          'data-anim': 'pop',
          'data-no-scroll-reveal': 'true',
          className: 'hills-couple-parents'
        },
          `${bride.childLabel} ${bride.parents}`
        )
      )
    )
  );
}

export function HillsDressCode({ React: R, Motion: M }) {
  const h = R.createElement;
  const { dressCode } = INVITATION_CONFIG;
  if (!dressCode.enabled) return null;

  return h('section', {
    id: 'dress-code',
    className: 'hills-dress-section',
    'aria-label': 'Dress Code'
  },
    h('img', {
      src: '/assets/petalo-crema.png',
      alt: '',
      'aria-hidden': 'true',
      loading: 'lazy',
      className: 'pointer-events-none absolute -left-4 top-8 z-0 w-14 select-none opacity-75 md:left-4 md:w-20'
    }),
    h('img', {
      src: '/assets/petalo-azul.png',
      alt: '',
      'aria-hidden': 'true',
      loading: 'lazy',
      className: 'pointer-events-none absolute -right-4 bottom-8 z-0 w-14 select-none opacity-70 md:right-4 md:w-20'
    }),
    h(M.div, {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 },
      className: 'relative z-10 mx-auto max-w-xl'
    },
      h('span', { className: 'hills-dress-badge', 'data-anim-ornament': 'true' }, `Dress Code · ${dressCode.colorName}`),
      h('h2', { className: 'title-in-olive font-display text-5xl md:text-7xl mb-3' }, 'Dress Code'),
      h('p', { className: 'font-body text-sm tracking-[0.25em] uppercase text-olive mb-2' }, dressCode.subtitle),
      h('div', { className: 'hills-dress-swatches', 'aria-label': 'Palet warna hitam' },
        h('span', { className: 'hills-dress-swatch', 'data-anim-ornament': 'true', style: { backgroundColor: '#111111' }, title: 'Hitam Pekat' }),
        h('span', { className: 'hills-dress-swatch', 'data-anim-ornament': 'true', style: { backgroundColor: '#1f1e20' }, title: 'Charcoal Black' }),
        h('span', { className: 'hills-dress-swatch', 'data-anim-ornament': 'true', style: { backgroundColor: '#2d292b' }, title: 'Soft Black' })
      ),
      h('p', {
        'data-anim': 'pop',
        'data-no-scroll-reveal': 'true',
        className: 'font-body text-[15px] md:text-base text-olive max-w-md mx-auto leading-relaxed'
      },
        dressCode.description
      )
    )
  );
}

export function HillsSong() {
  return null;
}

export function HillsSongFab() {
  return null;
}

function formatWishDate(iso) {
  if (!iso) return 'Baru saja';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const diffMin = Math.floor((Date.now() - d.getTime()) / 60000);
  if (diffMin < 1) return 'Baru saja';
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function openWeddingCalendar() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod|Macintosh/i.test(ua) && !/Android/i.test(ua)) {
    const summary = 'Pernikahan Riqi & Nanda';
    const desc = `Akad Nikah ${INVITATION_CONFIG.event.akadTime} & Resepsi ${INVITATION_CONFIG.event.resepsiTime} di ${INVITATION_CONFIG.event.venueName}`;
    const loc = `${INVITATION_CONFIG.event.venueName}, ${INVITATION_CONFIG.event.venueAddress}`.replace(/,/g, '\\,');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//riungin.id//Wedding//ID',
      'CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE',
      'TZID:Asia/Jakarta',
      'BEGIN:STANDARD',
      'TZOFFSETFROM:+0700',
      'TZOFFSETTO:+0700',
      'TZNAME:WIB',
      'DTSTART:19700101T000000',
      'END:STANDARD',
      'END:VTIMEZONE',
      'BEGIN:VEVENT',
      'UID:wedding-riqi-nanda-20270109@riungin.id',
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      'DTSTART;TZID=Asia/Jakarta:20270109T170000',
      'DTEND;TZID=Asia/Jakarta:20270109T210000',
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      `LOCATION:${loc}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blobUrl = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'pernikahan-riqi-nanda.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    return;
  }
  window.open(getGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
}

export function HillsRsvpAndWishes({
  React: R,
  Motion: M,
  guest,
  uid,
  deviceId,
  isPreview,
  wishes = [],
  loadingWishes = false,
  onRsvpSuccess,
}) {
  const h = R.createElement;
  const hasPreviousResponse = Boolean(guest && guest.rsvpStatus && guest.rsvpStatus !== 'pending');

  const [editing, setEditing] = R.useState(() => !hasPreviousResponse);
  const [displayName, setDisplayName] = R.useState(() => (guest && guest.name) || '');
  const [attendance, setAttendance] = R.useState(() =>
    guest && guest.rsvpStatus === 'not_attending' ? 'not_attending' : 'attending'
  );
  const [pax, setPax] = R.useState(() => (guest && typeof guest.pax === 'number' && guest.pax > 0 ? guest.pax : 1));
  const [message, setMessage] = R.useState(() => (guest && guest.rsvpMessage) || '');
  const [submitting, setSubmitting] = R.useState(false);
  const [errorText, setErrorText] = R.useState('');
  const [confirmedStatus, setConfirmedStatus] = R.useState(() =>
    hasPreviousResponse ? guest.rsvpStatus : null
  );

  // Prefill from API guest data if already responded or loaded asynchronously
  R.useEffect(() => {
    if (!guest) return;
    if (guest.name) setDisplayName(guest.name);
    if (guest.rsvpStatus && guest.rsvpStatus !== 'pending') {
      setAttendance(guest.rsvpStatus === 'not_attending' ? 'not_attending' : 'attending');
      setPax(typeof guest.pax === 'number' && guest.pax > 0 ? guest.pax : 1);
      if (guest.rsvpMessage) setMessage(guest.rsvpMessage);
      setConfirmedStatus(guest.rsvpStatus);
      setEditing(false);
    }
  }, [guest]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = displayName.trim();
    const cleanMsg = message.trim();
    if (!cleanName) {
      setErrorText('Mohon tuliskan nama Anda.');
      return;
    }

    setErrorText('');
    setSubmitting(true);

    const payload = {
      uid: uid || (guest && guest.uid) || '',
      name: cleanName,
      deviceId,
      rsvpStatus: attendance,
      pax: attendance === 'attending' ? pax : 1,
      rsvp_message: cleanMsg,
    };

    let result;
    if (isPreview) {
      result = { success: true };
    } else {
      result = await submitGuestRsvp(payload);
    }

    setSubmitting(false);

    if (!result.success) {
      setErrorText(result.error || 'Konfirmasi belum tersimpan. Silakan coba kembali.');
      return;
    }

    if (typeof window !== 'undefined' && window.ttq) {
      window.ttq.track('CompleteRegistration', { content_name: 'RSVP' });
    }

    setConfirmedStatus(attendance);
    setEditing(false);
    await onRsvpSuccess?.({
      name: cleanName,
      rsvpStatus: attendance,
      pax: payload.pax,
      rsvpMessage: cleanMsg,
    });
  };

  const stepLabel = (num, label) =>
    h('div', { className: 'mb-3 flex items-baseline gap-3' },
      h('span', { className: 'font-body text-xs tabular-nums tracking-[0.28em] text-foreground/70 md:text-sm' }, num),
      h('span', { className: 'font-body text-sm tracking-wide text-foreground md:text-base' }, label)
    );

  return h('section', { id: 'rsvp', className: 'px-6 pb-[56px] pt-12 overflow-hidden md:pb-[72px] md:pt-16' },
    h('div', { className: 'mx-auto max-w-2xl' },
      h(M.div, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.7, ease: 'easeOut' },
        className: 'relative text-center'
      },
        h('img', { src: '/assets/petalo-crema.png', alt: '', 'aria-hidden': 'true', loading: 'lazy', className: 'pointer-events-none absolute -left-[10px] -top-[21px] z-0 w-[60px] select-none md:-left-[16px] md:-top-[18px] md:w-[100px]' }),
        h('h2', { className: 'relative font-display text-5xl md:text-7xl text-foreground mb-3' }, 'RSVP'),
        h('p', { className: 'font-body text-sm tracking-[0.25em] uppercase text-foreground/70' }, 'Konfirmasi Kehadiran & Ucapan Doa')
      ),

      h(M.div, {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.7, delay: 0.1, ease: 'easeOut' },
        className: 'hills-rsvp-card relative border px-6 pt-10 text-center md:px-10 md:pt-12 pb-8 md:pb-12 border-olive/60 bg-secondary/70 mt-12 md:mt-16'
      },
        h('span', { 'data-anim-ornament': 'true', className: 'hills-rsvp-badge border border-olive/60 bg-background px-3 py-[6px] font-body text-[9px] uppercase tracking-[0.22em] text-olive md:px-5 md:py-2 md:text-[11px] md:tracking-[0.26em]' }, 'RSVP'),
        h('img', { src: '/assets/rama-floral.png', alt: '', 'aria-hidden': 'true', loading: 'lazy', className: 'hills-rsvp-flower-tr' }),
        h('img', { src: '/assets/flor-son-bunyola.png', alt: '', 'aria-hidden': 'true', loading: 'lazy', className: 'hills-rsvp-flower-tl' }),
        h('img', { src: '/assets/flor-blanca.png', alt: '', 'aria-hidden': 'true', loading: 'lazy', className: 'hills-rsvp-flower-bl' }),

        !editing && confirmedStatus
          ? h('div', { className: 'relative z-10 py-4 text-center space-y-5' },
              h('h3', { className: 'font-display text-3xl md:text-4xl text-foreground' }, 'Terima Kasih'),
              h('p', { className: 'font-body text-base text-foreground/85 max-w-md mx-auto leading-relaxed' },
                confirmedStatus === 'attending'
                  ? `Terima kasih ${displayName}, konfirmasi Anda telah kami catat. Sampai bertemu pada Sabtu, 9 Januari 2027.`
                  : `Terima kasih atas konfirmasi dan doa Anda, ${displayName}. Semoga kita dapat bertemu di kesempatan berikutnya.`
              ),
              h('div', { className: 'flex flex-wrap items-center justify-center gap-3 pt-2' },
                h('button', {
                  type: 'button',
                  onClick: openWeddingCalendar,
                  className: 'inline-flex items-center gap-2 border border-olive bg-olive px-5 py-3 font-body text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-olive/90'
                }, 'Simpan ke Google Calendar'),
                h('button', {
                  type: 'button',
                  onClick: () => setEditing(true),
                  className: 'inline-flex items-center gap-2 border border-olive/70 bg-background/85 px-5 py-3 font-body text-xs uppercase tracking-[0.2em] text-olive transition-colors hover:bg-olive/10'
                }, 'Ubah Konfirmasi')
              )
            )
          : h('form', { onSubmit: handleSubmit, className: 'space-y-8 relative z-10 text-left' },
              h('div', null,
                stepLabel('01', 'Nama Lengkap *'),
                h('input', {
                  type: 'text',
                  required: true,
                  maxLength: 80,
                  value: displayName,
                  onChange: (e) => setDisplayName(e.target.value),
                  placeholder: 'Tuliskan nama Anda',
                  className: 'flex h-12 w-full rounded-none border border-olive/70 bg-background px-4 font-body text-sm placeholder:text-olive/50 focus-visible:outline-none focus-visible:border-olive md:text-base'
                })
              ),

              h('div', null,
                stepLabel('02', 'Apakah Anda akan hadir? *'),
                h('div', { className: 'flex flex-col gap-3', role: 'radiogroup', 'aria-label': 'Konfirmasi Kehadiran' },
                  [
                    { value: 'attending', label: 'Dengan senang hati, saya hadir' },
                    { value: 'not_attending', label: 'Maaf, saya belum dapat hadir' },
                  ].map((opt) =>
                    h('label', {
                      key: opt.value,
                      className: `flex cursor-pointer items-center gap-3 border px-4 py-3.5 transition-colors duration-300 md:px-5 md:py-4 ${attendance === opt.value ? 'border-olive bg-olive/10' : 'border-olive/70 bg-transparent hover:border-olive hover:bg-olive/5'}`
                    },
                      h('input', {
                        type: 'radio',
                        name: 'attendance',
                        value: opt.value,
                        checked: attendance === opt.value,
                        onChange: () => setAttendance(opt.value),
                        className: 'accent-current text-olive'
                      }),
                      h('span', { className: 'font-body text-sm leading-snug text-olive md:text-base' }, opt.label)
                    )
                  )
                )
              ),

              attendance === 'attending' && h('div', null,
                stepLabel('03', 'Jumlah Tamu yang Hadir'),
                h('div', { className: 'inline-flex items-stretch border border-olive/70 bg-background/70' },
                  h('button', {
                    type: 'button',
                    'aria-label': 'Kurangi',
                    disabled: pax <= 1,
                    onClick: () => setPax((p) => Math.max(1, p - 1)),
                    className: 'flex h-11 w-11 items-center justify-center text-olive transition-colors hover:bg-olive/10 disabled:opacity-30'
                  }, '−'),
                  h('span', { className: 'flex w-12 items-center justify-center border-x border-olive/45 text-lg tabular-nums text-olive' }, pax),
                  h('button', {
                    type: 'button',
                    'aria-label': 'Tambah',
                    disabled: pax >= 5,
                    onClick: () => setPax((p) => Math.min(5, p + 1)),
                    className: 'flex h-11 w-11 items-center justify-center text-olive transition-colors hover:bg-olive/10 disabled:opacity-30'
                  }, '+')
                )
              ),

              h('div', null,
                stepLabel(attendance === 'attending' ? '04' : '03', 'Ucapan & Doa untuk Mempelai'),
                h('textarea', {
                  rows: 3,
                  maxLength: 500,
                  value: message,
                  onChange: (e) => setMessage(e.target.value),
                  placeholder: 'Tuliskan doa dan ucapan hangat Anda untuk Riqi & Nanda.',
                  className: 'min-h-[110px] w-full rounded-none border border-olive/70 bg-background px-4 py-3 font-body text-sm placeholder:text-olive/50 focus-visible:outline-none focus-visible:border-olive md:text-base'
                })
              ),

              errorText && h('p', { className: 'font-body text-sm text-red-500' }, errorText),

              h('button', {
                type: 'submit',
                disabled: submitting,
                className: 'w-full rounded-none bg-olive px-6 py-4 font-body text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-olive/90 md:py-5 md:text-sm'
              }, submitting ? 'Menyimpan…' : 'Kirim Konfirmasi & Ucapan')
            )
      ),

      h('div', { id: 'ucapan-doa', className: 'hills-wishes-wrap' },
        h('div', { className: 'text-center mb-6' },
          h('h3', { className: 'font-display text-3xl md:text-5xl text-foreground mb-1' }, 'Ucapan & Doa'),
          h('p', { className: 'font-body text-xs tracking-[0.24em] uppercase text-foreground/60' }, 'Wishes & Blessings')
        ),
        loadingWishes
          ? h('div', { className: 'hills-wish-card text-center' },
              h('p', { className: 'hills-wish-message' }, 'Memuat ucapan & doa…')
            )
          : wishes.length === 0
            ? h('div', { className: 'hills-wish-card text-center' },
                h('p', { className: 'hills-wish-message' }, 'Jadilah yang pertama menuliskan doa dan ucapan hangat untuk Riqi & Nanda.')
              )
            : h('div', { className: 'hills-wishes-list' },
                wishes
                  .filter((w) => (w.rsvp_message || w.message || '').trim())
                  .map((w, idx) =>
                    h('article', { key: `${w.name}-${idx}`, className: 'hills-wish-card' },
                      h('div', { className: 'hills-wish-header' },
                        h('span', { className: 'hills-wish-author' }, w.name)
                      ),
                      h('p', { className: 'hills-wish-message' }, w.rsvp_message || w.message),
                      w.createdAt && h('p', { className: 'hills-wish-time' }, formatWishDate(w.createdAt))
                    )
                  )
              ),
        h('p', { className: 'hills-riungin-credit' },
          'Buku Tamu & RSVP didukung oleh ',
          h('a', { href: 'https://riungin.id', target: '_blank', rel: 'noopener noreferrer' }, 'riungin.id')
        )
      )
    )
  );
}

// Pop Animation (inv-lely-fitra style for longer prose/phrases) + Scroll-Reveal for all texts & ornaments
if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  (() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const EXCLUDE =
      '[data-no-scroll-reveal], .hills-hero, .hills-opening, .hills-hero-petals, nav, dialog, [role="dialog"]';
    const POP_EXCLUDE = '.hills-hero, .hills-opening, .hills-wish-card, .hills-riungin-credit, form, nav, dialog, [role="dialog"]';
    const TARGET = [
      'button',
      'a',
      'img',
      'svg',
      'h1',
      'h2',
      'h3',
      'h4',
      'p',
      'blockquote',
      'label',
      'input',
      'select',
      'textarea',
      '[data-anim-ornament]',
      '.hills-dress-badge',
      '.hills-dress-swatch',
      '.hills-couple-amp',
      '.hills-rsvp-badge',
      '.hills-wish-card',
      '.hills-riungin-credit',
    ].join(', ');
    const ASSET = 'img, svg, [data-anim-ornament], .hills-dress-swatch';

    let srObserver = null;
    let popObserver = null;
    let items = [];
    let attachedMain = null;
    const timers = new Set();

    const clearTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };

    const scheduleDone = (el, delayMs) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (el.dataset.sr === 'in') el.dataset.sr = 'done';
      }, delayMs + 860);
      timers.add(id);
    };

    const revealBatch = (elements) => {
      elements.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        if (Math.abs(ra.top - rb.top) > 16) return ra.top - rb.top;
        return ra.left - rb.left;
      });
      elements.forEach((el, idx) => {
        const delay = Math.min(idx * 80, 480);
        el.style.setProperty('--sr-delay', `${delay}ms`);
        el.dataset.sr = 'in';
        scheduleDone(el, delay);
      });
    };

    const splitIntoPopWords = (el) => {
      if (el.dataset.popInitialized === 'true') return;
      el.dataset.popInitialized = 'true';
      el.setAttribute('data-no-scroll-reveal', 'true');
      el.classList.remove('sr-item');
      delete el.dataset.sr;

      const rawText = el.textContent || '';
      if (!rawText.trim()) return;

      const lines = rawText.split('\n');
      const frag = document.createDocumentFragment();
      const units = [];

      lines.forEach((line, lineIdx) => {
        if (lineIdx > 0) frag.appendChild(document.createElement('br'));
        const tokens = line.split(/(\s+)/);
        for (const token of tokens) {
          if (!token) continue;
          if (/^\s+$/.test(token)) {
            frag.appendChild(document.createTextNode(token));
          } else {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'anim-unit';
            wordSpan.textContent = token;
            frag.appendChild(wordSpan);
            units.push(wordSpan);
          }
        }
      });

      el.replaceChildren(frag);
      if (!units.length) return;

      const n = units.length;
      const totalBudgetMs = Number(el.dataset.animDur || 1800);
      const baseStagger = 110;
      const baseDur = 760;
      const rawDelays = units.map((_, i) => i * (baseStagger * (1 - 0.1 * Math.min(1, i / 200))));
      const rawTotal = (rawDelays[n - 1] || 0) + baseDur;
      const fitScale = rawTotal > totalBudgetMs ? totalBudgetMs / rawTotal : 1;
      const unitDur = Math.max(420, Math.round(baseDur * fitScale));

      units.forEach((span, i) => {
        const d = Math.round(rawDelays[i] * fitScale);
        span.style.setProperty('--unit-delay', `${d}ms`);
        span.style.setProperty('--unit-dur', `${unitDur}ms`);
      });
      el.dataset.animTotalMs = String(Math.round((rawDelays[n - 1] || 0) * fitScale) + unitDur);
    };

    const setup = () => {
      const main = document.querySelector('main');
      if (!main) return;
      if (srObserver) srObserver.disconnect();
      if (popObserver) popObserver.disconnect();
      clearTimers();

      const active =
        !reducedMotion.matches &&
        !main.inert &&
        !document.documentElement.classList.contains('hills-opening-active');

      document.documentElement.classList.toggle('anim-ready', active);
      main.classList.add('sr-root');
      main.classList.toggle('sr-active', active);

      // Auto-tag long prose texts (such as Celebration address detail & Timeline intro) for inv-lely-fitra pop animation
      main.querySelectorAll('p, blockquote').forEach((el) => {
        if (el.closest(POP_EXCLUDE)) return;
        if (!el.dataset.anim && (el.textContent || '').trim().length >= 38) {
          el.dataset.anim = 'pop';
          el.setAttribute('data-no-scroll-reveal', 'true');
        }
      });

      const popEls = [...main.querySelectorAll('[data-anim="pop"]')];
      popEls.forEach(splitIntoPopWords);

      if (!active) {
        items.forEach((el) => { el.dataset.sr = 'done'; });
        popEls.forEach((el) => { el.classList.add('is-inview', 'is-anim-done'); });
        return;
      }

      popObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target;
            if (!el.classList.contains('is-inview')) {
              el.classList.add('is-inview');
              const totalMs = Number(el.dataset.animTotalMs || 1800) + 220;
              const tid = window.setTimeout(() => {
                timers.delete(tid);
                el.classList.add('is-anim-done');
              }, totalMs);
              timers.add(tid);
            }
            popObserver.unobserve(el);
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      popEls.forEach((el) => {
        if (!el.classList.contains('is-anim-done')) popObserver.observe(el);
      });

      const rootRect = main.getBoundingClientRect();
      const rootCenterX = rootRect.left + rootRect.width / 2;
      const candidates = [...main.querySelectorAll(TARGET)];
      const selected = [];
      const selectedSet = new Set();

      for (const el of candidates) {
        if (el.closest(EXCLUDE)) continue;
        if (el.style.opacity === '0') continue;

        let ancestor = el.parentElement;
        let insideSelected = false;
        while (ancestor && ancestor !== main) {
          if (selectedSet.has(ancestor)) {
            insideSelected = true;
            break;
          }
          ancestor = ancestor.parentElement;
        }
        if (insideSelected) continue;

        const cs = window.getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (cs.position === 'fixed' || cs.position === 'sticky') continue;
        if (cs.animationName && cs.animationName !== 'none') continue;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        const tag = el.tagName.toLowerCase();
        if (tag === 'svg' && rect.width < 18 && rect.height < 18) continue;
        if (tag === 'img' && cs.position === 'absolute') {
          const parent = el.offsetParent;
          if (parent) {
            const pr = parent.getBoundingClientRect();
            if (pr.width > 0 && pr.height > 0 && rect.width >= pr.width * 0.88 && rect.height >= pr.height * 0.88) {
              continue;
            }
          }
        }

        const hasTranslate = Boolean(cs.translate && cs.translate !== 'none');
        const hasScale = Boolean(cs.scale && cs.scale !== 'none');
        if (hasTranslate || hasScale) {
          el.dataset.srFade = 'true';
        } else if (el.matches(ASSET)) {
          const dx = rect.left + rect.width / 2 - rootCenterX;
          el.style.setProperty('--sr-x', dx < -42 ? '-16px' : dx > 42 ? '16px' : '0px');
          el.style.setProperty('--sr-y', '18px');
          el.style.setProperty('--sr-scale', '0.96');
        } else {
          el.style.setProperty('--sr-x', '0px');
          el.style.setProperty('--sr-y', '18px');
          el.style.setProperty('--sr-scale', '1');
        }

        el.classList.add('sr-item');
        el.dataset.sr = rect.bottom < 0 ? 'done' : 'out';
        selected.push(el);
        selectedSet.add(el);
      }

      items = selected;
      srObserver = new IntersectionObserver(
        (entries) => {
          const entering = [];
          for (const entry of entries) {
            const el = entry.target;
            if (entry.isIntersecting) {
              if (el.dataset.sr === 'out') entering.push(el);
            } else if (
              entry.boundingClientRect.top >= window.innerHeight + 60 &&
              !el.matches(':focus-within') &&
              !el.matches('input, select, textarea')
            ) {
              el.style.setProperty('--sr-delay', '0ms');
              el.dataset.sr = 'out';
            }
          }
          if (entering.length) window.requestAnimationFrame(() => revealBatch(entering));
        },
        { threshold: 0.04, rootMargin: '0px 0px -32px 0px' }
      );
      items.forEach((el) => srObserver.observe(el));

      if (attachedMain !== main) {
        attachedMain = main;
        new MutationObserver(setup).observe(main, { attributes: true, attributeFilter: ['inert'] });
        main.addEventListener('focusin', (e) => {
          const item = e.target?.closest?.('.sr-item');
          if (item && item.dataset.sr === 'out') {
            item.style.setProperty('--sr-delay', '0ms');
            item.dataset.sr = 'done';
          }
        });
      }
    };

    new MutationObserver(setup).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    reducedMotion.addEventListener('change', setup);

    const waitForMain = () => {
      if (document.querySelector('main')) {
        setup();
      } else {
        window.setTimeout(waitForMain, 120);
      }
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', waitForMain, { once: true });
    } else {
      waitForMain();
    }
  })();
}
