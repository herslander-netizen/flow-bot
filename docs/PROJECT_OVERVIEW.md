# FlowBot Engine — motor de automação
**Nome técnico atual:** flow-bot. **Nome sugerido:** flowbot-engine (não aplicado). **Categoria:** biblioteca/serviço de execução determinística. **Estado:** motor e adaptadores em código; prontidão comercial não demonstrada.
## O que é
Executa configurações conversacionais versionadas sem chamar IA a cada mensagem. IA pode criar e revisar fluxos. Pacotes: contracts, runtime, store-postgres, channel-evolution e server; documentação de contratos, segurança e deploy. A interface Bot Studio pertence a flowbot.
## Evidência de branches (08/12/2026)
Contra main, feat/alvo-hub-connection: 161 commits à frente, 71 arquivos retornados; feat/bot-studio-d3-private-api: 144 commits, 59 arquivos; feat/flowbot-evolution-alvo-gateway-20261123: 30 commits, 18 arquivos. Não significa que todas as mudanças estão prontas nem que as branches sejam cumulativas entre si.
## Prioridade
Comparar branches entre si; conferir idempotência, recuperação de webhook, handoff, autenticação por instância, proteção SSRF, isolamento multiempresa e testes. Validar a API privada do Studio com a aplicação; manter IA opcional fora do runtime para rotinas simples.
## Limites para agentes
Não confundir este motor com a interface, o CRM ou o gateway WhatsApp. Não copiar credenciais, não alterar produção e não mesclar branches sem testes e revisão. O código em main e as branches não comprovam deploy.

---
Inventário documental de 08/12/2026. Nome sugerido e prioridades não são decisões executadas; evidências de código não substituem testes de produção.

## Candidata de integração e divergência
feat/alvo-hub-connection contém a ancestralidade da branch de gateway Evolution (131 commits adicionais, 0 atrás), mas diverge de feat/bot-studio-d3-private-api (18 à frente, 1 atrás). Preservar e revisar o commit exclusivo antes de consolidar. PRs #21 (API privada) e #24 (Hub) estão em rascunho. 21 PRs anteriores estavam abertos, 20 em rascunho. Priorizar segurança, webhook, envio incerto e handoff; testar Studio e Hub depois; manter Instagram e botões experimentais fora do primeiro piloto. Não fechar PRs ou apagar branches antes de comprovar equivalência.
