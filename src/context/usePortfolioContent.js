import { useContext } from 'react'
import { PortfolioContentContext } from './PortfolioContentDefinition'

export function usePortfolioContent() {
  const context = useContext(PortfolioContentContext)
  if (!context) throw new Error('usePortfolioContent must be used inside PortfolioContentProvider.')
  return context
}
