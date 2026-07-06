# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Inteligência de Negócios (Business Intelligence)
### Versão ampliada com conceituação teórica, comparativos, aplicações e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Inteligência de Negócios (Business Intelligence)  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Inteligência de Negócios**, também conhecida como **Business Intelligence (BI)**, trata do uso de dados para apoiar decisões. Em organizações públicas e privadas, BI permite transformar dados brutos em informações úteis, indicadores, painéis, relatórios, análises históricas e subsídios para gestão.

No edital da DATAPREV, a disciplina contempla:

1. Conceitos, fundamentos, características, técnicas e métodos de BI.  
2. Sistemas de suporte à decisão e gestão de conteúdo.  
3. Arquitetura e aplicações de Data Warehouse com ETL e OLAP.  
4. Definições e conceitos de Data Warehouse e Data Mining.  
5. Visualização de dados: bancos de dados individuais e cubos.  
6. Mapeamento das fontes de dados: técnicas para coleta de dados.  
7. Arquitetura de Business Intelligence.

Para o Perfil 3 — Desenvolvimento de Software, essa matéria se conecta diretamente a banco de dados, integração de sistemas, análise de dados, qualidade da informação, dashboards, arquitetura de dados, ETL/ELT, APIs, Data Lakes, Big Data e tomada de decisão.

A FGV costuma cobrar BI de forma conceitual, explorando diferenças entre termos próximos, como:

- dado x informação x conhecimento;
- OLTP x OLAP;
- Data Warehouse x Data Mart;
- ETL x ELT;
- Data Warehouse x Data Lake;
- BI x Data Mining;
- relatório x dashboard;
- métrica x indicador;
- fato x dimensão;
- granularidade x agregação;
- cubo OLAP x banco transacional.

Este material foi organizado para fornecer base conceitual, exemplos práticos e revisão direcionada.

---

# 1. Como estudar Business Intelligence para a FGV

## 1.1 Conceito geral

Business Intelligence é o conjunto de conceitos, processos, tecnologias e práticas usados para coletar, organizar, integrar, analisar e apresentar dados com o objetivo de apoiar a tomada de decisão.

Em vez de tomar decisões apenas com base em intuição, gestores e analistas usam BI para responder perguntas como:

- Quantos atendimentos foram realizados?
- Qual região teve maior demanda?
- Qual serviço apresenta maior tempo médio de resposta?
- Qual indicador piorou no último trimestre?
- Onde estão os gargalos?
- Quais padrões aparecem nos dados históricos?
- Como determinada política pública evoluiu ao longo do tempo?

No setor público, BI contribui para transparência, planejamento, controle, eficiência e avaliação de políticas públicas.

## 1.2 Como a FGV costuma cobrar

A FGV tende a cobrar:

- conceitos básicos;
- diferenças entre tecnologias;
- arquitetura de BI;
- etapas de ETL;
- características de Data Warehouse;
- modelagem dimensional;
- OLAP;
- cubos;
- sistemas de apoio à decisão;
- Data Mining;
- indicadores;
- visualização de dados;
- fontes de dados;
- qualidade de dados.

A banca pode apresentar um cenário e perguntar qual solução é mais adequada.

Exemplo:

> Uma organização deseja consolidar dados históricos de diferentes sistemas transacionais para análise gerencial e geração de indicadores.

Solução esperada:

- Data Warehouse;
- ETL/ELT;
- modelagem dimensional;
- OLAP;
- dashboards.

## 1.3 Relação com a DATAPREV

A DATAPREV atua com grandes volumes de dados e sistemas ligados a políticas públicas. BI é relevante para:

- acompanhamento de serviços;
- análise de desempenho;
- controle de filas;
- monitoramento de indicadores;
- auditoria;
- combate a fraudes;
- planejamento de capacidade;
- avaliação de políticas sociais;
- transparência;
- apoio à gestão pública.

Em sistemas públicos, BI deve ser pensado junto com segurança, privacidade, qualidade de dados, governança e proteção de dados pessoais.

---

# 2. Dado, informação, conhecimento e decisão

## 2.1 Dado

Dado é um registro bruto, ainda sem interpretação suficiente para apoiar uma decisão.

Exemplos:

```text
120
2026-07-05
Natal/RN
Atendimento concluído
CPF cadastrado
```

Sozinho, um dado pode ter pouco significado.

## 2.2 Informação

Informação é dado organizado e contextualizado.

Exemplo:

> Foram concluídos 120 atendimentos em Natal/RN no dia 5 de julho de 2026.

Agora o dado ganhou contexto: quantidade, local, data e evento.

## 2.3 Conhecimento

Conhecimento surge quando informações são analisadas e compreendidas, permitindo identificar padrões, causas ou implicações.

Exemplo:

> A quantidade de atendimentos em Natal/RN aumentou 30% após a implantação do novo canal digital.

Aqui já há comparação e interpretação.

## 2.4 Decisão

Decisão é a ação tomada com base em informação e conhecimento.

Exemplo:

> Ampliar a equipe de atendimento digital em horários de pico.

## 2.5 Cadeia de valor dos dados

A cadeia pode ser representada assim:

```text
Dado → Informação → Conhecimento → Decisão → Ação → Resultado
```

BI atua principalmente na transformação de dados em informação e conhecimento para apoiar decisões.

---

# 3. Conceitos e fundamentos de Business Intelligence

## 3.1 Conceito de BI

Business Intelligence é um conjunto de metodologias, processos, arquiteturas e tecnologias que transformam dados em informações úteis para tomada de decisão.

BI não é apenas uma ferramenta de dashboard. É um ecossistema que envolve:

- fontes de dados;
- coleta;
- integração;
- tratamento;
- armazenamento;
- modelagem;
- análise;
- visualização;
- governança;
- distribuição da informação;
- apoio à decisão.

## 3.2 Objetivos do BI

Os principais objetivos são:

- apoiar decisões;
- gerar indicadores;
- consolidar dados;
- identificar tendências;
- monitorar desempenho;
- reduzir incertezas;
- aumentar transparência;
- melhorar planejamento;
- acompanhar metas;
- detectar problemas;
- avaliar resultados.

## 3.3 Características do BI

Um ambiente de BI costuma ter:

- dados integrados;
- dados históricos;
- visão orientada ao negócio;
- consultas analíticas;
- relatórios;
- painéis;
- indicadores;
- mecanismos de exploração;
- dados de múltiplas fontes;
- apoio à decisão gerencial.

## 3.4 BI operacional, tático e estratégico

## BI operacional

Apoia decisões do dia a dia.

Exemplo:

> Quantos chamados estão abertos agora?

## BI tático

Apoia decisões de médio prazo, normalmente por área ou departamento.

Exemplo:

> Qual unidade teve maior aumento de demanda no trimestre?

## BI estratégico

Apoia decisões de longo prazo e planejamento institucional.

Exemplo:

> A política pública atingiu os resultados esperados nos últimos cinco anos?

## 3.5 BI tradicional x Analytics

BI tradicional costuma enfatizar análise descritiva e relatórios estruturados.

Analytics pode envolver análises mais avançadas, preditivas e prescritivas.

Comparativo:

| Aspecto | BI tradicional | Analytics |
|---|---|---|
| Pergunta típica | O que aconteceu? | O que pode acontecer? O que fazer? |
| Foco | relatórios e indicadores | análise avançada |
| Dados | históricos e estruturados | estruturados e não estruturados |
| Técnicas | dashboards, OLAP | estatística, ML, mineração |
| Usuários | gestores e analistas | analistas, cientistas de dados |

---

# 4. Técnicas e métodos de BI

## 4.1 Coleta de dados

Coleta é a obtenção de dados a partir de fontes internas ou externas.

Fontes comuns:

- bancos transacionais;
- arquivos CSV;
- planilhas;
- APIs;
- logs;
- sistemas legados;
- formulários;
- portais;
- sensores;
- sistemas externos;
- bases públicas.

