import { Buffer } from 'node:buffer';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import {
  buildCustomerServiceWaMessage,
  generateCsTicketCode,
  MAX_COMPLAINT_PHOTO_BYTES,
  MAX_COMPLAINT_PHOTOS,
  validateFeedbackPayload,
  type CustomerFeedbackPayload,
  type FeedbackCategory,
  type FeedbackSubmissionRecord,
} from '../src/utils/feedbackLogic.ts';

export const DEFAULT_CS_WA_TARGET = '6283821846574';

export type AllowedImageMime =
  | 'image/png'
  | 'image/jpeg'
  | 'image/webp'
  | 'image/gif';

export type TicketWorkflowStatus = 'Baru' | 'Diproses' | 'Selesai';

export type DeliveryProvider =
  | 'fonnte'
  | 'whatsapp_cloud'
  | 'webhook'
  | 'inbox_only';

export interface IncomingPhotoInput {
  name: string;
  dataUrl: string;
}

export interface DecodedUploadImage {
  originalName: string;
  mimeType: AllowedImageMime;
  ext: 'png' | 'jpg' | 'webp' | 'gif';
  buffer: Buffer;
}

export interface StoredPhotoMeta {
  id: string;
  originalName: string;
  storedFileName: string;
  mimeType: AllowedImageMime;
  sizeBytes: number;
}

export interface ComplaintDeliveryReport {
  savedToCsInbox: boolean;
  waGatewayConfigured: boolean;
  waSent: boolean;
  provider: DeliveryProvider;
  targetNumberDisplay: string;
  detail: string;
  attemptedAt: string;
}

export interface StoredComplaintTicket extends FeedbackSubmissionRecord {
  status: TicketWorkflowStatus;
  photos: StoredPhotoMeta[];
  evidenceImageFileName?: string;
  delivery: ComplaintDeliveryReport;
}

export interface AdminAuthStateFile {
  passcodeHash: string;
  claimedAt: string;
}

export interface GatewayConfigStatus {
  waGatewayConfigured: boolean;
  provider: DeliveryProvider;
  targetWaDigits: string;
  targetWaDisplay: string;
}

const VALID_CATEGORIES = new Set<FeedbackCategory>([
  'Tanya Menu & Pesanan',
  'Kritik & Keluhan',
  'Saran & Masukan',
  'Pesan Nasi Kotak / Acara',
]);

export function sanitizeOriginalFileName(rawName: string): string {
  const base = path.basename(String(rawName || 'bukti.png'));
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  return cleaned || 'bukti.png';
}

export function sanitizePathToken(raw: string): string {
  return String(raw || '').replace(/[^a-zA-Z0-9._-]/g, '');
}

export function resolveConfinedPath(baseDir: string, fileName: string): string {
  const raw = String(fileName || '');
  if (
    !raw ||
    raw.includes('/') ||
    raw.includes('\\') ||
    raw.includes('..') ||
    raw === '.'
  ) {
    throw new Error('Nama file tidak valid.');
  }
  const safeName = sanitizePathToken(raw);
  if (!safeName || safeName !== raw) {
    throw new Error('Nama file tidak valid.');
  }
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, safeName);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('Akses file di luar direktori yang diizinkan.');
  }
  return resolvedTarget;
}

function hasValidImageMagicBytes(
  buf: Buffer,
  mimeType: AllowedImageMime
): boolean {
  if (buf.length < 12) return false;
  if (mimeType === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (mimeType === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/gif') {
    const header = buf.subarray(0, 6).toString('ascii');
    return header === 'GIF87a' || header === 'GIF89a';
  }
  if (mimeType === 'image/webp') {
    const riff = buf.subarray(0, 4).toString('ascii');
    const webp = buf.subarray(8, 12).toString('ascii');
    return riff === 'RIFF' && webp === 'WEBP';
  }
  return false;
}

export function decodeAndValidateImageDataUrl(
  dataUrl: string,
  fileName: string,
  maxBytes = MAX_COMPLAINT_PHOTO_BYTES
): DecodedUploadImage {
  if (typeof dataUrl !== 'string') {
    throw new Error('Format data foto tidak valid.');
  }
  const match = /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    dataUrl.trim()
  );
  if (!match) {
    throw new Error(
      `Foto "${sanitizeOriginalFileName(fileName)}" harus berformat PNG, JPG, WEBP, atau GIF.`
    );
  }
  const rawMime = match[1].toLowerCase();
  const mimeType: AllowedImageMime =
    rawMime === 'image/jpg' ? 'image/jpeg' : (rawMime as AllowedImageMime);
  const b64Payload = match[2].replace(/\s+/g, '');
  const buffer = Buffer.from(b64Payload, 'base64');

  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new Error(
      `Ukuran foto "${sanitizeOriginalFileName(fileName)}" melebihi batas maksimal.`
    );
  }
  if (!hasValidImageMagicBytes(buffer, mimeType)) {
    throw new Error(
      `Isi file "${sanitizeOriginalFileName(fileName)}" tidak sesuai signature gambar ${mimeType}.`
    );
  }

  const extMap: Record<AllowedImageMime, 'png' | 'jpg' | 'webp' | 'gif'> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };

  return {
    originalName: sanitizeOriginalFileName(fileName),
    mimeType,
    ext: extMap[mimeType],
    buffer,
  };
}

