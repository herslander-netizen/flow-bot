# Piloto comercial offline

O fluxo `examples/piloto-atendimento.json` é um rascunho genérico para qualificar pedidos de orçamento e
encaminhar à equipe. Usa o runtime e as variáveis existentes, sem LLM, sem segredos e sem canal real.

## Verificação

```sh
npm ci
npm run typecheck
npm test
npm run simular -- examples/piloto-atendimento.json examples/piloto-atendimento.cenarios.json
```

Os cenários cobrem coleta, pedido humano direto e durante a conversa, opções desconhecidas, entrada inválida,
expiração sem lembrete automático e suspensão de respostas após handoff.

## Limites

- Rascunho não publicado; os dados de exemplo são fictícios.
- Valores e disponibilidade são confirmados pela equipe, não pelo fluxo.
- Os campos ficam nas variáveis da sessão. A entrega ao CRM, leitura de histórico e gestão de operadores
  ainda exigem integração autenticada e persistência validada.
- O servidor principal ainda usa segredo global de webhook. Revisar as propostas existentes de isolamento
  por instância, controle humano, confirmação de envio e filas antes de expor o canal real.
- Não parear números reais, abrir portas, reutilizar credenciais ou implantar a partir deste exemplo.
