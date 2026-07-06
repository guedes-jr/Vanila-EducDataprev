# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Gestão e Governança de Tecnologia da Informação
### Versão ampliada com conceituação teórica, comparativos, aplicações e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Gestão e Governança de Tecnologia da Informação  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Gestão e Governança de Tecnologia da Informação** fecha o conjunto de conhecimentos específicos do Perfil 3 — Desenvolvimento de Software da DATAPREV. Ela trata de como a TI deve ser planejada, organizada, executada, monitorada e controlada para gerar valor à organização.

O edital contempla:

1. Gerenciamento de projetos: conceitos básicos, estrutura, objetivos, projetos, programas, portfólio, tipos de abordagem, tradicional, híbrida e ágil.  
2. Scrum, Lean, Kanban e Guia Scrum.  
3. Processos, grupos de processos e áreas de conhecimento.  
4. Gestão de riscos.  
5. Gerenciamento de serviços: ITIL v4.  
6. Governança de TI: COBIT 2019.  
7. Gestão de processos e modelagem BPMN.

Essa disciplina é importante porque conecta tecnologia com estratégia, valor, serviços, projetos, processos, riscos, governança e entrega de resultados. Para o cargo de desenvolvimento, não basta saber programar. É necessário compreender como projetos são priorizados, como serviços são sustentados, como riscos são tratados, como processos são modelados e como a governança garante alinhamento entre TI e objetivos institucionais.

A FGV costuma cobrar essa matéria de forma conceitual e comparativa. Exemplos de comparações frequentes:

- projeto x operação;
- projeto x programa x portfólio;
- abordagem tradicional x ágil x híbrida;
- Scrum x Kanban;
- gestão x governança;
- ITIL x COBIT;
- processo x projeto x serviço;
- risco x problema x incidente;
- BPMN: evento x atividade x gateway;
- eficiência x eficácia x efetividade;
- produto x serviço;
- entrega x valor.

---

# 1. Como estudar Gestão e Governança de TI para a FGV

## 1.1 Conceito geral

Gestão de TI envolve planejar, executar, acompanhar e controlar recursos de tecnologia para entregar resultados. Governança de TI, por sua vez, trata da direção, avaliação e monitoramento da TI para garantir alinhamento com os objetivos da organização, geração de valor, gestão de riscos e uso responsável dos recursos.

Em termos simples:

```text
Gestão faz.
Governança direciona, avalia e monitora.
```

A gestão está mais próxima da execução. A governança está mais próxima da tomada de decisão estratégica, definição de responsabilidades, priorização e controle.

## 1.2 Como a FGV costuma cobrar

A FGV pode cobrar:

- definições de projeto, programa e portfólio;
- grupos de processos de gerenciamento de projetos;
- áreas de conhecimento;
- diferenças entre modelos tradicional, ágil e híbrido;
- papéis, eventos e artefatos do Scrum;
- princípios Lean;
- fluxo Kanban;
- conceitos de ITIL v4;
- diferença entre incidente, problema, mudança e requisição;
- conceitos de COBIT 2019;
- objetivos de governança e gestão;
- elementos BPMN;
- modelagem de processos.

## 1.3 Relação com a DATAPREV

A DATAPREV lida com sistemas públicos de grande porte, serviços digitais, manutenção contínua, projetos de modernização, integração entre órgãos, segurança, atendimento a cidadãos e sustentação de infraestrutura crítica. Por isso, gestão e governança de TI são fundamentais para:

- priorizar demandas;
- entregar projetos;
- manter serviços disponíveis;
- reduzir riscos;
- melhorar processos;
- controlar mudanças;
- assegurar continuidade;
- alinhar TI a políticas públicas;
- medir desempenho;
- garantir transparência e accountability;
- aumentar valor entregue ao cidadão.

---

# 2. Gestão, governança e administração de TI

## 2.1 Gestão

Gestão é o conjunto de atividades voltadas a planejar, executar, acompanhar e controlar recursos para alcançar objetivos.

Em TI, envolve:

- gerir equipes;
- conduzir projetos;
- manter sistemas;
- controlar incidentes;
- administrar infraestrutura;
- monitorar indicadores;
- planejar capacidade;
- controlar mudanças;
- atender usuários;
- entregar valor.

## 2.2 Governança

Governança é o sistema pelo qual uma organização é dirigida, monitorada e incentivada. Em TI, a governança busca assegurar que a tecnologia sustente os objetivos institucionais.

A governança de TI preocupa-se com:

- alinhamento estratégico;
- geração de valor;
- gestão de riscos;
- otimização de recursos;
- medição de desempenho;
- conformidade;
- responsabilidades;
- transparência.

## 2.3 Gestão x Governança

| Aspecto | Gestão | Governança |
|---|---|---|
| Foco | execução | direção e controle |
| Pergunta | como fazer? | o que deve ser feito e por quê? |
| Nível | operacional/tático | estratégico |
| Responsável típico | gestores e equipes | alta administração, comitês, direção |
| Exemplo | resolver incidente | definir política de continuidade |
| Exemplo | executar projeto | priorizar portfólio |

## 2.4 Eficiência, eficácia e efetividade

**Eficiência** é fazer com melhor uso de recursos. Exemplo: reduzir custo de infraestrutura mantendo o mesmo nível de serviço.

**Eficácia** é alcançar o objetivo planejado. Exemplo: implantar um sistema na data definida.

**Efetividade** é gerar impacto real. Exemplo: o sistema implantado reduziu filas e melhorou o atendimento ao cidadão.

A FGV costuma explorar essa diferença porque as palavras são parecidas, mas não equivalentes.

---

# 3. Gerenciamento de projetos

## 3.1 Conceito geral

Projeto é um esforço temporário empreendido para criar um produto, serviço ou resultado único.

Elementos centrais:

- temporário;
- objetivo definido;
- resultado único;
- restrições;
- recursos;
- partes interessadas;
- incertezas.

Exemplo:

> desenvolver um novo módulo de atendimento digital para determinado serviço público.

## 3.2 Projeto x operação

**Projeto** tem início e fim definidos. Produz resultado único.  
Exemplo: implantação de um novo sistema.

**Operação** é contínua e repetitiva.  
Exemplo: manter o sistema funcionando diariamente.

| Aspecto | Projeto | Operação |
|---|---|---|
| Duração | temporária | contínua |
| Resultado | único | repetitivo |
| Foco | mudança/entrega | sustentação |
| Exemplo | criar portal | operar portal |

## 3.3 Restrições de projeto

Projetos possuem restrições, como:

- escopo;
- prazo;
- custo;
- qualidade;
- riscos;
- recursos;
- satisfação das partes interessadas.

Tradicionalmente, fala-se em tríplice restrição:

```text
Escopo + Tempo + Custo
```

Mas projetos modernos também consideram qualidade, riscos, benefícios e valor.

## 3.4 Partes interessadas

Partes interessadas, ou stakeholders, são pessoas, grupos ou organizações que afetam ou são afetados pelo projeto.

Exemplos:

- usuários;
- patrocinador;
- equipe técnica;
- gestores;
- órgãos reguladores;
- fornecedores;
- cidadãos;
- suporte;
- segurança da informação.

## 3.5 Entregável

Entregável é qualquer produto, serviço ou resultado produzido pelo projeto.

Exemplos:

- sistema;
- módulo;
- documentação;
- relatório;
- API;
- infraestrutura configurada;
- plano de testes.

---

# 4. Projetos, programas e portfólio

## 4.1 Projeto

Projeto é um esforço temporário para entregar resultado único.

Exemplo:

> criar aplicativo mobile de atendimento.

## 4.2 Programa

Programa é um conjunto de projetos relacionados, gerenciados de forma coordenada para obter benefícios que não seriam alcançados se gerenciados separadamente.

Exemplo:

> programa de transformação digital, com projetos de portal, aplicativo, integração de bases e atendimento omnichannel.

## 4.3 Portfólio

Portfólio é o conjunto de projetos, programas e operações gerenciados para atingir objetivos estratégicos.

Exemplo:

> portfólio de iniciativas digitais da organização.

## 4.4 Comparativo

| Conceito | Foco | Exemplo |
|---|---|---|
| Projeto | entrega específica | desenvolver API |
| Programa | benefícios coordenados | modernização de atendimento |
| Portfólio | estratégia e priorização | conjunto de iniciativas de TI |

## 4.5 Gestão de portfólio

Busca selecionar, priorizar e balancear iniciativas conforme:

- estratégia;
- valor;
- risco;
- custo;
- capacidade;
- urgência;
- benefícios;
- dependências.

## 4.6 Pegadinha comum

Errado:

> Programa é apenas um projeto grande.

Correto:

> Programa é um conjunto de projetos relacionados gerenciados de forma coordenada.

---

# 5. Abordagens tradicional, ágil e híbrida

## 5.1 Conceito geral

Projetos podem ser conduzidos por diferentes abordagens, dependendo do grau de incerteza, estabilidade dos requisitos, contexto organizacional e necessidade de adaptação.

## 5.2 Abordagem tradicional

Também chamada de preditiva.

Características:

- planejamento detalhado no início;
- fases sequenciais;
- escopo mais estável;
- controle formal de mudanças;
- documentação intensa;
- previsibilidade.

Exemplo:

```text
Requisitos → Projeto → Construção → Testes → Implantação
```

Indicada quando:

- requisitos são conhecidos;
- mudanças são pouco prováveis;
- há alta exigência regulatória;
- o produto é bem definido.

## 5.3 Abordagem ágil

Características:

- entregas incrementais;
- adaptação contínua;
- feedback frequente;
- colaboração;
- priorização por valor;
- resposta a mudanças;
- equipes auto-organizadas.

Indicada quando:

- requisitos mudam;
- há incerteza;
- usuários precisam validar rapidamente;
- valor pode ser entregue por incrementos.

## 5.4 Abordagem híbrida

Combina elementos tradicionais e ágeis.

Exemplo:

- governança e orçamento tradicionais;
- desenvolvimento em sprints;
- entregas incrementais;
- marcos formais;
- documentação regulatória.

É comum em organizações públicas e grandes empresas.

## 5.5 Comparativo

| Aspecto | Tradicional | Ágil | Híbrida |
|---|---|---|---|
| Planejamento | forte no início | contínuo | combinado |
| Mudança | controlada formalmente | esperada | controlada e adaptativa |
| Entrega | ao final ou por fases | incremental | incremental com marcos |
| Escopo | mais fixo | evolutivo | parcialmente fixo |
| Documentação | ampla | suficiente | balanceada |
| Uso | requisitos estáveis | incerteza alta | ambientes complexos |

---

# 6. Processos, grupos de processos e áreas de conhecimento

## 6.1 Conceito geral

Em gerenciamento de projetos, processos são atividades estruturadas para conduzir o projeto. Grupos de processos organizam essas atividades conforme o momento ou finalidade. Áreas de conhecimento agrupam processos por tema.

Embora guias recentes tenham evoluído para abordagens mais baseadas em princípios e domínios de desempenho, concursos ainda cobram fortemente a estrutura clássica de grupos de processos e áreas de conhecimento.

## 6.2 Grupos de processos

Os grupos clássicos são:

1. iniciação;
2. planejamento;
3. execução;
4. monitoramento e controle;
5. encerramento.

## 6.3 Iniciação

Define formalmente o início do projeto ou fase.

Atividades típicas:

- termo de abertura;
- identificação inicial de stakeholders;
- justificativa;
- objetivos;
- patrocinador.

## 6.4 Planejamento

Define como o projeto será executado, monitorado e controlado.

Inclui:

- escopo;
- cronograma;
- custos;
- qualidade;
- recursos;
- comunicação;
- riscos;
- aquisições;
- stakeholders.

## 6.5 Execução

Realiza o trabalho planejado.

Inclui:

- orientar equipe;
- desenvolver entregáveis;
- gerenciar comunicações;
- conduzir aquisições;
- implementar respostas a riscos;
- garantir qualidade.

## 6.6 Monitoramento e controle

Acompanha desempenho e controla mudanças.

Inclui:

- comparar planejado x realizado;
- controlar escopo;
- controlar cronograma;
- controlar custos;
- monitorar riscos;
- validar entregas;
- gerenciar mudanças.

## 6.7 Encerramento

Formaliza conclusão do projeto ou fase.

Inclui:

- aceite final;
- lições aprendidas;
- encerramento contratual;
- arquivamento;
- liberação de recursos.

## 6.8 Áreas de conhecimento

As áreas clássicas incluem:

- integração;
- escopo;
- cronograma;
- custos;
- qualidade;
- recursos;
- comunicações;
- riscos;
- aquisições;
- partes interessadas.

## 6.9 Resumo das áreas

| Área | Foco |
|---|---|
| Integração | coordenar todos os elementos do projeto |
| Escopo | definir o que entra e o que não entra |
| Cronograma | sequenciar e controlar tempo |
| Custos | estimar, orçar e controlar gastos |
| Qualidade | garantir atendimento a requisitos |
| Recursos | equipe, materiais e recursos necessários |
| Comunicações | informação correta para público correto |
| Riscos | incertezas positivas e negativas |
| Aquisições | compras, contratos e fornecedores |
| Partes interessadas | engajamento dos stakeholders |

---

# 7. Gestão de riscos em projetos e TI

## 7.1 Conceito geral

Risco é um evento ou condição incerta que, se ocorrer, terá efeito positivo ou negativo sobre objetivos.

Em projetos, risco pode afetar:

- prazo;
- custo;
- escopo;
- qualidade;
- segurança;
- benefícios;
- satisfação dos usuários.

## 7.2 Risco negativo e positivo

**Risco negativo**, também chamado de ameaça, pode prejudicar o projeto.

Exemplo:

> fornecedor atrasar entrega.

**Risco positivo**, também chamado de oportunidade, pode beneficiar o projeto.

Exemplo:

> reutilizar componente existente e reduzir prazo.

## 7.3 Processo de gestão de riscos

Etapas:

1. planejar gestão de riscos;
2. identificar riscos;
3. realizar análise qualitativa;
4. realizar análise quantitativa, quando aplicável;
5. planejar respostas;
6. implementar respostas;
7. monitorar riscos.

## 7.4 Análise qualitativa

Classifica riscos por probabilidade e impacto.

Exemplo:

| Risco | Probabilidade | Impacto | Prioridade |
|---|---|---|---|
| atraso de fornecedor | alta | alto | crítica |
| indisponibilidade temporária | média | alto | alta |

