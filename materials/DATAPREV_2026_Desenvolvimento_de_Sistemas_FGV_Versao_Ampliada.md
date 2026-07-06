# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Desenvolvimento de Sistemas
### Versão ampliada com conceituação teórica, comparativos, aplicações e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Desenvolvimento de Sistemas  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Desenvolvimento de Sistemas** é uma das mais extensas e importantes do Perfil 3 da DATAPREV. Ela reúne fundamentos de programação, orientação a objetos, arquitetura de software, tecnologias Java, desenvolvimento web, APIs, DevOps, Git, testes, metodologias ágeis, requisitos, frontend, protocolos de segurança, microsserviços, containers, UX, sistemas de gestão de conteúdo, inteligência artificial, análise de dados e Big Data.

O conteúdo do edital é amplo porque o cargo exige visão completa do ciclo de vida de software. O candidato não deve estudar apenas uma linguagem ou um framework. É necessário compreender como sistemas são concebidos, implementados, testados, integrados, versionados, publicados, monitorados, protegidos e mantidos.

A FGV costuma cobrar esse tipo de disciplina de forma conceitual e aplicada. A banca pode perguntar:

- qual tecnologia é mais adequada para determinado cenário;
- diferença entre arquitetura monolítica, SOA e microsserviços;
- diferença entre REST e SOAP;
- papel de JPA, Hibernate, Spring Boot e Jakarta EE;
- finalidade de Swagger/OpenAPI;
- função de testes unitários, de integração e TDD;
- princípios de Clean Code;
- objetivo do DevOps;
- diferença entre Scrum e Kanban;
- uso de Story Points e Pontos de Função;
- papel de Git em gestão de configuração;
- diferenças entre SPA, PWA e aplicações tradicionais;
- relação entre HTTPS, TLS e segurança;
- conceitos de containers, API gateway, orquestração e transações distribuídas.

Este material foi organizado em blocos temáticos para facilitar o estudo.

---

# 1. Como estudar Desenvolvimento de Sistemas para a FGV

## 1.1 Conceito geral

Desenvolvimento de sistemas é o processo de criar, evoluir e manter soluções computacionais capazes de atender necessidades de usuários, organizações e políticas públicas. Esse processo envolve análise de requisitos, projeto, implementação, testes, implantação, operação, manutenção e melhoria contínua.

Em concursos, a disciplina não costuma exigir que o candidato escreva código longo. O foco está em reconhecer conceitos, boas práticas, tecnologias, arquitetura e diferenças entre abordagens.

## 1.2 O que a FGV costuma cobrar

A FGV tende a cobrar:

- definições conceituais;
- diferenças entre tecnologias semelhantes;
- vantagens e desvantagens;
- relação entre problema e solução técnica;
- boas práticas de arquitetura;
- princípios de desenvolvimento seguro;
- ciclo de vida de software;
- ferramentas e frameworks;
- interpretação de cenários.

A banca pode apresentar um cenário como:

> Uma organização deseja expor funcionalidades para múltiplos sistemas consumidores, com documentação padronizada e comunicação via HTTP usando JSON.

A resposta provavelmente envolverá:

- API REST;
- OpenAPI/Swagger;
- JSON;
- HTTP;
- autenticação/autorização.

## 1.3 Estratégia de estudo

Use três níveis:

1. **Conceitos fundamentais:** linguagem, orientação a objetos, arquitetura, testes, requisitos.
2. **Tecnologias e frameworks:** Java, JPA, Hibernate, Spring, JSF, PrimeFaces, Git, SonarQube.
3. **Aplicação em cenários:** quando usar REST, mensageria, microsserviços, API gateway, containers, DevOps.

## 1.4 Relação com a DATAPREV

A DATAPREV atua com sistemas públicos, serviços digitais, processamento de dados, integração entre órgãos, segurança da informação, bases cadastrais e aplicações críticas. Por isso, o candidato deve pensar em desenvolvimento com foco em:

- confiabilidade;
- escalabilidade;
- segurança;
- interoperabilidade;
- governança;
- manutenção;
- observabilidade;
- acessibilidade;
- proteção de dados;
- continuidade do serviço.

---

# 2. Desenvolvimento de sistemas

## 2.1 Conceito geral

Desenvolver sistemas significa transformar necessidades em soluções de software. Um sistema pode ser uma aplicação web, aplicativo móvel, API, serviço de integração, sistema transacional, plataforma analítica, portal corporativo ou solução automatizada.

O processo geralmente envolve:

1. levantamento de requisitos;
2. análise;
3. modelagem;
4. projeto de arquitetura;
5. implementação;
6. testes;
7. implantação;
8. monitoramento;
9. manutenção;
10. evolução.

## 2.2 Ciclo de vida de desenvolvimento de software

O ciclo de vida de desenvolvimento de software, conhecido como SDLC, organiza as etapas pelas quais um sistema passa.

Modelos comuns:

- cascata;
- incremental;
- iterativo;
- ágil;
- DevOps;
- híbrido.

## 2.3 Modelo cascata

No modelo cascata, as fases ocorrem em sequência:

```text
Requisitos → Análise → Projeto → Implementação → Testes → Implantação → Manutenção
```

Vantagens:

- planejamento claro;
- documentação estruturada;
- útil em projetos com requisitos estáveis.

Desvantagens:

- pouca flexibilidade;
- mudanças tardias são caras;
- feedback do usuário pode chegar tarde.

## 2.4 Desenvolvimento iterativo e incremental

No desenvolvimento iterativo, o sistema é refinado em ciclos. No incremental, novas partes são adicionadas progressivamente.

Vantagens:

- entrega gradual;
- feedback mais rápido;
- redução de riscos;
- adaptação a mudanças.

## 2.5 Desenvolvimento ágil

O desenvolvimento ágil valoriza entregas frequentes, colaboração com o cliente, adaptação a mudanças e melhoria contínua.

Princípios gerais:

- entregar valor cedo;
- responder a mudanças;
- trabalhar de forma colaborativa;
- melhorar continuamente;
- manter simplicidade;
- obter feedback constante.

---

# 3. Java

## 3.1 Conceito geral

Java é uma linguagem de programação orientada a objetos, fortemente tipada, multiplataforma e amplamente utilizada em sistemas corporativos. A expressão “Java versão 6 ou superior”, presente no edital, indica que o candidato deve compreender fundamentos da linguagem e sua aplicação em ambientes empresariais.

A principal característica do Java é o uso da JVM, a Máquina Virtual Java. O código-fonte é compilado para bytecode, que pode ser executado em diferentes sistemas operacionais com uma JVM compatível.

Ideia central:

```text
Write once, run anywhere
```

Ou seja: escreva uma vez, execute em vários ambientes.

## 3.2 JVM, JRE e JDK

## JVM

Java Virtual Machine. Executa o bytecode Java.

## JRE

Java Runtime Environment. Ambiente necessário para executar aplicações Java.

## JDK

Java Development Kit. Conjunto de ferramentas para desenvolver aplicações Java, incluindo compilador, bibliotecas e ferramentas de desenvolvimento.

## 3.3 Características do Java

- orientação a objetos;
- portabilidade;
- gerenciamento automático de memória;
- tipagem estática;
- suporte a multithreading;
- grande ecossistema;
- bibliotecas maduras;
- uso corporativo consolidado;
- compatibilidade com frameworks robustos.

## 3.4 Orientação a objetos em Java

Java usa classes e objetos.

Classe:

```text
modelo ou estrutura que define atributos e comportamentos.
```

Objeto:

```text
instância concreta de uma classe.
```

Exemplo conceitual:

```java
class Usuario {
    String nome;
    String email;

    void autenticar() {
        // lógica de autenticação
    }
}
```

## 3.5 Encapsulamento

Encapsulamento é o princípio de esconder detalhes internos e expor apenas o necessário.

Exemplo:

- atributos privados;
- métodos públicos controlando acesso;
- validações internas.

Benefícios:

- proteção de estado;
- redução de acoplamento;
- manutenção mais segura.

## 3.6 Herança

Herança permite que uma classe reutilize características de outra.

Exemplo:

```text
Pessoa
 ├── Servidor
 └── Candidato
```

Cuidado: herança deve ser usada quando houver relação real de especialização. Uso indevido pode gerar acoplamento excessivo.

## 3.7 Polimorfismo

Polimorfismo permite que diferentes classes sejam tratadas por uma mesma interface ou superclasse.

Exemplo:

```text
Pagamento
 ├── PagamentoPix
 ├── PagamentoCartao
 └── PagamentoBoleto
```

Cada tipo implementa o processamento de forma diferente.

## 3.8 Interface

Interface define um contrato de comportamento.

Exemplo:

```java
interface RepositorioUsuario {
    Usuario buscarPorId(Long id);
}
```

Uma classe implementa a interface e fornece o comportamento.

## 3.9 Exceções

Java usa exceções para tratar erros e situações anormais.

Tipos gerais:

- checked exceptions;
- unchecked exceptions;
- errors.

Boa prática:

- não capturar exceções genericamente sem tratamento;
- registrar logs adequados;
- lançar exceções significativas;
- evitar esconder erros.

## 3.10 Collections

Collections são estruturas de dados úteis.

Principais interfaces:

- List;
- Set;
- Map;
- Queue.

Exemplos:

- List permite elementos repetidos e ordem.
- Set não permite duplicidade.
- Map armazena chave e valor.

## 3.11 Java em sistemas corporativos

Java é muito usado em:

- sistemas bancários;
- sistemas governamentais;
- APIs;
- aplicações web;
- sistemas transacionais;
- microsserviços;
- processamento em lote;
- integrações corporativas.

---

