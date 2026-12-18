# Gestão de serviços e planejamento

Duas aplicações web desenvolvidas com apoio de IA para explorar regras de negócio em JavaScript. Funcionam diretamente no navegador, com dados fictícios e sem cadastro.

**[Abrir CRM de serviços](https://juliocesarduarte.github.io/portfolio-web/)** · **[Abrir planejador](https://juliocesarduarte.github.io/portfolio-web/planejador.html)**

## 01 · CRM e painel de vendas

[Ver implementação](index.html) · [Ver testes](teste.mjs)

Uma equipe precisa controlar propostas, materiais e horários. A demonstração reúne o valor em negociação, o total de serviços concluídos e o saldo de estoque. Cada atendimento ocupa uma hora.

### Roteiro de teste

| Ação | Resultado esperado |
| --- | --- |
| Restaure os exemplos e agende o Café Horizonte para 9h, com 3 unidades | O estoque livre cai de 20 para 17 |
| Tente reservar o Hotel Mirante para 9h30 do mesmo dia | O sistema recusa a sobreposição e mantém o saldo |
| Agende o hotel para 10h, com 2 unidades | O saldo passa para 15 |
| Cancele a reserva do hotel | A proposta volta para negociação e o saldo retorna a 17 |
| Conclua o atendimento do café | O painel registra R$ 540 em serviços concluídos |

## 02 · Planejador de metas e hábitos

[Ver implementação](planejador.html)

Registre uma sessão de estudo, confira o calendário e mova um projeto entre etapas. O planejador inclui uma trilha de exemplo para 2027 e exportação em JSON.

## Execução local

Baixe o repositório e abra os arquivos HTML. Para manter uma origem local estável, execute na pasta do projeto:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [localhost](http://127.0.0.1:8000). Para verificar as regras de agendamento e estoque, execute `node teste.mjs` com Node.js instalado. Nenhum pacote adicional é necessário.

## Escopo

HTML, CSS, JavaScript e armazenamento local do navegador. Os exemplos não têm autenticação nem sincronização entre dispositivos. Use dados fictícios e importe apenas seus próprios backups. Limpar o armazenamento pode apagar as alterações.