## 7.5 Respostas a riscos negativos

- evitar;
- mitigar;
- transferir;
- aceitar.

## 7.6 Respostas a riscos positivos

- explorar;
- melhorar;
- compartilhar;
- aceitar.

## 7.7 Registro de riscos

Documento que contém:

- descrição;
- causa;
- impacto;
- probabilidade;
- prioridade;
- responsável;
- resposta;
- status.

## 7.8 Riscos em TI

Exemplos:

- indisponibilidade;
- vulnerabilidade crítica;
- obsolescência;
- dependência de fornecedor;
- perda de dados;
- falha de integração;
- baixa qualidade de requisitos;
- mudança regulatória;
- falta de capacidade;
- turnover da equipe.

---

# 8. Scrum

## 8.1 Conceito geral

Scrum é um framework ágil usado para desenvolver produtos complexos por meio de entregas incrementais e ciclos curtos chamados Sprints.

Scrum não é uma metodologia completa com instruções detalhadas para tudo. Ele é um framework leve, com responsabilidades, eventos, artefatos e regras.

## 8.2 Empirismo

Scrum baseia-se no empirismo, ou seja, decisões são tomadas com base em observação, experiência e experimentação.

Pilares:

- transparência;
- inspeção;
- adaptação.

## 8.3 Valores do Scrum

Os valores são:

- compromisso;
- foco;
- abertura;
- respeito;
- coragem.

## 8.4 Scrum Team

O Scrum Team é composto por:

- Product Owner;
- Scrum Master;
- Developers.

Não há subequipes ou hierarquias internas dentro do Scrum Team.

## 8.5 Product Owner

Responsável por maximizar o valor do produto resultante do trabalho do Scrum Team.

Responsabilidades:

- gerenciar Product Backlog;
- ordenar itens;
- comunicar objetivo do produto;
- representar interesses do produto;
- garantir transparência do backlog.

## 8.6 Scrum Master

Responsável por estabelecer Scrum conforme o Guia Scrum e ajudar todos a compreenderem teoria e prática.

Atua como facilitador, líder-servidor e removedor de impedimentos.

## 8.7 Developers

São os profissionais comprometidos em criar qualquer aspecto de um incremento utilizável a cada Sprint.

Podem incluir:

- desenvolvedores;
- testadores;
- designers;
- analistas;
- especialistas técnicos.

## 8.8 Sprint

Sprint é um evento de duração fixa, geralmente até um mês, no qual uma meta deve ser alcançada e um incremento produzido.

## 8.9 Eventos do Scrum

Eventos principais:

- Sprint;
- Sprint Planning;
- Daily Scrum;
- Sprint Review;
- Sprint Retrospective.

## 8.10 Sprint Planning

Planejamento da Sprint.

Perguntas centrais:

- por que esta Sprint é valiosa?
- o que pode ser feito?
- como o trabalho será realizado?

## 8.11 Daily Scrum

Evento diário de até 15 minutos para os Developers inspecionarem progresso em direção à Sprint Goal e adaptarem o plano.

Não é reunião de status para gerente.

## 8.12 Sprint Review

Evento para inspecionar o incremento e adaptar o Product Backlog, com participação de stakeholders.

## 8.13 Sprint Retrospective

Evento para inspecionar como foi a Sprint em termos de pessoas, interações, processos, ferramentas e definição de pronto, planejando melhorias.

## 8.14 Artefatos do Scrum

- Product Backlog;
- Sprint Backlog;
- Increment.

## 8.15 Compromissos dos artefatos

| Artefato | Compromisso |
|---|---|
| Product Backlog | Product Goal |
| Sprint Backlog | Sprint Goal |
| Increment | Definition of Done |

## 8.16 Definition of Done

Definição formal do que significa um item estar concluído.

Pode incluir:

- código implementado;
- testes automatizados;
- revisão de código;
- documentação;
- segurança verificada;
- critérios de aceite atendidos;
- pronto para produção.

## 8.17 Pegadinhas de Scrum

- Scrum Master não é gerente tradicional da equipe.
- Product Owner não é comitê.
- Daily não é reunião de prestação de contas ao chefe.
- Sprint Review não é retrospectiva.
- Retrospectiva foca melhoria do processo.
- Backlog é emergente, não documento fixo.
- Scrum não define cargos como analista ou programador; fala em responsabilidades.

---

# 9. Lean

## 9.1 Conceito geral

Lean é uma abordagem de gestão focada em maximizar valor e reduzir desperdícios. Originou-se em práticas de produção enxuta, mas seus princípios foram aplicados a software, serviços e gestão.

Ideia central:

```text
Entregar mais valor com menos desperdício.
```

## 9.2 Valor

Valor é aquilo que importa para o cliente, usuário ou organização.

Em serviço público, valor pode ser:

- atendimento mais rápido;
- menos burocracia;
- maior confiabilidade;
- melhor acesso;
- redução de erros;
- transparência;
- inclusão.

## 9.3 Desperdício

Desperdício é qualquer atividade que consome recurso sem gerar valor.

Exemplos em TI:

- funcionalidades não usadas;
- retrabalho;
- espera por aprovação;
- filas longas;
- documentação desnecessária;
- transferências excessivas;
- bugs;
- reuniões sem objetivo;
- processos manuais repetitivos.

## 9.4 Princípios Lean aplicados ao software

Conceitos comuns:

- eliminar desperdícios;
- amplificar aprendizado;
- decidir o mais tarde possível com responsabilidade;
- entregar o mais rápido possível;
- empoderar equipes;
- construir qualidade;
- otimizar o todo.

## 9.5 Fluxo de valor

Fluxo de valor é a sequência de atividades necessárias para entregar valor ao usuário.

Exemplo:

```text
Solicitação → Análise → Desenvolvimento → Teste → Homologação → Deploy → Uso
```

## 9.6 Kaizen

Kaizen significa melhoria contínua. Pequenas melhorias constantes podem gerar grande impacto ao longo do tempo.

## 9.7 Lean x Ágil

| Aspecto | Lean | Ágil |
|---|---|---|
| Foco | eliminar desperdício e otimizar fluxo | entregar valor incremental e adaptar |
| Origem | produção enxuta | desenvolvimento de software |
| Ênfase | fluxo, valor e eficiência | colaboração, feedback e mudança |

---

# 10. Kanban

## 10.1 Conceito geral

Kanban é um método de gestão visual de fluxo de trabalho. Ele ajuda equipes a visualizar atividades, limitar trabalho em progresso e melhorar continuamente o fluxo.

## 10.2 Quadro Kanban

Um quadro simples pode ter colunas:

```text
A Fazer → Em Andamento → Em Teste → Concluído
```

Cada cartão representa um item de trabalho.

## 10.3 WIP

WIP significa Work in Progress, ou trabalho em progresso.

Limitar WIP evita que a equipe comece muitas coisas e termine poucas.

Exemplo:

> A coluna “Em Andamento” pode ter limite de 3 itens.

## 10.4 Lead time

Tempo total desde a solicitação até a entrega.

## 10.5 Cycle time

Tempo desde o início efetivo do trabalho até sua conclusão.

## 10.6 Throughput

Quantidade de itens concluídos em determinado período.

## 10.7 Políticas explícitas

Kanban recomenda tornar regras do fluxo visíveis.

Exemplo:

- o que significa “em teste”;
- quando um item pode ir para “concluído”;
- quem pode puxar trabalho;
- limite de WIP.

## 10.8 Sistema puxado

No Kanban, o trabalho é puxado conforme capacidade, não empurrado sem limite para a equipe.

## 10.9 Kanban x Scrum

| Aspecto | Scrum | Kanban |
|---|---|---|
| Cadência | Sprints | fluxo contínuo |
| Papéis | definidos no Scrum | não prescreve papéis |
| Eventos | definidos | não prescreve eventos fixos |
| Mudança | dentro da Sprint tende a ser controlada | fluxo contínuo aceita mudanças |
| Medida | velocidade pode ser usada | lead time, cycle time, throughput |
| Foco | incremento por Sprint | fluxo e WIP |

---

# 11. Gerenciamento de serviços de TI — ITIL v4

## 11.1 Conceito geral

ITIL v4 é um framework de gerenciamento de serviços de TI. Ele orienta organizações a criar, entregar e gerenciar serviços que gerem valor.

O foco central do ITIL v4 é:

```text
co-criação de valor por meio de serviços
```

## 11.2 Serviço

Serviço é um meio de possibilitar co-criação de valor, facilitando resultados que os clientes desejam alcançar sem que precisem gerenciar custos e riscos específicos.

Exemplo:

> Um serviço de autenticação corporativa permite que sistemas validem identidades sem cada sistema precisar criar seu próprio mecanismo.

## 11.3 Valor

Valor é a importância, utilidade ou benefício percebido por stakeholders.

Em TI, valor não é apenas entregar sistema. É permitir resultado.

## 11.4 Utilidade e garantia

**Utilidade:** o serviço é adequado ao propósito? Ele faz o que precisa fazer?

**Garantia:** o serviço é adequado ao uso? Possui disponibilidade, capacidade, segurança e continuidade adequadas?

Exemplo:

Um portal pode ter utilidade porque permite consultar dados, mas não ter garantia se vive indisponível.

## 11.5 Sistema de Valor de Serviço — SVS

O ITIL v4 organiza componentes em um Sistema de Valor de Serviço.

Componentes:

- princípios orientadores;
- governança;
- cadeia de valor de serviço;
- práticas;
- melhoria contínua.

## 11.6 Princípios orientadores

Os princípios orientadores do ITIL v4 são:

1. focar no valor;
2. começar de onde você está;
3. progredir iterativamente com feedback;
4. colaborar e promover visibilidade;
5. pensar e trabalhar holisticamente;
6. manter simples e prático;
7. otimizar e automatizar.

## 11.7 Cadeia de valor de serviço

Atividades da cadeia de valor:

- planejar;
- melhorar;
- engajar;
- desenhar e transicionar;
- obter/construir;
- entregar e suportar.

Essas atividades podem ser combinadas em diferentes fluxos de valor.

## 11.8 Quatro dimensões do gerenciamento de serviços

1. organizações e pessoas;
2. informação e tecnologia;
3. parceiros e fornecedores;
4. fluxos de valor e processos.

Atenção para prova:

> ITIL v4 não trata serviço apenas como tecnologia. Ele considera pessoas, parceiros, processos, informação e valor.

## 11.9 Práticas do ITIL v4

ITIL v4 usa o termo práticas, não apenas processos.

Práticas relevantes:

- gerenciamento de incidentes;
- gerenciamento de problemas;
- habilitação de mudanças;
- central de serviços;
- gerenciamento de nível de serviço;
- gerenciamento de requisições de serviço;
- gerenciamento de configuração de serviço;
- gerenciamento de ativos de TI;
- gerenciamento de disponibilidade;
- gerenciamento de capacidade e desempenho;
- gerenciamento de continuidade;
- gerenciamento de segurança da informação;
- monitoramento e gerenciamento de eventos.

## 11.10 Incidente

Incidente é interrupção não planejada ou redução da qualidade de um serviço.

Exemplo:

> sistema fora do ar.

Objetivo:
- restaurar o serviço o mais rápido possível.

## 11.11 Problema

Problema é causa real ou potencial de um ou mais incidentes.

Exemplo:

> falha recorrente causada por vazamento de memória.

Objetivo:
- identificar causa raiz e evitar recorrência.

## 11.12 Erro conhecido

Erro conhecido é problema que possui causa identificada e solução de contorno ou definitiva documentada.

## 11.13 Requisição de serviço

Solicitação padrão do usuário.

Exemplos:

- criar conta;
- solicitar acesso;
- pedir instalação de software;
- solicitar relatório;
- resetar senha.

## 11.14 Mudança

Mudança é adição, modificação ou remoção de qualquer coisa que possa afetar serviços de TI.

No ITIL v4, fala-se em **habilitação de mudanças**.

Tipos comuns:

- padrão;
- normal;
- emergencial.

## 11.15 SLA

Service Level Agreement é acordo de nível de serviço.

Define metas como:

- disponibilidade;
- tempo de resposta;
- tempo de resolução;
- capacidade;
- suporte.

## 11.16 Melhoria contínua

Prática permanente de avaliar e melhorar serviços, processos, produtos e desempenho.

---

# 12. Governança de TI — COBIT 2019

## 12.1 Conceito geral

COBIT 2019 é um framework de governança e gestão de informação e tecnologia empresarial. Ele ajuda organizações a alinhar TI aos objetivos corporativos, gerar valor, gerenciar riscos e otimizar recursos.

COBIT é muito cobrado em concursos por separar claramente:

```text
governança x gestão
```

## 12.2 Objetivo do COBIT

COBIT busca apoiar a criação de valor a partir da informação e tecnologia.

Valor envolve equilíbrio entre:

- realização de benefícios;
- otimização de riscos;
- otimização de recursos.

## 12.3 Governança x gestão no COBIT

**Governança** garante que necessidades, condições e opções das partes interessadas sejam avaliadas para determinar objetivos equilibrados. Direciona por priorização e decisão. Monitora desempenho, conformidade e progresso.

**Gestão** planeja, constrói, executa e monitora atividades alinhadas à direção estabelecida pela governança.

## 12.4 Domínio de governança

No COBIT, o domínio de governança é:

```text
EDM — Evaluate, Direct and Monitor
```

Traduzido como:

- avaliar;
- direcionar;
- monitorar.

## 12.5 Domínios de gestão

Domínios de gestão:

- APO — Align, Plan and Organize;
- BAI — Build, Acquire and Implement;
- DSS — Deliver, Service and Support;
- MEA — Monitor, Evaluate and Assess.

## 12.6 Os cinco domínios

| Domínio | Foco |
|---|---|
| EDM | avaliar, direcionar e monitorar |
| APO | alinhar, planejar e organizar |
| BAI | construir, adquirir e implementar |
| DSS | entregar, servir e suportar |
| MEA | monitorar, avaliar e analisar |

## 12.7 Objetivos de governança e gestão

O COBIT 2019 apresenta objetivos organizados nos domínios. O modelo possui 40 objetivos de governança e gestão.

Exemplos conceituais:

- garantir definição e manutenção do framework de governança;
- gerenciar estratégia;
- gerenciar riscos;
- gerenciar segurança;
- gerenciar programas;
- gerenciar mudanças;
- gerenciar operações;
- gerenciar problemas;
- monitorar desempenho e conformidade.

## 12.8 Componentes do sistema de governança

COBIT trabalha com componentes que ajudam a construir o sistema de governança.

Exemplos:

- processos;
- estruturas organizacionais;
- princípios, políticas e frameworks;
- informação;
- cultura, ética e comportamento;
- pessoas, habilidades e competências;
- serviços, infraestrutura e aplicações.

## 12.9 Fatores de desenho

Fatores de desenho ajudam a adaptar o sistema de governança à organização.

Exemplos:

- estratégia corporativa;
- objetivos corporativos;
- perfil de risco;
- problemas relacionados a I&T;
- ameaças;
- requisitos de conformidade;
- papel da TI;
- modelo de sourcing;
- métodos de implementação;
- estratégia de adoção tecnológica;
- tamanho da organização.

## 12.10 COBIT x ITIL

| Aspecto | COBIT | ITIL |
|---|---|---|
| Foco | governança e gestão de I&T | gerenciamento de serviços de TI |
| Pergunta | estamos direcionando e controlando TI corretamente? | estamos entregando e suportando serviços com valor? |
| Nível | estratégico/tático | tático/operacional |
| Uso | governança, controles, objetivos | práticas de serviço |
| Relação | define o que deve ser governado | orienta como gerenciar serviços |

Eles são complementares.

---

# 13. Gestão de processos

## 13.1 Conceito geral

Processo é um conjunto de atividades relacionadas que transforma entradas em saídas, gerando valor para um cliente ou usuário.

Exemplo:

```text
Entrada: solicitação do cidadão
Atividades: registrar, analisar, validar, decidir, comunicar
Saída: solicitação concluída
```

## 13.2 Elementos de um processo

- entrada;
- atividades;
- saída;
- responsável;
- cliente;
- fornecedores;
- regras;
- sistemas;
- indicadores;
- riscos;
- controles.

## 13.3 Processo x projeto

| Aspecto | Processo | Projeto |
|---|---|---|
| Natureza | contínuo/repetitivo | temporário |
| Resultado | recorrente | único |
| Foco | operação e fluxo | mudança/entrega |
| Exemplo | atendimento de chamado | implantar sistema de atendimento |

## 13.4 Processo x procedimento

Processo mostra fluxo amplo de atividades.  
Procedimento descreve como executar uma atividade específica.

Exemplo:

- processo: gestão de incidentes;
- procedimento: como registrar incidente crítico no sistema.

## 13.5 BPM

Business Process Management é a disciplina de gerenciamento de processos de negócio.

Ciclo típico:

1. identificar;
2. modelar;
3. analisar;
4. redesenhar;
5. implementar;
6. monitorar;
7. melhorar.

## 13.6 AS IS e TO BE

**AS IS** é o modelo do processo atual. Responde: como o processo funciona hoje?

**TO BE** é o modelo futuro desejado. Responde: como o processo deve funcionar após melhorias?

## 13.7 Indicadores de processo

Exemplos:

- tempo de ciclo;
- taxa de retrabalho;
- custo por execução;
- volume;
- backlog;
- percentual de conformidade;
- satisfação do usuário;
- taxa de erro.

---

# 14. BPMN

## 14.1 Conceito geral

BPMN significa Business Process Model and Notation. É uma notação padronizada para modelagem de processos de negócio.

Seu objetivo é permitir que processos sejam representados graficamente de forma compreensível por analistas, gestores, desenvolvedores e demais interessados.

## 14.2 Elementos principais

Os principais elementos de BPMN são:

- eventos;
- atividades;
- gateways;
- fluxos de sequência;
- pools;
- lanes;
- artefatos;
- objetos de dados;
- mensagens.

## 14.3 Evento

Evento representa algo que acontece durante o processo.

Tipos básicos:

- evento de início;
- evento intermediário;
- evento de fim.

## 14.4 Atividade

Atividade representa trabalho realizado.

Tipos comuns:

- tarefa;
- subprocesso.

Exemplos:

- analisar solicitação;
- validar documentos;
- enviar notificação;
- aprovar cadastro.

## 14.5 Gateway

Gateway controla divergência e convergência de fluxos.

### Gateway exclusivo — XOR

Apenas um caminho é seguido.

Exemplo:

> documento válido?  
> sim → aprovar  
> não → solicitar correção

### Gateway paralelo — AND

Caminhos são executados em paralelo.

Exemplo:

> verificar cadastro e consultar histórico ao mesmo tempo.

### Gateway inclusivo — OR

Um ou mais caminhos podem ser seguidos.

Exemplo:

> dependendo do caso, solicitar documento A, documento B ou ambos.

## 14.6 Fluxo de sequência

Indica ordem das atividades dentro de um mesmo processo/pool.

## 14.7 Fluxo de mensagem

Representa comunicação entre participantes diferentes.

Exemplo:

> cidadão envia documento para órgão.

## 14.8 Pool

Representa participante do processo.

Exemplos:

- cidadão;
- órgão público;
- sistema externo.

## 14.9 Lane

Divide responsabilidades dentro de uma pool.

Exemplos:

- atendimento;
- análise técnica;
- gestor;
- sistema.

## 14.10 Objeto de dados

Representa informação usada ou produzida.

Exemplo:

- formulário;
- documento;
- relatório;
- cadastro.

## 14.11 Exemplo de processo BPMN em texto

```text
Início: solicitação recebida
→ Registrar solicitação
→ Validar documentos
→ Gateway: documentos válidos?
   → Sim: analisar solicitação
      → aprovar ou negar
      → comunicar cidadão
      → fim
   → Não: solicitar correção
      → aguardar envio
      → validar documentos
```

## 14.12 Erros comuns em BPMN

- usar gateway sem condição clara;
- confundir fluxo de sequência com fluxo de mensagem;
- misturar responsabilidades sem lanes;
- criar processo sem evento de início ou fim;
- modelar exceções sem clareza;
- detalhar demais em um único diagrama;
- não indicar responsável pela atividade.

---

# 15. Relação entre projetos, serviços, governança e processos

## 15.1 Visão integrada

Esses temas não são isolados.

- Projetos criam ou modificam produtos e serviços.
- Serviços entregam valor continuamente.
- Processos organizam atividades repetitivas.
- Governança define direção, prioridades e controles.
- Gestão executa, monitora e melhora.

## 15.2 Exemplo integrado

Cenário:

> A organização quer criar novo serviço digital para cidadãos.

Governança:

- avalia alinhamento estratégico;
- prioriza investimento;
- define riscos aceitáveis;
- monitora resultados.

Projeto:

- desenvolve e implanta o serviço.

Processos:

- definem atendimento, suporte, mudança e operação.

ITIL:

- orienta gerenciamento do serviço após implantação.

COBIT:

- orienta governança e gestão de I&T.

BPMN:

- modela processos de atendimento e backoffice.

Scrum/Kanban:

- apoiam desenvolvimento e fluxo de trabalho.

## 15.3 Valor público

No setor público, valor não é apenas lucro. Pode ser:

- acesso ao serviço;
- redução de filas;
- transparência;
- inclusão;
- segurança;
- confiabilidade;
- eficiência;
- melhoria da política pública;
- satisfação do cidadão.

---

# 16. Indicadores e medição de desempenho

## 16.1 Conceito geral

