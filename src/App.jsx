import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'

export default function App() {
  return window.location.pathname === '/our-work' ? <WorkPage /> : <HomePage />
}
