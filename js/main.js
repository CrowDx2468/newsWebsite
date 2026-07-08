function ButtonClicked(){
	console.log("pushed");
	document.getElementById("update").innerHTML = "Основы языка программирования в JavaScript. Лабораторная работа 8: (JS)";
	document.getElementById("link").innerHTML =  '<a href="#">Политика конфиденциальности теперь ссылка!</a>';
}
var btn = document.getElementById("CheckButton");
btn.addEventListener("click",ButtonClicked);

var films = ["Властелин колец", "человек паук", "Мстители", "я-легенда", "Первому игроку приготовиться"];
console.log(films);
films.pop();
console.log(films);
films.push("ходячий замок");
console.log(films);
films.shift();
console.log(films);
films.unshift("хоббит");
console.log(films);