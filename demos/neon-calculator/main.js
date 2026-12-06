const display = document.getElementById('display')
const digitKeys = document.querySelectorAll('[data-digit]')
const opKeys = document.querySelectorAll('[data-op]')
const actionKeys = document.querySelectorAll('[data-action]')

let current = '0'
let stored = null
let operator = null
let waiting = false
let error = false

function showDisplay() {
  display.textContent = current
}

function tidy(number) {
  if (!isFinite(number)) return null
  let rounded = parseFloat(number.toFixed(10))
  let text = String(rounded)
  if (text.length > 13) text = rounded.toPrecision(10)
  return text
}

function calculate(a, b, op) {
  if (op === 'add') return a + b
  if (op === 'subtract') return a - b
  if (op === 'multiply') return a * b
  if (op === 'divide') {
    if (b === 0) return null
    return a / b
  }
  return b
}

function showError() {
  current = 'Error'
  stored = null
  operator = null
  waiting = true
  error = true
  showDisplay()
}

function inputDigit(digit) {
  if (error) {
    current = digit
    error = false
    waiting = false
  } else if (waiting) {
    current = digit
    waiting = false
  } else if (current === '0') {
    current = digit
  } else if (current.replace('-', '').replace('.', '').length < 12) {
    current += digit
  }
  showDisplay()
}

function inputDecimal() {
  if (error || waiting) {
    current = '0.'
    error = false
    waiting = false
  } else if (!current.includes('.')) {
    current += '.'
  }
  showDisplay()
}

function handleOperator(nextOp) {
  if (error) return
  const value = parseFloat(current)
  if (operator && waiting) {
    operator = nextOp
    return
  }
  if (stored === null) {
    stored = value
  } else if (operator) {
    const result = calculate(stored, value, operator)
    if (result === null) {
      showError()
      return
    }
    const text = tidy(result)
    if (text === null) {
      showError()
      return
    }
    current = text
    stored = result
    showDisplay()
  }
  waiting = true
  operator = nextOp
}

function handleEquals() {
  if (error || operator === null || stored === null) return
  const value = parseFloat(current)
  const result = calculate(stored, value, operator)
  if (result === null) {
    showError()
    return
  }
  const text = tidy(result)
  if (text === null) {
    showError()
    return
  }
  current = text
  stored = null
  operator = null
  waiting = true
  showDisplay()
}

function handleClear() {
  current = '0'
  stored = null
  operator = null
  waiting = false
  error = false
  showDisplay()
}

function handleNegate() {
  if (error || current === '0') return
  current = current.startsWith('-') ? current.slice(1) : '-' + current
  showDisplay()
}

function handlePercent() {
  if (error) return
  const text = tidy(parseFloat(current) / 100)
  if (text === null) {
    showError()
    return
  }
  current = text
  showDisplay()
}

digitKeys.forEach((key) => {
  key.addEventListener('click', () => inputDigit(key.dataset.digit))
})

opKeys.forEach((key) => {
  key.addEventListener('click', () => handleOperator(key.dataset.op))
})

actionKeys.forEach((key) => {
  key.addEventListener('click', () => {
    const action = key.dataset.action
    if (action === 'clear') handleClear()
    if (action === 'negate') handleNegate()
    if (action === 'percent') handlePercent()
    if (action === 'decimal') inputDecimal()
    if (action === 'equals') handleEquals()
  })
})

showDisplay()
