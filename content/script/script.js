const text = document.querySelector("#text");
const sendButton = document.querySelector("#send");
const resultC = document.querySelector("#result_c");
const resultP = document.querySelector("#result_p");
const resultL = document.querySelector("#result_l");
const charsLeft = document.querySelector("#chars_left_value");
const uniqueWords = document.querySelector("#unique_words_value");
const avgWordLength = document.querySelector("#avg_word_length_value");
const counter = document.querySelector("#caracteres_analyzer");
const statusBadge = document.querySelector("#limit_box .status");
const limitChars = 500;

text.addEventListener("input", function () {
    // Remove todos os espaços (inclusive quebras de linha) para contar só caracteres.
    const semEspacos = text.value.replace(/\s/g, "").length;

    const cleanText = text.value.trim();
    const lines = text.value === "" ? 0 : text.value.split("\n").length;
    const wordList = cleanText === "" ? [] : cleanText.split(/\s+/);
    const words = wordList.length;
    const unique = new Set(wordList.map(word => word.toLowerCase())).size;
    const totalLetters = wordList.reduce((soma, word) => soma + word.length, 0);
    const average = words === 0 ? 0 : (totalLetters / words).toFixed(2);
    const left = limitChars - semEspacos;

    resultC.textContent = semEspacos + " caracter(s)";
    resultP.textContent = words + " palavra(s)";
    resultL.textContent = lines + " linha(s)";
    uniqueWords.textContent = unique;
    avgWordLength.textContent = average;
    charsLeft.textContent = left;
    counter.textContent = semEspacos + " / " + limitChars;

    if (left < 0) {
        text.classList.add("over-limit");
        charsLeft.classList.add("over-limit");
        statusBadge.textContent = "Limite atingido";
        statusBadge.classList.add("danger");
    } else {
        text.classList.remove("over-limit");
        charsLeft.classList.remove("over-limit");
        statusBadge.textContent = "Disponível";
        statusBadge.classList.remove("danger");
    }
});

sendButton.addEventListener("click", function () {
    const semEspacos = text.value.replace(/\s/g, "").length;

    if (semEspacos > limitChars) {
        alert("Sua mensagem ultrapassou o limite de caracteres. Por favor, remova até chegar a " + limitChars + " caracteres.");
    }
});