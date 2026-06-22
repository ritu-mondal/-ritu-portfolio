const words = [
  "AI Engineer",
  "Data Scientist",
  "Data Analyst",
  "Web Developer",
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Python Developer",
  "Software Engineer",
  "NLP Enthusiast",
  "Problem Solver",
  "Tech Enthusiast",
];


const typingText =document.getElementById("typing_effect");

let wordIndex =0;
let charIndex=0;
let isDeleting=false;
let typingDelay = 80;
let erasingDelay = 50;
let nextWordDelay = 1200;
let rev=500;


// const type = ()=>{
//   const currentWord= words[wordIndex];

//   if(!isDeleting){
//     typingText.textContent=currentWord.substring(0,charIndex+1);
//     charIndex++;

//       if(charIndex===currentWord.length){
//     isDeleting=true;
//     setTimeout(type,nextWordDelay)
//   }
//   else{

//      setTimeout(type,typingDelay)
//   }
//   }

   
//   else{
//     typingText.textContent=currentWord.substring(0,charIndex - 1);
//     charIndex --;
//   }

//   if(charIndex===0){

//     isDeleting=false;
//     wordIndex=(wordIndex + 1 ) % words.length;
//     setTimeout(type,rev);
//   }
//   else{
//     setTimeout(type,erasingDelay)
//   }
// };


const type = () => {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(type, nextWordDelay);
      return;
    }

    setTimeout(type, typingDelay);
  } 
  else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, typingDelay);
      return;
    }

    setTimeout(type, erasingDelay);
  }
};


document.addEventListener('DOMContentLoaded',()=>{
  if(words?.length) type();
})



// tabs----->code

const navlinks = document.querySelectorAll(".navlink");
const tabs = document.querySelectorAll(".content");

navlinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    navlinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    const tab = link.dataset.tab;

    tabs.forEach((section) => {
      section.classList.remove("active");
    });

    document.getElementById(tab).classList.add("active");
  });
});