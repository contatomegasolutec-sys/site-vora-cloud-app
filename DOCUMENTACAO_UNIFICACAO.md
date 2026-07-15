# 📄 Documentação de Atualização & Unificação do Ecossistema VORA CLOUD

Este documento registra as recentes alterações realizadas na Landing Page e serve como guia técnico para a unificação dos projetos no futuro.

---

## 🛠️ 1. Detalhes da Atualização Recente (Layout do Cabeçalho)

Para melhorar a estabilidade visual e a usabilidade em diferentes resoluções, o cabeçalho (`header`) da landing page foi reestruturado de uma linha única flexível para **duas linhas distintas**:

*   **Linha Superior (`.header-top-row`):**
    *   **Logotipo (VORA CLOUD)** alinhado à esquerda.
    *   **Botões de Ação Principal (CTA)** alinhados à direita na seguinte ordem:
        1.  *Acessar App* (botão verde)
        2.  *Acessar Shopping* (botão preto)
        3.  *Demonstração* (botão azul)
        4.  *Compartilhar* (botão cinza com modal)
        5.  *Solicitar Orçamento* (botão verde do WhatsApp)
*   **Linha Inferior (`.header-bottom-row`):**
    *   **Links de Navegação Interna** (*Início*, *Recursos*, *Mais Ferramentas*) centralizados abaixo da linha principal.
*   **Responsividade:**
    *   Em telas menores que `1024px`, o layout colapsa automaticamente para o centro em formato de coluna, garantindo que nenhum botão quebre ou sobreponha elementos.

---

## 🚀 2. Guia de Unificação do Ecossistema no Futuro

Para simplificar a manutenção do sistema, ter apenas **1 repositório Git** e **1 fluxo de deploy** na VPS Hostinger, recomendamos integrar a Landing Page (`SITE VORA CLOUD APP`) e o simulador (`SITE VORA DEMONSTRAÇÃO`) diretamente no app principal (`VORA CLOUD APP`).

Abaixo está o roteiro de como realizar essa integração no projeto Next.js principal:

### Passo A: Integrar a Landing Page (Static ➔ Next.js Route)
1.  **Criar a rota no Next.js:** Mova a lógica visual do `index.html` para a página inicial do App Router em `src/app/page.tsx`.
2.  **Organizar os Estilos:** Cole as regras do `style.css` da Landing Page em um módulo CSS dedicado (ex: `src/app/home.module.css`) ou porte-as para TailwindCSS para manter o padrão moderno de estilização.
3.  **Mover Arquivos Estáticos:** Transfira todas as imagens e ativos locais da pasta `SITE VORA CLOUD APP` para a pasta `public/` do projeto principal.
4.  **Ajustar os Caminhos:** No código react/html, garanta que os caminhos de imagens apontem para `/imagem.png` (pasta public do Next.js).

### Passo B: Integrar o Site de Demonstração (Next.js ➔ Next.js Sub-Route)
Como o simulador de demonstração já é desenvolvido em Next.js, a unificação é direta:
1.  **Copiar Componentes:** Mova as pastas de componentes e hooks do projeto de demonstração para a pasta correspondente no projeto principal.
2.  **Criar Sub-Rota:** Crie a pasta `src/app/demonstracao/page.tsx` no projeto principal e insira o código da página inicial do simulador.
3.  **Configurar Variáveis de Ambiente:** Una os arquivos `.env` garantindo que as APIs utilizadas pelo simulador estejam declaradas no `.env` do projeto principal.

### Passo C: Atualização do Roteamento da VPS Hostinger
Com tudo unificado no Next.js, as configurações de domínio e subdomínio na VPS ficam extremamente simples:
*   O servidor web (Nginx) na Hostinger precisará apenas apontar o tráfego do domínio principal (`voracloud.com`) para a porta em que o container Docker do `VORA CLOUD APP` está rodando (normalmente porta 3000 ou 9000).
*   O Next.js tratará as rotas automaticamente:
    *   `https://voracloud.com/` ➔ Serve a Landing Page.
    *   `https://voracloud.com/demonstracao` ➔ Serve o Simulador de Demonstração.
    *   `https://voracloud.com/app` ➔ Serve o painel SaaS principal.
