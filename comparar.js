/* Seção de comparação: sem blindagem x com blindagem */
(() => {
  const secao = document.getElementById("comparacao");
  if (!secao) return;
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fotos reais: se o arquivo existir em img/, cobre o desenho. Senão, fica o SVG.
  for (const caixa of secao.querySelectorAll("[data-foto]")) {
    const foto = new Image();
    foto.alt = "";
    foto.className = "fone-foto";
    foto.onload = () => caixa.appendChild(foto);
    foto.src = caixa.dataset.foto;
  }

  // Valor do título sobe de 0 até o total
  const contar = (el) => {
    const total = Number(el.dataset.contar);
    const inicio = performance.now();
    const passo = (agora) => {
      const p = Math.min(1, Math.max(0, (agora - inicio) / 1600));
      el.textContent = Math.round(total * (1 - Math.pow(1 - p, 3))).toLocaleString("pt-BR");
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    // Garante o valor final mesmo se o navegador pausar a animação
    setTimeout(() => { el.textContent = total.toLocaleString("pt-BR"); }, 1800);
  };

  // Cada peça anima quando ela mesma aparece (no celular a seção é alta)
  const olho = new IntersectionObserver((itens) => itens.forEach((item) => {
    if (!item.isIntersecting) return;
    olho.unobserve(item.target);
    item.target.classList.add("animar");
    const valor = item.target.querySelector("[data-contar]");
    if (valor && !reduzir) contar(valor);
  }), { threshold: 0.4 });
  secao.querySelectorAll("[data-animar]").forEach((el) => olho.observe(el));

  // Controle de arrastar
  const arrasta = secao.querySelector(".arrasta");
  const controle = arrasta && arrasta.querySelector("input");
  if (controle) {
    const aplicar = () => arrasta.style.setProperty("--pos", controle.value + "%");
    controle.addEventListener("input", aplicar);
    aplicar();
  }
})();
