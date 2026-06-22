const media=document.querySelector(".contact-media");

const contactList= [{
  id:1,
  icon:"ph ph-phone",
  name:"phone",
  value:"+91-############",
  href:"tel:+91-########"
},
{
  id:2,
  icon:"ph ph-envelope",
  name:"email",
  value:"ritumondal698@gmail.com",
  href:"mailto:ritumondal698@gmail.com"
},

{
  id:3,
  icon:"ph ph-whatsapp-logo",
  name:"whatsapp",
  value:"+91-12344327",
  href:"https://wa.me/155512345670 "
},

{
  id:4,
  icon:"ph ph-messenger-logo",
  name:"messenger",
  value:"ritu-messenger",
  href:"https://m.me/100080126683653",
},
];


const  contactContent = contactList.map((ele)=>{

  return`
  
        <div class="media" key=${ele?.id}>
        <span>
          <i class="${ele?.icon}"></i>
        </span>

        <div class="contact-value">
          <p>${ele?.name}</p>
          <a href="${ele?.href} ">${ele?.value}</a>
        </div>
      </div>
  
  `;
}).join("");

if(media){
  media.innerHTML=contactContent;
}