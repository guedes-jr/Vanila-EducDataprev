# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Segurança da Informação
### Versão ampliada com conceituação teórica, comparativos, aplicações e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Segurança da Informação  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Segurança da Informação** é essencial para o Perfil 3 — Desenvolvimento de Software da DATAPREV. O edital não cobra apenas conceitos genéricos de segurança. Ele inclui políticas, procedimentos, normas ISO/IEC 27001:2022 e 27002:2022, tríade confidencialidade-integridade-disponibilidade, mecanismos de segurança, controle de acesso, OAuth2, SSO, gestão de riscos, SDL, OWASP Top 10, SAST e DAST.

Isso significa que o candidato precisa estudar segurança em três níveis:

1. **Governança e gestão:** políticas, normas, responsabilidades, riscos, controles e melhoria contínua.
2. **Segurança técnica:** autenticação, autorização, controle de acesso, criptografia, logs, testes e proteção de aplicações.
3. **Desenvolvimento seguro:** segurança incorporada ao ciclo de vida do software, desde requisitos até operação.

Para a DATAPREV, esse conteúdo é especialmente relevante porque sistemas públicos lidam com grandes volumes de dados, serviços críticos, dados pessoais, integrações entre órgãos, autenticação de cidadãos, bases governamentais e aplicações que precisam estar disponíveis, corretas e protegidas.

A FGV costuma cobrar Segurança da Informação por meio de conceitos, diferenças entre termos, aplicação prática e situações-problema. Exemplos de comparações frequentes:

- confidencialidade x integridade x disponibilidade;
- autenticação x autorização;
- vulnerabilidade x ameaça x risco x impacto;
- política x procedimento x controle;
- ISO 27001 x ISO 27002;
- SAST x DAST;
- OAuth2 x OpenID Connect;
- autenticação x SSO;
- risco x incidente;
- controle preventivo x detectivo x corretivo;
- segurança no desenvolvimento x segurança depois da implantação.

---

# 1. Como estudar Segurança da Informação para a FGV

## 1.1 Conceito geral

Segurança da informação é a proteção das informações contra acessos não autorizados, alterações indevidas, destruição, perda, indisponibilidade, vazamento ou uso inadequado.

A informação pode estar em diferentes formas:

- digital;
- impressa;
- verbal;
- armazenada em banco de dados;
- trafegando em rede;
- em sistemas;
- em arquivos;
- em backups;
- em logs;
- em documentos;
- em dispositivos móveis.

Segurança da informação não é apenas tecnologia. Envolve pessoas, processos, políticas, gestão de riscos, cultura organizacional, conformidade e controles técnicos.

## 1.2 Como a FGV costuma cobrar

A FGV costuma cobrar:

- conceitos fundamentais;
- diferenças entre termos próximos;
- aplicação de controles;
- interpretação de cenários;
- princípios de normas ISO;
- exemplos de ameaças e vulnerabilidades;
- funcionamento geral de mecanismos de autenticação e autorização;
- riscos em aplicações web;
- segurança no ciclo de vida de desenvolvimento;
- testes de segurança;
- gestão de riscos.

A banca pode apresentar um caso e perguntar qual conceito está envolvido.

Exemplo:

> Um usuário autenticado acessa informações de outro usuário alterando manualmente um parâmetro na URL.

Isso remete a:

- falha de controle de acesso;
- autorização inadequada;
- Broken Access Control;
- IDOR, em muitos contextos.

## 1.3 Relação com Desenvolvimento de Software

Para desenvolvedores, segurança deve ser pensada desde o início. Não basta “colocar segurança no final”.

Um software seguro deve considerar:

- requisitos de segurança;
- autenticação;
- autorização;
- validação de entrada;
- criptografia;
- proteção de sessão;
- logs;
- tratamento de erros;
- controle de acesso;
- segurança de APIs;
- proteção contra injeção;
- gestão de dependências;
- testes SAST/DAST;
- resposta a incidentes;
- privacidade e LGPD.

## 1.4 Segurança como responsabilidade compartilhada

Segurança não é responsabilidade exclusiva da equipe de segurança.

Envolve:

- alta gestão;
- gestores de negócio;
- desenvolvedores;
- analistas de requisitos;
- arquitetos;
- testadores;
- administradores de infraestrutura;
- usuários;
- fornecedores;
- equipe jurídica;
- encarregado de dados;
- operação.

Em desenvolvimento moderno, segurança é responsabilidade de todos.

---

# 2. Conceitos fundamentais de Segurança da Informação

## 2.1 Ativo

Ativo é qualquer coisa que tenha valor para a organização.

Exemplos:

- dados;
- sistemas;
- servidores;
- redes;
- código-fonte;
- credenciais;
- documentos;
- equipamentos;
- reputação;
- processos;
- conhecimento;
- pessoas;
- serviços digitais.

## 2.2 Informação

Informação é um ativo que precisa ser protegido. Ela pode ter diferentes níveis de sensibilidade.

Exemplos:

- informação pública;
- informação interna;
- informação restrita;
- informação confidencial;
- dado pessoal;
- dado pessoal sensível;
- informação classificada.

## 2.3 Ameaça

Ameaça é qualquer causa potencial de incidente que possa explorar uma vulnerabilidade e causar dano.

Exemplos:

- atacante externo;
- malware;
- phishing;
- erro humano;
- falha elétrica;
- desastre natural;
- funcionário mal-intencionado;
- vazamento acidental;
- ransomware;
- exploração de vulnerabilidade.

## 2.4 Vulnerabilidade

Vulnerabilidade é uma fraqueza que pode ser explorada por uma ameaça.

Exemplos:

- senha fraca;
- sistema desatualizado;
- ausência de validação de entrada;
- porta exposta;
- API sem autenticação;
- configuração padrão;
- falta de backup;
- permissões excessivas;
- dependência vulnerável.

## 2.5 Risco

Risco é a possibilidade de uma ameaça explorar uma vulnerabilidade e causar impacto.

Forma simplificada:

```text
Risco = probabilidade x impacto
```

Exemplo:

> Se uma API pública não exige autenticação, há risco de exposição indevida de dados.

## 2.6 Impacto

Impacto é a consequência caso o risco se materialize.

Exemplos:

- vazamento de dados;
- indisponibilidade de serviço;
- fraude;
- perda financeira;
- dano reputacional;
- sanção legal;
- interrupção de política pública;
- violação da LGPD;
- perda de confiança.

## 2.7 Incidente de segurança

Incidente é um evento que compromete ou pode comprometer a segurança da informação.

Exemplos:

- acesso não autorizado;
- vazamento;
- malware;
- ransomware;
- indisponibilidade;
- alteração indevida;
- perda de backup;
- credencial exposta;
- exploração de vulnerabilidade.

## 2.8 Controle de segurança

Controle é uma medida para reduzir risco.

Exemplos:

- autenticação multifator;
- criptografia;
- firewall;
- backup;
- segregação de funções;
- política de senhas;
- monitoramento;
- análise de código;
- treinamento;
- gestão de vulnerabilidades.

---

# 3. Tríade CID: Confidencialidade, Integridade e Disponibilidade

## 3.1 Conceito geral

A tríade CID é a base clássica da Segurança da Informação:

```text
Confidencialidade + Integridade + Disponibilidade
```

Esses três princípios orientam a proteção de informações e sistemas.

## 3.2 Confidencialidade

Confidencialidade garante que a informação seja acessada apenas por pessoas, sistemas ou processos autorizados.

Exemplos de violação:

- vazamento de dados pessoais;
- acesso indevido a prontuário;
- exposição de senha;
- API retornando dados de outro usuário;
- documento sigiloso publicado por engano.

Controles associados:

- controle de acesso;
- criptografia;
- autenticação;
- autorização;
- classificação da informação;
- mascaramento;
- segregação de funções.

## 3.3 Integridade

Integridade garante que a informação permaneça correta, completa e não seja alterada indevidamente.

Exemplos de violação:

- alteração indevida de cadastro;
- modificação de valor de pagamento;
- manipulação de logs;
- corrupção de banco de dados;
- troca de arquivo por versão adulterada.

Controles associados:

- hash;
- assinatura digital;
- controle de versão;
- logs de auditoria;
- validação de entrada;
- transações;
- controle de mudanças.

## 3.4 Disponibilidade

Disponibilidade garante que informações e sistemas estejam acessíveis quando necessários.

