import {
  TITLE_LETTERS,
  type LetterFilter,
} from '#/lib/songbook/search'

type Props = {
  query: string
  onQueryChange: (value: string) => void
  letter: LetterFilter
  onLetterChange: (letter: LetterFilter) => void
  placeholder?: string
  searchLabel?: string
}

export function SongListFilters({
  query,
  onQueryChange,
  letter,
  onLetterChange,
  placeholder = 'Search title, artist, or @username',
  searchLabel = 'Search songs',
}: Props) {
  return (
    <div className="song-index__filters">
      <label className="song-index__search">
        <span className="visually-hidden">{searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
      </label>
      <div
        className="letter-chips"
        role="group"
        aria-label="Filter by title first letter"
      >
        <button
          type="button"
          className={
            letter === 'all' ? 'letter-chip letter-chip--active' : 'letter-chip'
          }
          aria-pressed={letter === 'all'}
          onClick={() => onLetterChange('all')}
        >
          All
        </button>
        {TITLE_LETTERS.map((ch) => (
          <button
            key={ch}
            type="button"
            className={
              letter === ch ? 'letter-chip letter-chip--active' : 'letter-chip'
            }
            aria-pressed={letter === ch}
            onClick={() => onLetterChange(ch)}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  )
}
