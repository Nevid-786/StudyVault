import { useEffect, useState } from 'react'
import { initializeVault } from '../config/indexdb.js'

const VaultInitializer = ({ children }) => {
  const [vaultStatus, setVaultStatus] = useState({ ready: false, error: '' })

  useEffect(() => {
    let active = true

    initializeVault()
      .then(() => {
        if (active) setVaultStatus({ ready: true, error: '' })
      })
      .catch((error) => {
        if (active) {
          setVaultStatus({
            ready: false,
            error: error instanceof Error ? error.message : 'Unable to initialize the study vault.',
          })
        }
      })

    return () => {
      active = false
    }
  }, [])

  if (vaultStatus.error) return <p role="alert">{vaultStatus.error}</p>
  if (!vaultStatus.ready) return <p role="status">Preparing your study vault...</p>

  return children
}

export default VaultInitializer