# 4. Java EE, Jakarta EE e JPA

## 4.1 Java EE

Java EE, antigo Java Platform, Enterprise Edition, é um conjunto de especificações para desenvolvimento de aplicações corporativas em Java.

Ele inclui tecnologias para:

- aplicações web;
- persistência;
- transações;
- injeção de dependência;
- segurança;
- mensageria;
- serviços distribuídos.

## 4.2 Jakarta EE

Jakarta EE é a evolução do Java EE sob responsabilidade da Eclipse Foundation. Após a transição da Oracle para a Eclipse Foundation, as especificações passaram a usar o nome Jakarta.

Atenção para prova:

> Java EE e Jakarta EE estão ligados ao desenvolvimento corporativo em Java; Jakarta EE é a evolução do ecossistema de especificações empresariais.

## 4.3 Especificação x implementação

Uma especificação define o padrão. Uma implementação executa esse padrão.

Exemplo:

- JPA é uma especificação de persistência.
- Hibernate é uma implementação popular de JPA.

Esse ponto é muito cobrado.

## 4.4 JPA

JPA significa Java Persistence API, ou Jakarta Persistence nas versões mais recentes. É uma especificação para mapeamento objeto-relacional.

Ela permite mapear classes Java para tabelas de banco de dados.

Exemplo conceitual:

```java
@Entity
class Usuario {
    @Id
    private Long id;

    private String nome;
}
```

A classe Usuario representa uma tabela ou entidade persistente.

## 4.5 ORM

ORM significa Object-Relational Mapping. É a técnica de mapear objetos de uma linguagem orientada a objetos para tabelas relacionais.

Benefícios:

- reduz código SQL repetitivo;
- facilita persistência de objetos;
- melhora produtividade;
- integra modelo de domínio ao banco.

Riscos:

- consultas ineficientes;
- problema N+1;
- abstração excessiva;
- dificuldade em cenários complexos.

## 4.6 EntityManager

EntityManager é a interface central da JPA para gerenciar entidades.

Funções:

- persistir;
- buscar;
- atualizar;
- remover;
- controlar ciclo de vida de entidades.

## 4.7 JPQL

JPQL é uma linguagem de consulta orientada a entidades, semelhante ao SQL, mas baseada no modelo de objetos.

Exemplo:

```java
select u from Usuario u where u.email = :email
```

## 4.8 Hibernate

Hibernate é um framework ORM e uma das implementações mais conhecidas da especificação JPA.

Recursos:

- mapeamento objeto-relacional;
- cache;
- lazy loading;
- gerenciamento de entidades;
- geração de SQL;
- integração com Spring.

## 4.9 Lazy loading e eager loading

## Lazy loading

Carrega dados relacionados apenas quando necessário.

Vantagem:
- evita carregamento excessivo.

Risco:
- pode gerar problema N+1.

## Eager loading

Carrega dados relacionados imediatamente.

Vantagem:
- reduz consultas posteriores.

Risco:
- pode carregar dados demais.

## 4.10 Transações

Transação é uma unidade lógica de trabalho que deve ser concluída integralmente ou desfeita.

Propriedades ACID:

- Atomicidade;
- Consistência;
- Isolamento;
- Durabilidade.

Em aplicações corporativas, transações são essenciais para integridade de dados.

---

# 5. JavaScript

## 5.1 Conceito geral

JavaScript é uma linguagem de programação amplamente usada no desenvolvimento web. Originalmente associada ao navegador, hoje também é usada no backend, em aplicações mobile, desktop, automação e ferramentas de desenvolvimento.

No frontend, JavaScript permite criar interfaces dinâmicas e interativas.

## 5.2 Características

- linguagem interpretada ou just-in-time;
- tipagem dinâmica;
- baseada em protótipos;
- funções como objetos de primeira classe;
- execução assíncrona;
- forte presença no ecossistema web.

## 5.3 DOM

DOM significa Document Object Model. É a representação da página HTML como uma árvore de objetos manipulável por JavaScript.

Exemplo:

- alterar texto;
- esconder elementos;
- reagir a cliques;
- validar formulários;
- atualizar conteúdo sem recarregar a página.

## 5.4 Assincronismo

JavaScript trabalha muito com operações assíncronas, como requisições HTTP.

Conceitos:

- callbacks;
- promises;
- async/await;
- event loop.

Exemplo:

```javascript
async function carregarDados() {
  const resposta = await fetch("/api/usuarios");
  const dados = await resposta.json();
  return dados;
}
```

## 5.5 JavaScript no backend

Com Node.js, JavaScript pode ser usado no servidor.

Aplicações:

- APIs;
- microsserviços;
- aplicações em tempo real;
- ferramentas de build;
- automação.

---

# 6. Frameworks Java: JUnit, JSF, PrimeFaces, Spring, Spring Boot e Spring Cloud

## 6.1 JUnit

JUnit é um framework para testes automatizados em Java, especialmente testes unitários.

Objetivo:

- verificar se unidades pequenas de código funcionam corretamente;
- automatizar regressões;
- apoiar TDD;
- aumentar confiança em alterações.

Exemplo conceitual:

```java
@Test
void deveSomarDoisNumeros() {
    assertEquals(4, calculadora.somar(2, 2));
}
```

## 6.2 JSF

JSF, JavaServer Faces, é uma tecnologia Java para construção de interfaces web baseadas em componentes.

Características:

- abordagem orientada a componentes;
- integração com Java EE/Jakarta EE;
- ciclo de vida próprio;
- páginas com Facelets;
- managed beans;
- validação e conversão.

## 6.3 PrimeFaces

PrimeFaces é uma biblioteca de componentes para JSF. Fornece componentes prontos de interface, como tabelas, calendários, diálogos, gráficos, menus e formulários.

Benefícios:

- produtividade;
- padronização visual;
- componentes ricos;
- integração com JSF.

## 6.4 Spring Framework

Spring é um framework Java amplo que facilita o desenvolvimento de aplicações corporativas.

Conceitos centrais:

- inversão de controle;
- injeção de dependência;
- programação orientada a aspectos;
- integração com persistência;
- segurança;
- web MVC;
- transações.

## 6.5 Inversão de controle

Inversão de controle significa que o framework gerencia a criação e o ciclo de vida dos objetos.

Em vez de a classe criar suas dependências manualmente, o contêiner injeta as dependências.

Benefícios:

- baixo acoplamento;
- testabilidade;
- organização;
- flexibilidade.

## 6.6 Injeção de dependência

Exemplo conceitual:

```java
@Service
class UsuarioService {
    private final UsuarioRepository repository;

    UsuarioService(UsuarioRepository repository) {
        this.repository = repository;
    }
}
```

A dependência é fornecida externamente.

## 6.7 Spring Boot

Spring Boot simplifica a criação de aplicações Spring. Ele reduz configuração manual e favorece aplicações stand-alone, com servidor embutido e configuração automática.

Benefícios:

- rapidez para iniciar projetos;
- autoconfiguração;
- starters;
- servidor embutido;
- métricas e saúde via Actuator;
- facilidade para APIs REST e microsserviços.

## 6.8 Spring Cloud

Spring Cloud oferece ferramentas para padrões comuns em sistemas distribuídos.

Exemplos:

- service discovery;
- configuração centralizada;
- circuit breaker;
- roteamento;
- balanceamento;
- gateway;
- comunicação entre serviços.

## 6.9 Quando usar cada um

| Tecnologia | Uso principal |
|---|---|
| JUnit | Testes automatizados |
| Hibernate | Persistência ORM |
| JSF | Interface web baseada em componentes |
| PrimeFaces | Componentes visuais para JSF |
| Spring | Base para aplicações corporativas |
| Spring Boot | Criação rápida de aplicações Spring |
| Spring Cloud | Padrões de sistemas distribuídos |

---

# 7. Desenvolvimento mobile: Android e iOS

## 7.1 Conceito geral

Desenvolvimento mobile envolve criação de aplicações para dispositivos móveis, como smartphones e tablets.

Principais plataformas:

- Android;
- iOS.

## 7.2 Android

Android é o sistema operacional móvel do Google, baseado em Linux. Aplicações Android podem ser desenvolvidas com Kotlin ou Java.

Conceitos importantes:

- Activity;
- Fragment;
- Intent;
- ViewModel;
- permissões;
- ciclo de vida;
- armazenamento local;
- notificações;
- consumo de APIs.

## 7.3 iOS

iOS é o sistema operacional móvel da Apple. Aplicações iOS são desenvolvidas principalmente com Swift.

Conceitos importantes:

- ViewController;
- SwiftUI;
- UIKit;
- ciclo de vida;
- permissões;
- notificações;
- integração com serviços Apple.

## 7.4 Desenvolvimento híbrido e multiplataforma

Ferramentas multiplataforma permitem criar aplicações para Android e iOS com uma base de código comum.

Exemplos:

- React Native;
- Flutter;
- Ionic.

Vantagens:

- reaproveitamento de código;
- menor custo;
- entrega mais rápida.

Desvantagens:

- limitações em recursos nativos;
- dependência de frameworks;
- possíveis desafios de desempenho.

## 7.5 Mobile e APIs

Aplicações mobile geralmente consomem APIs REST ou GraphQL.

Cuidados:

- autenticação segura;
- armazenamento seguro de tokens;
- criptografia em trânsito;
- tratamento offline;
- economia de bateria;
- usabilidade em telas pequenas;
- acessibilidade.

---

# 8. Ferramentas low-code e no-code

## 8.1 Conceito geral

Ferramentas low-code e no-code permitem criar aplicações com menor necessidade de codificação manual.

## 8.2 Low-code

