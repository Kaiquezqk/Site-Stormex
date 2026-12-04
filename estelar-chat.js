(() => {
  const script = document.currentScript;
  const profile = script?.dataset.profile === "internal" ? "internal" : "external";
  const API_URL = "https://stormex-ai.onrender.com/api/chat";
  const storageKey = `estelar-conversation-${profile}`;

  function iniciarEstelar() {
    if (document.getElementById("estelar-launcher")) return;

    const launcher = document.createElement("button");
    launcher.id = "estelar-launcher";
    launcher.type = "button";
    launcher.textContent = "E";
    launcher.setAttribute("aria-label", "Abrir conversa com Estelar");

    const panel = document.createElement("section");
    panel.id = "estelar-panel";
    panel.setAttribute("aria-label", "Chat com Estelar");
    panel.innerHTML = `
      <header class="estelar-header">
        <div class="estelar-heading">
          <div class="estelar-avatar">✦</div>
          <div>
            <div class="estelar-name">Estelar</div>
            <div class="estelar-status">Assistente virtual STORMEX</div>
          </div>
        </div>
        <button id="estelar-close" type="button" aria-label="Fechar chat">×</button>
      </header>
      <div class="estelar-messages" id="estelar-messages" aria-live="polite">
        <div class="estelar-message estelar-bot">
          Olá! Eu sou a Estelar, assistente virtual da STORMEX. Como posso ajudar?
        </div>
      </div>
      <form class="estelar-form" id="estelar-form">
        <input id="estelar-input" type="text" maxlength="4000"
          placeholder="Digite sua mensagem..." autocomplete="off" required>
        <button id="estelar-send" type="submit" aria-label="Enviar mensagem">➤</button>
      </form>
      <a class="estelar-full-link"
         href="https://stormex-ai.onrender.com"
         target="_blank"
         rel="noopener noreferrer">
        ✦ Acessar Estelar na íntegra ↗
      </a>
    `;

    document.body.append(launcher, panel);

    const messages = panel.querySelector("#estelar-messages");
    const form = panel.querySelector("#estelar-form");
    const input = panel.querySelector("#estelar-input");
    const send = panel.querySelector("#estelar-send");

    function adicionarMensagem(content, tipo) {
      const item = document.createElement("div");
      item.className = `estelar-message estelar-${tipo}`;
      item.textContent = content;
      messages.appendChild(item);
      messages.scrollTop = messages.scrollHeight;
      return item;
    }

    launcher.addEventListener("click", () => {
      panel.classList.toggle("estelar-open");
      if (panel.classList.contains("estelar-open")) input.focus();
    });

    panel.querySelector("#estelar-close").addEventListener("click", () => {
      panel.classList.remove("estelar-open");
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message || send.disabled) return;

      adicionarMensagem(message, "user");
      input.value = "";
      send.disabled = true;

      const typing = adicionarMensagem("Estelar está pensando...", "bot estelar-typing");

      try {
        const conversationId = localStorage.getItem(storageKey);
        const response = await fetch(API_URL, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            profile,
            message,
            ...(conversationId ? { conversationId } : {})
          })
        });

        const data = await response.json();
        typing.remove();

        if (!response.ok) {
          throw new Error(data.error || "Não foi possível enviar sua mensagem.");
        }

        if (data.conversation?.id) {
          localStorage.setItem(storageKey, data.conversation.id);
        }

        adicionarMensagem(
          data.assistantMessage?.content || "Não recebi uma resposta. Tente novamente.",
          "bot"
        );
      } catch (error) {
        typing.remove();
        adicionarMensagem(
          error.message || "Não consegui conectar agora. Tente novamente.",
          "bot"
        );
      } finally {
        send.disabled = false;
        input.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarEstelar);
  } else {
    iniciarEstelar();
  }
})();
