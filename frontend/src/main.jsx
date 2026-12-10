import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { store } from './stores/store.js'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Library from './pages/Library.jsx'
import Subjects from './pages/Subjects.jsx'
import AuthenticateLayout from './components/AuthenticateLayout.jsx'
import SingleSubject from './pages/singleSubject.jsx'
import AddNotes from './pages/AddNotes.jsx'
import Unitpage from './pages/UnitPage.jsx'
import StorageSync from './pages/StorageSync.jsx'
import Revision from './pages/Revision.jsx'
import PDFPage from './pages/PDFPage.jsx'
import DOCXPage from './pages/DOCXPage.jsx'
import PPTXPage from './pages/PPTXPage.jsx'
import ImagePage from './pages/ImagePage.jsx'
import { PrivacyPolicy, TermsOfService } from './pages/LegalPages.jsx'
import { GoogleOAuthAppProvider } from './components/GoogleLogin.jsx'
import VaultInitializer from './components/VaultInitializer.jsx'

const router = createBrowserRouter([
   { path: '/privacy', element: <PrivacyPolicy /> },
    { path: '/terms', element: <TermsOfService /> },
  {
    path: '/',
    element: <AuthenticateLayout />,
    children: [
      { index: true,       element: <Home /> },
      { path: 'library',   element: <Library /> },
      { path: 'add',       element: <AddNotes /> },
      { path: 'subjects',  element: <Subjects /> },
      { path: 'storage',   element: <StorageSync /> },
      { path: 'revision',  element: <Revision /> },
      {path:"subjects/:name" ,element:<SingleSubject/>},
      {path:"unit" ,element:<Unitpage/>},
      { path: 'login',     element: <Login /> },
      { path: 'pdf/:lid',     element: <PDFPage /> },
      { path: 'docx/:lid',    element: <DOCXPage /> },
      { path: 'pptx/:lid',    element: <PPTXPage /> },
      { path: 'image/:lid',   element: <ImagePage /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <VaultInitializer>
      <GoogleOAuthAppProvider>
        <RouterProvider router={router} />
      </GoogleOAuthAppProvider>
    </VaultInitializer>
  </Provider>,
)
