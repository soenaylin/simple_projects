document.querySelector('.toggle').addEventListener('click', () => {
    document.querySelector('nav').classList.toggle('active');
    // document.querySelector('toggle').classList.toggle('hide');
    // document.querySelector('close').classList.toggle('open');
})

document.querySelector('.close').addEventListener('click', () => {
    document.querySelector('nav').classList.toggle('active');
})