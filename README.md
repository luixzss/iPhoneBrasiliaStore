# iPhone Brasília Store — site com fotos dos iPhone e catálogo

Projeto estático (HTML, CSS e JS). Abra `index.html` no navegador ou use o Live Server do VS Code.

## Arquivos
- `index.html` — estrutura da página
- `styles.css` — visual
- `catalog.js` — **WhatsApp da loja, produtos, preços, fotos e créditos** (edite aqui)
- `script.js` — menu, fotos, busca, filtros e janela de detalhes
- `assets/apple/` — fotos salvas localmente (veja `LEIA-ME.txt`)

## Fotos
Cada produto tem uma lista `images`. O site tenta em ordem: a cópia em `assets/`, depois o endereço no site da Apple. Se nenhuma abrir, o quadro mostra o nome do aparelho. O crédito à Apple aparece no hero, nos detalhes, no catálogo e no rodapé.

A página da Apple não informa termos de uso das imagens; confirme antes de publicar.

## iPhone da entrada (sem fundo)
O início usa `assets/apple/iphone-18-pro-sem-fundo.png`, um recorte transparente feito a partir da foto da Apple `iphone-18-pro-hero.jpg`. A ordem de tentativa é: recorte, foto original e, por último, o endereço no site da Apple. Para trocar a imagem, substitua o PNG mantendo o nome. A resolução atual (cerca de 650 px de largura na foto original) fica um pouco suave em telas muito nítidas; uma versão maior da mesma foto melhora o resultado.

## Ícone do site
O logo redondo da iPhone Brasília está em `assets/icons/` (PNG em vários tamanhos), com `favicon.ico` na raiz. Para trocar, substitua esses arquivos mantendo os nomes.

## Catálogo
- Loja e WhatsApp: `STORE.stores` em `catalog.js` (nome, endereço, número). O pedido do carrinho vai para o WhatsApp da loja, e a seção "Nossa loja" mostra os dados. Para adicionar outra unidade, inclua mais um item na lista.
- Novo aparelho: copie um bloco de `PRODUCTS` e altere. `price: null` mostra "Sob consulta".
- Preços da linha iPhone (17e, 17, 17 Pro/Pro Max, 18 Pro/Pro Max e Duo) e da linha iPad & MacBook (iPad 11, iPad Pro M4, MacBook Neo 13" e MacBook Air M5 13") atualizados conforme a tabela Pix/Dinheiro da loja. Os modelos iPhone Air, iPhone 16, Xiaomi e JBL seguem sob consulta.

## Carrinho e pedido pelo WhatsApp
- Na janela de detalhes, o cliente escolhe modelo, cor, armazenamento e quantidade e toca em Adicionar ao carrinho.
- O carrinho (ícone no topo) fica salvo no navegador, mostra uma estimativa "a partir de" e pede nome, pagamento e recebimento.
- "Enviar pedido pelo WhatsApp" abre a conversa com a lista de itens e os dados já escritos. O valor final é confirmado pela equipe.
- Em `catalog.js`: `STORE.paymentOptions` e `STORE.deliveryOptions` definem as opções do formulário (ajuste ao que a loja oferece); `variants`, `colors` e `storage` de cada produto definem as escolhas; `cartable: false` deixa o item só para consulta.
- Instagram: `STORE.instagram` e `STORE.instagramHandle`.

## Observações
- O site usa Google Fonts (Bricolage Grotesque e DM Sans); sem internet, usa fontes do sistema.
