# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Legislação acerca de Segurança da Informação e Proteção de Dados
### Versão ampliada com conceituação teórica, artigos-chave, comparativos e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, revisão e preparação para prova objetiva de concurso público  
**Disciplina:** Legislação acerca de Segurança da Informação e Proteção de Dados  
**Base:** conteúdo programático informado pelo edital  
**Atualização do material:** julho de 2026

---

# Apresentação da disciplina

A disciplina **Legislação acerca de Segurança da Informação e Proteção de Dados** é estratégica para o concurso da DATAPREV, especialmente para o perfil de Desenvolvimento de Software. O cargo envolve sistemas, bancos de dados, serviços digitais, integração de informações, segurança, privacidade e tratamento de dados pessoais. Por isso, a legislação prevista no edital não deve ser estudada como um conjunto de leis isoladas, mas como um sistema normativo relacionado ao uso responsável da informação pelo Estado e por agentes privados.

O edital cobra:

1. **Lei nº 12.527/2011 — Lei de Acesso à Informação (LAI):** capítulos I, II, III, IV e V; Decreto nº 7.724/2012; Decreto nº 7.845/2012.  
2. **Lei nº 12.737/2012 — Lei de Delitos Informáticos:** art. 2º.  
3. **Lei nº 12.965/2014 — Marco Civil da Internet:** capítulo II e capítulo III, seções I e II.  
4. **Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD):** capítulos I, II, III, IV, VII, VIII e IX.

A FGV costuma cobrar legislação de forma literal e interpretativa. Isso significa que o candidato deve conhecer a estrutura da lei, os conceitos centrais, os princípios, os direitos, os deveres e as exceções. A banca também costuma explorar diferenças sutis entre normas semelhantes.

Exemplos de comparações importantes:

- LAI x LGPD;
- transparência pública x proteção de dados pessoais;
- informação pública x informação pessoal;
- dado pessoal x dado pessoal sensível;
- controlador x operador;
- transparência ativa x transparência passiva;
- consentimento x obrigação legal;
- neutralidade de rede x proteção de registros;
- segurança da informação x sigilo indevido;
- acesso à informação x restrição por classificação.

Este material foi construído para leitura de estudo e revisão. Sempre que possível, confira a redação atualizada das normas próximas à prova, pois leis e decretos podem sofrer alterações.

---

# 1. Como estudar legislação para a FGV

## 1.1 Conceito geral

Estudar legislação para concurso não é apenas ler artigos. É necessário compreender a lógica da norma, sua finalidade, seus conceitos e suas exceções.

A FGV pode cobrar:

- texto literal da lei;
- conceito jurídico;
- aplicação prática;
- diferença entre institutos;
- prazos;
- competências;
- sanções;
- princípios;
- hipóteses de restrição;
- direitos dos titulares;
- deveres de órgãos públicos e agentes privados.

Em uma questão sobre LGPD, por exemplo, a banca pode não perguntar “qual é o art. 6º”, mas apresentar uma situação de tratamento de dados e exigir que o candidato identifique se houve respeito aos princípios de finalidade, necessidade, transparência e segurança.

## 1.2 Estratégia de estudo

Para cada lei, estude em cinco camadas:

1. **Finalidade da norma:** para que ela existe?
2. **Âmbito de aplicação:** a quem se aplica?
3. **Conceitos principais:** quais definições a lei traz?
4. **Direitos e deveres:** quem pode exigir o quê? Quem deve fazer o quê?
5. **Exceções e sanções:** quando há restrição? O que acontece em caso de descumprimento?

## 1.3 Como a FGV pode confundir

A banca costuma criar alternativas com erros sutis. Exemplos:

- dizer que a LAI permite sigilo como regra;
- afirmar que toda informação pública pode ser negada por conveniência administrativa;
- confundir dado pessoal com dado anonimizado;
- afirmar que consentimento é a única base legal da LGPD;
- dizer que a LGPD não se aplica ao poder público;
- confundir controlador com operador;
- tratar transparência e privacidade como princípios incompatíveis;
- afirmar que neutralidade de rede impede qualquer gerenciamento técnico;
- confundir guarda de registros com acesso irrestrito ao conteúdo das comunicações;
- dizer que informação classificada é a mesma coisa que informação pessoal.

## 1.4 Relação com Desenvolvimento de Software

Para o perfil de Desenvolvimento de Software, essa disciplina tem aplicação prática direta.

Um desenvolvedor de sistemas públicos deve compreender:

- quais dados podem ser coletados;
- por que determinado dado é necessário;
- como garantir segurança;
- como registrar consentimento quando aplicável;
- como permitir acesso, correção ou eliminação de dados;
- como aplicar controle de acesso;
- como tratar logs;
- como evitar vazamento;
- como respeitar finalidade e necessidade;
- como apoiar transparência pública sem expor dados pessoais indevidamente.

Sistemas mal projetados podem gerar violação da LGPD, falha de segurança, exposição indevida de informações, descumprimento da LAI e responsabilidade administrativa.

---

# 2. Lei de Acesso à Informação — LAI

## 2.1 Conceito geral

A Lei nº 12.527/2011, conhecida como **Lei de Acesso à Informação**, regulamenta o direito constitucional de acesso a informações públicas. Sua lógica central é a seguinte:

> A publicidade é a regra; o sigilo é a exceção.

Isso significa que informações produzidas ou custodiadas pelo poder público devem ser acessíveis à sociedade, salvo hipóteses legais de restrição.

A LAI fortalece:

- transparência pública;
- controle social;
- participação cidadã;
- combate à corrupção;
- melhoria da gestão pública;
- prestação de contas;
- confiança nas instituições.

## 2.2 Abrangência

A LAI se aplica a órgãos e entidades públicas dos Poderes Executivo, Legislativo e Judiciário, além de Tribunais de Contas e Ministério Público. Também alcança entidades privadas sem fins lucrativos que recebam recursos públicos, no que se refere à parcela dos recursos públicos recebidos e à sua destinação.

Atenção para prova:

> A LAI não se limita ao Poder Executivo Federal. Ela tem abrangência ampla, respeitadas as especificidades de cada ente e poder.

## 2.3 Diretrizes da LAI

A LAI trabalha com algumas diretrizes fundamentais:

- publicidade como regra geral;
- sigilo como exceção;
- divulgação de informações de interesse público independentemente de solicitação;
- uso de meios de comunicação viabilizados pela tecnologia;
- fomento à cultura de transparência;
- desenvolvimento do controle social da administração pública.

Essas diretrizes são muito importantes para questões conceituais.

## 2.4 Capítulo I — Disposições gerais

O Capítulo I apresenta o objeto e os fundamentos gerais da LAI.

Pontos centrais:

- a lei regula o acesso à informação previsto na Constituição;
- define quem está sujeito à norma;
- estabelece diretrizes de transparência;
- determina que é dever do Estado garantir o direito de acesso;
- exige procedimentos objetivos, ágeis, transparentes e de linguagem clara.

## 2.5 Informação pública

Informação pública é aquela produzida, acumulada ou custodiada por órgãos e entidades públicas, no exercício de suas funções.

Exemplos:

- contratos administrativos;
- gastos públicos;
- licitações;
- convênios;
- auditorias;
- programas governamentais;
- dados estatísticos;
- relatórios de gestão;
- informações sobre serviços públicos.

Nem toda informação pública será automaticamente divulgada sem análise. Pode haver restrição por sigilo legal, segurança da sociedade e do Estado ou proteção de informação pessoal.

## 2.6 Capítulo II — Acesso a informações e divulgação

O Capítulo II trata do direito de obter informações e da divulgação ativa pelo poder público.

O acesso pode envolver informações sobre:

- atividades exercidas pelos órgãos;
- administração do patrimônio público;
- uso de recursos públicos;
- licitações e contratos;
- programas, projetos e ações;
- resultados de inspeções, auditorias e prestações de contas.

## 2.7 Transparência ativa

Transparência ativa é a divulgação espontânea de informações pelo órgão público, independentemente de pedido do cidadão.

Exemplos:

- publicação de despesas;
- contratos;
- licitações;
- estrutura organizacional;
- horários de atendimento;
- repasses de recursos;
- perguntas frequentes;
- dados institucionais.

A ideia é reduzir a necessidade de solicitações individuais.

## 2.8 Transparência passiva

Transparência passiva ocorre quando o cidadão solicita uma informação ao órgão público.

Exemplo:

> Um cidadão solicita cópia de determinado processo administrativo ou informação sobre execução de contrato público.

O órgão deve responder nos prazos legais e justificar eventual negativa.

## 2.9 Capítulo III — Procedimento de acesso à informação

O Capítulo III trata do pedido de acesso.

Pontos importantes:

- qualquer interessado pode apresentar pedido;
- o pedido deve conter identificação do requerente e especificação da informação requerida;
- não se pode exigir justificativa para o pedido;
- o serviço de busca e fornecimento da informação é gratuito, salvo custos de reprodução;
- a resposta deve ser imediata quando disponível;
- se não for possível acesso imediato, há prazo para resposta;
- devem existir procedimentos de recurso em caso de negativa.

## 2.10 Prazo de resposta

A LAI prevê que, quando a informação não puder ser concedida imediatamente, o órgão deve responder em até 20 dias, prorrogáveis por mais 10 dias mediante justificativa.

Esse é um ponto clássico de prova.

Resumo:

```text
Prazo inicial: 20 dias
Prorrogação: +10 dias
Condição: justificativa expressa
```

## 2.11 Negativa de acesso

A negativa de acesso deve ser motivada. O órgão não pode simplesmente negar sem fundamento.

Em caso de negativa, o interessado deve ser informado sobre:

- razões da negativa;
- possibilidade de recurso;
- prazos;
- autoridade competente para apreciação.

## 2.12 Capítulo IV — Restrições de acesso à informação

Embora a publicidade seja a regra, a LAI admite restrições em determinadas situações.

As restrições podem envolver:

- informações classificadas em grau de sigilo;
- informações pessoais;
- sigilos previstos em outras leis;
- informações cuja divulgação possa comprometer segurança da sociedade ou do Estado.

## 2.13 Informação classificada

Informação classificada é aquela submetida temporariamente a restrição de acesso em razão de sua imprescindibilidade à segurança da sociedade ou do Estado.

Graus de classificação:

| Grau | Prazo máximo |
|---|---:|
| Ultrassecreta | 25 anos |
| Secreta | 15 anos |
| Reservada | 5 anos |

A classificação deve ser justificada e temporária. Não pode ser usada para esconder irregularidades, erros administrativos ou constrangimentos políticos.

## 2.14 Informação pessoal na LAI

Informação pessoal é aquela relacionada à intimidade, vida privada, honra e imagem da pessoa.

A LAI protege informações pessoais, restringindo seu acesso pelo prazo máximo de 100 anos, independentemente de classificação de sigilo.

Atenção:

> Informação pessoal não é a mesma coisa que informação classificada. A informação pessoal recebe proteção própria.

## 2.15 Sigilo não pode proteger irregularidade

A LAI não admite que o sigilo seja usado para ocultar ilegalidade ou violação de direitos.

Esse é um ponto importante: sigilo legítimo protege interesses públicos e direitos fundamentais, não atos ilícitos.

## 2.16 Capítulo V — Responsabilidades

O Capítulo V trata de condutas ilícitas e responsabilidades dos agentes públicos ou militares que descumprirem a LAI.

Exemplos de condutas reprováveis:

- recusar-se a fornecer informação requerida;
- retardar deliberadamente o fornecimento;
- fornecer informação incorreta intencionalmente;
- impor sigilo para obter proveito pessoal;
- destruir ou alterar documentos;
- agir com dolo ou má-fé na análise de solicitações.

As consequências podem envolver responsabilização administrativa, civil e penal, conforme o caso.

---

# 3. Decreto nº 7.724/2012 — Regulamentação da LAI

## 3.1 Conceito geral

O Decreto nº 7.724/2012 regulamenta a LAI no âmbito do Poder Executivo Federal. Ele detalha procedimentos de transparência ativa, transparência passiva, pedidos de acesso, recursos, classificação de informações e tratamento de informações pessoais.

Para prova, é importante compreender que:

- a LAI é a lei geral;
- o Decreto nº 7.724/2012 detalha a aplicação no Executivo Federal.

## 3.2 Transparência ativa no decreto

O decreto reforça a obrigação de divulgação espontânea de informações de interesse coletivo ou geral.

Exemplos de informações a serem divulgadas:

- estrutura organizacional;
- competências;
- endereços e telefones;
- repasses e transferências;
- despesas;
- licitações;
- contratos;
- perguntas frequentes;
- programas e ações.

## 3.3 Serviço de Informações ao Cidadão — SIC

O SIC é a estrutura voltada ao atendimento dos pedidos de acesso à informação.

Funções gerais:

- receber pedidos;
- orientar cidadãos;
- informar tramitação;
- fornecer respostas;
- registrar solicitações;
- encaminhar recursos.

No âmbito federal, o sistema eletrônico Fala.BR é usado para operacionalizar pedidos de acesso.

## 3.4 Pedido de acesso

O pedido deve permitir a identificação do requerente e a especificação da informação solicitada.

Atenção:

> O órgão não pode exigir que o cidadão explique o motivo do pedido.

Essa é uma pegadinha comum.

## 3.5 Recursos

Quando o pedido é negado ou não atendido adequadamente, o cidadão pode recorrer. O decreto estrutura instâncias recursais no âmbito do Executivo Federal.

A ideia central é garantir controle sobre negativas indevidas e possibilitar revisão da decisão administrativa.

## 3.6 Informação pessoal no decreto

O Decreto nº 7.724/2012 também disciplina acesso a informações pessoais.

Regra geral:

- acesso restrito a agentes públicos legalmente autorizados e à pessoa a que a informação se refere;
- terceiros podem acessar em hipóteses específicas, conforme previsão legal, consentimento ou interesse público justificado.

## 3.7 Relação entre LAI e proteção de dados

A LAI busca transparência. A LGPD busca proteção de dados pessoais. As duas normas não são inimigas.

O desafio é equilibrar:

```text
Transparência pública + proteção de dados pessoais
```

Exemplo:

Um contrato público deve ser divulgado, mas pode ser necessário ocultar dados pessoais excessivos, como CPF completo, endereço residencial ou dados bancários de pessoas físicas, quando não forem necessários à finalidade da transparência.

---

# 4. Decreto nº 7.845/2012 — Tratamento de informação classificada

## 4.1 Conceito geral

O Decreto nº 7.845/2012 regulamenta procedimentos para credenciamento de segurança e tratamento de informação classificada em qualquer grau de sigilo no âmbito do Poder Executivo Federal.

Ele é importante para entender como informações classificadas devem ser protegidas, acessadas, armazenadas, manuseadas e compartilhadas.

## 4.2 Informação classificada

Informação classificada é aquela cujo acesso foi temporariamente restringido em razão de sua relevância para a segurança da sociedade ou do Estado.

Graus:

- ultrassecreta;
- secreta;
- reservada.

## 4.3 Necessidade de conhecer

Um princípio importante no tratamento de informações classificadas é a **necessidade de conhecer**.

Isso significa que não basta ocupar cargo público ou trabalhar no órgão. O acesso à informação classificada deve estar ligado à necessidade funcional e à autorização adequada.

## 4.4 Credenciamento de segurança

O credenciamento de segurança é o procedimento que habilita pessoas, órgãos ou entidades para tratar informações classificadas.

Objetivo:

- reduzir risco de acesso indevido;
- garantir rastreabilidade;
- limitar acesso a pessoas autorizadas;
- proteger informações sensíveis ao Estado.

## 4.5 Tratamento da informação classificada

O tratamento envolve:

- produção;
- recepção;
- classificação;
- acesso;
- reprodução;
- transporte;
- transmissão;
- arquivamento;
- guarda;
- eliminação;
- desclassificação.

## 4.6 Segurança física e lógica

Informações classificadas exigem proteção física e lógica.

Proteção física:

- controle de acesso a ambientes;
- cofres;
- salas restritas;
- identificação de pessoas;
- protocolos de transporte.

Proteção lógica:

- controle de acesso em sistemas;
- autenticação;
- criptografia;
- logs;
- segregação de permissões;
- auditoria.

## 4.7 Diferença entre informação classificada e dado pessoal

Informação classificada:

- relacionada à segurança da sociedade ou do Estado;
- tem graus de sigilo;
- tem prazo de restrição conforme classificação.

Dado pessoal/informação pessoal:

- relacionado a pessoa natural;
- protegido por privacidade, intimidade, honra, imagem e autodeterminação informativa;
- pode exigir restrição mesmo sem classificação formal.

---

# 5. Lei nº 12.737/2012 — Delitos Informáticos

