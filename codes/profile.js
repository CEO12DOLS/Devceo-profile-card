const currentTime = document.getElementById('time')

function updateTime() {
    Date.now()
    const current = Date.now()
    currentTime.textContent = current
}
updateTime()
setInterval(updateTime, 1000)

const readBtn = document.getElementById('more-btn');
const hobdis = document.querySelector('.hobdis');
const lessBtn = document.getElementById('less-btn');
const firstPage = document.getElementById('first-page')

readBtn.addEventListener('click', () => {
   hobdis.style.display = 'inline'
   readBtn.style.display = 'none'
   lessBtn.style.display = "block"
})


lessBtn.addEventListener('click', () => {
    hobdis.style.display = 'none'
    lessBtn.style.display = "none"
    readBtn.style.display = 'block'
})