Exemplos de violação:

- sistema fora do ar;
- ataque DDoS;
- falha de servidor;
- banco indisponível;
- perda de backup;
- erro de implantação;
- desastre físico.

Controles associados:

- redundância;
- backup;
- alta disponibilidade;
- balanceamento;
- plano de continuidade;
- monitoramento;
- resposta a incidentes;
- proteção contra DDoS.

## 3.5 Exemplos práticos

| Situação | Princípio afetado |
|---|---|
| Dados pessoais vazam na internet | Confidencialidade |
| Cadastro é alterado sem autorização | Integridade |
| Portal fica indisponível por ataque | Disponibilidade |
| Log é apagado para ocultar ação | Integridade |
| Usuário acessa dados de outro usuário | Confidencialidade |
| Backup não pode ser restaurado | Disponibilidade |

## 3.6 Outros princípios relevantes

Além da tríade CID, aparecem frequentemente:

- autenticidade;
- irretratabilidade ou não repúdio;
- responsabilização;
- rastreabilidade;
- privacidade;
- conformidade;
- resiliência.

---

# 4. Políticas de Segurança da Informação

## 4.1 Conceito geral

Política de Segurança da Informação é um documento de alto nível que estabelece diretrizes, responsabilidades e princípios para proteger informações da organização.

Ela responde:

- o que deve ser protegido?
- quem é responsável?
- quais são as regras gerais?
- quais comportamentos são esperados?
- quais controles devem existir?
- como lidar com descumprimentos?

## 4.2 Finalidade

A política busca:

- orientar usuários e equipes;
- padronizar condutas;
- reduzir riscos;
- apoiar conformidade legal;
- proteger ativos;
- definir responsabilidades;
- estabelecer base para procedimentos e normas.

## 4.3 Características de uma boa política

Uma boa política deve ser:

- aprovada pela alta direção;
- clara;
- divulgada;
- revisada periodicamente;
- alinhada ao negócio;
- aplicável;
- compatível com leis e normas;
- acompanhada de procedimentos;
- monitorada.

## 4.4 Conteúdos comuns

- classificação da informação;
- controle de acesso;
- uso aceitável de recursos;
- senhas;
- e-mail;
- internet;
- dispositivos móveis;
- trabalho remoto;
- backup;
- criptografia;
- resposta a incidentes;
- proteção de dados pessoais;
- gestão de vulnerabilidades;
- desenvolvimento seguro;
- fornecedores.

## 4.5 Política x norma x procedimento

| Documento | Função |
|---|---|
| Política | define diretrizes gerais |
| Norma | define regras específicas |
| Procedimento | descreve passo a passo operacional |
| Instrução de trabalho | orienta execução detalhada de uma tarefa |

Exemplo:

- Política: “dados sensíveis devem ser protegidos”.
- Norma: “dados sensíveis devem ser criptografados em trânsito”.
- Procedimento: “como configurar TLS no servidor”.
- Instrução: comandos específicos para aplicação.

## 4.6 Pegadinha comum

Errado:

> Política de segurança é um documento técnico com comandos de configuração.

Correto:

> Política é documento de alto nível. Configurações específicas ficam em procedimentos, padrões ou instruções.

---

# 5. Procedimentos de segurança e gerenciamento

## 5.1 Conceito geral

Procedimentos de segurança descrevem como executar atividades de proteção. Eles transformam diretrizes em ações práticas.

Exemplos:

- criação e revogação de usuários;
- resposta a incidente;
- restauração de backup;
- análise de vulnerabilidades;
- gestão de mudanças;
- classificação de informação;
- concessão de acesso;
- descarte seguro de mídias;
- atualização de sistemas.

## 5.2 Gestão de acessos

Procedimento típico:

1. solicitação de acesso;
2. aprovação pelo gestor;
3. criação de conta;
4. atribuição de perfil;
5. registro;
6. revisão periódica;
7. revogação quando necessário.

## 5.3 Gestão de incidentes

Etapas comuns:

1. identificação;
2. registro;
3. classificação;
4. contenção;
5. erradicação;
6. recuperação;
7. comunicação;
8. lições aprendidas.

## 5.4 Gestão de vulnerabilidades

Envolve:

- identificação;
- classificação;
- priorização;
- correção;
- validação;
- monitoramento.

Fontes:

- scanners;
- SAST;
- DAST;
- pentest;
- relatórios de fornecedores;
- CVEs;
- análise de dependências.

## 5.5 Gestão de mudanças

Mudanças mal controladas podem causar incidentes.

Boas práticas:

- solicitação formal;
- análise de impacto;
- aprovação;
- plano de rollback;
- janela de mudança;
- testes;
- comunicação;
- registro.

## 5.6 Gestão de continuidade

Continuidade busca manter ou restaurar serviços após interrupções.

Conceitos:

- BIA;
- RTO;
- RPO;
- plano de continuidade;
- plano de recuperação de desastre;
- backup;
- testes periódicos.

## 5.7 BIA

Business Impact Analysis identifica impactos de interrupções nos processos.

## 5.8 RTO

Recovery Time Objective é o tempo máximo aceitável para restaurar um serviço.

## 5.9 RPO

Recovery Point Objective é a quantidade máxima aceitável de perda de dados medida no tempo.

Exemplo:

- RTO de 4 horas: serviço deve voltar em até 4 horas.
- RPO de 15 minutos: perda máxima aceitável é de 15 minutos de dados.

---

# 6. ISO/IEC 27001:2022

## 6.1 Conceito geral

A ISO/IEC 27001:2022 é uma norma internacional que define requisitos para estabelecer, implementar, manter e melhorar continuamente um Sistema de Gestão de Segurança da Informação, conhecido como SGSI ou ISMS.

Ela é certificável. Isso significa que uma organização pode ser auditada para verificar conformidade com seus requisitos.

## 6.2 SGSI

SGSI é o conjunto de políticas, processos, papéis, responsabilidades, recursos e controles usados para gerenciar segurança da informação de forma sistemática.

O SGSI não é apenas um conjunto de ferramentas. É um sistema de gestão.

## 6.3 Objetivo da ISO 27001

A norma busca ajudar organizações a:

- identificar riscos;
- implementar controles;
- proteger ativos;
- demonstrar conformidade;
- melhorar continuamente;
- envolver a alta direção;
- alinhar segurança aos objetivos organizacionais.

## 6.4 Estrutura de alto nível

A ISO 27001 segue a estrutura comum de normas de sistema de gestão, com cláusulas como:

- contexto da organização;
- liderança;
- planejamento;
- suporte;
- operação;
- avaliação de desempenho;
- melhoria.

## 6.5 Contexto da organização

A organização deve compreender fatores internos e externos relevantes para o SGSI.

Exemplos:

- legislação;
- ameaças cibernéticas;
- dependência tecnológica;
- fornecedores;
- requisitos de cidadãos;
- políticas públicas;
- infraestrutura;
- cultura organizacional.

## 6.6 Liderança

A alta direção deve demonstrar comprometimento com o SGSI.

Isso inclui:

- aprovar política;
- definir papéis;
- prover recursos;
- integrar segurança aos processos;
- apoiar melhoria contínua.

## 6.7 Planejamento

A organização deve tratar riscos e oportunidades.

Inclui:

- avaliação de riscos;
- tratamento de riscos;
- objetivos de segurança;
- planos para alcançá-los.

## 6.8 Suporte

Inclui recursos, competências, conscientização, comunicação e informação documentada.

## 6.9 Operação

A organização deve executar processos planejados, incluindo avaliação e tratamento de riscos.

## 6.10 Avaliação de desempenho

Inclui:

- monitoramento;
- medição;
- análise;
- auditoria interna;
- análise crítica pela direção.

## 6.11 Melhoria

Inclui tratamento de não conformidades e melhoria contínua do SGSI.

## 6.12 Anexo A

A ISO 27001 possui controles de referência no Anexo A. Na versão 2022, esses controles foram reorganizados e alinhados à ISO/IEC 27002:2022.

Categorias de controles:

- organizacionais;
- pessoas;
- físicos;
- tecnológicos.

## 6.13 ISO 27001 x ISO 27002

| Norma | Função |
|---|---|
| ISO/IEC 27001 | requisitos para SGSI; certificável |
| ISO/IEC 27002 | diretrizes e boas práticas para controles; não é norma de certificação isolada |

