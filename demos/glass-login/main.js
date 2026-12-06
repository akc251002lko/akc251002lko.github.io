const card = document.getElementById('card')
const form = document.getElementById('loginForm')
const username = document.getElementById('username')
const password = document.getElementById('password')
const eyeBtn = document.getElementById('eyeBtn')
const loginBtn = document.getElementById('loginBtn')

eyeBtn.addEventListener('click', () => {
  const isHidden = password.type === 'password'
  password.type = isHidden ? 'text' : 'password'
  eyeBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password')
  password.focus()
})

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 700) return

  const x = (e.clientX / window.innerWidth - 0.5) * 8
  const y = (e.clientY / window.innerHeight - 0.5) * -8

  if (!card.classList.contains('shake')) {
    card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg)`
  }
})

document.addEventListener('mouseleave', () => {
  card.style.transform = ''
})

form.addEventListener('submit', (e) => {
  e.preventDefault()

  if (!username.value.trim() || !password.value.trim()) {
    card.classList.remove('shake')
    void card.offsetWidth
    card.classList.add('shake')
    return
  }

  loginBtn.textContent = '✓'
  loginBtn.classList.add('done')

  setTimeout(() => {
    loginBtn.textContent = 'Login'
    loginBtn.classList.remove('done')
  }, 1800)
})
