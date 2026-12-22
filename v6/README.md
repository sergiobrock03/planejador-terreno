# Planejador V6.0 — prévia de interface

Esta versão de testes fica em `/v6/`. A aplicação principal (`/index.html`, V5.8), o service worker, o manifesto e a configuração de sincronização de produção não são alterados.

## O que testar
- Navegação em Projeto, Modelagem, Análises e Relatórios; subferramentas no topo da planta.
- Área da planta ampliada, propriedades contextuais, camadas e conflitos na barra inferior.
- Propostas/arquivos e backups em Projeto; muros em Modelagem; configuração do terreno em Projeto.
- Sol, IDS e corte em Análises; controle de hora compartilhado com Fotovoltaico. Selecionar uma abertura em Modelagem e analisar sua insolação mantendo a seleção.
- Pesquisa no catálogo e remoção de todo mobiliário (com confirmação e desfazer).
- Em celular, quatro grupos na barra inferior, painel de propriedades recolhível e desenho sempre acessível.

## Isolamento
No teste, os projetos usam `terreno.propostas.preview.v6` e as preferências usam `terreno.ui.preview.v6`. O código de login e sincronização existe, mas não executa enquanto `V6_PREVIEW=true`. Também não registra PWA ou service worker próprios. Para usar seus projetos reais, exporte a proposta ou backup na V5.8 e importe o JSON nesta prévia; o original permanece intacto. Não faça upload de plantas reais ao repositório.

## Limites
O motor de cálculos e o formato da proposta vêm da V5.8. Esta prévia não introduz seleção múltipla, alinhamento magnético ou duplicação de ambientes com objetos. A aprovação do layout e testes em dispositivos reais são necessários antes de integrar a interface à versão principal. Dados de exemplo são fictícios.

## Verificações
Validação de sintaxe JavaScript e preservação do conjunto de IDs estáticos da V5.8; chaves e proteções de teste verificadas. O resultado do teste visual e dos fluxos será registrado à parte.
