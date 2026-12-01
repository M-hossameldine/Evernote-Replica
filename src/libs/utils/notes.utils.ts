import type { Note, NoteDto } from '@/libs/types/notes.types';

export const mapNoteDtoToNote = (dto: NoteDto): Note => ({
  id: dto.id,
  title: dto.title,
  text: dto.text,
  tags: dto.tags,
  status: dto.status,
  createdAt: dto.createdAt,
  updatedAt: dto.updatedAt,
  deletedAt: dto.deletedAt,
});

export const mapNoteDtos = (dtos: NoteDto[]): Note[] =>
  dtos.map(mapNoteDtoToNote);