Medição de desempenho permite acompanhar se processos, projetos e serviços estão atingindo objetivos.

## 16.2 Indicadores de projeto

Exemplos:

- prazo;
- custo;
- escopo entregue;
- qualidade;
- riscos abertos;
- satisfação dos stakeholders;
- defeitos;
- valor entregue.

## 16.3 Indicadores ágeis

Exemplos:

- velocidade;
- burndown;
- burnup;
- lead time;
- cycle time;
- throughput;
- defeitos por Sprint.

## 16.4 Indicadores de serviço

Exemplos:

- disponibilidade;
- tempo médio de atendimento;
- tempo médio de resolução;
- taxa de incidentes recorrentes;
- cumprimento de SLA;
- satisfação do usuário;
- volume de chamados.

## 16.5 Indicadores de processo

Exemplos:

- tempo de ciclo;
- retrabalho;
- backlog;
- conformidade;
- produtividade;
- custo por execução;
- taxa de erro.

## 16.6 Indicadores de governança

Exemplos:

- alinhamento estratégico;
- benefícios realizados;
- riscos críticos;
- conformidade;
- maturidade/capacidade;
- otimização de recursos;
- desempenho dos objetivos.

---

# 17. Gestão de mudanças organizacionais

## 17.1 Conceito geral

Mudanças em TI frequentemente impactam pessoas, processos, cultura e rotinas. Gestão de mudanças organizacionais busca preparar a organização para adotar novas soluções.

Não confundir com mudança de ITIL, que trata de alteração em serviço ou item de configuração. Aqui o foco é mudança humana e organizacional.

## 17.2 Desafios

- resistência;
- falta de comunicação;
- treinamento insuficiente;
- medo de perda de controle;
- processos antigos;
- baixa adesão;
- falta de patrocínio.

## 17.3 Boas práticas

- comunicação clara;
- envolvimento dos usuários;
- patrocínio da liderança;
- treinamento;
- suporte pós-implantação;
- gestão de expectativas;
- medição de adoção;
- escuta ativa.

---

# 18. Pegadinhas frequentes da FGV

## 18.1 Projetos

- Projeto é temporário; operação é contínua.
- Programa não é simplesmente projeto grande.
- Portfólio está ligado à estratégia.
- Escopo, prazo e custo são restrições, mas qualidade e riscos também importam.
- Stakeholder pode apoiar ou resistir ao projeto.

## 18.2 Abordagens

- Ágil não significa ausência de planejamento.
- Tradicional não significa errado.
- Híbrido combina práticas.
- Scrum não é sinônimo de qualquer agilidade.
- Kanban não exige Sprints.
- Lean busca valor e redução de desperdício.

## 18.3 Scrum

- Product Owner maximiza valor.
- Scrum Master facilita Scrum.
- Developers constroem incremento.
- Daily é dos Developers.
- Sprint Review inspeciona incremento.
- Retrospective melhora processo.
- Product Backlog é emergente.
- Definition of Done define pronto.

## 18.4 ITIL

- Incidente é interrupção ou redução da qualidade.
- Problema é causa de um ou mais incidentes.
- Requisição é solicitação padrão.
- Mudança pode afetar serviço.
- SLA é acordo de nível de serviço.
- ITIL foca co-criação de valor.

## 18.5 COBIT

- COBIT não é apenas auditoria.
- COBIT separa governança e gestão.
- EDM é governança.
- APO, BAI, DSS e MEA são gestão.
- COBIT e ITIL são complementares.

## 18.6 BPMN

- Evento é algo que acontece.
- Atividade é trabalho.
- Gateway decide ou sincroniza fluxos.
- Pool representa participante.
- Lane representa responsabilidade interna.
- Fluxo de sequência não deve atravessar pools; comunicação entre pools usa fluxo de mensagem.

---

# 19. Roteiro de estudo da disciplina

## Semana 1 — Projetos e abordagens

Estude:

- projeto;
- operação;
- programa;
- portfólio;
- abordagem tradicional;
- abordagem ágil;
- abordagem híbrida;
- grupos de processos;
- áreas de conhecimento;
- riscos.

Prática:

- classificar exemplos em projeto, programa, portfólio ou operação;
- comparar abordagens.

## Semana 2 — Scrum, Lean e Kanban

Estude:

- Scrum Team;
- eventos;
- artefatos;
- compromissos;
- valores;
- Lean;
- desperdícios;
- Kanban;
- WIP;
- lead time e cycle time.

Prática:

- montar quadro comparativo Scrum x Kanban;
- revisar papéis e eventos.

## Semana 3 — ITIL v4

Estude:

- serviço;
- valor;
- utilidade e garantia;
- SVS;
- princípios orientadores;
- cadeia de valor;
- quatro dimensões;
- práticas;
- incidente, problema, requisição e mudança;
- SLA.

Prática:

- resolver cenários de service desk;
- diferenciar incidente e problema.

## Semana 4 — COBIT 2019 e BPMN

Estude:

- governança x gestão;
- objetivos do COBIT;
- EDM, APO, BAI, DSS e MEA;
- componentes;
- fatores de desenho;
- BPM;
- AS IS e TO BE;
- elementos BPMN.

Prática:

- classificar domínios COBIT;
- interpretar diagramas BPMN simples.

---

# 20. Resumo de revisão rápida

## Projetos

- Projeto é temporário e entrega resultado único.
- Operação é contínua e repetitiva.
- Programa reúne projetos relacionados.
- Portfólio prioriza iniciativas alinhadas à estratégia.

## Abordagens

- Tradicional: planejamento preditivo.
- Ágil: entregas incrementais e adaptação.
- Híbrida: combina práticas.

## Grupos de processos

- iniciação;
- planejamento;
- execução;
- monitoramento e controle;
- encerramento.

## Scrum

- Product Owner maximiza valor.
- Scrum Master facilita.
- Developers constroem incremento.
- Eventos: Sprint, Planning, Daily, Review, Retrospective.
- Artefatos: Product Backlog, Sprint Backlog, Increment.
- Compromissos: Product Goal, Sprint Goal, Definition of Done.

## Lean e Kanban

- Lean elimina desperdícios e maximiza valor.
- Kanban visualiza fluxo.
- WIP limita trabalho em andamento.
- Lead time mede da solicitação à entrega.
- Cycle time mede do início ao fim do trabalho.

## ITIL v4

- Foco em co-criação de valor por serviços.
- SVS inclui princípios, governança, cadeia de valor, práticas e melhoria contínua.
- Quatro dimensões: pessoas, tecnologia, parceiros e fluxos/processos.
- Incidente restaura serviço.
- Problema trata causa raiz.
- Requisição é solicitação padrão.
- Mudança altera serviço ou componente.

## COBIT 2019

- Foco em governança e gestão de I&T.
- Governança: avaliar, direcionar e monitorar.
- Gestão: planejar, construir, entregar e monitorar.
- Domínios: EDM, APO, BAI, DSS, MEA.
- Valor: benefícios, riscos e recursos.

## BPMN

- Evento: algo acontece.
- Atividade: trabalho.
- Gateway: decisão/sincronização.
- Pool: participante.
- Lane: responsabilidade.
- Fluxo de sequência: ordem interna.
- Fluxo de mensagem: comunicação entre participantes.

---

# 21. Exercícios comentados

## Questão 1

