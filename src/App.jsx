import './App.css'
import AppLayout from './components/layout/AppLayout'
import {Routes, Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
function App() {
  return (
    <AppLayout>
      <Routes>
      <Route path="/" element={<Dashboard />}></Route>
      <Route path="/projects" element={<Projects />}></Route>
      </Routes>
    </AppLayout>
  )
}

export default App
