import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import AddEditItemModal from '../components/AddEditItemModal'
import Badge from '../components/Badge'
import ItemCard from '../components/ItemCard'
import ItemModal from '../components/ItemModal'
import { CATEGORY_CONFIGS, isItemCompleted } from '../config/categoryConfigs'
import { DAILY_RECOMMENDATIONS } from '../data/atelierData'
import { fetchTrendingMovie, hasValidTmdbToken } from '../lib/tmdb'

const PRIORITY_VARIANT = {
  High: 'error',
  Medium: 'warning',
  Low: 'neutral',
}

export default function DashboardView({
  todos,
  todosLoading,
  onToggleTodo,
  onAddTodo,
  onDeleteTodo,
  items,
  onCreateItem,
  onUpdateItem,
  onDeleteItem,
  onMoveToHaves,
  onSeedStarterData,
  seeding,
  onNavigate,
  playIntro,
  onIntroComplete,
}) {
  const [newTask, setNewTask] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const [addingTask, setAddingTask] = useState(false)
  const [selectedRec, setSelectedRec] = useState(null)
  const [editItem, setEditItem] = useState(null)
  const [addedToTodoId, setAddedToTodoId] = useState(null)
  const [addedToMoviesId, setAddedToMoviesId] = useState(null)
  const [trendingMovie, setTrendingMovie] = useState(null)
  const [busyModal, setBusyModal] = useState(false)
  const greetingRef = useRef(null)

  useEffect(() => {
    if (!hasValidTmdbToken()) return undefined
    const controller = new AbortController()
    fetchTrendingMovie(controller.signal)
      .then((movie) => {
        if (movie) setTrendingMovie(movie)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          // Silently fall back to curated/user recommendations if TMDB is unreachable
        }
      })
    return () => controller.abort()
  }, [])

  useLayoutEffect(() => {
    const el = greetingRef.current
    if (!el || !playIntro) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      onIntroComplete?.()
      return undefined
    }

    el.style.animation = 'none'
    const rect = el.getBoundingClientRect()
    const scale = 1.24
    const targetLeft = (window.innerWidth - rect.width * scale) / 2
    const targetTop = (window.innerHeight - rect.height * scale) / 2
    const dx = Math.round(targetLeft - rect.left)
    const dy = Math.round(targetTop - rect.top)
    el.style.setProperty('--greet-dx', `${dx}px`)
    el.style.setProperty('--greet-dy', `${dy}px`)
    void el.offsetWidth
    el.style.animation = ''

    const timer = window.setTimeout(() => {
      onIntroComplete?.()
    }, 2550)

    return () => window.clearTimeout(timer)
  }, [playIntro, onIntroComplete])

  const completedCount = todos.filter((t) => t.is_completed).length

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmed = newTask.trim()
    if (!trimmed || addingTask) return
    setAddingTask(true)
    try {
      await onAddTodo(trimmed, newPriority)
      setNewTask('')
    } finally {
      setAddingTask(false)
    }
  }

  const trendingRec = trendingMovie
    ? {
        id: `tmdb-trending-${trendingMovie.id}`,
        isLiveItem: false,
        isTmdbTrending: true,
        category: 'Trending Film',
        targetView: 'movies',
        title: trendingMovie.title,
        meta: [
          trendingMovie.year,
          trendingMovie.voteAverage ? `★ ${trendingMovie.voteAverage}` : null,
          'TMDB Weekly',
        ]
          .filter(Boolean)
          .join(' · '),
        image: trendingMovie.posterUrl,
        fallbackIcon: 'movie',
        notes: trendingMovie.overview,
        link: trendingMovie.link,
      }
    : null

  const baseRecommendations =
    items.length > 0
      ? items.slice(0, trendingRec ? 3 : 4).map((item) => ({
          id: item.id,
          isLiveItem: true,
          item,
          category:
            CATEGORY_CONFIGS[item.category]?.title ||
            item.category?.charAt(0).toUpperCase() + item.category?.slice(1),
          targetView: item.category,
          title: item.title,
          meta: item.price || item.status || 'Curated item',
          image: item.image_url,
          fallbackIcon: CATEGORY_CONFIGS[item.category]?.fallbackIcon || 'image',
          notes: item.notes,
        }))
      : DAILY_RECOMMENDATIONS.slice(trendingRec ? 1 : 0).map((rec) => ({
          ...rec,
          isLiveItem: false,
          fallbackIcon: CATEGORY_CONFIGS[rec.targetView]?.fallbackIcon || 'image',
        }))

  const recommendations = trendingRec
    ? [trendingRec, ...baseRecommendations].slice(0, 4)
    : baseRecommendations

  const activeLiveItem = selectedRec?.isLiveItem
    ? items.find((i) => i.id === selectedRec.id) || selectedRec.item
    : null

  const handleAddRecToTodo = async (rec) => {
    setBusyModal(true)
    try {
      await onAddTodo(rec.title, 'Medium')
      setAddedToTodoId(rec.id)
      window.setTimeout(() => setAddedToTodoId(null), 1800)
    } finally {
      setBusyModal(false)
    }
  }

  const handleSaveTrendingToMovies = async (rec) => {
    if (!onCreateItem) return
    setBusyModal(true)
    try {
      await onCreateItem({
        category: 'movies',
        title: rec.title,
        image_url: rec.image || null,
        status: 'Pending',
        link: rec.link || null,
        notes: rec.notes || null,
      })
      setAddedToMoviesId(rec.id)
      window.setTimeout(() => setAddedToMoviesId(null), 1800)
    } finally {
      setBusyModal(false)
    }
  }

  const buildRecommendationActions = (rec) => {
    if (!rec) return []
    const list = []

    if (rec.isTmdbTrending) {
      list.push({
        variant: 'primary',
        icon: addedToMoviesId === rec.id ? 'check' : 'bookmark_add',
        label: addedToMoviesId === rec.id ? 'Saved to Movies' : 'Save to Movies',
        disabled: busyModal,
        onClick: () => handleSaveTrendingToMovies(rec),
      })
      if (rec.link) {
        list.push({
          variant: 'secondary',
          icon: 'open_in_new',
          label: 'Open on TMDB',
          href: rec.link,
        })
      }
    } else {
      list.push({
        variant: 'primary',
        icon: 'arrow_forward',
        label: `View in ${rec.targetView.charAt(0).toUpperCase() + rec.targetView.slice(1)}`,
        onClick: () => {
          const target = rec.targetView
          setSelectedRec(null)
          onNavigate(target)
        },
      })
    }

    list.push({
      variant: 'secondary',
      icon: 'playlist_add',
      label:
        addedToTodoId === rec.id ? 'Added to Today' : "Add to Today's To-Do",
      disabled: busyModal,
      onClick: () => handleAddRecToTodo(activeLiveItem || rec),
    })

    if (activeLiveItem && activeLiveItem.category !== 'haves') {
      list.push({
        variant: 'secondary',
        icon: 'inventory_2',
        label: 'Move to Haves',
        disabled: busyModal,
        onClick: async () => {
          setBusyModal(true)
          try {
            await onMoveToHaves(activeLiveItem)
            setSelectedRec(null)
          } finally {
            setBusyModal(false)
          }
        },
      })
    }

    return list
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
      {/* Top Bento Row: Header Greeting + Weather Widget */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <header className="lg:col-span-8 flex flex-col gap-gutter-xs py-gutter-sm">
          <h1
            ref={greetingRef}
            className={`${
              playIntro ? 'anim-greeting' : ''
            } w-fit font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance`}
          >
            Good afternoon, Sir
          </h1>
          <p
            className={`${
              playIntro ? 'anim-date' : ''
            } font-body text-body-md text-light-on-surface-variant`}
          >
            Monday, December 14, 2026
          </p>
        </header>

        {/* Weather Widget */}
        <article
          className={`${
            playIntro ? 'anim-weather' : ''
          } lg:col-span-4 rounded-lg bg-light-surface-container-lowest p-gutter-lg border border-light-outline-variant/40 shadow-[0_2px_10px_rgba(26,28,30,0.04)] flex items-center justify-between gap-gutter-md`}
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">
                62°F
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Partly Cloudy
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs text-light-on-surface-variant">
              <span
                className="material-symbols-outlined text-[16px] text-light-primary"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-body text-body-sm">San Francisco, CA</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-md bg-accent-soft flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[26px] text-light-primary"
              aria-hidden="true"
            >
              partly_cloudy_day
            </span>
          </div>
        </article>
      </section>

      {/* Middle Bento Row: Today's To-Do List */}
      <section aria-labelledby="todo-heading">
        <article
          className={`${
            playIntro ? 'anim-todo' : ''
          } rounded-lg bg-light-surface-container-lowest p-gutter-lg border border-light-outline-variant/40 shadow-[0_2px_10px_rgba(26,28,30,0.04)] flex flex-col gap-gutter-md`}
        >
          <header className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <h2
                id="todo-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Today&apos;s To-Do List
              </h2>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[24px] h-5 px-2 rounded-full bg-light-surface-container text-light-on-surface-variant"
              >
                <span className="font-mono text-label-sm tabular-nums">
                  {completedCount} / {todos.length}
                </span>
              </span>
            </div>
            {todos.length === 0 && items.length === 0 && !todosLoading ? (
              <button
                type="button"
                disabled={seeding}
                onClick={onSeedStarterData}
                className="inline-flex items-center gap-gutter-xs rounded px-gutter-sm py-1 text-light-primary hover:bg-accent-soft disabled:opacity-60 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-sm">
                  {seeding ? 'Populating...' : 'Load Starter Data'}
                </span>
              </button>
            ) : (
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Focus
              </span>
            )}
          </header>

          {/* Interactive Checklist */}
          {todosLoading ? (
            <div className="py-gutter-md font-body text-body-sm text-light-on-surface-variant">
              Loading today&apos;s tasks...
            </div>
          ) : todos.length === 0 ? (
            <div className="py-gutter-md font-body text-body-sm text-light-on-surface-variant">
              No tasks for today yet. Add one below to get started.
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-light-outline-variant/30">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-md group"
                >
                  <label className="inline-flex items-center gap-gutter-md cursor-pointer select-none flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={Boolean(todo.is_completed)}
                      onChange={() => onToggleTodo(todo)}
                      className="w-4 h-4 rounded-sm border-light-outline-variant text-light-primary focus:ring-light-primary focus:ring-offset-0 transition-colors duration-state-change"
                    />
                    <span
                      className={`font-body text-body-md transition-colors duration-state-change ${
                        todo.is_completed
                          ? 'text-light-on-surface-variant line-through'
                          : 'text-light-on-surface'
                      }`}
                    >
                      {todo.title}
                    </span>
                  </label>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <Badge variant={PRIORITY_VARIANT[todo.priority] || 'neutral'}>
                      {todo.priority || 'Medium'}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => onDeleteTodo(todo.id)}
                      aria-label={`Delete task ${todo.title}`}
                      className="inline-flex items-center justify-center w-7 h-7 rounded text-light-outline hover:text-light-error hover:bg-light-error-container/40 transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Quick "+ Add task" Input */}
          <footer className="pt-gutter-sm border-t border-light-outline-variant/30">
            <form onSubmit={handleSubmit} className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
              <label className="flex-1 min-w-[200px]">
                <span className="sr-only font-label text-label-lg">Add a new task</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-primary absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  >
                    add
                  </span>
                  <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add task..."
                    className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/50 pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
                  />
                </div>
              </label>
              <select
                aria-label="Task priority"
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                className="rounded bg-light-surface-container-low border border-light-outline-variant/50 px-gutter-sm py-gutter-sm font-label text-label-lg text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <button
                type="submit"
                disabled={addingTask}
                className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
              >
                <span className="font-label text-label-lg">
                  {addingTask ? 'Adding...' : 'Add'}
                </span>
              </button>
            </form>
          </footer>
        </article>
      </section>

      {/* Bottom Bento Row: Daily Recommendations */}
      <section aria-labelledby="recommendations-heading" className="flex flex-col gap-gutter-md">
        <div
          className={`${
            playIntro ? 'anim-rec-header' : ''
          } flex items-center justify-between`}
        >
          <h2
            id="recommendations-heading"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Recommended for Today
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Curated from your lists
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {recommendations.map((rec, index) => (
            <ItemCard
              key={rec.id}
              image={rec.image}
              fallbackIcon={rec.fallbackIcon}
              alt={rec.alt || rec.title}
              title={rec.title}
              completed={
                rec.isLiveItem &&
                rec.targetView !== 'haves' &&
                isItemCompleted(rec.item?.status)
              }
              className={playIntro ? `anim-rec-${index + 1}` : ''}
              onClick={() => setSelectedRec(rec)}
              footerLeft={
                <div className="flex flex-col gap-gutter-xs w-full">
                  <div>
                    <Badge variant="status">{rec.category}</Badge>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
                    {rec.meta}
                  </p>
                </div>
              }
            />
          ))}
        </div>
      </section>

      {/* Detail Popup Modal for Recommended Cards */}
      <ItemModal
        isOpen={Boolean(selectedRec)}
        onClose={() => setSelectedRec(null)}
        image={activeLiveItem ? activeLiveItem.image_url : selectedRec?.image}
        fallbackIcon={selectedRec?.fallbackIcon}
        title={activeLiveItem ? activeLiveItem.title : selectedRec?.title}
        subtitle={
          activeLiveItem
            ? activeLiveItem.price || activeLiveItem.status
            : selectedRec?.address || selectedRec?.meta
        }
        badgeLabel={activeLiveItem ? activeLiveItem.status : selectedRec?.category}
        badgeVariant="status"
        notes={activeLiveItem ? activeLiveItem.notes : selectedRec?.notes}
        actions={buildRecommendationActions(selectedRec)}
        onEdit={activeLiveItem ? () => setEditItem(activeLiveItem) : null}
        onDelete={
          activeLiveItem
            ? async () => {
                setBusyModal(true)
                try {
                  await onDeleteItem(activeLiveItem.id)
                  setSelectedRec(null)
                } finally {
                  setBusyModal(false)
                }
              }
            : null
        }
        deleting={busyModal}
      />

      {editItem && (
        <AddEditItemModal
          isOpen={Boolean(editItem)}
          onClose={() => setEditItem(null)}
          title="Edit Item"
          fields={
            CATEGORY_CONFIGS[editItem.category]?.formFields ||
            CATEGORY_CONFIGS.movies.formFields
          }
          initialValues={editItem}
          submitLabel="Save Changes"
          onSubmit={async (values) => {
            await onUpdateItem(editItem.id, {
              title: values.title.trim(),
              status: values.status || editItem.status,
              price: values.price?.trim() || null,
              link: values.link?.trim() || null,
              image_url: values.image_url?.trim() || null,
              notes: values.notes?.trim() || null,
            })
          }}
        />
      )}
    </div>
  )
}
