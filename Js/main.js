$(document).ready(function(){
   $('.carousel-01').owlCarousel({
        loop:true,
        margin:10,
        nav:true,
        responsive:{
            0:{
                items:1
            },
            600:{
                items:2
            },
            1000:{
                items:4
            }
        }
  });

  $('.carousel-02').owlCarousel({
    loop:true,
    margin:10,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:2
        },
        1000:{
            items:3
        }
    }
});

})


//counter 

let countDownDate=new Date('Nov 5 , 2024 15:00:00').getTime();

let countDown=setInterval(function(){
   let now=new Date().getTime();
   let distance=countDownDate-now;

   let days = Math.floor(distance / (1000 * 60 * 60 * 24));
   let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
   let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
   let seconds = Math.floor((distance % (1000 * 60)) / 1000);

   document.getElementById("days").innerHTML=days;
   document.getElementById("houres").innerHTML=hours;
   document.getElementById("minutes").innerHTML=minutes;
   document.getElementById("seconds").innerHTML=seconds;

   if(distance<=0)
   {
    clearInterval(countDown);
    document.getElementById("timer").innerHTML='expire'
   }

},1000)





let registor=document.getElementById('registerPage');
let registerPage=document.getElementById('register-page');

registor.addEventListener('click',function(){
    registerPage.style.display="block";
})



let nav=document.querySelector('nav')
$(window).scroll(function(){
  $('nav').toggleClass('scrolled',$(this).scrollTop()>100)
  $('nav ul li a').toggleClass('scrolled-link', $(this).scrollTop()>100)
})

let lastscroll=0;
window.addEventListener('scroll',()=>{
    let currentscroll=window.pageYOffset;
    if(currentscroll>lastscroll&&!nav.classList.contains('scroll-down')){
        nav.classList.remove('scroll-up');
        nav.classList.add('scroll-down');
    }
    if(currentscroll<lastscroll&&nav.classList.contains('scroll-down')){
        nav.classList.remove('scroll-down');
        nav.classList.add('scroll-up');
        document.getElementById('logo').setAttribute('src',' img/logo-edu_black.webp ');
    }
    lastscroll=currentscroll;
})
