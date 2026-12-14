import { useCallback, useEffect, useState } from 'react'
import PaperBackground from './components/PaperBackground'
import Sidebar from './components/Sidebar'
import {
  INITIAL_EXPERIENCES,
  INITIAL_HAVES,
  INITIAL_MOVIES,
  INITIAL_PLACES,
  INITIAL_SHOPPING,
  INITIAL_TODOS,
} from './data/pspaceData'
import {
  createItem,
  createTodo,
  fetchItems,
  fetchTodos,
  removeItem,
  removeTodo,
  toggleTodoCompletion,
  updateItem,
} from './lib/pspaceApi'
import { supabase } from './lib/supabase'
import CategoryView from './views/CategoryView'
import DashboardView from './views/DashboardView'
import LoginView from './views/LoginView'

const VALID_VIEWS = new Set([
  'dashboard',
  'movies',
  'shopping',
  'experiences',
  'places',
  'haves',
])

const VIEW_TITLES = {
  dashboard: 'Dashboard — pspace',
  movies: 'Movies — pspace',
  shopping: 'Shopping — pspace',
  experiences: 'Experiences — pspace',
  places: 'Places — pspace',
  haves: 'Haves — pspace',
}

function getInitialView() {
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return VALID_VIEWS.has(hash) ? hash : 'dashboard'
}

