async function fetchAndRenderCards() {
  try {
    const res = await fetch("https://randomuser.me/api/?results=3");
    const data = await res.json();
    const users = data.results;

    const colors = ["indigo", "pink", "green", "blue", "yellow"];

    const userContainer = document.querySelector(".user");
    userContainer.innerHTML = "";

    const container = document.createElement("div");
    container.className = "grid grid-cols-1 md:grid-cols-3 gap-6";

    users.forEach((user) => {
      const cardDiv = document.createElement("div");
      cardDiv.className =
        "max-w-sm bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition";

      const color = colors[Math.floor(Math.random() * colors.length)];

      const img = document.createElement("img");
      img.className = `w-24 h-24 mx-auto rounded-full border-4 border-${color}-500 object-cover`;
      img.src = user.picture.large;

      const name = document.createElement("h2");
      name.className = "mt-4 text-xl font-semibold";
      name.textContent = `${user.name.first} ${user.name.last}`;

      const roles = [
        "Full Stack Developer",
        "UI/UX Designer",
        "Digital Marketer",
      ];
      const role = document.createElement("p");
      role.className = "text-gray-500 text-sm";
      role.textContent = roles[Math.floor(Math.random() * roles.length)];

      const desc = document.createElement("p");
      desc.className = "text-gray-600 text-sm mt-2";
      desc.textContent =
        "Working on modern web projects and digital solutions.";

      const btnContainer = document.createElement("div");
      btnContainer.className = "flex gap-3 mt-6";

      const followBtn = document.createElement("button");
      followBtn.className = `flex-1 bg-${color}-600 text-white py-2 rounded-lg hover:bg-${color}-700`;
      followBtn.textContent = "Follow";

      const messageBtn = document.createElement("button");
      messageBtn.className = "flex-1 border py-2 rounded-lg hover:bg-gray-100";
      messageBtn.textContent = "Message";

      btnContainer.append(followBtn, messageBtn);

      cardDiv.append(img, name, role, desc, btnContainer);

      container.appendChild(cardDiv);
    });

    userContainer.appendChild(container);
  } catch (err) {
    console.error("Error fetching users:", err);
  }
}

fetchAndRenderCards();

document
  .getElementById("refreshBtn")
  .addEventListener("click", fetchAndRenderCards);
