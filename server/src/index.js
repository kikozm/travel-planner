import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { nanoid } from 'nanoid'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const db = new Map()

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/api/itineraries', (req, res) => {
  const id = nanoid(10)
  db.set(id, req.body?.plan || [])
  res.json({ id })
})

app.get('/api/itineraries/:id', (req, res) => {
  const plan = db.get(req.params.id)
  if (!plan) return res.status(404).json({ error: 'not found' })
  res.json({ id: req.params.id, plan })
})

// Simple assistant stub. Replace with real LLM later.
app.post('/api/assist', async (req, res) => {
  const q = String(req.body?.question || '').toLowerCase()
  let answer = 'לא נמצאה תשובה.'
  if (q.includes('פריז')) answer = 'לפריז מומלץ 3 ימים. לובר, מגדל אייפל, מונמרטר.'
  else if (q.includes('רומא')) answer = 'ברומא 3 ימים. קולוסיאום, פנתיאון, טרסטוורה.'
  else answer = 'הכנס ספקי נתונים ו־LLM כדי לקבל תשובה חכמה.'
  res.json({ answer })
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log('API on http://localhost:' + port)
})
