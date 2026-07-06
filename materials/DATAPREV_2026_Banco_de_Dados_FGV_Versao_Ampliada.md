# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Banco de Dados
### Versão ampliada com conceituação teórica, comparativos, exemplos e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Banco de Dados  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Banco de Dados** é uma das mais importantes para o Perfil 3 — Desenvolvimento de Software da DATAPREV. Sistemas públicos, aplicações corporativas, APIs, integrações, BI, inteligência artificial, segurança da informação e serviços digitais dependem diretamente de dados bem modelados, armazenados, protegidos e acessíveis.

O edital contempla:

1. Modelagem de dados conceitual, lógica e física.  
2. Abordagem relacional e multidimensional.  
3. Normalização das estruturas de dados.  
4. Integridade referencial.  
5. Metadados.  
6. Modelagem dimensional.  
7. Linguagem de consulta estruturada — SQL.  
8. Linguagem de definição de dados — DDL.  
9. Linguagem de manipulação de dados — DML.  
10. SGBD.  
11. Propriedades de banco de dados.  
12. Banco de dados NoSQL.  
13. Banco de dados em memória.  
14. Data Lakes e soluções para Big Data.  
15. Dados estruturados e não estruturados.  
16. Avaliação de modelos de dados.  
17. Técnicas de integração e ingestão de dados: ETL/ELT, transferência de arquivos e integração via base de dados.

A FGV costuma cobrar Banco de Dados por meio de conceitos, diferenças entre modelos, comandos SQL, normalização, chaves, relacionamentos, integridade, transações, modelagem dimensional e comparação entre tecnologias.

Exemplos de comparações frequentes:

- modelo conceitual x lógico x físico;
- modelo relacional x multidimensional;
- entidade x tabela;
- atributo x coluna;
- tupla x linha;
- chave primária x chave estrangeira;
- normalização x desnormalização;
- OLTP x OLAP;
- DDL x DML;
- SQL x NoSQL;
- Data Warehouse x Data Lake;
- dados estruturados x semiestruturados x não estruturados;
- ETL x ELT.

---

# 1. Como estudar Banco de Dados para a FGV

## 1.1 Conceito geral

Banco de dados é uma coleção organizada de dados, estruturada para permitir armazenamento, consulta, atualização, controle, segurança e recuperação das informações.

Um banco de dados não é apenas um “local onde se guardam dados”. Ele envolve estrutura, regras, relacionamentos, integridade, segurança, desempenho, disponibilidade e governança.

Em sistemas públicos, bancos de dados podem armazenar:

- cadastros de cidadãos;
- registros de atendimento;
- benefícios;
- pagamentos;
- processos administrativos;
- logs de acesso;
- documentos;
- indicadores;
- dados analíticos;
- dados históricos;
- dados de integração entre órgãos.

## 1.2 Como a FGV costuma cobrar

A banca costuma explorar:

- conceitos de modelagem;
- identificação de entidades, atributos e relacionamentos;
- cardinalidade;
- formas normais;
- anomalias de inserção, atualização e exclusão;
- comandos SQL;
- diferenças entre DDL e DML;
- propriedades ACID;
- integridade referencial;
- tipos de bancos NoSQL;
- modelagem dimensional;
- ETL/ELT;
- Data Lakes e Big Data.

Em questões de SQL, a FGV pode cobrar interpretação de comandos, resultado de consultas, uso de joins, filtros, agrupamentos, funções de agregação e diferença entre comandos.

## 1.3 Relação com a DATAPREV

A DATAPREV atua com dados em larga escala, sistemas públicos e serviços digitais. Para esse contexto, Banco de Dados se relaciona com:

- consistência cadastral;
- segurança e privacidade;
- disponibilidade;
- performance;
- integração de bases;
- auditoria;
- rastreabilidade;
- Data Warehouse;
- Big Data;
- prevenção a fraudes;
- interoperabilidade entre sistemas;
- suporte a políticas públicas.

Um erro de modelagem pode gerar duplicidade, inconsistência, falha de desempenho, exposição de dados ou dificuldade de integração.

---

# 2. Conceitos básicos de banco de dados

## 2.1 Dado

Dado é um registro bruto.

Exemplos:

```text
12345678900
Maria
2026-07-05
Ativo
Natal/RN
```

## 2.2 Informação

Informação é dado contextualizado.

Exemplo:

> Maria, CPF 12345678900, está com cadastro ativo em Natal/RN desde 5 de julho de 2026.

## 2.3 Banco de dados

Banco de dados é um conjunto organizado de dados relacionados entre si.

Exemplo:

Um sistema de atendimento pode ter dados de:

- usuários;
- solicitações;
- serviços;
- unidades;
- status;
- documentos;
- histórico.

## 2.4 SGBD

SGBD significa Sistema Gerenciador de Banco de Dados.

É o software responsável por criar, manter, proteger, consultar e gerenciar bancos de dados.

Exemplos:

- PostgreSQL;
- Oracle Database;
- MySQL;
- SQL Server;
- MariaDB;
- MongoDB;
- Redis;
- Cassandra.

## 2.5 Banco de dados x SGBD

| Conceito | Significado |
|---|---|
| Banco de dados | coleção organizada de dados |
| SGBD | software que gerencia o banco de dados |

Exemplo:

- Banco de dados: base `cadastro_cidadaos`.
- SGBD: PostgreSQL.

## 2.6 Esquema

Esquema é a estrutura lógica do banco.

Inclui:

- tabelas;
- colunas;
- tipos;
- chaves;
- relacionamentos;
- restrições;
- visões;
- índices.

## 2.7 Instância

Instância é o conjunto de dados armazenados em determinado momento.

Exemplo:

- esquema: estrutura da tabela `cidadao`;
- instância: os registros atuais de cidadãos cadastrados.

---

# 3. Modelagem de dados

## 3.1 Conceito geral

Modelagem de dados é o processo de representar dados, regras e relacionamentos de um domínio. Ela ajuda a construir bancos coerentes, eficientes e alinhados às necessidades do sistema.

A modelagem responde perguntas como:

- quais dados precisam ser armazenados?
- quais entidades existem?
- como elas se relacionam?
- quais atributos são necessários?
- quais regras de integridade devem ser respeitadas?
- qual estrutura será usada no banco físico?

## 3.2 Níveis de modelagem

O edital cobra três níveis:

1. modelagem conceitual;
2. modelagem lógica;
3. modelagem física.

## 3.3 Modelagem conceitual

A modelagem conceitual representa o domínio do negócio de forma independente da tecnologia.

Foco:

- entidades;
- atributos;
- relacionamentos;
- cardinalidades;
- regras de negócio.

Ferramenta comum:

- Modelo Entidade-Relacionamento, ou MER.

Exemplo conceitual:

```text
Cidadão solicita Serviço.
Serviço pertence a uma Categoria.
Solicitação possui Status.
```

Nesse nível, ainda não se pensa em tipo de dado SQL, índices ou comandos específicos do SGBD.

## 3.4 Modelagem lógica

A modelagem lógica transforma o modelo conceitual em uma estrutura compatível com um modelo de dados, geralmente relacional.

Foco:

- tabelas;
- colunas;
- chaves primárias;
- chaves estrangeiras;
- relacionamentos;
- normalização;
- restrições.

Exemplo lógico:

```text
CIDADAO(id_cidadao, nome, cpf)
SERVICO(id_servico, nome, id_categoria)
SOLICITACAO(id_solicitacao, id_cidadao, id_servico, data_abertura, status)
```

## 3.5 Modelagem física

A modelagem física define como o banco será implementado em um SGBD específico.

Foco:

- tipos de dados;
- índices;
- particionamento;
- tablespaces;
- constraints;
- performance;
- armazenamento;
- configurações do SGBD;
- estratégias de backup;
- otimização de consultas.

Exemplo físico:

```sql
CREATE TABLE cidadao (
    id_cidadao BIGSERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    cpf CHAR(11) UNIQUE NOT NULL
);
```

## 3.6 Comparativo dos níveis

| Nível | Foco | Independente de tecnologia? | Exemplo |
|---|---|---|---|
| Conceitual | negócio | sim | cidadão solicita serviço |
| Lógico | estrutura de dados | parcialmente | tabelas e chaves |
| Físico | implementação | não | tipos, índices, storage |

## 3.7 Entidade

Entidade é algo do mundo real ou do domínio que precisa ser representado.

Exemplos:

- cidadão;
- servidor;
- solicitação;
- benefício;
- pagamento;
- unidade;
- serviço;
- documento.

## 3.8 Atributo

Atributo é uma característica de uma entidade.

Exemplo:

Entidade: Cidadão  
Atributos:

- nome;
- CPF;
- data de nascimento;
- e-mail;
- telefone.

## 3.9 Relacionamento

Relacionamento representa associação entre entidades.

Exemplo:

```text
Cidadão realiza Solicitação.
Solicitação pertence a Serviço.
Unidade atende Solicitação.
```

## 3.10 Cardinalidade

Cardinalidade indica quantas ocorrências de uma entidade podem se relacionar com ocorrências de outra.

Tipos comuns:

- 1:1;
- 1:N;
- N:N.

## 3.11 Relacionamento 1:1

Uma ocorrência de A se relaciona com uma ocorrência de B.

Exemplo:

> Pessoa possui um único prontuário principal.

## 3.12 Relacionamento 1:N

Uma ocorrência de A se relaciona com várias de B.

Exemplo:

> Um cidadão pode abrir várias solicitações.

## 3.13 Relacionamento N:N

Várias ocorrências de A se relacionam com várias de B.

Exemplo:

> Um usuário pode ter vários perfis, e um perfil pode pertencer a vários usuários.

Em banco relacional, relacionamento N:N geralmente vira uma tabela associativa.

Exemplo:

```text
USUARIO(id_usuario, nome)
PERFIL(id_perfil, nome)
USUARIO_PERFIL(id_usuario, id_perfil)
```

---

# 4. Modelo relacional

## 4.1 Conceito geral

O modelo relacional organiza dados em relações, normalmente representadas como tabelas. Cada tabela possui linhas e colunas.

É o modelo dominante em sistemas transacionais corporativos.

## 4.2 Tabela

Tabela representa uma entidade ou relacionamento.

Exemplo:

```text
CIDADAO
```

## 4.3 Linha ou tupla

Linha representa uma ocorrência da tabela.

Exemplo:

```text
1 | Maria Silva | 12345678900
```

## 4.4 Coluna ou atributo

Coluna representa uma característica.

Exemplo:

- id_cidadao;
- nome;
- cpf.

## 4.5 Domínio

Domínio é o conjunto de valores permitidos para um atributo.

Exemplo:

- status pode ser “ABERTO”, “EM_ANALISE”, “CONCLUIDO”, “CANCELADO”.
- idade deve ser número inteiro não negativo.

## 4.6 Chave primária

Chave primária identifica unicamente cada linha de uma tabela.

Características:

- não deve se repetir;
- não deve ser nula;
- deve ser estável;
- identifica o registro.

Exemplo:

```sql
id_cidadao BIGINT PRIMARY KEY
```

## 4.7 Chave candidata

Chave candidata é atributo ou conjunto de atributos que poderia identificar unicamente uma linha.

Exemplo:

- id_cidadao;
- CPF.

A chave primária é escolhida entre as candidatas.

## 4.8 Chave alternativa

Chave candidata não escolhida como primária.

Exemplo:

Se `id_cidadao` é PK, o CPF pode ser uma chave alternativa com restrição UNIQUE.

## 4.9 Chave estrangeira

Chave estrangeira é atributo que referencia chave primária de outra tabela.

Exemplo:

```sql
id_cidadao BIGINT REFERENCES cidadao(id_cidadao)
```

Ela implementa relacionamento entre tabelas.

## 4.10 Chave composta

Chave formada por mais de um atributo.

Exemplo:

```text
USUARIO_PERFIL(id_usuario, id_perfil)
```

A combinação dos dois identifica a linha.

## 4.11 Restrições

Constraints impõem regras ao banco.

Tipos comuns:

- PRIMARY KEY;
- FOREIGN KEY;
- UNIQUE;
- NOT NULL;
- CHECK;
- DEFAULT.

## 4.12 Visão relacional

No modelo relacional, a qualidade da estrutura depende de:

- chaves bem definidas;
- integridade;
- normalização adequada;
- tipos corretos;
- restrições;
- relacionamentos coerentes.

---

# 5. Abordagem multidimensional

## 5.1 Conceito geral

A abordagem multidimensional organiza dados para análise, especialmente em Data Warehouses, BI e OLAP.

Enquanto o modelo relacional transacional busca registrar operações com integridade, o modelo multidimensional busca facilitar consultas analíticas.

## 5.2 Fato

Fato representa evento mensurável.

Exemplos:

- atendimento realizado;
- pagamento efetuado;
- solicitação aberta;
- benefício concedido;
- acesso ao portal.

## 5.3 Medida

Medida é valor quantitativo analisável.

Exemplos:

- quantidade;
- valor;
- duração;
- tempo médio;
- custo;
- total.

## 5.4 Dimensão

Dimensão representa contexto de análise.

Exemplos:

- tempo;
- localidade;
- serviço;
- unidade;
- cidadão;
- canal;
- status.

## 5.5 Exemplo

Fato: Atendimento  
Medidas:

- quantidade de atendimentos;
- tempo de atendimento.

Dimensões:

- tempo;
- unidade;
- serviço;
- canal;
- região.

Pergunta analítica:

> Qual foi o tempo médio de atendimento por região e mês?

## 5.6 Modelo relacional x multidimensional

| Aspecto | Relacional transacional | Multidimensional |
|---|---|---|
| Foco | operação | análise |
| Estrutura | tabelas normalizadas | fatos e dimensões |
| Uso | OLTP | OLAP/BI |
| Dados | atuais | históricos |
| Consultas | transacionais | agregadas |
| Objetivo | consistência operacional | tomada de decisão |

---

# 6. Normalização

## 6.1 Conceito geral

Normalização é o processo de organizar estruturas de dados para reduzir redundância, evitar inconsistências e melhorar integridade.

Ela é aplicada principalmente em bancos relacionais transacionais.

Problemas que a normalização busca evitar:

- dados duplicados;
- inconsistência;
- anomalia de inserção;
- anomalia de atualização;
- anomalia de exclusão.

## 6.2 Redundância

Redundância é repetição desnecessária de dados.

Exemplo ruim:

| id_solicitacao | nome_cidadao | cpf | servico | telefone_unidade |
|---|---|---|---|---|
| 1 | Maria | 111 | Aposentadoria | 3232-0000 |
| 2 | Maria | 111 | Revisão | 3232-0000 |

Dados de Maria se repetem. Se o telefone ou nome mudar, várias linhas precisam ser atualizadas.

## 6.3 Anomalia de atualização

Ocorre quando a alteração de um dado precisa ser feita em múltiplos locais.

Exemplo:

> Nome de cidadão aparece em várias linhas e é atualizado em apenas algumas.

Resultado:
- inconsistência.

## 6.4 Anomalia de inserção

Ocorre quando não é possível inserir uma informação sem outra.

Exemplo:

> Não consigo cadastrar uma unidade enquanto ela não tiver solicitação.

## 6.5 Anomalia de exclusão

Ocorre quando excluir um registro remove informação que deveria ser preservada.

Exemplo:

> Ao excluir a última solicitação de uma unidade, perde-se o cadastro da unidade.

## 6.6 Primeira Forma Normal — 1FN

Uma tabela está na 1FN quando:

- possui valores atômicos;
- não possui grupos repetitivos;
- cada campo contém um único valor.

Exemplo ruim:

| id_cidadao | nome | telefones |
|---|---|---|
| 1 | Maria | 9999-1111, 9888-2222 |

Problema:
- telefones contém múltiplos valores.

Solução:

```text
CIDADAO(id_cidadao, nome)
TELEFONE(id_telefone, id_cidadao, numero)
```

## 6.7 Segunda Forma Normal — 2FN

Uma tabela está na 2FN quando:

- está na 1FN;
- todos os atributos não chave dependem da chave primária inteira.

A 2FN é relevante quando há chave composta.

Exemplo ruim:

```text
ITEM_PEDIDO(id_pedido, id_produto, nome_produto, quantidade)
```

Chave composta:

```text
id_pedido + id_produto
```

`nome_produto` depende apenas de `id_produto`, não da chave inteira.

Solução:

```text
PRODUTO(id_produto, nome_produto)
ITEM_PEDIDO(id_pedido, id_produto, quantidade)
```

## 6.8 Terceira Forma Normal — 3FN

Uma tabela está na 3FN quando:

- está na 2FN;
- não possui dependência transitiva entre atributos não chave.

Exemplo ruim:

```text
CIDADAO(id_cidadao, nome, id_municipio, nome_municipio, uf)
```

`nome_municipio` e `uf` dependem de `id_municipio`, não diretamente de `id_cidadao`.

Solução:

```text
CIDADAO(id_cidadao, nome, id_municipio)
MUNICIPIO(id_municipio, nome_municipio, uf)
```

## 6.9 Forma Normal de Boyce-Codd — BCNF

A BCNF é uma forma mais rigorosa que a 3FN. Exige que todo determinante seja chave candidata.

