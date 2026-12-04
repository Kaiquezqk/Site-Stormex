
document.addEventListener("DOMContentLoaded", () => {

  // ANIMAÇÕES AO ROLAR A PÁGINA
  const elementos = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    elementos.forEach((el) => observer.observe(el));
  } else {
    elementos.forEach((el) => el.classList.add("visible"));
  }

  // FORMULÁRIO DE CONTATO DEMONSTRATIVO
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const aviso = form.querySelector(".notice");

      if (aviso) {
        aviso.textContent =
          "Formulário preenchido! Esta é uma demonstração. Para enviar mensagens, será necessário conectar um servidor.";
        aviso.classList.add("show");
      }
    });
  });

  // ESTRELAS DA AVALIAÇÃO
  const estrelas = document.querySelectorAll(".star");
  let nota = 0;

  estrelas.forEach((estrela) => {
    estrela.addEventListener("click", () => {
      nota = Number(estrela.dataset.value);

      estrelas.forEach((item) => {
        const valor = Number(item.dataset.value);
        item.classList.toggle("active", valor <= nota);
        item.setAttribute("aria-pressed", String(valor === nota));
      });
    });
  });

  // ESCALA DE AVALIAÇÃO DE 1 A 5
  const botoesEscala = document.querySelectorAll(".scale button");

  botoesEscala.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesEscala.forEach((item) => {
        item.classList.remove("selected");
      });

      botao.classList.add("selected");
    });
  });

  // ENVIO DEMONSTRATIVO DA AVALIAÇÃO
  document.querySelectorAll("[data-survey]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const aviso = form.querySelector(".notice");

      if (aviso) {
        aviso.textContent =
          "Obrigado pela sua avaliação! Esta é uma demonstração local; os dados ainda não foram enviados a um servidor.";
        aviso.classList.add("show");
      }
    });
  });

});
const imageAliases={};document.querySelectorAll('img[data-fallback]').forEach(img=>{img.addEventListener('error',()=>{const box=document.createElement('div');box.className='fallback-image';box.style.cssText='width:100%;min-height:130px;height:100%;border-radius:10px;background:linear-gradient(135deg,#082657,#0976c9);display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:24px';box.textContent=img.dataset.fallback||'STORMEX';img.replaceWith(box)})});const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const notice=form.querySelector('.notice');if(notice){notice.classList.add('show');notice.textContent='Demonstração: formulário preenchido. Para enviar dados de verdade, conecte um serviço de backend.'}}));document.querySelectorAll('[data-toggle-password]').forEach(btn=>btn.addEventListener('click',()=>{let input=document.getElementById(btn.dataset.togglePassword);if(input)input.type=input.type==='password'?'text':'password'}));let rating=0;document.querySelectorAll('.star').forEach(btn=>btn.addEventListener('click',()=>{rating=+btn.dataset.value;document.querySelectorAll('.star').forEach(s=>s.classList.toggle('active',+s.dataset.value<=rating))}));document.querySelectorAll('.scale button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.scale button').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected')}));document.querySelectorAll('[data-survey]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const n=form.querySelector('.notice');if(n){n.classList.add('show');n.textContent='Obrigado pela avaliação! Esta é uma demonstração local; os dados ainda não são enviados a um servidor.'}}));
