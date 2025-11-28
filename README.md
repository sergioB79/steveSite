# Portfólio Estático para Artista Digital

Website single-page moderno, 100% HTML/CSS/JS vanilla, pronto para GitHub Pages. Inclui secções de hero, sobre, portfólio dinâmico, redes sociais e contacto com formulário compatível com serviços externos.

## Estrutura
- `index.html` — página única com todas as secções.
- `assets/css/styles.css` — tema, layout responsivo, micro animações.
- `assets/js/main.js` — dados e renderização dinâmica do portfólio, navegação suave, modal, copy-email.
- `assets/img/` — coloque favicon, og-image e imagens locais se preferir (placeholders atuais usam Unsplash).
- `project.txt` — briefing original (referência).

## Como editar conteúdos
1. **Textos principais**: altere títulos, parágrafos e botões direto no `index.html` (hero, sobre, contacto). A bio está na secção `#about`.
2. **Cores e tipografia**: ajuste variáveis CSS no topo de `assets/css/styles.css` (`--accent`, `--bg`, fontes).
3. **Redes sociais**: substitua URLs dos `<a>` na zona `.socials` dentro de `index.html`.
4. **Email**: troque o texto em `#emailValue` no `index.html`; o botão copiar usa esse mesmo valor.

## Portfólio dinâmico
- Os projetos vivem no array `projects` em `assets/js/main.js`.
- Campos suportados:  
  ```js
  {
    title: "Nome do projeto",
    type: "Ilustração" | "3D" | "Motion" | "Concept" | ...,
    description: "Pequena descrição (1-2 linhas).",
    cover: "URL da imagem (ou caminho local em assets/img/...)",
    links: [{ label: "Ver mais", url: "https://..." }]
  }
  ```
- Pode adicionar novos tipos; os filtros usam `type`. Se criar um novo tipo, adicione um botão em `.filters` (index.html) ou use o filtro "Tudo".

## Modal de projeto
- Ao clicar num cartão abre modal com imagem, título, tipo, descrição e links adicionais.  
- Para usar imagens locais, coloque em `assets/img/` e troque o caminho em `cover`.

## Formulário (sem backend próprio)
- O `<form>` já aponta para um endpoint fictício do Formspree. Para ativar:
  1. Crie um formulário no Formspree/Getform e copie o endpoint.
  2. Substitua o valor de `action` no `<form>`.
  3. Opcional: adicione `<input type="hidden" name="_subject" value="Novo pedido de contacto">`.
- Alternativa `mailto:`:  
  ```html
  <form action="mailto:seuemail@exemplo.com" method="POST" enctype="text/plain">
  ```
  Note que abre o cliente de email do visitante.

## Deploy no GitHub Pages
1. Crie um repositório e suba estes ficheiros.
2. Em **Settings > Pages**, escolha branch `main` e pasta `/root`.
3. Aguarde a publicação e use a URL gerada (`https://seu-usuario.github.io/seu-repo`).
4. Atualize as metatags (`og:url`, `og:image`, `<title>`) no `index.html`.

## Acessibilidade e boas práticas
- HTML semântico (`header`, `nav`, `main`, `section`, `footer`).
- Imagens com `alt`; contraste em modo escuro; navegação por teclado no modal e cards.
- Scroll suave, menu hambúrguer acessível (aria-expanded), e foco consistente.

## Customizações rápidas
- **Paleta**: mude `--accent` e `--accent-2` para outra dupla de cores.
- **Background**: troque gradientes em `body` para plano claro se preferir.
- **Hero**: substitua imagens Unsplash por trabalhos reais em `assets/img/`.

## Como correr localmente
Abra `index.html` no navegador. Não requer build ou servidor. Para testar modais e copiar email, basta interagir nos cartões e no botão "Copiar email".
