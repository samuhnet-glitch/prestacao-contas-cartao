# Prestação de Contas — Cartão Corporativo

Protótipo responsivo para registrar despesas e comprovantes. Ainda não é a versão final com OneDrive compartilhado.

## Como abrir o protótipo no computador

Abra `index.html` no Edge ou Chrome. Não precisa instalar nada nem entrar em uma conta.

## O que o protótipo está planejado para fazer

1. Capturar/selecionar a imagem do recibo.
2. Tentar ler data, valor, NF, tipo e cidade no aparelho com OCR; os campos devem ser conferidos antes de salvar.
3. Atribuir ID automático e sugerir o nome `ID_TIPO.extensão`.
4. Gerar CSV compatível com Excel e ZIP mensal com CSV e comprovantes.

## Ainda pendente

- O protótipo não está conectado ao OneDrive.
- A base ainda é local ao navegador; não sincroniza o computador e o celular.
- O OCR precisa ser validado em recibos reais de exemplo, de preferência com dados pessoais ocultos.
- Para instalar no celular é necessário publicar em uma origem HTTPS autorizada; o OneDrive é destino de arquivos, não hospedagem do app.
- A autorização do OneDrive pessoal precisa ser configurada no Microsoft identity platform (OAuth); não se deve colocar senha ou token no código/chat.
- Não use este protótipo para guardar comprovantes reais até a conexão, persistência e exportação serem testadas fora do preview isolado.