Pegadinha frequente:

> ISO 27001 define requisitos; ISO 27002 orienta controles.

---

# 7. ISO/IEC 27002:2022

## 7.1 Conceito geral

A ISO/IEC 27002:2022 fornece orientações para controles de segurança da informação. Ela funciona como um guia prático de boas práticas para selecionar e implementar controles.

Enquanto a ISO 27001 diz que a organização deve gerenciar riscos e implementar controles apropriados, a ISO 27002 ajuda a entender como esses controles podem ser aplicados.

## 7.2 Estrutura dos controles

A versão 2022 organiza controles em quatro grupos principais:

1. controles organizacionais;
2. controles de pessoas;
3. controles físicos;
4. controles tecnológicos.

## 7.3 Controles organizacionais

Relacionados à governança, processos e gestão.

Exemplos:

- políticas de segurança;
- papéis e responsabilidades;
- segregação de funções;
- gestão de ativos;
- classificação da informação;
- controle de acesso;
- gestão de fornecedores;
- gestão de incidentes;
- continuidade;
- conformidade.

## 7.4 Controles de pessoas

Relacionados a colaboradores e usuários.

Exemplos:

- triagem;
- termos e condições de trabalho;
- conscientização;
- treinamento;
- responsabilidades;
- processo disciplinar;
- desligamento ou mudança de função.

## 7.5 Controles físicos

Relacionados à proteção de ambientes, instalações e equipamentos.

Exemplos:

- perímetros físicos;
- controle de entrada;
- proteção contra ameaças ambientais;
- segurança de equipamentos;
- descarte seguro;
- proteção de mídias.

## 7.6 Controles tecnológicos

Relacionados a sistemas e tecnologias.

Exemplos:

- autenticação;
- controle de acesso;
- proteção contra malware;
- backup;
- logs;
- monitoramento;
- criptografia;
- gestão de vulnerabilidades;
- desenvolvimento seguro;
- segurança de redes;
- segurança em nuvem.

## 7.7 Atributos dos controles

A ISO/IEC 27002:2022 também introduz atributos para ajudar a classificar controles, como tipo de controle, propriedades de segurança e conceitos de cibersegurança.

Exemplos de tipos:

- preventivo;
- detectivo;
- corretivo.

Exemplos de propriedades:

- confidencialidade;
- integridade;
- disponibilidade.

## 7.8 Uso em provas

A FGV pode perguntar:

- qual norma é certificável?
- qual norma traz orientação de controles?
- qual controle é organizacional, físico, de pessoas ou tecnológico?
- qual controle reduz determinado risco?
- qual a diferença entre ISO 27001 e 27002?

---

# 8. Mecanismos de segurança

## 8.1 Conceito geral

Mecanismos de segurança são recursos técnicos ou administrativos usados para proteger ativos e reduzir riscos.

Eles podem ser:

- preventivos;
- detectivos;
- corretivos;
- dissuasivos;
- compensatórios.

## 8.2 Controles preventivos

Buscam evitar que o incidente ocorra.

Exemplos:

- autenticação multifator;
- firewall;
- validação de entrada;
- treinamento;
- criptografia;
- controle de acesso;
- hardening;
- segregação de funções.

## 8.3 Controles detectivos

Buscam identificar eventos suspeitos ou incidentes.

Exemplos:

- logs;
- monitoramento;
- IDS;
- SIEM;
- alertas;
- auditoria;
- detecção de anomalias.

## 8.4 Controles corretivos

Buscam corrigir ou reduzir impactos após o incidente.

Exemplos:

- backup;
- restauração;
- patch;
- resposta a incidentes;
- bloqueio de conta;
- rollback;
- plano de recuperação.

## 8.5 Criptografia

Criptografia transforma informação em formato ilegível para quem não possui a chave adequada.

Usos:

- proteger dados em trânsito;
- proteger dados em repouso;
- garantir confidencialidade;
- apoiar integridade e autenticidade.

## 8.6 Hash

Hash gera um resumo de tamanho fixo a partir de uma entrada.

Características:

- unidirecional;
- sensível a alterações;
- usado para integridade.

Exemplo:

> Se um arquivo mudar, seu hash também muda.

Atenção:

> Hash não é criptografia reversível.

## 8.7 Assinatura digital

Assinatura digital usa criptografia assimétrica para garantir autenticidade, integridade e não repúdio.

## 8.8 Certificado digital

Certificado digital associa uma chave pública a uma identidade, emitido por autoridade certificadora.

## 8.9 Firewall

Firewall controla tráfego de rede com base em regras.

Pode filtrar por:

- endereço IP;
- porta;
- protocolo;
- aplicação;
- estado da conexão.

## 8.10 IDS e IPS

## IDS

Intrusion Detection System detecta atividades suspeitas.

## IPS

Intrusion Prevention System detecta e bloqueia atividades suspeitas.

## 8.11 Antimalware

Protege contra softwares maliciosos, como vírus, worms, trojans, ransomware e spyware.

## 8.12 Backup

Backup é cópia de segurança.

Boas práticas:

- periodicidade;
- armazenamento seguro;
- criptografia;
- testes de restauração;
- cópias offline ou imutáveis;
- estratégia 3-2-1.

## 8.13 Hardening

Hardening é o processo de reduzir a superfície de ataque.

Exemplos:

- remover serviços desnecessários;
- alterar configurações padrão;
- aplicar patches;
- restringir permissões;
- desabilitar contas padrão;
- configurar logs.

---

# 9. Controle de acesso

## 9.1 Conceito geral

Controle de acesso define quem pode acessar quais recursos e em quais condições.

Ele envolve:

- identificação;
- autenticação;
- autorização;
- auditoria;
- responsabilização.

## 9.2 Identificação

Identificação é declarar uma identidade.

Exemplo:

> informar nome de usuário ou CPF.

## 9.3 Autenticação

Autenticação verifica se a identidade declarada é verdadeira.

Fatores:

- algo que você sabe;
- algo que você tem;
- algo que você é.

Exemplos:

- senha;
- token;
- biometria;
- certificado digital;
- aplicativo autenticador.

## 9.4 Autorização

Autorização define o que o usuário autenticado pode fazer.

Exemplo:

> usuário comum pode consultar seus dados; administrador pode gerenciar perfis.

## 9.5 Auditoria

Auditoria registra ações para rastreabilidade.

Exemplos:

- quem acessou;
- quando;
- de onde;
- qual dado;
- qual ação;
- sucesso ou falha.

## 9.6 Princípio do menor privilégio

Usuários e sistemas devem ter apenas permissões necessárias para executar suas funções.

Benefícios:

- reduz impacto de credenciais comprometidas;
- limita abuso;
- reduz erro humano;
- melhora conformidade.

## 9.7 Segregação de funções

Evita que uma mesma pessoa concentre etapas críticas de um processo.

Exemplo:

> quem solicita pagamento não deve ser a mesma pessoa que aprova e executa.

## 9.8 RBAC

Role-Based Access Control. Controle baseado em papéis.

Exemplo:

- administrador;
- operador;
- auditor;
- usuário comum.

## 9.9 ABAC

Attribute-Based Access Control. Controle baseado em atributos.

Exemplos de atributos:

- cargo;
- setor;
- horário;
- localização;
- nível de risco;
- tipo de dado;
- contexto.

## 9.10 MAC e DAC

## DAC

Discretionary Access Control. O proprietário do recurso pode definir permissões.

## MAC

Mandatory Access Control. Permissões são definidas por políticas centralizadas e classificações.

---

# 10. OAuth2

## 10.1 Conceito geral

OAuth2 é um protocolo de autorização. Ele permite que uma aplicação acesse recursos em nome de um usuário ou cliente, sem necessariamente compartilhar credenciais diretamente com a aplicação consumidora.

Atenção:

> OAuth2 é, principalmente, autorização, não autenticação.

## 10.2 Exemplo prático

Um aplicativo quer acessar dados de uma conta em outro serviço. Em vez de o usuário entregar sua senha ao aplicativo, ele autoriza acesso limitado.

O aplicativo recebe um token com escopo específico.

## 10.3 Papéis do OAuth2

## Resource Owner

Dono do recurso. Normalmente, o usuário.

## Client

Aplicação que deseja acessar o recurso.

## Authorization Server

Servidor que autentica o usuário e emite tokens.

