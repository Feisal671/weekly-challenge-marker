// Get all day sections
const daySections = document.querySelectorAll(".day");

daySections.forEach((section) => {
  const input = section.querySelector("input"); // the input inside this section
  const button = section.querySelector("button"); // the button inside this section
  const list = section.querySelector("ul"); // the ul inside this section

  button.addEventListener("click", () => {
    const activity = input.value.trim();
    if (activity === "") return;

    const li = document.createElement("li");
    li.textContent = activity;

    // Optional: add a checkbox to mark done
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.style.marginRight = "10px";
    li.prepend(checkbox);

    list.appendChild(li);
    input.value = ""; // clear input

    // Automatically focus on input for next entry
    input.focus();
  });
});
