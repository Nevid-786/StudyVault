import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { formatStorageBytes, getBrowserStorageEstimate } from '../utils/browserStorage'

const navItems = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
      </svg>
    ),
  },
  {
    id: 'library',
    path: '/library',
    label: 'Library',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
  
  {
    id: 'subjects',
    path: '/subjects',
    label: 'Subjects',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      </svg>
    ),
  },
 
  {
    id: 'revision',
    path: '/revision',
    label: 'RAG Doubt Solver',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
  },
  {
    id: 'storage',
    path: '/storage',
    label: 'Storage & Sync',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
  },
]

const SideBar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [storageEstimate, setStorageEstimate] = useState(null)
  const [storageChecked, setStorageChecked] = useState(false)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    let active = true

    const refreshStorage = async () => {
      try {
        const estimate = await getBrowserStorageEstimate()
        if (active) {
          setStorageEstimate(estimate)
          setStorageError('')
          setStorageChecked(true)
        }
      } catch (error) {
        console.error('Unable to read browser storage usage:', error)
        if (active) {
          setStorageEstimate(null)
          setStorageError('Unable to read browser storage usage.')
          setStorageChecked(true)
        }
      }
    }

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshStorage()
    }

    refreshStorage()
    window.addEventListener('focus', refreshStorage)
    document.addEventListener('visibilitychange', refreshWhenVisible)
    const refreshInterval = window.setInterval(refreshStorage, 30_000)

    return () => {
      active = false
      window.removeEventListener('focus', refreshStorage)
      document.removeEventListener('visibilitychange', refreshWhenVisible)
      window.clearInterval(refreshInterval)
    }
  }, [location.pathname])

  // Determine active based on current route
  const activeId = navItems.find(item =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
  )?.id || 'home'
  const storagePercent = storageEstimate
    ? Math.min(100, (storageEstimate.usage / storageEstimate.quota) * 100)
    : 0

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span className="sidebar-logo-text">StudyVault</span>
      </div>

      {/* Nav Items */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${activeId === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="sidebar-nav-icon">{item.icon}</span>
            <span className="sidebar-nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Browser Storage */}
      <div className="sidebar-footer">
        <div className="sidebar-storage">
          <div className="sidebar-storage-header">
            <span className="sidebar-storage-label">Browser Storage</span>
            <span className="sidebar-storage-value" aria-live="polite">
              {storageEstimate
                ? `${formatStorageBytes(storageEstimate.usage)} / ${formatStorageBytes(storageEstimate.quota)}`
                : storageChecked
                  ? 'Unavailable'
                  : 'Checking…'}
            </span>
          </div>
          <div
            className="sidebar-storage-bar"
            role="progressbar"
            aria-label="Browser storage used"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={storageEstimate
              ? Math.round(storagePercent)
              : undefined}
            aria-valuetext={storageEstimate
              ? `${formatStorageBytes(storageEstimate.usage)} of ${formatStorageBytes(storageEstimate.quota)} used`
              : storageError || 'Browser storage estimate unavailable'}
          >
            <div
              className="sidebar-storage-fill"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
          {storageError && <p className="sidebar-storage-error" role="alert">{storageError}</p>}
        </div>
        <nav aria-label="Legal information" className="mt-4 flex items-center gap-4 border-t border-slate-200 pt-3 text-xs">
          <Link to="/privacy" className="text-slate-500 transition hover:text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
            Privacy
          </Link>
          <Link to="/terms" className="text-slate-500 transition hover:text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
            Terms
          </Link>
        </nav>
      </div>
    </aside>
  )
}

export default SideBar