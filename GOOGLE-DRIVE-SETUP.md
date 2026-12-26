# Configuração do Google Drive pessoal

O app é uma página estática hospedada no GitHub Pages. O login usa Google Identity Services e token OAuth para o Google Drive; não há senha ou client secret no código.

## Uma vez só: criar o Client ID

1. No Google Cloud Console, crie um projeto para o app e habilite **Google Drive API**.
2. Configure a tela de consentimento OAuth para uso pessoal/em teste e adicione seu próprio e-mail como usuário de teste, se solicitado.
3. Crie uma credencial **OAuth client ID** do tipo **Web application**.
4. Em **Authorized JavaScript origins**, adicione `https://samuhnet-glitch.github.io` (sem o caminho do repositório).
5. Copie o **Client ID** para o campo `googleClientId` em `config.js`.
6. Não crie nem publique um client secret para o app web.

## Permissão e pasta

- O escopo é `https://www.googleapis.com/auth/drive.file`, limitado aos arquivos criados pelo próprio app ou escolhidos pelo usuário.
- O app cria `Meu Drive/Prestação de Contas/` e uma subpasta `Comprovantes/`.
- O reconhecimento OCR é executado no navegador. A imagem original só é enviada ao Google Drive quando você autorizar a conexão para armazená-la/sincronizá-la.
- A autorização é feita no popup oficial do Google. Não compartilhe senha nem token.

## Ainda pendente de validação

Testar login, sincronização em dois aparelhos, OCR com comprovantes de exemplo, ZIP mensal e recuperação dos dados. O app não deve receber despesas reais até esses testes passarem.
