
// <--aboutTabs-->
const aboutTabs = document.querySelectorAll(".tab");
const aboutContenct = document.querySelectorAll(".tab-content");

document.addEventListener("DOMContentLoaded", () => {
  if (aboutTabs.length > 0) {
    aboutTabs[0].click();
  }
});

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    aboutTabs.forEach((a) => {
      a.classList.remove("active");
    });

    tab.classList.add("active");

    aboutContenct.forEach((c) => {
      c.classList.remove("active");
    });

    const activeTab = tab.dataset.section;
    document.getElementById(activeTab).classList.add("active");

    // EXPERIENCE
   if (activeTab === "programming") {

  const programming = document.querySelector(".programming-list");

  const programmingList = [
    {
      id:1,
      name:"C",
      icon:"assets/Programming/c.png",
    },
    {
      id:2,
      name:"C++",
     icon:"assets/Programming/c++.png",
    },
    {
      id:3,
      name:"Python",
      icon:"assets/Programming/python.png",
    },
    {
      id:4,
      name:"java",
      icon:"assets/Programming/java.png",
    },
    {
      id:5,
      name:"mysql",
      icon:"assets/Programming/mysql.png",
    },
    {
      id:6,
      name:"git",
      icon:"assets/Programming/git.png",
    },
    {
      id:7,
      name:"github",
      icon:"assets/Programming/github.png",
    },
     {
      id:8,
      name:"numpy",
      icon:"assets/Programming/NumPy.jpeg",
    },
    {
      id:9,
      name:"pandas",
      icon:"assets/Programming/pandas.jpeg",
    },
    {
      id:10,
      name:"powerbi",
      icon:"assets/Programming/powerbi.jpeg",
    },
    
  ];

  const programmingContent = programmingList.map((ele)=>{
    return `
      <div class="skill-box">
        <img src="${ele.icon}" alt="${ele.name}" title="${ele.name}">
      </div>
    `;
  }).join("");

  if(programming){
    programming.innerHTML = programmingContent;
  }
}

    // EDUCATION
    else if (activeTab === "education") {
      const education = document.querySelector(".education-list");

      const educationList = [
        {
          id: 1,
          date: "2025-2028",
          degree: "B.Tech CSE",
          institute: "Kalyani Govt. Engineering College",
          details: "Studying Computer Science with a focus on DSA, DBMS, OS, and AI/ML.", 
        },{ 
           id: 2,
          date: "2021-2024",
          degree: "Diploma in CST",
          institute: "SIR RAJENDRA NATH MUKHERJEE GOVT POLYTECHNIC -------->Grade :8.5 CGPA",
          details: "Focused on computer programming, databases, networking, and software development.",
        },
        {  id: 3,
          date: "2013-2021",
           degree: "Secondary Education",
            institute: "Teghoria Sashi Bhusan High School",
              details: "Completed secondary schooling.",
              },
      ];

      const educationContent = educationList
        .map(
          (ele) => `
          <div class="education-box">
            <h4>${ele.date}</h4>
            <h3>${ele.degree}</h3>
            <div class="company-name">
              <span></span>
              <p>${ele.institute}</p>
            </div>
            <p>${ele.details}</p>
          </div>
        `
        )
        .join("");

      if (education) {
        education.innerHTML = educationContent;
      }
    }

    else if(activeTab === "skills"){
   
   const skills = document.querySelector('.skill-list');
  
   const skillList=[{
    id: 1,
    name:" HTML",
    icon:"assets/Skills/html.png",
  },
  {
    id: 2,
    name:" CSS",
    icon:"assets/Skills/css.png",
  },
  {
    id: 3,
    name:"javaScripts",
    icon:"assets/Skills/js.png",
  },
  {
    id: 4,
    name:"Bootstrap",
    icon:"assets/Skills/bootstrap.png",
  },
  {
    id: 5,
    name:" nodeJs",
    icon:"assets/Skills/node.png",
  },
  {
    id: 6,
    name:"react",
    icon:"assets/Skills/react.png",
  },
  

   ];

   const skillContent=skillList.map((ele)=>{

    return`
    
    <div class="skill-box" key=${ele?.id}>
      <img src="${ele?.icon}" alt="${ele?.name}" title="${ele?.name}">
    </div>
    `;
   }).join("");

   if(skills){
    skills.innerHTML=skillContent;
   }
  }


  //------------------------------------- about-mee
  else if(activeTab === "about-me"){
    const myInfo= document.querySelector(".my-info");

    const infoList = [
{
  id:1,
  key:"Name:",
  value:"Ritu Mondal",
},
{
  id:2,
  key:"Education:",
  value:"B.Tech CSE",
},
{
  id:3,
  key:"College:",
  value:"KGEC",
},
{
  id:4,
  key:"Location:",
  value:"Nadia,West Bengal,India",
},
{
  id:6,
  key:"Skills:",
  value:"Python, SQL,Web Dev",
},
{
  id:7,
  key:"Languages:",
  value:"Bengali, English,Hindi",
},
{
  id:8,
  key:"Interests:",
  value:"AI, ML,Analytics, Web Dev,",
},
];

  const infoContent=infoList.map((ele)=>{
    return`
    <div class="info-box" key=${ele?.id}>
    <span>${ele?.key}</span>
    <span>${ele?.value}</span>
    </div>
    `;
  }).join("");

  if(myInfo){
    myInfo.innerHTML=infoContent;
  }
  }

  });
});