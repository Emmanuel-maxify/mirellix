import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
export { routes, getMeta } from './lib/seo'
export { site } from './config/site'
export const render = (url) => renderToString(<StaticRouter location={url}><App /></StaticRouter>)
