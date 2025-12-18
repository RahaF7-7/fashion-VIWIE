//  let nav_mobail_icon = document.getElementById('nav-mobail');
//         let aside_nav = document.getElementById('aside-nav');

//         nav_mobail_icon.addEventListener('click', function () {
//             if (aside_nav.style.left === '0px') {

//                 aside_nav.style.left = "-250px";
//             } else {

//                 aside_nav.style.left = "0px";
//             }
//         });










const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('open-btn');
const closeBtn = document.getElementById('close-btn');

openBtn.addEventListener('click', () => {
  sidebar.classList.add('active');
  overlay.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});