## 4.2 Integração de dados

Integração combina dados de diferentes fontes, formatos e sistemas.

Exemplo:

> Integrar dados de cadastro, atendimento e pagamento para construir visão completa de um cidadão ou serviço.

Desafios:

- padrões diferentes;
- duplicidade;
- inconsistência;
- formatos variados;
- chaves divergentes;
- qualidade ruim;
- dados ausentes.

## 4.3 Tratamento de dados

Tratamento envolve corrigir, padronizar, transformar e preparar dados para análise.

Exemplos:

- remover duplicidades;
- padronizar datas;
- corrigir nomes;
- tratar valores nulos;
- converter tipos;
- validar códigos;
- padronizar unidades;
- filtrar registros inválidos.

## 4.4 Modelagem de dados

Modelagem organiza dados de forma adequada para consulta e análise.

No BI, é comum usar modelagem dimensional, com:

- tabelas fato;
- tabelas dimensão;
- métricas;
- hierarquias;
- granularidade.

## 4.5 Análise de dados

Análise transforma dados em entendimento.

Tipos:

- análise descritiva;
- análise diagnóstica;
- análise preditiva;
- análise prescritiva.

## 4.6 Visualização de dados

Visualização apresenta dados de forma gráfica ou tabular para facilitar interpretação.

Exemplos:

- gráficos de linha;
- gráficos de barras;
- mapas;
- tabelas;
- indicadores;
- dashboards;
- heatmaps;
- séries temporais.

## 4.7 Distribuição da informação

A informação pode ser entregue por:

- relatórios;
- dashboards;
- alertas;
- e-mails;
- portais;
- APIs;
- painéis gerenciais;
- sistemas corporativos.

---

# 5. Sistemas de suporte à decisão

## 5.1 Conceito geral

Sistemas de Suporte à Decisão, ou DSS, são sistemas que auxiliam gestores e analistas na tomada de decisões, especialmente quando há grande volume de dados, múltiplas variáveis ou necessidade de análise comparativa.

Eles não substituem o gestor, mas fornecem informações para melhorar a qualidade da decisão.

## 5.2 Características

Um sistema de suporte à decisão pode oferecer:

- consultas flexíveis;
- relatórios gerenciais;
- simulações;
- análise de cenários;
- indicadores;
- visualizações;
- integração de dados;
- modelos analíticos.

## 5.3 Decisões estruturadas, semiestruturadas e não estruturadas

## Decisões estruturadas

São repetitivas, padronizadas e baseadas em regras claras.

Exemplo:

> Aprovar automaticamente uma solicitação se todos os critérios objetivos forem atendidos.

## Decisões semiestruturadas

Têm parte automatizável, mas exigem julgamento humano.

Exemplo:

> Priorizar atendimentos com base em risco, prazo e impacto social.

## Decisões não estruturadas

São complexas, pouco repetitivas e dependem de análise humana.

Exemplo:

> Definir estratégia nacional de transformação digital.

## 5.4 BI e suporte à decisão

BI é uma base importante para DSS porque fornece dados organizados, indicadores e análises. Um dashboard gerencial pode ser considerado parte de um ambiente de suporte à decisão.

## 5.5 Sistemas de informação gerencial

Sistemas de informação gerencial produzem relatórios e indicadores para gestão.

Eles respondem perguntas como:

- quanto foi produzido?
- qual foi o desempenho?
- quais metas foram atingidas?
- qual unidade está abaixo do esperado?

## 5.6 Sistemas de informação executiva

Sistemas de informação executiva são voltados à alta administração.

Características:

- visão consolidada;
- indicadores estratégicos;
- interface simples;
- alertas;
- tendências;
- foco em tomada de decisão rápida.

---

# 6. Gestão de conteúdo

## 6.1 Conceito geral

Gestão de conteúdo é o conjunto de processos e ferramentas para criar, organizar, armazenar, controlar, publicar e recuperar conteúdos digitais.

Embora pareça um tema separado de BI, ele se conecta à gestão da informação. Organizações precisam não apenas analisar dados estruturados, mas também gerenciar documentos, relatórios, notícias, normas, arquivos e conhecimento institucional.

## 6.2 Conteúdo estruturado e não estruturado

## Estruturado

Segue formato fixo.

Exemplo:

- tabela de banco de dados;
- planilha padronizada;
- formulário.

## Não estruturado

Não segue estrutura tabular rígida.

Exemplo:

- documentos PDF;
- e-mails;
- imagens;
- vídeos;
- atas;
- relatórios textuais.

## 6.3 Sistemas de gestão de conteúdo

Sistemas de gestão de conteúdo, conhecidos como CMS, permitem controlar publicação e manutenção de conteúdo.

Recursos comuns:

- criação de páginas;
- edição;
- versionamento;
- controle de permissões;
- workflow editorial;
- taxonomias;
- busca;
- publicação;
- templates.

## 6.4 ECM — Enterprise Content Management

ECM é gestão de conteúdo corporativo. Envolve documentos, registros, fluxos, retenção, segurança e governança.

Exemplos de uso:

- gestão documental;
- processos administrativos;
- normas internas;
- contratos;
- relatórios;
- documentos digitalizados.

## 6.5 Relação com BI

Conteúdos podem apoiar análises de BI quando organizados e classificados.

Exemplo:

> Relatórios textuais de atendimento podem ser analisados para identificar temas recorrentes.

Com IA e mineração de texto, conteúdo não estruturado pode virar fonte analítica.

---

# 7. Data Warehouse

## 7.1 Conceito geral

Data Warehouse, ou DW, é um repositório de dados orientado à análise e à tomada de decisão. Ele integra dados de diferentes fontes, armazena histórico e organiza informações para consultas gerenciais.

Definição clássica:

> Data Warehouse é uma coleção de dados orientada por assunto, integrada, variante no tempo e não volátil, usada para apoiar decisões.

Essas quatro características são muito cobradas.

## 7.2 Orientado por assunto

O DW organiza dados em torno de temas de negócio.

Exemplos:

- atendimentos;
- benefícios;
- cidadãos;
- pagamentos;
- solicitações;
- unidades;
- tempo;
- serviços.

Diferentemente de sistemas transacionais, que são organizados por processos operacionais, o DW é organizado para análise.

## 7.3 Integrado

O DW reúne dados de diferentes fontes, padronizando formatos, códigos, nomes e estruturas.

Exemplo:

Um sistema usa “M” e “F” para sexo; outro usa “Masculino” e “Feminino”. No DW, isso deve ser padronizado.

## 7.4 Variante no tempo

O DW mantém dados históricos.

Isso permite análises como:

- evolução mensal;
- comparação anual;
- tendência;
- sazonalidade;
- antes e depois de uma política;
- crescimento ou queda de indicadores.

## 7.5 Não volátil

Dados em um DW normalmente não são atualizados como em sistemas transacionais. Eles são carregados, armazenados e consultados.

Isso não significa que nunca há atualização, mas que o foco não é operação transacional contínua, e sim análise histórica.

## 7.6 Diferença entre banco transacional e Data Warehouse

| Aspecto | Banco transacional / OLTP | Data Warehouse / OLAP |
|---|---|---|
| Foco | operação diária | análise e decisão |
| Dados | atuais e detalhados | históricos e integrados |
| Operações | inserir, alterar, excluir | consultar e agregar |
| Usuários | operadores e sistemas | gestores e analistas |
| Modelo | normalizado | dimensional |
| Consultas | simples e rápidas | analíticas e complexas |
| Exemplo | cadastro de cidadão | análise de atendimentos por ano |

## 7.7 Data Mart

Data Mart é um subconjunto do Data Warehouse, voltado para uma área ou assunto específico.

Exemplos:

- Data Mart financeiro;
- Data Mart de atendimento;
- Data Mart de recursos humanos;
- Data Mart de benefícios.

## 7.8 Tipos de Data Mart

## Dependente

Deriva do Data Warehouse corporativo.

## Independente

Criado diretamente a partir de fontes operacionais para atender uma área específica.

Risco:
- inconsistência com outros Data Marts.

## 7.9 Operational Data Store — ODS

ODS é um repositório integrado com dados mais atuais, usado para suporte operacional e consultas quase em tempo real.

Comparativo:

| Aspecto | ODS | Data Warehouse |
|---|---|---|
| Foco | operação integrada | análise histórica |
| Dados | mais atuais | históricos |
| Uso | consultas operacionais | decisão gerencial |
| Atualização | frequente | periódica |

---

# 8. Arquitetura de Data Warehouse

## 8.1 Conceito geral

A arquitetura de Data Warehouse define como os dados são extraídos, transformados, armazenados, organizados e disponibilizados para análise.

Uma arquitetura típica inclui:

```text
Fontes de dados → Staging → ETL/ELT → Data Warehouse → Data Marts / Cubos → Dashboards / Relatórios
```

## 8.2 Fontes de dados

As fontes podem incluir:

- sistemas transacionais;
- bancos relacionais;
- arquivos;
- APIs;
- logs;
- planilhas;
- sistemas externos;
- dados públicos;
- Data Lakes;
- aplicações legadas.

## 8.3 Área de staging

Staging é uma área intermediária onde os dados são recebidos antes do tratamento final.

Usos:

- armazenar dados brutos temporariamente;
- validar dados;
- padronizar;
- limpar;
- controlar cargas;
- auditar processo de integração.

## 8.4 Camada de integração

A camada de integração realiza transformações, padronizações, tratamento de qualidade e consolidação.

## 8.5 Camada dimensional

É onde os dados são organizados em modelos analíticos, geralmente com tabelas fato e dimensão.

## 8.6 Camada de apresentação

Disponibiliza dados para usuários.

Ferramentas:

- dashboards;
- relatórios;
- cubos OLAP;
- consultas ad hoc;
- APIs analíticas;
- notebooks.

## 8.7 Metadados

Metadados são dados sobre dados.

Exemplos:

- origem do dado;
- tipo;
- significado;
- formato;
- regra de transformação;
- data de atualização;
- responsável;
- qualidade;
- linhagem.

Metadados são essenciais para governança e compreensão dos dados.

## 8.8 Linhagem de dados

Linhagem mostra o caminho percorrido pelo dado desde a origem até o relatório final.

Responde:

- de onde veio?
- que transformação sofreu?
- onde foi usado?
- quem alterou?
- qual regra foi aplicada?

---

# 9. ETL e ELT

## 9.1 Conceito geral

ETL significa Extract, Transform and Load: extrair, transformar e carregar.

É o processo usado para mover dados de fontes diversas para um ambiente analítico, como um Data Warehouse.

## 9.2 Extract — Extração

Consiste em obter dados das fontes.

Fontes:

- banco relacional;
- arquivo CSV;
- API;
- planilha;
- log;
- sistema legado;
- fila;
- Data Lake.

Desafios:

- acesso;
- volume;
- periodicidade;
- formato;
- permissões;
- impacto na origem;
- dados inconsistentes.

## 9.3 Transform — Transformação

Consiste em limpar, padronizar e preparar dados.

Exemplos:

- converter datas;
- padronizar nomes;
- remover duplicidades;
- aplicar regras de negócio;
- calcular indicadores;
- tratar nulos;
- validar chaves;
- combinar tabelas;
- mascarar dados sensíveis.

## 9.4 Load — Carga

Consiste em gravar os dados no destino.

Destinos:

- Data Warehouse;
- Data Mart;
- cubo;
- banco analítico;
- Data Lake;
- camada semântica.

## 9.5 ETL

No ETL, a transformação ocorre antes da carga no destino final.

Fluxo:

```text
Extrair → Transformar → Carregar
```

É comum em Data Warehouses tradicionais.

## 9.6 ELT

No ELT, os dados são extraídos e carregados primeiro, sendo transformados depois no ambiente de destino.

Fluxo:

```text
Extrair → Carregar → Transformar
```

É comum em ambientes modernos com grande capacidade de processamento, como plataformas em nuvem e Data Lakes.

## 9.7 ETL x ELT

| Aspecto | ETL | ELT |
|---|---|---|
| Transformação | antes da carga | depois da carga |
| Ambiente típico | DW tradicional | nuvem, Data Lake, Big Data |
| Dados brutos no destino | geralmente não | geralmente sim |
| Flexibilidade | menor | maior |
| Governança | forte se bem modelado | exige cuidado com organização |

## 9.8 Carga completa e incremental

## Carga completa

Recarrega todos os dados.

Vantagens:
- simples;
- reduz risco de inconsistência.

Desvantagens:
- pode ser lenta;
- consome recursos.

## Carga incremental

Carrega apenas dados novos ou alterados.

Vantagens:
- eficiente;
- menor tempo.

Desafios:
- detectar alterações;
- controlar exclusões;
- garantir consistência.

## 9.9 CDC — Change Data Capture

CDC identifica alterações nos dados de origem, como inserções, atualizações e exclusões.

Uso:

- cargas incrementais;
- sincronização;
- streaming de dados;
- atualização quase em tempo real.

---

# 10. OLTP e OLAP

## 10.1 OLTP

OLTP significa Online Transaction Processing. É voltado ao processamento de transações operacionais.

Exemplos:

- cadastrar usuário;
- registrar atendimento;
- atualizar endereço;
- lançar pagamento;
- abrir solicitação.

Características:

- muitas operações curtas;
- dados atuais;
- alta concorrência;
- integridade;
- normalização;
- inserções e atualizações frequentes.

## 10.2 OLAP

OLAP significa Online Analytical Processing. É voltado à análise multidimensional de dados.

Exemplos:

- total de atendimentos por mês;
- tempo médio por unidade;
- evolução de benefícios por região;
- comparação anual de indicadores.

Características:

- consultas analíticas;
- agregações;
- dados históricos;
- leitura intensiva;
- modelo dimensional;
- suporte a decisão.

## 10.3 OLTP x OLAP

| Aspecto | OLTP | OLAP |
|---|---|---|
| Objetivo | operar o negócio | analisar o negócio |
| Dados | atuais | históricos |
| Operações | insert/update/delete | select/agregações |
| Usuários | operadores/sistemas | gestores/analistas |
| Modelo | normalizado | dimensional |
| Exemplo | registrar atendimento | analisar atendimentos por região |

## 10.4 Operações OLAP

Operações comuns:

- slice;
- dice;
- drill-down;
- roll-up;
- pivot.

## 10.5 Slice

Seleciona uma fatia dos dados.

Exemplo:

> Analisar apenas o ano de 2026.

## 10.6 Dice

Seleciona subconjunto com múltiplas condições.

Exemplo:

> Analisar 2026, região Nordeste e serviço digital.

## 10.7 Drill-down

Aprofunda o nível de detalhe.

Exemplo:

```text
Brasil → Região → Estado → Município
```

## 10.8 Roll-up

Agrega para nível mais alto.

Exemplo:

```text
Município → Estado → Região → Brasil
```

## 10.9 Pivot

Reorganiza dimensões para mudar a perspectiva da análise.

Exemplo:

> Trocar linhas e colunas de mês e região.

---

# 11. Modelagem dimensional

## 11.1 Conceito geral

Modelagem dimensional é uma técnica de modelagem voltada para análise e consulta. Ela organiza dados em fatos e dimensões.

Essa abordagem facilita consultas analíticas e entendimento por usuários de negócio.

## 11.2 Tabela fato

Tabela fato armazena eventos mensuráveis do negócio.

Exemplos:

- atendimento realizado;
- pagamento efetuado;
- solicitação aberta;
- benefício concedido;
- acesso a serviço;
- transação processada.

A tabela fato contém:

- chaves para dimensões;
- medidas;
- granularidade.

## 11.3 Medidas

Medidas são valores analisáveis.

Exemplos:

- quantidade;
- valor;
- tempo;
- duração;
- custo;
- pontuação;
- total;
- média.

Medidas podem ser:

- aditivas;
- semi-aditivas;
- não aditivas.

## 11.4 Tabela dimensão

Tabela dimensão descreve o contexto dos fatos.

Exemplos:

- tempo;
- cidadão;
- serviço;
- unidade;
- localidade;
- canal;
- status;
- categoria.

Dimensões respondem perguntas como:

- quando?
- onde?
- quem?
- qual serviço?
- por qual canal?
- em que situação?

## 11.5 Granularidade

Granularidade é o nível de detalhe da tabela fato.

Exemplo:

- um registro por atendimento;
- um registro por dia e unidade;
- um registro por mês e região.

Quanto menor a granularidade, maior o detalhe.

## 11.6 Esquema estrela

No esquema estrela, uma tabela fato central se relaciona diretamente com tabelas dimensão.

Representação:

```text
Dimensão Tempo
        |
Dimensão Serviço — Fato Atendimento — Dimensão Localidade
        |
Dimensão Canal
```

Vantagens:

- simplicidade;
- consultas rápidas;
- fácil entendimento;
- adequado a BI.

## 11.7 Esquema floco de neve

No esquema floco de neve, dimensões são normalizadas em múltiplas tabelas.

Exemplo:

```text
Fato → Dimensão Município → Dimensão Estado → Dimensão Região
```

Vantagens:

- redução de redundância.

Desvantagens:

- consultas mais complexas;
- mais joins;
- menor simplicidade para usuários.

## 11.8 Dimensão tempo

A dimensão tempo é uma das mais importantes.

Atributos comuns:

- data;
- dia;
- mês;
- trimestre;
- semestre;
- ano;
- dia da semana;
- feriado;
- fim de semana;
- competência.

## 11.9 Dimensão lentamente mutável

Dimensões lentamente mutáveis, ou SCD, tratam mudanças em atributos de dimensão ao longo do tempo.

Exemplo:

> Um cidadão muda de município.

Tipos comuns:

## Tipo 1

Sobrescreve o valor antigo.

Vantagem:
- simples.

Desvantagem:
- perde histórico.

## Tipo 2

Cria novo registro para manter histórico.

Vantagem:
- preserva histórico.

Desvantagem:
- aumenta complexidade.

## Tipo 3

Mantém valor anterior em coluna adicional.

Uso:
- histórico limitado.

---

# 12. Cubos OLAP

## 12.1 Conceito geral

Cubo OLAP é uma estrutura multidimensional para análise de dados. Ele permite visualizar medidas sob diferentes dimensões.

Embora seja chamado de “cubo”, pode ter mais de três dimensões.

Exemplo:

Medida:
- quantidade de atendimentos.

Dimensões:
- tempo;
- região;
- serviço;
- canal;
- unidade.

## 12.2 Dimensão

Dimensão é uma perspectiva de análise.

Exemplos:

- tempo;
- localidade;
- produto;
- serviço;
- canal;
- perfil;
- status.

## 12.3 Medida

Medida é o valor analisado.

Exemplos:

- total de atendimentos;
- valor pago;
- tempo médio;
- quantidade de solicitações;
- taxa de conclusão.

## 12.4 Hierarquia

Hierarquia permite navegar entre níveis de detalhe.

Exemplo na dimensão tempo:

```text
Ano → Trimestre → Mês → Dia
```

Exemplo na dimensão geográfica:

```text
País → Região → Estado → Município
```

## 12.5 Agregação

Agregação resume dados.

Exemplos:

- soma;
- média;
- máximo;
- mínimo;
- contagem.

## 12.6 Benefícios dos cubos

- consultas rápidas;
- análise multidimensional;
- navegação por hierarquias;
- agregações pré-calculadas;
- facilidade para usuários de negócio.

## 12.7 Limitações

- manutenção;
- rigidez;
- necessidade de modelagem;
- dificuldade com dados muito variados;
- atualização pode ser custosa.

---

# 13. Data Mining

## 13.1 Conceito geral

Data Mining, ou mineração de dados, é o processo de descobrir padrões, relações, tendências ou conhecimentos úteis em grandes conjuntos de dados.

Enquanto BI tradicional responde principalmente “o que aconteceu?”, Data Mining busca descobrir padrões menos óbvios.

Exemplo:

> Identificar perfis com maior probabilidade de abandono de um serviço.

## 13.2 Diferença entre BI e Data Mining

| Aspecto | BI | Data Mining |
|---|---|---|
| Foco | monitoramento e análise gerencial | descoberta de padrões |
| Pergunta | o que aconteceu? | que padrão existe? |
| Técnicas | relatórios, dashboards, OLAP | estatística, ML, algoritmos |
| Resultado | indicadores | modelos, regras, segmentos |
| Usuário | gestor/analista | analista/cientista de dados |

## 13.3 Etapas de mineração de dados

1. definição do problema;
2. seleção dos dados;
3. limpeza;
4. transformação;
5. escolha da técnica;
6. modelagem;
7. avaliação;
8. interpretação;
9. implantação.

## 13.4 Classificação

Classificação atribui registros a categorias conhecidas.

Exemplo:

> Classificar uma solicitação como simples, média ou complexa.

## 13.5 Regressão

Regressão prevê valores numéricos.

Exemplo:

> Prever tempo de atendimento em dias.

## 13.6 Agrupamento

Agrupamento, ou clustering, identifica grupos semelhantes sem rótulos prévios.

Exemplo:

> Agrupar cidadãos por padrão de uso de serviços digitais.

## 13.7 Associação

Associação identifica itens ou eventos que ocorrem juntos.

Exemplo clássico:

> Quem solicita serviço A também costuma solicitar serviço B.

## 13.8 Detecção de anomalias

Identifica comportamentos fora do padrão.

Aplicações:

- fraude;
- falhas;
- acessos suspeitos;
- inconsistências cadastrais.

## 13.9 Riscos e cuidados

- dados enviesados;
- correlação sem causalidade;
- privacidade;
- explicabilidade;
- uso discriminatório;
- baixa qualidade de dados;
- interpretação incorreta.

---

# 14. Visualização de dados

## 14.1 Conceito geral

Visualização de dados é a representação gráfica de informações para facilitar compreensão, análise e comunicação.

Uma boa visualização ajuda o usuário a perceber padrões, tendências, comparações e anomalias.

## 14.2 Objetivos

- facilitar interpretação;
- destacar padrões;
- comunicar resultados;
- apoiar decisão;
- permitir monitoramento;
- reduzir complexidade;
- revelar tendências.

## 14.3 Gráfico de barras

Usado para comparar categorias.

Exemplo:

> Quantidade de atendimentos por unidade.

## 14.4 Gráfico de linhas

Usado para mostrar evolução ao longo do tempo.

Exemplo:

> Solicitações mensais ao longo de 2026.

## 14.5 Gráfico de pizza

Usado para proporções, mas deve ser usado com cuidado. Quando há muitas categorias, prejudica leitura.

## 14.6 Mapa

Usado para dados geográficos.

Exemplo:

> Distribuição de atendimentos por município.

## 14.7 Tabela

Boa para valores exatos, mas menos eficiente para perceber tendências.

## 14.8 Indicadores/KPIs

Indicadores resumem desempenho.

Exemplos:

- total de atendimentos;
- tempo médio;
- taxa de conclusão;
- percentual de atraso;
- quantidade de solicitações pendentes.

## 14.9 Dashboard