Low-code exige pouca codificação, mas permite customizações por código.

Indicado para:

- aplicações internas;
- fluxos administrativos;
- protótipos;
- automações;
- CRUDs simples;
- integrações rápidas.

## 8.3 No-code

No-code busca permitir desenvolvimento sem programação, usando interfaces visuais.

Indicado para:

- usuários de negócio;
- automações simples;
- formulários;
- dashboards;
- fluxos básicos.

## 8.4 Vantagens

- rapidez;
- produtividade;
- menor barreira técnica;
- prototipação;
- envolvimento do negócio;
- redução de backlog simples.

## 8.5 Riscos

- shadow IT;
- baixa governança;
- dificuldade de manutenção;
- dependência de fornecedor;
- limitações de customização;
- segurança;
- integração complexa;
- escalabilidade limitada.

## 8.6 Pegadinha de prova

Errado:

> Low-code elimina totalmente a necessidade de desenvolvedores.

Correto:

> Low-code reduz codificação em certos cenários, mas ainda exige governança, integração, segurança, arquitetura e manutenção.

---

# 9. Análise estática de código, Clean Code e SonarQube

## 9.1 Análise estática de código

Análise estática examina o código-fonte sem executá-lo.

Ela busca identificar:

- bugs;
- vulnerabilidades;
- code smells;
- duplicidade;
- baixa cobertura;
- complexidade elevada;
- padrões inconsistentes;
- violações de estilo.

## 9.2 Clean Code

Clean Code é um conjunto de práticas para tornar o código mais legível, simples, testável e sustentável.

Princípios:

- nomes claros;
- funções pequenas;
- responsabilidade única;
- baixa duplicação;
- simplicidade;
- baixo acoplamento;
- alta coesão;
- tratamento adequado de erros;
- testes automatizados;
- código autoexplicativo.

## 9.3 Code smell

Code smell é um indício de problema no código, ainda que não seja necessariamente bug.

Exemplos:

- método longo;
- classe grande;
- duplicação;
- muitos parâmetros;
- nomes confusos;
- condicionais complexas;
- comentários explicando código ruim;
- acoplamento excessivo.

## 9.4 SonarQube

SonarQube é uma ferramenta de análise contínua da qualidade do código.

Ele pode avaliar:

- bugs;
- vulnerabilidades;
- security hotspots;
- duplicações;
- cobertura de testes;
- complexidade;
- manutenibilidade;
- confiabilidade;
- segurança.

## 9.5 Quality Gate

Quality Gate é um conjunto de critérios mínimos para aceitar ou rejeitar o código em um pipeline.

Exemplos de critérios:

- cobertura mínima;
- ausência de vulnerabilidades críticas;
- duplicação abaixo de limite;
- bugs bloqueantes zerados.

## 9.6 Relação com DevOps

Análise estática pode ser integrada a pipelines CI/CD para impedir que código de baixa qualidade avance para produção.

---

# 10. Arquitetura de software

## 10.1 Conceito geral

Arquitetura de software é a organização fundamental de um sistema: seus componentes, responsabilidades, relações, decisões técnicas e restrições.

Ela responde perguntas como:

- quais módulos o sistema terá?
- como os componentes se comunicam?
- onde ficam regras de negócio?
- como persistir dados?
- como garantir segurança?
- como escalar?
- como integrar com outros sistemas?
- como monitorar?

## 10.2 Objetivos da arquitetura

- manutenibilidade;
- escalabilidade;
- segurança;
- desempenho;
- disponibilidade;
- testabilidade;
- interoperabilidade;
- reutilização;
- evolução;
- redução de riscos.

## 10.3 Arquitetura monolítica

Em uma arquitetura monolítica, a aplicação é implantada como uma única unidade.

Vantagens:

- simplicidade inicial;
- menor complexidade operacional;
- deploy único;
- transações mais simples.

Desvantagens:

- acoplamento;
- dificuldade de escalar partes isoladas;
- deploys mais arriscados;
- manutenção difícil em sistemas grandes.

## 10.4 Arquitetura em camadas

Organiza o sistema em camadas.

Exemplo:

```text
Apresentação
Aplicação
Domínio/Negócio
Persistência
Banco de dados
```

Vantagens:

- separação de responsabilidades;
- organização;
- manutenção.

Riscos:

- camadas anêmicas;
- excesso de passagem de dados;
- acoplamento indevido.

## 10.5 Interoperabilidade

Interoperabilidade é a capacidade de sistemas diferentes trocarem informações e usarem essas informações de forma consistente.

Exemplos:

- sistemas públicos integrados;
- APIs entre órgãos;
- troca de dados via XML ou JSON;
- mensageria;
- padrões abertos;
- autenticação federada.

## 10.6 SOA — Arquitetura Orientada a Serviços

SOA organiza funcionalidades como serviços reutilizáveis, que podem ser consumidos por diferentes aplicações.

Características:

- serviços bem definidos;
- contratos;
- interoperabilidade;
- reuso;
- integração corporativa;
- governança.

SOA é mais antiga que microsserviços e frequentemente associada a web services SOAP, barramentos corporativos e serviços empresariais.

## 10.7 Web services

Web services permitem comunicação entre sistemas pela rede.

Tipos comuns:

- SOAP;
- RESTful APIs.

## 10.8 Mensageria

Mensageria permite comunicação assíncrona entre sistemas por meio de filas ou tópicos.

Conceitos:

- produtor;
- consumidor;
- fila;
- tópico;
- broker;
- mensagem;
- publicação/assinatura.

Exemplos de uso:

- processamento assíncrono;
- integração entre sistemas;
- desacoplamento;
- tolerância a falhas;
- eventos de negócio.

## 10.9 Comunicação síncrona x assíncrona

## Síncrona

O cliente espera a resposta.

Exemplo:

```text
API REST
```

## Assíncrona

O emissor envia uma mensagem e não precisa esperar processamento imediato.

Exemplo:

```text
fila de mensagens
```

## 10.10 API

API é uma interface que permite que sistemas ou componentes se comuniquem.

Uma API define:

- operações disponíveis;
- formato de entrada;
- formato de saída;
- autenticação;
- erros;
- contratos;
- regras de uso.

## 10.11 Swagger/OpenAPI

Swagger é um conjunto de ferramentas associado à especificação OpenAPI. OpenAPI descreve APIs REST de forma padronizada.

Permite documentar:

- endpoints;
- métodos HTTP;
- parâmetros;
- corpo da requisição;
- respostas;
- códigos de erro;
- autenticação.

Benefícios:

- documentação interativa;
- geração de clientes;
- padronização;
- comunicação entre equipes;
- testes manuais facilitados.

## 10.12 Servidor web x servidor de aplicações

## Servidor web

Focado em servir conteúdo HTTP, como páginas estáticas, arquivos, proxy reverso e balanceamento.

Exemplos:

- Apache HTTP Server;
- Nginx.

## Servidor de aplicações

Executa lógica de negócio e aplicações dinâmicas.

Exemplos:

- WildFly;
- Payara;
- WebLogic;
- Tomcat, em certos contextos web Java.

---

# 11. Ambientes Internet, extranet, intranet e portal

## 11.1 Internet

Rede pública global.

Características:

- acesso amplo;
- ambiente aberto;
- maior exposição a riscos;
- necessidade de segurança forte;
- serviços públicos digitais.

## 11.2 Intranet

Rede privada interna de uma organização.

Uso:

- comunicação interna;
- sistemas administrativos;
- documentos internos;
- serviços corporativos.

## 11.3 Extranet

Extensão controlada da intranet para usuários externos autorizados.

Exemplos:

- fornecedores;
- parceiros;
- órgãos conveniados;
- prestadores de serviço.

## 11.4 Portal

Portal é um ambiente centralizado que reúne informações, serviços, sistemas e funcionalidades para determinado público.

Exemplos:

- portal do cidadão;
- portal corporativo;
- portal de serviços;
- portal de transparência.

## 11.5 Comparativo

| Ambiente | Público | Controle |
|---|---|---|
| Internet | geral | aberto |
| Intranet | interno | restrito |
| Extranet | parceiros autorizados | controlado |
| Portal | público ou específico | depende do objetivo |

---

# 12. XML, XSLT, UDDI, REST e JSON

## 12.1 XML

XML é uma linguagem de marcação usada para estruturar dados.

Exemplo:

```xml
<usuario>
  <nome>Ana</nome>
  <email>ana@example.com</email>
</usuario>
```

Características:

- extensível;
- legível;
- estruturado;
- usado em integrações;
- mais verboso que JSON.

## 12.2 XSLT

XSLT é uma linguagem usada para transformar documentos XML em outros formatos, como HTML, texto ou outro XML.

Exemplo de uso:

- transformar XML de dados em página HTML;
- converter estrutura XML de um padrão para outro.

## 12.3 UDDI

UDDI é um padrão associado à publicação e descoberta de web services, especialmente no contexto SOAP/SOA.

Uso:

- catálogo de serviços;
- descoberta de serviços;
- registro de metadados.

Hoje é menos comum em arquiteturas modernas, mas pode aparecer em questões históricas sobre SOA.

## 12.4 JSON

JSON é um formato leve de troca de dados.

Exemplo:

```json
{
  "nome": "Ana",
  "email": "ana@example.com"
}
```

Características:

- leve;
- legível;
- muito usado em APIs REST;
- compatível com JavaScript;
- menos verboso que XML.

## 12.5 REST

REST é um estilo arquitetural para sistemas distribuídos, muito usado em APIs HTTP.

Princípios comuns:

- recursos identificados por URI;
- uso de métodos HTTP;
- stateless;
- representação de recursos;
- cache quando aplicável;
- interface uniforme.

