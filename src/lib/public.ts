import { api } from './api.ts';

// Espelham os enums do back sem renomear (AGENTS.md: o front se adapta).
export const SPECIES = [
  'DOG',
  'CAT',
  'RABBIT',
  'HORSE',
  'GUINEA_PIG',
  'HAMSTER',
] as const;
export type Specie = (typeof SPECIES)[number];

export const PERSONALITIES = [
  'FRIENDLY',
  'SHY',
  'PLAYFUL',
  'CALM',
  'ENERGETIC',
  'CURIOUS',
  'INDEPENDENT',
  'AFFECTIONATE',
  'PROTECTIVE',
  'AGGRESSIVE',
] as const;
export type Personality = (typeof PERSONALITIES)[number];

export const SPECIE_LABELS: Record<Specie, string> = {
  DOG: 'Cachorro',
  CAT: 'Gato',
  RABBIT: 'Coelho',
  HORSE: 'Cavalo',
  GUINEA_PIG: 'Porquinho-da-índia',
  HAMSTER: 'Hamster',
};

export const PERSONALITY_LABELS: Record<Personality, string> = {
  FRIENDLY: 'Amigável',
  SHY: 'Tímido',
  PLAYFUL: 'Brincalhão',
  CALM: 'Calmo',
  ENERGETIC: 'Energético',
  CURIOUS: 'Curioso',
  INDEPENDENT: 'Independente',
  AFFECTIONATE: 'Carinhoso',
  PROTECTIVE: 'Protetor',
  AGGRESSIVE: 'Agressivo',
};

export interface OngProfile {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  whatsapp: string | null;
  email: string | null;
  pixKey: string | null;
}

// Linha da tabela Photo do back (type ANIMAL, subtype PROFILE/BANNER/GALLERY).
export interface PublicPhoto {
  id: string;
  url: string;
}

export interface PublicAnimal {
  id: string;
  name: string | null;
  description: string | null;
  specie: Specie;
  personality: Personality[];
  birthDate: string | null;
  photos: PublicPhoto[];
  status: 'AVAILABLE' | 'ADOPTED' | 'IN_FOSTER';
  vaccinated: boolean;
  neutered: boolean;
}

export interface CampaignAnimal {
  id: string;
  name: string | null;
  specie: Specie;
  photos: PublicPhoto[];
}

export interface PublicCampaign {
  id: string;
  title: string;
  description: string | null;
  goal: string;
  raised: string;
  donationsCount: number;
  progressPercent: number;
  pixKey: string | null;
  animals: CampaignAnimal[];
}

// Vitrine da campanha: até `limit` animais com foto; `extra` conta o restante.
export function visibleAvatars<T extends { photos: unknown[] }>(
  animals: T[],
  limit = 3,
) {
  const shown = animals.filter((a) => a.photos.length > 0).slice(0, limit);
  return { shown, extra: animals.length - shown.length };
}

export interface Supporter {
  id: string;
  name: string;
  animal: {
    id: string;
    name: string | null;
    specie: Specie;
    photos: PublicPhoto[];
  } | null;
}

// Ficha curta do card: o id é uuidv7, cujo início é timestamp (igual para
// animais criados juntos); o fim aleatório é o que distingue um do outro.
export function fichaCode(id: string) {
  return id.replace(/-/g, '').slice(-6).toUpperCase();
}

export interface AnimalFilters {
  search?: string;
  specie?: Specie;
  personality?: Personality;
}

export function getProfile() {
  return api<OngProfile>('/public/profile');
}

export interface AnimalDetail {
  // O detalhe inclui healthNotes; a listagem não retorna esse campo.
  animal: PublicAnimal & { healthNotes: string | null };
  whatsapp: string | null;
  whatsappUrl: string | null;
}

export function getAnimal(id: string) {
  return api<AnimalDetail>(
    `/public/animals/${encodeURIComponent(id)}`,
  );
}

export function listAnimals(filters: AnimalFilters = {}) {
  const params = new URLSearchParams();
  if (filters.search) params.set('search', filters.search);
  if (filters.specie) params.set('specie', filters.specie);
  if (filters.personality) params.set('personality', filters.personality);
  const query = params.toString();
  return api<PublicAnimal[]>(`/public/animals${query ? `?${query}` : ''}`);
}

export function listCampaigns() {
  return api<PublicCampaign[]>('/public/campaigns');
}

export function listSupporters() {
  return api<Supporter[]>('/public/supporters');
}
