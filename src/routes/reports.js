const express = require('express')
const { execFile } = require('child_process')

const router = express.Router()

// GET /reports/ping?host=example.com
router.get('/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1'

  // Basic validation: only allow typical hostname/IP characters
  if (!/^[A-Za-z0-9\.\-:]+$/.test(host)) {
    return res.status(400).send('Invalid host parameter')
  }

  // Safe: use execFile with arguments array instead of shell command
  execFile('ping', ['-c', '1', host], (err, stdout, stderr) => {
    if (err) return res.status(500).send(stderr || err.message)
    res.type('text').send(stdout)
  })
})

module.exports = router
