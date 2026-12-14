import { useState } from 'react'
import { USER_PROFILE } from '../data/pspaceData'

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'movies', label: 'Movies', icon: 'movie' },
  { id: 'shopping', label: 'Shopping', icon: 'shopping_bag' },
  { id: 'experiences', label: 'Experiences', icon: 'explore' },
  { id: 'places', label: 'Places', icon: 'location_on' },
  { id: 'haves', label: 'Haves', icon: 'inventory_2' },
]

export default function Sidebar({
  activeView,
  onSelectView,
  animateEntrance,
  userEmail,
  onLogout,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (viewId) => {
    onSelectView(viewId)
    setMobileOpen(false)
  }

  return (
    <aside
      className={`${animateEntrance ? 'anim-sidebar' : ''
        } w-full lg:w-60 lg:shrink-0 bg-[#DFD3C3] border-b lg:border-b-0 lg:border-r border-[#DDD2C2] lg:min-h-screen lg:sticky lg:top-0 lg:self-start flex flex-col justify-between p-gutter-md lg:p-gutter-lg`}
    >
      <div className="flex flex-col gap-gutter-lg">
        {/* Brand / Space Header */}
        <div className="flex items-center justify-between lg:justify-start gap-gutter-sm px-gutter-sm pt-gutter-xs pb-gutter-sm border-b border-[#DDD2C2]">
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6F4E] rounded"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B6F4E]" aria-hidden="true" />
            <span className="font-display text-headline-md text-[#3D352E] tracking-tight">
              pspace
            </span>
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded text-[#6E6259] hover:bg-[#E2D8C8] hover:text-[#3D352E] transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav
          aria-label="Primary"
          className={`${mobileOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-xs`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`group relative w-full flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-lg text-left transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B6F4E] ${isActive
                  ? 'bg-[#FAF6F0] text-[#2C2520] shadow-[0_1px_2px_rgba(61,53,46,0.06)]'
                  : 'text-[#6E6259] hover:bg-[#E2D8C8] hover:text-[#3D352E]'
                  }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] transition-colors duration-state-change ${isActive
                    ? 'text-[#3D352E]'
                    : 'text-[#6E6259] group-hover:text-[#3D352E]'
                    }`}
                  style={{
                    fontVariationSettings: isActive
                      ? "'FILL' 1, 'wght' 400"
                      : "'FILL' 0, 'wght' 300",
                  }}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onLogout?.()
            }}
            className="lg:hidden w-full flex items-center gap-gutter-md px-gutter-md py-gutter-sm mt-gutter-xs border-t border-[#DDD2C2] pt-gutter-md rounded-lg text-[#6E6259] hover:bg-[#E2D8C8] hover:text-[#3D352E] text-left transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-lg">Log out</span>
          </button>
        </nav>
      </div>

      {/* Subtle User Profile Avatar & Logout at Bottom */}
      <div className="hidden lg:flex flex-col gap-gutter-sm pt-gutter-md border-t border-[#DDD2C2]">
        <div className="flex items-center gap-gutter-md px-gutter-sm">
          <img
            src={USER_PROFILE.avatar}
            alt="User profile avatar"
            className="w-9 h-9 rounded-full object-cover border border-[#D5C9B8] shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-title text-title-sm text-[#3D352E] truncate">
              {USER_PROFILE.name}
            </span>
            <span className="font-body text-body-sm text-[#6E6259] truncate">
              {userEmail || USER_PROFILE.subtitle}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="group w-full flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-lg text-[#6E6259] hover:bg-[#E2D8C8] hover:text-[#3D352E] text-left transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B6F4E]"
        >
          <span
            className="material-symbols-outlined text-[20px] text-[#6E6259] group-hover:text-[#3D352E] transition-colors duration-state-change"
            aria-hidden="true"
          >
            logout
          </span>
          <span className="font-label text-label-lg">Log out</span>
        </button>
      </div>
    </aside>
  )
}