É cobrada com menos frequência, mas pode aparecer em questões mais conceituais.

## 6.10 Desnormalização

Desnormalização é a introdução controlada de redundância para melhorar desempenho de leitura ou simplificar consultas.

Muito comum em:

- Data Warehouse;
- relatórios;
- BI;
- sistemas de alta leitura;
- modelos dimensionais.

Atenção:

> Normalização favorece integridade; desnormalização pode favorecer desempenho analítico, mas exige controle.

## 6.11 Normalização x modelagem dimensional

Em sistemas OLTP, normalizar costuma ser desejável.  
Em BI/OLAP, modelos dimensionais podem ser propositalmente desnormalizados.

---

# 7. Integridade referencial

## 7.1 Conceito geral

Integridade referencial garante que relacionamentos entre tabelas permaneçam consistentes.

Ela é implementada principalmente por chaves estrangeiras.

Exemplo:

Uma solicitação não deve referenciar um cidadão inexistente.

```text
SOLICITACAO.id_cidadao → CIDADAO.id_cidadao
```

## 7.2 Chave estrangeira

A chave estrangeira obriga que o valor exista na tabela referenciada ou seja nulo, se permitido.

Exemplo:

```sql
CREATE TABLE solicitacao (
    id_solicitacao BIGINT PRIMARY KEY,
    id_cidadao BIGINT NOT NULL,
    FOREIGN KEY (id_cidadao) REFERENCES cidadao(id_cidadao)
);
```

## 7.3 Violação de integridade

Ocorre quando se tenta inserir, atualizar ou excluir dados quebrando relacionamentos.

Exemplo:

- inserir solicitação com cidadão inexistente;
- excluir cidadão que possui solicitações;
- alterar chave primária referenciada sem tratamento.

## 7.4 Ações referenciais

Quando um registro pai é alterado ou excluído, o banco pode aplicar ações.

## RESTRICT / NO ACTION

Impede a alteração ou exclusão se houver filhos relacionados.

## CASCADE

Propaga a ação para os filhos.

Exemplo:

> excluir cidadão exclui suas solicitações.

Cuidado: pode ser perigoso.

## SET NULL

Define chave estrangeira como nula nos filhos.

## SET DEFAULT

Define valor padrão.

## 7.5 Exemplo prático

```sql
FOREIGN KEY (id_cidadao)
REFERENCES cidadao(id_cidadao)
ON DELETE RESTRICT
```

Significa:
- não permite excluir cidadão se houver solicitação relacionada.

## 7.6 Integridade de entidade

Relacionada à chave primária.

Regra:

- chave primária não pode ser nula;
- chave primária deve ser única.

## 7.7 Integridade de domínio

Garante que valores estejam dentro de domínio permitido.

Exemplo:

```sql
CHECK (idade >= 0)
```

## 7.8 Integridade semântica

Garante regras de negócio.

Exemplo:

> data de encerramento não pode ser anterior à data de abertura.

---

# 8. Metadados

## 8.1 Conceito geral

Metadados são dados sobre dados. Eles descrevem significado, origem, estrutura, formato, regras, qualidade e uso dos dados.

Exemplo:

Dado:

```text
dt_abertura = 2026-07-05
```

Metadados:

- nome do campo: data de abertura;
- tipo: data;
- origem: sistema de protocolo;
- regra: data em que a solicitação foi registrada;
- formato: AAAA-MM-DD;
- responsável: área de atendimento.

## 8.2 Tipos de metadados

## Metadados técnicos

Descrevem estrutura técnica.

Exemplos:

- nome da tabela;
- nome da coluna;
- tipo de dado;
- tamanho;
- chave;
- índice;
- relacionamento.

## Metadados de negócio

Descrevem significado para a organização.

Exemplos:

- definição de “atendimento concluído”;
- regra de cálculo de indicador;
- responsável pelo dado;
- glossário de termos.

## Metadados operacionais

Descrevem processamento e uso.

Exemplos:

- data da última carga;
- origem;
- tempo de processamento;
- volume de registros;
- falhas de carga;
- linhagem.

## 8.3 Importância

Metadados ajudam em:

- governança;
- entendimento;
- qualidade;
- integração;
- auditoria;
- catálogo de dados;
- linhagem;
- rastreabilidade;
- conformidade com LGPD.

## 8.4 Catálogo de dados

Catálogo de dados organiza metadados para facilitar descoberta e uso dos dados.

Pode conter:

- descrição de tabelas;
- glossário;
- classificação de sensibilidade;
- dono do dado;
- origem;
- frequência de atualização;
- qualidade;
- linhagem.

---

# 9. Modelagem dimensional

## 9.1 Conceito geral

Modelagem dimensional é usada em ambientes analíticos, como Data Warehouse e BI. Ela organiza dados em fatos e dimensões para facilitar consultas.

## 9.2 Tabela fato

Armazena eventos mensuráveis.

Exemplos:

```text
FATO_SOLICITACAO
FATO_PAGAMENTO
FATO_ATENDIMENTO
FATO_ACESSO_SERVICO
```

## 9.3 Tabela dimensão

Armazena contexto.

Exemplos:

```text
DIM_TEMPO
DIM_CIDADAO
DIM_SERVICO
DIM_LOCALIDADE
DIM_CANAL
DIM_STATUS
```

## 9.4 Medidas

Exemplos:

- quantidade;
- valor pago;
- tempo de espera;
- duração;
- total;
- média;
- percentual.

## 9.5 Granularidade

Define o nível de detalhe da tabela fato.

Exemplo:

- uma linha por solicitação;
- uma linha por dia e serviço;
- uma linha por mês e município.

Quanto mais detalhada, maior a flexibilidade, mas também maior o volume.

## 9.6 Esquema estrela

Tabela fato central ligada diretamente às dimensões.

Vantagens:

- simples;
- boa performance;
- fácil entendimento;
- comum em BI.

## 9.7 Esquema floco de neve

Dimensões são normalizadas.

Exemplo:

```text
DIM_MUNICIPIO → DIM_ESTADO → DIM_REGIAO
```

Vantagem:
- reduz redundância.

Desvantagem:
- mais joins e mais complexidade.

## 9.8 Slowly Changing Dimensions — SCD

Dimensões lentamente mutáveis tratam alterações históricas.

Exemplo:

> cidadão muda de município.

Tipo 1:
- sobrescreve dado antigo.

Tipo 2:
- cria novo registro mantendo histórico.

Tipo 3:
- guarda valor anterior em coluna adicional.

## 9.9 Chave substituta

Em Data Warehouse, é comum usar chave substituta, ou surrogate key.

Exemplo:

```text
sk_cidadao
```

Ela é diferente da chave natural, como CPF ou matrícula.

Benefícios:

- controle histórico;
- independência da origem;
- suporte a SCD.

---

# 10. SQL — Linguagem de Consulta Estruturada

## 10.1 Conceito geral

SQL, Structured Query Language, é a linguagem usada para consultar e manipular bancos relacionais.

Ela permite:

- criar estruturas;
- inserir dados;
- consultar;
- atualizar;
- excluir;
- controlar permissões;
- controlar transações.

## 10.2 Sublinguagens SQL

| Categoria | Função | Exemplos |
|---|---|---|
| DDL | definição de estruturas | CREATE, ALTER, DROP |
| DML | manipulação de dados | INSERT, UPDATE, DELETE |
| DQL | consulta | SELECT |
| DCL | controle de acesso | GRANT, REVOKE |
| TCL | transações | COMMIT, ROLLBACK |

O edital cita DDL e DML, mas é útil conhecer o conjunto.

## 10.3 SELECT

Consulta dados.

Exemplo:

```sql
SELECT nome, cpf
FROM cidadao;
```

## 10.4 WHERE

Filtra registros.

```sql
SELECT nome, cpf
FROM cidadao
WHERE uf = 'RN';
```

## 10.5 ORDER BY

Ordena resultados.

```sql
SELECT nome
FROM cidadao
ORDER BY nome ASC;
```

## 10.6 DISTINCT

Remove duplicidades no resultado.

```sql
SELECT DISTINCT uf
FROM cidadao;
```

## 10.7 Operadores de comparação

- = igual;
- <> diferente;
- > maior;
- < menor;
- >= maior ou igual;
- <= menor ou igual.

## 10.8 Operadores lógicos

- AND;
- OR;
- NOT.

Exemplo:

```sql
SELECT *
FROM solicitacao
WHERE status = 'ABERTA'
  AND uf = 'RN';
```

## 10.9 LIKE

Busca padrões textuais.

```sql
SELECT *
FROM cidadao
WHERE nome LIKE 'Maria%';
```