## 5.1 Conceito geral

A Lei nº 12.737/2012 ficou conhecida como Lei de Delitos Informáticos. O edital cobra especificamente o **art. 2º**, que inseriu no Código Penal o crime de invasão de dispositivo informático.

A lei representou um marco no tratamento penal de determinadas condutas praticadas por meio de tecnologia.

## 5.2 Art. 2º da Lei nº 12.737/2012

O art. 2º inseriu dispositivos no Código Penal, especialmente o art. 154-A, relacionado à invasão de dispositivo informático.

A redação do art. 154-A foi posteriormente alterada por legislação superveniente. Para prova, é importante conhecer a lógica do delito e verificar se a banca cobra a redação vigente.

## 5.3 Invasão de dispositivo informático

A conduta central envolve invadir dispositivo informático de uso alheio, conectado ou não à rede de computadores, com finalidade ilícita.

Elementos importantes:

- dispositivo informático de uso alheio;
- conectado ou não à rede;
- invasão;
- finalidade de obter, adulterar ou destruir dados ou informações;
- instalação de vulnerabilidades para obter vantagem ilícita.

## 5.4 Bem jurídico protegido

O crime busca proteger:

- privacidade;
- segurança dos dados;
- inviolabilidade de dispositivos;
- confidencialidade das informações;
- integridade de sistemas;
- segurança digital.

## 5.5 Exemplos de condutas relacionadas

Exemplos didáticos:

- invadir computador de terceiro para copiar arquivos;
- acessar celular alheio sem autorização para obter dados;
- instalar programa malicioso para capturar informações;
- explorar vulnerabilidade para adulterar dados;
- acessar sistema com finalidade ilícita.

## 5.6 Atenção para prova

Nem todo acesso indevido será automaticamente enquadrado da mesma forma. A questão pode explorar:

- necessidade de finalidade ilícita;
- dispositivo de uso alheio;
- conexão ou não à rede;
- obtenção, adulteração ou destruição de dados;
- instalação de vulnerabilidades;
- aumento de pena em situações específicas, conforme redação vigente.

## 5.7 Relação com segurança da informação

Para Desenvolvimento de Software, a lei reforça a importância de:

- controle de acesso;
- autenticação;
- proteção contra invasão;
- correção de vulnerabilidades;
- logs;
- resposta a incidentes;
- gestão segura de credenciais;
- desenvolvimento seguro.

---

# 6. Marco Civil da Internet — Lei nº 12.965/2014

## 6.1 Conceito geral

O Marco Civil da Internet estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil. Ele também define diretrizes para atuação do poder público em relação à internet.

É considerado uma espécie de “constituição da internet brasileira”, pois organiza fundamentos como liberdade de expressão, privacidade, proteção de dados, neutralidade de rede e responsabilidade de agentes.

## 6.2 Estrutura cobrada no edital

O edital cobra:

- Capítulo II — direitos e garantias dos usuários;
- Capítulo III, Seção I — neutralidade de rede;
- Capítulo III, Seção II — proteção aos registros, dados pessoais e comunicações privadas.

## 6.3 Capítulo II — Direitos e garantias dos usuários

O Capítulo II estabelece direitos dos usuários de internet.

Pontos centrais:

- inviolabilidade da intimidade e da vida privada;
- inviolabilidade e sigilo do fluxo de comunicações pela internet, salvo ordem judicial;
- inviolabilidade e sigilo das comunicações privadas armazenadas, salvo ordem judicial;
- não suspensão da conexão, salvo por débito decorrente de sua utilização;
- manutenção da qualidade contratada;
- informações claras sobre contratos e serviços;
- não fornecimento de dados pessoais a terceiros sem consentimento livre, expresso e informado ou hipóteses legais;
- informações claras sobre coleta, uso, armazenamento e proteção de dados;
- exclusão definitiva de dados pessoais fornecidos a determinada aplicação, a requerimento do usuário, ressalvadas hipóteses de guarda obrigatória;
- aplicação de normas de defesa do consumidor nas relações de consumo realizadas pela internet;
- acessibilidade.

## 6.4 Privacidade e liberdade de expressão

O Marco Civil busca equilibrar dois valores:

```text
Liberdade de expressão + proteção da privacidade
```

A garantia da privacidade e da liberdade de expressão é considerada condição para o pleno exercício do direito de acesso à internet.

## 6.5 Capítulo III, Seção I — Neutralidade de rede

Neutralidade de rede significa que o responsável pela transmissão, comutação ou roteamento deve tratar os pacotes de dados de forma isonômica, sem distinção por conteúdo, origem, destino, serviço, terminal ou aplicação.

Em linguagem simples:

> O provedor de conexão não deve favorecer ou prejudicar determinados conteúdos ou aplicações de forma discriminatória.

## 6.6 Exceções à neutralidade

A neutralidade não impede qualquer gerenciamento de rede. A discriminação ou degradação de tráfego pode ocorrer em hipóteses específicas, como:

- requisitos técnicos indispensáveis à prestação adequada dos serviços;
- priorização de serviços de emergência.

Essas hipóteses devem respeitar regulamentação e princípios como transparência, proporcionalidade e isonomia.

## 6.7 Pegadinha comum

Errado:

> Neutralidade de rede significa que o provedor nunca pode gerenciar tráfego.

Correto:

> Neutralidade impede discriminação arbitrária, mas admite gerenciamento técnico justificado e priorização de emergência nos termos legais.

## 6.8 Capítulo III, Seção II — Proteção aos registros, dados pessoais e comunicações privadas

Essa seção trata da guarda e disponibilização de registros, dados pessoais e comunicações privadas.

Pontos centrais:

- preservação da intimidade, vida privada, honra e imagem;
- guarda de registros conforme prazos e condições legais;
- acesso a registros mediante ordem judicial, em regra;
- proteção dos dados pessoais;
- responsabilidade na guarda de informações;
- dever de sigilo.

## 6.9 Registros de conexão e registros de acesso a aplicações

## Registro de conexão

Conjunto de informações referentes à data e hora de início e término de uma conexão à internet, sua duração e endereço IP utilizado.

## Registro de acesso a aplicações

Conjunto de informações referentes à data e hora de uso de uma determinada aplicação de internet a partir de um endereço IP.

Atenção:

> Registro de conexão não é o conteúdo da comunicação. Registro de acesso a aplicação também não é, por si só, o conteúdo da mensagem.

## 6.10 Conteúdo das comunicações

O conteúdo das comunicações privadas recebe proteção mais forte. O acesso a comunicações privadas depende de ordem judicial, conforme as hipóteses legais.

## 6.11 Relação entre Marco Civil e LGPD

O Marco Civil já tratava de privacidade e proteção de dados na internet. A LGPD posteriormente criou um regime geral de proteção de dados pessoais, aplicável também a ambientes digitais e não digitais.

Em questões, a banca pode afirmar que:

- o Marco Civil é específico para uso da internet;
- a LGPD é lei geral de proteção de dados pessoais;
- ambas podem se complementar.

---

# 7. Lei Geral de Proteção de Dados Pessoais — LGPD

## 7.1 Conceito geral

A Lei nº 13.709/2018, conhecida como LGPD, estabelece regras sobre o tratamento de dados pessoais por pessoas naturais ou jurídicas, de direito público ou privado, com o objetivo de proteger direitos fundamentais de liberdade, privacidade e livre desenvolvimento da personalidade da pessoa natural.

A LGPD é central para qualquer órgão ou empresa que trate dados pessoais.

## 7.2 Objetivo da LGPD

A LGPD busca proteger:

- privacidade;
- liberdade;
- autodeterminação informativa;
- intimidade;
- honra;
- imagem;
- desenvolvimento da personalidade;
- direitos fundamentais.

## 7.3 Autodeterminação informativa

Autodeterminação informativa é o poder do titular de ter controle sobre seus dados pessoais, sabendo como são coletados, usados, compartilhados, armazenados e eliminados.

Esse conceito é muito importante porque a LGPD não trata apenas de sigilo. Ela trata também de transparência, controle, finalidade e responsabilidade.

## 7.4 Capítulo I — Disposições preliminares

O Capítulo I apresenta:

- objeto da lei;
- fundamentos;
- âmbito de aplicação;
- hipóteses de não aplicação;
- definições;
- princípios.

## 7.5 Fundamentos da LGPD

A LGPD tem fundamentos como:

- respeito à privacidade;
- autodeterminação informativa;
- liberdade de expressão, informação, comunicação e opinião;
- inviolabilidade da intimidade, honra e imagem;
- desenvolvimento econômico e tecnológico;
- inovação;
- livre iniciativa;
- livre concorrência;
- defesa do consumidor;
- direitos humanos;
- livre desenvolvimento da personalidade;
- dignidade;
- exercício da cidadania.

## 7.6 Aplicação territorial

A LGPD se aplica a operações de tratamento realizadas no Brasil ou relacionadas a indivíduos localizados no Brasil, conforme hipóteses legais.

Ponto de atenção:

> A lei pode alcançar agentes estrangeiros se o tratamento estiver relacionado à oferta de bens ou serviços a pessoas localizadas no Brasil ou ao tratamento de dados de indivíduos localizados no Brasil.

## 7.7 Hipóteses de não aplicação

A LGPD não se aplica, por exemplo, ao tratamento de dados pessoais realizado por pessoa natural para fins exclusivamente particulares e não econômicos.

Também há hipóteses relacionadas a fins jornalísticos, artísticos, acadêmicos, segurança pública, defesa nacional, segurança do Estado e investigação/repressão de infrações penais, observadas regras próprias.

Atenção:

> Não confunda “não aplicação da LGPD” em certas hipóteses com ausência total de proteção jurídica. Outros regimes podem incidir.

## 7.8 Conceitos essenciais da LGPD

## Dado pessoal

Informação relacionada a pessoa natural identificada ou identificável.

Exemplos:

- nome;
- CPF;
- e-mail;
- telefone;
- endereço;
- dados de localização;
- identificador online;
- matrícula funcional.

## Dado pessoal sensível

Dado pessoal sobre:

- origem racial ou étnica;
- convicção religiosa;
- opinião política;
- filiação a sindicato;
- organização religiosa, filosófica ou política;
- saúde;
- vida sexual;
- dado genético;
- dado biométrico, quando vinculado a pessoa natural.

## Dado anonimizado

Dado relativo a titular que não possa ser identificado, considerando meios técnicos razoáveis e disponíveis no momento do tratamento.

Atenção:

> Dado anonimizado, em regra, não é dado pessoal. Mas se puder ser revertido ou usado para reidentificação, pode voltar a ser tratado como dado pessoal.

## Banco de dados

Conjunto estruturado de dados pessoais, em meio eletrônico ou físico.

## Titular

Pessoa natural a quem se referem os dados pessoais.

## Controlador

Pessoa natural ou jurídica, pública ou privada, a quem competem as decisões referentes ao tratamento de dados pessoais.

## Operador

Pessoa natural ou jurídica, pública ou privada, que realiza o tratamento de dados pessoais em nome do controlador.

## Encarregado

Pessoa indicada pelo controlador e operador para atuar como canal de comunicação entre controlador, titulares e ANPD.

## Tratamento

Toda operação realizada com dados pessoais.

Exemplos:

- coleta;
- produção;
- recepção;
- classificação;
- utilização;
- acesso;
- reprodução;
- transmissão;
- distribuição;
- processamento;
- arquivamento;
- armazenamento;
- eliminação;
- avaliação;
- modificação;
- comunicação;
- transferência;
- difusão;
- extração.

## 7.9 Princípios da LGPD

Os princípios estão entre os pontos mais cobrados.

## Finalidade

Tratamento deve ocorrer para propósitos legítimos, específicos, explícitos e informados ao titular.

Exemplo:

> Coletar CPF para identificação em serviço público pode ser legítimo. Usar o mesmo CPF para finalidade não informada pode violar o princípio.

## Adequação

O tratamento deve ser compatível com as finalidades informadas.

## Necessidade

Limitação do tratamento ao mínimo necessário.

Exemplo:

> Se o sistema precisa apenas confirmar idade, não deve coletar dados excessivos sem justificativa.

## Livre acesso

Titulares devem poder consultar forma e duração do tratamento e integralidade de seus dados.

## Qualidade dos dados

Dados devem ser exatos, claros, relevantes e atualizados.

## Transparência

Informações claras, precisas e facilmente acessíveis sobre tratamento e agentes.

## Segurança

Uso de medidas técnicas e administrativas para proteger dados.

## Prevenção

Adoção de medidas para prevenir danos.

## Não discriminação

Proibição de tratamento para fins discriminatórios ilícitos ou abusivos.

## Responsabilização e prestação de contas

Demonstração de medidas eficazes para cumprir a LGPD.

---

# 8. LGPD — Capítulo II: Tratamento de dados pessoais

## 8.1 Conceito geral

O Capítulo II trata das hipóteses em que o tratamento de dados pessoais é permitido.

Um erro comum é pensar que dados pessoais só podem ser tratados com consentimento. Isso é falso.

A LGPD prevê várias bases legais.

## 8.2 Bases legais para dados pessoais

As principais bases legais incluem:

- consentimento;
- cumprimento de obrigação legal ou regulatória;
- execução de políticas públicas;
- realização de estudos por órgão de pesquisa;
- execução de contrato;
- exercício regular de direitos;
- proteção da vida;
- tutela da saúde;
- legítimo interesse;
- proteção do crédito.

## 8.3 Consentimento

Consentimento é manifestação livre, informada e inequívoca pela qual o titular concorda com o tratamento de seus dados para finalidade determinada.

Características:

- deve ser livre;
- deve ser informado;
- deve ser inequívoco;
- deve estar vinculado a finalidade determinada;
- pode ser revogado.

Atenção:

> Consentimento genérico tende a ser inválido.

## 8.4 Obrigação legal ou regulatória

O tratamento pode ocorrer para cumprir obrigação prevista em lei ou regulamento.

Exemplo:

> Órgão público trata dados para cumprir dever legal de concessão, revisão ou manutenção de benefício.

## 8.5 Execução de políticas públicas

A administração pública pode tratar dados necessários à execução de políticas públicas previstas em leis, regulamentos, contratos, convênios ou instrumentos congêneres.

Essa base é muito relevante para órgãos públicos.

## 8.6 Legítimo interesse

O legítimo interesse pode justificar tratamento em determinadas situações, desde que respeitados direitos e liberdades fundamentais do titular.

Não é uma autorização genérica para tratar qualquer dado.

Deve haver:

- finalidade legítima;
- necessidade;
- balanceamento de interesses;
- transparência;
- proteção de direitos do titular.

## 8.7 Tratamento de dados pessoais sensíveis

Dados sensíveis recebem proteção reforçada.

Bases legais incluem, entre outras:

- consentimento específico e destacado;
- cumprimento de obrigação legal ou regulatória;
- execução de políticas públicas;
- estudos por órgão de pesquisa;
- exercício regular de direitos;
- proteção da vida;
- tutela da saúde;
- prevenção à fraude e segurança do titular em processos de identificação e autenticação.

## 8.8 Término do tratamento

O tratamento deve terminar em hipóteses como:

- alcance da finalidade;
- fim do período de tratamento;
- comunicação do titular, inclusive revogação de consentimento, quando aplicável;
- determinação da ANPD.

## 8.9 Conservação dos dados

Mesmo após o término do tratamento, os dados podem ser conservados em hipóteses legais, como:

- cumprimento de obrigação legal ou regulatória;
- estudo por órgão de pesquisa, garantida anonimização sempre que possível;
- transferência a terceiro conforme requisitos;
- uso exclusivo do controlador, vedado acesso por terceiro e desde que anonimizados.

---

# 9. LGPD — Capítulo III: Direitos do titular

## 9.1 Conceito geral

O titular dos dados é a pessoa natural a quem os dados se referem. A LGPD garante a ele um conjunto de direitos para assegurar controle, transparência e proteção.

## 9.2 Direitos do titular

O titular pode solicitar, entre outros:

- confirmação da existência de tratamento;
- acesso aos dados;
- correção de dados incompletos, inexatos ou desatualizados;
- anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;
- portabilidade dos dados, observada regulamentação;
- eliminação de dados tratados com consentimento, salvo hipóteses legais de conservação;
- informação sobre compartilhamento;
- informação sobre possibilidade de não fornecer consentimento e consequências;
- revogação do consentimento.

## 9.3 Confirmação e acesso

O titular pode perguntar se seus dados são tratados e solicitar acesso a eles.

Exemplo:

> Um cidadão quer saber se determinado órgão possui seus dados cadastrais e quais dados são tratados.

## 9.4 Correção

Dados incorretos podem causar prejuízos graves, especialmente em sistemas públicos.

