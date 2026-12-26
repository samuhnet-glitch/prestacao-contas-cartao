# Configuração do OneDrive pessoal

O aplicativo é uma SPA estática. A autorização usa MSAL e o fluxo OAuth de código com PKCE; não existe senha nem segredo no código.

## Pré-requisitos

1. Publique primeiro o app em um endereço HTTPS (GitHub Pages).
2. Registre um aplicativo no Microsoft Entra/Azure com suporte a contas Microsoft pessoais.
3. Cadastre o endereço GitHub Pages exato como plataforma **Single-page application (SPA)** / Redirect URI.
4. Habilite a permissão delegada `Files.ReadWrite.AppFolder` (acesso apenas à pasta de dados do app no OneDrive) e o login de usuário.
5. Copie o **Application (client) ID** para `config.js`, campo `microsoftClientId`.

O usuário faz login e consentimento numa janela Microsoft. Não se usa client secret em uma SPA pública.

## Escopo e dados

- O app grava em `OneDrive/Apps/Prestação de Contas/` usando o espaço de aplicativo do OneDrive.
- A imagem é reconhecida localmente no navegador. O arquivo original é enviado ao OneDrive somente para armazenamento/sincronização depois da autorização do usuário.
- O identificador do aplicativo não é segredo; tokens ficam no cache local do MSAL. Nunca publique senhas, chaves ou tokens.
- A exportação mensal deve gerar um ZIP com o CSV e imagens `ID_TIPO.extensão`.

## Status

A configuração OAuth/OneDrive ainda precisa ser concluída e testada após existir o endereço Pages e o Client ID. Não use a versão de desenvolvimento com dados reais até validar login, sincronização entre celular e computador, OCR, exportação e restauração.
