import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {Provider} from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import Routes from './components/routes.tsx'
import { store } from './store/store.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
     <RouterProvider router={Routes}/>
    </Provider>
  </StrictMode>,
)
