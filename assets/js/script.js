// Chatling Bot Configuration
window.chtlConfig = { chatbotId: "4171144813" };

// Load Chatling Script
const chatScript = document.createElement("script");
chatScript.async = true;
chatScript.src = "https://chatling.ai/js/embed.js";
chatScript.type = "text/javascript";
chatScript.setAttribute("data-id", "4171144813");
chatScript.id = "chtl-script";
document.head.appendChild(chatScript);

// Dynamic header & footer loader
document.addEventListener("DOMContentLoaded", () => {
  ["header", "footer"].forEach(id =>
    fetch(`${id}.html`)
      .then(res => res.ok ? res.text() : Promise.reject(res.status))
      .then(html => (document.getElementById(id).innerHTML = html))
      .catch(err => console.error(`Error loading ${id}:`, err))
  );
});
