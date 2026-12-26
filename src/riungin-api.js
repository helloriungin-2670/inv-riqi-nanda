// Integrasi API riungin.id (Mode Privat & Siap Kunci 1 Perangkat)
import { INVITATION_CONFIG } from './config.js?v=20261226c';

const BASE_API_URL = INVITATION_CONFIG.api.baseUrl;
const EVENT_SLUG = INVITATION_CONFIG.api.eventSlug;

/**
 * 1. Helper Device ID (localStorage)
 */
export function getOrCreateDeviceId() {
  if (typeof window === 'undefined') return '';
  try {
    let deviceId = localStorage.getItem('bw_device_id');
    if (!deviceId) {
      deviceId = 'dev_' + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
      localStorage.setItem('bw_device_id', deviceId);
    }
    return deviceId;
  } catch {
    return 'dev_' + Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
  }
}

/**
 * Ambil nilai {uid} dari URL (?uid=... atau route param /{uid})
 */
export function extractUidFromUrl() {
  if (typeof window === 'undefined') return { uid: '', isPreview: false, previewName: '' };
  try {
    const params = new URLSearchParams(window.location.search);
    const isPreview = params.get('preview') === 'true' || params.get('dev') === 'true';
    const previewName = (params.get('to') || params.get('guest') || params.get('nama') || '').replace(/\+/g, ' ').trim();
    let uid = (params.get('uid') || params.get('u') || '').trim();

    if (!uid) {
      const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
      if (
        cleanPath &&
        !cleanPath.includes('.') &&
        cleanPath !== 'admin' &&
        !cleanPath.startsWith('admin/') &&
        cleanPath !== 'api' &&
        cleanPath !== 'tdy-preview'
      ) {
        uid = decodeURIComponent(cleanPath.split('/')[0]).trim();
      }
    }

    return { uid, isPreview, previewName };
  } catch {
    return { uid: '', isPreview: false, previewName: '' };
  }
}

/**
 * 2. Load Data Tamu & Validasi (GET)
 */
export async function fetchGuestRsvp(uid, deviceId) {
  if (!uid || !uid.trim()) {
    return {
      status: 'no_uid',
      error: 'Kode tamu (UID) tidak ditemukan pada tautan undangan.',
    };
  }

  const cleanUid = uid.trim();
  const url = `${BASE_API_URL}/api/events/${EVENT_SLUG}/rsvp/${encodeURIComponent(cleanUid)}?deviceId=${encodeURIComponent(deviceId)}`;
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? window.setTimeout(() => controller.abort(), 10000) : null;

    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'x-device-id': deviceId,
        },
        ...(controller ? { signal: controller.signal } : {}),
      });

      if (timeoutId) window.clearTimeout(timeoutId);

      const data = await res.json().catch(() => null);

      if (res.status === 200 && data) {
        return {
          status: 'success',
          guest: {
            id: data.id,
            uid: data.uid || cleanUid,
            name: data.name || 'Tamu Undangan',
            origin: data.origin || '',
            rsvpStatus: data.rsvpStatus || 'pending',
            pax: typeof data.pax === 'number' && data.pax > 0 ? data.pax : 1,
            rsvpMessage: data.rsvpMessage || data.rsvp_message || '',
            table: data.table || '',
          },
        };
      }

      if (res.status === 403) {
        return {
          status: 'locked',
          code: data?.code || 'DEVICE_LOCKED',
          error: data?.error || 'Undangan ini bersifat privat dan sudah dibuka di perangkat lain',
        };
      }

      if (res.status === 404) {
        return {
          status: 'not_found',
          error: data?.error || 'Data tamu tidak ditemukan',
        };
      }

      if (res.status >= 500 && attempt < maxAttempts) {
        await new Promise((r) => window.setTimeout(r, 600));
        continue;
      }

      return {
        status: 'error',
        error: data?.error || `Terjadi kesalahan saat memuat data tamu (${res.status}).`,
      };
    } catch (err) {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (attempt < maxAttempts) {
        await new Promise((r) => window.setTimeout(r, 600));
        continue;
      }
      return {
        status: 'error',
        error: (err && err.message) || 'Gagal menghubungi server undangan. Periksa koneksi internet Anda.',
      };
    }
  }
}

/**
 * 3. Submit Form RSVP (POST)
 */
export async function submitGuestRsvp({ uid, name, deviceId, rsvpStatus, pax, rsvp_message }) {
  const url = `${BASE_API_URL}/api/events/${EVENT_SLUG}/rsvp`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'x-device-id': deviceId,
      },
      body: JSON.stringify({
        uid,
        name,
        deviceId,
        rsvpStatus,
        pax: typeof pax === 'number' ? pax : 1,
        ...(rsvp_message !== undefined ? { rsvp_message } : {}),
      }),
    });

    const data = await res.json().catch(() => null);
    if (res.ok) {
      return { success: true, data };
    }

    return {
      success: false,
      error: data?.error || 'Gagal mengirim konfirmasi RSVP.',
    };
  } catch (err) {
    return {
      success: false,
      error: (err && err.message) || 'Terjadi kesalahan jaringan saat mengirim RSVP.',
    };
  }
}

/**
 * 4. Daftar Wishes & Prayers (GET)
 */
export async function fetchWishes() {
  const url = `${BASE_API_URL}/api/events/${EVENT_SLUG}/wishes`;
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!res.ok) return [];
    const data = await res.json().catch(() => []);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
