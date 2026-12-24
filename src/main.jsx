import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import dedupeHeadTags from '@/lib/dedupeHeadTags'
import initAnalytics from '@/lib/analytics'
import '@/index.css'

dedupeHeadTags()
initAnalytics()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
