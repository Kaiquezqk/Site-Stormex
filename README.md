# STORMEX — Site demonstrativo

## Como usar no Replit
1. Crie um projeto HTML/CSS/JS (ou Static Site).
2. Envie os arquivos desta pasta para a raiz do projeto.
3. Envie as imagens originais para a pasta `images/` usando os nomes abaixo.
4. Abra `index.html` no Preview ou inicie um servidor estático (`python3 -m http.server 3000`).

## Páginas
- `index.html`: principal (Frame 10), animações de entrada e ao rolar.
- `colaborador.html`: login colaborador (Frame 24), botão Acessar portal → `portal.html`.
- `portal.html`: portal colaborador (Frame 18).
- `cliente.html`: login cliente (Frame 23), botão Entrar → `avaliacao.html`.
- `avaliacao.html`: pesquisa/avaliação (Frame 6).

## Imagens esperadas em `images/`
- `Ativo 8.png`
- `Component 18.png`
- `corredor.jpeg`
- `cyber.jpeg`
- `DataCenter_SF 1.png`
- `Equipa a cola_moderno 1.png`
- `image 2.png`
- `imagem_invertida 1.png`
- `logo.png`
- `mundo.png`

**Importante:** a captura enviada mostra os nomes das imagens, mas não inclui os arquivos originais. Inclua os arquivos nessa pasta para substituir os fundos de reserva. Os nomes são sensíveis a espaços, maiúsculas e acentos. O nome `Equipa a cola_moderno 1.png` é uma aproximação do nome truncado na captura; renomeie o arquivo original para este nome ou ajuste os caminhos no HTML.

## Sobre a funcionalidade
A navegação entre páginas funciona. Login/SSO/Google, envio de formulários, conquistas e chamados são interfaces demonstrativas; **não** autenticam pessoas nem armazenam dados. Para produção, é necessário integrar backend, autenticação segura e banco de dados. Não use senhas reais nesta demonstração.
