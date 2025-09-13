function upDateDate() {
  const date = new Date();
  // const options = {
  //    hour: '2-digit',
  //    minute: '2-digit',
  //    second: '2-digit',
  //    hour12: true,
  // };
  let currentTime = date.toLocaleTimeString("en-US");
  let currentDate = date.toDateString();

  document.getElementById("f-time").innerText = currentTime;
  document.getElementById("f-date").innerText = currentDate;
}
upDateDate();
setInterval(upDateDate, 1000);

 var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });