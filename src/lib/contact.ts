// Espelha o buildWhatsAppUrl do back (só apresentação; o back decide).
export function whatsappUrl(
  whatsapp: string | null | undefined,
  animalName: string | null | undefined,
): string | null {
  if (!whatsapp) return null;
  const digits = whatsapp.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    `Olá! Tenho interesse no(a) ${animalName ?? 'animal'} que vi no site da ONG.`,
  );
  return `https://wa.me/${digits}?text=${text}`;
}
