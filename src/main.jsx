import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom';
import { router } from './Router/Router.jsx';
import UserContextProvider from './contextProvider/UserContextProvider.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
      <UserContextProvider>
        <RouterProvider  router={router}></RouterProvider>
      </UserContextProvider>
  </StrictMode>
);