Exemplo:

> Endereço errado pode impedir recebimento de comunicação oficial.

## 9.5 Eliminação

A eliminação de dados pode ser solicitada em determinadas hipóteses, mas não é absoluta.

Se houver obrigação legal de conservação, o dado pode permanecer armazenado pelo período necessário.

## 9.6 Revisão de decisão automatizada

O titular tem direito de solicitar revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses, observados os termos da lei.

Exemplos:

- decisões de perfilamento;
- concessão de crédito;
- avaliação de elegibilidade;
- classificação de risco.

## 9.7 Direitos não são absolutos

Os direitos do titular devem ser interpretados junto às bases legais, obrigações do controlador e demais normas aplicáveis.

Exemplo:

> Um cidadão pode solicitar eliminação de dado, mas o órgão pode ter obrigação legal de conservar determinada informação.

---

# 10. LGPD — Capítulo IV: Tratamento de dados pessoais pelo poder público

## 10.1 Conceito geral

O Capítulo IV é especialmente relevante para DATAPREV, pois trata do uso de dados pessoais por órgãos e entidades públicas.

O poder público pode tratar dados pessoais para atendimento de sua finalidade pública, na persecução do interesse público, com objetivo de executar competências legais ou cumprir atribuições legais do serviço público.

## 10.2 Finalidade pública

O tratamento pelo poder público deve estar ligado a:

- competência legal;
- atribuição institucional;
- política pública;
- prestação de serviço público;
- interesse público;
- obrigação legal.

Não é permitido tratar dados de forma arbitrária ou sem finalidade legítima.

## 10.3 Transparência no poder público

Órgãos públicos devem informar hipóteses em que tratam dados pessoais, fornecendo informações claras sobre:

- previsão legal;
- finalidade;
- procedimentos;
- práticas utilizadas.

## 10.4 Compartilhamento de dados pelo poder público

O compartilhamento de dados entre órgãos pode ocorrer para execução de políticas públicas e cumprimento de competências legais, mas deve respeitar:

- finalidade;
- necessidade;
- transparência;
- segurança;
- proteção de direitos;
- registros adequados;
- compatibilidade com a LGPD.

## 10.5 Uso compartilhado de dados

Uso compartilhado pode ser necessário para eficiência do Estado.

Exemplo:

> Integração entre bases públicas para verificar elegibilidade de benefício social.

Risco:

> Compartilhamento excessivo ou sem finalidade pode violar a LGPD.

## 10.6 Empresas públicas e sociedades de economia mista

A LGPD diferencia situações em que empresas públicas e sociedades de economia mista atuam em regime de concorrência e situações em que operacionalizam políticas públicas.

Para prova, o mais importante é entender que o regime jurídico pode variar conforme a atividade exercida.

## 10.7 Responsabilidade no setor público

O fato de o tratamento ocorrer pelo poder público não elimina deveres de segurança, transparência, finalidade, necessidade e responsabilização.

---

# 11. LGPD — Capítulo VII: Segurança e boas práticas

## 11.1 Conceito geral

O Capítulo VII trata da segurança e das boas práticas no tratamento de dados pessoais.

A LGPD exige que agentes de tratamento adotem medidas técnicas e administrativas aptas a proteger dados pessoais.

## 11.2 Medidas técnicas e administrativas

Exemplos de medidas técnicas:

- criptografia;
- controle de acesso;
- autenticação multifator;
- logs;
- backup;
- segregação de ambientes;
- mascaramento de dados;
- anonimização;
- pseudonimização;
- testes de segurança.

Exemplos de medidas administrativas:

- políticas internas;
- treinamento;
- gestão de riscos;
- contratos com operadores;
- plano de resposta a incidentes;
- governança de dados;
- definição de responsabilidades;
- auditorias.

## 11.3 Segurança desde a concepção

Embora a expressão “privacy by design” não seja o foco literal da lei, a lógica da LGPD exige que proteção de dados seja considerada desde o projeto do sistema.

Para Desenvolvimento de Software:

- colete apenas dados necessários;
- defina finalidade;
- implemente controle de acesso;
- evite exposição em logs;
- proteja APIs;
- registre consentimento quando aplicável;
- documente bases legais;
- permita atendimento aos direitos do titular;
- defina retenção e descarte.

## 11.4 Incidente de segurança

Incidente de segurança é evento que pode comprometer confidencialidade, integridade ou disponibilidade de dados pessoais.

Exemplos:

- vazamento de base;
- acesso indevido;
- sequestro de dados;
- perda de mídia;
- exposição de API;
- envio de dados ao destinatário errado;
- credenciais comprometidas.

## 11.5 Comunicação de incidente

A LGPD prevê comunicação à ANPD e ao titular em casos de incidente que possa acarretar risco ou dano relevante aos titulares.

A comunicação deve trazer informações como:

- natureza dos dados afetados;
- titulares envolvidos;
- medidas técnicas e de segurança utilizadas;
- riscos relacionados;
- motivos de eventual demora;
- medidas adotadas para reverter ou mitigar prejuízos.

## 11.6 Boas práticas e governança

Agentes de tratamento podem formular regras de boas práticas e governança, contemplando:

- organização;
- funcionamento;
- procedimentos;
- normas de segurança;
- padrões técnicos;
- obrigações;
- ações educativas;
- mecanismos de supervisão;
- mitigação de riscos.

---

# 12. LGPD — Capítulo VIII: Fiscalização e sanções administrativas

## 12.1 Conceito geral

O Capítulo VIII trata das sanções administrativas aplicáveis pela Autoridade Nacional de Proteção de Dados.

A LGPD não é apenas uma norma de orientação. Ela prevê consequências para infrações.

## 12.2 Sanções administrativas

As sanções podem incluir, entre outras:

- advertência;
- multa simples;
- multa diária;
- publicização da infração;
- bloqueio dos dados pessoais;
- eliminação dos dados pessoais;
- suspensão parcial do funcionamento do banco de dados;
- suspensão do exercício da atividade de tratamento;
- proibição parcial ou total do exercício de atividades relacionadas a tratamento de dados.

## 12.3 Critérios para aplicação de sanções

A aplicação de sanções considera fatores como:

- gravidade e natureza das infrações;
- boa-fé do infrator;
- vantagem obtida;
- condição econômica;
- reincidência;
- grau do dano;
- cooperação;
- adoção de mecanismos de governança;
- pronta adoção de medidas corretivas;
- proporcionalidade.

## 12.4 Multa

A LGPD prevê multa de até 2% do faturamento da pessoa jurídica de direito privado, grupo ou conglomerado no Brasil, limitada a R$ 50 milhões por infração.

Atenção:

> Esse teto é ponto frequente em provas, mas o edital pode cobrar também outras sanções além da multa.

## 12.5 Setor público e sanções

Órgãos e entidades públicas também devem cumprir a LGPD, embora algumas sanções, especialmente de natureza pecuniária, tenham tratamento específico. O importante é não concluir que o poder público está fora da fiscalização.

---

# 13. LGPD — Capítulo IX: ANPD e Conselho Nacional

## 13.1 Conceito geral

O Capítulo IX trata da Autoridade Nacional de Proteção de Dados (ANPD) e do Conselho Nacional de Proteção de Dados Pessoais e da Privacidade.

## 13.2 ANPD

A ANPD é o órgão responsável por zelar, implementar e fiscalizar o cumprimento da LGPD.

Competências gerais incluem:

- fiscalizar;
- orientar;
- editar regulamentos;
- aplicar sanções;
- promover conhecimento sobre proteção de dados;
- apreciar petições de titulares;
- estimular boas práticas;
- deliberar sobre interpretação da LGPD;
- articular-se com autoridades reguladoras.

## 13.3 Papel orientativo e fiscalizatório

A ANPD possui tanto função orientativa quanto sancionadora.

Isso significa que a autoridade pode:

- publicar guias;
- orientar agentes de tratamento;
- regulamentar pontos da lei;
- fiscalizar condutas;
- aplicar sanções administrativas.

## 13.4 Conselho Nacional de Proteção de Dados Pessoais e da Privacidade

O Conselho Nacional possui papel consultivo e de participação social.

Atua em temas como:

- proposição de diretrizes;
- estudos;
- debates;
- disseminação de conhecimento;
- subsídios à política nacional de proteção de dados.

## 13.5 Encarregado e ANPD

O encarregado atua como canal de comunicação entre controlador, titulares e ANPD.

