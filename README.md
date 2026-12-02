# Planejador de terreno

Ferramenta de estudo arquitetônico, modelagem de coberturas e análise solar, executada no navegador.

## Versão atual — V5.4

Primeira versão pública, com terreno e ambientes fictícios de exemplo. As dimensões do terreno, os recuos, a latitude e a meta de área construída são configuráveis no módulo **Terreno**.

## Como usar

1. Abra o arquivo `index.html` em um navegador moderno, ou acesse o GitHub Pages após sua ativação.
2. Abra **Terreno**, ajuste os parâmetros e clique em **Aplicar parâmetros**. Configure também a orientação geográfica.
3. Edite os ambientes, esquadrias e coberturas.
4. Exporte os projetos e backups em JSON para manter cópias locais.

Os parâmetros são armazenados por proposta no navegador. Os arquivos JSON antigos não contêm a geometria do terreno: antes de importá-los, configure o terreno correspondente no módulo Terreno e confirme os parâmetros adotados.

## Privacidade

O repositório é público. Não inclua propostas reais, documentos, endereços ou coordenadas particulares em commits. Os dados de exemplo do código são fictícios. As propostas permanecem no armazenamento local do navegador, sem sincronização automática entre dispositivos.

## Limitações

- Geometria atual: frente perpendicular às laterais, fundo reto, lateral direita igual ou maior que a esquerda; não substitui o levantamento topográfico.
- Latitude suportada: -60° a +60°. A simulação usa hora solar local.
- O índice IDS é um indicador exploratório próprio da ferramenta, não uma certificação térmica ou legal.
- A interface móvel, gestos multitouch e PWA foram implementados na V5.4; testes em dispositivos reais e instalação offline ainda precisam de validação.

Consulte [CHANGELOG.md](CHANGELOG.md) e [ROADMAP.md](ROADMAP.md).

## Celular e tablet

Use dois dedos para zoom e movimentação da vista. Use o botão Instalar aplicativo ou o menu do navegador. O acesso offline depende do primeiro carregamento online e da ativação do service worker. Exporte backups JSON regularmente.
