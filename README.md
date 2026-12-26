# Prestação de Contas — Cartão Corporativo

Protótipo responsivo para despesas, comprovantes, OCR local e exportação mensal. O repositório público contém apenas o código; não coloque recibos, dados pessoais, senhas ou tokens aqui.

## Recursos

1. Tirar uma foto, escolher uma imagem da galeria ou anexar um PDF (inclusive recebido pelo menu Compartilhar do WhatsApp em dispositivos compatíveis).
2. O app inicia a leitura local automaticamente. Em PDF, tenta extrair o texto e aplica OCR nas páginas escaneadas. A leitura sugere estabelecimento, data, valor, número da nota (ou “RECIBO”), cidade e tipo pelos itens/descrição da compra, não pelo cabeçalho. Tipos disponíveis: almoço, jantar, café, água, locação, abastecimento, brindes, outros, Uber, estacionamento e eventos. Confira os dados antes de salvar, pois a qualidade da imagem pode limitar o reconhecimento. Os comprovantes são nomeados com ID primeiro e tipo de gasto em seguida.
3. Registrar data de lançamento e data de consumo (a segunda define o mês da prestação).
3. Atribuir IDs `01`, `02`... por mês, em ordem de data, e nomear comprovantes `ID_TIPO.extensão`.
4. Conectar o Google Drive e sincronizar os registros/imagens entre dispositivos.
5. Gerar ZIP mensal com CSV e comprovantes.
6. Consultar o dashboard por categoria e tipo, filtrando por mês, semana (segunda a domingo) ou ano.

As categorias são classificadas pelo campo “Tipo de gasto”: alimentação, marketing, viagens e hotel. Tipos não reconhecidos aparecem em “Outros”; as sub-abas são criadas com os tipos encontrados no período escolhido.

## Status e armazenamento

- Para sincronizar, configure o OAuth Client ID em `config.js`; veja `GOOGLE-DRIVE-SETUP.md`.
- O app está preparado para usar a pasta do app no Google Drive e o escopo `drive.file`.
- A leitura OCR é planejada para ocorrer no aparelho; a foto original só vai ao Drive após a autorização para armazenamento/sincronização.
- O GitHub Pages hospeda somente código estático. O conteúdo do repositório é público; os dados não devem ser gravados no GitHub.
- Antes de usar com despesas reais, valide login, sincronização em dois aparelhos, OCR, ZIP e recuperação dos dados.