export function isPrivateOrBlockedHostname(hostname: string): boolean {
  const lower = hostname.trim().toLowerCase();
  if (!lower) return true;
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower === '[::1]' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 192 && b === 168) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
  }
  if (lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) {
    return true;
  }
  return false;
}

export function validateExternalWebhookUrl(rawUrl: string): URL | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') {
    return null;
  }
  if (isPrivateOrBlockedHostname(parsed.hostname)) {
    return null;
  }
  return parsed;
}

export function normalizeWaDigits(raw?: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length < 9) return DEFAULT_CS_WA_TARGET;
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function sanitizeAsciiHeaderToken(
  raw: string,
  envName: string
): string {
  const stripped = String(raw || '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .trim();
  if (!stripped) {
    throw new Error(`${envName} kosong.`);
  }
  if (!/^[\x21-\x7E]+$/.test(stripped)) {
    throw new Error(
      `Nilai ${envName} di Settings → Secrets bukan token asli (terdeteksi simbol titik/spasi seperti "••••"). Buka akun gateway Anda, klik tombol Copy Token asli, lalu tempel ulang tanpa tanda kutip atau titik.`
    );
  }
  return stripped;
}

export function formatWaNumberDisplay(digits: string): string {
  const local = digits.startsWith('62') ? `0${digits.slice(2)}` : digits;
  if (local.length >= 11) {
    return `${local.slice(0, 4)}-${local.slice(4, 8)}-${local.slice(8)}`;
  }
  return local;
}

export function inspectGatewayConfig(
  env: Record<string, string | undefined> = process.env
): GatewayConfigStatus {
  const targetWaDigits = normalizeWaDigits(env.CS_TARGET_WA);
  const targetWaDisplay = formatWaNumberDisplay(targetWaDigits);
  const hasFonnte = Boolean(env.FONNTE_TOKEN && env.FONNTE_TOKEN.trim());
  const hasCloud = Boolean(
    env.WHATSAPP_CLOUD_TOKEN &&
      env.WHATSAPP_CLOUD_TOKEN.trim() &&
      env.WHATSAPP_PHONE_NUMBER_ID &&
      env.WHATSAPP_PHONE_NUMBER_ID.trim()
  );
  const hasWebhook = Boolean(
    env.CS_WEBHOOK_URL && validateExternalWebhookUrl(env.CS_WEBHOOK_URL)
  );

  let provider: DeliveryProvider = 'inbox_only';
  if (hasFonnte) {
    provider = 'fonnte';
  } else if (hasCloud) {
    provider = 'whatsapp_cloud';
  } else if (hasWebhook) {
    provider = 'webhook';
  }

  return {
    waGatewayConfigured: provider !== 'inbox_only',
    provider,
    targetWaDigits,
    targetWaDisplay,
  };
}

export function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function verifyPlainPasscodeTimingSafe(
  candidate: string,
  expected: string
): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function signAdminSessionToken(
  secret: Buffer,
  ttlMs = 12 * 60 * 60 * 1000
): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'cs-admin',
      exp: Date.now() + ttlMs,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string,
  secret: Buffer
): boolean {
  if (!token || typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      decoded.role === 'cs-admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export class ComplaintStore {
  private readonly rootDir: string;
  private readonly uploadsDir: string;
  private readonly ticketsFile: string;
  private readonly authFile: string;
  private writeChain: Promise<unknown> = Promise.resolve();

  constructor(rootDir = path.resolve(process.cwd(), 'data', 'complaints')) {
    this.rootDir = rootDir;
    this.uploadsDir = path.join(rootDir, 'uploads');
    this.ticketsFile = path.join(rootDir, 'tickets.json');
    this.authFile = path.join(rootDir, 'admin-auth.json');
  }

  private async ensureDirs(): Promise<void> {
    await fs.mkdir(this.uploadsDir, { recursive: true });
  }

  private enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
    const run = this.writeChain.then(task, task);
    this.writeChain = run.catch(() => undefined);
    return run;
  }

  async readTickets(): Promise<StoredComplaintTicket[]> {
    await this.ensureDirs();
    try {
      const raw = await fs.readFile(this.ticketsFile, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as StoredComplaintTicket[]) : [];
    } catch (err: unknown) {
      if (
        err &&
        typeof err === 'object' &&
        'code' in err &&
        err.code === 'ENOENT'
      ) {
        return [];
      }
      throw err;
    }
  }

  private async writeTickets(tickets: StoredComplaintTicket[]): Promise<void> {
    await this.ensureDirs();
    await fs.writeFile(
      this.ticketsFile,
      JSON.stringify(tickets, null, 2),
      'utf8'
    );
  }

  async readAdminAuth(): Promise<AdminAuthStateFile | null> {
    await this.ensureDirs();
    try {
      const raw = await fs.readFile(this.authFile, 'utf8');
      const parsed = JSON.parse(raw) as Partial<AdminAuthStateFile>;
      if (typeof parsed.passcodeHash === 'string' && parsed.passcodeHash) {
        return {
          passcodeHash: parsed.passcodeHash,
          claimedAt: String(parsed.claimedAt || ''),
        };
      }
      return null;
    } catch {
      return null;
    }
  }

  async claimAdminPasscodeOnce(passcode: string): Promise<AdminAuthStateFile> {
    return this.enqueueWrite(async () => {
      const existing = await this.readAdminAuth();
      if (existing) {
        throw new Error('PASSCODE_ALREADY_CLAIMED');
      }
      const next: AdminAuthStateFile = {
        passcodeHash: hashPasscode(passcode),
        claimedAt: new Date().toISOString(),
      };
      await this.ensureDirs();
      await fs.writeFile(this.authFile, JSON.stringify(next, null, 2), 'utf8');
      return next;
    });
  }

  async saveTicketWithPhotos(params: {
    record: FeedbackSubmissionRecord;
    decodedPhotos: DecodedUploadImage[];
    decodedEvidencePng: DecodedUploadImage | null;
    delivery: ComplaintDeliveryReport;
  }): Promise<StoredComplaintTicket> {
    return this.enqueueWrite(async () => {
      await this.ensureDirs();
      const safeTicketPrefix = sanitizePathToken(params.record.ticketCode);
      const savedPhotos: StoredPhotoMeta[] = [];

      for (let i = 0; i < params.decodedPhotos.length; i += 1) {
        const photo = params.decodedPhotos[i];
        const photoId = `${safeTicketPrefix}-p${i + 1}-${crypto
          .randomBytes(4)
          .toString('hex')}`;
        const storedFileName = `${photoId}.${photo.ext}`;
        const targetPath = resolveConfinedPath(this.uploadsDir, storedFileName);
        await fs.writeFile(targetPath, photo.buffer);
        savedPhotos.push({
          id: photoId,
          originalName: photo.originalName,
          storedFileName,
          mimeType: photo.mimeType,
          sizeBytes: photo.buffer.length,
        });
      }

      let evidenceImageFileName: string | undefined;
      if (params.decodedEvidencePng) {
        const evName = `${safeTicketPrefix}-evidence-${crypto
          .randomBytes(4)
          .toString('hex')}.png`;
        const evPath = resolveConfinedPath(this.uploadsDir, evName);
        await fs.writeFile(evPath, params.decodedEvidencePng.buffer);
        evidenceImageFileName = evName;
      }

      const ticket: StoredComplaintTicket = {
        ...params.record,
        status: 'Baru',
        photos: savedPhotos,
        evidenceImageFileName,
        delivery: params.delivery,
      };

      const existing = await this.readTickets();
      const updated = [ticket, ...existing].slice(0, 200);
      await this.writeTickets(updated);
      return ticket;
    });
  }

  async updateTicketStatus(
    ticketCode: string,
    status: TicketWorkflowStatus
  ): Promise<StoredComplaintTicket | null> {
    return this.enqueueWrite(async () => {
      const tickets = await this.readTickets();
      const idx = tickets.findIndex((t) => t.ticketCode === ticketCode);
      if (idx === -1) return null;
      const updatedTicket: StoredComplaintTicket = {
        ...tickets[idx],
        status,
      };
      tickets[idx] = updatedTicket;
      await this.writeTickets(tickets);
      return updatedTicket;
    });
  }

  async updateTicketDelivery(
    ticketCode: string,
    delivery: ComplaintDeliveryReport
  ): Promise<StoredComplaintTicket | null> {
    return this.enqueueWrite(async () => {
      const tickets = await this.readTickets();
      const idx = tickets.findIndex((t) => t.ticketCode === ticketCode);
      if (idx === -1) return null;
      const updatedTicket: StoredComplaintTicket = {
        ...tickets[idx],
        delivery,
      };
      tickets[idx] = updatedTicket;
      await this.writeTickets(tickets);
      return updatedTicket;
    });
  }

  async readStoredPhotoFile(
    ticketCode: string,
    storedFileName: string
  ): Promise<{ buffer: Buffer; mimeType: AllowedImageMime } | null> {
    const tickets = await this.readTickets();
    const ticket = tickets.find((t) => t.ticketCode === ticketCode);
    if (!ticket) return null;
    const match = ticket.photos.find((p) => p.storedFileName === storedFileName);
    if (!match) return null;
    const fullPath = resolveConfinedPath(this.uploadsDir, match.storedFileName);
    const buffer = await fs.readFile(fullPath);
    return { buffer, mimeType: match.mimeType };
  }
}

