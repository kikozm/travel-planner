import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { nanoid } from 'nanoid'
import OpenAI from 'openai'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const db = new Map()
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null

app.get('/api/health', (req, res) => {
  res.json({ ok: true, llm: Boolean(openai) })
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

app.post('/api/assist', async (req, res) => {
  const q = String(req.body?.question || '')
  try {
    if (!openai) return res.json({ answer: 'הגדר OPENAI_API_KEY כדי לאפשר מענה חכם.' })
    const sys = 'אתה עוזר תיירותי תמציתי בעברית. ענה בנקודות קצרות.'
    const chat = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: sys },
        { role: 'user', content: q }
      ]
    })
    const answer = chat.choices?.[0]?.message?.content || 'לא נמצאה תשובה.'
    res.json({ answer })
  } catch (e) {
    res.status(500).json({ error: 'llm_error', detail: String(e) })
  }
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log('API on http://localhost:' + port)
})
