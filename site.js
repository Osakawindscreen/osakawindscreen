const button=document.querySelector('.menu-button'),nav=document.querySelector('#site-nav');if(button&&nav){button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',open)})}if(document.querySelector('#windscreen-repair')){const repairScript=document.createElement('script');repairScript.src='repair-showcase.js?v=3';document.body.appendChild(repairScript)}

const languageScript=document.createElement("script");languageScript.src="website-language.js?v=quote-1";document.body.appendChild(languageScript);
