import { BRAND, getColorById } from '../data/catalog';

export function generateInquiryRef() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `FEC-${random}`;
}

export function formatSingleItemWhatsAppMessage(item) {
  const primary = getColorById(item.primaryColorId);
  const trim = item.trimColorId ? getColorById(item.trimColorId) : null;

  const lines = [
    `*${BRAND.name.toUpperCase()} — PRIVATE COMMISSION REQUEST*`,
    `Good day! I would like to request a quote and completion schedule for:`,
    '',
    `• *Piece:* ${item.productName}`,
    `• *Typical Turnaround:* ${item.turnaround || 'Confirmed on reply'}`,
    `• *${item.primaryLabel || 'Primary Shade'}:* ${primary.name}`,
  ];

  if (item.supportsTrimColor && trim) {
    lines.push(`• *${item.trimLabel || 'Contrast Shade'}:* ${trim.name}`);
  }

  lines.push(`• *Sizing / Edition:* ${item.size}`);
  lines.push(`• *Quantity:* ${item.quantity}`);

  if (item.customMeasurements?.trim()) {
    lines.push(`• *Measurements:* ${item.customMeasurements.trim()}`);
  }
  if (item.notes?.trim()) {
    lines.push(`• *Tailoring Notes:* ${item.notes.trim()}`);
  }

  lines.push('');
  lines.push('Kindly reply with the price quote, deposit details, and completion date. Thank you.');
  return lines.join('\n');
}

export function formatCustomRequestMessage(request, refCode) {
  const primary = getColorById(request.primaryColorId);
  const trim = request.trimColorId ? getColorById(request.trimColorId) : null;

  const lines = [
    `*${BRAND.name.toUpperCase()} — BESPOKE INSPIRATION COMMISSION*`,
    `Reference: *${refCode}*`,
    '',
    '*Client Details*',
    `• Name: ${request.name?.trim() || 'Not specified'}`,
    `• Delivery / Pickup: ${request.location?.trim() || 'Not specified'}`,
    `• Preferred Window: ${request.timeline}`,
    '',
    '*Custom Design Brief*',
    `• Piece Type: ${request.pieceType}`,
    `• Primary Shade: ${primary.name}`,
    trim ? `• Secondary / Accent Shade: ${trim.name}` : null,
    request.customShade?.trim() ? `• Custom Shade Request: ${request.customShade.trim()}` : null,
    `• Sizing / Fit: ${request.measurements?.trim() || 'To be confirmed'}`,
    '',
    '*Design Description*',
    request.description?.trim() || 'Inspiration photo to be attached below.',
    '',
    '_I will attach my inspiration photo(s) in this chat. Kindly share a quote and estimated completion timeline._',
  ].filter(Boolean);

  return lines.join('\n');
}

export function formatOrderInquiryMessage(items, customer, refCode) {
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const lines = [
    `*${BRAND.name.toUpperCase()} — BESPOKE COMMISSION DOSSIER*`,
    `Reference: *${refCode}*`,
    '',
    '*Client & Delivery Preferences*',
    `• Name: ${customer.name?.trim() || 'Not specified'}`,
    `• Delivery / Pickup: ${customer.location?.trim() || 'Not specified'}`,
    `• Fulfillment: ${customer.fulfillment || 'Harare Pickup / Courier'}`,
    `• Preferred Window: ${customer.timeline || 'Atelier Standard'}`,
    '',
    `*Reserved Pieces (${totalCount} total)*`,
  ];

  items.forEach((item, idx) => {
    const primary = getColorById(item.primaryColorId);
    const trim = item.trimColorId ? getColorById(item.trimColorId) : null;

    lines.push('');
    lines.push(`*${idx + 1}. ${item.productName}* (Qty: ${item.quantity})`);
    lines.push(`   - ${item.primaryLabel || 'Primary Shade'}: ${primary.name}`);
    if (item.supportsTrimColor && trim) {
      lines.push(`   - ${item.trimLabel || 'Contrast Shade'}: ${trim.name}`);
    }
    lines.push(`   - Sizing / Edition: ${item.size}`);
    if (item.turnaround) {
      lines.push(`   - Typical Turnaround: ${item.turnaround}`);
    }
    if (item.customMeasurements?.trim()) {
      lines.push(`   - Measurements: ${item.customMeasurements.trim()}`);
    }
    if (item.notes?.trim()) {
      lines.push(`   - Tailoring Notes: ${item.notes.trim()}`);
    }
  });

  if (customer.notes?.trim()) {
    lines.push('');
    lines.push(`*Client Notes / Event Date:*`);
    lines.push(customer.notes.trim());
  }

  lines.push('');
  lines.push('Kindly reply with my itemized quote, deposit details, and estimated completion timeline. Thank you.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
