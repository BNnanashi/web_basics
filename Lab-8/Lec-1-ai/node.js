var themeBtn = document.querySelector("#themeBtn");
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
  });

  var sendBtn = document.querySelector("#sendBtn");
  sendBtn.addEventListener("click", function () {
    var name = document.querySelector("#name").value;
    var email = document.querySelector("#email").value;
    var password = document.querySelector("#password").value;
    var ok = true;

    if (name.length < 2) {
      document.querySelector("#nameError").textContent = "Ім'я занадто коротке";
      ok = false;
    } else {
      document.querySelector("#nameError").textContent = "";
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      document.querySelector("#emailError").textContent = "Email має містити @ та крапку";
      ok = false;
    } else {
      document.querySelector("#emailError").textContent = "";
    }

    if (password.length < 6) {
      document.querySelector("#passwordError").textContent = "Пароль має бути не менше 6 символів";
      ok = false;
    } else {
      document.querySelector("#passwordError").textContent = "";
    }

    if (ok) {
      document.querySelector("#result").textContent = "Все гаразд!";
    } else {
      document.querySelector("#result").textContent = "";
    }
  });

  var card = document.querySelector("#card");
  var clicks = 0;
  card.addEventListener("click", function () {
    clicks = clicks + 1;
    card.classList.toggle("highlight");
    card.textContent = "Кліків: " + clicks;
  });