# 🔍 DevSearch - Organizador de Membros A8

O **Integrantes A*8** é uma aplicação interativa desenvolvida para facilitar a identificação e consulta de membros da organização **A8**. O projeto simula uma plataforma de busca de desenvolvedores, focando em uma experiência de usuário (UX) fluida e em uma arquitetura de dados resiliente.

---

Funcionalidades Principal

* **Busca por Membros:** Localiza rapidamente informações de integrantes da A8 através de um banco de dados interno.
* **Banco de Dados Mockado (`Banco.js`):** Arquitetura que separa os dados da lógica de busca, permitindo o funcionamento "Offline-first" e contornando restrições de APIs externas em redes corporativas.
* **Theming Dinâmico (Dark/Light Mode):** Alternância entre temas claro e escuro utilizando Variáveis CSS (`:root`) e manipulação de classes no DOM.
* **Interface Glassmorphism:** Design moderno com efeitos de transparência, desfoque de fundo e animações suaves de entrada (*Fade-in*).
* **Validação de Erros:** Sistema de feedback visual que orienta o usuário caso o membro não seja encontrado ou a entrada seja inválida.

---

Tecnologias Utilizadas

* **HTML5:** Estrutura semântica e acessível.
* **CSS3:** Estilização avançada com Variáveis CSS, Flexbox e Animações.
* **JavaScript (Vanilla):** Lógica de consulta, manipulação dinâmica do HTML e gerenciamento de estado do tema.
* **UI Avatars API:** Integração para geração dinâmica de avatares baseados nos nomes dos membros.

---

Estrutura do Projeto

* `Tela.html`: Estrutura principal da interface.
* `tela.css`: Estilização e gerenciamento de temas (Variáveis CSS).
* `Banco.js`: Nossa "Base de Dados" contendo os registros dos membros da A8.
* `Buscar.js`: A inteligência da aplicação (Lógica de busca e alternância de tema).

---

Como testar localmente

1.  Clone o repositório ou baixe os arquivos.
2.  Abra o arquivo `Tela.html` em qualquer navegador.
3.  No campo de busca, tente nomes como: `victor`, `pedro`, `izabela` ou `jose`.
4.  Clique no botão **"Alterar Tema"** no topo para testar o modo claro/escuro.

---

O que este projeto demonstra?

Este projeto foi construído para demonstrar habilidades em:
1.  **Manipulação do DOM:** Atualização dinâmica de conteúdo sem recarregar a página.
2.  **Arquitetura de Software:** Separação de responsabilidades (Data vs Logic).
3.  **Resolução de Problemas:** Criação de soluções alternativas para limitações de ambiente (uso de banco local vs API externa).

---

Em desenvolvimento por Gronchi
