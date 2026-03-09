document.getElementById("Exe").addEventListener("click",function(event){
  let Sentence = document.getElementById("Sentence").value;
  let Word = Sentence.split(" ");
  let Words =Word.length;

  let display = document.getElementById("Display");

  display.textContent = Words;

  event.preventDefault();

})
