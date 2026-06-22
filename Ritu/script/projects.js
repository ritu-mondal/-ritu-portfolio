const projectList=[{
  id:1,
  number:"01",
  title:"Todo-Website",
  description:"A beginner-friendly task management website built with HTML, CSS, and JavaScript.",
techStack:["HTML5","CSS","JavaScript (Vanilla JS)","Tabler IconsIcon (library (trash, plus icons))"],
  img:"assets/Projects/todo.jpeg",
  githublink:"#",
},

  {
  id:2,
  number:"02",
  title:"Music-Player",
  description:"A simple Music Player built with HTML, CSS, and JavaScript for an interactive audio experience.",
  techStack:["HTML5","CSS","JavaScript (Vanilla JS)"],
  img:"assets/Projects/music_plauer.png",
  githublink:"#",
},


];


const projects =document.querySelector(".projects");

let currentIndex=0;


const renderProject =(index)=>{

  const projectContent =
  projectList[index];

  const previousDisabled =
  currentIndex === 0;

  
  const nextDisabled =
  currentIndex === projectList.length -1 ;

  projects.innerHTML=`
  
     <div class="project-info">
      <h3>${projectContent?.number}</h3>
      <h4>${projectContent?.title}</h4>
      <p>
      ${projectContent?.description}
      </p>
      <div class="tech-stack">
        ${projectContent?.techStack?.map((tech , i)=>{return`
           <span key=${i}>${tech}</span>`;
        }).join("")}
       
      </div>
    <hr>
    <div class="links">
      <a href="${projectContent?.githublink}">
          <i class="ph ph-github-logo"></i>
      </a>
    </div>
    </div>


    <div class="carousel">
      <img src="${projectContent?.img}" alt="${projectContent?.title}">
      
      <div class="arrows">
        <a href="#" id="previous" class=${previousDisabled?"disabled-btn":""}>
          
        <i class="ph ph-caret-left"></i>
        </a>

         <a href="#" id="next" class="${nextDisabled ? "disabled-btn" : ""}">
          <i class="ph ph-caret-right"></i>
        </a>
      </div>
    </div>
`;

document.getElementById('previous').addEventListener("click",(e)=>{
  e.preventDefault();

  if(currentIndex>0){
    currentIndex --;

    renderProject(currentIndex);
  }
});

document.getElementById('next').addEventListener("click",(e)=>{
  e.preventDefault();

  if(currentIndex< projectList.length -1 ){
    currentIndex ++;

    renderProject(currentIndex);
  }
}) ;



  
};

renderProject(currentIndex);
















