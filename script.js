
$(document).ready(function() {
    const targetDate = new Date("June 15, 2026 00:00:00").getTime();

// Update the count down every 1 second
const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Output the result in an element with id="demo"
  document.getElementById("timer1").innerHTML = days + "days, " + hours + " hours, "
  + minutes + " minutes and " + seconds + " seconds until I get to marry you.";

  $("#timer1").fadeIn("slow");
  $("#msgForY").fadeIn("slow");

  // If the count down is finished, write some text
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("timer1").innerHTML = "If you're reading this. We're officially married! I love you!";
  }
}, 1000);
});