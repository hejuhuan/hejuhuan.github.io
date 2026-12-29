document.querySelectorAll('a[target="_blank"]').forEach(a=>a.setAttribute('rel','noopener noreferrer'));
const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();