//1
const input = document.getElementById("textInput");
const btnText = document.getElementById("btn");

btnText.onclick = function () {
    btnText.textContent = input.value;
}

//2
const image = document.getElementById("photo");
const btnImage = document.getElementById("change");

btnImage.onclick = function () {
    image.src = "./img/photo2.png";
}


//3
const link = document.getElementById("linkA");
link.href = "https://uk.wikipedia.org";

const linkImage = document.getElementById("linkImage");
linkImage.alt = "Завдання 3";

//4
const list = document.getElementById("ulElement");
list.firstElementChild.textContent = "Новий текст для 1 елемента";