Significa:
- nomes que começam com Maria.

## 10.10 IN

Verifica se valor pertence a uma lista.

```sql
SELECT *
FROM solicitacao
WHERE status IN ('ABERTA', 'EM_ANALISE');
```

## 10.11 BETWEEN

Filtra intervalo.

```sql
SELECT *
FROM solicitacao
WHERE data_abertura BETWEEN '2026-01-01' AND '2026-01-31';
```

## 10.12 IS NULL

Verifica nulos.

```sql
SELECT *
FROM cidadao
WHERE email IS NULL;
```

Atenção:

> Não se usa `= NULL`; usa-se `IS NULL`.

## 10.13 Funções de agregação

- COUNT;
- SUM;
- AVG;
- MIN;
- MAX.

Exemplo:

```sql
SELECT COUNT(*) AS total
FROM solicitacao;
```

## 10.14 GROUP BY

Agrupa registros para agregação.

```sql
SELECT status, COUNT(*) AS total
FROM solicitacao
GROUP BY status;
```

## 10.15 HAVING

Filtra grupos após agregação.

```sql
SELECT status, COUNT(*) AS total
FROM solicitacao
GROUP BY status
HAVING COUNT(*) > 100;
```

Diferença:

- WHERE filtra linhas antes do agrupamento;
- HAVING filtra grupos depois do agrupamento.

## 10.16 JOIN

JOIN combina dados de tabelas relacionadas.

## INNER JOIN

Retorna apenas registros com correspondência nas duas tabelas.

```sql
SELECT c.nome, s.id_solicitacao
FROM cidadao c
INNER JOIN solicitacao s
    ON s.id_cidadao = c.id_cidadao;
```

## LEFT JOIN

Retorna todos os registros da tabela à esquerda e correspondências da direita.

```sql
SELECT c.nome, s.id_solicitacao
FROM cidadao c
LEFT JOIN solicitacao s
    ON s.id_cidadao = c.id_cidadao;
```

Útil para encontrar cidadãos sem solicitação.

## RIGHT JOIN

Retorna todos os registros da tabela à direita e correspondências da esquerda.

## FULL JOIN

Retorna registros correspondentes e não correspondentes de ambos os lados, quando suportado pelo SGBD.

## CROSS JOIN

Produto cartesiano entre tabelas.

Cuidado: pode gerar muitos registros.

## 10.17 Subconsulta

Consulta dentro de outra consulta.

```sql
SELECT nome
FROM cidadao
WHERE id_cidadao IN (
    SELECT id_cidadao
    FROM solicitacao
    WHERE status = 'ABERTA'
);
```

## 10.18 View

View é uma consulta armazenada que se comporta como tabela lógica.

```sql
CREATE VIEW vw_solicitacoes_abertas AS
SELECT *
FROM solicitacao
WHERE status = 'ABERTA';
```

Benefícios:

- simplificação;
- segurança;
- padronização;
- reuso.

---

# 11. DDL — Linguagem de Definição de Dados

## 11.1 Conceito geral

DDL define estruturas do banco de dados.

Comandos principais:

- CREATE;
- ALTER;
- DROP;
- TRUNCATE;
- RENAME, dependendo do SGBD.

## 11.2 CREATE TABLE

Cria tabela.

```sql
CREATE TABLE cidadao (
    id_cidadao BIGINT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    cpf CHAR(11) UNIQUE NOT NULL
);
```

## 11.3 ALTER TABLE

Altera estrutura de tabela.

```sql
ALTER TABLE cidadao
ADD COLUMN email VARCHAR(150);
```

## 11.4 DROP TABLE

Remove tabela.

```sql
DROP TABLE cidadao;
```

Cuidado:
- remove estrutura e dados.

## 11.5 TRUNCATE

Remove todos os registros de uma tabela de forma rápida.

```sql
TRUNCATE TABLE solicitacao;
```

Diferença geral:

- DELETE remove linhas e pode ter WHERE.
- TRUNCATE remove todos os dados de forma mais direta e é DDL em muitos SGBDs.

## 11.6 Constraints em DDL

Exemplo:

```sql
CREATE TABLE solicitacao (
    id_solicitacao BIGINT PRIMARY KEY,
    id_cidadao BIGINT NOT NULL,
    status VARCHAR(30) NOT NULL,
    data_abertura DATE NOT NULL,
    CONSTRAINT fk_solicitacao_cidadao
        FOREIGN KEY (id_cidadao)
        REFERENCES cidadao(id_cidadao)
);
```

---

# 12. DML — Linguagem de Manipulação de Dados

## 12.1 Conceito geral

DML manipula dados armazenados nas tabelas.

Comandos principais:

- INSERT;
- UPDATE;
- DELETE;
- MERGE, em alguns SGBDs.

## 12.2 INSERT

Insere registros.

```sql
INSERT INTO cidadao (id_cidadao, nome, cpf)
VALUES (1, 'Maria Silva', '12345678900');
```

## 12.3 UPDATE

Atualiza registros.

```sql
UPDATE cidadao
SET email = 'maria@email.com'
WHERE id_cidadao = 1;
```

Atenção:

> UPDATE sem WHERE pode alterar todos os registros.

## 12.4 DELETE

Remove registros.

```sql
DELETE FROM cidadao
WHERE id_cidadao = 1;
```

Atenção:

> DELETE sem WHERE pode remover todos os registros.

## 12.5 MERGE

MERGE combina inserção e atualização, dependendo da existência do registro.

Também conhecido como upsert em alguns contextos.

## 12.6 DDL x DML

| Categoria | Função | Exemplos |
|---|---|---|
| DDL | define estrutura | CREATE, ALTER, DROP |
| DML | manipula dados | INSERT, UPDATE, DELETE |
| DQL | consulta dados | SELECT |

---

# 13. SGBD

## 13.1 Conceito geral

Sistema Gerenciador de Banco de Dados é o software que permite criar, consultar, atualizar, proteger, recuperar e administrar bancos de dados.

## 13.2 Funções de um SGBD

- definição de dados;
- manipulação de dados;
- controle de acesso;
- integridade;
- transações;
- concorrência;
- recuperação;
- backup;
- otimização de consultas;
- gerenciamento de armazenamento;
- auditoria;
- replicação;
- segurança.

## 13.3 Catálogo do sistema

O SGBD mantém metadados sobre os objetos do banco.

Exemplos:

- tabelas;
- colunas;
- índices;
- usuários;
- permissões;
- constraints;
- estatísticas.

## 13.4 Otimizador de consultas

O otimizador escolhe plano de execução para consultas SQL.

Ele considera:

- índices;
- estatísticas;
- cardinalidade;
- custo;
- joins;
- filtros.

## 13.5 Índices

Índices aceleram consultas, mas podem aumentar custo de escrita.

Vantagens:

- busca rápida;
- melhor performance em filtros e joins.

Desvantagens:

- ocupam espaço;
- impactam INSERT/UPDATE/DELETE;
- exigem manutenção.

## 13.6 Transações

Transação é unidade lógica de trabalho.

Exemplo:

> transferir valor de uma conta para outra.

Ou tudo ocorre, ou nada deve ocorrer.

## 13.7 Controle de concorrência

Controla acessos simultâneos ao banco.

Problemas possíveis:

- leitura suja;
- leitura não repetível;
- leitura fantasma;
- perda de atualização.

## 13.8 Backup e recuperação

SGBDs fornecem mecanismos para cópias e restauração.

Tipos:

- backup completo;
- incremental;
- diferencial;
- lógico;
- físico.

## 13.9 Replicação

Replicação mantém cópias de dados em diferentes servidores.

Objetivos:

- disponibilidade;
- leitura escalável;
- recuperação;
- distribuição geográfica.

## 13.10 Particionamento

Particionamento divide tabelas ou índices em partes menores.

Critérios:

- por data;
- por intervalo;
- por lista;
- por hash.

Benefícios:

- performance;
- manutenção;
- arquivamento;
- consultas em grandes volumes.

---

# 14. Propriedades de banco de dados

## 14.1 Conceito geral

O edital menciona propriedades de banco de dados. Em concursos, isso frequentemente envolve propriedades ACID, transações, consistência, concorrência, durabilidade, isolamento e características de sistemas distribuídos.

## 14.2 ACID

ACID é um conjunto de propriedades de transações em bancos relacionais.

Significa:

- Atomicidade;
- Consistência;
- Isolamento;
- Durabilidade.

## 14.3 Atomicidade

Uma transação deve ocorrer por completo ou não ocorrer.

Exemplo:

> Em uma transferência, debitar uma conta e creditar outra devem fazer parte da mesma unidade.

Se uma parte falhar, tudo deve ser desfeito.

## 14.4 Consistência

