# FocoTech

Projeto inicial do site institucional da FocoTech. A landing page apresenta a equipe, o processo de trabalho e os produtos. O formulário recebe pedidos de contato para acompanhamento manual.

## Rodar localmente

Use Node.js 20.9 ou superior, com npm. Se o PowerShell bloquear `npm`, use `npm.cmd` nos comandos abaixo.

```bash
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para conferir a compilação de produção, execute `npm run build`. Para verificar só o TypeScript, use `npm run typecheck`.

Os comandos de desenvolvimento e compilação usam Webpack, uma opção integrada ao Next.js.

## Onde editar

| Caminho | O que fica nele |
| --- | --- |
| `src/app/page.tsx` | Estrutura da landing page, navegação, apresentação e seção de produtos |
| `src/app/layout.tsx` | Idioma da página, título, descrição e estilos globais |
| `src/app/globals.css` | Tailwind e estilos comuns |
| `src/components/team-gallery.tsx` | Galeria que usa as fotos cadastradas |
| `src/components/interest-form.tsx` | Campos, estado de envio e mensagens do formulário |
| `src/content/site.ts` | Dados da marca, etapas do processo e lista das fotos |
| `src/app/api/interesse/route.ts` | Validação no servidor e encaminhamento ao Formspree |
| `public/images/` | Fotos reais da equipe e imagens do produto |
| `package.json` e `package-lock.json` | Comandos, dependências e versões resolvidas pelo npm |

## Adicionar as fotos

Salve, por exemplo, `public/images/equipe.webp`. Em `src/content/site.ts`, adicione um item à lista `teamPhotos` com `src` igual a `/images/equipe.webp`, uma descrição em `alt` e a legenda em `caption`. A galeria exibe automaticamente as imagens da lista.

## Receber os cadastros

1. Crie um formulário no [Formspree](https://formspree.io/) e configure o e-mail da equipe como destinatário das notificações.
2. Copie `.env.example` para `.env.local`. Preencha `FORMSPREE_FORM_ID` com o identificador que vem depois de `/f/` no endereço do formulário.
3. Reinicie o servidor e faça um envio com um e-mail de teste. Confira se o contato aparece no painel do Formspree e se a notificação chega ao destinatário.

Sem o identificador, a página abre normalmente e o formulário informa que o envio está indisponível. Na hospedagem, configure a mesma variável de ambiente e use uma opção que execute as rotas do Next.js no servidor.

O formulário envia nome, e-mail, empresa opcional e a origem do contato. Os envios ficam no Formspree, onde a equipe pode consultar os contatos e responder manualmente. Revise o texto de uso dos dados antes de publicar e mantenha o acesso ao painel restrito à equipe responsável pelos retornos.
