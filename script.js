const texts=["Web Developer","Frontend Developer", "Java Developer","Machine Learning", "Cybersecurity Awareness"]
let index=0;//index of words in array of texts
let charIndex=0;// index of character like in web developer charindex of b is 2
let currentText="";
let letter="";

(function type(){
    if(index==texts.length) index=0;
    currentText=texts[index];
    letter=currentText.slice(0,++charIndex);
    document.getElementById('typed-text').innerText=letter;

    if(letter.length==currentText.length){
        index++;
        charIndex=0;
        setTimeout(type,2000);
    }
    else{
        setTimeout(type,100);
    }

})();




document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("form-status");

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill out all fields.";
    status.style.color = "#ff4f4f";
    return;
  }

  // Simulate sending message (you can replace with mailto or backend API)
  status.textContent = "Message sent successfully!";
  status.style.color = "#7effa0";

  // Clear form
  document.getElementById("contactForm").reset();
});