## Resource Server

Servidor que hospeda o recurso protegido.

## 10.4 Access Token

Token usado para acessar recurso protegido.

Deve ser:

- limitado;
- protegido;
- ter expiração;
- ter escopo.

## 10.5 Refresh Token

Token usado para obter novo access token sem exigir nova autenticação do usuário.

Deve ser protegido com rigor.

## 10.6 Scope

Escopo define o que o cliente pode fazer.

Exemplos:

- read;
- write;
- profile;
- email;
- admin;
- payments:read.

## 10.7 Authorization Code Flow

Fluxo recomendado para aplicações web e mobile modernas, especialmente com PKCE em clientes públicos.

Ideia geral:

1. usuário é redirecionado ao servidor de autorização;
2. autentica-se;
3. autoriza escopos;
4. cliente recebe código;
5. cliente troca código por token.

## 10.8 Client Credentials Flow

Usado para comunicação máquina a máquina.

Exemplo:

> serviço A acessa API do serviço B usando credenciais próprias.

## 10.9 OAuth2 x OpenID Connect

OAuth2 trata de autorização.

OpenID Connect, ou OIDC, adiciona camada de autenticação sobre OAuth2.

Comparativo:

| Protocolo | Foco |
|---|---|
| OAuth2 | autorização |
| OpenID Connect | autenticação federada/identidade |

Pegadinha:

> Usar OAuth2 puro para autenticação pode ser conceitualmente incorreto. Para autenticação, o padrão adequado geralmente é OpenID Connect.

---

# 11. SSO — Single Sign-On

## 11.1 Conceito geral

SSO permite que o usuário autentique uma vez e acesse múltiplos sistemas sem realizar novo login em cada um.

Exemplo:

> Um servidor acessa e-mail, portal interno e sistema administrativo usando uma única autenticação corporativa.

## 11.2 Benefícios

- melhor experiência do usuário;
- redução de senhas;
- centralização da autenticação;
- facilidade de revogação;
- melhor governança;
- integração com MFA;
- menor risco de senhas fracas em múltiplos sistemas.

## 11.3 Riscos

- ponto único de falha;
- se a conta central for comprometida, vários sistemas podem ser afetados;
- exige alta disponibilidade;
- requer boa governança de identidade;
- necessidade de MFA.

## 11.4 Protocolos comuns

- SAML;
- OAuth2;
- OpenID Connect;
- Kerberos, em ambientes corporativos.

## 11.5 SSO x mesma senha

SSO não significa usar a mesma senha em vários sistemas.

SSO significa autenticação centralizada e confiança entre sistemas.

## 11.6 Federação de identidade

Federação permite que identidades de uma organização sejam aceitas por outra, com base em relação de confiança.

Exemplo:

> Login com uma conta institucional em um serviço externo autorizado.

---

# 12. Gerência de riscos

## 12.1 Conceito geral

Gerência de riscos é o processo de identificar, analisar, avaliar, tratar, monitorar e comunicar riscos.

Em segurança da informação, o objetivo é reduzir riscos a níveis aceitáveis.

## 12.2 Etapas

1. identificar ativos;
2. identificar ameaças;
3. identificar vulnerabilidades;
4. estimar probabilidade;
5. estimar impacto;
6. calcular nível de risco;
7. definir tratamento;
8. monitorar.

## 12.3 Avaliação de riscos

Pode ser:

- qualitativa;
- quantitativa;
- semiquantitativa.

## 12.4 Risco inerente e residual

## Risco inerente

Risco antes da aplicação de controles.

## Risco residual

Risco remanescente após controles.

## 12.5 Tratamento de riscos

Opções clássicas:

- mitigar;
- aceitar;
- transferir;
- evitar.

## Mitigar

Reduzir probabilidade ou impacto.

Exemplo:
- aplicar MFA para reduzir risco de acesso indevido.

## Aceitar

Assumir o risco quando está dentro do apetite de risco.

## Transferir

Transferir parte do risco para terceiros.

Exemplo:
- seguro;
- contrato;
- terceirização com responsabilidade definida.

## Evitar

Eliminar a atividade que gera o risco.

Exemplo:
- descontinuar serviço inseguro.

## 12.6 Apetite de risco

Nível de risco que a organização está disposta a aceitar.

## 12.7 Matriz de risco

Combina probabilidade e impacto.

Exemplo simplificado:

| Probabilidade | Impacto | Risco |
|---|---|---|
| Alta | Alto | Crítico |
| Alta | Baixo | Médio |
| Baixa | Alto | Médio |
| Baixa | Baixo | Baixo |

## 12.8 Ameaça, vulnerabilidade e impacto

Exemplo completo:

- ativo: banco de dados de cidadãos;
- ameaça: atacante externo;
- vulnerabilidade: API sem autenticação adequada;
- risco: acesso não autorizado a dados;
- impacto: vazamento, sanção legal e dano reputacional;
- controle: autenticação, autorização, logs e testes.

---

# 13. Ciclo de Vida de Desenvolvimento Seguro — SDL

## 13.1 Conceito geral

SDL, Security Development Lifecycle, é a incorporação de práticas de segurança ao ciclo de vida de desenvolvimento de software.

A ideia central é:

> Segurança deve ser construída desde o início, não adicionada apenas no final.

## 13.2 Etapas com segurança

## Requisitos

Definir requisitos de segurança.

Exemplos:

- autenticação;
- autorização;
- criptografia;
- retenção de dados;
- logs;
- privacidade;
- conformidade com LGPD.

## Design

Analisar arquitetura e ameaças.

Atividades:

- modelagem de ameaças;
- escolha de padrões seguros;
- definição de controles;
- revisão de arquitetura.

## Implementação

Codificar com segurança.

Práticas:

- validação de entrada;
- uso seguro de bibliotecas;
- proteção contra injeção;
- tratamento de erros;
- gestão de segredos;
- controle de dependências.

## Testes

Executar testes de segurança.

Ferramentas:

- SAST;
- DAST;
- SCA;
- pentest;
- revisão de código;
- fuzzing.

## Implantação

Configurar ambientes de forma segura.

Práticas:

- hardening;
- TLS;
- secrets management;
- mínimo privilégio;
- logs;
- monitoramento.

## Operação

Monitorar, corrigir e responder.

Práticas:

- gestão de vulnerabilidades;
- resposta a incidentes;
- patches;
- observabilidade;
- revisão de acessos.

## 13.3 Shift left security

Shift left significa antecipar atividades de segurança para fases iniciais do desenvolvimento.

Exemplo:

- identificar vulnerabilidades no código antes de produção;
- validar dependências no pipeline;
- revisar requisitos de segurança no início.

## 13.4 Threat modeling

Modelagem de ameaças identifica possíveis ataques e controles antes da implementação.

Perguntas típicas:

- o que estamos construindo?
- o que pode dar errado?
- o que faremos para evitar?
- fizemos um bom trabalho?

## 13.5 DevSecOps

DevSecOps integra segurança ao DevOps.

Objetivo:

- automatizar segurança;
- incorporar testes em pipelines;
- reduzir atrito;
- entregar rápido sem ignorar risco.

Práticas:

- SAST no pipeline;
- DAST em ambiente de teste;
- SCA para dependências;
- IaC scanning;
- secrets scanning;
- container scanning.

---

# 14. OWASP Top 10

## 14.1 Conceito geral

OWASP Top 10 é um documento de conscientização sobre os riscos mais críticos de segurança em aplicações web. É uma referência muito usada por desenvolvedores, arquitetos, testadores e equipes de segurança.

O edital cita OWASP Top 10 por meio do link do projeto. Como o projeto possui edições, o candidato deve acompanhar a versão vigente mais próxima da prova e também conhecer os riscos clássicos, pois muitos conceitos permanecem recorrentes.

## 14.2 Por que é importante

O OWASP Top 10 ajuda a responder:

- quais riscos são mais comuns em aplicações web?
- que falhas desenvolvedores devem evitar?
- que controles devem ser priorizados?
- como estruturar desenvolvimento seguro?

## 14.3 Broken Access Control

Controle de acesso quebrado ocorre quando usuários conseguem acessar recursos ou executar ações sem autorização adequada.

Exemplos:

- acessar dados de outro usuário alterando ID na URL;
- usuário comum acessando função administrativa;
- API sem validação de autorização;
- enumeração de objetos;
- alteração indevida de parâmetros.

