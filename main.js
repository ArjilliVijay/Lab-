function typeStrings(strings, speed, delay) {
  const displayElement = document.getElementById('display');
  let currentString = 0;
  let index = 0;

  function type() {
    if (index < strings[currentString].length) {
      displayElement.innerHTML += strings[currentString].charAt(index);
      index++;
      setTimeout(type, speed);
    } else {
      setTimeout(() => {
        index = 0;
        currentString = (currentString + 1) % strings.length; 
        displayElement.innerHTML = ''; 
        type();
      }, delay);
    }
  }

  type();
}

typeStrings(["Web Developer !","Programmer","Designer", "MCA Student at ACET", "AI Enthusiast !","Enthusiast Learner !"], 100, 1000);

function openWebsite() {
  window.open("https://drive.google.com/file/d/17lJhT7IehYKJI-BJJlP4L_20LUT0lWLX/view?usp=drivesdk", "_blank"); 
}

function scrollToSection() {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

function scrollToSection1() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}


document.getElementById("goToSection2").addEventListener("click", function(event) {
  event.preventDefault(); 

  document.getElementById("about").scrollIntoView({
    behavior: "smooth" 
  });
});




 const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        
        contents.forEach(c => c.classList.remove("active"));

        
        document.getElementById(tab.dataset.target).classList.add("active");
      });
    });






document.getElementById("goToSection1").addEventListener("click", function(event) {
  event.preventDefault(); 

  document.getElementById("home").scrollIntoView({
    behavior: "smooth" 
  });
});
document.getElementById("goToSection3").addEventListener("click", function(event) {
  event.preventDefault(); 

  document.getElementById("skills").scrollIntoView({
    behavior: "smooth" 
  });
});

document.getElementById("goToSection4").addEventListener("click", function(event) {
  event.preventDefault(); 

  document.getElementById("projects").scrollIntoView({
    behavior: "smooth" 
  });
});

document.getElementById("goToSection5").addEventListener("click", function(event) {
  event.preventDefault(); 

  document.getElementById("contact").scrollIntoView({
    behavior: "smooth" 
  });
});

function openWebsite1() {
  window.open("https://github.com/ArjilliVijay/Recepie-Book.git", "_blank"); 
}
function openWebsite2() {
  window.open("https://github.com/ArjilliVijay/HTML-DEVELOPER-ASSIGNMENT.git", "_blank"); 
}
function openWebsite3() {
  window.open("https://github.com/ArjilliVijay/Game.git", "_blank"); 
}

 const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll(); 
  window.addEventListener('scroll', onScroll, { passive: true });


  var textWrapper = document.querySelector('.ty');
textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

anime.timeline({loop: true})
  .add({
    targets: '.ty .letter',
    opacity: [0,1],
    easing: "easeInOutQuad",
    duration: 2250,
    delay: (el, i) => 150 * (i+1)
  }).add({
    targets: '.ty',
    opacity: 0,
    duration: 1000,
    easing: "easeOutExpo",
    delay: 1000
  });


  