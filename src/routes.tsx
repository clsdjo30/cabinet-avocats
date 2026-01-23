import { useRoutes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export function AppRoutes() {
  const element = useRoutes([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'services', element: <ServicesPage /> },
        { path: 'a-propos', element: <AboutPage /> },
        { path: 'contact', element: <ContactPage /> },
      ],
    },
  ])

  return element
}