Controles:

- autorização no servidor;
- menor privilégio;
- negação por padrão;
- testes de autorização;
- validação de propriedade do recurso.

## 14.4 Cryptographic Failures

Falhas criptográficas ocorrem quando dados sensíveis não são protegidos adequadamente.

Exemplos:

- senha armazenada em texto claro;
- uso de algoritmo fraco;
- ausência de TLS;
- exposição de dados sensíveis;
- chaves mal gerenciadas.

Controles:

- TLS;
- hash forte com salt para senhas;
- criptografia de dados sensíveis;
- gestão segura de chaves;
- não armazenar dados desnecessários.

## 14.5 Injection

Injeção ocorre quando dados não confiáveis são enviados a interpretadores como parte de comandos ou consultas.

Exemplos:

- SQL injection;
- NoSQL injection;
- command injection;
- LDAP injection.

Controles:

- prepared statements;
- validação de entrada;
- escaping adequado;
- ORM bem usado;
- menor privilégio no banco.

## 14.6 Insecure Design

Design inseguro envolve falhas na concepção da aplicação, não apenas bugs de implementação.

Exemplos:

- ausência de limites de tentativa;
- fluxo de recuperação de senha fraco;
- regra de negócio manipulável;
- arquitetura sem controle de autorização;
- falta de modelagem de ameaças.

Controles:

- threat modeling;
- padrões seguros;
- requisitos de segurança;
- revisão de arquitetura;
- abuso de casos de uso.

## 14.7 Security Misconfiguration

Configuração incorreta de segurança.

Exemplos:

- credenciais padrão;
- mensagens de erro detalhadas;
- diretórios expostos;
- serviços desnecessários ativos;
- permissões excessivas;
- headers de segurança ausentes.

Controles:

- hardening;
- automação de configuração;
- revisão de ambientes;
- baseline seguro;
- remoção de defaults.

## 14.8 Vulnerable and Outdated Components

Uso de componentes vulneráveis ou desatualizados.

Exemplos:

- biblioteca com CVE conhecida;
- framework sem suporte;
- dependência transitiva vulnerável;
- container com imagem antiga.

Controles:

- SCA;
- atualização de dependências;
- inventário;
- SBOM;
- monitoramento de CVEs;
- patch management.

## 14.9 Identification and Authentication Failures

Falhas de identificação e autenticação.

Exemplos:

- senhas fracas;
- ausência de MFA;
- sessão previsível;
- tokens mal protegidos;
- recuperação de senha insegura.

Controles:

- MFA;
- política de senhas;
- proteção de sessão;
- expiração;
- bloqueio por tentativas;
- autenticação robusta.

## 14.10 Software and Data Integrity Failures

Falhas de integridade em software e dados.

Exemplos:

- atualização sem verificação;
- pipeline comprometido;
- dependência não confiável;
- desserialização insegura;
- CI/CD sem controles.

Controles:

- assinatura;
- verificação de integridade;
- proteção de pipeline;
- controle de dependências;
- revisão de código.

## 14.11 Security Logging and Monitoring Failures

Falhas de logs e monitoramento dificultam detecção e resposta.

Exemplos:

- login suspeito sem log;
- falhas sem alerta;
- logs sem proteção;
- ausência de correlação;
- incidentes não detectados.

Controles:

- logs relevantes;
- SIEM;
- alertas;
- proteção de logs;
- monitoramento;
- resposta a incidentes.

## 14.12 Server-Side Request Forgery — SSRF

SSRF ocorre quando a aplicação é induzida a fazer requisições para destinos não esperados.

Exemplo:

> Uma API recebe uma URL do usuário e o servidor acessa essa URL sem validação, permitindo acesso a recursos internos.

Controles:

- validar URLs;
- allowlist;
- segmentação de rede;
- bloquear acesso a metadados internos;
- não confiar em entradas do usuário.

## 14.13 Edição 2025 e atenção ao edital

Como o OWASP Top 10 possui versões, revise a página oficial perto da prova. Mesmo quando a edição muda, a lógica dos riscos permanece: controle de acesso, injeção, configuração, autenticação, criptografia, componentes vulneráveis, logs e design seguro continuam sendo temas centrais.

---

# 15. SAST — Static Application Security Testing

## 15.1 Conceito geral

SAST é teste de segurança estático. Ele analisa código-fonte, bytecode ou binários sem executar a aplicação.

Objetivo:

- encontrar vulnerabilidades cedo;
- apoiar desenvolvimento seguro;
- automatizar verificação em pipelines;
- reduzir custo de correção.

## 15.2 O que SAST detecta

Exemplos:

- SQL injection;
- XSS potencial;
- uso de função insegura;
- hardcoded secrets;
- falhas de validação;
- uso de criptografia fraca;
- caminhos inseguros;
- problemas de tratamento de erros.

## 15.3 Vantagens

- detecta cedo;
- pode ser integrado ao CI;
- não exige ambiente em execução;
- aponta trecho de código;
- útil para shift left.

## 15.4 Limitações

- falsos positivos;
- dificuldade com contexto de execução;
- não detecta certas falhas de configuração em produção;
- pode não encontrar falhas de lógica de negócio.

## 15.5 Uso em pipelines

Fluxo:

```text
commit → build → SAST → testes → quality gate → deploy
```

Se uma vulnerabilidade crítica for detectada, o pipeline pode bloquear o avanço.

---

# 16. DAST — Dynamic Application Security Testing

## 16.1 Conceito geral

DAST é teste de segurança dinâmico. Ele testa a aplicação em execução, simulando ataques externos.

Objetivo:

- identificar vulnerabilidades observáveis em tempo de execução;
- testar comportamento real;
- avaliar endpoints, formulários e configurações.

## 16.2 O que DAST detecta

Exemplos:

- XSS;
- SQL injection;
- configurações inseguras;
- falhas de headers;
- exposição de arquivos;
- problemas de autenticação;
- erros detalhados;
- endpoints vulneráveis.

## 16.3 Vantagens

- testa aplicação rodando;
- não exige acesso ao código-fonte;
- simula perspectiva do atacante;
- identifica falhas de configuração e execução.

## 16.4 Limitações

- pode ser mais lento;
- exige ambiente implantado;
- pode ter cobertura limitada;
- dificuldade para lógica de negócio complexa;
- pode gerar tráfego intrusivo se mal configurado.

## 16.5 SAST x DAST

| Aspecto | SAST | DAST |
|---|---|---|
| Tipo | estático | dinâmico |
| Aplicação precisa estar rodando? | não | sim |
| Acesso ao código | geralmente sim | não necessariamente |
| Fase ideal | desenvolvimento/CI | teste/homologação |
| Visão | interna | externa |
| Detecta | falhas no código | falhas em execução |
| Limitação | falsos positivos | cobertura e contexto |

## 16.6 Complementaridade

SAST e DAST não são concorrentes. Eles se complementam.

Uma estratégia madura pode incluir:

- SAST;
- DAST;
- SCA;
- IAST;
- pentest;
- revisão manual;
- modelagem de ameaças.

---

# 17. SCA, IaC scanning, secrets scanning e segurança de containers

## 17.1 SCA

Software Composition Analysis verifica dependências de terceiros.

Objetivo:

- identificar bibliotecas vulneráveis;
- mapear licenças;
- detectar componentes desatualizados;
- gerar inventário.

## 17.2 SBOM

Software Bill of Materials é uma lista de componentes usados em um software.

Ajuda em:

- rastreabilidade;
- resposta a vulnerabilidades;
- conformidade;
- gestão de cadeia de suprimentos.

## 17.3 IaC scanning

Analisa arquivos de infraestrutura como código.

Exemplos:

- Terraform;
- Kubernetes YAML;
- Dockerfile;
- Ansible.

Busca:

- portas expostas;
- permissões excessivas;
- buckets públicos;
- imagens inseguras;
- ausência de criptografia.

## 17.4 Secrets scanning

Detecta segredos expostos em código ou repositórios.

Exemplos:

- senhas;
- tokens;
- chaves privadas;
- credenciais de API;
- strings de conexão.

## 17.5 Segurança de containers

Cuidados:

- usar imagens oficiais;
- manter imagens atualizadas;
- evitar rodar como root;
- reduzir pacotes desnecessários;
- escanear vulnerabilidades;
- proteger secrets;
- assinar imagens;
- aplicar políticas de execução.

