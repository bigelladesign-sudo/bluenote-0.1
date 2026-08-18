/* ==========================================================================
   HUGO HOCH - LOGICA INTERATIVA (script.js)
   Funcionalidades: Menu responsivo, Scroll do WhatsApp, Animacao de Numeros,
   e Modais do Blog Simulado.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================================================
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // O botão do WhatsApp agora é controlado inteiramente via CSS (sempre visível e fixo).

  // ==========================================================================
  // 3. NUMBERS COUNT ANIMATION (VIEWPORT TRIGGERED)
  // ==========================================================================
  const numberVals = document.querySelectorAll('.number-val');
  
  const countUp = (element) => {
    const targetText = element.textContent.trim();
    // Check suffix
    let suffix = '';
    let targetNum = 0;
    let isDecimal = false;

    if (targetText.includes('+')) {
      suffix = '+';
      targetNum = parseInt(targetText.replace('+', ''), 10);
    } else if (targetText.includes('k')) {
      suffix = 'k';
      const cleanVal = targetText.replace('k', '').replace(',', '.');
      targetNum = parseFloat(cleanVal);
      if (targetText.includes(',')) {
        isDecimal = true;
      }
    } else {
      targetNum = parseInt(targetText, 10);
    }

    let start = 0;
    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = easeProgress * targetNum;

      if (suffix === 'k') {
        if (isDecimal) {
          element.textContent = currentVal.toFixed(1).replace('.', ',') + suffix;
        } else {
          element.textContent = Math.floor(currentVal) + suffix;
        }
      } else {
        element.textContent = Math.floor(currentVal) + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = targetText; // Ensure exact final value
      }
    };

    requestAnimationFrame(animate);
  };

  // Trigger animation using Intersection Observer
  const numberObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Run once
      }
    });
  }, { threshold: 0.5 });

  numberVals.forEach(val => {
    numberObserver.observe(val);
  });

  // ==========================================================================
  // 4. SIMULATED BLOG DATA & MODAL SYSTEM
  // ==========================================================================
  const blogPosts = {
    "1": {
      category: "Diferenciação",
      date: "18 Ago, 2026 • 4 min de leitura",
      title: "A Escala Blues e o Marketing: A \"Nota Fora\" da Diferenciação",
      content: `
        <p>No jazz e no blues, a improvisação é o que separa os amadores dos grandes mestres. E a teoria musical nos apresenta uma estrutura fascinante para entender essa arte: a escala blues (ou pentablues).</p>
        <p>Tradicionalmente, a pentablues é composta por cinco notas naturais. É uma escala segura, agradável e muito utilizada. Porém, os músicos mais brilhantes acrescentam uma sexta nota a essa sequência, a famosa <strong>Blue Note</strong>.</p>
        <p>Essa nota é comumente traduzida como "a nota fora". Ela não pertence à escala natural. Ela gera uma tensão, uma estranheza momentânea e, logo em seguida, uma resolução que arrepia quem ouve. É ela que dá a alma e a assinatura única ao Blues.</p>
        
        <h4>O que isso ensina ao Marketing Estratégico?</h4>
        <p>O mercado corporativo é como a escala natural de cinco notas: todo mundo aprende a tocar as mesmas notas padrão (preço baixo, bom atendimento, posts em redes sociais, processos de funil tradicionais). Se você só faz o que a escala tradicional dita, você é apenas mais uma banda tocando a mesma música de fundo.</p>
        <p>Para se tornar memorável e construir o <strong>Efeito Uau</strong>, seu negócio precisa de uma "Blue Note" — aquela ação, proposta de valor ou experiência do cliente que foge do óbvio, que a concorrência não entende no início, mas que cria um encantamento irresistível.</p>
        
        <h4>Como encontrar a sua Blue Note nos negócios?</h4>
        <ul>
          <li><strong>Mapeie os pontos de contato:</strong> Analise onde o seu cliente tem atrito ou tédio com seu produto e crie um momento surpreendente de atendimento ou suporte.</li>
          <li><strong>Rompimento de Padrão:</strong> Descubra o que todas as agências ou concorrentes dizem e posicione-se no lado oposto com inteligência e dados.</li>
          <li><strong>Interface Emocional:</strong> Humanize processos frios. Hugo Hoch costuma dizer que <em>"em terra de egos, quem vê o outro é rei"</em>. Olhar nos olhos e solucionar o problema real do cliente é a melhor nota fora que você pode tocar.</li>
        </ul>
      `
    },
    "2": {
      category: "Estratégia",
      date: "12 Ago, 2026 • 6 min de leitura",
      title: "Onde está o gargalo da sua empresa? Diagnóstico de Vendas",
      content: `
        <p>Uma reclamação muito comum entre empresários que contratam consultoria é: <em>"Eu invisto muito em marketing digital, minhas redes sociais estão bonitas, mas o faturamento não aumenta."</em></p>
        <p>O erro clássico está em tentar resolver um problema sem antes diagnosticar a causa raiz. Se você tem um vazamento no cano de água, trocar a torneira não vai resolver. Em vendas e marketing, o processo é o mesmo.</p>
        
        <h4>Identificando as Fases do Gargalo</h4>
        <p>Geralmente, o gargalo da performance comercial está em um de três pontos críticos:</p>
        <ul>
          <li><strong>Atração (Volume):</strong> Sua empresa simplesmente não tem pessoas interessadas suficientes (leads). O topo do funil está seco.</li>
          <li><strong>Conversão (Processo e Habilidade):</strong> Você tem leads chegando, mas o time comercial não consegue fechar as vendas, não faz follow-up estruturado ou não sabe contornar as objeções básicas de valor.</li>
          <li><strong>Retenção (Fidelização):</strong> Você conquista muitos clientes, mas eles compram uma vez e nunca mais voltam. Sua taxa de cancelamento (churn) destrói a margem de lucro.</li>
        </ul>
        
        <h4>Como Hugo Hoch realiza esse diagnóstico?</h4>
        <p>Através da análise fria de indicadores (KPIs). Nós destrinchamos a jornada do cliente desde o primeiro clique até o fechamento. Em mais de 3,6 mil consultorias, descobrimos que 70% das empresas sofrem mais com a falta de processos de conversão e treinamento comercial do que com a falta de anúncios na internet.</p>
        <p>Ajustar a interface comercial, criar roteiros de abordagem eficientes e qualificar o time de vendas gera resultados imediatos sem a necessidade de aumentar o orçamento de mídia.</p>
      `
    },
    "3": {
      category: "Negociação",
      date: "05 Ago, 2026 • 5 min de leitura",
      title: "Negociação e Persuasão baseadas em Métodos Globais",
      content: `
        <p>Vender não é tentar convencer alguém a comprar algo que não precisa através de lábia. Vender é solucionar problemas e, acima de tudo, negociar acordos de alto valor mútuo.</p>
        <p>Para profissionalizar o time de vendas, Hugo Hoch baseia seus treinamentos exclusivos nos melhores métodos de negociação do mundo, incluindo as diretrizes do renomado Projeto de Negociação de Harvard.</p>
        
        <h4>Os 3 Pilares da Negociação Moderna</h4>
        <ol>
          <li><strong>Separe as pessoas dos problemas:</strong> Negociar não é um combate contra a outra parte. O cliente não é seu oponente. O problema a ser resolvido (seja o preço, o prazo ou a entrega) é o inimigo que vocês devem combater juntos.</li>
          <li><strong>Foque em interesses, não em posições:</strong> A posição do cliente pode ser: <em>"Quero um desconto de 20%"</em>. O interesse real dele por trás disso pode ser a necessidade de se enquadrar em um orçamento trimestral apertado. Quando você descobre o interesse, pode oferecer outras saídas além do simples desconto (como parcelamento, prazos ou retirada de escopo).</li>
          <li><strong>Construa opções de ganho mútuo:</strong> Crie alternativas onde ambos ganham. Prepare-se antes da reunião com o seu MAANA (Melhor Alternativa em Caso de Não Acordo) para manter o controle emocional e fechar contratos lucrativos.</li>
        </ol>
        <p>Ao implementar esses pilares, sua negociação deixa de ser um leilão de preço e se torna uma consultoria de valor inestimável para o cliente.</p>
      `
    }
  };

  const blogCards = document.querySelectorAll('.blog-card');
  const blogModal = document.getElementById('blogModal');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const modalBackdrop = document.querySelector('.modal-backdrop');

  const modalCategory = document.getElementById('modalCategory');
  const modalDate = document.getElementById('modalDate');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');

  const openModal = (postId) => {
    const post = blogPosts[postId];
    if (!post) return;

    // Populate modal contents
    modalCategory.textContent = post.category;
    modalDate.textContent = post.date;
    modalTitle.textContent = post.title;
    modalText.innerHTML = post.content;

    // Show modal
    blogModal.classList.add('open');
    blogModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeModal = () => {
    blogModal.classList.remove('open');
    blogModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock background scroll
  };

  // Click on blog card
  blogCards.forEach(card => {
    card.addEventListener('click', () => {
      const postId = card.getAttribute('data-post-id');
      openModal(postId);
    });
  });

  // Close triggers
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeModal);
  }

  // Escape key close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && blogModal.classList.contains('open')) {
      closeModal();
    }
  });

});
