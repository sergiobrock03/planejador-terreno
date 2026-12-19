# Histórico de versões

## V5.8 — ventos e área gourmet

- Módulo Ventos: perfil histórico de Lages, seleção de período para velocidade média, direções NE/ENE/SO/O e azimute/velocidade ajustáveis.
- Rosa dos ventos e setas rotacionadas pelo norte do projeto; classificação geométrica de fachadas externas, excluindo trechos compartilhados.
- Marcação da origem da fumaça, faixa indicativa ajustável e identificação de esquadrias que cruzam a faixa horizontal; não é simulação de dispersão real.
- Camada independente, exportação SVG, parâmetros opcionais por proposta em solar.wind (JSON, histórico e fluxo de sincronização existente), cache offline atualizado.
- Testes de sintaxe, orientação, geometria, origem, calmaria e estado em Node concluídos; navegador real e sincronização pendentes.

## V5.7 — fotovoltaico

- Três modelos comerciais com potência e dimensões verificadas; inserção, distribuição por face, movimentação e remoção.
- Inclinação e azimute em laje, coplanar às águas inclinadas, validação de contorno e sobreposição.
- Potência DC instalada, área de módulos, sombreamento instantâneo e estimativa mensal/anual com climatologia NASA POWER opcional ou entrada manual.
- Camada, undo/redo, SVG, JSON e integração à sincronização; preserva propostas antigas.
- Testes de geometria, energia e sintaxe realizados; navegador, NASA e sincronização pendentes.

## V5.6.3 — conjuntos redondos e contornos de cobertura

- 72 modelos (+5 conjuntos redondos de dimensões típicas).
- Edição, inserção e exclusão de vértices, coordenadas e retorno a retângulo.
- Contorno livre salvo por cobertura; recorte de águas, área e malha de sombras. Sem cálculo automático de encontros, rincões e espigões.
- Testes geométricos e sintaxe realizados; teste de interface pendente.

## V5.6.2 — veículos e equipamentos

- 67 modelos (+16), incluindo cinco novos automóveis, duas motocicletas, cinco equipamentos de cozinha, uma cuba de banheiro e três escrivaninhas.
- Veículos com largura total publicada incluindo retrovisores e desenho separado da carroceria; símbolos para SUV, sedã, picapes e motocicletas.
- Novos itens com dimensões fixas e links de origem. Preserva os 51 registros anteriores.
- Sintaxe e integridade do catálogo verificadas; teste funcional no navegador pendente.

## V5.6.1 — catálogo ampliado

- 51 modelos, incluindo sete conjuntos de jantar de 4, 6, 8 e 10 lugares.
- Componentes em escala, seleção, movimentação e rotação do conjunto como um único objeto.
- Envelope calculado a partir das dimensões publicadas da mesa e das cadeiras; sem folga adicional de circulação.
- Preservação dos 26 IDs anteriores; sintaxe e envelopes verificados. Teste em navegador pendente.

## V5.6 — mobiliário em escala real (primeira etapa)

- Catálogo de 26 itens com fontes comerciais e técnicas, dimensões fixas e símbolos vetoriais.
- Inserção por ambiente, arraste, posição numérica, rotação, duplicação e exclusão.
- Alertas de sobreposição e contenção, camada própria, undo/redo e exportação SVG.
- Campo opcional de mobiliário integrado ao JSON e à sincronização existente; atualizar todos os clientes antes de editar.
- Sintaxe JavaScript verificada; teste funcional no navegador e sincronização dos objetos pendentes.

## V5.5 — sincronização privada

- Supabase, autenticação, revisão otimista e escolha explícita em conflitos.

## V5.4 — interface móvel e PWA

- Gestos de pinça e pan com dois dedos, com cancelamento do arraste de objetos.
- Painel de propriedades recolhível, vista ampliada e controles adaptativos.
- Manifesto, ícone e service worker para instalação e cache offline.
- Formato JSON e armazenamento local preservados.
- Validação em dispositivos reais pendente.

## V5.3.1 — primeira versão pública

- Publicação do HTML no repositório.
- Geometria, recuos, latitude e meta construída configuráveis por proposta.
- Área geométrica, dimensões e enquadramento calculados a partir dos parâmetros.
- Dados iniciais fictícios; remoção dos parâmetros particulares do código.
- Exportação JSON com configuração do terreno e orientação para importar projetos antigos.
- Latitude e solstícios adaptados aos hemisférios dentro do intervalo suportado.
- Validação de sintaxe JavaScript e testes unitários de geometria, recuos e posição solar. Teste completo no navegador pendente.

## V5.3 — versão local de referência

- Interface modular e barra solar permanente.
- Seleção de esquadrias, IDS e corte solar.
- Controles de estação e horário sincronizados.
