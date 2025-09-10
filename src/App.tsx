import { Routes, Route } from 'react-router-dom'
// import Home from './pages/home/HomePage'
// import About from './pages/About'
import HomePage from './pages/home/HomePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}

export default App;