---

# 18. Segurança de APIs

## 18.1 Conceito geral

APIs são pontos de integração entre sistemas. Quando expostas, tornam-se alvos importantes.

Riscos comuns:

- autenticação fraca;
- autorização ausente;
- exposição excessiva de dados;
- falta de rate limiting;
- validação insuficiente;
- enumeração de IDs;
- logs sensíveis;
- tokens expostos;
- CORS mal configurado.

## 18.2 Autenticação e autorização

Toda API sensível deve verificar:

1. quem é o cliente ou usuário;
2. o que ele pode fazer;
3. sobre quais recursos.

## 18.3 Rate limiting

Limita quantidade de requisições para reduzir abuso.

Aplicações:

- proteção contra força bruta;
- redução de scraping;
- proteção contra negação de serviço;
- controle de consumo.

## 18.4 Validação de entrada

Nunca confiar em dados recebidos.

Validar:

- tipo;
- tamanho;
- formato;
- faixa;
- obrigatoriedade;
- encoding;
- regras de negócio.

## 18.5 Exposição excessiva de dados

API deve retornar apenas dados necessários.

Exemplo ruim:

> endpoint de perfil retorna CPF, endereço, permissões internas e dados sensíveis sem necessidade.

## 18.6 Versionamento

APIs devem ser versionadas para evitar quebra de clientes.

Exemplo:

```text
/api/v1/usuarios
/api/v2/usuarios
```

## 18.7 Logs em APIs

Logs devem registrar eventos relevantes, mas evitar dados sensíveis.

---

# 19. Segurança em autenticação, senhas e sessões

## 19.1 Senhas

Boas práticas:

- armazenar com hash forte e salt;
- não armazenar senha em texto claro;
- usar MFA;
- proteger recuperação de senha;
- bloquear tentativas abusivas;
- evitar políticas ruins que incentivem senhas fracas.

## 19.2 MFA

Autenticação multifator combina fatores diferentes.

Exemplo:

- senha + aplicativo autenticador;
- senha + token físico;
- certificado + biometria.

## 19.3 Sessões

Sessões devem ser protegidas contra:

- sequestro;
- fixação;
- roubo de token;
- reutilização indevida;
- expiração inadequada.

Controles:

- cookies HttpOnly;
- Secure;
- SameSite;
- expiração;
- rotação de tokens;
- invalidação no logout;
- TLS.

## 19.4 Gestão de tokens

Tokens devem ser:

- curtos quando possível;
- assinados;
- protegidos;
- com expiração;
- com escopos;
- revogáveis quando necessário.

---

# 20. Segurança e privacidade no desenvolvimento

## 20.1 Privacy by Design

Privacidade desde a concepção significa considerar proteção de dados desde o início do projeto.

Práticas:

- minimização;
- finalidade;
- controle de acesso;
- transparência;
- segurança;
- anonimização;
- retenção definida;
- atendimento a direitos do titular.

## 20.2 Privacy by Default

Configuração padrão deve proteger privacidade.

Exemplo:

> por padrão, perfil não deve expor dados pessoais desnecessários.

## 20.3 Dados em ambiente de teste

Evite usar dados reais em ambientes de desenvolvimento e teste.

Boas práticas:

- anonimização;
- mascaramento;
- dados sintéticos;
- controle de acesso;
- segregação de ambientes.

## 20.4 Logs e privacidade

Logs são úteis, mas podem vazar dados.

Evitar registrar:

- senhas;
- tokens;
- CPF completo;
- dados sensíveis;
- chaves;
- conteúdo confidencial.

## 20.5 Retenção de dados

Dados devem ser mantidos pelo tempo necessário à finalidade ou obrigação legal.

---

# 21. Resposta a incidentes

## 21.1 Conceito geral

Resposta a incidentes é o conjunto de ações para lidar com eventos de segurança.

Objetivos:

- reduzir impacto;
- conter ameaça;
- restaurar serviços;
- preservar evidências;
- comunicar partes interessadas;
- aprender com o ocorrido.

## 21.2 Etapas

1. preparação;
2. identificação;
3. contenção;
4. erradicação;
5. recuperação;
6. lições aprendidas.

## 21.3 Preparação

Inclui:

- plano de resposta;
- equipe definida;
- ferramentas;
- contatos;
- playbooks;
- treinamento;
- simulações.

## 21.4 Contenção

Busca impedir propagação.

Exemplos:

- isolar servidor;
- bloquear conta;
- revogar token;
- desabilitar endpoint;
- aplicar regra emergencial.

## 21.5 Erradicação

Remove a causa.

Exemplos:

- remover malware;
- corrigir vulnerabilidade;
- trocar credenciais;
- aplicar patch.

## 21.6 Recuperação

Restaura operação segura.

Exemplos:

- restaurar backup;
- reativar serviço;
- monitorar recorrência;
- validar integridade.

## 21.7 Lições aprendidas

Após o incidente, revisar:

- causa raiz;
- falhas de controle;
- tempo de resposta;
- comunicação;
- melhorias;
- atualização de procedimentos.

---

# 22. Segurança em sistemas públicos

## 22.1 Conceito geral

Sistemas públicos exigem segurança reforçada porque lidam com serviços essenciais, dados pessoais, dados sensíveis, políticas públicas e confiança institucional.

## 22.2 Riscos em sistemas públicos

- indisponibilidade de serviço essencial;
- vazamento de dados de cidadãos;
- fraude em benefício;
- alteração indevida de cadastro;
- acesso interno abusivo;
- integração insegura entre órgãos;
- falha de autenticação;
- exposição de APIs;
- ataque a infraestrutura crítica.

## 22.3 Controles relevantes

- autenticação forte;
- SSO governado;
- MFA;
- logs de auditoria;
- segregação de funções;
- criptografia;
- monitoramento;
- SIEM;
- gestão de vulnerabilidades;
- desenvolvimento seguro;
- revisão de acessos;
- proteção de APIs;
- backup e continuidade.

## 22.4 Segurança e transparência

No setor público, segurança não deve ser usada como desculpa para sigilo indevido. Ao mesmo tempo, transparência não deve expor dados pessoais ou informações sensíveis.

Equilíbrio:

```text
Transparência pública + proteção de dados + segurança da informação
```

---

# 23. Pegadinhas frequentes da FGV

## 23.1 Conceitos básicos

- Ameaça não é vulnerabilidade.
- Vulnerabilidade não é impacto.
- Risco envolve probabilidade e impacto.
- Incidente é a materialização ou ocorrência de evento de segurança.
- Controle reduz risco, mas raramente elimina todo risco.

## 23.2 Tríade CID

- Confidencialidade é acesso restrito.
- Integridade é correção e não alteração indevida.
- Disponibilidade é acesso quando necessário.
- Criptografia ajuda confidencialidade, mas não garante sozinha disponibilidade.

## 23.3 ISO

- ISO 27001 é certificável.
- ISO 27002 orienta controles.
- Política é alto nível.
- Procedimento é passo a passo.
- SGSI é sistema de gestão, não ferramenta.

## 23.4 Controle de acesso

- Autenticação verifica identidade.
- Autorização define permissões.
- Identificação apenas declara quem é.
- SSO não significa mesma senha.
- OAuth2 é autorização.
- OpenID Connect é autenticação sobre OAuth2.

## 23.5 Desenvolvimento seguro

- Segurança deve entrar no início.
- SAST não executa a aplicação.
- DAST testa aplicação em execução.
- OWASP Top 10 não é checklist completo de segurança.
- HTTPS não resolve falhas de autorização.
- Logs não devem armazenar segredos.

## 23.6 Riscos

- Aceitar risco não é ignorar risco.
- Transferir risco não elimina responsabilidade.
- Mitigar reduz risco.
- Evitar elimina a atividade que gera risco.

---

# 24. Roteiro de estudo da disciplina

## Semana 1 — Fundamentos e governança

Estude:

- ativos;
- ameaça;
- vulnerabilidade;
- risco;
- impacto;
- incidente;
- controles;
- tríade CID;
- políticas;
- procedimentos.

Prática:

- montar exemplos para cada conceito;
- classificar situações em confidencialidade, integridade ou disponibilidade.

## Semana 2 — ISO e gestão de riscos

Estude:

- ISO 27001;
- ISO 27002;
- SGSI;
- controles;
- gestão de riscos;
- risco inerente e residual;
- tratamento de riscos;
- continuidade.

Prática:

- comparar ISO 27001 x 27002;
- resolver casos de risco.

## Semana 3 — Controle de acesso, OAuth2 e SSO

Estude:

- identificação;
- autenticação;
- autorização;
- auditoria;
- RBAC;
- ABAC;
- OAuth2;
- OpenID Connect;
- SSO;
- MFA.

Prática:

- desenhar fluxo de OAuth2;
- diferenciar autenticação e autorização.

## Semana 4 — Desenvolvimento seguro

Estude:

- SDL;
- DevSecOps;
- OWASP Top 10;
- SAST;
- DAST;
- SCA;
- segurança de APIs;
- segurança de sessões;
- privacidade no desenvolvimento.

Prática:

- relacionar OWASP a controles;
- comparar SAST x DAST.

## Semana 5 — Incidentes e revisão

Estude:

- resposta a incidentes;
- logs;
- monitoramento;
- continuidade;
- segurança em sistemas públicos;
- pegadinhas.

Prática:

- resolver simulados;
- revisar erros por categoria.

---

# 25. Resumo de revisão rápida

## Conceitos

- Ativo: algo de valor.
- Ameaça: causa potencial de incidente.
- Vulnerabilidade: fraqueza explorável.
- Risco: probabilidade x impacto.
- Impacto: consequência.
- Controle: medida de redução de risco.
- Incidente: evento de segurança ocorrido ou potencial.

## CID

- Confidencialidade: acesso apenas autorizado.
- Integridade: informação correta e não alterada indevidamente.
- Disponibilidade: acesso quando necessário.

## ISO

- ISO 27001: requisitos para SGSI; certificável.
- ISO 27002: guia de controles.
- SGSI: sistema de gestão de segurança da informação.

## Controles

- Preventivo: evita.
- Detectivo: identifica.
- Corretivo: corrige ou recupera.

## Acesso

- Identificação: declarar identidade.
- Autenticação: provar identidade.
- Autorização: definir permissões.
- Auditoria: registrar ações.

## OAuth2 e SSO

- OAuth2: autorização.
- OpenID Connect: autenticação baseada em OAuth2.
- SSO: login único para múltiplos sistemas.
- MFA: múltiplos fatores de autenticação.

## SDL

- Segurança desde requisitos até operação.
- Shift left antecipa segurança.
- DevSecOps integra segurança ao pipeline.

## OWASP

- Riscos críticos de aplicações web.
- Controle de acesso quebrado é tema central.
- Injeção, criptografia fraca, configuração insegura e componentes vulneráveis são riscos recorrentes.

## SAST e DAST

- SAST: análise estática, sem executar.
- DAST: análise dinâmica, aplicação em execução.
- São complementares.

---

# 26. Exercícios comentados

## Questão 1

A tríade clássica da Segurança da Informação é formada por:

A) controle, auditoria e backup.  
B) confidencialidade, integridade e disponibilidade.  
C) autenticação, senha e token.  
D) firewall, antivírus e proxy.  
E) política, norma e procedimento.

**Gabarito: B.**

Comentário: a tríade CID é base da segurança da informação.

---

## Questão 2

Um vazamento de dados pessoais compromete principalmente:

A) confidencialidade.  
B) disponibilidade.  
C) escalabilidade.  
D) usabilidade.  
E) compressão.

**Gabarito: A.**

Comentário: confidencialidade garante acesso apenas por pessoas autorizadas.

---

## Questão 3

A alteração indevida de um registro em banco de dados compromete principalmente:

A) disponibilidade.  
B) integridade.  
C) compressão.  
D) responsividade.  
E) portabilidade.

**Gabarito: B.**

Comentário: integridade protege contra alteração indevida.

---

## Questão 4

Um ataque que deixa um portal indisponível afeta principalmente:

A) confidencialidade.  
B) integridade.  
C) disponibilidade.  
D) autenticidade.  
E) irretratabilidade.

**Gabarito: C.**

Comentário: disponibilidade garante acesso quando necessário.

---

## Questão 5

Ameaça é:

A) uma fraqueza interna do sistema.  
B) uma causa potencial de incidente.  
C) o valor financeiro de um ativo.  
D) um documento de política.  
E) uma senha criptografada.

**Gabarito: B.**

Comentário: ameaça é agente ou causa potencial que pode explorar vulnerabilidade.

---

## Questão 6

Vulnerabilidade é:

A) consequência de um incidente.  
B) fraqueza que pode ser explorada por ameaça.  
C) sempre um ataque externo.  
D) sinônimo de impacto.  
E) uma política aprovada.

**Gabarito: B.**

Comentário: vulnerabilidade é fraqueza explorável.

---

## Questão 7

Risco pode ser entendido como:

A) probabilidade e impacto de uma ameaça explorar vulnerabilidade.  
B) apenas a existência de backup.  
C) qualquer documento público.  
D) sinônimo de controle.  
E) ausência total de ameaça.

**Gabarito: A.**

Comentário: risco combina possibilidade e consequência.

---

## Questão 8

A ISO/IEC 27001:2022 é mais corretamente associada a:

A) requisitos para um Sistema de Gestão de Segurança da Informação.  
B) linguagem de programação segura.  
C) ferramenta de análise estática.  
D) protocolo de autenticação.  
E) banco de dados criptográfico.

**Gabarito: A.**

Comentário: ISO 27001 define requisitos para SGSI e é certificável.

---

## Questão 9

A ISO/IEC 27002:2022 é mais corretamente associada a:

A) requisitos certificáveis de SGSI.  
B) diretrizes e boas práticas para controles de segurança.  
C) linguagem SQL.  
D) framework de frontend.  
E) protocolo de roteamento.

**Gabarito: B.**

Comentário: ISO 27002 orienta implementação de controles.

---

## Questão 10

A diferença correta entre política e procedimento é:

A) política é passo a passo; procedimento é diretriz estratégica.  
B) política define diretrizes gerais; procedimento descreve execução operacional.  
C) ambos são sempre idênticos.  
D) procedimento é sempre informal.  
E) política só existe em sistemas web.

**Gabarito: B.**

Comentário: política é alto nível; procedimento é operacional.

---

## Questão 11

O princípio do menor privilégio estabelece que:

A) todos devem ter acesso administrativo.  
B) usuários devem ter apenas permissões necessárias às suas funções.  
C) senhas não devem existir.  
D) logs devem ser apagados.  
E) dados públicos devem ser criptografados sempre sem análise.

**Gabarito: B.**

Comentário: menor privilégio reduz impacto de abuso ou comprometimento.

---

## Questão 12

Autenticação é:

A) definir o que o usuário pode fazer.  
B) verificar se a identidade declarada é verdadeira.  
C) registrar logs de auditoria.  
D) classificar dados.  
E) fazer backup.

**Gabarito: B.**

Comentário: autenticação prova identidade. Autorização define permissões.

---

## Questão 13

Autorização é:

A) provar identidade.  
B) informar nome de usuário.  
C) definir permissões de acesso.  
D) criptografar backup.  
E) desligar o sistema.

**Gabarito: C.**

Comentário: autorização ocorre após ou junto da autenticação e define acesso permitido.

---

## Questão 14

OAuth2 é principalmente um protocolo de:

A) autorização.  
B) compactação.  
C) backup.  
D) roteamento.  
E) renderização HTML.

**Gabarito: A.**

Comentário: OAuth2 trata autorização. Para autenticação, usa-se geralmente OpenID Connect.

---

## Questão 15

SSO significa:

A) uso da mesma senha em todos os sistemas sem integração.  
B) autenticação única para acesso a múltiplos sistemas integrados.  
C) criptografia de banco de dados.  
D) teste dinâmico de aplicação.  
E) varredura de código-fonte.

**Gabarito: B.**

Comentário: SSO é Single Sign-On, autenticação centralizada.

---

## Questão 16

Risco residual é:

A) risco antes de qualquer controle.  
B) risco remanescente após aplicação de controles.  
C) impacto sem ameaça.  
D) vulnerabilidade sem ativo.  
E) controle preventivo.

**Gabarito: B.**

Comentário: risco residual é o que sobra após tratamento.

---

## Questão 17

A opção de tratamento de risco que consiste em reduzir probabilidade ou impacto é:

A) mitigar.  
B) ignorar.  
C) aumentar.  
D) ocultar.  
E) documentar sem ação.

**Gabarito: A.**

Comentário: mitigar é reduzir risco por controles.

---

## Questão 18

SDL significa:

A) linguagem de banco de dados.  
B) ciclo de vida de desenvolvimento seguro.  
C) protocolo de e-mail.  
D) formato de imagem.  
E) banco de dados distribuído.

**Gabarito: B.**

Comentário: SDL incorpora segurança ao ciclo de desenvolvimento.

---

## Questão 19

Shift left security significa:

A) deixar segurança apenas para produção.  
B) antecipar práticas de segurança para fases iniciais do desenvolvimento.  
C) remover testes de segurança.  
D) executar apenas testes manuais.  
E) desativar logs.

**Gabarito: B.**

Comentário: shift left antecipa a identificação e correção de falhas.

---

## Questão 20

No OWASP Top 10, Broken Access Control está relacionado a:

A) falhas em autorização e controle de acesso.  
B) falta de cores no dashboard.  
C) erro de ortografia.  
D) indisponibilidade por falta de energia apenas.  
E) compressão de imagens.

**Gabarito: A.**

Comentário: controle de acesso quebrado permite ações ou acessos indevidos.

---

## Questão 21

SQL Injection é exemplo de:

A) falha de injeção.  
B) autenticação multifator.  
C) controle físico.  
D) backup incremental.  
E) gestão de conteúdo.

**Gabarito: A.**

Comentário: injeção ocorre quando entrada não confiável é enviada a interpretadores.

---

## Questão 22

SAST é:

A) teste de segurança dinâmico em aplicação em execução.  
B) análise estática de segurança sem executar a aplicação.  
C) protocolo de SSO.  
D) certificado digital.  
E) algoritmo de backup.

**Gabarito: B.**

Comentário: SAST analisa código, bytecode ou binário sem execução.

---

## Questão 23

DAST é:

A) análise dinâmica de segurança em aplicação em execução.  
B) análise estática sem executar.  
C) métrica de disponibilidade.  
D) norma de gestão.  
E) controle físico de acesso.

**Gabarito: A.**

Comentário: DAST testa a aplicação funcionando, simulando ataques.

---

## Questão 24

SCA é útil para:

A) identificar vulnerabilidades em dependências de terceiros.  
B) autenticar usuários via biometria.  
C) substituir todos os testes.  
D) apagar logs.  
E) comprimir arquivos.

**Gabarito: A.**

Comentário: Software Composition Analysis avalia componentes e bibliotecas.

---

## Questão 25

Um controle preventivo é aquele que:

A) busca evitar que o incidente ocorra.  
B) apenas registra o incidente depois.  
C) recupera backup após desastre.  
D) ignora vulnerabilidades.  
E) elimina necessidade de política.

**Gabarito: A.**

Comentário: controle preventivo reduz a chance de ocorrência.

---

## Questão 26

Um IDS é exemplo de controle principalmente:

A) detectivo.  
B) corretivo.  
C) físico exclusivamente.  
D) jurídico.  
E) inexistente.

**Gabarito: A.**

Comentário: IDS detecta intrusões ou atividades suspeitas.

---

## Questão 27

Hash é usado principalmente para:

A) garantir integridade por meio de resumo unidirecional.  
B) descriptografar mensagens.  
C) substituir autorização.  
D) criar usuário.  
E) aumentar latência.

**Gabarito: A.**

Comentário: hash permite verificar alteração de dados, mas não é criptografia reversível.

---

## Questão 28

Em segurança de APIs, rate limiting ajuda a:

A) limitar abuso e excesso de requisições.  
B) eliminar autenticação.  
C) expor dados sensíveis.  
D) substituir TLS.  
E) apagar logs.

**Gabarito: A.**

Comentário: rate limiting reduz força bruta, abuso e consumo indevido.

---

## Questão 29

A prática de não registrar senhas, tokens e dados sensíveis em logs está relacionada a:

A) proteção de confidencialidade e privacidade.  
B) aumento deliberado de risco.  
C) quebra de integridade.  
D) eliminação de auditoria.  
E) ausência de requisitos.

**Gabarito: A.**

Comentário: logs devem apoiar auditoria sem expor segredos.

---

## Questão 30

Em resposta a incidentes, a etapa de lições aprendidas serve para:

A) identificar melhorias após o incidente.  
B) apagar evidências.  
C) impedir correção.  
D) repetir falhas.  
E) dispensar documentação.

**Gabarito: A.**

Comentário: lições aprendidas ajudam a melhorar controles, processos e resposta futura.

---

# 27. Lista de pontos que merecem revisão constante

1. Ativo, ameaça, vulnerabilidade, risco e impacto.
2. Confidencialidade, integridade e disponibilidade.
3. Política, norma, procedimento e instrução.
4. ISO 27001 x ISO 27002.
5. SGSI.
6. Controles preventivos, detectivos e corretivos.
7. Autenticação x autorização.
8. Princípio do menor privilégio.
9. RBAC x ABAC.
10. OAuth2 x OpenID Connect.
11. SSO e MFA.
12. Risco inerente x residual.
13. Mitigar, aceitar, transferir e evitar risco.
14. SDL e shift left.
15. DevSecOps.
16. OWASP Top 10.
17. Broken Access Control.
18. Injection.
19. Security Misconfiguration.
20. Componentes vulneráveis.
21. SAST x DAST.
22. SCA e SBOM.
23. Segurança de APIs.
24. Segurança de logs.
25. Resposta a incidentes.

---

# 28. Método de revisão ativa

Use fichas curtas.

## Modelo 1 — Conceito

**Tema:** vulnerabilidade  
**Conceito:** fraqueza explorável por ameaça  
**Exemplo:** API sem autenticação  
**Risco associado:** acesso indevido a dados  
**Controle:** autenticação, autorização e testes

## Modelo 2 — ISO

**Tema:** ISO 27001  
**Conceito:** requisitos para SGSI  
**Pegadinha:** confundir com ISO 27002  
**Exemplo:** organização auditada para certificação

## Modelo 3 — OAuth2

**Tema:** OAuth2  
**Conceito:** autorização por tokens e escopos  
**Pegadinha:** tratar como autenticação pura  
**Relacionado:** OpenID Connect para autenticação

## Modelo 4 — SAST/DAST

**Tema:** SAST  
**Conceito:** análise estática sem executar  
**Tema:** DAST  
**Conceito:** análise dinâmica com aplicação rodando  
**Pegadinha:** achar que um substitui o outro

---

# 29. Fontes-base para aprofundamento

Consulte preferencialmente fontes oficiais:

- ISO/IEC 27001:2022 — página oficial da ISO.
- ISO/IEC 27002:2022 — página oficial da ISO.
- OWASP Top 10 — página oficial da OWASP.
- OWASP Cheat Sheet Series.
- NIST Cybersecurity Framework.
- NIST Secure Software Development Framework.
- Documentação oficial OAuth 2.0 e OpenID Connect.
- Guias da ANPD e órgãos públicos sobre segurança e proteção de dados.
- Materiais oficiais de resposta a incidentes e gestão de riscos.

---

# 30. Conclusão da disciplina

Segurança da Informação é uma disciplina central para o cargo de Desenvolvimento de Software da DATAPREV. Ela combina governança, gestão de riscos, normas, controles técnicos, autenticação, autorização, desenvolvimento seguro, testes de segurança e resposta a incidentes.

Para a FGV, o candidato deve dominar diferenças conceituais e aplicações práticas. A banca costuma cobrar detalhes como: ISO 27001 x 27002, autenticação x autorização, ameaça x vulnerabilidade, SAST x DAST, OAuth2 x OpenID Connect, risco inerente x residual e confidencialidade x integridade x disponibilidade.

A melhor estratégia é estudar com exemplos práticos e quadros comparativos. Segurança não deve ser vista apenas como ferramenta, firewall ou antivírus. Ela é um processo contínuo de gestão, prevenção, detecção, resposta e melhoria.

---

## Próxima disciplina sugerida

**Banco de Dados**, abordando modelagem conceitual, lógica e física, modelo relacional e multidimensional, normalização, integridade referencial, SQL, DDL, DML, SGBD, NoSQL, bancos em memória, Data Lakes, Big Data, dados estruturados/não estruturados e integração/ingestão de dados.