Em sistemas públicos e privados, o encarregado é peça importante para governança de dados.

---

# 14. Comparativo: LAI x LGPD

## 14.1 Conceito geral

LAI e LGPD são frequentemente vistas como opostas, mas isso é um erro. Elas possuem finalidades diferentes e complementares.

## 14.2 Quadro comparativo

| Aspecto | LAI | LGPD |
|---|---|---|
| Finalidade principal | Garantir acesso à informação pública | Proteger dados pessoais |
| Regra geral | Publicidade | Tratamento responsável |
| Foco | Informação pública e transparência | Pessoa natural titular dos dados |
| Exceções | Sigilo legal, informação classificada, informação pessoal | Bases legais, direitos do titular, segurança |
| Direito central | Acesso à informação | Proteção e controle sobre dados pessoais |
| Risco principal | Sigilo indevido | Tratamento indevido de dados |
| Aplicação no setor público | Transparência e controle social | Tratamento de dados para finalidade pública |

## 14.3 Como compatibilizar

Exemplo:

Um cidadão pede acesso a contrato administrativo.

- Pela LAI, contratos públicos devem ser transparentes.
- Pela LGPD, dados pessoais excessivos podem ser protegidos.
- Solução adequada: divulgar o contrato, ocultando dados pessoais que não sejam necessários para o controle social.

## 14.4 Pegadinha comum

Errado:

> A LGPD revogou a LAI.

Correto:

> A LGPD não revogou a LAI. As normas devem ser harmonizadas.

---

# 15. Comparativo: informação classificada x informação pessoal x dado pessoal

## 15.1 Informação classificada

- Protegida por risco à segurança da sociedade ou do Estado.
- Possui graus de sigilo.
- Tem prazo de restrição.
- Depende de ato formal de classificação.

## 15.2 Informação pessoal na LAI

- Relacionada à intimidade, vida privada, honra e imagem.
- Possui proteção própria.
- Pode ter restrição de acesso por até 100 anos.
- Não depende de classificação como reservada, secreta ou ultrassecreta.

## 15.3 Dado pessoal na LGPD

- Informação relacionada a pessoa natural identificada ou identificável.
- Pode ser comum ou sensível.
- Seu tratamento depende de base legal e respeito a princípios.

## 15.4 Exemplo prático

Um processo administrativo pode conter:

- informação pública: objeto do contrato;
- informação pessoal: CPF de pessoa física;
- informação classificada: dado cuja divulgação comprometa segurança do Estado;
- dado pessoal sensível: informação de saúde.

Cada uma dessas categorias exige tratamento diferente.

---

# 16. Segurança da informação como eixo integrador

## 16.1 Conceito geral

Segurança da informação envolve a proteção de informações contra acessos não autorizados, alterações indevidas, destruição, perda, vazamento ou indisponibilidade.

A tríade clássica é:

```text
Confidencialidade + Integridade + Disponibilidade
```

## 16.2 Confidencialidade

Garante que a informação seja acessada apenas por pessoas autorizadas.

Exemplo:

> Dados pessoais de cidadãos não devem ser acessados por servidores sem necessidade funcional.

## 16.3 Integridade

Garante que a informação não seja alterada indevidamente.

Exemplo:

> Um cadastro público não pode ser modificado sem autorização e rastreabilidade.

## 16.4 Disponibilidade

Garante que a informação esteja acessível quando necessária.

Exemplo:

> Sistema público essencial deve permanecer disponível para atendimento ao cidadão.

## 16.5 Relação com as normas do edital

- LAI: disponibilidade e transparência da informação pública.
- Decreto 7.845: confidencialidade de informação classificada.
- Lei de Delitos Informáticos: proteção contra invasões.
- Marco Civil: privacidade, registros e comunicações.
- LGPD: proteção de dados pessoais e segurança no tratamento.

---

# 17. Pontos de atenção para Desenvolvimento de Software

## 17.1 Coleta de dados

Perguntas que o desenvolvedor deve fazer:

- Qual dado será coletado?
- Para qual finalidade?
- Existe base legal?
- O dado é necessário?
- O titular foi informado?
- O dado é sensível?
- Por quanto tempo será armazenado?

## 17.2 Logs

Logs são importantes para auditoria e segurança, mas podem conter dados pessoais.

Boas práticas:

- evitar registrar dados sensíveis desnecessários;
- proteger logs contra acesso indevido;
- definir prazo de retenção;
- controlar acesso;
- monitorar uso;
- mascarar dados quando possível.

## 17.3 APIs

APIs devem respeitar segurança e proteção de dados.

Cuidados:

- autenticação;
- autorização;
- rate limiting;
- validação de entrada;
- criptografia em trânsito;
- registro de acesso;
- escopos de permissão;
- documentação clara;
- não exposição excessiva de dados.

## 17.4 Banco de dados

Cuidados:

- criptografia quando aplicável;
- controle de acesso por perfil;
- segregação de ambientes;
- backup seguro;
- mascaramento em ambiente de teste;
- trilha de auditoria;
- minimização de dados;
- descarte seguro.

## 17.5 Interface do usuário

A interface deve apoiar transparência e direitos do titular.

Exemplos:

- informar finalidade da coleta;
- permitir atualização de dados;
- apresentar política de privacidade;
- evitar campos desnecessários;
- solicitar consentimento quando aplicável;
- permitir atendimento a solicitações.

## 17.6 Testes e homologação

Ambientes de teste não devem usar dados pessoais reais sem necessidade e sem proteção adequada.

Boa prática:

- anonimizar ou mascarar dados em ambientes não produtivos.

---

# 18. Pegadinhas frequentes da FGV

## 18.1 LAI

- Publicidade é regra; sigilo é exceção.
- Pedido de acesso não exige justificativa.
- Informação pessoal não é informação classificada.
- Informação classificada tem prazo.
- Sigilo não pode ocultar irregularidade.
- Transparência ativa independe de pedido.

## 18.2 Decreto 7.724

- Regula a LAI no Executivo Federal.
- Detalha SIC, pedidos, recursos e transparência.
- Não substitui a LAI; regulamenta sua execução.

## 18.3 Decreto 7.845

- Trata de credenciamento de segurança e informação classificada.
- Acesso depende de necessidade de conhecer e autorização.
- Classificação não é permanente por conveniência.

## 18.4 Delitos informáticos

- Art. 2º da Lei 12.737 inseriu crime de invasão de dispositivo informático.
- Dispositivo pode estar conectado ou não à rede.
- Finalidade ilícita é elemento importante.
- Verificar redação vigente do Código Penal.

## 18.5 Marco Civil

- Garante direitos dos usuários.
- Protege privacidade e comunicações.
- Neutralidade de rede não impede gerenciamento técnico justificado.
- Registros não são o mesmo que conteúdo das comunicações.

## 18.6 LGPD

- Consentimento não é a única base legal.
- LGPD também se aplica ao poder público.
- Dado anonimizado não é automaticamente dado pessoal, salvo possibilidade de reversão.
- Dados sensíveis têm proteção reforçada.
- Direitos do titular não são absolutos.
- Controlador decide; operador trata em nome do controlador.
- ANPD orienta, regulamenta, fiscaliza e sanciona.

---

# 19. Roteiro de estudo da disciplina

## Semana 1 — LAI e decretos

Estude:

- finalidade da LAI;
- transparência ativa e passiva;
- procedimento de acesso;
- prazos;
- restrições;
- informação classificada;
- informação pessoal;
- responsabilidades;
- Decreto 7.724;
- Decreto 7.845.

Prática:

- montar quadro com prazos e graus de sigilo;
- resolver questões de transparência e restrição.

## Semana 2 — Marco Civil e Delitos Informáticos

Estude:

- direitos dos usuários;
- privacidade;
- neutralidade de rede;
- registros;
- comunicações privadas;
- invasão de dispositivo informático.

Prática:

- diferenciar registro de conexão, registro de acesso e conteúdo;
- revisar condutas relacionadas à invasão.

## Semana 3 — LGPD Parte Geral

Estude:

- fundamentos;
- conceitos;
- princípios;
- bases legais;
- dados sensíveis;
- direitos do titular.

Prática:

- criar exemplos para cada princípio;
- comparar bases legais.

## Semana 4 — LGPD Poder Público, Segurança e ANPD

Estude:

- tratamento pelo poder público;
- compartilhamento de dados;
- segurança e boas práticas;
- incidentes;
- sanções;
- ANPD;
- Conselho Nacional.

Prática:

- resolver casos práticos;
- revisar comparativos LAI x LGPD.

---

# 20. Resumo de revisão rápida

## LAI

- Publicidade é regra; sigilo é exceção.
- Pedido não exige motivação.
- Prazo: 20 dias + 10 dias mediante justificativa.
- Transparência ativa: divulgação espontânea.
- Transparência passiva: resposta a pedido.
- Informação classificada: ultrassecreta, secreta, reservada.
- Informação pessoal tem proteção própria.
- Agente pode ser responsabilizado por negar, retardar ou fornecer informação incorreta de má-fé.

## Decreto 7.724/2012

- Regulamenta a LAI no Executivo Federal.
- Detalha SIC, pedidos, recursos, transparência e informação pessoal.

## Decreto 7.845/2012

- Trata de credenciamento de segurança e tratamento de informação classificada.
- Aplica necessidade de conhecer.
- Envolve segurança física e lógica.

## Delitos informáticos

- Art. 2º da Lei 12.737 inseriu crime de invasão de dispositivo informático.
- Protege privacidade, segurança e integridade de dados e dispositivos.

## Marco Civil

- Direitos dos usuários.
- Privacidade e liberdade de expressão.
- Neutralidade de rede.
- Proteção de registros, dados pessoais e comunicações.
- Registros não são conteúdo da comunicação.

## LGPD

- Protege dados pessoais.
- Dado pessoal: pessoa identificada ou identificável.
- Dado sensível: origem racial, saúde, biometria etc.
- Controlador decide; operador executa.
- Consentimento não é única base legal.
- Princípios: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização.
- Titular possui direitos.
- Poder público trata dados para finalidade pública.
- ANPD fiscaliza, orienta, regulamenta e sanciona.

---

# 21. Exercícios comentados

## Questão 1

A Lei de Acesso à Informação adota como diretriz geral:

A) sigilo como regra e publicidade como exceção.  
B) publicidade como regra e sigilo como exceção.  
C) publicidade apenas mediante justificativa do cidadão.  
D) sigilo permanente para todos os documentos públicos.  
E) acesso restrito apenas a servidores públicos.

**Gabarito: B.**

Comentário: a LAI estabelece a publicidade como regra e o sigilo como exceção.

---

## Questão 2

Em pedido de acesso à informação, o órgão público:

A) pode exigir que o cidadão informe o motivo do pedido.  
B) deve negar pedidos sem justificativa.  
C) não pode exigir justificativa quanto ao motivo da solicitação.  
D) só responde se houver interesse jurídico comprovado.  
E) só fornece informação a advogados.

**Gabarito: C.**

Comentário: o pedido deve identificar o requerente e especificar a informação, mas não exige justificativa do motivo.

---

## Questão 3

Quando a informação solicitada não estiver imediatamente disponível, a LAI prevê prazo de resposta de:

A) 5 dias, sem prorrogação.  
B) 10 dias, prorrogáveis por 5.  
C) 15 dias, prorrogáveis por 15.  
D) 20 dias, prorrogáveis por mais 10 mediante justificativa.  
E) 30 dias, sem necessidade de justificativa.

**Gabarito: D.**

Comentário: o prazo é de 20 dias, com possibilidade de prorrogação por mais 10 dias, desde que justificada.

---

## Questão 4

A transparência ativa ocorre quando:

A) o cidadão apresenta pedido formal de acesso.  
B) o órgão divulga informações de interesse público independentemente de solicitação.  
C) a informação é classificada como ultrassecreta.  
D) o órgão nega acesso a informação pessoal.  
E) o cidadão recorre contra negativa.

**Gabarito: B.**

Comentário: transparência ativa é divulgação espontânea.

---

## Questão 5

A informação classificada como reservada possui prazo máximo de restrição de:

A) 1 ano.  
B) 5 anos.  
C) 10 anos.  
D) 15 anos.  
E) 25 anos.

**Gabarito: B.**

Comentário: reservada = 5 anos; secreta = 15 anos; ultrassecreta = 25 anos.

---

## Questão 6

Informações pessoais na LAI:

A) são sempre públicas.  
B) são idênticas a informações ultrassecretas.  
C) recebem proteção própria relacionada à intimidade, vida privada, honra e imagem.  
D) só existem em processos judiciais.  
E) podem ser divulgadas livremente sem análise.

**Gabarito: C.**

Comentário: informação pessoal possui regime de proteção próprio.

---

## Questão 7

O Decreto nº 7.724/2012:

A) revoga a LAI.  
B) regulamenta a LAI no âmbito do Poder Executivo Federal.  
C) cria o crime de invasão de dispositivo informático.  
D) institui a LGPD.  
E) regula neutralidade de rede.

**Gabarito: B.**

Comentário: o decreto detalha procedimentos da LAI no Executivo Federal.

---

## Questão 8

O Decreto nº 7.845/2012 está relacionado principalmente a:

A) tratamento de informação classificada e credenciamento de segurança.  
B) direitos trabalhistas.  
C) criação da ANPD.  
D) neutralidade de rede.  
E) consentimento de cookies.

**Gabarito: A.**

Comentário: o decreto trata de informação classificada e credenciamento de segurança.

---

## Questão 9

A expressão “necessidade de conhecer”, no contexto de informação classificada, significa que:

A) todo servidor pode acessar qualquer informação sigilosa.  
B) o acesso deve estar vinculado à necessidade funcional e autorização adequada.  
C) o acesso é livre se a informação estiver em sistema eletrônico.  
D) o cidadão deve justificar qualquer pedido de informação pública.  
E) a classificação torna a informação pública automaticamente.

**Gabarito: B.**

Comentário: acesso a informação classificada depende de necessidade funcional e autorização.

---

## Questão 10

O art. 2º da Lei nº 12.737/2012 está associado à inserção, no Código Penal, do crime de:

A) furto simples.  
B) invasão de dispositivo informático.  
C) improbidade administrativa.  
D) violação de direito autoral.  
E) lavagem de dinheiro.

**Gabarito: B.**

Comentário: o art. 2º inseriu o crime de invasão de dispositivo informático.

---

## Questão 11

O Marco Civil da Internet tem como um de seus temas centrais:

A) neutralidade de rede.  
B) imposto de renda.  
C) licitação pública.  
D) previdência social.  
E) direito urbanístico.

**Gabarito: A.**

Comentário: neutralidade de rede é um dos pilares do Marco Civil.

---

## Questão 12

Neutralidade de rede significa, em linhas gerais:

A) tratamento isonômico dos pacotes de dados, sem discriminação arbitrária.  
B) bloqueio obrigatório de todos os serviços pagos.  
C) impossibilidade absoluta de gerenciamento técnico.  
D) liberdade para provedores favorecerem qualquer aplicação sem transparência.  
E) extinção da privacidade online.

**Gabarito: A.**

Comentário: neutralidade exige tratamento isonômico, admitindo exceções legais.

---

## Questão 13

Registro de conexão é:

A) o conteúdo das mensagens privadas.  
B) a gravação integral de conversas do usuário.  
C) informação sobre data, hora, duração e IP de conexão à internet.  
D) a senha do usuário.  
E) o histórico completo de arquivos pessoais.

**Gabarito: C.**

Comentário: registro de conexão não é o conteúdo da comunicação.

---

## Questão 14

A LGPD tem como objetivo principal:

A) impedir qualquer tratamento de dados.  
B) proteger dados pessoais e direitos fundamentais de liberdade, privacidade e desenvolvimento da personalidade.  
C) extinguir a LAI.  
D) autorizar venda irrestrita de dados pessoais.  
E) regular apenas empresas estrangeiras.

**Gabarito: B.**

Comentário: a LGPD disciplina o tratamento de dados pessoais para proteger direitos fundamentais.

---

## Questão 15

Dado pessoal é:

A) qualquer informação relacionada a pessoa jurídica.  
B) informação relacionada a pessoa natural identificada ou identificável.  
C) apenas senha bancária.  
D) apenas dado de saúde.  
E) somente informação classificada como ultrassecreta.

**Gabarito: B.**

Comentário: dado pessoal se refere a pessoa natural identificada ou identificável.

---

## Questão 16

É exemplo de dado pessoal sensível:

A) cor favorita.  
B) número de protocolo de atendimento sem vínculo com pessoa.  
C) dado biométrico vinculado a pessoa natural.  
D) modelo de computador.  
E) nome de órgão público.

**Gabarito: C.**