Dashboard é um painel visual que reúne indicadores, gráficos e filtros para acompanhamento.

Características de um bom dashboard:

- foco no objetivo;
- clareza;
- poucos indicadores essenciais;
- atualização adequada;
- filtros úteis;
- visual limpo;
- contexto;
- destaque para alertas.

## 14.10 Erros comuns em visualização

- excesso de gráficos;
- cores sem critério;
- ausência de título;
- escalas enganosas;
- muitos indicadores;
- gráficos inadequados;
- falta de contexto;
- mistura de métricas incompatíveis;
- ocultação de dados relevantes.

## 14.11 Storytelling com dados

Storytelling com dados é a apresentação de informações com narrativa lógica.

Estrutura:

1. contexto;
2. problema;
3. evidência;
4. interpretação;
5. recomendação.

---

# 15. Bancos de dados individuais e cubos

## 15.1 Conceito geral

O edital menciona “visualização de dados: BD individuais e cubos”. A expressão pode ser interpretada como a necessidade de compreender visualizações baseadas tanto em bancos ou bases específicas quanto em estruturas multidimensionais, como cubos OLAP.

## 15.2 Bancos de dados individuais

Podem representar bases isoladas ou departamentais.

Exemplos:

- banco de atendimento;
- banco de cadastro;
- banco de pagamentos;
- banco de protocolo.

Vantagens:

- foco operacional;
- acesso ao detalhe;
- atualização direta.

Limitações:

- visão fragmentada;
- inconsistência;
- pouca integração;
- dificuldade de análise histórica consolidada.

## 15.3 Cubos

Cubos permitem visão multidimensional e integrada.

Exemplo:

> Analisar quantidade de atendimentos por mês, região, serviço e canal.

Vantagens:

- análise rápida;
- agregações;
- visão histórica;
- filtros e hierarquias.

Limitações:

- dependem de modelagem;
- atualização pode exigir carga;
- nem sempre capturam dados em tempo real.

## 15.4 Quando usar cada um

| Situação | Melhor abordagem |
|---|---|
| Consultar registro específico | banco operacional |
| Analisar tendência histórica | cubo/Data Warehouse |
| Atualizar cadastro | OLTP |
| Comparar indicadores por região | OLAP |
| Monitorar evento em tempo real | base operacional/streaming |
| Relatório gerencial mensal | DW/cubo/dashboard |

---

# 16. Mapeamento das fontes de dados

## 16.1 Conceito geral

Mapear fontes de dados significa identificar de onde os dados vêm, qual seu formato, qualidade, periodicidade, responsável, significado e forma de acesso.

Antes de construir um BI, é necessário entender as fontes.

## 16.2 O que levantar

Para cada fonte, registre:

- nome da fonte;
- sistema responsável;
- proprietário do dado;
- tipo de banco;
- tabelas ou arquivos;
- campos relevantes;
- periodicidade de atualização;
- volume;
- qualidade;
- formato;
- regras de negócio;
- restrições legais;
- dados pessoais envolvidos;
- forma de extração.

## 16.3 Técnicas de coleta de dados

## Extração direta de banco

Consulta direta a bancos relacionais ou analíticos.

Cuidados:

- impacto na produção;
- permissões;
- performance;
- consistência.

## Arquivos

Coleta por arquivos CSV, Excel, JSON, XML ou texto.

Cuidados:

- padronização;
- encoding;
- separadores;
- versões;
- layout.

## APIs

Coleta via interfaces de programação.

Cuidados:

- autenticação;
- limites de requisição;
- paginação;
- versionamento;
- disponibilidade;
- contrato.

## Logs

Coleta de eventos de sistemas.

Usos:

- auditoria;
- comportamento;
- monitoramento;
- segurança;
- performance.

Cuidados:

- volume;
- ruído;
- dados pessoais;
- retenção.

## Web scraping

Extração automatizada de dados de páginas web.

Cuidados:

- legalidade;
- termos de uso;
- estabilidade;
- ética;
- qualidade;
- bloqueios.

## Streaming

Coleta contínua de eventos.

Exemplos:

- filas;
- tópicos;
- eventos de sistemas;
- sensores.

Uso:

- monitoramento quase em tempo real;
- detecção de anomalias;
- dashboards operacionais.

## 16.4 Qualidade da fonte

Critérios:

- completude;
- consistência;
- atualidade;
- unicidade;
- validade;
- precisão;
- confiabilidade;
- rastreabilidade.

## 16.5 Catálogo de dados

Catálogo de dados organiza metadados e facilita descoberta, entendimento e governança.

Pode conter:

- nome do conjunto;
- descrição;
- responsável;
- sensibilidade;
- classificação;
- origem;
- frequência;
- linhagem;
- qualidade.

---

# 17. Arquitetura de Business Intelligence

## 17.1 Conceito geral

Arquitetura de BI é a organização dos componentes que permitem transformar dados de várias fontes em informações analíticas.

Uma arquitetura clássica inclui:

```text
Fontes → Extração → Staging → Transformação → Data Warehouse → Data Marts/Cubos → Visualização → Decisão
```

## 17.2 Camada de fontes

Inclui sistemas que produzem dados.

Exemplos:

- sistemas transacionais;
- ERPs;
- CRMs;
- sistemas públicos;
- arquivos;
- APIs;
- logs.

## 17.3 Camada de integração

Responsável por extrair, tratar, transformar e carregar dados.

Inclui:

- ETL;
- ELT;
- validação;
- padronização;
- tratamento de qualidade;
- regras de negócio.

## 17.4 Camada de armazenamento

Armazena dados para análise.

Exemplos:

- Data Warehouse;
- Data Marts;
- Data Lake;
- bancos colunares;
- repositórios analíticos.

## 17.5 Camada semântica

A camada semântica traduz estruturas técnicas em termos compreensíveis para usuários de negócio.

Exemplo:

Campo técnico:

```text
qtd_atd_conc
```

Nome de negócio:

```text
Quantidade de atendimentos concluídos
```

Benefícios:

- padronização;
- reuso;
- governança;
- facilidade de uso.

## 17.6 Camada analítica

Inclui ferramentas e mecanismos de análise:

- OLAP;
- cubos;
- consultas ad hoc;
- relatórios;
- dashboards;
- mineração de dados;
- modelos preditivos.

## 17.7 Camada de apresentação

É a interface com o usuário.

Exemplos:

- dashboards;
- relatórios;
- portais;
- alertas;
- aplicativos;
- planilhas conectadas;
- APIs analíticas.

## 17.8 Governança de dados

Governança de dados define políticas, papéis, processos e controles para garantir que os dados sejam confiáveis, seguros e usados corretamente.

Inclui:

- qualidade;
- catálogo;
- linhagem;
- segurança;
- privacidade;
- metadados;
- responsáveis;
- padronização;
- acesso;
- conformidade.

## 17.9 Segurança em BI

BI pode lidar com dados sensíveis e estratégicos.

Cuidados:

- controle de acesso;
- perfis;
- mascaramento;
- anonimização;
- criptografia;
- logs;
- auditoria;
- segregação por área;
- proteção de dados pessoais;
- princípio do menor privilégio.

---

# 18. Data Warehouse, Data Lake e Lakehouse

## 18.1 Data Warehouse

Estruturado, modelado e voltado a análise gerencial.

Vantagens:

- consistência;
- performance analítica;
- governança;
- indicadores padronizados.

## 18.2 Data Lake

Repositório que armazena grandes volumes de dados em formato bruto ou semiestruturado.

Pode armazenar:

- CSV;
- JSON;
- Parquet;
- logs;
- imagens;
- documentos;
- dados de streaming;
- dados estruturados e não estruturados.

Vantagens:

- flexibilidade;
- baixo custo relativo de armazenamento;
- suporte a Big Data;
- permite exploração.

Riscos:

- virar “pântano de dados” se não houver governança;
- dificuldade de qualidade;
- falta de catálogo;
- dados sem contexto.

## 18.3 Lakehouse

Lakehouse busca combinar flexibilidade do Data Lake com recursos de governança e performance do Data Warehouse.

Características:

- armazenamento escalável;
- suporte a dados variados;
- transações;
- metadados;
- governança;
- uso para BI e ciência de dados.

## 18.4 Comparativo

| Aspecto | Data Warehouse | Data Lake | Lakehouse |
|---|---|---|---|
| Dados | estruturados/modelados | brutos e variados | variados com governança |
| Uso | BI e relatórios | exploração e Big Data | BI + ciência de dados |
| Governança | forte | depende | fortalecida |
| Flexibilidade | menor | alta | alta |
| Risco | rigidez | data swamp | complexidade |

---

# 19. Indicadores, métricas e KPIs

## 19.1 Métrica

Métrica é uma medida quantitativa.

Exemplos:

- quantidade de atendimentos;
- tempo médio;
- total de solicitações;
- valor pago;
- número de acessos.

## 19.2 Indicador

Indicador é uma métrica contextualizada para avaliar desempenho, situação ou evolução.

Exemplo:

> Taxa de conclusão de atendimentos no prazo.

## 19.3 KPI

KPI significa Key Performance Indicator, ou indicador-chave de desempenho. É um indicador considerado crítico para acompanhar objetivos estratégicos.

Exemplo:

> Percentual de serviços digitais concluídos sem atendimento presencial.

## 19.4 Bons indicadores

Um bom indicador deve ser:

- relevante;
- mensurável;
- compreensível;
- confiável;
- comparável;
- atualizado;
- acionável;
- alinhado ao objetivo.

## 19.5 Indicadores de vaidade

São métricas que parecem impressionantes, mas não ajudam a decidir.

Exemplo:

> Número total de acessos ao portal, sem relação com conclusão de serviços ou satisfação do usuário.

## 19.6 Metas

Meta é o valor esperado para um indicador.

Exemplo:

```text
Reduzir tempo médio de atendimento para menos de 3 dias.
```

---

# 20. Qualidade de dados

## 20.1 Conceito geral

Qualidade de dados é a adequação dos dados ao uso pretendido. Em BI, dados ruins produzem decisões ruins.

A frase clássica é:

```text
Garbage in, garbage out
```

Ou seja: se entram dados ruins, saem análises ruins.

## 20.2 Dimensões da qualidade

## Completude

Dados necessários estão preenchidos?

## Consistência

Dados não se contradizem?

## Validade

Dados respeitam formato e regras?

## Precisão

Dados representam corretamente a realidade?

## Atualidade

Dados estão atualizados?

## Unicidade

Há duplicidade indevida?

## Integridade

Relacionamentos estão corretos?

## 20.3 Exemplos de problemas

- CPF inválido;
- data futura em evento passado;
- município inexistente;
- duplicidade de cadastro;
- campo obrigatório vazio;
- códigos divergentes entre sistemas;
- valores negativos indevidos;
- ausência de chave;
- nomes com grafias diferentes.

## 20.4 Tratamento de qualidade

Técnicas:

- validação;
- padronização;
- deduplicação;
- enriquecimento;
- cruzamento;
- regras de consistência;
- monitoramento;
- alertas;
- data profiling.

## 20.5 Data profiling

Data profiling analisa dados para entender estrutura, padrões, valores nulos, frequências, formatos e anomalias.

---

# 21. BI no setor público

## 21.1 Conceito geral

BI no setor público apoia planejamento, execução, monitoramento, transparência e avaliação de políticas públicas.

Aplicações:

- acompanhamento de benefícios;
- monitoramento de filas;
- análise de atendimento;
- auditoria;
- controle de gastos;
- indicadores de saúde;
- educação;
- segurança;
- previdência;
- assistência social.

## 21.2 Transparência

BI pode alimentar portais de transparência e relatórios públicos.

Cuidados:

- anonimização;
- proteção de dados pessoais;
- clareza;
- atualização;
- acessibilidade;
- contextualização.

## 21.3 Avaliação de políticas públicas

BI permite acompanhar se uma política pública alcançou seus objetivos.

Exemplo:

- público atendido;
- custo;
- cobertura regional;
- tempo de resposta;
- evolução dos indicadores;
- desigualdades territoriais.

## 21.4 Combate a fraudes

BI e análise de dados podem identificar:

- padrões anômalos;
- duplicidades;
- inconsistências;
- comportamentos suspeitos;
- cruzamentos incompatíveis.

Cuidados:

- não discriminação;
- revisão humana;
- qualidade dos dados;
- governança;
- proteção de dados.

## 21.5 BI e LGPD

O uso de dados pessoais em BI deve respeitar:

- finalidade;
- necessidade;
- segurança;
- transparência;
- prevenção;
- não discriminação;
- responsabilização.

Dados analíticos devem ser protegidos contra reidentificação e acesso indevido.

---

# 22. BI self-service

## 22.1 Conceito geral

BI self-service permite que usuários de negócio criem análises e relatórios com menor dependência da equipe de TI.

Vantagens:

- agilidade;
- autonomia;
- redução de backlog;
- exploração rápida;
- maior proximidade com negócio.

Riscos:

- indicadores inconsistentes;
- planilhas paralelas;
- baixa governança;
- dados sensíveis expostos;
- múltiplas versões da verdade;
- erros de interpretação.

## 22.2 Governança no self-service

Para funcionar bem, o self-service precisa de:

- catálogo de dados;
- camada semântica;
- indicadores padronizados;
- controle de acesso;
- treinamento;
- certificação de datasets;
- auditoria;
- documentação.

## 22.3 Single source of truth

Fonte única da verdade significa que a organização possui referência confiável e padronizada para indicadores e dados críticos.

Sem isso, áreas diferentes podem apresentar números divergentes para o mesmo indicador.

---

# 23. Principais pegadinhas da FGV

## 23.1 BI não é apenas dashboard

Dashboard é uma forma de apresentação. BI envolve todo o processo de dados.

## 23.2 Data Warehouse não é banco transacional

DW é voltado à análise histórica e integrada. OLTP é voltado à operação diária.

## 23.3 ETL e ELT não são iguais

No ETL, transforma antes de carregar. No ELT, carrega antes e transforma depois.

## 23.4 Data Mining não é apenas relatório

Data Mining busca padrões e conhecimento oculto nos dados.

## 23.5 Cubo não precisa ter só três dimensões

O termo “cubo” é conceitual. Pode haver várias dimensões.

## 23.6 Data Lake sem governança pode virar Data Swamp

Armazenar tudo sem catálogo, qualidade e controle prejudica o uso.

## 23.7 Métrica não é necessariamente KPI

Toda KPI é indicador, mas nem toda métrica é KPI.

## 23.8 Correlação não implica causalidade

Se dois eventos ocorrem juntos, não significa necessariamente que um causou o outro.

## 23.9 Dados agregados ainda podem exigir cuidado

Mesmo dados agregados podem permitir reidentificação em certos contextos, especialmente com filtros muito específicos.

## 23.10 Self-service BI não elimina governança

Autonomia sem governança gera inconsistência e risco.

---

# 24. Roteiro de estudo da disciplina

## Semana 1 — Fundamentos de BI

Estude:

- dado, informação, conhecimento;
- conceitos de BI;
- objetivos;
- BI operacional, tático e estratégico;
- sistemas de suporte à decisão;
- gestão de conteúdo.

Prática:

- criar mapa mental com os conceitos;
- comparar BI, Analytics e DSS.

## Semana 2 — Data Warehouse e ETL

Estude:

- características do DW;
- Data Mart;
- ODS;
- arquitetura de DW;
- staging;
- ETL;
- ELT;
- metadados;
- linhagem.

Prática:

- desenhar fluxo de arquitetura BI;
- comparar ETL x ELT.

## Semana 3 — OLAP e modelagem dimensional

Estude:

- OLTP x OLAP;
- fatos e dimensões;
- granularidade;
- esquema estrela;
- floco de neve;
- cubos;
- slice, dice, drill-down, roll-up e pivot.

Prática:

- identificar fatos e dimensões em cenários;
- montar exemplos de cubo.

## Semana 4 — Data Mining, visualização e governança

Estude:

- Data Mining;
- classificação;
- regressão;
- clustering;
- associação;
- dashboards;
- KPIs;
- qualidade de dados;
- governança;
- BI no setor público.

Prática:

- criar indicadores para um serviço público;
- revisar pegadinhas.

---

# 25. Resumo de revisão rápida

## Conceitos básicos

- Dado é registro bruto.
- Informação é dado contextualizado.
- Conhecimento é informação interpretada.
- BI transforma dados em apoio à decisão.

## BI

- Envolve coleta, integração, tratamento, armazenamento, análise e visualização.
- Não é apenas dashboard.
- Apoia decisões operacionais, táticas e estratégicas.

## Data Warehouse

- Orientado por assunto.
- Integrado.
- Variante no tempo.
- Não volátil.
- Voltado a análise histórica.

## ETL/ELT

- ETL: extrai, transforma e carrega.
- ELT: extrai, carrega e transforma.
- Staging é área intermediária.

## OLTP/OLAP

- OLTP: transações operacionais.
- OLAP: análise multidimensional.
- OLAP usa agregações e dados históricos.

## Modelagem dimensional

- Fato: evento mensurável.
- Dimensão: contexto de análise.
- Medida: valor analisável.
- Granularidade: nível de detalhe.
- Esquema estrela: fato central e dimensões ao redor.

## Cubos

- Permitem análise multidimensional.
- Usam dimensões, medidas e hierarquias.
- Operações: slice, dice, drill-down, roll-up, pivot.

## Data Mining

- Descobre padrões nos dados.
- Técnicas: classificação, regressão, agrupamento, associação e anomalias.

## Visualização

- Barras: comparação.
- Linhas: evolução temporal.
- Mapas: geografia.
- Dashboards: acompanhamento.
- KPIs: indicadores-chave.

## Governança

- Garante qualidade, segurança, catálogo, linhagem, controle e padronização.
- Essencial para evitar múltiplas versões da verdade.

---

# 26. Exercícios comentados

## Questão 1

Business Intelligence pode ser definido como:

A) apenas uma ferramenta de criação de gráficos.  
B) conjunto de processos e tecnologias para transformar dados em informações úteis à decisão.  
C) linguagem de programação usada exclusivamente em bancos relacionais.  
D) técnica de criptografia de dados pessoais.  
E) substituto completo da gestão organizacional.

**Gabarito: B.**

Comentário: BI envolve processos, métodos, arquitetura e tecnologias para apoiar decisões com base em dados.

---

## Questão 2

A sequência mais adequada na cadeia de valor dos dados é:

A) decisão → dado → ação → informação.  
B) dado → informação → conhecimento → decisão.  
C) conhecimento → dado → relatório → erro.  
D) informação → dado → decisão → coleta.  
E) dashboard → dado → sistema operacional.

**Gabarito: B.**

Comentário: dados são organizados em informação, interpretados como conhecimento e usados para decisão.

---

## Questão 3

Um Data Warehouse é classicamente caracterizado como:

A) orientado por assunto, integrado, variante no tempo e não volátil.  
B) orientado exclusivamente a transações, volátil e sem histórico.  
C) ferramenta de edição de textos.  
D) banco temporário sem integração.  
E) substituto de qualquer sistema operacional.

**Gabarito: A.**

Comentário: essas quatro características são clássicas e muito cobradas.

---

## Questão 4

A principal diferença entre OLTP e OLAP é que:

A) OLTP é analítico e OLAP é transacional.  
B) OLTP processa transações operacionais e OLAP apoia análises.  
C) ambos são idênticos.  
D) OLAP não usa dados.  
E) OLTP é usado apenas para gráficos.

**Gabarito: B.**

Comentário: OLTP é operacional; OLAP é analítico.

---

## Questão 5

No processo ETL, a etapa de transformação ocorre:

A) antes da extração.  
B) depois da carga final, obrigatoriamente.  
C) entre a extração e a carga.  
D) apenas no dashboard.  
E) somente no navegador do usuário.

**Gabarito: C.**

Comentário: ETL significa extrair, transformar e carregar.

---

## Questão 6

No ELT, os dados são:

A) transformados antes de serem carregados.  
B) extraídos, carregados e depois transformados no ambiente de destino.  
C) excluídos antes da análise.  
D) impedidos de entrar no Data Lake.  
E) usados apenas em planilhas locais.

**Gabarito: B.**

Comentário: ELT carrega primeiro e transforma depois.

---

## Questão 7

Uma tabela fato armazena principalmente:

A) descrições textuais de usuários.  
B) eventos mensuráveis e medidas de negócio.  
C) apenas nomes de colunas.  
D) senhas criptografadas.  
E) páginas HTML.

**Gabarito: B.**

Comentário: fatos representam eventos mensuráveis, como atendimentos, pagamentos ou solicitações.

---

## Questão 8

Uma tabela dimensão representa:

A) contexto de análise, como tempo, localidade ou serviço.  
B) somente valores monetários.  
C) código executável.  
D) logs de erro do servidor.  
E) certificados TLS.

**Gabarito: A.**

Comentário: dimensões qualificam os fatos e respondem perguntas como quando, onde e por qual canal.

---

## Questão 9

Granularidade em modelagem dimensional significa:

A) nível de detalhe dos dados armazenados.  
B) cor usada em gráficos.  
C) criptografia do banco.  
D) número de servidores físicos.  
E) linguagem de consulta.

**Gabarito: A.**

Comentário: granularidade define se o dado está por transação, dia, mês, região etc.

---

## Questão 10

O esquema estrela é caracterizado por:

A) várias tabelas fato sem dimensão.  
B) tabela fato central conectada diretamente a tabelas dimensão.  
C) ausência de medidas.  
D) uso exclusivo de XML.  
E) normalização completa de todas as dimensões.

**Gabarito: B.**

Comentário: o esquema estrela tem fato central e dimensões ao redor.

---

## Questão 11

No OLAP, a operação drill-down permite:

A) aumentar o nível de agregação.  
B) detalhar a análise em níveis mais específicos.  
C) excluir todos os dados.  
D) criptografar colunas.  
E) transformar JSON em XML.

**Gabarito: B.**

Comentário: drill-down aprofunda, por exemplo, de país para estado e município.

---

## Questão 12

A operação roll-up em OLAP é:

A) detalhamento para menor granularidade.  
B) agregação para nível mais alto.  
C) remoção de metadados.  
D) criação de índices transacionais.  
E) execução de teste unitário.

**Gabarito: B.**

Comentário: roll-up agrega, por exemplo, de município para estado.

---

## Questão 13

Data Mining é melhor definido como:

A) criação manual de gráficos.  
B) descoberta de padrões e conhecimentos úteis em grandes conjuntos de dados.  
C) backup físico de servidores.  
D) edição de documentos.  
E) criação de senhas.

**Gabarito: B.**

Comentário: mineração de dados busca padrões, relações e tendências.

---

## Questão 14

A técnica de Data Mining que separa registros em grupos semelhantes sem rótulos prévios é:

A) classificação.  
B) regressão.  
C) agrupamento ou clustering.  
D) criptografia.  
E) normalização de banco.

**Gabarito: C.**

Comentário: clustering é aprendizado não supervisionado para formar grupos.

---

## Questão 15

Uma técnica adequada para prever um valor numérico, como tempo de atendimento, é:

A) regressão.  
B) associação de itens.  
C) controle de acesso.  
D) compressão de arquivos.  
E) renderização CSS.

**Gabarito: A.**

Comentário: regressão prevê valores numéricos.

---

## Questão 16

Um dashboard deve:

A) reunir o maior número possível de gráficos sem critério.  
B) apresentar indicadores relevantes de forma clara e orientada à decisão.  
C) substituir totalmente a análise humana.  
D) esconder filtros e fontes de dados.  
E) usar apenas gráficos de pizza.

**Gabarito: B.**

Comentário: dashboard eficiente é claro, objetivo e alinhado a decisões.

---

## Questão 17

Gráfico de linha é mais adequado para:

A) evolução temporal.  
B) comparação de poucas categorias sem tempo.  
C) armazenamento de dados.  
D) controle de versão.  
E) autenticação de usuários.

**Gabarito: A.**

Comentário: linhas mostram tendência ao longo do tempo.

---

## Questão 18

A qualidade de dados envolve dimensões como:

A) completude, consistência, validade e atualidade.  
B) apenas cor e fonte do dashboard.  
C) somente velocidade da rede.  
D) apenas tamanho do monitor.  
E) número de desenvolvedores.

**Gabarito: A.**

Comentário: qualidade de dados mede adequação ao uso pretendido.

---

## Questão 19

Metadados são:

A) dados sobre dados.  
B) dados sem qualquer descrição.  
C) senhas de banco.  
D) dados impossíveis de catalogar.  
E) apenas números aleatórios.

**Gabarito: A.**

Comentário: metadados descrevem origem, formato, significado, regra e contexto dos dados.

---

## Questão 20

Linhagem de dados permite saber:

A) apenas a cor do gráfico.  
B) a origem, transformações e usos de um dado.  
C) o modelo do monitor do usuário.  
D) a senha do administrador.  
E) o número de linhas de código Java.

**Gabarito: B.**

Comentário: linhagem mostra o percurso do dado.

---

## Questão 21

Data Mart é:

A) subconjunto de Data Warehouse voltado a área ou assunto específico.  
B) linguagem de programação.  
C) protocolo de rede.  
D) ferramenta exclusiva de design gráfico.  
E) banco transacional sem análise.

**Gabarito: A.**

Comentário: Data Mart atende área específica, como financeiro ou atendimento.

---

## Questão 22

Um Data Lake sem governança corre o risco de se tornar:

A) Data Swamp.  
B) OLTP.  
C) API Gateway.  
D) Scrum Board.  
E) SSL.

**Gabarito: A.**

Comentário: Data Swamp é um lago de dados desorganizado e pouco confiável.

---

## Questão 23

KPI significa:

A) indicador-chave de desempenho.  
B) banco de dados individual.  
C) protocolo de internet.  
D) linguagem de script.  
E) modelo de criptografia.

**Gabarito: A.**

Comentário: KPI é Key Performance Indicator.

---

## Questão 24

BI self-service exige governança porque:

A) usuários de negócio nunca devem acessar dados.  
B) autonomia sem padronização pode gerar indicadores inconsistentes e riscos de segurança.  
C) elimina completamente a necessidade de catálogo.  
D) impede qualquer análise.  
E) substitui a proteção de dados pessoais.

**Gabarito: B.**

Comentário: self-service sem governança gera múltiplas versões da verdade e riscos.

---

## Questão 25

No setor público, BI pode ser usado para:

A) ocultar informações públicas.  
B) monitorar indicadores, apoiar políticas públicas e melhorar transparência.  
C) eliminar necessidade de segurança e privacidade.  
D) substituir a legislação.  
E) impedir avaliação de resultados.

**Gabarito: B.**

Comentário: BI apoia gestão pública, transparência e avaliação de políticas, respeitando proteção de dados.

---

# 27. Lista de pontos que merecem revisão constante

1. Dado, informação, conhecimento e decisão.
2. Conceito de BI.
3. BI operacional, tático e estratégico.
4. Sistemas de suporte à decisão.
5. Gestão de conteúdo e ECM.
6. Características do Data Warehouse.
7. Data Warehouse x banco transacional.
8. Data Warehouse x Data Mart x ODS.
9. ETL x ELT.
10. Staging.
11. Metadados e linhagem.
12. OLTP x OLAP.
13. Slice, dice, drill-down, roll-up e pivot.
14. Fato, dimensão, medida e granularidade.
15. Esquema estrela e floco de neve.
16. Cubos OLAP.
17. Data Mining.
18. Classificação, regressão, clustering, associação e anomalias.
19. Visualização de dados e dashboards.
20. KPIs.
21. Mapeamento de fontes.
22. Qualidade de dados.
23. Data Lake e Lakehouse.
24. BI no setor público.
25. Self-service BI e governança.

---

# 28. Método de revisão ativa

Use fichas curtas por conceito.

## Modelo 1 — Data Warehouse

**Tema:** Data Warehouse  
**Conceito:** repositório analítico, histórico, integrado e orientado por assunto  
**Características:** orientado por assunto, integrado, variante no tempo, não volátil  
**Pegadinha:** confundir com banco transacional  
**Exemplo:** análise histórica de atendimentos por região e mês

## Modelo 2 — ETL

**Tema:** ETL  
**Conceito:** extrair, transformar e carregar  
**Pegadinha:** confundir com ELT  
**Exemplo:** extrair dados de sistemas, padronizar datas e carregar no DW

## Modelo 3 — OLAP

**Tema:** OLAP  
**Conceito:** processamento analítico multidimensional  
**Operações:** slice, dice, drill-down, roll-up, pivot  
**Pegadinha:** confundir com OLTP  
**Exemplo:** analisar solicitações por mês, região e canal

## Modelo 4 — Data Mining

**Tema:** Data Mining  
**Conceito:** descoberta de padrões em grandes volumes de dados  
**Técnicas:** classificação, regressão, clustering, associação, anomalias  
**Pegadinha:** reduzir mineração a relatório simples  
**Exemplo:** identificar padrões de fraude

---

# 29. Fontes-base para aprofundamento

Para ampliar o estudo, consulte materiais sobre:

- modelagem dimensional;
- Data Warehouse;
- ETL/ELT;
- OLAP;
- Data Mining;
- governança de dados;
- visualização de dados;
- qualidade de dados;
- BI no setor público;
- proteção de dados aplicada a ambientes analíticos.

Referências conceituais clássicas:

- Ralph Kimball — modelagem dimensional e Data Warehouse.
- Bill Inmon — abordagem corporativa de Data Warehouse.
- DAMA-DMBOK — governança e gestão de dados.
- Materiais de documentação de ferramentas de BI, bancos analíticos e plataformas de dados.

---

# 30. Conclusão da disciplina

Inteligência de Negócios é uma disciplina essencial para compreender como dados apoiam decisões. No contexto da DATAPREV, BI se relaciona diretamente à gestão de sistemas públicos, análise de indicadores, integração de bases, qualidade de dados, transparência, auditoria, planejamento e avaliação de políticas públicas.

Para a FGV, o candidato deve dominar principalmente as diferenças conceituais: OLTP x OLAP, ETL x ELT, Data Warehouse x Data Lake, BI x Data Mining, fato x dimensão, métrica x KPI e dashboard x relatório. Também deve compreender a arquitetura de BI como um fluxo completo, desde as fontes de dados até a tomada de decisão.

A melhor estratégia é estudar com quadros comparativos, exemplos práticos e resolução de questões. BI não deve ser visto apenas como ferramenta visual, mas como uma arquitetura de informação orientada ao uso inteligente dos dados.

---

## Próxima disciplina sugerida

**Segurança da Informação**, abordando políticas, procedimentos, ISO/IEC 27001 e 27002, CID, mecanismos de segurança, OAuth2, SSO, gestão de riscos, SDL, OWASP Top 10, SAST e DAST.
