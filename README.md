# Vozes na Tech — Landing Page

One-page estática do projeto **Vozes na Tech** (tecnologia com propósito): educação,
mentoria e oportunidades para ampliar a presença feminina na tecnologia.

## Rodar localmente
Abra o `index.html` no navegador — é 100% estático, sem build.

## Deploy (Vercel)
Projeto estático, sem configuração. Basta importar o repositório na Vercel;
ela serve o `index.html` da raiz automaticamente.

## Teste vocacional e a plataforma Vozes Talent
O teste ("Diagnóstico Vozes do Futuro") fica na própria página inicial, na seção `#teste`
(`js/teste-vocacional.js`). No resultado, o botão "Criar minha conta" leva para a plataforma
com as duas áreas no endereço:

```
https://vozestalent.visionnaire.io/resultado-do-teste?area=dados&area2=backend
```

A plataforma confere as áreas, guarda o resultado e grava na conta da aluna depois do cadastro
ou do login. Os códigos das áreas (`frontend`, `backend`, `dados`, `ciberseguranca`, `produto`)
são os mesmos da tabela de áreas da plataforma. O endereço da plataforma fica em `APP_URL`, no
começo do script. O antigo `diagnostico.html` redireciona para `index.html#teste`.

## Pontos a conectar
- **Depoimentos:** a seção "Quem já está na Vozes" tem dois depoimentos de exemplo, entre
  colchetes. Troque pelos textos reais, com autorização.

## Identidade
Cores e fonte (Plus Jakarta Sans) do Figma da plataforma Vozes Talent, em `css/landing.css`,
com a logo da Vozes (coração em ondas sonoras). As outras páginas (`login.html`,
`dashboard.html`, `comunidade.html`, `encontro.html`) continuam com o `css/style.css`.