## 12.6 Métodos HTTP em REST

| Método | Uso típico |
|---|---|
| GET | consultar |
| POST | criar/processar |
| PUT | substituir |
| PATCH | atualizar parcialmente |
| DELETE | remover |

## 12.7 SOAP x REST

| Aspecto | SOAP | REST |
|---|---|---|
| Natureza | protocolo | estilo arquitetural |
| Formato comum | XML | JSON ou XML |
| Contrato | WSDL | OpenAPI, documentação |
| Uso típico | integrações corporativas formais | APIs web modernas |
| Complexidade | maior | menor |
| Estado | depende | geralmente stateless |

---

# 13. DevOps

## 13.1 Conceito geral

DevOps é uma cultura e conjunto de práticas que aproximam desenvolvimento e operações, buscando entregar software com mais frequência, qualidade e confiabilidade.

Não é apenas uma ferramenta. É uma mudança cultural e organizacional.

## 13.2 Objetivos

- reduzir tempo entre desenvolvimento e produção;
- aumentar qualidade;
- automatizar processos;
- melhorar colaboração;
- reduzir falhas de implantação;
- monitorar sistemas;
- responder rapidamente a incidentes.

## 13.3 CI/CD

## Integração Contínua — CI

Prática de integrar código frequentemente, executando builds e testes automatizados.

## Entrega/Implantação Contínua — CD

Automatiza etapas de entrega e implantação.

Diferença comum:

- Continuous Delivery: entrega pronta para produção, com aprovação manual.
- Continuous Deployment: implantação automática em produção após validações.

## 13.4 Pipeline

Pipeline é uma sequência automatizada de etapas.

Exemplo:

```text
commit → build → testes → análise estática → empacotamento → deploy → monitoramento
```

## 13.5 Infraestrutura como Código

Infraestrutura como Código, ou IaC, consiste em gerenciar infraestrutura por arquivos versionados.

Benefícios:

- reprodutibilidade;
- auditoria;
- automação;
- padronização;
- redução de erros manuais.

## 13.6 Observabilidade

Observabilidade envolve entender o comportamento de um sistema em produção.

Pilares comuns:

- logs;
- métricas;
- traces.

Objetivo:

- detectar problemas;
- investigar falhas;
- medir desempenho;
- apoiar melhoria contínua.

---

# 14. Git e gestão da configuração

## 14.1 Conceito geral

Git é um sistema de controle de versão distribuído. Ele registra alterações em arquivos ao longo do tempo, permitindo recuperar versões, comparar mudanças, trabalhar em paralelo e colaborar.

Controle de versão é essencial para desenvolvimento profissional.

## 14.2 Repositório

Repositório é o local onde o histórico do projeto é armazenado.

Pode ser:

- local;
- remoto.

## 14.3 Commit

Commit é um registro de alteração.

Boa prática:

- commits pequenos;
- mensagens claras;
- uma ideia por commit;
- evitar incluir segredos.

## 14.4 Branch

Branch é uma linha de desenvolvimento.

Usos:

- desenvolver funcionalidade;
- corrigir bug;
- testar mudança;
- preparar release.

## 14.5 Merge

Merge combina alterações de uma branch em outra.

Pode gerar conflitos quando o mesmo trecho foi alterado em branches diferentes.

## 14.6 Pull request / merge request

É uma solicitação de integração de código, geralmente acompanhada de revisão.

Benefícios:

- revisão por pares;
- discussão;
- rastreabilidade;
- qualidade;
- integração com CI.

## 14.7 Tags

Tags marcam pontos específicos do histórico, geralmente versões.

Exemplo:

```text
v1.0.0
v2.1.3
```

## 14.8 Gestão da configuração

Gestão da configuração controla versões, ambientes, artefatos, dependências e mudanças.

Em software, envolve:

- código-fonte;
- configurações;
- scripts;
- dependências;
- documentação;
- infraestrutura;
- releases.

## 14.9 Estratégias de branching

Exemplos:

- Git Flow;
- trunk-based development;
- GitHub Flow.

A escolha depende do contexto, frequência de entrega e governança.

---

# 15. Testes de software

## 15.1 Conceito geral

Testes de software são atividades destinadas a verificar se um sistema atende aos requisitos e identificar defeitos antes que causem impacto em produção.

Testar não prova ausência total de defeitos, mas reduz riscos.

## 15.2 Teste unitário

Verifica uma pequena unidade de código, como método ou classe.

Características:

- rápido;
- isolado;
- automatizável;
- executado frequentemente.

## 15.3 Teste de integração

Verifica a interação entre componentes.

Exemplos:

- aplicação e banco;
- serviço e fila;
- API e autenticação;
- integração entre sistemas.

## 15.4 Teste funcional

Verifica se uma funcionalidade atende ao requisito.

Exemplo:

> O sistema deve permitir cadastro de usuário com CPF válido.

## 15.5 Teste de regressão

Garante que mudanças não quebraram funcionalidades existentes.

Muito importante em sistemas grandes e legados.

## 15.6 Teste de usabilidade

Avalia se o usuário consegue usar o sistema com facilidade, eficiência e satisfação.

Critérios:

- clareza;
- facilidade de navegação;
- tempo de execução de tarefas;
- erros do usuário;
- acessibilidade;
- satisfação.

## 15.7 Teste automatizado

Teste executado por ferramenta ou script.

Benefícios:

- repetibilidade;
- velocidade;
- integração com CI/CD;
- redução de erro humano.

## 15.8 TDD

TDD significa Test-Driven Development.

Ciclo:

```text
Red → Green → Refactor
```

1. Escrever teste que falha.
2. Implementar código mínimo para passar.
3. Refatorar mantendo testes verdes.

Benefícios:

- melhor design;
- código testável;
- segurança para mudanças;
- documentação viva.

## 15.9 Gestão do ciclo de vida de testes

Envolve:

- planejamento;
- projeto de casos;
- preparação de ambiente;
- execução;
- registro de defeitos;
- reteste;
- regressão;
- relatório;
- encerramento.

## 15.10 Pirâmide de testes

A pirâmide sugere maior quantidade de testes unitários, quantidade intermediária de testes de integração e menor quantidade de testes ponta a ponta, por serem mais lentos e frágeis.

---

# 16. RPA — Robotic Process Automation

## 16.1 Conceito geral

RPA é automação de tarefas repetitivas baseadas em regras, normalmente realizadas em interfaces de sistemas.

Exemplos:

- copiar dados de uma planilha para sistema;
- preencher formulários;
- consultar informações em portais;
- gerar relatórios;
- movimentar arquivos;
- executar rotinas administrativas.

## 16.2 RPA x integração via API

RPA automatiza ações na interface, simulando atividades humanas.

API integra sistemas diretamente.

Comparativo:

| Aspecto | RPA | API |
|---|---|---|
| Camada | interface | sistema |
| Robustez | menor | maior |
| Uso | sistemas legados sem integração | integração estruturada |
| Manutenção | pode quebrar com mudança de tela | depende de contrato |

## 16.3 Vantagens

- rápida automação;
- útil em sistemas legados;
- reduz trabalho repetitivo;
- pode gerar ganhos rápidos.

## 16.4 Limitações

- fragilidade;
- dependência da interface;
- dificuldade de escala;
- necessidade de governança;
- risco de automação de processo ruim.

---

# 17. Metodologias ágeis: Scrum, Kanban e XP

## 17.1 Scrum

Scrum é um framework ágil para desenvolver produtos complexos.

Papéis:

- Product Owner;
- Scrum Master;
- Developers.

Eventos:

- Sprint;
- Sprint Planning;
- Daily Scrum;
- Sprint Review;
- Sprint Retrospective.

Artefatos:

- Product Backlog;
- Sprint Backlog;
- Increment.

## 17.2 Product Owner

Responsável por maximizar valor do produto e gerenciar o Product Backlog.

## 17.3 Scrum Master

Facilita o Scrum, remove impedimentos e apoia a equipe na aplicação do framework.

## 17.4 Developers

Profissionais que constroem o incremento do produto.

## 17.5 Kanban

Kanban é método visual de gestão de fluxo.

Princípios:

- visualizar trabalho;
- limitar trabalho em progresso;
- gerenciar fluxo;
- tornar políticas explícitas;
- melhorar continuamente.

Conceitos:

- quadro Kanban;
- colunas;
- WIP;
- lead time;
- cycle time.

## 17.6 XP — Extreme Programming

XP é uma metodologia ágil com foco em excelência técnica.

Práticas:

- programação em pares;
- TDD;
- integração contínua;
- refatoração;
- design simples;
- pequenas releases;
- propriedade coletiva do código;
- cliente presente.

## 17.7 Comparativo

| Método | Foco |
|---|---|
| Scrum | organização do trabalho em sprints |
| Kanban | fluxo contínuo e limite de WIP |
| XP | práticas técnicas de desenvolvimento |

---

# 18. Padrões de desenvolvimento e reuso

## 18.1 Conceito geral

Padrões de desenvolvimento são soluções recorrentes para problemas comuns de software. Eles favorecem reuso, comunicação entre desenvolvedores e organização do código.

## 18.2 Design Patterns

Categorias clássicas:

- criacionais;
- estruturais;
- comportamentais.

## 18.3 Padrões criacionais

Tratam da criação de objetos.

Exemplos:

- Singleton;
- Factory Method;
- Abstract Factory;
- Builder.

## 18.4 Padrões estruturais

Tratam da composição entre classes e objetos.

Exemplos:

- Adapter;
- Facade;
- Decorator;
- Proxy.

## 18.5 Padrões comportamentais

Tratam da comunicação e responsabilidade entre objetos.

