import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'

const preview = import.meta.env.MODE === 'preview'
const Router = preview ? HashRouter : BrowserRouter
const root = document.getElementById('root')
const tree = <StrictMode><Router><App /></Router></StrictMode>
if (!preview && root.dataset.ssr === location.pathname.replace(/\/+$/, '') + '/') hydrateRoot(root, tree)
else { root.innerHTML = ''; createRoot(root).render(tree) }
