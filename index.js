const yesbtn=document.querySelector('#yesbtn');


yesbtn.addEventListener('click',function(){
    alert("Sabia que dirias que si, Te amo mucho mi amor <3");
});

const nobtn = document.getElementById('nobtn');
const container = document.querySelector('.container');

nobtn.addEventListener('mouseenter', () => {
    const containerRect = container.getBoundingClientRect();
    const btnRect = nobtn.getBoundingClientRect();

    // Calcula posiciones máximas para que el botón no salga del contenedor
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;

    // Genera posiciones aleatorias
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    nobtn.style.position = 'absolute';
    nobtn.style.left = `${randomX}px`;
    nobtn.style.top = `${randomY}px`;
});
