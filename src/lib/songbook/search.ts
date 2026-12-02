import type { SongListItem } from './types'

/** Case-insensitive match on title, artist, or author username. */
export function matchesSongSearch(
  song: Pick<SongListItem, 'title' | 'artist' | 'username'>,
  query: string,
): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    song.title.toLowerCase().includes(q) ||
    song.artist.toLowerCase().includes(q) ||
    song.username.toLowerCase().includes(q)
  )
}

export const TITLE_LETTERS = [
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  '#',
] as const

export type TitleLetter = (typeof TITLE_LETTERS)[number]
export type LetterFilter = TitleLetter | 'all'

export function titleFirstLetter(title: string): TitleLetter {
  const trimmed = title.trim()
  if (!trimmed) return '#'
  const first = trimmed[0]!.toUpperCase()
  return /^[A-Z]$/.test(first) ? (first as TitleLetter) : '#'
}

export function matchesLetter(title: string, letter: LetterFilter): boolean {
  if (letter === 'all') return true
  return titleFirstLetter(title) === letter
}

type SearchableSong = Pick<SongListItem, 'title' | 'artist' | 'username'>

/** Title, artist, or @username search, plus an optional first-letter filter. */
export function filterSongs<T extends SearchableSong>(
  songs: T[],
  query: string,
  letter: LetterFilter,
): T[] {
  const trimmed = query.trim()
  return songs.filter(
    (song) =>
      matchesSongSearch(song, trimmed) && matchesLetter(song.title, letter),
  )
}