export async function dispatchComplaintToGateway(params: {
  record: FeedbackSubmissionRecord;
  images: DecodedUploadImage[];
  evidencePng: DecodedUploadImage | null;
  env?: Record<string, string | undefined>;
}): Promise<ComplaintDeliveryReport> {
  const env = params.env ?? process.env;
  const config = inspectGatewayConfig(env);
  const waText = buildCustomerServiceWaMessage(params.record);
  const attemptedAt = new Date().toISOString();

  // Pick single composite PNG if available, otherwise send all uploaded photos directly
  const attachments: DecodedUploadImage[] =
    params.evidencePng && params.images.length > 1
      ? [params.evidencePng]
      : params.images;

  if (config.provider === 'fonnte' && env.FONNTE_TOKEN) {
    try {
      const token = sanitizeAsciiHeaderToken(env.FONNTE_TOKEN, 'FONNTE_TOKEN');
      if (attachments.length === 0) {
        const fd = new FormData();
        fd.append('target', config.targetWaDigits);
        fd.append('message', waText);
        const resp = await fetch('https://api.fonnte.com/send', {
          method: 'POST',
          headers: { Authorization: token },
          body: fd,
        });
        const body = (await resp.json().catch(() => ({}))) as {
          status?: boolean;
          reason?: string;
        };
        if (!resp.ok || body.status === false) {
          throw new Error(body.reason || `HTTP ${resp.status}`);
        }
      } else {
        for (let i = 0; i < attachments.length; i += 1) {
          const img = attachments[i];
          const fd = new FormData();
          fd.append('target', config.targetWaDigits);
          fd.append(
            'message',
            i === 0
              ? waText
              : `Lampiran Foto Bukti ${i + 1}/${attachments.length} (${params.record.ticketCode})`
          );
          const blob = new Blob([new Uint8Array(img.buffer)], {
            type: img.mimeType,
          });
          fd.append('file', blob, img.originalName);
          const resp = await fetch('https://api.fonnte.com/send', {
            method: 'POST',
            headers: { Authorization: token },
            body: fd,
          });
          const body = (await resp.json().catch(() => ({}))) as {
            status?: boolean;
            reason?: string;
          };
          if (!resp.ok || body.status === false) {
            throw new Error(body.reason || `HTTP ${resp.status}`);
          }
        }
      }

      return {
        savedToCsInbox: true,
        waGatewayConfigured: true,
        waSent: true,
        provider: 'fonnte',
        targetNumberDisplay: config.targetWaDisplay,
        detail: `Pesan keluhan${
          attachments.length > 0
            ? ` beserta ${params.images.length} foto bukti`
            : ''
        } terkirim otomatis langsung ke WhatsApp CS (${config.targetWaDisplay}) tanpa login WA pelanggan.`,
        attemptedAt,
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghubungi Fonnte';
      return {
        savedToCsInbox: true,
        waGatewayConfigured: true,
        waSent: false,
        provider: 'fonnte',
        targetNumberDisplay: config.targetWaDisplay,
        detail: `Tiket & foto aman tersimpan di Kotak Masuk CS, namun relay Fonnte ke ${config.targetWaDisplay} gagal (${msg}).`,
        attemptedAt,
      };
    }
  }

  if (
    config.provider === 'whatsapp_cloud' &&
    env.WHATSAPP_CLOUD_TOKEN &&
    env.WHATSAPP_PHONE_NUMBER_ID
  ) {
    try {
      const token = sanitizeAsciiHeaderToken(
        env.WHATSAPP_CLOUD_TOKEN,
        'WHATSAPP_CLOUD_TOKEN'
      );
      const phoneId = encodeURIComponent(env.WHATSAPP_PHONE_NUMBER_ID.trim());
      if (attachments.length === 0) {
        const resp = await fetch(
          `https://graph.facebook.com/v21.0/${phoneId}/messages`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              messaging_product: 'whatsapp',
              to: config.targetWaDigits,
              type: 'text',
              text: { body: waText },
            }),
          }
        );
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
      } else {
        for (let i = 0; i < attachments.length; i += 1) {
          const img = attachments[i];
          const mediaFd = new FormData();
          mediaFd.append('messaging_product', 'whatsapp');
          mediaFd.append(
            'file',
            new Blob([new Uint8Array(img.buffer)], { type: img.mimeType }),
            img.originalName
          );
          const uploadResp = await fetch(
            `https://graph.facebook.com/v21.0/${phoneId}/media`,
            {
              method: 'POST',
              headers: { Authorization: `Bearer ${token}` },
              body: mediaFd,
            }
          );
          const uploadJson = (await uploadResp.json().catch(() => ({}))) as {
            id?: string;
          };
          if (!uploadResp.ok || !uploadJson.id) {
            throw new Error(`Gagal unggah media Cloud API (${uploadResp.status})`);
          }

          const sendResp = await fetch(
            `https://graph.facebook.com/v21.0/${phoneId}/messages`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                messaging_product: 'whatsapp',
                to: config.targetWaDigits,
                type: 'image',
                image: {
                  id: uploadJson.id,
                  caption:
                    i === 0
                      ? waText
                      : `Foto Bukti ${i + 1}/${attachments.length} (${params.record.ticketCode})`,
                },
              }),
            }
          );
          if (!sendResp.ok) {
            throw new Error(`HTTP ${sendResp.status}`);
          }
        }
      }

      return {
        savedToCsInbox: true,
        waGatewayConfigured: true,
        waSent: true,
        provider: 'whatsapp_cloud',
        targetNumberDisplay: config.targetWaDisplay,
        detail: `Pesan keluhan${
          attachments.length > 0
            ? ` dan ${params.images.length} foto bukti`
            : ''
        } terkirim otomatis via WhatsApp Cloud API ke CS (${config.targetWaDisplay}).`,
        attemptedAt,
      };
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Gagal menghubungi WhatsApp Cloud API';
      return {
        savedToCsInbox: true,
        waGatewayConfigured: true,
        waSent: false,
        provider: 'whatsapp_cloud',
        targetNumberDisplay: config.targetWaDisplay,
        detail: `Tiket & foto tersimpan di Kotak Masuk CS, namun pengiriman Cloud API ke ${config.targetWaDisplay} gagal (${msg}).`,
        attemptedAt,
      };
    }
  }

  if (config.provider === 'webhook' && env.CS_WEBHOOK_URL) {
    const validatedUrl = validateExternalWebhookUrl(env.CS_WEBHOOK_URL);
    if (validatedUrl) {
      try {
        const resp = await fetch(validatedUrl.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ticketCode: params.record.ticketCode,
            targetWaDigits: config.targetWaDigits,
            targetWaDisplay: config.targetWaDisplay,
            message: waText,
            ticket: params.record,
            photos: attachments.map((img) => ({
              name: img.originalName,
              mimeType: img.mimeType,
              base64: img.buffer.toString('base64'),
            })),
          }),
        });
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        return {
          savedToCsInbox: true,
          waGatewayConfigured: true,
          waSent: true,
          provider: 'webhook',
          targetNumberDisplay: config.targetWaDisplay,
          detail: `Keluhan & foto bukti diteruskan otomatis ke CS (${config.targetWaDisplay}) melalui webhook gateway server.`,
          attemptedAt,
        };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Webhook gagal';
        return {
          savedToCsInbox: true,
          waGatewayConfigured: true,
          waSent: false,
          provider: 'webhook',
          targetNumberDisplay: config.targetWaDisplay,
          detail: `Tiket & foto tersimpan di Kotak Masuk CS, namun webhook gateway gagal (${msg}).`,
          attemptedAt,
        };
      }
    }
  }

  return {
    savedToCsInbox: true,
    waGatewayConfigured: false,
    waSent: false,
    provider: 'inbox_only',
    targetNumberDisplay: config.targetWaDisplay,
    detail: `Komplain & foto bukti langsung terkirim ke Kotak Masuk CS Resmi (${config.targetWaDisplay}) tanpa pelanggan perlu login WhatsApp atau menyimpan foto. Hubungkan FONNTE_TOKEN di server agar juga masuk langsung ke chat HP WhatsApp CS.`,
    attemptedAt,
  };
}

