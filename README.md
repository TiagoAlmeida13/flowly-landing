<div align="center">

# Flowly

### Landing page de SaaS fictício, construída com Next.js, TypeScript e Tailwind CSS.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com)

[**🔗 Ver deploy ao vivo**](https://flowly-landing-ashen.vercel.app) · [Reportar bug](https://github.com/TiagoAlmeida13/flowly-landing/issues)

</div>

---

## Sobre o projeto

**Flowly** é a landing page de um SaaS fictício de produtividade para times remotos — um projeto de portfólio criado para demonstrar boas práticas de front-end moderno: componentização em React, tipagem com TypeScript, estilização utilitária com Tailwind e um formulário de contato totalmente funcional, com validação e gerenciamento de estado.

O objetivo não foi só "fazer uma página bonita", mas construir algo com a mesma estrutura que se usaria em um produto real: seções reutilizáveis, responsividade completa e um design system consistente de cores e tipografia.

## Preview

![Preview da landing page Flowly](https://api.microlink.io/?url=https://flowly-landing-ashen.vercel.app&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800)

## Funcionalidades

- **Hero animado** com elemento gráfico de assinatura (linha de fluxo em SVG com gradiente)
- **Seção de features** destacando os diferenciais do produto
- **Depoimentos** de clientes fictícios
- **Planos e preços** com destaque visual no plano recomendado
- **Formulário de contato funcional**, com:
  - Validação de campos em tempo real
  - Feedback visual de erro por campo
  - Estado de carregamento (`submitting`) durante o envio
  - Tela de confirmação após o envio
- **Totalmente responsivo**, do mobile ao desktop
- Navegação por âncoras (scroll suave até seções específicas)

## Tecnologias

| Tecnologia | Uso |
|---|---|
| [Next.js](https://nextjs.org) | Framework React, App Router |
| [TypeScript](https://www.typescriptlang.org) | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com) | Estilização utilitária |
| [React Hooks](https://react.dev) | Gerenciamento de estado (`useState`) do formulário |
| [Vercel](https://vercel.com) | Deploy e hospedagem |

## Rodando localmente

```bash
# Clone o repositório
git clone https://github.com/TiagoAlmeida13/flowly-landing.git

# Entre na pasta do projeto
cd flowly-landing

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

## Estrutura do projeto

```
flowly-landing/
├── app/
│   ├── components/
│   │   └── ContactForm.tsx    # Formulário com validação e estado
│   ├── layout.tsx             # Fontes e metadata globais
│   ├── page.tsx                # Composição das seções da landing page
│   └── globals.css
├── public/
└── package.json
```

## Autor

**Tiago Machado**
Desenvolvedor Front-end

[Portfólio](https://whoami-tiago.vercel.app) · [GitHub](https://github.com/TiagoAlmeida13) · [tyygo@live.com](mailto:tyygo@live.com)

---

<div align="center">
<sub>Projeto desenvolvido para fins de portfólio.</sub>
</div>
