export const REAL_QRIS_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-11-29_at_19.16.37_c04df3ec.jpeg';
export const REAL_QRIS_NMID = 'ID1026565859703';
export const REAL_QRIS_MERCHANT = 'GEPREK AJA';
export const REAL_QRIS_PAYMENT_PHONE = '0838-2184-6574';
export const REAL_QRIS_PAYMENT_WA = '6283821846574';

export interface QrisPayloadOptions {
  merchantName?: string;
  merchantCity?: string;
  nmid?: string;
  postalCode?: string;
  amount: number;
  orderRef: string;
}

function tlv(tag: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${tag}${len}${value}`;
}

export function computeCrc16Ccitt(input: string): string {
  let crc = 0xffff;
  for (let i = 0; i < input.length; i += 1) {
    crc ^= input.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildQrisPayload({
  merchantName = 'GEPREK AJA WONOGIRI',
  merchantCity = 'WONOGIRI',
  nmid = REAL_QRIS_NMID,
  postalCode = '57612',
  amount,
  orderRef,
}: QrisPayloadOptions): string {
  const cleanName = merchantName.toUpperCase().slice(0, 25);
  const cleanCity = merchantCity.toUpperCase().slice(0, 15);
  const cleanAmount = String(Math.max(0, Math.round(amount)));
  const cleanRef = orderRef.replace(/[^A-Za-z0-9-]/g, '').slice(0, 20) || 'TRX001';

  const merchantAccount26 = [
    tlv('00', 'ID.CO.QRIS.WWW'),
    tlv('01', `936009143${nmid.replace(/\D/g, '').slice(0, 10)}`),
    tlv('02', nmid),
    tlv('03', 'UMI'),
  ].join('');

  const domestic51 = [
    tlv('00', 'ID.CO.QRIS.WWW'),
    tlv('02', nmid),
    tlv('03', 'UMI'),
  ].join('');

  const additionalData62 = [
    tlv('01', cleanRef),
    tlv('07', 'A01'),
  ].join('');

  const bodyWithoutCrc = [
    tlv('00', '01'), // Payload Format Indicator
    tlv('01', '12'), // Dynamic QRIS
    tlv('26', merchantAccount26),
    tlv('51', domestic51),
    tlv('52', '5812'), // MCC: Eating Places and Restaurants
    tlv('53', '360'), // Currency: IDR
    cleanAmount !== '0' ? tlv('54', cleanAmount) : '',
    tlv('58', 'ID'),
    tlv('59', cleanName),
    tlv('60', cleanCity),
    tlv('61', postalCode),
    tlv('62', additionalData62),
    '6304',
  ].join('');

  const crc = computeCrc16Ccitt(bodyWithoutCrc);
  return `${bodyWithoutCrc}${crc}`;
}

export function generatePaymentRef(now = new Date()): string {
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const suffix = String((now.getTime() % 8999) + 1000);
  return `TRX-${hh}${mm}${ss}-${suffix}`;
}