export function validateIncomingComplaintRequest(rawBody: unknown): {
  record: FeedbackSubmissionRecord;
  decodedPhotos: DecodedUploadImage[];
  decodedEvidencePng: DecodedUploadImage | null;
} {
  if (!rawBody || typeof rawBody !== 'object') {
    throw new Error('Data komplain tidak valid.');
  }
  const body = rawBody as Record<string, unknown>;
  const category = String(body.category || '') as FeedbackCategory;
  if (!VALID_CATEGORIES.has(category)) {
    throw new Error('Kategori layanan tidak dikenal.');
  }

  const photosInput = Array.isArray(body.photos)
    ? (body.photos as IncomingPhotoInput[])
    : [];
  if (photosInput.length > MAX_COMPLAINT_PHOTOS) {
    throw new Error(
      `Maksimal ${MAX_COMPLAINT_PHOTOS} foto bukti yang dapat dikirim.`
    );
  }

  const decodedPhotos = photosInput.map((item, idx) =>
    decodeAndValidateImageDataUrl(
      item?.dataUrl,
      item?.name || `foto-bukti-${idx + 1}.jpg`,
      MAX_COMPLAINT_PHOTO_BYTES
    )
  );

  let decodedEvidencePng: DecodedUploadImage | null = null;
  if (
    typeof body.evidencePngDataUrl === 'string' &&
    body.evidencePngDataUrl.trim()
  ) {
    decodedEvidencePng = decodeAndValidateImageDataUrl(
      body.evidencePngDataUrl,
      'bukti-komplain-gabungan.png',
      8 * 1024 * 1024
    );
  }

  const payload: CustomerFeedbackPayload = {
    category,
    serviceIssues: Array.isArray(body.serviceIssues)
      ? body.serviceIssues.map((s) => String(s))
      : undefined,
    complainedProducts: Array.isArray(body.complainedProducts)
      ? body.complainedProducts.map((s) => String(s))
      : undefined,
    orderRef:
      typeof body.orderRef === 'string' ? body.orderRef.trim() : undefined,
    resolutionRequest:
      typeof body.resolutionRequest === 'string'
        ? body.resolutionRequest.trim()
        : undefined,
    uploadedPhotoNames: decodedPhotos.map((p) => p.originalName),
    outletName: String(body.outletName || '').trim(),
    rating: Number(body.rating),
    customerName: String(body.customerName || '').trim(),
    customerPhone: String(body.customerPhone || '').trim(),
    message: String(body.message || '').trim(),
  };

  const validationErr = validateFeedbackPayload(payload);
  if (validationErr) {
    throw new Error(validationErr);
  }
  if (!payload.outletName) {
    throw new Error('Mohon pilih cabang outlet Wonogiri terkait.');
  }

  const now = new Date();
  const record: FeedbackSubmissionRecord = {
    ...payload,
    ticketCode: generateCsTicketCode(now),
    submittedAt: now.toISOString(),
  };

  return { record, decodedPhotos, decodedEvidencePng };
}
