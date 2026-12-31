const fireworkContainer = document.querySelector('.fireworks-container')
const daysSpan = document.querySelector('#days')
const hoursSpan = document.querySelector('#hours')
const minutesSpan = document.querySelector('#minutes')
const secondsSpan = document.querySelector('#seconds')
const newYear = document.querySelector('#new-year')
const header = document.querySelector('#header')

// 始终指向“下一个”元旦：今天在 1 月 1 日之后，就倒计时到明年 1 月 1 日 00:00（本地时间）
const now = new Date()
const targetYear = now.getFullYear() + 1
const countToDate = new Date(targetYear, 0, 1).getTime()

newYear.innerHTML = targetYear
header.innerHTML = '距离 ' + targetYear + ' 新年还有'

const pad = (n) => (n < 10 ? '0' + n : '' + n)

let ended = false

const countdown = () => {
    const distance = countToDate - Date.now()

    if (distance <= 0) {
        if (!ended) {
            ended = true
            clearInterval(countdownInterval)
            daysSpan.innerHTML = '0'
            hoursSpan.innerHTML = '0'
            minutesSpan.innerHTML = '0'
            secondsSpan.innerHTML = '0'
            header.innerHTML = 'HAPPY NEW YEAR'
            newYear.innerHTML = targetYear + ' · 新年快乐'
        }
        return
    }

    const totalSeconds = Math.floor(distance / 1000)
    daysSpan.innerHTML = Math.floor(totalSeconds / 86400)
    hoursSpan.innerHTML = pad(Math.floor((totalSeconds % 86400) / 3600))
    minutesSpan.innerHTML = pad(Math.floor((totalSeconds % 3600) / 60))
    secondsSpan.innerHTML = pad(totalSeconds % 60)
}

countdown()
const countdownInterval = setInterval(countdown, 1000)

const fireworks = new Fireworks(fireworkContainer, {
    speed: 4,
    acceleration: 1.05,
    friction: 1,
    gravity: 4,
    particles: 400,
    explosion: 10
})

fireworks.start()
