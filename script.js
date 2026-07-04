const modal = document.querySelector(".modal");
const modalOpenButtons = document.querySelectorAll(".js-open-modal");
const modalCloseButtons = document.querySelectorAll(".js-close-modal");
const copyButton = document.querySelector(".js-copy-wechat");
const copyTip = document.querySelector(".copy-tip");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const wechatId = "thl6685858";

function openModal() {
  modal.hidden = false;
  document.body.classList.add("modal-open");
  copyTip.textContent = "";
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

modalOpenButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

copyButton.addEventListener("click", async () => {
  let copied = false;

  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(wechatId);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) {
    const input = document.createElement("input");
    input.value = wechatId;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    copied = document.execCommand("copy");
    input.remove();
  }

  copyTip.textContent = copied ? "已复制" : "请手动复制";
});

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("is-open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  });
});
