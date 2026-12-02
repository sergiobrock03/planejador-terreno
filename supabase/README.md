# Configuração da sincronização V5.5

1. Crie um projeto Supabase próprio.
2. No SQL Editor, execute [schema.sql](schema.sql). Verifique que RLS está habilitada e que as políticas limitam acesso ao proprietário.
3. Em Authentication > Users, crie um usuário com e-mail e senha. Para uso pessoal, desabilite cadastro público de novos usuários.
4. Copie a Project URL e a chave pública `sb_publishable_...` (não use secret, service_role ou senha do banco).
5. No planejador, abra Sincronização privada, informe URL, chave pública, e-mail e senha. Repita nos demais dispositivos.
6. No primeiro dispositivo, confirme o envio inicial. No segundo, exporte um backup local e escolha Usar versão da nuvem caso haja divergência.
7. Teste edição em cada dispositivo, reconexão, conflitos e isolamento entre duas contas distintas antes de confiar dados reais.

O login fica em memória; ao recarregar/fechar a página, entre novamente. A URL, chave pública e e-mail ficam no navegador. Senhas não são gravadas pela ferramenta. Os projetos continuam no armazenamento local após logout; use apenas dispositivos confiáveis. Não existe criptografia ponta a ponta. A sincronização usa um pacote de propostas por conta e revisão otimista: não mescla alterações simultâneas automaticamente. O envio só começa após login e escolha inicial. Enquanto autenticado, alterações são verificadas periodicamente e após edições. Não há execução em segundo plano quando o aplicativo está fechado.

Status: código e SQL publicados; provisionamento do Supabase e testes reais pendentes.
