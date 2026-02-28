
let count = 0;
const counterDisplay = document.querySelector(".counter-display");

document.getElementById("increase").onclick = function () {
  count++;
  counterDisplay.textContent = count;
};

document.getElementById("decrease").onclick = function () {
  if (count > 0) {
    count--;
    counterDisplay.textContent = count;
  }
};

document.getElementById("reset").onclick = function () {
  count = 0;
  counterDisplay.textContent = count;
};


const loadUsersBtn = document.getElementById("loadUsers");
const usersWrapper = document.querySelector(".users-wrapper");

loadUsersBtn.onclick = function () {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
      return response.json();
    })
    .then(function (users) {
      usersWrapper.innerHTML = "";

      users.forEach(function (user) {
        const card = document.createElement("div");
        card.className = "user-card-details";

        
        card.innerHTML = `
          <h3>${user.name}</h3>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        usersWrapper.appendChild(card);
      });
    })
    .catch(function (error) {
      console.log("Error fetching users:", error);
      usersWrapper.innerHTML = "<p>Failed to load users.</p>";
    });
};

const darkModeBtn = document.querySelector(".dark-mode");
const icon = darkModeBtn.querySelector("i"); 

darkModeBtn.onclick = function () {
  document.body.classList.toggle("dark"); 

  
  if (document.body.classList.contains("dark")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
};
