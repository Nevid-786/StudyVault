export const getBrowserStorageEstimate = async () => {
  if (typeof navigator === 'undefined' || typeof navigator.storage?.estimate !== 'function') {
    return null
  }

  const estimate = await navigator.storage.estimate()
  if (
    !estimate
    || !Number.isFinite(estimate.usage)
    || !Number.isFinite(estimate.quota)
    || estimate.quota <= 0
  ) {
    return null
  }

  return { usage: estimate.usage, quota: estimate.quota }
}

export const formatStorageBytes = (value) => {
  const bytes = Number(value) || 0
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}