Exemplos:

- Strategy;
- Observer;
- Command;
- Template Method.

## 18.6 Reuso de software

Reuso pode ocorrer por:

- bibliotecas;
- frameworks;
- componentes;
- serviços;
- APIs;
- templates;
- padrões;
- módulos internos.

Benefícios:

- produtividade;
- padronização;
- menor custo;
- redução de erros.

Riscos:

- dependência;
- incompatibilidade;
- vulnerabilidades;
- uso inadequado de abstrações.

---

# 19. Codificação de software: transacional, analítico, mobile e API

## 19.1 Sistemas transacionais

Sistemas transacionais processam operações do dia a dia.

Exemplos:

- cadastro;
- pagamento;
- concessão de benefício;
- atualização de dados;
- solicitação de serviço.

Características:

- integridade;
- consistência;
- controle de transações;
- baixa latência;
- regras de negócio;
- auditoria.

## 19.2 Sistemas analíticos

Sistemas analíticos apoiam tomada de decisão.

Exemplos:

- dashboards;
- relatórios;
- BI;
- mineração de dados;
- indicadores.

Características:

- leitura intensiva;
- dados históricos;
- agregações;
- data warehouse;
- OLAP.

## 19.3 Aplicações mobile

Características:

- telas pequenas;
- conectividade variável;
- permissões;
- consumo de bateria;
- integração com recursos do dispositivo;
- experiência do usuário;
- segurança de dados locais.

## 19.4 APIs

APIs expõem funcionalidades e dados para consumo por outros sistemas.

Boas práticas:

- versionamento;
- autenticação;
- autorização;
- documentação;
- validação;
- códigos HTTP adequados;
- paginação;
- tratamento de erros;
- limitação de taxa;
- observabilidade.

---

# 20. Pontos de Função e Story Points

## 20.1 Pontos de Função

Pontos de Função são uma métrica de tamanho funcional de software, orientada ao que o sistema entrega ao usuário, independentemente da tecnologia.

Elementos analisados:

- entradas externas;
- saídas externas;
- consultas externas;
- arquivos lógicos internos;
- arquivos de interface externa.

Uso:

- estimativa;
- contratação;
- medição de produtividade;
- comparação de projetos.

## 20.2 Story Points

Story Points são unidade relativa de estimativa ágil.

Consideram:

- complexidade;
- esforço;
- incerteza;
- risco.

Não representam horas diretamente.

## 20.3 Comparativo

| Aspecto | Pontos de Função | Story Points |
|---|---|---|
| Natureza | métrica funcional | estimativa relativa |
| Uso | contratos, medição formal | planejamento ágil |
| Base | funcionalidades do usuário | percepção da equipe |
| Conversão para horas | não direta | não direta |
| Padronização | mais formal | depende da equipe |

---

# 21. Engenharia de Requisitos

## 21.1 Conceito geral

Engenharia de Requisitos é a área que trata da identificação, análise, documentação, validação e gerenciamento das necessidades que um sistema deve atender.

Requisitos mal definidos são uma das principais causas de falhas em projetos.

## 21.2 Requisitos funcionais

Descrevem o que o sistema deve fazer.

Exemplos:

- cadastrar usuário;
- emitir relatório;
- autenticar acesso;
- consultar benefício;
- enviar notificação.

## 21.3 Requisitos não funcionais

Descrevem qualidades ou restrições do sistema.

Exemplos:

- desempenho;
- segurança;
- disponibilidade;
- usabilidade;
- acessibilidade;
- escalabilidade;
- manutenibilidade;
- compatibilidade;
- conformidade legal.

## 21.4 Requisitos de negócio

Expressam objetivos organizacionais.

Exemplo:

> Reduzir o tempo de atendimento ao cidadão.

## 21.5 Requisitos de usuário

Descrevem necessidades na perspectiva do usuário.

Exemplo:

> Como cidadão, quero acompanhar minha solicitação para saber seu status.

## 21.6 Requisitos de sistema

Detalham funcionalidades e restrições técnicas.

Exemplo:

> O sistema deve registrar logs de autenticação com data, hora, IP e identificador do usuário.

## 21.7 Processo de Engenharia de Requisitos

Etapas:

1. elicitação;
2. análise;
3. especificação;
4. validação;
5. gerenciamento.

## 21.8 Técnicas de elicitação

- entrevistas;
- questionários;
- workshops;
- observação;
- análise documental;
- prototipação;
- brainstorming;
- histórias de usuário;
- casos de uso;
- análise de processos.

## 21.9 Validação de requisitos

Verifica se os requisitos estão corretos, completos, consistentes, verificáveis e alinhados às necessidades.

## 21.10 Gerenciamento de requisitos

Controla mudanças, rastreabilidade, versões e impacto.

---

# 22. Frontend web: HTML, CSS, UX, Ajax, Vue, Angular e React

## 22.1 HTML

HTML estrutura o conteúdo da página.

Elementos:

- títulos;
- parágrafos;
- links;
- formulários;
- tabelas;
- listas;
- imagens;
- seções.

HTML semântico melhora acessibilidade, SEO e manutenção.

## 22.2 CSS

CSS define apresentação visual.

Controla:

- cores;
- fontes;
- espaçamento;
- layout;
- responsividade;
- animações;
- grid;
- flexbox.

## 22.3 JavaScript no frontend

JavaScript adiciona comportamento e interatividade.

Exemplos:

- validação;
- consumo de APIs;
- atualização dinâmica;
- eventos;
- componentes.

## 22.4 Ajax

Ajax permite atualizar partes da página sem recarregar tudo.

Hoje, costuma ser implementado com:

- fetch;
- XMLHttpRequest;
- bibliotecas HTTP.

## 22.5 React

React é uma biblioteca para construção de interfaces baseada em componentes.

Características:

- componentes;
- estado;
- propriedades;
- renderização declarativa;
- ecossistema amplo.

## 22.6 Angular

Angular é um framework frontend completo.

Características:

- TypeScript;
- injeção de dependência;
- roteamento;
- formulários;
- serviços;
- estrutura opinativa.

## 22.7 Vue.js

Vue é um framework progressivo para construção de interfaces.

Características:

- curva de aprendizado suave;
- componentes;
- reatividade;
- flexibilidade.

## 22.8 Padrões de frontend

Práticas importantes:

- componentização;
- separação de responsabilidades;
- design system;
- acessibilidade;
- responsividade;
- gerenciamento de estado;
- roteamento;
- testes de interface;
- performance;
- consumo seguro de APIs.

## 22.9 SPA

Single Page Application é uma aplicação em que a navegação ocorre principalmente no cliente, sem recarregar a página inteira.

Vantagens:

- experiência fluida;
- interação rápida;
- boa separação com APIs.

Desvantagens:

- SEO mais complexo;
- carga inicial maior;
- dependência de JavaScript;
- complexidade de estado.

## 22.10 PWA

Progressive Web App combina recursos web com experiência próxima de aplicativo.

Características:

- responsiva;
- instalável;
- service workers;
- cache;
- funcionamento offline parcial;
- notificações, quando aplicável;
- HTTPS obrigatório para muitos recursos.

---

# 23. Protocolos HTTPS, SSL/TLS

## 23.1 HTTP

HTTP é protocolo de comunicação usado na web.

## 23.2 HTTPS

HTTPS é HTTP sobre TLS. Ele protege a comunicação entre cliente e servidor.

Benefícios:

- confidencialidade;
- integridade;
- autenticação do servidor;
- proteção contra interceptação.

## 23.3 SSL e TLS

SSL é o antecessor do TLS e é considerado obsoleto. Na prática, quando se fala “SSL” em muitos contextos, refere-se genericamente a certificados e comunicação segura, mas o protocolo moderno é TLS.

## 23.4 Certificado digital

Certificado digital associa uma chave pública a uma identidade.

Usos:

- autenticação do servidor;
- estabelecimento de canal seguro;
- confiança no domínio.

## 23.5 Handshake TLS

De forma simplificada:

1. cliente e servidor negociam parâmetros;
2. servidor apresenta certificado;
3. chaves são estabelecidas;
4. comunicação criptografada é iniciada.

## 23.6 HTTPS não resolve tudo

HTTPS protege o tráfego, mas não substitui:

- autenticação;
- autorização;
- validação de entrada;
- proteção contra SQL injection;
- controle de sessão;
- segurança no backend;
- gestão de vulnerabilidades.

---

# 24. Blockchain

## 24.1 Conceito geral

Blockchain é uma estrutura de registro distribuído em blocos encadeados criptograficamente.

Características:

- descentralização;
- imutabilidade relativa;
- consenso;
- rastreabilidade;
- transparência;
- resistência a alterações.

## 24.2 Blocos e encadeamento

Cada bloco contém dados e referência criptográfica ao bloco anterior.

Alterar um bloco antigo exigiria alterar os blocos seguintes, o que torna a fraude mais difícil em redes bem distribuídas.

## 24.3 Consenso

Mecanismos de consenso permitem que participantes concordem sobre o estado do registro.

Exemplos:

- Proof of Work;
- Proof of Stake;
- outros mecanismos permissionados.

## 24.4 Blockchain público e permissionado

## Público

Aberto a qualquer participante.

Exemplo:
- Bitcoin;
- Ethereum.

## Permissionado

Acesso restrito a participantes autorizados.

Uso:
- consórcios;
- governo;
- cadeias de suprimento;
- registros corporativos.

## 24.5 Smart contracts

Smart contracts são programas executados em blockchain.

Podem automatizar regras, mas exigem cuidado com bugs, segurança e imutabilidade.

## 24.6 Limitações

