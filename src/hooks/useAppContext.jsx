import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { notifications as mockNotifications } from '../data/mockData.js'

const AppContext = createContext(null)

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [language, setLanguageState] = useState(() => readLS('ac_language', null))
  const [role, setRoleState] = useState(() => readLS('ac_role', null))
  const [user, setUserState] = useState(() => readLS('ac_user', null))
  const [isOffline, setIsOffline] = useState(() => readLS('ac_offline', false))
  const [notifs, setNotifs] = useState(mockNotifications)

  useEffect(() => { localStorage.setItem('ac_language', JSON.stringify(language)) }, [language])
  useEffect(() => { localStorage.setItem('ac_role', JSON.stringify(role)) }, [role])
  useEffect(() => { localStorage.setItem('ac_user', JSON.stringify(user)) }, [user])
  useEffect(() => { localStorage.setItem('ac_offline', JSON.stringify(isOffline)) }, [isOffline])

  const setLanguage = useCallback((lang) => setLanguageState(lang), [])
  const setRole = useCallback((r) => setRoleState(r), [])
  const login = useCallback((u) => setUserState(u), [])
  const logout = useCallback(() => { setUserState(null); setRoleState(null) }, [])
  const toggleOffline = useCallback(() => setIsOffline((v) => !v), [])

  const markNotifRead = useCallback((id) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])
  const markAllRead = useCallback(() => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const value = {
    language, setLanguage,
    role, setRole,
    user, login, logout,
    isOffline, toggleOffline,
    notifs, markNotifRead, markAllRead,
    unreadCount: notifs.filter((n) => !n.read).length,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
