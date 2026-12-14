import Navbar from './layout/Navbar'
import SideRails from './layout/SideRails'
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
            <SideRails />
            <Container />
            <Footer />
          </>
        )}
      </PortfolioContentProvider>
    </ThemeProvider>
  )
}

export default App