Comentário: dado biométrico, quando vinculado a pessoa natural, é dado sensível.

---

## Questão 17

Na LGPD, controlador é:

A) quem toma decisões referentes ao tratamento de dados pessoais.  
B) quem apenas recebe ordem para tratar dados em nome de outro.  
C) sempre o titular dos dados.  
D) exclusivamente a ANPD.  
E) apenas pessoa física.

**Gabarito: A.**

Comentário: controlador decide sobre o tratamento; operador trata dados em nome do controlador.

---

## Questão 18

O princípio da necessidade determina que:

A) todos os dados disponíveis devem ser coletados.  
B) o tratamento deve se limitar ao mínimo necessário para a finalidade.  
C) dados pessoais não podem ser tratados em hipótese alguma.  
D) apenas dados sensíveis podem ser coletados.  
E) dados devem ser mantidos para sempre.

**Gabarito: B.**

Comentário: necessidade é minimização de dados.

---

## Questão 19

Consentimento, na LGPD, deve ser:

A) genérico e presumido.  
B) livre, informado e inequívoco, para finalidade determinada.  
C) dispensado em todos os casos.  
D) obrigatório como única base legal.  
E) sempre verbal e informal.

**Gabarito: B.**

Comentário: consentimento deve ser livre, informado, inequívoco e vinculado a finalidade.

---

## Questão 20

Assinale a alternativa correta:

A) Consentimento é a única base legal para tratamento de dados pessoais.  
B) A LGPD não se aplica ao poder público.  
C) O poder público pode tratar dados pessoais para finalidade pública e execução de competências legais, observados os princípios da LGPD.  
D) Dados sensíveis podem ser tratados livremente.  
E) A ANPD não possui função fiscalizatória.

**Gabarito: C.**

Comentário: o poder público trata dados para finalidade pública, mas deve observar a LGPD.

---

## Questão 21

O titular dos dados pessoais tem direito a:

A) confirmação da existência de tratamento e acesso aos dados.  
B) alterar qualquer lei por solicitação administrativa.  
C) impedir toda política pública.  
D) acessar dados pessoais de terceiros sem restrição.  
E) exigir divulgação irrestrita de informações sigilosas.

**Gabarito: A.**

Comentário: confirmação e acesso são direitos expressos do titular.

---

## Questão 22

A comunicação de incidente de segurança à ANPD e ao titular é prevista quando o incidente:

A) não envolve dados pessoais.  
B) puder acarretar risco ou dano relevante aos titulares.  
C) for irrelevante e sem impacto.  
D) ocorrer em papel, apenas.  
E) envolver somente dados anonimizados irreversíveis.

**Gabarito: B.**

Comentário: a LGPD prevê comunicação em caso de incidente que possa gerar risco ou dano relevante.

---

## Questão 23

Entre as sanções administrativas da LGPD, encontra-se:

A) advertência.  
B) prisão perpétua.  
C) cassação automática de mandato eletivo.  
D) pena de morte.  
E) suspensão de direitos políticos.

**Gabarito: A.**

Comentário: advertência é uma das sanções administrativas previstas.

---

## Questão 24

A ANPD é responsável por:

A) zelar, implementar e fiscalizar o cumprimento da LGPD.  
B) julgar crimes militares.  
C) substituir todos os controladores.  
D) administrar provedores de internet privados.  
E) revogar a Constituição.

**Gabarito: A.**

Comentário: a ANPD exerce funções orientativas, regulatórias, fiscalizatórias e sancionatórias.

---

## Questão 25

A relação correta entre LAI e LGPD é:

A) a LGPD revogou a LAI.  
B) a LAI impede qualquer proteção de dados pessoais.  
C) as normas devem ser harmonizadas, conciliando transparência pública e proteção de dados pessoais.  
D) a LAI só se aplica a empresas privadas.  
E) a LGPD só se aplica a informações classificadas.

**Gabarito: C.**

Comentário: LAI e LGPD são complementares e devem ser interpretadas de forma harmônica.

---

# 22. Lista de pontos que merecem revisão constante

1. Publicidade como regra na LAI.
2. Transparência ativa e passiva.
3. Prazo de resposta da LAI: 20 + 10 dias.
4. Graus de sigilo: reservada, secreta e ultrassecreta.
5. Informação pessoal x informação classificada.
6. Decreto 7.724 como regulamentação da LAI no Executivo Federal.
7. Decreto 7.845 e credenciamento de segurança.
8. Art. 2º da Lei 12.737 e invasão de dispositivo informático.
9. Direitos dos usuários no Marco Civil.
10. Neutralidade de rede.
11. Registro de conexão x registro de acesso x conteúdo de comunicação.
12. Dado pessoal x dado sensível x dado anonimizado.
13. Controlador x operador x encarregado.
14. Bases legais da LGPD.
15. Princípios da LGPD.
16. Direitos do titular.
17. Tratamento pelo poder público.
18. Incidente de segurança.
19. Sanções administrativas.
20. ANPD e Conselho Nacional.

---

# 23. Método de revisão ativa

Para cada tema, use fichas curtas.

## Modelo 1 — LAI

**Tema:** Transparência passiva  
**Conceito:** resposta a pedido de informação feito pelo cidadão  
**Prazo:** 20 dias + 10 com justificativa  
**Pegadinha:** exigir motivação do pedido  
**Exemplo:** cidadão solicita contrato administrativo

## Modelo 2 — LGPD

**Tema:** Princípio da necessidade  
**Conceito:** limitar tratamento ao mínimo necessário  
**Pegadinha:** coletar dado por conveniência sem finalidade  
**Exemplo:** sistema que solicita dado de saúde sem necessidade para serviço cadastral

## Modelo 3 — Marco Civil

**Tema:** Neutralidade de rede  
**Conceito:** tratamento isonômico dos pacotes de dados  
**Pegadinha:** afirmar que neutralidade impede qualquer gestão técnica  
**Exemplo:** provedor não pode degradar aplicação específica por interesse comercial

## Modelo 4 — Delitos informáticos

**Tema:** Invasão de dispositivo informático  
**Conceito:** invadir dispositivo alheio com finalidade ilícita  
**Pegadinha:** ignorar finalidade ou autorização  
**Exemplo:** acesso indevido a celular para obter dados

---

# 24. Fontes normativas para consulta

Consultar sempre a redação oficial e atualizada:

- Lei nº 12.527/2011 — Lei de Acesso à Informação: Planalto.
- Decreto nº 7.724/2012 — Regulamenta a LAI no Poder Executivo Federal: Planalto.
- Decreto nº 7.845/2012 — Credenciamento de segurança e tratamento de informação classificada: Planalto.
- Lei nº 12.737/2012 — Delitos Informáticos: Planalto.
- Código Penal — art. 154-A, com alterações posteriores: Planalto.
- Lei nº 12.965/2014 — Marco Civil da Internet: Planalto.
- Lei nº 13.709/2018 — LGPD, texto compilado: Planalto.
- Guias da ANPD sobre tratamento de dados pessoais pelo poder público.
- Guias da CGU sobre Lei de Acesso à Informação.

---

# 25. Conclusão da disciplina

A legislação de segurança da informação e proteção de dados deve ser estudada como um conjunto articulado de normas. A LAI garante transparência e acesso à informação pública. O Decreto nº 7.724/2012 detalha procedimentos de acesso no Executivo Federal. O Decreto nº 7.845/2012 trata da proteção de informações classificadas. A Lei nº 12.737/2012 criminaliza condutas relacionadas à invasão de dispositivos informáticos. O Marco Civil da Internet estabelece direitos e deveres no uso da internet. A LGPD organiza o regime geral de proteção de dados pessoais.

Para a DATAPREV, essa disciplina tem relação direta com sistemas públicos, bases de dados, serviços digitais, segurança, interoperabilidade e privacidade. O candidato deve dominar conceitos, princípios e diferenças entre os regimes normativos.

A estratégia mais eficiente é estudar com quadros comparativos, fichas de revisão e casos práticos. A FGV tende a cobrar detalhes, mas quase sempre esses detalhes fazem sentido quando se compreende a finalidade da norma.

---

## Próxima disciplina sugerida

**Desenvolvimento de Sistemas**, iniciando os conhecimentos específicos do Perfil 3. Essa será uma das disciplinas mais extensas e deve ser dividida internamente em blocos: Java/Jakarta, arquitetura, APIs, DevOps, testes, ágeis, requisitos, frontend, segurança, microsserviços, containers, IA e Big Data.
