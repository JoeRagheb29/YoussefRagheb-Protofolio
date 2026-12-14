import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_PORTFOLIO } from '../data/portfolioDefaults'
import { PortfolioContentContext } from './PortfolioContentDefinition'
import { supabase } from '../../supabase/supabase'

export function PortfolioContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_PORTFOLIO)
  const [session, setSession] = useState(null)
  const [sessionLoading, setSessionLoading] = useState(Boolean(supabase))
  const [contentLoading, setContentLoading] = useState(Boolean(supabase))
  const [contentError, setContentError] = useState('')

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error) setContentError(error.message)
      setSession(data?.session ?? null)
      setSessionLoading(false)
    })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setSessionLoading(false)
    })

    return () => {
      active = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    supabase
      .from('portfolio_content')
      .select('section, content')
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setContentError(`Could not load saved portfolio content: ${error.message}`)
          setContentLoading(false)
          return
        }

        setContent((current) => ({
          ...current,
          ...Object.fromEntries((data ?? []).map((row) => [row.section, row.content])),
        }))
        setContentLoading(false)
      })
      .catch((error) => {
        if (!active) return
        setContentError(`Could not load saved portfolio content: ${error.message}`)
        setContentLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(() => ({
    content,
    contentError,
    contentLoading,
    isConfigured: Boolean(supabase),
    session,
    sessionLoading,
    async signIn(email, password) {
      if (!supabase) throw new Error('Supabase is not configured.')
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
    },
    async signOut() {
      if (!supabase) throw new Error('Supabase is not configured.')
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    },
    async checkOwner() {
      if (!supabase || !session?.user) return false
      const { data, error } = await supabase
        .from('portfolio_admins')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()
      if (error) throw error
      return Boolean(data)
    },
    async saveSection(section, sectionContent) {
      if (!supabase) throw new Error('Supabase is not configured.')
      const { error } = await supabase
        .from('portfolio_content')
        .upsert({ section, content: sectionContent }, { onConflict: 'section' })
      if (error) throw error
      setContent((current) => ({ ...current, [section]: sectionContent }))
    },
  }), [content, contentError, contentLoading, session, sessionLoading])

  return (
    <PortfolioContentContext.Provider value={value}>
      {children}
    </PortfolioContentContext.Provider>
  )
}