A transação deve levar o banco de um estado válido para outro estado válido.

Exemplo:

- restrições respeitadas;
- chaves válidas;
- saldos não violam regras;
- integridade mantida.

## 14.5 Isolamento

Transações simultâneas não devem interferir indevidamente umas nas outras.

Exemplo:

> Duas atualizações simultâneas não devem causar resultado inconsistente.

## 14.6 Durabilidade

Depois do commit, os dados devem persistir mesmo em caso de falha.

## 14.7 COMMIT

Confirma transação.

```sql
COMMIT;
```

## 14.8 ROLLBACK

Desfaz transação.

```sql
ROLLBACK;
```

## 14.9 Níveis de isolamento

Níveis comuns:

- Read Uncommitted;
- Read Committed;
- Repeatable Read;
- Serializable.

Quanto maior o isolamento, maior a consistência percebida, mas pode haver impacto em concorrência.

## 14.10 CAP

Em sistemas distribuídos, o Teorema CAP discute três propriedades:

- Consistency;
- Availability;
- Partition tolerance.

Em caso de partição de rede, sistemas distribuídos precisam priorizar consistência ou disponibilidade.

## 14.11 BASE

Alguns bancos NoSQL adotam modelo BASE:

- Basically Available;
- Soft state;
- Eventual consistency.

Está associado a sistemas distribuídos que aceitam consistência eventual.

## 14.12 Consistência eventual

Significa que réplicas podem ficar temporariamente divergentes, mas tendem a convergir.

É comum em sistemas distribuídos de alta escala.

---

# 15. Bancos de dados NoSQL

## 15.1 Conceito geral

NoSQL é um conjunto de abordagens de banco de dados não relacionais, criadas para lidar com necessidades como escala horizontal, flexibilidade de esquema, dados semiestruturados, alta disponibilidade e grandes volumes.

NoSQL não significa “sem SQL” em sentido absoluto. Muitas vezes é interpretado como “Not Only SQL”.

## 15.2 Quando usar NoSQL

Cenários comuns:

- grande volume de dados;
- alta escala;
- dados flexíveis;
- baixa latência;
- documentos JSON;
- grafos;
- cache;
- eventos;
- dados distribuídos;
- necessidade de disponibilidade elevada.

## 15.3 Tipos de NoSQL

Principais categorias:

- chave-valor;
- documentos;
- colunar/família de colunas;
- grafos.

## 15.4 Chave-valor

Armazena dados como pares chave-valor.

Exemplo:

```text
usuario:123 → {"nome":"Maria","status":"ativo"}
```

Uso:

- cache;
- sessão;
- preferências;
- tokens;
- contadores.

Exemplos:
- Redis;
- Riak;
- DynamoDB, em certas modelagens.

## 15.5 Documentos

Armazena documentos, geralmente JSON ou BSON.

Exemplo:

```json
{
  "id": 1,
  "nome": "Maria",
  "enderecos": [
    {"cidade": "Natal", "uf": "RN"}
  ]
}
```

Uso:

- dados semiestruturados;
- catálogos;
- perfis;
- aplicações com esquema flexível.

Exemplo:
- MongoDB;
- CouchDB.

## 15.6 Colunar / família de colunas

Organiza dados por famílias de colunas, voltado a grande escala distribuída.

Uso:

- logs;
- eventos;
- séries temporais;
- grandes volumes;
- escrita intensa.

Exemplos:
- Cassandra;
- HBase.

## 15.7 Grafos

Representa dados como nós e arestas.

Uso:

- redes sociais;
- relações complexas;
- detecção de fraude;
- recomendação;
- dependências;
- rotas.

Exemplo:
- Neo4j.

## 15.8 NoSQL x Relacional

| Aspecto | Relacional | NoSQL |
|---|---|---|
| Modelo | tabelas | variado |
| Esquema | rígido | flexível |
| Transações | forte em ACID | varia |
| Escala | vertical e horizontal | frequentemente horizontal |
| Linguagem | SQL | depende |
| Uso | sistemas transacionais estruturados | escala, flexibilidade, documentos, grafos |

## 15.9 Cuidado em prova

Errado:

> NoSQL é sempre melhor que SQL.

Correto:

> A escolha depende do problema, consistência, volume, estrutura dos dados, consultas e requisitos.

---

# 16. Bancos de dados em memória

## 16.1 Conceito geral

Banco de dados em memória armazena dados principalmente na memória RAM, oferecendo baixa latência e alto desempenho.

## 16.2 Usos comuns

- cache;
- sessões;
- filas leves;
- rankings;
- contadores;
- dados temporários;
- processamento em tempo real;
- consultas de baixa latência.

## 16.3 Redis

Redis é exemplo popular de armazenamento em memória, com estruturas como:

- strings;
- hashes;
- lists;
- sets;
- sorted sets;
- streams.

## 16.4 Vantagens

- alta velocidade;
- baixa latência;
- útil para cache;
- reduz carga no banco principal;
- bom para dados temporários.

## 16.5 Riscos

- volatilidade;
- custo de memória;
- persistência precisa ser configurada;
- perda de dados se mal configurado;
- consistência com banco principal.

## 16.6 Cache

Cache armazena temporariamente dados de acesso frequente.

Estratégias:

- cache-aside;
- write-through;
- write-behind;
- TTL.

## 16.7 TTL

Time To Live define tempo de expiração de um item em cache.

Exemplo:

> cache de consulta por 5 minutos.

## 16.8 Invalidação de cache

Um dos maiores desafios é garantir que dados desatualizados não sejam servidos indevidamente.

---

# 17. Data Lakes e Big Data

## 17.1 Data Lake

Data Lake é um repositório capaz de armazenar grandes volumes de dados em formatos variados, muitas vezes em estado bruto.

Pode armazenar:

- dados estruturados;
- semiestruturados;
- não estruturados;
- logs;
- arquivos;
- imagens;
- documentos;
- eventos;
- dados de sensores.

## 17.2 Data Lake x Data Warehouse

| Aspecto | Data Warehouse | Data Lake |
|---|---|---|
| Dados | estruturados e modelados | variados e brutos |
| Finalidade | BI e relatórios | exploração, ciência de dados, Big Data |
| Esquema | schema-on-write | schema-on-read |
| Governança | mais rígida | exige cuidado |
| Risco | rigidez | virar Data Swamp |

## 17.3 Schema-on-write

O esquema é definido antes da gravação.

Comum em Data Warehouse.

## 17.4 Schema-on-read

O esquema é aplicado no momento da leitura.

Comum em Data Lakes.

## 17.5 Data Swamp

Data Swamp é um Data Lake sem governança, catálogo, qualidade ou organização.

Resultado:

- dados difíceis de encontrar;
- baixa confiança;
- duplicidade;
- uso limitado;
- risco de segurança.

## 17.6 Big Data

Big Data envolve processamento de dados com grande volume, variedade e velocidade.

Vs clássicos:

- volume;
- velocidade;
- variedade;
- veracidade;
- valor.

## 17.7 Soluções para Big Data

Tecnologias e abordagens:

- processamento distribuído;
- armazenamento distribuído;
- processamento em lote;
- processamento em streaming;
- formatos colunares;
- particionamento;
- compressão;
- catálogos;
- pipelines de dados.

## 17.8 Processamento em lote

Processa dados em blocos ou janelas.

Exemplo:

> carga diária de dados de atendimento.

## 17.9 Processamento em streaming

Processa eventos continuamente.

Exemplo:

> monitoramento em tempo real de acessos suspeitos.

## 17.10 Formatos comuns

- CSV;
- JSON;
- XML;
- Parquet;
- ORC;
- Avro.

Parquet e ORC são formatos colunares eficientes para análise.

---

# 18. Dados estruturados, semiestruturados e não estruturados

## 18.1 Dados estruturados

Possuem esquema rígido e organizado.

Exemplos:

- tabelas relacionais;
- planilhas padronizadas;
- registros transacionais.

Características:

- colunas definidas;
- tipos claros;
- fácil consulta SQL;
- integridade mais controlada.

## 18.2 Dados semiestruturados

Possuem alguma organização, mas esquema flexível.

Exemplos:

- JSON;
- XML;
- YAML;
- logs com padrão;
- documentos com tags.

## 18.3 Dados não estruturados

Não possuem estrutura tabular rígida.

Exemplos:

- texto livre;
- PDF;
- imagem;
- vídeo;
- áudio;
- e-mail;
- documentos digitalizados.

## 18.4 Comparativo

| Tipo | Estrutura | Exemplo | Uso |
|---|---|---|---|
| Estruturado | rígida | tabela SQL | sistemas transacionais |
| Semiestruturado | flexível | JSON/XML | APIs, documentos |
| Não estruturado | livre | PDF/imagem | gestão documental, IA |

