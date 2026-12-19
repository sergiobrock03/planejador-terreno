# Planejador de terreno

Ferramenta de estudo arquitetônico, modelagem de coberturas e análise solar, executada no navegador.

## Versão atual — V5.8

Primeira versão pública, com terreno e ambientes fictícios de exemplo. As dimensões do terreno, os recuos, a latitude e a meta de área construída são configuráveis no módulo **Terreno**.

## Como usar

1. Abra o arquivo `index.html` em um navegador moderno, ou acesse o GitHub Pages após sua ativação.
2. Abra **Terreno**, ajuste os parâmetros e clique em **Aplicar parâmetros**. Configure também a orientação geográfica.
3. Edite os ambientes, esquadrias e coberturas.
4. Exporte os projetos e backups em JSON para manter cópias locais.

Os parâmetros são armazenados por proposta no navegador. Os arquivos JSON antigos não contêm a geometria do terreno: antes de importá-los, configure o terreno correspondente no módulo Terreno e confirme os parâmetros adotados.

## Privacidade

O repositório é público. Não inclua propostas reais, documentos, endereços ou coordenadas particulares em commits. Os dados de exemplo do código são fictícios. As propostas permanecem no armazenamento local e, se o usuário autenticar e habilitar a sincronização, também no Supabase privado por conta.

## Limitações

- Geometria atual: frente perpendicular às laterais, fundo reto, lateral direita igual ou maior que a esquerda; não substitui o levantamento topográfico.
- Latitude suportada: -60° a +60°. A simulação usa hora solar local.
- O índice IDS é um indicador exploratório próprio da ferramenta, não uma certificação térmica ou legal.
- A interface móvel, gestos multitouch e PWA foram implementados na V5.4; testes em dispositivos reais e instalação offline ainda precisam de validação.

Consulte [CHANGELOG.md](CHANGELOG.md) e [ROADMAP.md](ROADMAP.md).

## Celular e tablet

Use dois dedos para zoom e movimentação da vista. Use o botão Instalar aplicativo ou o menu do navegador. O acesso offline depende do primeiro carregamento online e da ativação do service worker. Exporte backups JSON regularmente.

## Mobiliário (V5.6)

O catálogo contém 72 itens com dimensões publicadas, fixas, fontes vinculadas e símbolos vetoriais em escala. Use Mobiliário → categoria → modelo → ambiente → Inserir modelo. É possível mover, girar, duplicar e excluir. A camada pode ser ocultada. O campo opcional furniture é salvo no JSON, propostas e sincronização. Atualize todos os dispositivos para V5.6 antes de editar propostas com mobiliário: versões antigas podem descartar esse campo. Faça backup JSON. Colchões não incluem estruturas; mesas não incluem cadeiras. Alertas geométricos não verificam folgas regulamentares ou espessuras reais das paredes. Teste funcional em dispositivos ainda pendente.

### Conjuntos de jantar (V5.6.1)

Sete conjuntos agrupam mesas e cadeiras de dimensões comerciais publicadas. Os envelopes são calculados com as cadeiras junto às bordas, inteiramente fora do tampo, sem folga adicional para circulação. As peças são movidas, giradas e duplicadas em conjunto; colisões usam o envelope retangular conservador. São composições de planejamento, não necessariamente kits vendidos juntos. Os 26 IDs originais foram preservados. Atualize todos os dispositivos antes de utilizar novos modelos. Teste de interface e sincronização dos novos objetos pendente.

### Veículos e equipamentos (V5.6.2)

16 novos modelos (67 no total), incluindo Onix hatch e Plus 2024, T-Cross 2024, Toro Ultra MHEV 2027, S10 cabine simples 4x4 2024, CG 160 Fan 2026 e PCX 2026. A largura dos cinco novos automóveis inclui retrovisores; a carroceria é desenhada separadamente em escala. A largura nominal das motocicletas é a publicada pela Honda. Também foram incluídos eletrodomésticos, cubas, cooktops e escrivaninhas. Os símbolos são esquemáticos; não incluem abertura de portas ou folgas de instalação e manobra. Todos os 51 registros anteriores foram preservados. Atualize todos os dispositivos antes de salvar novos modelos. Sintaxe e integridade dos registros verificadas; testes de interface e sincronização pendentes.

### Mesas redondas e vértices de cobertura (V5.6.3)

