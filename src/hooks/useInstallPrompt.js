import { useEffect, useState } from 'react'

// Kept outside the component, because the Header is rebuilt at login and logout.
let savedEvent = null

// Lab 9 B3: keep the install event, so our own button can open the install dialog.
export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(savedEvent)

  useEffect(() => {
    function onBeforeInstall(e) {
      e.preventDefault() // stop the browser's own prompt; we decide when
      savedEvent = e
      setPromptEvent(e) // TODO 6
    }

    function onInstalled() {
      savedEvent = null
      setPromptEvent(null) // installed: hide the button
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)

    return () => {
      // TODO 7: remove both listeners
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!promptEvent) return
    promptEvent.prompt() // the browser's install dialog
    await promptEvent.userChoice // 'accepted' or 'dismissed' (works only once)
    savedEvent = null
    setPromptEvent(null)
  }

  return { canInstall: promptEvent !== null, install }
}