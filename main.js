function ochilish(){
    var inp1 = document.getElementById("inp1");
    var inp2 = document.getElementById("inp2");
    var inp3 = document.getElementById("inp3");

    window.localStorage.setItem("email", inp1.value);
    window.localStorage.setItem("password", inp2.value);
    window.localStorage.setItem("cpassword", inp3.value);

    window.open("signup2.html", "_self")
}
function ochilish1(){
    var inp1 = document.getElementById("inp1");
    var inp2 = document.getElementById("inp2");
    var inp3 = document.getElementById("inp3");

    window.localStorage.setItem("email", inp1.value);
    window.localStorage.setItem("password", inp2.value);
    window.localStorage.setItem("cpassword", inp3.value);

    window.open("login.html", "_self")
}
function bosish(){
    var inp1 = document.getElementById("inp1");
    var inp2 = document.getElementById("inp2");
    var inp3 = document.getElementById("inp3");

    window.localStorage.setItem("email", inp1.value);
    window.localStorage.setItem("password", inp2.value);
    window.localStorage.setItem("cpassword", inp3.value);

    window.open("signup2.html", "_self")
}
function tekshir() {
  const inp1 = document.getElementById("inp1");
  const inp2 = document.getElementById("inp2");
  const emailInput = inp1.value.trim();
  const passInput = inp2.value.trim();

  const Email = localStorage.getItem("email");
  const Password = localStorage.getItem("password");
  let h11 = document.getElementById("h11");
  if (!h11) {
    h11 = document.createElement("h1");
    h11.id = "h11";
    const container = document.querySelector(".divv1") || document.body;
    container.appendChild(h11);
  }

  if (!Email || !Password) {
    h11.innerText = "Ro‘yxatdan o‘tmagan ekansiz!";
    h11.style.color = "red";
    h11.style.fontSize = "12px";
    h11.style.marginTop = "10px";
    return;
  }

  // Tekshiruv
  if (emailInput ===  Email && passInput === Password) {
    h11.innerText = "";
    window.location.href = "profile.html";
  } else {
    h11.innerText = "Email yoki parol xato!";
    h11.style.color = "red";
    h11.style.fontSize = "15px";
    h11.style.marginTop = "-140px";
    h11.style.marginRight = "180px"
  }
}

function sahifa(){
    window.open("signup.html", "_self")
}