import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './page/App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import FeaturedPage from './page/featuredpage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}/>
       <Route path='/featured' element={<FeaturedPage/>}/>

    </Routes>
    
    </BrowserRouter>
  </StrictMode>,
)
