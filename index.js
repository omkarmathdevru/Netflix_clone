
const accordions = document.querySelectorAll(".FAQ__title");

accordions.forEach((item) => {
  item.addEventListener("click", () => {
    const icon = item.querySelector("i");
    const content = item.nextElementSibling;

    // Toggle plus/times icon
    icon.classList.toggle("fa-plus");
    icon.classList.toggle("fa-times");

    // Toggle content height
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
