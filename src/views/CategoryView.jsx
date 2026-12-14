import { useState } from 'react'
import AddEditItemModal from '../components/AddEditItemModal'
import Badge from '../components/Badge'
import CatalogHeader from '../components/CatalogHeader'
import ItemCard from '../components/ItemCard'
import ItemModal from '../components/ItemModal'
import { CATEGORY_CONFIGS, isItemCompleted } from '../config/categoryConfigs'

export default function CategoryView({
  categoryKey,
  items,
  loading,
  onCreateItem,
  onUpdateItem,
  onDeleteItem,
  onAddTodo,
  onMoveToHaves,
}) {
  const config = CATEGORY_CONFIGS[categoryKey]
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [formState, setFormState] = useState({ open: false, mode: 'add', item: null })
  const [busyAction, setBusyAction] = useState(false)
  const [addedTodoId, setAddedTodoId] = useState(null)

  const categoryItems = items.filter((item) => item.category === categoryKey)
  const activeFilterDef = config.filters.find((f) => f.value === activeFilter)

  const filteredItems = categoryItems.filter((item) => {
    const status = (item.status || config.defaultStatus).trim().toLowerCase()
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilterDef?.aliases
        ? activeFilterDef.aliases.includes(status)
        : status === activeFilter)
    const query = search.trim().toLowerCase()
    const matchesQuery =
      !query ||
      item.title?.toLowerCase().includes(query) ||
      item.notes?.toLowerCase().includes(query) ||
      item.price?.toLowerCase().includes(query)
    return matchesFilter && matchesQuery
  })

  const selectedItem = categoryItems.find((item) => item.id === selectedId) || null

  const getNextToggleStatus = (item) => {
    const done = isItemCompleted(item.status)
    if (done) return config.defaultStatus
    return config.completedStatus || config.defaultStatus
  }

  const handleQuickToggleCompleted = async (item) => {
    if (categoryKey === 'haves' || busyAction) return
    setBusyAction(true)
    try {
      await onUpdateItem(item.id, { status: getNextToggleStatus(item) })
    } finally {
      setBusyAction(false)
    }
  }

  const buildModalActions = (item) => {
    if (!item) return []
    const list = []
    const done = isItemCompleted(item.status)

    if (categoryKey === 'shopping' || categoryKey === 'places') {
      if (item.link) {
        list.push({
          variant: 'primary',
          icon: categoryKey === 'shopping' ? 'open_in_new' : 'map',
          label: categoryKey === 'shopping' ? 'Open Store Link' : 'Open in Maps',
          href: item.link,
        })
      }
      list.push({
        variant: item.link ? 'secondary' : 'primary',
        icon: done ? 'undo' : 'check_circle',
        label:
          categoryKey === 'shopping'
            ? done
              ? 'Mark as Wishlist'
              : 'Mark as Bought'
            : done
            ? 'Mark Want to Visit'
            : 'Mark as Visited',
        disabled: busyAction,
        onClick: () => handleQuickToggleCompleted(item),
      })
    } else if (categoryKey === 'haves') {
      const isMaintenance = item.status?.toLowerCase() === 'maintenance'
      list.push({
        variant: 'primary',
        icon: 'build',
        label: isMaintenance ? 'Clear Maintenance' : 'Mark for Maintenance',
        disabled: busyAction,
        onClick: async () => {
          setBusyAction(true)
          try {
            await onUpdateItem(item.id, {
              status: isMaintenance ? 'Essentials' : 'Maintenance',
            })
          } finally {
            setBusyAction(false)
          }
        },
      })
    } else {
      const doneLabel = categoryKey === 'movies' ? 'Mark as Watched' : 'Mark as Done'
      const undoLabel =
        categoryKey === 'experiences' ? 'Mark as Upcoming' : 'Mark as Pending'
      list.push({
        variant: 'primary',
        icon: done ? 'undo' : 'check',
        label: done ? undoLabel : doneLabel,
        disabled: busyAction,
        onClick: () => handleQuickToggleCompleted(item),
      })
    }

    list.push({
      variant: 'secondary',
      icon: 'playlist_add',
      label: addedTodoId === item.id ? 'Added to Today' : "Add to Today's To-Do",
      disabled: busyAction,
      onClick: async () => {
        setBusyAction(true)
        try {
          await onAddTodo(item.title)
          setAddedTodoId(item.id)
          window.setTimeout(() => setAddedTodoId(null), 1800)
        } finally {
          setBusyAction(false)
        }
      },
    })

    if (categoryKey !== 'haves') {
      list.push({
        variant: 'secondary',
        icon: 'inventory_2',
        label: 'Move to Haves',
        disabled: busyAction,
        onClick: async () => {
          setBusyAction(true)
          try {
            await onMoveToHaves(item)
            setSelectedId(null)
          } finally {
            setBusyAction(false)
          }
        },
      })
    }

    return list
  }

  const handleDelete = async () => {
    if (!selectedItem) return
    setBusyAction(true)
    try {
      await onDeleteItem(selectedItem.id)
      setSelectedId(null)
    } finally {
      setBusyAction(false)
    }
  }

  const handleSaveForm = async (values) => {
    const payload = {
      title: values.title.trim(),
      status: values.status || config.defaultStatus,
      price: values.price?.trim() || null,
      link: values.link?.trim() || null,
      image_url: values.image_url?.trim() || null,
      notes: values.notes?.trim() || null,
    }

    if (formState.mode === 'edit' && formState.item) {
      await onUpdateItem(formState.item.id, payload)
    } else {
      await onCreateItem({
        ...payload,
        category: categoryKey,
      })
    }
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
      <CatalogHeader
        title={config.title}
        countText={`${filteredItems.length} ${
          filteredItems.length === 1 ? config.singular : config.plural
        }`}
        addButtonLabel={config.addButtonLabel}
        onAddClick={() =>
          setFormState({
            open: true,
            mode: 'add',
            item: {
              title: '',
              status: config.defaultStatus,
              price: '',
              link: '',
              image_url: '',
              notes: '',
            },
          })
        }
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder={config.searchPlaceholder}
        filters={config.filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        filterAriaLabel={config.filterAriaLabel}
      />

      <section aria-label={`${config.title} collection`}>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-56 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 animate-pulse"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[32px] text-light-outline"
              aria-hidden="true"
            >
              {config.fallbackIcon}
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {categoryItems.length === 0
                ? `No ${config.plural} saved yet. Click "+ Add Item" to add your first entry.`
                : `No ${config.plural} match your current search or filter.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {filteredItems.map((item) => {
              const statusLabel = item.status || config.defaultStatus
              const variant = config.badgeVariant(statusLabel)
              const completed = categoryKey !== 'haves' && isItemCompleted(statusLabel)
              const showPriceInline = categoryKey === 'shopping' && item.price
              const subtitle =
                categoryKey !== 'shopping' && item.price ? item.price : undefined

              const statusToggleNode =
                categoryKey !== 'haves' ? (
                  <button
                    type="button"
                    disabled={busyAction}
                    onClick={(event) => {
                      event.stopPropagation()
                      handleQuickToggleCompleted(item)
                    }}
                    title={
                      completed
                        ? `Mark as ${config.defaultStatus}`
                        : `Mark as ${config.completedStatus}`
                    }
                    className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary hover:ring-1 hover:ring-light-primary/40 transition-shadow duration-state-change"
                  >
                    <Badge variant={variant}>{statusLabel}</Badge>
                  </button>
                ) : (
                  <Badge variant={variant}>{statusLabel}</Badge>
                )

              return (
                <ItemCard
                  key={item.id}
                  image={item.image_url}
                  fallbackIcon={config.fallbackIcon}
                  alt={item.title}
                  title={item.title}
                  subtitle={subtitle}
                  completed={completed}
                  onClick={() => {
                    setAddedTodoId(null)
                    setSelectedId(item.id)
                  }}
                  footerLeft={
                    showPriceInline ? (
                      <span
                        className={`font-mono text-mono-md tabular-nums ${
                          completed
                            ? 'text-light-on-surface-variant'
                            : 'text-light-on-surface'
                        }`}
                      >
                        {item.price}
                      </span>
                    ) : (
                      statusToggleNode
                    )
                  }
                  footerRight={showPriceInline ? statusToggleNode : null}
                />
              )
            })}
          </div>
        )}
      </section>

      <ItemModal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedId(null)}
        image={selectedItem?.image_url}
        fallbackIcon={config.fallbackIcon}
        title={selectedItem?.title}
        subtitle={selectedItem?.price}
        subtitleClassName={
          categoryKey === 'shopping'
            ? 'font-mono text-title-md text-light-primary tabular-nums'
            : 'font-body text-body-sm text-light-on-surface-variant'
        }
        badgeLabel={selectedItem?.status || config.defaultStatus}
        badgeVariant={config.badgeVariant(selectedItem?.status || config.defaultStatus)}
        notes={selectedItem?.notes}
        actions={buildModalActions(selectedItem)}
        onEdit={() => {
          if (!selectedItem) return
          setFormState({ open: true, mode: 'edit', item: selectedItem })
        }}
        onDelete={handleDelete}
        deleting={busyAction}
      />

      <AddEditItemModal
        isOpen={formState.open}
        onClose={() => setFormState({ open: false, mode: 'add', item: null })}
        title={
          formState.mode === 'edit'
            ? `Edit ${config.singular === 'film' ? 'Film' : 'Item'}`
            : `Add ${config.singular === 'film' ? 'Film' : 'Item'}`
        }
        fields={config.formFields}
        initialValues={formState.item}
        submitLabel={formState.mode === 'edit' ? 'Save Changes' : 'Add Item'}
        enableTmdbSearch={categoryKey === 'movies'}
        onSubmit={handleSaveForm}
      />
    </div>
  )
}
