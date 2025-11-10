# Consulta Premium — Dra. Laryssa Schoder

Este é o código-fonte do website *landing page* para a "Consulta Premium" da Dra. Laryssa Schoder, uma especialista em harmonização facial e estética avançada. O site foca em apresentar a proposta de valor da consulta, a credibilidade da profissional e resultados sutis e naturais, utilizando um design elegante e responsivo.

## ✨ Destaques do Projeto

* **Design Sofisticado:** Estética minimalista com foco em tons neutros, bege e dourado (variável `--gold`), utilizando as fontes Playfair Display e Poppins para transmitir luxo e confiança.
* **Responsividade:** O layout é totalmente adaptável a diferentes tamanhos de tela, desde desktops até celulares, garantindo uma experiência de usuário consistente.
* **Performance:** Implementação de animações leves em JavaScript, como *scroll* suave e efeito de *fade-in* ao rolar (*scroll reveal*), para uma navegação fluida.
* **Marca D'água Premium:** Utilização de um truque de CSS (`::before` com `filter`) para criar uma marca d'água dourada e translúcida no fundo da página, elevando o senso de exclusividade.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica da página.
* **CSS3:** Estilização com uso de variáveis CSS (`:root`) para padronização de cores e *media queries* para responsividade.
* **JavaScript (Vainilla):**
    * **Carrossel de Imagens:** Implementação de um carrossel automático que permite navegação manual (botões e *swipe* em dispositivos móveis).
    * **Scroll Suave:** Ancoragem suave para a seção de consulta.
    * **Animação ao Rolar (*Scroll Reveal*):** Uso da `IntersectionObserver` API para aplicar o efeito `fade-in` quando os elementos entram na viewport.

## 🚀 Como Visualizar o Projeto

Este é um projeto **frontend estático** e pode ser executado diretamente no seu navegador.

1.  **Clone o repositório:**
    ```bash
    git clone [https://www.youtube.com/shorts/3mMG25WHLkU](https://www.youtube.com/shorts/3mMG25WHLkU)
    ```
2.  **Navegue até o diretório:**
    ```bash
    cd [nome-do-diretorio]
    ```
3.  **Abra o arquivo `index.html`** no seu navegador (clique duas vezes no arquivo ou use um servidor local simples, como o Live Server do VS Code).

## 💡 Principais Funcionalidades

### 1. Carrossel Automático e Manual (`script.js`)

A seção "Antes e Depois" (`#resultados`) apresenta um carrossel de imagens.

* **Automático:** As imagens mudam automaticamente a cada 3 segundos.
* **Manual:** O usuário pode navegar usando os botões **Anterior (`‹`)** e **Próximo (`›`)**.
* **Suporte a Swipe:** Em dispositivos móveis, o carrossel pode ser deslizado horizontalmente. A interação manual (botões ou *swipe*) interrompe o timer e o reinicia após o movimento.

### 2. Scroll Suave (`script.js`)

Os botões de *Call-to-Action* (CTAs) principais, como "**Quero saber mais**" (Hero) e "**Quero saber mais**" (Identify), rolam suavemente a tela até a seção **Consulta Premium (`#consulta`)**.

### 3. Animação Fade-in ao Rolar (`script.js` e `style.css`)

Quase todas as seções do site possuem a classe `.fade-in`.

* O JavaScript usa a **`IntersectionObserver` API** para monitorar quando um elemento com a classe `.fade-in` entra em 15% da área visível (*viewport*).
* Ao entrar, a classe `.visible` é adicionada ao elemento, aplicando uma transição de opacidade e movimento para cima (`transform: translateY(20px)`), criando o elegante efeito de *scroll reveal*.

### 4. Links para WhatsApp e Redes Sociais

Todos os CTAs de agendamento e o botão "**Ver mais resultados**" direcionam o usuário diretamente para o WhatsApp da Dra. Laryssa, com mensagens pré-preenchidas para facilitar o contato.