export default function App() {
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [activeView, setActiveView] = useState(getInitialView)
  const [playIntro, setPlayIntro] = useState(() => getInitialView() === 'dashboard')
  const [todos, setTodos] = useState([])
  const [items, setItems] = useState([])
  const [dataLoading, setDataLoading] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [errorBanner, setErrorBanner] = useState('')

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return
      if (error) {
        setErrorBanner(error.message)
      }
      setSession(data?.session || null)
      setAuthLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession(nextSession)
      setAuthLoading(false)
      if (!nextSession) {
        setTodos([])
        setItems([])
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    document.title = session ? VIEW_TITLES[activeView] || 'pspace' : 'Sign In — pspace'
  }, [activeView, session])

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialView()
      setActiveView(next)
      if (next !== 'dashboard') {
        setPlayIntro(false)
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const loadUserData = useCallback(async () => {
    if (!session?.user) return
    setDataLoading(true)
    setErrorBanner('')
    try {
      const [fetchedTodos, fetchedItems] = await Promise.all([
        fetchTodos(),
        fetchItems(),
      ])
      setTodos(fetchedTodos)
      setItems(fetchedItems)
    } catch (err) {
      setErrorBanner(err.message || 'Unable to load your Supabase records.')
    } finally {
      setDataLoading(false)
    }
  }, [session?.user])

  useEffect(() => {
    if (session?.user) {
      loadUserData()
    }
  }, [session?.user, loadUserData])

  const handleSelectView = useCallback((viewId) => {
    if (!VALID_VIEWS.has(viewId)) return
    setPlayIntro(false)
    setActiveView(viewId)
    if (window.location.hash !== `#${viewId}`) {
      window.history.replaceState(null, '', `#${viewId}`)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleIntroComplete = useCallback(() => {
    setPlayIntro(false)
  }, [])

  const handleLogout = useCallback(async () => {
    setErrorBanner('')
    await supabase.auth.signOut()
  }, [])

  const handleToggleTodo = useCallback(async (todo) => {
    const nextValue = !todo.is_completed
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, is_completed: nextValue } : t))
    )
    try {
      const updated = await toggleTodoCompletion(todo.id, nextValue)
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)))
    } catch (err) {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === todo.id ? { ...t, is_completed: todo.is_completed } : t
        )
      )
      setErrorBanner(err.message || 'Unable to update task.')
    }
  }, [])

  const handleAddTodo = useCallback(
    async (title, priority = 'Medium') => {
      if (!session?.user) return
      const created = await createTodo({
        userId: session.user.id,
        title,
        priority,
      })
      setTodos((prev) => [...prev, created])
    },
    [session?.user]
  )

  const handleDeleteTodo = useCallback(async (todoId) => {
    const previous = todos
    setTodos((prev) => prev.filter((t) => t.id !== todoId))
    try {
      await removeTodo(todoId)
    } catch (err) {
      setTodos(previous)
      setErrorBanner(err.message || 'Unable to delete task.')
    }
  }, [todos])

  const handleCreateItem = useCallback(
    async (payload) => {
      if (!session?.user) return
      const created = await createItem({
        ...payload,
        userId: session.user.id,
      })
      setItems((prev) => [created, ...prev])
    },
    [session?.user]
  )

  const handleUpdateItem = useCallback(async (id, updates) => {
    const updated = await updateItem(id, updates)
    setItems((prev) => prev.map((item) => (item.id === id ? updated : item)))
    return updated
  }, [])

  const handleDeleteItem = useCallback(async (id) => {
    await removeItem(id)
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const handleMoveToHaves = useCallback(async (item) => {
    const updated = await updateItem(item.id, {
      category: 'haves',
      status:
        item.status && ['Tech', 'Essentials', 'Wardrobe', 'Other'].includes(item.status)
          ? item.status
          : 'Essentials',
    })
    setItems((prev) => prev.map((row) => (row.id === item.id ? updated : row)))
    return updated
  }, [])

  const handleSeedStarterData = useCallback(async () => {
    if (!session?.user || seeding) return
    setSeeding(true)
    setErrorBanner('')
    try {
      const userId = session.user.id
      const starterTodos = INITIAL_TODOS.map((t) => ({
        user_id: userId,
        title: t.text,
        priority: t.priority,
        is_completed: t.completed,
      }))

      const starterItems = [
        ...INITIAL_MOVIES.map((m) => ({
          user_id: userId,
          category: 'movies',
          title: m.title,
          image_url: m.image,
          status: m.status === 'completed' ? 'Watched' : 'Pending',
          notes: m.notes,
        })),
        ...INITIAL_SHOPPING.map((s) => ({
          user_id: userId,
          category: 'shopping',
          title: s.title,
          image_url: s.image,
          status:
            s.status === 'priority'
              ? 'Priority'
              : s.status === 'bought'
              ? 'Bought'
              : 'Wishlist',
          price: s.price,
          link: s.storeUrl,
          notes: s.notes,
        })),
        ...INITIAL_HAVES.map((h) => ({
          user_id: userId,
          category: 'haves',
          title: h.title,
          image_url: h.image,
          status: h.categoryLabel || 'Essentials',
          price: h.date,
          notes: h.notes,
        })),
        ...INITIAL_EXPERIENCES.map((e) => ({
          user_id: userId,
          category: 'experiences',
          title: e.title,
          image_url: e.image,
          status: e.status === 'completed' ? 'Completed' : 'Upcoming',
          price: `${e.duration} · ${e.settingLabel}`,
          notes: e.notes,
        })),
        ...INITIAL_PLACES.map((p) => ({
          user_id: userId,
          category: 'places',
          title: p.title,
          image_url: p.image,
          status:
            p.status === 'visited'
              ? 'Visited'
              : p.favourite
              ? 'Favourite'
              : 'Want to Visit',
          price: p.area,
          link: p.mapsUrl,
          notes: p.notes,
        })),
      ]

      const [{ error: todoErr }, { error: itemErr }] = await Promise.all([
        supabase.from('todos').insert(starterTodos),
        supabase.from('items').insert(starterItems),
      ])
      if (todoErr) throw todoErr
      if (itemErr) throw itemErr
      await loadUserData()
    } catch (err) {
      setErrorBanner(err.message || 'Unable to load starter collection.')
    } finally {
      setSeeding(false)
    }
  }, [session?.user, seeding, loadUserData])

  if (authLoading) {
    return (
      <>
        <PaperBackground />
        <div className="relative z-10 min-h-screen text-light-on-surface flex items-center justify-center p-gutter-lg">
          <div className="flex items-center gap-gutter-sm text-light-on-surface-variant">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary animate-pulse" />
            <span className="font-body text-body-md">Opening pspace...</span>
          </div>
        </div>
      </>
    )
  }

  if (!session) {
    return (
      <>
        <PaperBackground />
        <div className="relative z-10">
          <LoginView />
        </div>
      </>
    )
  }

  return (
    <>
      <PaperBackground />
      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row text-light-on-surface">
      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        animateEntrance={playIntro && activeView === 'dashboard'}
        userEmail={session.user?.email}
        onLogout={handleLogout}
      />

      <main className="flex-1 min-w-0 p-gutter-lg lg:p-gutter-xl">
        {errorBanner && (
          <div
            role="alert"
            className="max-w-5xl mx-auto mb-gutter-md rounded-lg bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md"
          >
            <span className="font-body text-body-sm">{errorBanner}</span>
            <button
              type="button"
              onClick={() => setErrorBanner('')}
              aria-label="Dismiss error"
              className="inline-flex items-center justify-center w-7 h-7 rounded hover:bg-light-error/10"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}

        <div
          key={activeView}
          className={activeView === 'dashboard' && playIntro ? '' : 'anim-view-enter'}
        >
          {activeView === 'dashboard' ? (
            <DashboardView
              todos={todos}
              todosLoading={dataLoading}
              onToggleTodo={handleToggleTodo}
              onAddTodo={handleAddTodo}
              onDeleteTodo={handleDeleteTodo}
              items={items}
              onCreateItem={handleCreateItem}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
              onMoveToHaves={handleMoveToHaves}
              onSeedStarterData={handleSeedStarterData}
              seeding={seeding}
              onNavigate={handleSelectView}
              playIntro={playIntro}
              onIntroComplete={handleIntroComplete}
            />
          ) : (
            <CategoryView
              categoryKey={activeView}
              items={items}
              loading={dataLoading}
              onCreateItem={handleCreateItem}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
              onAddTodo={handleAddTodo}
              onMoveToHaves={handleMoveToHaves}
            />
          )}
        </div>
      </main>
      </div>
    </>
  )
}
