/*
Hi Alsso <3 , 

This homework solved by : 

שם: נזאר ג'ראיסי.
ת''ז: 316569748
----------------------------------------
שם: אימן חשאן.
ת''ז: 207605379

Thanks in advance.
*/


const aboutBtn = document.getElementById('aboutBtn');
const popup = document.getElementById('articleModal');
const closeModalBtn = document.getElementById('closeModal');
const reviewText = document.getElementById("review-text"); //<p id="review-text"> </p> - shortText
const toggleBtn = document.getElementById("toggle-review"); // <button id="toggle-review">Read fulll review</button>
const shortText = `"This company exceeded my expectations in every way..."`;
const fullText = `"This company exceeded my expectations in every way. Their team was professional, responsive, and incredibly skilled. I couldn't have asked for a better experience and result!"`;
const FBsend = document.getElementById('sendFB');
const FBdone =  document.getElementById('disableFB');
const FBtext =  document.getElementById('FBAnswer');

/* EventListener TASK#1 PRACTICE - DONE BY NIZAR JARAYSE & AIMAN KHASHAN */

aboutBtn.addEventListener('click', () => {
  popup.classList.add('active');
  // popup.className = 'active';
  // popup.style.display = 'block';
});
closeModalBtn.addEventListener('click', () => {
  popup.classList.remove('active');
  // popup.style.display = 'none';
});

/* EventListener TASK#1 PRACTICE - DONE BY NIZAR JARAYSE & AIMAN KHASHAN */


const tggleBtn = document.getElementById('toggle-button');
const services = document.getElementById('more-services');

tggleBtn.addEventListener('click', () => {
  if (tggleBtn.textContent === 'Show More') {
    services.style.display = 'block';
    tggleBtn.textContent = 'Show Less';
  } else {
    services.style.display = 'none';
    tggleBtn.textContent = 'Show More';
  }
});

//////////////////////////////////////////////////////////////

/* EventListener HW#1 - DONE BY NIZAR JARAYSE & AIMAN KHASHAN */


function feedback(){
  FBtext.textContent = 'Thank you for your feedback!';
};
FBsend.addEventListener ('click',feedback);

  FBdone.addEventListener('click',() => {
  FBsend.removeEventListener('click',feedback);
  FBtext.textContent = 'Feedback disabled';
});


//////////////////////////////////////////////////////////////


/* EventListener HW#1 - DONE BY NIZAR JARAYSE & AIMAN KHASHAN */

toggleBtn.addEventListener('click' ,() => {
if(toggleBtn.textContent === 'Read the full review'){
reviewText.textContent = fullText;
toggleBtn.textContent = 'Read the short review';
}else{
  toggleBtn.textContent ='Read the full review';
  reviewText.textContent= shortText;
}
});