- escalabilidade;
- custo;
- consumo energético em certos modelos;
- privacidade;
- governança;
- irreversibilidade;
- complexidade técnica.

---

# 25. Design de software

## 25.1 Conceito geral

Design de software trata da estrutura interna da solução: classes, módulos, interfaces, dependências, regras de negócio e organização do código.

Enquanto arquitetura olha o sistema em alto nível, design olha decisões mais próximas da implementação.

## 25.2 Coesão

Coesão mede o quanto os elementos de um módulo estão relacionados entre si.

Alta coesão é desejável.

## 25.3 Acoplamento

Acoplamento mede o grau de dependência entre módulos.

Baixo acoplamento é desejável.

## 25.4 SOLID

SOLID é um conjunto de princípios de design orientado a objetos.

## S — Single Responsibility Principle

Uma classe deve ter uma única razão para mudar.

## O — Open/Closed Principle

Entidades devem estar abertas para extensão e fechadas para modificação.

## L — Liskov Substitution Principle

Subtipos devem poder substituir seus tipos base sem quebrar o comportamento esperado.

## I — Interface Segregation Principle

Interfaces específicas são melhores que interfaces grandes e genéricas.

## D — Dependency Inversion Principle

Dependa de abstrações, não de implementações concretas.

## 25.5 Refatoração

Refatoração melhora estrutura interna do código sem alterar comportamento externo.

Exemplos:

- extrair método;
- renomear variável;
- remover duplicação;
- simplificar condicional;
- separar responsabilidades.

---

# 26. Arquitetura hexagonal, microsserviços, API gateway e containers

## 26.1 Arquitetura hexagonal

Também chamada de Ports and Adapters.

Ideia central:

> A regra de negócio deve ficar isolada de detalhes externos, como banco de dados, interface, mensageria e frameworks.

Componentes:

- domínio;
- portas;
- adaptadores.

Benefícios:

- testabilidade;
- baixo acoplamento;
- independência de infraestrutura;
- manutenção.

## 26.2 Microsserviços

Microsserviços são pequenos serviços independentes, organizados em torno de capacidades de negócio, com implantação independente.

Vantagens:

- escalabilidade independente;
- autonomia de equipes;
- deploy independente;
- resiliência;
- escolha tecnológica por serviço.

Desvantagens:

- complexidade operacional;
- comunicação distribuída;
- observabilidade;
- consistência de dados;
- testes integrados;
- versionamento de APIs.

## 26.3 Orquestração de serviços

Orquestração coordena a execução de múltiplos serviços por meio de um componente central.

Exemplo:

> Um serviço de pedido chama pagamento, estoque e emissão de nota.

## 26.4 Coreografia

Na coreografia, serviços reagem a eventos sem um coordenador central.

Exemplo:

> PedidoCriado → pagamento processa → estoque reserva → nota fiscal emite.

## 26.5 API Gateway

API Gateway é ponto de entrada para APIs.

Funções:

- roteamento;
- autenticação;
- autorização;
- rate limiting;
- agregação;
- logging;
- transformação;
- controle de versões.

## 26.6 Containers

Containers empacotam aplicação e dependências em uma unidade isolada e portátil.

Benefícios:

- portabilidade;
- isolamento;
- padronização;
- facilidade de deploy;
- escalabilidade.

## 26.7 Docker

Docker é uma plataforma popular para criação e execução de containers.

Conceitos:

- imagem;
- container;
- Dockerfile;
- registry;
- volume;
- network.

## 26.8 Orquestração de containers

Orquestração gerencia containers em escala.

Funções:

- escalonamento;
- balanceamento;
- recuperação automática;
- deploy;
- service discovery;
- configuração.

Exemplo:
- Kubernetes.

---

# 27. Transações distribuídas

## 27.1 Conceito geral

Transações distribuídas envolvem operações que afetam múltiplos sistemas, bancos ou serviços.

Exemplo:

> Um processo precisa atualizar cadastro, registrar pagamento e gerar notificação em serviços diferentes.

## 27.2 Problema central

Em sistemas distribuídos, garantir consistência é mais complexo do que em um banco único.

Riscos:

- falha parcial;
- serviço indisponível;
- timeout;
- duplicidade;
- inconsistência temporária;
- rollback complexo.

## 27.3 Two-Phase Commit

2PC é um protocolo clássico para coordenar transações distribuídas.

Fases:

1. preparação;
2. confirmação.

Desvantagens:

- bloqueio;
- complexidade;
- menor disponibilidade;
- acoplamento.

## 27.4 Saga

Saga divide uma transação longa em etapas locais com ações compensatórias.

Exemplo:

1. criar pedido;
2. reservar estoque;
3. processar pagamento;
4. emitir nota.

Se o pagamento falhar, uma ação compensatória libera o estoque.

## 27.5 Consistência eventual

Em microsserviços, muitas arquiteturas aceitam consistência eventual.

Isso significa que o sistema pode ficar temporariamente inconsistente, mas tende a convergir para um estado correto.

## 27.6 Idempotência

Operação idempotente pode ser repetida sem alterar o resultado além da primeira execução.

Importante para sistemas distribuídos, retries e mensageria.

---

# 28. UX, CMS, arquitetura da informação, portais, workflow, acessibilidade e usabilidade

## 28.1 User Experience — UX

UX é a experiência do usuário ao interagir com um produto ou serviço.

Envolve:

- facilidade de uso;
- eficiência;
- satisfação;
- acessibilidade;
- clareza;
- utilidade;
- confiança;
- jornada do usuário.

## 28.2 Usabilidade

Usabilidade mede o quanto um sistema é fácil de aprender, usar e lembrar.

Critérios:

- eficácia;
- eficiência;
- satisfação;
- prevenção de erros;
- feedback claro.

## 28.3 Acessibilidade

Acessibilidade busca garantir que pessoas com deficiência possam usar sistemas.

Práticas:

- contraste adequado;
- navegação por teclado;
- textos alternativos;
- estrutura semântica;
- compatibilidade com leitores de tela;
- formulários acessíveis;
- mensagens de erro claras.

## 28.4 Arquitetura da informação

Organiza conteúdos e funcionalidades para facilitar localização e compreensão.

Elementos:

- menus;
- categorias;
- taxonomias;
- rótulos;
- busca;
- navegação;
- hierarquia de informação.

## 28.5 Sistemas de gestão de conteúdo — CMS

CMS permite criar, editar, organizar e publicar conteúdo digital.

Exemplos de recursos:

- páginas;
- notícias;
- permissões;
- workflow editorial;
- versionamento;
- templates;
- mídia;
- publicação.

## 28.6 Portais corporativos

Portais corporativos reúnem serviços, informações e aplicações para públicos internos ou externos.

Objetivos:

- centralizar acesso;
- padronizar comunicação;
- integrar sistemas;
- melhorar experiência;
- facilitar busca.

## 28.7 Workflow

Workflow é fluxo de trabalho estruturado.

Exemplo:

```text
Solicitação → Análise → Aprovação → Execução → Arquivamento
```

Sistemas com workflow ajudam a controlar etapas, responsáveis, prazos e status.

## 28.8 Desenho e planejamento de interação

Envolve planejar como o usuário interage com o sistema.

Atividades:

- mapear jornadas;
- criar personas;
- desenhar fluxos;
- prototipar telas;
- testar usabilidade;
- ajustar com base em feedback.

---

# 29. Conceitos de Inteligência Artificial, Análise de Dados e Big Data

## 29.1 Inteligência Artificial

IA é o campo que cria sistemas capazes de executar tarefas associadas à inteligência humana, como reconhecer padrões, classificar, prever, recomendar, gerar conteúdo e apoiar decisões.

Aplicações em software:

- chatbots;
- recomendação;
- detecção de fraude;
- análise de documentos;
- classificação automática;
- suporte a decisão;
- automação de atendimento.

## 29.2 Análise de dados

Análise de dados transforma dados em informação útil para decisão.

Etapas:

- coleta;
- limpeza;
- transformação;
- exploração;
- modelagem;
- visualização;
- interpretação.

## 29.3 Big Data

Big Data envolve dados em grande volume, velocidade e variedade.

Características:

- volume;
- velocidade;
- variedade;
- veracidade;
- valor.

## 29.4 Dados estruturados e não estruturados

## Estruturados

Organizados em tabelas.

Exemplo:

- banco relacional.

## Não estruturados

Sem estrutura tabular rígida.

Exemplos:

- texto;
- imagem;
- áudio;
- vídeo;
- documentos.

## 29.5 IA em sistemas corporativos

Cuidados:

- qualidade dos dados;
- viés;
- governança;
- privacidade;
- explicabilidade;
- monitoramento;
- integração com sistemas;
- segurança.

---

# 30. Pegadinhas frequentes da FGV

## 30.1 Java e frameworks

- JPA é especificação; Hibernate é implementação.
- Spring Boot não substitui Java; ele simplifica aplicações Spring.
- JUnit é para testes, não para persistência.
- PrimeFaces complementa JSF, não substitui JavaScript moderno em todos os cenários.
- JavaScript não é Java.

## 30.2 Arquitetura

- REST não é protocolo; é estilo arquitetural.
- SOAP é protocolo.
- API Gateway não é banco de dados.
- Microsserviços aumentam autonomia, mas também aumentam complexidade.
- Monolito não é necessariamente ruim; depende do contexto.

## 30.3 DevOps e Git

- DevOps não é apenas ferramenta.
- CI/CD não elimina testes.
- Git é distribuído.
- Commit não é backup completo de ambiente.
- Branch não substitui governança.

## 30.4 Testes