Projeto é melhor definido como:

A) atividade contínua e repetitiva sem prazo definido.  
B) esforço temporário para criar produto, serviço ou resultado único.  
C) rotina permanente de atendimento.  
D) operação sem objetivo específico.  
E) processo executado indefinidamente.

**Gabarito: B.**

Comentário: projeto é temporário e produz resultado único.

---

## Questão 2

A diferença correta entre projeto e operação é:

A) projeto é contínuo; operação é temporária.  
B) projeto entrega resultado único; operação é contínua e repetitiva.  
C) ambos são sempre idênticos.  
D) operação nunca usa recursos.  
E) projeto não possui partes interessadas.

**Gabarito: B.**

Comentário: projeto tem início e fim; operação sustenta atividades contínuas.

---

## Questão 3

Programa é:

A) conjunto de projetos relacionados gerenciados de forma coordenada.  
B) apenas um projeto pequeno.  
C) sinônimo de operação diária.  
D) lista de tarefas pessoais.  
E) exclusivamente código-fonte.

**Gabarito: A.**

Comentário: programa coordena projetos relacionados para obter benefícios integrados.

---

## Questão 4

Portfólio está mais associado a:

A) priorização estratégica de projetos, programas e operações.  
B) tarefa diária de suporte.  
C) reunião Daily Scrum.  
D) diagrama BPMN específico.  
E) incidente de TI.

**Gabarito: A.**

Comentário: portfólio tem foco estratégico e de priorização.

---

## Questão 5

A abordagem tradicional é mais adequada quando:

A) requisitos são altamente incertos e mudam diariamente.  
B) não há objetivo definido.  
C) requisitos são relativamente estáveis e previsíveis.  
D) a equipe não deseja planejar.  
E) não há restrição de prazo.

**Gabarito: C.**

Comentário: abordagem preditiva funciona melhor com escopo mais conhecido e estável.

---

## Questão 6

Uma abordagem híbrida:

A) proíbe práticas ágeis.  
B) combina elementos tradicionais e ágeis.  
C) elimina governança.  
D) impede entregas incrementais.  
E) dispensa planejamento.

**Gabarito: B.**

Comentário: híbrida combina governança, marcos formais e práticas adaptativas.

---

## Questão 7

O grupo de processos que formaliza o início de um projeto é:

A) iniciação.  
B) execução.  
C) encerramento.  
D) monitoramento.  
E) controle.

**Gabarito: A.**

Comentário: iniciação autoriza formalmente o projeto ou fase.

---

## Questão 8

A área de conhecimento responsável por identificar, analisar e responder a eventos incertos é:

A) comunicações.  
B) riscos.  
C) aquisições.  
D) qualidade.  
E) cronograma.

**Gabarito: B.**

Comentário: gestão de riscos trata incertezas positivas e negativas.

---

## Questão 9

No Scrum, o responsável por maximizar o valor do produto é:

A) Product Owner.  
B) Scrum Master.  
C) gerente funcional.  
D) auditor externo.  
E) usuário final apenas.

**Gabarito: A.**

Comentário: o Product Owner maximiza valor e gerencia o Product Backlog.

---

## Questão 10

No Scrum, o Scrum Master:

A) é chefe hierárquico dos Developers.  
B) facilita o uso do Scrum e ajuda a remover impedimentos.  
C) decide sozinho todos os requisitos.  
D) substitui o Product Owner.  
E) aprova orçamento corporativo.

**Gabarito: B.**

Comentário: Scrum Master facilita, orienta e ajuda a equipe e organização a aplicar Scrum.

---

## Questão 11

A Daily Scrum é um evento voltado principalmente para:

A) os Developers inspecionarem progresso e adaptarem plano da Sprint.  
B) apresentação formal à diretoria.  
C) encerramento contratual.  
D) auditoria financeira.  
E) aprovação do portfólio.

**Gabarito: A.**

Comentário: Daily é evento dos Developers, não reunião de status para gerente.

---

## Questão 12

O compromisso associado ao Increment no Scrum é:

A) Product Goal.  
B) Sprint Goal.  
C) Definition of Done.  
D) WIP.  
E) SLA.

**Gabarito: C.**

Comentário: Increment tem como compromisso a Definition of Done.

---

## Questão 13

Lean busca principalmente:

A) maximizar valor e reduzir desperdícios.  
B) aumentar filas e retrabalho.  
C) eliminar feedback.  
D) impedir melhoria contínua.  
E) proibir automação.

**Gabarito: A.**

Comentário: Lean foca valor, fluxo e redução de desperdícios.

---

## Questão 14

No Kanban, WIP significa:

A) trabalho em progresso.  
B) produto final entregue.  
C) falha crítica.  
D) plano de projeto.  
E) gateway paralelo.

**Gabarito: A.**

Comentário: WIP é Work in Progress.

---

## Questão 15

A principal finalidade de limitar WIP no Kanban é:

A) iniciar mais tarefas simultaneamente.  
B) melhorar fluxo e evitar excesso de trabalho iniciado.  
C) impedir conclusão de itens.  
D) substituir todos os testes.  
E) eliminar priorização.

**Gabarito: B.**

Comentário: limitar WIP ajuda a terminar trabalho e reduzir gargalos.

---

## Questão 16

No ITIL v4, serviço é um meio de:

A) co-criar valor, facilitando resultados desejados pelos clientes.  
B) criar apenas documentação técnica.  
C) eliminar usuários.  
D) impedir governança.  
E) substituir todos os processos.

**Gabarito: A.**

Comentário: ITIL v4 centra-se em serviço e co-criação de valor.

---

## Questão 17

No ITIL, incidente é:

A) causa raiz de falhas recorrentes.  
B) interrupção não planejada ou redução da qualidade de serviço.  
C) solicitação padrão de usuário.  
D) mudança pré-aprovada.  
E) indicador financeiro.

**Gabarito: B.**

Comentário: incidente afeta a operação do serviço e deve ser restaurado rapidamente.

---

## Questão 18

Problema, no ITIL, é:

A) causa real ou potencial de um ou mais incidentes.  
B) qualquer solicitação padrão.  
C) acordo de nível de serviço.  
D) reunião de projeto.  
E) documento BPMN.

**Gabarito: A.**

Comentário: problema trata causa, não apenas restauração imediata.

---

## Questão 19

Uma requisição de serviço é:

A) solicitação padrão do usuário.  
B) incidente crítico sempre.  
C) causa raiz desconhecida.  
D) risco estratégico.  
E) programa de projetos.

**Gabarito: A.**

Comentário: exemplos incluem reset de senha, solicitação de acesso ou instalação padrão.

---

## Questão 20

SLA significa:

A) acordo de nível de serviço.  
B) análise de código estático.  
C) linguagem de automação.  
D) evento de início BPMN.  
E) backlog da Sprint.

**Gabarito: A.**

Comentário: SLA define metas e compromissos de serviço.

---

## Questão 21

No COBIT 2019, o domínio EDM está relacionado a:

A) avaliar, direcionar e monitorar.  
B) construir, adquirir e implementar apenas.  
C) entregar e suportar apenas.  
D) modelar processos BPMN.  
E) criar Sprints.

**Gabarito: A.**

Comentário: EDM é o domínio de governança.

---

## Questão 22

Os domínios de gestão do COBIT incluem:

A) APO, BAI, DSS e MEA.  
B) apenas EDM.  
C) Sprint, Review e Daily.  
D) Incidente, Problema e Requisição.  
E) Pool, Lane e Gateway.

**Gabarito: A.**

Comentário: EDM é governança; APO, BAI, DSS e MEA são gestão.

---

## Questão 23

COBIT e ITIL devem ser vistos como:

A) frameworks incompatíveis.  
B) complementares, com COBIT voltado a governança/gestão de I&T e ITIL a serviços.  
C) idênticos em todos os aspectos.  
D) exclusivos de desenvolvimento frontend.  
E) substitutos da gestão de projetos.

**Gabarito: B.**

Comentário: COBIT e ITIL se complementam em níveis e focos diferentes.

---

## Questão 24

Em BPMN, uma atividade representa:

A) trabalho executado no processo.  
B) decisão de fluxo apenas.  
C) participante externo.  
D) comunicação entre pools apenas.  
E) métrica de serviço.

**Gabarito: A.**

Comentário: atividade é tarefa ou subprocesso.

---

## Questão 25

Em BPMN, um gateway exclusivo indica:

A) apenas um caminho escolhido entre alternativas.  
B) execução obrigatória de todos os caminhos.  
C) participante do processo.  
D) documento anexado.  
E) evento de fim.

**Gabarito: A.**

Comentário: gateway exclusivo, ou XOR, seleciona um caminho.

---

## Questão 26

Em BPMN, pool representa:

A) participante do processo.  
B) atividade simples.  
C) indicador de desempenho.  
D) requisito funcional.  
E) backlog de produto.

**Gabarito: A.**

Comentário: pool representa participante, como órgão, cidadão ou sistema externo.

---

## Questão 27

AS IS, em gestão de processos, representa:

A) processo atual.  
B) processo futuro desejado.  
C) Sprint concluída.  
D) risco residual.  
E) SLA rompido.

**Gabarito: A.**

Comentário: AS IS é o estado atual do processo.

---

## Questão 28

TO BE representa:

A) processo futuro desejado.  
B) processo atual.  
C) incidente restaurado.  
D) custo planejado.  
E) evento intermediário.

**Gabarito: A.**

Comentário: TO BE modela o processo proposto após melhorias.

---

## Questão 29

Lead time mede:

A) tempo total da solicitação até a entrega.  
B) apenas tempo de reunião diária.  
C) custo do projeto.  
D) número de usuários.  
E) quantidade de pools BPMN.

**Gabarito: A.**

Comentário: lead time considera o fluxo desde a demanda até a entrega.

---

## Questão 30

A alternativa mais correta sobre governança de TI é:

A) trata apenas da configuração de servidores.  
B) busca alinhar TI à estratégia, gerar valor, gerir riscos e otimizar recursos.  
C) substitui todo gerenciamento de serviços.  
D) elimina medição de desempenho.  
E) é responsabilidade exclusiva de programadores.

**Gabarito: B.**

Comentário: governança de TI direciona, avalia e monitora a TI para gerar valor organizacional.

---

# 22. Lista de pontos que merecem revisão constante

1. Gestão x governança.
2. Eficiência x eficácia x efetividade.
3. Projeto x operação.
4. Projeto x programa x portfólio.
5. Abordagem tradicional x ágil x híbrida.
6. Grupos de processos.
7. Áreas de conhecimento.
8. Gestão de riscos.
9. Respostas a riscos negativos e positivos.
10. Scrum Team.
11. Eventos do Scrum.
12. Artefatos e compromissos do Scrum.
13. Definition of Done.
14. Lean e desperdícios.
15. Kanban, WIP, lead time e cycle time.
16. ITIL v4: serviço, valor, utilidade e garantia.
17. SVS e cadeia de valor de serviço.
18. Quatro dimensões do ITIL.
19. Incidente x problema x requisição x mudança.
20. SLA.
21. COBIT 2019: EDM, APO, BAI, DSS, MEA.
22. Governança x gestão no COBIT.
23. Componentes do sistema de governança.
24. BPM, AS IS e TO BE.
25. BPMN: eventos, atividades, gateways, pools e lanes.

---

# 23. Método de revisão ativa

Use fichas curtas para não misturar frameworks.

## Modelo 1 — Projeto

**Tema:** projeto  
**Conceito:** esforço temporário para resultado único  
**Pegadinha:** confundir com operação contínua  
**Exemplo:** implantação de novo portal

## Modelo 2 — Scrum

**Tema:** Sprint Review  
**Conceito:** inspeciona incremento e adapta Product Backlog  
**Pegadinha:** confundir com retrospectiva  
**Exemplo:** demonstrar incremento a stakeholders

## Modelo 3 — ITIL

**Tema:** incidente x problema  
**Conceito:** incidente é interrupção; problema é causa  
**Pegadinha:** tratar todo incidente como problema  
**Exemplo:** sistema caiu; causa raiz é falha de memória

## Modelo 4 — COBIT

**Tema:** EDM  
**Conceito:** avaliar, direcionar e monitorar  
**Pegadinha:** confundir domínio de governança com gestão  
**Exemplo:** alta direção monitora riscos e valor de TI

## Modelo 5 — BPMN

**Tema:** gateway exclusivo  
**Conceito:** escolhe apenas um caminho  
**Pegadinha:** confundir com gateway paralelo  
**Exemplo:** documentos válidos? sim ou não

---

# 24. Fontes-base para aprofundamento

Consulte preferencialmente fontes oficiais:

- Scrum Guide: https://scrumguides.org/
- ITIL / PeopleCert: https://www.peoplecert.org/
- ISACA COBIT: https://www.isaca.org/resources/cobit
- OMG BPMN: https://www.omg.org/spec/BPMN/
- BPMN.org: https://www.bpmn.org/
- Materiais oficiais de gerenciamento de projetos e governança utilizados em concursos.
- Guias internos e boas práticas de gestão de serviços, projetos, riscos e processos.

---

# 25. Conclusão da disciplina

Gestão e Governança de Tecnologia da Informação conecta a tecnologia aos objetivos institucionais. Para a DATAPREV, essa disciplina é essencial porque sistemas públicos precisam ser desenvolvidos, mantidos e governados com foco em valor, continuidade, segurança, eficiência, riscos, transparência e qualidade.

A FGV tende a cobrar diferenças conceituais e aplicação prática. O candidato deve dominar projeto, programa, portfólio, abordagens tradicional/ágil/híbrida, Scrum, Lean, Kanban, ITIL v4, COBIT 2019 e BPMN. O estudo deve ser feito com quadros comparativos, exemplos e resolução de questões.

Com esta disciplina, o conteúdo programático enviado para o Perfil 3 fica concluído em formato de materiais separados por disciplina.

---

## Encerramento do conjunto de disciplinas

Com este arquivo, foram produzidos materiais para:

1. Língua Portuguesa.  
2. Língua Inglesa.  
3. Raciocínio Lógico.  
4. Atualidades e Inteligência Artificial.  
5. Legislação acerca de Segurança da Informação e Proteção de Dados.  
6. Desenvolvimento de Sistemas.  
7. Inteligência de Negócios / Business Intelligence.  
8. Segurança da Informação.  
9. Banco de Dados.  
10. Gestão e Governança de Tecnologia da Informação.
