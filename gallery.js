const modal = document.querySelector('dialog')
const pane = modal.querySelector('.preview')
const image = pane.querySelector('img')
const nameField = modal.querySelector('strong')
const buttons = modal.querySelectorAll('[data-size]')
let project
function showSize(size) {
  const label = [...buttons].find(button => button.dataset.size === size)
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button === label)))
  image.alt = nameField.textContent + ' · ' + label.textContent
  image.src = project + '-' + size + '.webp'
  image.className = size
  pane.scrollTop = 0
}
if (modal.showModal) {
  document.querySelectorAll('.shot').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    project = link.dataset.project
    nameField.textContent = link.closest('article').querySelector('h3').textContent
    showSize(matchMedia('(max-width:640px)').matches ? 'phone' : 'wide')
    modal.showModal()
  }))
  buttons.forEach(button => button.addEventListener('click', () => showSize(button.dataset.size)))
  modal.querySelector('.close').addEventListener('click', () => modal.close())
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close()
  })
}