- Teste unitário é isolado.
- Teste de integração verifica componentes juntos.
- TDD começa pelo teste.
- Testes não provam ausência total de defeitos.
- Teste de usabilidade não é igual a teste funcional.

## 30.5 Frontend

- HTML estrutura, CSS estiliza e JavaScript adiciona comportamento.
- SPA não recarrega a página inteira a cada navegação.
- PWA usa recursos progressivos, como service worker e cache.
- Ajax permite comunicação assíncrona sem recarregar toda a página.

## 30.6 Segurança e protocolos

- HTTPS é HTTP sobre TLS.
- SSL é legado; TLS é o protocolo moderno.
- HTTPS não corrige falhas de autorização.
- Criptografia em trânsito não substitui segurança da aplicação.

---

# 31. Roteiro de estudo da disciplina

## Semana 1 — Linguagens e frameworks

Estude:

- Java;
- orientação a objetos;
- Java EE/Jakarta EE;
- JPA;
- Hibernate;
- JavaScript;
- JUnit;
- JSF;
- PrimeFaces;
- Spring, Spring Boot e Spring Cloud.

Prática:

- montar mapas comparativos;
- resolver questões sobre especificação x implementação.

## Semana 2 — Arquitetura e integração

Estude:

- arquitetura de software;
- SOA;
- web services;
- mensageria;
- APIs;
- Swagger/OpenAPI;
- XML, JSON, REST, UDDI;
- servidores web e de aplicação.

Prática:

- diferenciar SOAP, REST, JSON e XML;
- desenhar fluxos de integração.

## Semana 3 — DevOps, Git e testes

Estude:

- DevOps;
- CI/CD;
- pipelines;
- Git;
- gestão de configuração;
- testes unitários, integração, usabilidade, automatizados;
- TDD;
- RPA.

Prática:

- revisar comandos Git;
- montar pirâmide de testes.

## Semana 4 — Ágeis, requisitos e estimativas

Estude:

- Scrum;
- Kanban;
- XP;
- requisitos;
- elicitação;
- Pontos de Função;
- Story Points;
- padrões de desenvolvimento.

Prática:

- comparar Scrum x Kanban x XP;
- classificar requisitos.

## Semana 5 — Frontend, UX e CMS

Estude:

- HTML;
- CSS;
- Ajax;
- React;
- Angular;
- Vue;
- SPA;
- PWA;
- UX;
- acessibilidade;
- CMS;
- portais;
- workflow.

Prática:

- criar quadro de frontend;
- revisar acessibilidade e usabilidade.

## Semana 6 — Arquiteturas modernas e dados

Estude:

- HTTPS/TLS;
- blockchain;
- arquitetura hexagonal;
- microsserviços;
- containers;
- API gateway;
- transações distribuídas;
- IA, análise de dados e Big Data.

Prática:

- comparar monolito, SOA e microsserviços;
- revisar Saga, 2PC e consistência eventual.

---

# 32. Resumo de revisão rápida

## Linguagens e frameworks

- Java é orientado a objetos e executa sobre JVM.
- Java EE/Jakarta EE são especificações corporativas.
- JPA é especificação ORM.
- Hibernate é implementação ORM.
- JUnit testa código Java.
- Spring facilita aplicações corporativas.
- Spring Boot simplifica configuração.
- Spring Cloud apoia sistemas distribuídos.
- JavaScript é base do frontend moderno.

## Arquitetura e integração

- Arquitetura organiza componentes e decisões.
- Interoperabilidade permite sistemas diferentes trocarem dados.
- SOA organiza funcionalidades como serviços.
- REST é estilo arquitetural.
- SOAP é protocolo.
- JSON é leve; XML é verboso e estruturado.
- OpenAPI documenta APIs REST.
- Mensageria desacopla sistemas.

## DevOps e testes

- DevOps integra desenvolvimento e operações.
- CI integra código frequentemente.
- CD automatiza entrega/deploy.
- Git é controle de versão distribuído.
- Teste unitário é isolado.
- Teste de integração verifica interação.
- TDD segue Red, Green, Refactor.
- RPA automatiza tarefas repetitivas na interface.

## Ágil e requisitos

- Scrum trabalha com sprints.
- Kanban gerencia fluxo.
- XP foca práticas técnicas.
- Requisito funcional diz o que o sistema faz.
- Requisito não funcional define qualidade ou restrição.
- Story Points são estimativas relativas.
- Pontos de Função medem tamanho funcional.

## Frontend e UX

- HTML estrutura.
- CSS estiliza.
- JavaScript adiciona comportamento.
- Ajax atualiza sem recarregar a página inteira.
- React, Angular e Vue usam componentes.
- SPA roda principalmente no cliente.
- PWA aproxima web de app.
- UX foca experiência do usuário.
- Acessibilidade garante uso por pessoas com deficiência.

## Arquiteturas modernas

- HTTPS é HTTP sobre TLS.
- Blockchain usa blocos encadeados.
- Arquitetura hexagonal isola domínio.
- Microsserviços são serviços independentes.
- API Gateway centraliza entrada.
- Containers empacotam aplicação e dependências.
- Transações distribuídas exigem cuidado com consistência.
- Saga usa compensações.
- Big Data envolve volume, velocidade e variedade.

---

# 33. Exercícios comentados

## Questão 1

Em relação à JPA e ao Hibernate, assinale a alternativa correta.

A) JPA é uma implementação e Hibernate é uma especificação.  
B) JPA é uma especificação de persistência e Hibernate é uma implementação ORM.  
C) JPA é uma linguagem de programação.  
D) Hibernate é usado exclusivamente para frontend.  
E) JPA substitui completamente bancos de dados relacionais.

**Gabarito: B.**

Comentário: JPA define a especificação; Hibernate é uma implementação muito utilizada.

---

## Questão 2

O principal objetivo do JUnit é:

A) controlar versões de código.  
B) criar interfaces JSF.  
C) executar testes automatizados em Java.  
D) transformar XML em HTML.  
E) gerenciar containers.

**Gabarito: C.**

Comentário: JUnit é framework de testes, especialmente testes unitários.

---

## Questão 3

Spring Boot é utilizado principalmente para:

A) substituir o protocolo HTTP.  
B) simplificar a criação de aplicações Spring com autoconfiguração e servidor embutido.  
C) criar apenas aplicações iOS.  
D) versionar código-fonte.  
E) desenhar wireframes.

**Gabarito: B.**

Comentário: Spring Boot reduz configuração manual e facilita aplicações stand-alone.

---

## Questão 4

A análise estática de código é realizada:

A) executando a aplicação em produção.  
B) analisando o código-fonte sem executá-lo.  
C) apenas por usuários finais.  
D) somente após implantação.  
E) exclusivamente em banco de dados.

**Gabarito: B.**

Comentário: análise estática examina código sem execução.

---

## Questão 5

SonarQube é uma ferramenta associada a:

A) análise de qualidade e segurança do código.  
B) criação de layouts HTML.  
C) gerenciamento de redes físicas.  
D) substituição de testes automatizados.  
E) compactação de imagens.

**Gabarito: A.**

Comentário: SonarQube avalia bugs, vulnerabilidades, code smells, duplicidade e qualidade.

---

## Questão 6

REST é melhor definido como:

A) linguagem de programação.  
B) protocolo obrigatório para XML.  
C) estilo arquitetural para sistemas distribuídos.  
D) banco de dados NoSQL.  
E) ferramenta de versionamento.

**Gabarito: C.**

Comentário: REST é um estilo arquitetural, frequentemente usado com HTTP e JSON.

---

## Questão 7

JSON é:

A) protocolo de segurança.  
B) formato leve de troca de dados.  
C) servidor de aplicações.  
D) framework Java.  
E) sistema operacional móvel.

**Gabarito: B.**

Comentário: JSON é formato muito utilizado em APIs.

---

## Questão 8

A principal finalidade do Swagger/OpenAPI é:

A) criptografar dados em repouso.  
B) documentar e descrever APIs de forma padronizada.  
C) criar interfaces nativas iOS.  
D) substituir bancos relacionais.  
E) executar testes de carga automaticamente.

**Gabarito: B.**

Comentário: OpenAPI descreve endpoints, parâmetros, respostas e contratos de APIs.

---

## Questão 9

Mensageria é indicada quando se deseja:

A) acoplar fortemente sistemas.  
B) permitir comunicação assíncrona e desacoplada.  
C) impedir processamento em segundo plano.  
D) substituir toda autenticação.  
E) eliminar necessidade de filas.

**Gabarito: B.**

Comentário: filas e tópicos permitem integração assíncrona.

---

## Questão 10

DevOps é:

A) apenas uma ferramenta de deploy.  
B) cultura e práticas que aproximam desenvolvimento e operações.  
C) uma linguagem de programação.  
D) um padrão XML.  
E) uma metodologia exclusiva de frontend.

**Gabarito: B.**

Comentário: DevOps envolve cultura, automação, colaboração e melhoria contínua.

---

## Questão 11

No Git, um commit representa:

A) um registro de alterações no histórico.  
B) um servidor físico.  
C) uma linguagem de consulta.  
D) um certificado TLS.  
E) uma regra de firewall.

**Gabarito: A.**

Comentário: commit registra alterações versionadas.

---

## Questão 12

Teste unitário verifica:

A) todo o sistema com usuários reais.  
B) uma unidade pequena de código de forma isolada.  
C) apenas a usabilidade da tela.  
D) exclusivamente a conexão de rede.  
E) somente a infraestrutura.

**Gabarito: B.**

Comentário: teste unitário é focado em unidade isolada.

---

## Questão 13

O ciclo do TDD é:

A) Deploy, Monitor, Rollback.  
B) Red, Green, Refactor.  
C) Build, Push, Merge.  
D) Plan, Code, Ignore.  
E) Start, Stop, Restart.