Cinco conjuntos redondos com 4, 6 e 8 lugares, de dimensões típicas, sem fabricante específico. Cadeiras parcialmente recolhidas; sem folga adicional. Envelope retangular conservador para colisões. Em Coberturas, selecione um bloco e clique Editar vértices: arraste ou informe X/Y, insira um vértice após o selecionado, exclua ou restaure o retângulo. Limite de 3 a 64 vértices, polígonos simples. O contorno recorta as superfícies do retângulo de referência (plana, uma, duas ou quatro águas); projeção, área inclinada e malha de sombras consideram o recorte. O perfil esquemático do painel continua sendo o do retângulo de referência; não há cálculo automático de rincões, espigões ou encontros. Os contornos são salvos no campo opcional p de cada cobertura. Atualize todos os dispositivos antes de editar. Testes de sintaxe, projeção de polígono em L rotacionado, preservação dos demais vértices ao mover um e envelopes redondos realizados; teste completo de interface pendente.

### Fotovoltaico (V5.7)

Crie uma cobertura, escolha a face, modelo comercial, retrato/paisagem, afastamento e espaçamento. Em lajes, escolha azimute geográfico e inclinação dos suportes; em águas inclinadas, os painéis acompanham a face. A distribuição por malha respeita o contorno, o afastamento e colisões, mas não maximiza globalmente a potência. Painéis são vinculados à cobertura em coordenadas locais; alterações podem invalidar a posição, sem exclusão automática. O modelo inclui até 250 painéis, sombras diretas amostradas de coberturas, paredes, muros, beirais e outros painéis. A estimativa mensal exige irradiação horizontal diária média para os 12 meses, via entrada manual ou consulta opcional NASA POWER (somente coordenadas arredondadas enviadas). Usa dia representativo, transposição isotrópica, fração difusa e PR configuráveis, albedo 0,2. Não é dimensionamento elétrico, estrutural ou previsão bancável. Dados e layout são salvos no campo opcional pv, exportados em JSON/SVG e integrados à sincronização existente. Atualize todos os dispositivos antes de editar. Testes de sintaxe, dimensão 3D, distribuição em quatro tipos de telhado e balanço energético horizontal com e sem sombra realizados. Teste completo no navegador, consulta NASA e sincronização ainda pendentes.


## Ventos e dispersão indicativa (V5.8)

- Abra **Ventos**; use o perfil histórico de Lages ou um cenário manual. O azimute indica **de onde** vem o vento, em relação ao norte geográfico configurado no projeto; as setas mostram para onde ele vai. Norte magnético implica orientação aproximada.
- NE/ENE são as direções predominantes descritas na série [INMET 2015–2020 (estação A865)](https://aerokiriri.com/estacao-meteorologica-de-lages-sc-ventos/). A velocidade média anual e as médias sazonais simples provêm da tabela 41 da [Avaliação Integrada do Rio Caveiras (INMET 1981–2010)](https://www.lages.sc.gov.br/source/edital/comunicacao/1618858558694314232607dd23e8b77a.pdf#page=153). Não há frequências sazonais quantificadas; a direção é selecionada pelo usuário, não inferida por estação.
- As faces externas são divididas geometricamente nas interseções entre polígonos e classificadas pelo produto escalar da normal com a direção de origem do vento. Limites: > 0,25 barlavento, < -0,25 sotavento, caso contrário lateral. Paredes compartilhadas são omitidas. Os comprimentos não representam áreas expostas nem pressão de vento.
- Marque a posição da churrasqueira ou da saída da chaminé na planta e ajuste o alcance **ilustrativo** da faixa de transporte (±15°); as esquadrias cadastradas que intersectam a faixa no plano são listadas. O ponto permanece fixo ao terreno, não acompanha um cômodo. Não altera ambientes nem dimensiona chaminés.
- A camada pode permanecer visível em outros módulos, ser ocultada em Camadas e ser exportada no SVG. O campo opcional solar.wind é salvo por proposta, no JSON, com desfazer/refazer, e pelo mecanismo de sincronização existente. Faça backup e atualize todos os dispositivos antes de editar com esta versão; clientes antigos podem descartar o campo.
- Não é CFD, previsão meteorológica, estudo de dispersão, laudo de conforto ou segurança. Não estima obstáculos, turbulência, altura da fumaça, concentrações, qualidade do ar ou recirculação. Utilize projeto profissional de exaustão e ventilação. Testes automatizados de geometria e estado: `node tests/wind-core.cjs`. Teste de interface em navegador real e sincronização ainda pendente.
