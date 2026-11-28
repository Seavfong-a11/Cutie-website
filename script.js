const question = document.querySelector('.question');
const gif = document.querySelector('img');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');

yesBtn.addEventListener('click', () => {
    question.innerHTML = '<h2> Aww ស្អាតហើយ ចិត្តល្អទៀត​!🥹</h2>';
    gif.src = 'https://i.pinimg.com/originals/66/18/29/66182915ec9948eb423e8ccabbdfcc67.gif';
})
noBtn.addEventListener('mouseover', () => {
    const randomX = Math.floor(Math.random() * window.innerWidth);
    const randomY = Math.floor(Math.random() * window.innerHeight);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
});