**Gabarito: B.**

Comentário: TDD começa com teste falhando, depois implementação mínima e refatoração.

---

## Questão 14

No Scrum, o Product Owner é responsável por:

A) maximizar valor do produto e gerenciar o Product Backlog.  
B) administrar exclusivamente servidores físicos.  
C) substituir todos os desenvolvedores.  
D) escrever contratos TLS.  
E) criar bancos de dados manualmente.

**Gabarito: A.**

Comentário: Product Owner gerencia valor e backlog do produto.

---

## Questão 15

Kanban se destaca por:

A) obrigar sprints fixas de duas semanas.  
B) visualizar fluxo e limitar trabalho em progresso.  
C) impedir melhoria contínua.  
D) eliminar priorização.  
E) exigir programação em pares.

**Gabarito: B.**

Comentário: Kanban gerencia fluxo e WIP.

---

## Questão 16

Um requisito funcional é:

A) tempo máximo de resposta.  
B) disponibilidade de 99,9%.  
C) cadastro de usuário pelo sistema.  
D) criptografia em trânsito.  
E) acessibilidade para leitores de tela.

**Gabarito: C.**

Comentário: requisito funcional descreve o que o sistema faz.

---

## Questão 17

Um requisito não funcional é:

A) emitir relatório mensal.  
B) cadastrar processo.  
C) autenticar usuário.  
D) responder consultas em até 2 segundos.  
E) excluir item do carrinho.

**Gabarito: D.**

Comentário: desempenho é requisito não funcional.

---

## Questão 18

Story Points são usados para:

A) medir tamanho funcional formal independente de tecnologia.  
B) estimar esforço relativo em equipes ágeis.  
C) documentar APIs REST.  
D) substituir testes unitários.  
E) criptografar pacotes HTTP.

**Gabarito: B.**

Comentário: Story Points são estimativas relativas de complexidade, esforço e incerteza.

---

## Questão 19

Pontos de Função medem:

A) apenas linhas de código.  
B) tamanho funcional do software sob perspectiva do usuário.  
C) quantidade de branches no Git.  
D) número de telas em React.  
E) velocidade da internet.

**Gabarito: B.**

Comentário: Pontos de Função medem funcionalidades entregues ao usuário.

---

## Questão 20

HTML, CSS e JavaScript têm, respectivamente, as funções de:

A) estilizar, estruturar e armazenar.  
B) estruturar, estilizar e adicionar comportamento.  
C) testar, implantar e monitorar.  
D) versionar, compilar e criptografar.  
E) autenticar, autorizar e auditar.

**Gabarito: B.**

Comentário: HTML estrutura, CSS estiliza e JavaScript controla comportamento.

---

## Questão 21

Uma SPA é uma aplicação que:

A) exige recarregamento completo a cada clique.  
B) executa navegação principalmente no cliente, sem recarregar a página inteira.  
C) só funciona offline.  
D) é exclusiva de sistemas desktop.  
E) não consome APIs.

**Gabarito: B.**

Comentário: SPA significa Single Page Application.

---

## Questão 22

HTTPS é:

A) HTTP sobre TLS.  
B) banco de dados criptografado.  
C) linguagem de programação segura.  
D) servidor de aplicações Java.  
E) protocolo exclusivo de e-mail.

**Gabarito: A.**

Comentário: HTTPS protege a comunicação HTTP usando TLS.

---

## Questão 23

Arquitetura hexagonal busca principalmente:

A) misturar regra de negócio com infraestrutura.  
B) isolar o domínio de detalhes externos por meio de portas e adaptadores.  
C) substituir todas as APIs por telas.  
D) eliminar testes.  
E) impedir reuso de código.

**Gabarito: B.**

Comentário: a arquitetura hexagonal protege o núcleo de negócio contra acoplamento externo.

---

## Questão 24

Em microsserviços, um API Gateway pode ser usado para:

A) centralizar entrada, rotear requisições e aplicar autenticação/rate limiting.  
B) armazenar exclusivamente dados relacionais.  
C) substituir todos os serviços.  
D) executar código JavaScript no navegador.  
E) criar arquivos XML.

**Gabarito: A.**

Comentário: API Gateway é ponto de entrada e controle para APIs.

---

## Questão 25

Containers são úteis porque:

A) empacotam aplicação e dependências de forma portátil e isolada.  
B) substituem o código-fonte.  
C) impedem qualquer necessidade de segurança.  
D) funcionam apenas em mainframes.  
E) eliminam logs.

**Gabarito: A.**

Comentário: containers aumentam portabilidade e padronização de execução.

---

## Questão 26

Em transações distribuídas, uma Saga utiliza:

A) apenas rollback global bloqueante.  
B) etapas locais e ações compensatórias.  
C) uma única tabela local obrigatória.  
D) somente chamadas síncronas.  
E) ausência de tratamento de erro.

**Gabarito: B.**

Comentário: Saga coordena transações longas por compensações.

---

## Questão 27

UX está relacionado principalmente a:

A) experiência do usuário ao interagir com produto ou serviço.  
B) tamanho do banco de dados.  
C) número de commits.  
D) linguagem SQL.  
E) criptografia de rede.

**Gabarito: A.**

Comentário: UX envolve experiência, facilidade, eficiência e satisfação.

---

## Questão 28

CMS é um sistema voltado a:

A) gestão de conteúdo digital.  
B) criptografia TLS.  
C) teste unitário.  
D) mensageria assíncrona.  
E) compilação Java.

**Gabarito: A.**

Comentário: CMS permite criar, editar, organizar e publicar conteúdos.

---

## Questão 29

Big Data é associado principalmente a:

A) pequenos arquivos locais sem variedade.  
B) volume, velocidade e variedade de dados.  
C) apenas páginas HTML.  
D) exclusivamente planilhas manuais.  
E) impossibilidade de análise.

**Gabarito: B.**

Comentário: os Vs do Big Data incluem volume, velocidade, variedade, veracidade e valor.

---

## Questão 30

Uma afirmação correta sobre microsserviços é:

A) sempre são mais simples que monolitos.  
B) eliminam necessidade de observabilidade.  
C) permitem deploy independente, mas aumentam complexidade operacional.  
D) impedem escalabilidade.  
E) não usam APIs.

**Gabarito: C.**

Comentário: microsserviços trazem autonomia e escalabilidade, mas cobram maturidade operacional.

---

# 34. Método de revisão ativa

Use fichas de estudo curtas.

## Modelo 1 — Tecnologia

**Tema:** JPA  
**Conceito:** especificação de persistência e ORM em Java  
**Relacionados:** Hibernate, EntityManager, JPQL  
**Pegadinha:** confundir especificação com implementação  
**Exemplo:** classe Java mapeada para tabela

## Modelo 2 — Arquitetura

**Tema:** Microsserviços  
**Conceito:** serviços pequenos e independentes por capacidade de negócio  
**Benefícios:** autonomia, escala, deploy independente  
**Riscos:** observabilidade, transações distribuídas, comunicação  
**Pegadinha:** achar que microsserviços sempre simplificam

## Modelo 3 — Testes

**Tema:** Teste de integração  
**Conceito:** verifica interação entre componentes  
**Exemplo:** API acessando banco de dados de teste  
**Pegadinha:** confundir com teste unitário

## Modelo 4 — DevOps

**Tema:** CI/CD  
**Conceito:** automação de integração, testes e entrega  
**Benefício:** feedback rápido e deploy mais confiável  
**Pegadinha:** achar que CI/CD dispensa revisão e testes

---

# 35. Fontes-base para consulta

Para aprofundamento, consulte documentações oficiais e materiais de referência:

- Java SE Documentation — Oracle: https://docs.oracle.com/en/java/javase/
- Jakarta EE Specifications: https://jakarta.ee/specifications/
- Jakarta Persistence: https://jakarta.ee/specifications/persistence/
- Spring Framework Documentation: https://docs.spring.io/spring-framework/reference/
- Spring Boot Documentation: https://docs.spring.io/spring-boot/documentation.html
- Spring Cloud: https://spring.io/projects/spring-cloud
- Git Documentation: https://git-scm.com/docs
- Pro Git Book: https://git-scm.com/book
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html
- Scrum Guide: https://scrumguides.org/
- OWASP: https://owasp.org/
- MDN Web Docs: https://developer.mozilla.org/
- W3C Web Accessibility Initiative: https://www.w3.org/WAI/

---

# 36. Conclusão da disciplina

Desenvolvimento de Sistemas é uma disciplina central para o Perfil 3 da DATAPREV. O conteúdo é amplo porque o cargo exige mais do que conhecimento de programação: exige visão de ciclo de vida, arquitetura, qualidade, segurança, integração, requisitos, frontend, DevOps, testes, UX e dados.

Para a FGV, o candidato deve priorizar diferenças conceituais e aplicações práticas. É comum a banca explorar comparações como JPA x Hibernate, REST x SOAP, Git x GitHub, Scrum x Kanban, requisito funcional x não funcional, teste unitário x teste de integração, monolito x microsserviços, HTTPS x HTTP, SPA x PWA e Pontos de Função x Story Points.

A estratégia mais eficiente é estudar por blocos, construir quadros comparativos e resolver questões comentadas. Como muitos temas são conectados, a revisão deve sempre relacionar tecnologia, arquitetura, qualidade e contexto de uso.

---

## Próxima disciplina sugerida

**Inteligência de Negócios (Business Intelligence)**, abordando BI, sistemas de suporte à decisão, data warehouse, ETL, OLAP, data mining, cubos, visualização de dados e arquitetura de BI.
