import { Router } from 'express'
import fs from 'fs'
import path from 'path'

const router = Router()

const logsDir = path.join(process.cwd(), 'logs')
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir)
}

router.get('/', (req, res) => {
  const log = `Request ${new Date().toISOString()} from ${req.ip}\n`
  fs.appendFileSync(path.join(logsDir, 'access.log'), log)

  res.json({
    git: {
      title: 'Advanced Git Workflow',
      detail: 'ใช้ branch protection บน GitHub, code review ใน PR, และ squash merge เพื่อ history สะอาด'
    },
    docker: {
      title: 'Advanced Docker',
      detail: 'ใช้ multi-stage build, healthcheck ใน Dockerfile, และ orchestration ด้วย Compose'
    }
  })
})

export default router

