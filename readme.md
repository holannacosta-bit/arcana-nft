# Arcana NFT — Landing Page

> Uma landing page moderna e responsiva para um marketplace de NFTs, com foco em performance, clareza de código e design de alto impacto.

![Arcana NFT](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 📖 Sobre o Projeto

**Arcana NFT** é uma landing page profissional voltada para um marketplace de colecionáveis digitais (NFTs). O projeto foi desenvolvido com HTML5 semântico, CSS3 moderno e JavaScript puro (Vanilla JS), sem dependências externas de framework.

A página apresenta:

- **Hero Section** com card animado em 3D e badges flutuantes
- **Stats Section** com contadores animados ao entrar no viewport
- **Collections Section** com cards de NFT com efeito de tilt 3D e hover interativo
- **Features Section** com cards de recursos da plataforma
- **How It Works Section** com passo a passo visual
- **CTA Section** com call-to-action de alto impacto
- **Footer** completo com links e redes sociais
- **Partículas animadas** em canvas como background
- **Navegação responsiva** com menu hamburger para mobile

---

## 🗂️ Estrutura de Pastas

```
nft-landing/
├── index.html                  # Ponto de entrada da aplicação
├── README.md                   # Documentação do projeto
└── assets/
    ├── css/
    │   ├── variables.css       # Design tokens e variáveis CSS
    │   ├── reset.css           # Reset global e utilitários base
    │   ├── components.css      # Componentes reutilizáveis (nav, botões, cards)
    │   └── sections.css        # Estilos específicos de cada seção
    ├── js/
    │   └── main.js             # Módulos JavaScript da aplicação
    └── images/                 # Diretório reservado para assets de imagem
```

### Por que essa estrutura?

A separação de CSS em quatro arquivos segue o padrão **ITCSS** (Inverted Triangle CSS):

| Arquivo | Responsabilidade |
|---|---|
| `variables.css` | Tokens de design — cores, tipografia, espaçamentos |
| `reset.css` | Normalização e estilos base globais |
| `components.css` | Componentes atômicos e reutilizáveis |
| `sections.css` | Composição de seções completas da página |

---

## 🏗️ Arquitetura JavaScript

O arquivo `main.js` segue o **Module Pattern** com objetos literais que encapsulam estado e comportamento. Cada funcionalidade é isolada em seu próprio módulo com um método `init()` como ponto de entrada.

### Módulos

```
main.js
├── SELECTORS        (constantes — seletores DOM centralizados)
├── BREAKPOINTS      (constantes — pontos de quebra responsivos)
├── ParticlesModule  (canvas com partículas flutuantes animadas)
├── NavigationModule (nav com scroll e menu mobile)
├── ScrollRevealModule (IntersectionObserver para animações de entrada)
├── CounterModule    (contadores animados com easing)
├── NFTCardModule    (efeito de tilt 3D em cards)
└── DOMContentLoaded → init() de todos os módulos
```

### Exemplo de estrutura de módulo

```javascript
const ExampleModule = {
  // Estado interno
  someState: null,

  // Métodos privados (por convenção)
  handleSomething(event) {
    // lógica encapsulada
  },

  // Ponto de entrada público
  init() {
    this.someState = document.querySelector('.element');
    this.someState.addEventListener('click', (e) => this.handleSomething(e));
  },
};
```

> **Nota Java:** O Module Pattern em JavaScript é análogo a uma classe Java com campos privados e um método de inicialização estático — sem necessidade de `new`, pois o objeto é um singleton por natureza.

---

## 🎨 Design System

### Tipografia

| Variável | Fonte | Uso |
|---|---|---|
| `--font-display` | Orbitron | Logos, valores de destaque |
| `--font-heading` | Exo 2 | Títulos e headings |
| `--font-body` | DM Sans | Parágrafos e texto corrido |

### Paleta de Cores

| Token | Valor | Uso |
|---|---|---|
| `--color-bg-primary` | `#0a0a12` | Fundo principal |
| `--color-accent-magenta` | `#e040fb` | Cor de destaque primária |
| `--color-accent-cyan` | `#00e5ff` | Cor de destaque secundária |
| `--color-accent-gold` | `#f7b731` | Badges e preços |
| `--color-text-primary` | `#f0f0ff` | Texto principal |
| `--color-text-secondary` | `#a0a0c8` | Texto de suporte |

### Escala de Espaçamento

Baseada em múltiplos de `0.25rem` (4px), exportada como `--space-1` até `--space-32`.

---

## ♿ Acessibilidade

O projeto segue as diretrizes **WCAG 2.1** com:

- HTML semântico (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- Atributos `aria-label`, `aria-expanded`, `aria-controls`, `aria-hidden` e `aria-labelledby`
- Classe `.sr-only` para conteúdo acessível apenas a leitores de tela
- Hierarquia correta de headings (`h1` → `h2` → `h3`)
- Foco visível em todos os elementos interativos
- Textos com contraste adequado

---

## ⚡ Performance

- **Zero dependências** — sem jQuery, sem frameworks, sem bundler
- **CSS Variables** — sem pré-processadores necessários
- **Lazy loading visual** via `IntersectionObserver` (sem scroll events pesados)
- **`requestAnimationFrame`** para todas as animações de canvas e contadores
- Script carregado com `defer` para não bloquear o parsing do HTML
- Fontes com `display=swap` para evitar FOIT (Flash of Invisible Text)

---

## 📱 Responsividade

A página é responsiva com três breakpoints principais:

| Breakpoint | Largura | Ajustes |
|---|---|---|
| Desktop | > 1024px | Layout completo de duas colunas |
| Tablet | 768px–1024px | Grid adaptado, hero sem visual |
| Mobile | < 768px | Menu hamburger, grids de 1 coluna |

---

## 🚀 Como Executar

**Sem build step necessário.** Basta abrir o arquivo no navegador:

```bash
# Opção 1: abrir direto
open index.html

# Opção 2: servir localmente (recomendado para evitar CORS)
npx serve .

# Opção 3: com Python
python3 -m http.server 3000
```

Depois acesse `http://localhost:3000` no navegador.

---

## 🛠️ Extensão e Manutenção

Para adicionar uma nova seção:

1. Crie o HTML em `index.html` com classe `.section` e `aria-labelledby`
2. Adicione os estilos em `sections.css`
3. Se tiver comportamento JS, crie um novo módulo em `main.js` e chame `NovoModulo.init()` no `DOMContentLoaded`

Para alterar cores ou fontes globalmente, edite apenas `variables.css`.

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License** — veja o arquivo [LICENSE](LICENSE) para detalhes.

---

> Desenvolvido com foco em **qualidade de código**, **design moderno** e **acessibilidade web**.