## 18.5 Importância para IA e Big Data

IA e Big Data frequentemente trabalham com dados semiestruturados e não estruturados, como textos, imagens, logs e documentos.

---

# 19. Avaliação de modelos de dados

## 19.1 Conceito geral

Avaliar um modelo de dados significa verificar se ele atende às necessidades do negócio, mantém integridade, evita redundância indevida, permite consultas eficientes, protege dados e pode evoluir.

## 19.2 Critérios de avaliação

Um bom modelo deve ter:

- clareza;
- consistência;
- completude;
- normalização adequada;
- integridade;
- desempenho;
- escalabilidade;
- segurança;
- flexibilidade;
- aderência ao negócio;
- documentação;
- governança.

## 19.3 Clareza

Nomes de tabelas e colunas devem ser compreensíveis.

Exemplo ruim:

```text
tb001
campo_x
cod2
```

Exemplo melhor:

```text
cidadao
data_nascimento
id_municipio
```

## 19.4 Consistência

O modelo deve seguir padrões.

Exemplos:

- nomenclatura uniforme;
- tipos coerentes;
- chaves padronizadas;
- relacionamentos claros.

## 19.5 Completude

O modelo deve representar todos os dados necessários para os requisitos.

## 19.6 Integridade

Deve preservar regras de negócio e relacionamentos.

Exemplos:

- PK;
- FK;
- UNIQUE;
- CHECK;
- NOT NULL.

## 19.7 Desempenho

O modelo deve permitir consultas e operações com desempenho adequado.

Recursos:

- índices;
- particionamento;
- desnormalização controlada;
- materialized views;
- ajuste de queries.

## 19.8 Segurança e privacidade

O modelo deve considerar:

- dados pessoais;
- dados sensíveis;
- controle de acesso;
- mascaramento;
- criptografia;
- retenção;
- minimização;
- auditoria.

## 19.9 Evolução

Um modelo deve poder evoluir sem grandes rupturas.

Boas práticas:

- versionamento de scripts;
- migrations;
- documentação;
- compatibilidade;
- governança de mudanças.

## 19.10 Validação com usuários

O modelo deve ser validado com especialistas do domínio para evitar erro conceitual.

Exemplo:

> Confundir “benefício solicitado” com “benefício concedido” pode gerar indicadores errados.

---

# 20. Técnicas de integração e ingestão de dados

## 20.1 Conceito geral

Integração e ingestão de dados envolvem mover, copiar, transformar ou sincronizar dados entre sistemas.

O edital cita:

- ETL/ELT;
- transferência de arquivos;
- integração via base de dados.

## 20.2 ETL

Extrai, transforma e carrega dados.

Uso:

- Data Warehouse;
- BI;
- consolidação;
- cargas periódicas;
- padronização.

## 20.3 ELT

Extrai, carrega e transforma no destino.

Uso:

- Data Lake;
- Big Data;
- nuvem;
- plataformas analíticas modernas.

## 20.4 Transferência de arquivos

Integração por arquivos é comum em ambientes corporativos e legados.

Formatos:

- CSV;
- TXT;
- XML;
- JSON;
- Excel;
- Parquet.

Meios:

- SFTP;
- compartilhamento seguro;
- object storage;
- mensageria;
- APIs de arquivo.

Cuidados:

- layout;
- encoding;
- delimitadores;
- cabeçalhos;
- validação;
- criptografia;
- assinatura;
- controle de duplicidade;
- reprocessamento;
- logs.

## 20.5 Integração via base de dados

Ocorre quando sistemas acessam ou compartilham dados por meio de banco.

Formas:

- leitura direta;
- views;
- tabelas de integração;
- replicação;
- CDC;
- staging.

Vantagens:

- simplicidade em alguns cenários;
- acesso a dados estruturados;
- facilidade para consultas.

Riscos:

- acoplamento forte;
- impacto na performance;
- violação de regras de negócio;
- dificuldade de governança;
- acesso indevido;
- dependência do esquema físico.

## 20.6 Integração via API

Embora o edital destaque integração via base e arquivos, APIs também são importantes.

Vantagens:

- contrato bem definido;
- validação;
- segurança;
- desacoplamento;
- governança;
- controle de acesso.

## 20.7 CDC

Change Data Capture identifica alterações em dados de origem.

Uso:

- replicação;
- sincronização;
- ingestão incremental;
- streaming.

## 20.8 Batch x streaming

## Batch

Processamento em lotes.

Exemplo:

> carga diária às 2h.

## Streaming

Processamento contínuo.

Exemplo:

> eventos de login enviados em tempo real.

## 20.9 Qualidade na ingestão

Verificar:

- registros rejeitados;
- duplicidades;
- campos obrigatórios;
- tipos;
- chaves;
- volume esperado;
- data de referência;
- regras de negócio;
- logs de carga.

---

# 21. Segurança, privacidade e governança em bancos de dados

## 21.1 Conceito geral

Banco de dados concentra ativos sensíveis. Por isso, segurança e governança são essenciais.

## 21.2 Controle de acesso

Aplicar:

- menor privilégio;
- papéis;
- segregação;
- revisão periódica;
- contas individuais;
- MFA em administração;
- auditoria.

## 21.3 Criptografia

Pode ser aplicada:

- em trânsito;
- em repouso;
- em backups;
- em campos sensíveis.

## 21.4 Mascaramento

Mascaramento oculta parcialmente dados.

Exemplo:

```text
CPF: ***.***.***-00
```

Uso:

- relatórios;
- suporte;
- ambientes de teste;
- visualizações restritas.

## 21.5 Anonimização

Remove ou reduz possibilidade de identificação do titular.

Importante para:

- análise;
- BI;
- compartilhamento;
- testes;
- pesquisa.

## 21.6 Auditoria

Registrar:

- acessos;
- alterações;
- falhas de login;
- comandos administrativos;
- exportações;
- consultas sensíveis.

## 21.7 Backup seguro

Backups também precisam de proteção.

Cuidados:

- criptografia;
- controle de acesso;
- teste de restauração;
- armazenamento seguro;
- retenção;
- descarte.

## 21.8 LGPD e banco de dados

Modelos devem respeitar:

- finalidade;
- necessidade;
- segurança;
- prevenção;
- não discriminação;
- responsabilização;
- retenção adequada;
- atendimento a direitos do titular.

---

# 22. Pegadinhas frequentes da FGV

## 22.1 Modelagem

- Conceitual é independente de SGBD.
- Lógica define tabelas e chaves.
- Física define tipos, índices e implementação.
- Entidade não é sempre igual a tabela física, mas frequentemente vira tabela.
- Relacionamento N:N precisa de tabela associativa no modelo relacional.

## 22.2 Relacional

- Chave primária não pode ser nula.
- Chave estrangeira referencia outra tabela.
- UNIQUE permite unicidade, mas não é igual a PK.
- Integridade referencial evita órfãos.
- Constraint CHECK valida domínio ou regra simples.

## 22.3 Normalização

- 1FN elimina grupos repetitivos.
- 2FN elimina dependência parcial.
- 3FN elimina dependência transitiva.
- Normalização reduz redundância.
- Desnormalização pode melhorar leitura, mas aumenta risco de inconsistência.

## 22.4 SQL

- WHERE filtra linhas.
- HAVING filtra grupos.
- DELETE remove registros.
- DROP remove estrutura.
- TRUNCATE remove todos os registros de forma direta.
- UPDATE sem WHERE atualiza tudo.
- DELETE sem WHERE exclui tudo.
- `NULL` deve ser testado com `IS NULL`.

## 22.5 Transações

- COMMIT confirma.
- ROLLBACK desfaz.
- ACID é base transacional.
- Durabilidade ocorre após commit.
- Isolamento trata concorrência.

## 22.6 NoSQL

- NoSQL não é sempre melhor.
- Documentos são bons para JSON e esquema flexível.
- Grafos são bons para relações complexas.
- Chave-valor é comum para cache.
- Colunar distribuído é comum para alta escala e grandes volumes.

## 22.7 Data Lake

- Data Lake não substitui automaticamente Data Warehouse.
- Sem governança, vira Data Swamp.
- Schema-on-read é comum em Data Lake.
- Dados não estruturados exigem tratamento e metadados.

---

# 23. Roteiro de estudo da disciplina

## Semana 1 — Modelagem e modelo relacional

Estude:

- modelo conceitual;
- modelo lógico;
- modelo físico;
- entidade;
- atributo;
- relacionamento;
- cardinalidade;
- chaves;
- integridade.

Prática:

- desenhar pequenos modelos;
- transformar N:N em tabela associativa.

