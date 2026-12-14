import Navbar from './layout/Navbar'
import Container from './layout/Container'
import Footer from './layout/Footer'
import { ThemeProvider } from './context/ThemeContext'
import { PortfolioContentProvider } from './context/PortfolioContentContext'
import AdminDashboard from './admin/AdminDashboard'

function App() {
  const isAdminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin'
  return (
    <ThemeProvider>
      <PortfolioContentProvider>
        {isAdminRoute ? (
          <AdminDashboard />
        ) : (
          <>
            <Navbar />
            <Container />
            <Footer />
          </>
        )}
      </PortfolioContentProvider>
    </ThemeProvider>
  )
}

export default App
