let second = document.getElementById("sc");
let minute = document.getElementById("mn");
let hour = document.getElementById("hr");

setInterval(() => { 
let day = new Date();
let hr = day.getHours() * 30;
let mn = day.getMinutes() * 6;
let ss = day.getSeconds() * 6;

hour.style.transform = `rotateZ(${hr+(mn/12)}deg)`;
minute.style.transform = `rotateZ(${mn}deg)`;
second.style.transform = `rotateZ(${ss}deg)`;

})