## Semana 2 — Normalização e SQL

Estude:

- 1FN;
- 2FN;
- 3FN;
- anomalias;
- SELECT;
- JOIN;
- GROUP BY;
- HAVING;
- DDL;
- DML.

Prática:

- resolver consultas SQL;
- identificar problemas de normalização.

## Semana 3 — SGBD e propriedades

Estude:

- SGBD;
- índices;
- transações;
- ACID;
- concorrência;
- backup;
- replicação;
- particionamento.

Prática:

- diferenciar COMMIT e ROLLBACK;
- revisar níveis de isolamento.

## Semana 4 — NoSQL, memória, Data Lake e integração

Estude:

- NoSQL;
- chave-valor;
- documentos;
- colunar;
- grafos;
- bancos em memória;
- Big Data;
- Data Lake;
- dados estruturados e não estruturados;
- ETL/ELT;
- ingestão.

Prática:

- comparar tecnologias;
- montar quadros de uso por cenário.

---

# 24. Resumo de revisão rápida

## Modelagem

- Conceitual: negócio.
- Lógica: tabelas, colunas e chaves.
- Física: implementação no SGBD.
- Entidade: objeto do domínio.
- Atributo: característica.
- Relacionamento: associação.
- Cardinalidade: 1:1, 1:N, N:N.

## Relacional

- Tabela = relação.
- Linha = tupla.
- Coluna = atributo.
- PK identifica unicamente.
- FK referencia outra tabela.
- Integridade referencial evita inconsistência.

## Normalização

- 1FN: valores atômicos.
- 2FN: sem dependência parcial.
- 3FN: sem dependência transitiva.
- Desnormalização pode ser usada em BI.

## SQL

- SELECT consulta.
- CREATE/ALTER/DROP são DDL.
- INSERT/UPDATE/DELETE são DML.
- WHERE filtra linhas.
- HAVING filtra grupos.
- JOIN combina tabelas.

## SGBD

- Gerencia dados, segurança, transações, concorrência, backup e recuperação.
- Índices aceleram leitura, mas custam escrita.
- Otimizador escolhe plano de consulta.

## ACID

- Atomicidade: tudo ou nada.
- Consistência: estado válido.
- Isolamento: transações não interferem indevidamente.
- Durabilidade: commit persiste.

## NoSQL

- Chave-valor: cache e sessões.
- Documento: JSON e flexibilidade.
- Colunar: escala e grandes volumes.
- Grafo: relações complexas.

## Data Lake e Big Data

- Data Lake armazena dados variados e brutos.
- Big Data envolve volume, velocidade, variedade, veracidade e valor.
- Sem governança, Data Lake vira Data Swamp.

## Integração

- ETL: extrai, transforma e carrega.
- ELT: extrai, carrega e transforma.
- Arquivos exigem validação e controle.
- Integração via base pode gerar acoplamento.

---

# 25. Exercícios comentados

## Questão 1

A modelagem conceitual de dados tem como principal característica:

A) definir índices físicos e tablespaces.  
B) representar o domínio do negócio independentemente do SGBD.  
C) criar comandos SQL de manipulação.  
D) definir apenas permissões de usuários.  
E) substituir a modelagem lógica.

**Gabarito: B.**

Comentário: o modelo conceitual representa entidades, atributos e relacionamentos sem depender de tecnologia.

---

## Questão 2

A modelagem física está relacionada a:

A) entidades e relacionamentos em alto nível.  
B) implementação no SGBD, incluindo tipos, índices e armazenamento.  
C) apenas regras de negócio sem tecnologia.  
D) somente desenho de telas.  
E) exclusivamente documentação textual.

**Gabarito: B.**

Comentário: o modelo físico trata da implementação concreta.

---

## Questão 3

Em um banco relacional, uma chave primária:

A) pode identificar várias linhas iguais.  
B) pode ser nula em todos os registros.  
C) identifica unicamente cada registro da tabela.  
D) serve apenas para ordenar resultados.  
E) é sempre formada por texto.

**Gabarito: C.**

Comentário: chave primária identifica cada linha de forma única e não deve ser nula.

---

## Questão 4

Uma chave estrangeira serve para:

A) criptografar uma coluna.  
B) referenciar uma chave de outra tabela e implementar relacionamento.  
C) substituir todos os índices.  
D) armazenar imagens.  
E) excluir automaticamente qualquer tabela.

**Gabarito: B.**

Comentário: FK estabelece vínculo entre tabelas e ajuda na integridade referencial.

---

## Questão 5

Um relacionamento N:N em modelo relacional geralmente é implementado por:

A) uma coluna texto com vários valores.  
B) uma tabela associativa.  
C) remoção das chaves.  
D) duplicação de todas as tabelas.  
E) criação de backup.

**Gabarito: B.**

Comentário: relacionamentos muitos-para-muitos são resolvidos com tabela intermediária.

---

## Questão 6

A Primeira Forma Normal exige:

A) ausência de chave primária.  
B) valores atômicos e ausência de grupos repetitivos.  
C) dependência transitiva obrigatória.  
D) duplicação de campos.  
E) dados sem tipo definido.

**Gabarito: B.**

Comentário: 1FN elimina grupos repetitivos e campos multivalorados.

---

## Questão 7

A Segunda Forma Normal busca eliminar:

A) dependência parcial em relação à chave composta.  
B) todos os índices.  
C) comandos SELECT.  
D) qualquer chave estrangeira.  
E) dados históricos.

**Gabarito: A.**

Comentário: 2FN exige que atributos não chave dependam da chave inteira.

---

## Questão 8

A Terceira Forma Normal busca eliminar:

A) dependências transitivas.  
B) chaves primárias.  
C) todas as tabelas.  
D) comandos DDL.  
E) índices de consulta.

**Gabarito: A.**

Comentário: 3FN elimina dependências entre atributos não chave.

---

## Questão 9

Integridade referencial impede, por exemplo:

A) criação de índices.  
B) inserção de uma solicitação vinculada a cidadão inexistente.  
C) uso de SELECT.  
D) criação de tabelas.  
E) ordenação por nome.

**Gabarito: B.**

Comentário: integridade referencial mantém consistência entre tabelas relacionadas.

---

## Questão 10

Metadados são:

A) dados sobre dados.  
B) dados obrigatoriamente criptografados.  
C) apenas registros excluídos.  
D) comandos SQL de inserção.  
E) tabelas sem colunas.

**Gabarito: A.**

Comentário: metadados descrevem origem, estrutura, significado e regras dos dados.

---

## Questão 11

Na modelagem dimensional, uma tabela fato armazena:

A) eventos mensuráveis e medidas.  
B) apenas nomes de usuários.  
C) permissões do sistema operacional.  
D) comandos DDL.  
E) somente metadados.

**Gabarito: A.**

Comentário: fatos representam eventos analisáveis, como atendimentos ou pagamentos.

---

## Questão 12

Na modelagem dimensional, dimensões representam:

A) contexto de análise, como tempo, localidade e serviço.  
B) apenas valores numéricos somáveis.  
C) código-fonte da aplicação.  
D) permissões de acesso.  
E) arquivos de backup.

**Gabarito: A.**

Comentário: dimensões qualificam os fatos.

---

## Questão 13

O comando SQL usado para consultar dados é:

A) SELECT.  
B) CREATE.  
C) DROP.  
D) COMMIT.  
E) GRANT.

**Gabarito: A.**

Comentário: SELECT é usado para consulta.

---

## Questão 14

CREATE, ALTER e DROP pertencem à categoria:

A) DDL.  
B) DML.  
C) DQL apenas.  
D) TCL apenas.  
E) DCL apenas.

**Gabarito: A.**

Comentário: DDL define estruturas de dados.

---

## Questão 15

INSERT, UPDATE e DELETE pertencem à categoria:

A) DDL.  
B) DML.  
C) DCL.  
D) TCL.  
E) XML.

**Gabarito: B.**

Comentário: DML manipula dados.

---

## Questão 16

Em SQL, a cláusula WHERE é usada para:

A) filtrar linhas antes do agrupamento.  
B) filtrar grupos após agregação.  
C) criar banco de dados.  
D) confirmar transação.  
E) excluir tabela.

**Gabarito: A.**

Comentário: WHERE filtra registros. HAVING filtra grupos.

---

## Questão 17

Em SQL, HAVING é usado para:

A) filtrar grupos após GROUP BY.  
B) criar uma tabela.  
C) remover banco de dados.  
D) atualizar todos os registros.  
E) criar chave estrangeira.

**Gabarito: A.**

Comentário: HAVING atua sobre grupos agregados.

---

## Questão 18

Para testar valores nulos em SQL, usa-se:

A) = NULL.  
B) IS NULL.  
C) LIKE NULLS.  
D) BETWEEN NULL.  
E) IN NULL.

**Gabarito: B.**

Comentário: NULL representa ausência de valor e deve ser testado com IS NULL.

---

## Questão 19

Um INNER JOIN retorna:

A) todos os registros da esquerda, sempre.  
B) apenas registros com correspondência nas tabelas envolvidas.  
C) produto cartesiano sem condição.  
D) apenas registros sem correspondência.  
E) somente metadados.

**Gabarito: B.**

Comentário: INNER JOIN retorna correspondências.

---

## Questão 20

A propriedade ACID que garante “tudo ou nada” é:

A) atomicidade.  
B) consistência.  
C) isolamento.  
D) durabilidade.  
E) disponibilidade.

**Gabarito: A.**

Comentário: atomicidade garante que a transação seja integral ou desfeita.

---

## Questão 21

A propriedade ACID que garante persistência após COMMIT é:

A) atomicidade.  
B) consistência.  
C) isolamento.  
D) durabilidade.  
E) normalização.

**Gabarito: D.**

Comentário: durabilidade assegura que dados confirmados sobrevivam a falhas.

---

## Questão 22

COMMIT é usado para:

A) confirmar transação.  
B) excluir tabela.  
C) criar índice.  
D) consultar dados.  
E) definir chave primária.

**Gabarito: A.**

Comentário: COMMIT confirma alterações da transação.

---

## Questão 23

ROLLBACK é usado para:

A) desfazer alterações de uma transação.  
B) criar usuário.  
C) remover banco físico.  
D) ordenar consulta.  
E) compactar arquivo.

**Gabarito: A.**

Comentário: ROLLBACK desfaz alterações não confirmadas.

---

## Questão 24

Um banco NoSQL do tipo chave-valor é especialmente comum em:

A) cache e sessões.  
B) modelagem estritamente normalizada.  
C) substituição obrigatória de SQL.  
D) desenho de diagramas ER.  
E) edição de vídeos.

**Gabarito: A.**

Comentário: bancos chave-valor são muito usados para cache e dados de acesso rápido.

---

## Questão 25

Um banco orientado a documentos é adequado para:

A) dados em formato flexível, como JSON.  
B) apenas dados tabulares rígidos.  
C) impedir armazenamento de objetos.  
D) substituir todos os backups.  
E) executar código CSS.

**Gabarito: A.**

Comentário: documentos são úteis para estruturas flexíveis e semiestruturadas.

---

## Questão 26

Bancos de grafos são especialmente úteis para:

A) relações complexas entre entidades.  
B) apenas arquivos CSV simples.  
C) criação de índices B-tree tradicionais.  
D) eliminar relacionamentos.  
E) armazenar senhas em texto claro.

**Gabarito: A.**

Comentário: grafos representam nós e arestas, bons para relações complexas.

---

## Questão 27

Banco de dados em memória é caracterizado por:

A) armazenar dados principalmente em RAM para baixa latência.  
B) nunca usar cache.  
C) funcionar apenas em papel.  
D) impedir persistência em qualquer caso.  
E) substituir toda modelagem.

**Gabarito: A.**

Comentário: bancos em memória priorizam desempenho e baixa latência.

---

## Questão 28

Data Lake é:

A) repositório para armazenar grandes volumes de dados variados, muitas vezes brutos.  
B) banco transacional altamente normalizado apenas.  
C) comando SQL.  
D) índice de chave primária.  
E) constraint de integridade.

**Gabarito: A.**

Comentário: Data Lake armazena dados estruturados, semiestruturados e não estruturados.

---

## Questão 29

Dados não estruturados incluem:

A) imagens, vídeos, áudios e textos livres.  
B) apenas tabelas SQL.  
C) somente chaves primárias.  
D) apenas inteiros.  
E) comandos SELECT.

**Gabarito: A.**

Comentário: dados não estruturados não possuem estrutura tabular rígida.

---

## Questão 30

No ETL, a ordem correta é:

A) carregar, extrair e transformar.  
B) extrair, transformar e carregar.  
C) transformar, carregar e excluir.  
D) consultar, deletar e criar.  
E) indexar, agrupar e ordenar.

**Gabarito: B.**

Comentário: ETL significa Extract, Transform and Load.

---

# 26. Lista de pontos que merecem revisão constante

1. Banco de dados x SGBD.
2. Modelo conceitual x lógico x físico.
3. Entidade, atributo e relacionamento.
4. Cardinalidade 1:1, 1:N e N:N.
5. Chave primária, estrangeira, candidata, alternativa e composta.
6. Integridade de entidade, domínio, referencial e semântica.
7. 1FN, 2FN e 3FN.
8. Anomalias de inserção, atualização e exclusão.
9. Normalização x desnormalização.
10. Modelo relacional x multidimensional.
11. Fato, dimensão, medida e granularidade.
12. Esquema estrela e floco de neve.
13. SQL: SELECT, WHERE, JOIN, GROUP BY e HAVING.
14. DDL x DML.
15. DELETE x DROP x TRUNCATE.
16. ACID.
17. COMMIT e ROLLBACK.
18. Índices e impacto em leitura/escrita.
19. NoSQL: chave-valor, documentos, colunar e grafos.
20. Bancos em memória e cache.
21. Data Lake x Data Warehouse.
22. Dados estruturados, semiestruturados e não estruturados.
23. Avaliação de modelos de dados.
24. ETL x ELT.
25. Transferência de arquivos e integração via base.

---

# 27. Método de revisão ativa

Use fichas curtas por assunto.

## Modelo 1 — Normalização

**Tema:** 3FN  
**Conceito:** elimina dependência transitiva  
**Exemplo:** cidadão com nome do município dentro da tabela de cidadão  
**Correção:** criar tabela município  
**Pegadinha:** confundir dependência parcial com transitiva

## Modelo 2 — SQL

**Tema:** WHERE x HAVING  
**Conceito:** WHERE filtra linhas; HAVING filtra grupos  
**Exemplo:** filtrar status antes de agrupar; filtrar COUNT após GROUP BY  
**Pegadinha:** usar HAVING sem agregação quando WHERE resolveria

## Modelo 3 — NoSQL

**Tema:** banco de documentos  
**Conceito:** armazena documentos JSON/BSON com esquema flexível  
**Uso:** perfis, catálogos, dados semiestruturados  
**Pegadinha:** afirmar que NoSQL sempre substitui relacional

## Modelo 4 — Data Lake

**Tema:** Data Lake  
**Conceito:** armazena dados variados e brutos  
**Risco:** Data Swamp sem governança  
**Pegadinha:** achar que Data Lake dispensa catálogo e qualidade

---

# 28. Fontes-base para aprofundamento

Para ampliar o estudo, consulte materiais sobre:

- fundamentos de bancos de dados relacionais;
- modelagem entidade-relacionamento;
- normalização;
- SQL;
- documentação de SGBDs relacionais;
- modelagem dimensional;
- Data Warehouse;
- NoSQL;
- Big Data;
- Data Lakes;
- governança de dados;
- segurança e privacidade em bancos de dados.

Referências conceituais clássicas:

- Elmasri e Navathe — Sistemas de Banco de Dados.
- Silberschatz, Korth e Sudarshan — Sistema de Banco de Dados.
- C. J. Date — Introdução a Sistemas de Bancos de Dados.
- Ralph Kimball — modelagem dimensional.
- DAMA-DMBOK — gestão e governança de dados.

---

# 29. Conclusão da disciplina

Banco de Dados é uma disciplina estruturante para Desenvolvimento de Software. Ela sustenta aplicações, APIs, integrações, BI, Data Lakes, Big Data, segurança e governança. Para o concurso da DATAPREV, é essencial compreender tanto o modelo relacional tradicional quanto abordagens analíticas e modernas.

A FGV tende a cobrar diferenças conceituais, interpretação de comandos SQL, normalização, integridade, chaves, transações, SGBD, NoSQL e integração de dados. O candidato deve estudar com quadros comparativos e exemplos práticos, pois muitas questões apresentam cenários e exigem identificar o conceito correto.

A melhor estratégia é dominar primeiro a base relacional e SQL. Depois, avançar para modelagem dimensional, NoSQL, Data Lakes e integração de dados. Essa ordem evita confusão entre modelos transacionais, analíticos e distribuídos.

---

## Próxima disciplina sugerida

**Gestão e Governança de Tecnologia da Informação**, última disciplina pendente, abordando gerenciamento de projetos, abordagens tradicional/híbrida/ágil, Scrum, Lean, Kanban, processos e áreas de conhecimento, gestão de riscos, ITIL v4, COBIT 2019 e BPMN.
