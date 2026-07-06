# DATAPREV 2026 — Perfil 3: Desenvolvimento de Software
## Material de Estudo por Disciplina — Raciocínio Lógico
### Versão ampliada com conceituação teórica, exemplos resolvidos e exercícios comentados

**Banca:** FGV  
**Objetivo:** leitura, compreensão conceitual, prática e preparação para prova objetiva de concurso público  
**Disciplina:** Raciocínio Lógico  
**Base:** conteúdo programático informado pelo edital

---

# Apresentação da disciplina

Raciocínio Lógico é uma disciplina que exige método. Diferentemente de matérias puramente teóricas, não basta ler uma explicação uma única vez. É necessário compreender os conceitos, resolver exemplos, identificar padrões e praticar de forma progressiva.

No edital da DATAPREV, a disciplina contempla:

1. Estruturas lógicas.  
2. Lógica de argumentação: analogias, inferências, deduções e conclusões.  
3. Lógica sentencial ou proposicional.  
   - Proposições simples e compostas.  
   - Tabelas-verdade.  
   - Equivalências.  
   - Diagramas lógicos.  
4. Lógica de primeira ordem.  
5. Raciocínio lógico envolvendo problemas aritméticos, geométricos e matriciais.

A FGV costuma cobrar Raciocínio Lógico com enunciados bem construídos, nos quais uma pequena palavra altera a resposta. Por isso, o candidato precisa prestar atenção a expressões como “todo”, “algum”, “nenhum”, “se”, “somente se”, “necessário”, “suficiente”, “ou”, “e”, “não”, “exatamente”, “pelo menos” e “no máximo”.

Para o cargo de Desenvolvimento de Software, essa disciplina tem ainda mais aderência, pois o pensamento lógico é diretamente relacionado à programação, estruturas condicionais, testes, algoritmos, validações e análise de requisitos.

Este material foi organizado para servir como uma apostila de leitura e prática. A proposta é explicar os conceitos de forma gradual, com exemplos comentados e exercícios ao final.

---

# 1. Como estudar Raciocínio Lógico para a FGV

## 1.1 Conceito geral

Raciocínio lógico é a capacidade de analisar informações, identificar relações, reconhecer padrões e chegar a conclusões válidas. Em concursos, essa disciplina avalia se o candidato consegue pensar de forma estruturada, evitando contradições e conclusões precipitadas.

A lógica não depende apenas de “intuição”. Muitas questões são construídas justamente para enganar a intuição inicial. O candidato que responde rápido demais pode cair em pegadinhas. O ideal é transformar o enunciado em uma estrutura mais simples: símbolos, tabelas, diagramas, listas, casos ou equações.

## 1.2 Como a FGV costuma cobrar

A FGV costuma cobrar:

- interpretação cuidadosa de enunciados;
- negação de proposições;
- equivalências lógicas;
- condicionais;
- tabelas-verdade;
- argumentos válidos e inválidos;
- diagramas lógicos com conjuntos;
- problemas com quantificadores;
- sequências numéricas e matriciais;
- relações entre figuras;
- problemas aritméticos com restrições;
- raciocínio dedutivo em situações do cotidiano.

A banca pode apresentar uma questão aparentemente textual, mas que na prática exige lógica proposicional. Também pode apresentar uma questão aparentemente matemática, mas que depende mais de organização do pensamento do que de cálculo complexo.

## 1.3 Estratégia geral de resolução

Ao resolver uma questão, siga uma sequência:

1. **Leia o comando com atenção.**  
   Verifique se ele pede conclusão verdadeira, falsa, negação, equivalência, argumento válido ou próxima figura.

2. **Identifique as informações relevantes.**  
   Separe dados principais de informações acessórias.

3. **Traduza para uma estrutura lógica.**  
   Use letras, tabelas, diagramas ou listas.

4. **Evite confiar apenas na intuição.**  
   Teste possibilidades.

5. **Elimine alternativas absurdas.**  
   Muitas vezes duas ou três alternativas já podem ser descartadas.

6. **Confira se a resposta atende exatamente ao comando.**  
   A FGV gosta de comandos com “não”, “exceto”, “incorreto”, “necessariamente” e “pode-se concluir”.

## 1.4 Relação com programação

Para quem estuda Desenvolvimento de Software, muitos conceitos de lógica aparecem em programação.

Exemplo:

```text
Se o usuário está autenticado e possui permissão, então pode acessar o sistema.
```

Forma lógica:

```text
(Autenticado ∧ Possui permissão) → Pode acessar
```

Em programação, isso poderia virar:

```text
if usuario.autenticado and usuario.possui_permissao:
    permitir_acesso()
```

Por isso, entender lógica proposicional ajuda tanto na prova quanto na prática profissional.

---

# 2. Estruturas lógicas

## 2.1 Conceito geral

Estruturas lógicas são formas organizadas de raciocínio. Elas permitem representar relações entre ideias, condições, consequências, negações, alternativas e conclusões.

Uma estrutura lógica pode aparecer em uma frase simples, em um argumento, em um problema matemático ou em um conjunto de regras.

Exemplo:

> Se o sistema estiver indisponível, o usuário não conseguirá acessar a plataforma.

Essa frase apresenta uma relação condicional:

```text
Se A, então B.
```

Onde:

- A = o sistema está indisponível.
- B = o usuário não conseguirá acessar a plataforma.

## 2.2 Elementos básicos de uma estrutura lógica

Os principais elementos são:

- proposições;
- conectivos;
- condições;
- quantificadores;
- argumentos;
- conclusões;
- relações entre conjuntos;
- padrões.

## 2.3 Proposição

Proposição é uma frase declarativa que pode ser classificada como verdadeira ou falsa.

Exemplos de proposições:

- O sistema está funcionando.
- A senha foi alterada.
- Todo servidor público deve obedecer à lei.
- 2 + 3 = 5.
- Brasília é a capital do Brasil.

Cada uma dessas frases pode ser julgada como verdadeira ou falsa.

## 2.4 O que não é proposição

Não são proposições:

## Perguntas

> O sistema está funcionando?

Não é proposição, pois não é verdadeira nem falsa. É uma pergunta.

## Ordens

> Atualize o sistema agora.

Não é proposição, pois é uma ordem.

## Desejos

> Que eu seja aprovado.

Não é proposição, pois expressa desejo.

## Frases abertas

> x é maior que 10.

Não é proposição enquanto x não tiver valor definido.

Se dissermos:

> x = 15.

Então “x é maior que 10” passa a ser verdadeira.

## 2.5 Valor lógico

Toda proposição possui um valor lógico:

- V = verdadeiro;
- F = falso.

Exemplo:

> 5 é maior que 3.

Valor lógico: V.

> 10 é menor que 2.

Valor lógico: F.

## 2.6 Proposição simples e composta

Proposição simples é aquela que não possui conectivo lógico.

Exemplo:

> O servidor está ativo.

Proposição composta é formada pela combinação de duas ou mais proposições simples.

Exemplo:

> O servidor está ativo e o banco de dados está disponível.

Aqui temos:

- p = O servidor está ativo.
- q = O banco de dados está disponível.
- p ∧ q = O servidor está ativo e o banco de dados está disponível.

---

# 3. Conectivos lógicos

## 3.1 Conceito geral

Conectivos lógicos são operadores que unem proposições simples para formar proposições compostas. Eles indicam a relação entre as ideias.

Os principais conectivos são:

| Conectivo | Símbolo | Leitura |
|---|---:|---|
| Negação | ¬ | não |
| Conjunção | ∧ | e |
| Disjunção inclusiva | ∨ | ou |
| Disjunção exclusiva | ⊻ | ou...ou, mas não ambos |
| Condicional | → | se...então |
| Bicondicional | ↔ | se, e somente se |

## 3.2 Negação

A negação inverte o valor lógico de uma proposição.

Se p é verdadeira, ¬p é falsa.  
Se p é falsa, ¬p é verdadeira.

Exemplo:

p:
> O sistema está disponível.

¬p:
> O sistema não está disponível.

Tabela:

| p | ¬p |
|---|---|
| V | F |
| F | V |

## 3.3 Conjunção

A conjunção usa o conectivo “e”. Ela só é verdadeira quando todas as proposições envolvidas são verdadeiras.

p:
> O usuário está autenticado.

q:
> O usuário possui permissão.

p ∧ q:
> O usuário está autenticado e possui permissão.

Tabela:

| p | q | p ∧ q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | F |

Regra prática:
- No “e”, tudo precisa ser verdadeiro.

## 3.4 Disjunção inclusiva

A disjunção inclusiva usa “ou” no sentido de “um ou outro, ou ambos”. Ela só é falsa quando todas as proposições são falsas.

p:
> O candidato estudou português.

q:
> O candidato estudou lógica.

p ∨ q:
> O candidato estudou português ou lógica.

Na lógica, essa frase é verdadeira se ele estudou português, lógica ou as duas disciplinas.

Tabela:

| p | q | p ∨ q |
|---|---|---|
| V | V | V |
| V | F | V |
| F | V | V |
| F | F | F |

Regra prática:
- No “ou” inclusivo, basta uma parte ser verdadeira.

## 3.5 Disjunção exclusiva

A disjunção exclusiva indica que apenas uma das proposições é verdadeira, mas não as duas ao mesmo tempo.

Exemplo:

> Ou o candidato fará a prova em Natal ou fará a prova em Recife.

Se o contexto indicar que ele só pode fazer a prova em uma cidade, temos disjunção exclusiva.

Tabela:

| p | q | p ⊻ q |
|---|---|---|
| V | V | F |
| V | F | V |
| F | V | V |
| F | F | F |

Regra prática:
- No “ou exclusivo”, exatamente uma proposição deve ser verdadeira.

## 3.6 Condicional

A condicional é expressa por “se... então”.

p → q:
> Se p, então q.

Exemplo:

p:
> O usuário informa a senha correta.

q:
> O usuário acessa o sistema.

p → q:
> Se o usuário informa a senha correta, então acessa o sistema.

Tabela:

| p | q | p → q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

A condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso.

Em linguagem simples:

> Prometi que, se p acontecer, q acontecerá.

A promessa só é quebrada se p acontecer e q não acontecer.

## 3.7 Antecedente e consequente

Na condicional p → q:

- p é o antecedente;
- q é o consequente.

Exemplo:

> Se há falha no sistema, então o atendimento é suspenso.

Antecedente:
- há falha no sistema.

Consequente:
- o atendimento é suspenso.

## 3.8 Condição suficiente e condição necessária

Na frase:

> Se p, então q.

p é condição suficiente para q.  
q é condição necessária para p.

Exemplo:

> Se o usuário é administrador, então possui acesso ao painel.

Ser administrador é suficiente para possuir acesso ao painel.  
Possuir acesso ao painel é necessário para ser administrador, dentro dessa regra.

Atenção:
A frase não diz que somente administradores possuem acesso. Pode haver outros perfis com acesso.

## 3.9 Bicondicional

A bicondicional é expressa por:

> p se, e somente se, q.

Símbolo:

```text
p ↔ q
```

Ela é verdadeira quando p e q têm o mesmo valor lógico.

Tabela:

| p | q | p ↔ q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | V |

Exemplo:

> O candidato será nomeado se, e somente se, for aprovado dentro das vagas.

Isso indica duas direções:

1. Se for nomeado, então foi aprovado dentro das vagas.
2. Se foi aprovado dentro das vagas, então será nomeado.

---

# 4. Tabelas-verdade

## 4.1 Conceito geral

Tabela-verdade é uma ferramenta usada para analisar todos os possíveis valores lógicos de uma proposição composta.

Ela permite verificar:

- quando uma proposição é verdadeira;
- quando é falsa;
- se é tautologia;
- se é contradição;
- se duas proposições são equivalentes;
- se um argumento é válido.

## 4.2 Número de linhas da tabela

Se houver n proposições simples, a tabela terá:

```text
2^n linhas
```

Exemplos:

| Quantidade de proposições | Número de linhas |
|---:|---:|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

## 4.3 Como montar a tabela

Para duas proposições p e q:

| p | q |
|---|---|
| V | V |
| V | F |
| F | V |
| F | F |

Para três proposições p, q e r:

| p | q | r |
|---|---|---|
| V | V | V |
| V | V | F |
| V | F | V |
| V | F | F |
| F | V | V |
| F | V | F |
| F | F | V |
| F | F | F |

## 4.4 Exemplo resolvido 1

Construir a tabela de:

```text
p ∧ ¬q
```

Passos:

1. Monte p e q.
2. Calcule ¬q.
3. Calcule p ∧ ¬q.

| p | q | ¬q | p ∧ ¬q |
|---|---|---|---|
| V | V | F | F |
| V | F | V | V |
| F | V | F | F |
| F | F | V | F |

Resultado:
- A proposição só é verdadeira quando p é verdadeira e q é falsa.

## 4.5 Exemplo resolvido 2

Construir a tabela de:

```text
p → q
```

| p | q | p → q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Resultado:
- A condicional só é falsa quando p é V e q é F.

## 4.6 Exemplo resolvido 3

Construir a tabela de:

```text
¬p ∨ q
```

| p | q | ¬p | ¬p ∨ q |
|---|---|---|---|
| V | V | F | V |
| V | F | F | F |
| F | V | V | V |
| F | F | V | V |

Observe que essa tabela é igual à tabela de p → q. Portanto:

```text
p → q ≡ ¬p ∨ q
```

Essa equivalência é uma das mais importantes.

## 4.7 Tautologia, contradição e contingência

## Tautologia

É uma proposição composta sempre verdadeira.

Exemplo:

```text
p ∨ ¬p
```

Tabela:

| p | ¬p | p ∨ ¬p |
|---|---|---|
| V | F | V |
| F | V | V |

## Contradição

É uma proposição composta sempre falsa.

Exemplo:

```text
p ∧ ¬p
```

Tabela:

| p | ¬p | p ∧ ¬p |
|---|---|---|
| V | F | F |
| F | V | F |

## Contingência

É uma proposição que pode ser verdadeira ou falsa, dependendo dos valores lógicos.

Exemplo:

```text
p ∧ q
```

Pode ser verdadeira ou falsa conforme p e q.

---

# 5. Equivalências lógicas

## 5.1 Conceito geral

Duas proposições são logicamente equivalentes quando possuem a mesma tabela-verdade. Em outras palavras, elas sempre apresentam o mesmo valor lógico, independentemente dos valores das proposições simples.

Equivalências são muito cobradas em concursos porque permitem reescrever frases mantendo o mesmo sentido lógico.

## 5.2 Dupla negação

```text
¬(¬p) ≡ p
```

Exemplo:

> Não é verdade que o sistema não está ativo.

Equivale a:

> O sistema está ativo.

## 5.3 Leis de De Morgan

São fundamentais para negar proposições compostas.

## Negação da conjunção

```text
¬(p ∧ q) ≡ ¬p ∨ ¬q
```

Exemplo:

> Não é verdade que João estuda português e lógica.

Equivale a:

> João não estuda português ou João não estuda lógica.

Atenção:
A negação de “e” vira “ou”.

## Negação da disjunção

```text
¬(p ∨ q) ≡ ¬p ∧ ¬q
```

Exemplo:

> Não é verdade que João estuda português ou lógica.

Equivale a:

> João não estuda português e não estuda lógica.

Atenção:
A negação de “ou” vira “e”.

## 5.4 Equivalência da condicional

A equivalência mais importante:

```text
p → q ≡ ¬p ∨ q
```

Exemplo:

> Se o sistema está ativo, então o usuário consegue acessar.

Equivale a:

> O sistema não está ativo ou o usuário consegue acessar.

Essa frase pode parecer estranha em linguagem natural, mas é logicamente equivalente.

## 5.5 Contrapositiva

Outra equivalência essencial:

```text
p → q ≡ ¬q → ¬p
```

Exemplo:

> Se o usuário é administrador, então tem acesso ao painel.

Equivale a:

> Se o usuário não tem acesso ao painel, então não é administrador.

Atenção:
A contrapositiva inverte e nega as partes.

## 5.6 Recíproca e inversa não são equivalentes

Dada a condicional:

```text
p → q
```

Recíproca:

```text
q → p
```

Inversa:

```text
¬p → ¬q
```

Essas formas não são equivalentes à proposição original.

Exemplo:

Original:
> Se chove, então a rua fica molhada.

Recíproca:
> Se a rua fica molhada, então chove.

Não é necessariamente verdadeiro. A rua pode estar molhada por outro motivo.

Inversa:
> Se não chove, então a rua não fica molhada.

Também não é necessariamente verdadeiro.

Contrapositiva:
> Se a rua não fica molhada, então não chove.

Essa é equivalente à original.

## 5.7 Equivalência do bicondicional

```text
p ↔ q ≡ (p → q) ∧ (q → p)
```

Exemplo:

> O usuário acessa o sistema se, e somente se, informa credenciais válidas.

Equivale a:

1. Se o usuário acessa o sistema, então informa credenciais válidas.
2. Se o usuário informa credenciais válidas, então acessa o sistema.

## 5.8 Leis importantes

## Comutatividade

```text
p ∧ q ≡ q ∧ p
p ∨ q ≡ q ∨ p
```

## Associatividade

```text
(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)
(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)
```

## Distributividade

```text
p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)
p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)
```

## Idempotência

```text
p ∧ p ≡ p
p ∨ p ≡ p
```

## 5.9 Resumo das equivalências mais cobradas

| Proposição | Equivalente |
|---|---|
| ¬(¬p) | p |
| ¬(p ∧ q) | ¬p ∨ ¬q |
| ¬(p ∨ q) | ¬p ∧ ¬q |
| p → q | ¬p ∨ q |
| p → q | ¬q → ¬p |
| p ↔ q | (p → q) ∧ (q → p) |

---

# 6. Negação de proposições

## 6.1 Conceito geral

Negar uma proposição significa construir outra proposição que tenha valor lógico oposto. Se a original for verdadeira, a negação será falsa. Se a original for falsa, a negação será verdadeira.

Negar não é apenas colocar “não” em qualquer lugar. Em proposições compostas, é preciso aplicar regras corretas.

## 6.2 Negação de proposição simples

Original:

> O sistema está ativo.

Negação:

> O sistema não está ativo.

## 6.3 Negação de “e”

Original:

> João estuda português e lógica.

Forma lógica:

```text
p ∧ q
```

Negação:

```text
¬p ∨ ¬q
```

Frase:

> João não estuda português ou não estuda lógica.

A negação é satisfeita se pelo menos uma das partes falhar.

## 6.4 Negação de “ou” inclusivo

Original:

> João estuda português ou lógica.

Forma lógica:

```text
p ∨ q
```

Negação:

```text
¬p ∧ ¬q
```

Frase:

> João não estuda português e não estuda lógica.

## 6.5 Negação da condicional

Original:

> Se o sistema está ativo, então o usuário acessa.

Forma lógica:

```text
p → q
```

Sabemos que p → q só é falsa quando p é V e q é F.

Logo, a negação é:

```text
p ∧ ¬q
```

Frase:

> O sistema está ativo e o usuário não acessa.

Atenção:
A negação de “se p, então q” não é “se p, então não q”.

## 6.6 Negação do bicondicional

Original:

```text
p ↔ q
```

A bicondicional é verdadeira quando p e q têm o mesmo valor. Sua negação ocorre quando possuem valores diferentes.

```text
¬(p ↔ q) ≡ p ⊻ q
```

Ou:

```text
(p ∧ ¬q) ∨ (¬p ∧ q)
```

Exemplo:

> O sistema será liberado se, e somente se, os testes forem aprovados.

Negação:

> Ou o sistema será liberado e os testes não serão aprovados, ou os testes serão aprovados e o sistema não será liberado.

## 6.7 Negação de quantificadores

Muito importante.

## Todo

Negação de “todo”:

```text
Algum não
```

Original:

> Todo desenvolvedor conhece Java.

Negação:

> Algum desenvolvedor não conhece Java.

Ou:

> Existe pelo menos um desenvolvedor que não conhece Java.

## Algum

Negação de “algum”:

```text
Nenhum
```

Original:

> Algum servidor está ativo.

Negação:

> Nenhum servidor está ativo.

## Nenhum

Negação de “nenhum”:

```text
Algum
```

Original:

> Nenhum usuário está bloqueado.

Negação:

> Algum usuário está bloqueado.

## Existe

Negação de “existe”:

```text
Não existe / nenhum
```

Original:

> Existe usuário com acesso administrativo.

Negação:

> Não existe usuário com acesso administrativo.

Ou:

> Nenhum usuário tem acesso administrativo.

## 6.8 Negação de comparações

| Original | Negação |
|---|---|
| x > 5 | x ≤ 5 |
| x ≥ 5 | x < 5 |
| x < 5 | x ≥ 5 |
| x ≤ 5 | x > 5 |
| x = 5 | x ≠ 5 |
| x ≠ 5 | x = 5 |

Exemplo:

Original:

> A nota é maior que 70.

Negação:

> A nota é menor ou igual a 70.

---

# 7. Lógica de argumentação

## 7.1 Conceito geral

Argumento é um conjunto de proposições em que algumas funcionam como premissas e outra funciona como conclusão.

As premissas são as informações de partida. A conclusão é aquilo que se pretende demonstrar a partir delas.

Exemplo:

Premissa 1:
> Todo sistema crítico deve ter controle de acesso.

Premissa 2:
> O sistema X é crítico.

Conclusão:
> O sistema X deve ter controle de acesso.

Esse é um argumento válido, pois a conclusão decorre logicamente das premissas.

## 7.2 Validade e verdade

Atenção: validade e verdade não são a mesma coisa.

Um argumento é **válido** quando a conclusão decorre logicamente das premissas.

Uma proposição é **verdadeira** quando corresponde aos fatos.

É possível ter:

- argumento válido com premissas verdadeiras;
- argumento válido com premissas falsas;
- argumento inválido com premissas verdadeiras.

A validade depende da estrutura, não do conteúdo real.

## 7.3 Exemplo de argumento válido

Premissa 1:
> Todo analista é servidor.

Premissa 2:
> João é analista.

Conclusão:
> João é servidor.

Estrutura:

```text
Todo A é B.
x é A.
Logo, x é B.
```

Essa estrutura é válida.

## 7.4 Exemplo de argumento inválido

Premissa 1:
> Todo analista é servidor.

Premissa 2:
> João é servidor.

Conclusão:
> João é analista.

Esse argumento é inválido. João pode ser servidor sem ser analista.

Esse erro é conhecido como afirmação do consequente.

## 7.5 Inferência

Inferência é o processo de chegar a uma conclusão a partir de informações disponíveis.

Exemplo:

Premissas:
- Todo sistema com dados sensíveis exige autenticação.
- O sistema X possui dados sensíveis.

Inferência:
- O sistema X exige autenticação.

## 7.6 Dedução

Dedução é o raciocínio que parte de regras gerais para chegar a uma conclusão específica.

Exemplo:

Regra geral:
> Todo acesso administrativo exige autenticação multifator.

Caso específico:
> Maria possui acesso administrativo.

Conclusão:
> Maria precisa de autenticação multifator.

## 7.7 Indução

Indução é o raciocínio que parte de casos particulares para uma conclusão geral provável.

Exemplo:

> O sistema falhou na segunda, na terça e na quarta após a atualização. Logo, a atualização provavelmente causou instabilidade.

A conclusão é provável, mas não necessariamente garantida.

## 7.8 Analogia

Analogia é um raciocínio por semelhança.

Exemplo:

> Assim como um firewall controla o tráfego de rede, um controle de acesso controla quem pode usar determinadas funcionalidades do sistema.

A analogia ajuda a explicar, mas não prova logicamente uma conclusão.

## 7.9 Conclusões necessárias e possíveis

Conclusão necessária:
- decorre obrigatoriamente das premissas.

Conclusão possível:
- pode ser verdadeira, mas não é garantida.

Exemplo:

Premissa:
> Todo desenvolvedor da equipe conhece Java.

Conclusão necessária:
> Se Ana é desenvolvedora da equipe, então Ana conhece Java.

Conclusão possível, mas não garantida:
> Ana conhece Spring Boot.

Mesmo que Java esteja relacionado a Spring Boot, a premissa não afirma isso.

## 7.10 Argumentos condicionais importantes

## Modus Ponens

Estrutura:

```text
p → q
p
Logo, q
```

Exemplo:

> Se o usuário é administrador, então acessa o painel.  
> O usuário é administrador.  
> Logo, acessa o painel.

Argumento válido.

## Modus Tollens

Estrutura:

```text
p → q
¬q
Logo, ¬p
```

Exemplo:

> Se o usuário é administrador, então acessa o painel.  
> O usuário não acessa o painel.  
> Logo, não é administrador.

Argumento válido.

## Silogismo hipotético

Estrutura:

```text
p → q
q → r
Logo, p → r
```

Exemplo:

> Se o sistema falha, o serviço é interrompido.  
> Se o serviço é interrompido, os usuários reclamam.  
> Logo, se o sistema falha, os usuários reclamam.

Argumento válido.

## Silogismo disjuntivo

Estrutura:

```text
p ∨ q
¬p
Logo, q
```

Exemplo:

> O erro está no frontend ou no backend.  
> O erro não está no frontend.  
> Logo, está no backend.

Argumento válido, considerando “ou” inclusivo e apenas essas possibilidades.

## 7.11 Falácias condicionais

## Afirmação do consequente

Estrutura inválida:

```text
p → q
q
Logo, p
```

Exemplo:

> Se chove, a rua fica molhada.  
> A rua está molhada.  
> Logo, choveu.

Inválido. A rua pode estar molhada por outro motivo.

## Negação do antecedente

Estrutura inválida:

```text
p → q
¬p
Logo, ¬q
```

Exemplo:

> Se chove, a rua fica molhada.  
> Não choveu.  
> Logo, a rua não está molhada.

Inválido. A rua pode estar molhada por outro motivo.

---

# 8. Diagramas lógicos

## 8.1 Conceito geral

Diagramas lógicos representam relações entre conjuntos. Eles são úteis para resolver questões com expressões como:

- todo;
- algum;
- nenhum;
- existe;
- pelo menos um;
- nem todo.

Em concursos, diagramas ajudam a visualizar relações que podem ser confusas em linguagem natural.

## 8.2 Todo A é B

Frase:

> Todo desenvolvedor é profissional de TI.

Representação:

```text
A está contido em B.
```

Isso significa que todos os elementos de A pertencem a B.

Mas atenção:
A frase não diz que todo profissional de TI é desenvolvedor.

## 8.3 Nenhum A é B

Frase:

> Nenhum estagiário é gerente.

Representação:

```text
A e B não têm interseção.
```

Os conjuntos são separados.

## 8.4 Algum A é B

Frase:

> Algum servidor é desenvolvedor.

Representação:

```text
A e B possuem pelo menos um elemento em comum.
```

A frase não diz que todos os servidores são desenvolvedores, nem que todos os desenvolvedores são servidores.

## 8.5 Algum A não é B

Frase:

> Algum desenvolvedor não conhece Python.

Representação:

```text
Existe pelo menos um elemento de A fora de B.
```

## 8.6 Nem todo A é B

“Nem todo A é B” equivale a:

```text
Algum A não é B.
```

Exemplo:

> Nem todo sistema é seguro.

Equivale a:

> Algum sistema não é seguro.

## 8.7 Relações possíveis entre conjuntos

Entre dois conjuntos A e B, podem ocorrer:

1. A contido em B.
2. B contido em A.
3. A e B parcialmente intersectados.
4. A e B separados.
5. A igual a B.

Em questões com “algum”, geralmente há várias possibilidades. Evite concluir mais do que foi dito.

## 8.8 Exemplo resolvido

Premissas:

1. Todo analista é servidor.
2. Algum servidor é desenvolvedor.

Conclusão proposta:

> Algum analista é desenvolvedor.

Essa conclusão é necessariamente verdadeira?

Não.

Por quê?

Sabemos que todos os analistas estão dentro do conjunto dos servidores. Sabemos também que existe pelo menos um servidor que é desenvolvedor. Mas esse servidor desenvolvedor pode não ser analista.

Logo, a conclusão não é necessária.

## 8.9 Outro exemplo resolvido

Premissas:

1. Todo analista é servidor.
2. Nenhum servidor é terceirizado.

Conclusão:

> Nenhum analista é terceirizado.

Essa conclusão é verdadeira?

Sim.

Se todo analista está dentro de servidor, e nenhum servidor é terceirizado, então nenhum analista pode ser terceirizado.

---

# 9. Lógica sentencial ou proposicional

## 9.1 Conceito geral

A lógica sentencial, também chamada de lógica proposicional, trabalha com proposições e conectivos. Ela não analisa a estrutura interna dos sujeitos e predicados, mas sim o valor lógico das proposições inteiras.

Exemplo:

p:
> O sistema está ativo.

q:
> O banco de dados está disponível.

A lógica proposicional trabalha com relações como:

```text
p ∧ q
p ∨ q
p → q
¬p
```

## 9.2 Tradução de frases para símbolos

Frase:

> O usuário acessa o sistema se informa a senha correta e possui permissão.

Podemos definir:

p = O usuário informa a senha correta.  
q = O usuário possui permissão.  
r = O usuário acessa o sistema.

Forma lógica:

```text
(p ∧ q) → r
```

## 9.3 Cuidado com “somente se”

A expressão “somente se” costuma confundir.

Frase:

> O usuário acessa o sistema somente se informa credenciais válidas.

Isso significa:

```text
Acessa → Informa credenciais válidas
```

Por quê?

“Informar credenciais válidas” é condição necessária para acessar.

Exemplo mais simples:

> Passo no concurso somente se estudo.

Forma:

```text
Passo → Estudo
```

Se passei, então estudei.  
Mas estudar não garante necessariamente que passei.

## 9.4 “Se” x “somente se”

Compare:

> Se estudo, passo.

Forma:

```text
Estudo → Passo
```

> Passo somente se estudo.

Forma:

```text
Passo → Estudo
```

São frases diferentes.

## 9.5 “Se e somente se”

Frase:

> Acesso o sistema se, e somente se, tenho autorização.

Forma:

```text
Acesso ↔ Autorização
```

Significa as duas direções:

```text
Acesso → Autorização
Autorização → Acesso
```

## 9.6 Ordem de precedência dos conectivos

Quando não há parênteses, costuma-se considerar a seguinte ordem:

1. Negação: ¬
2. Conjunção: ∧
3. Disjunção: ∨
4. Condicional: →
5. Bicondicional: ↔

Mas em prova, o mais seguro é usar os parênteses sugeridos pelo texto.

Exemplo:

```text
¬p ∧ q
```

Significa:

```text
(¬p) ∧ q
```

Não significa:

```text
¬(p ∧ q)
```

---

# 10. Lógica de primeira ordem

## 10.1 Conceito geral

A lógica de primeira ordem amplia a lógica proposicional ao trabalhar com indivíduos, propriedades, relações e quantificadores.

Enquanto a lógica proposicional trata frases inteiras como unidades, a lógica de primeira ordem permite analisar estruturas como:

- Todo usuário autenticado pode acessar o sistema.
- Existe um servidor indisponível.
- Alguns desenvolvedores conhecem Java.
- Nenhum dado sensível deve ser exposto.

## 10.2 Predicados

Predicado é uma propriedade atribuída a um elemento.

Exemplo:

```text
D(x): x é desenvolvedor.
J(x): x conhece Java.
```

A frase:

> João é desenvolvedor.

Pode ser representada como:

```text
D(João)
```

A frase:

> João conhece Java.

Pode ser representada como:

```text
J(João)
```

## 10.3 Quantificador universal

O quantificador universal indica “todo”, “qualquer”, “para todo”.

Símbolo:

```text
∀
```

Exemplo:

> Todo desenvolvedor conhece lógica.

Representação:

```text
∀x (D(x) → L(x))
```

Leitura:
- Para todo x, se x é desenvolvedor, então x conhece lógica.

## 10.4 Quantificador existencial

O quantificador existencial indica “existe”, “algum”, “pelo menos um”.

Símbolo:

```text
∃
```

Exemplo:

> Algum desenvolvedor conhece Python.

Representação:

```text
∃x (D(x) ∧ P(x))
```

Leitura:
- Existe pelo menos um x tal que x é desenvolvedor e conhece Python.

## 10.5 Por que “todo” usa condicional?

A frase:

> Todo desenvolvedor conhece lógica.

Não significa que todo mundo é desenvolvedor e conhece lógica. Ela significa:

> Para qualquer pessoa, se ela for desenvolvedora, então conhece lógica.

Por isso:

```text
∀x (D(x) → L(x))
```

## 10.6 Por que “algum” usa conjunção?

A frase:

> Algum desenvolvedor conhece Python.

Significa que existe alguém que tem as duas características:

- é desenvolvedor;
- conhece Python.

Por isso:

```text
∃x (D(x) ∧ P(x))
```

## 10.7 Negação dos quantificadores

## Negação do universal

```text
¬∀x P(x) ≡ ∃x ¬P(x)
```

Frase:

> Nem todos os sistemas são seguros.

Equivale a:

> Existe pelo menos um sistema que não é seguro.

## Negação do existencial

```text
¬∃x P(x) ≡ ∀x ¬P(x)
```

Frase:

> Não existe usuário bloqueado.

Equivale a:

> Todos os usuários não estão bloqueados.

Ou:

> Nenhum usuário está bloqueado.

## 10.8 Exemplos resolvidos

## Exemplo 1

Frase:

> Todo servidor autenticado acessa o sistema.

Defina:

A(x): x é autenticado.  
S(x): x acessa o sistema.

Forma:

```text
∀x (A(x) → S(x))
```

## Exemplo 2

Frase:

> Algum usuário autenticado não acessa o sistema.

Forma:

```text
∃x (A(x) ∧ ¬S(x))
```

## Exemplo 3

Negue:

> Todo usuário autorizado acessa o sistema.

Forma original:

```text
∀x (A(x) → S(x))
```

Negação em linguagem natural:

> Algum usuário autorizado não acessa o sistema.

Forma:

```text
∃x (A(x) ∧ ¬S(x))
```

---

# 11. Problemas aritméticos

## 11.1 Conceito geral

Problemas aritméticos de raciocínio lógico envolvem operações básicas, proporções, divisibilidade, médias, porcentagens, sequências, contagem e restrições. A dificuldade muitas vezes não está na conta, mas na interpretação.

A FGV costuma apresentar situações com informações encadeadas. O candidato deve organizar os dados antes de calcular.

## 11.2 Estratégia de resolução

1. Identifique o que a questão pede.
2. Liste os dados fornecidos.
3. Escolha uma representação: equação, tabela, desenho ou tentativa organizada.
4. Faça as contas com calma.
5. Verifique se a resposta faz sentido.

## 11.3 Razão e proporção

Razão é uma comparação entre grandezas.

Exemplo:

> A razão entre homens e mulheres em uma equipe é 2:3.

Isso significa que, para cada 2 homens, há 3 mulheres.

Se a equipe tem 25 pessoas:

Total de partes:

```text
2 + 3 = 5
```

Cada parte:

```text
25 ÷ 5 = 5
```

Homens:

```text
2 × 5 = 10
```

Mulheres:

```text
3 × 5 = 15
```

## 11.4 Porcentagem

Porcentagem significa “por cento”, isto é, por 100.

Exemplos:

```text
10% = 10/100 = 0,10
25% = 25/100 = 0,25
50% = 50/100 = 0,50
```

## Exemplo resolvido

Um sistema reduziu o tempo de processamento de 80 segundos para 60 segundos. Qual foi a redução percentual?

Redução:

```text
80 - 60 = 20
```

Percentual em relação ao valor inicial:

```text
20 / 80 = 0,25 = 25%
```

Resposta:
- redução de 25%.

## 11.5 Aumento percentual

Se um valor aumenta de 200 para 250:

Aumento:

```text
250 - 200 = 50
```

Percentual:

```text
50 / 200 = 0,25 = 25%
```

## 11.6 Média aritmética

Média:

```text
soma dos valores ÷ quantidade de valores
```

Exemplo:

Notas: 60, 70, 80.

Média:

```text
(60 + 70 + 80) ÷ 3 = 210 ÷ 3 = 70
```

## 11.7 Problemas com idades

Exemplo:

> João tem o dobro da idade de Maria. Daqui a 6 anos, a soma das idades será 42. Qual é a idade atual de Maria?

Defina:

Maria = x.  
João = 2x.

Daqui a 6 anos:

Maria = x + 6.  
João = 2x + 6.

Soma:

```text
x + 6 + 2x + 6 = 42
3x + 12 = 42
3x = 30
x = 10
```

Maria tem 10 anos.

## 11.8 Princípio da casa dos pombos

Se n objetos são distribuídos em m caixas, e n > m, então pelo menos uma caixa terá mais de um objeto.

Exemplo:

> Em uma sala com 13 pessoas, necessariamente pelo menos duas nasceram no mesmo mês.

Há 12 meses e 13 pessoas. Pelo princípio da casa dos pombos, pelo menos duas compartilham o mesmo mês de nascimento.

## 11.9 Contagem básica

Se uma senha tem 2 letras seguidas de 2 números, com 26 possibilidades para cada letra e 10 para cada número, e repetições são permitidas:

```text
26 × 26 × 10 × 10 = 67.600
```

Se não permitisse repetição, seria diferente.

---

# 12. Sequências numéricas

## 12.1 Conceito geral

Sequências numéricas são listas ordenadas de números que seguem determinado padrão. Em questões de lógica, o candidato deve descobrir a regra e aplicá-la para encontrar o próximo termo ou um termo ausente.

A regra pode envolver:

- soma constante;
- multiplicação;
- alternância;
- quadrados;
- cubos;
- números primos;
- combinação de operações;
- duas sequências intercaladas.

## 12.2 Progressão aritmética

A diferença entre termos consecutivos é constante.

Exemplo:

```text
3, 7, 11, 15, 19, ...
```

Diferença:

```text
+4
```

Próximo termo:

```text
23
```

## 12.3 Progressão geométrica

Cada termo é multiplicado por uma razão constante.

Exemplo:

```text
2, 6, 18, 54, ...
```

Razão:

```text
×3
```

Próximo termo:

```text
162
```

## 12.4 Sequência com diferenças variáveis

Exemplo:

```text
2, 5, 9, 14, 20, ...
```

Diferenças:

```text
+3, +4, +5, +6
```

Próximo aumento:

```text
+7
```

Próximo termo:

```text
27
```

## 12.5 Sequência alternada

Exemplo:

```text
1, 10, 2, 20, 3, 30, 4, ...
```

Há duas sequências intercaladas:

Posições ímpares:

```text
1, 2, 3, 4
```

Posições pares:

```text
10, 20, 30
```

Próximo termo:

```text
40
```

## 12.6 Quadrados perfeitos

Exemplo:

```text
1, 4, 9, 16, 25, ...
```

São:

```text
1², 2², 3², 4², 5²
```

Próximo:

```text
6² = 36
```

## 12.7 Cubos

Exemplo:

```text
1, 8, 27, 64, ...
```

São:

```text
1³, 2³, 3³, 4³
```

Próximo:

```text
5³ = 125
```

## 12.8 Números primos

Números primos possuem exatamente dois divisores positivos: 1 e ele mesmo.

Sequência:

```text
2, 3, 5, 7, 11, 13, 17, 19, ...
```

## 12.9 Estratégia para sequências

1. Verifique diferenças entre termos.
2. Verifique multiplicações.
3. Observe posições pares e ímpares.
4. Procure quadrados, cubos e primos.
5. Teste se a regra vale para todos os termos, não apenas para os dois primeiros.

---

# 13. Raciocínio geométrico

## 13.1 Conceito geral

Problemas geométricos em raciocínio lógico nem sempre exigem fórmulas avançadas. Muitas vezes, cobram percepção espacial, contagem de figuras, simetria, rotação, padrões visuais e propriedades básicas de formas.

## 13.2 Figuras planas básicas

Principais figuras:

- triângulo;
- quadrado;
- retângulo;
- losango;
- trapézio;
- círculo.

## 13.3 Perímetro

Perímetro é a soma dos lados de uma figura.

Exemplo:

Um retângulo tem lados 6 e 4.

Perímetro:

```text
6 + 4 + 6 + 4 = 20
```

Ou:

```text
2 × (6 + 4) = 20
```

## 13.4 Área

Área é a medida da superfície.

## Quadrado

```text
Área = lado × lado
```

## Retângulo

```text
Área = base × altura
```

## Triângulo

```text
Área = (base × altura) ÷ 2
```

## 13.5 Contagem de quadrados

Em questões com malhas, a contagem pode incluir quadrados pequenos, médios e grandes.

Exemplo:

Uma malha 2x2 possui:

- 4 quadrados pequenos;
- 1 quadrado grande.

Total:

```text
5 quadrados
```

Uma malha 3x3 possui:

- 9 quadrados 1x1;
- 4 quadrados 2x2;
- 1 quadrado 3x3.

Total:

```text
14 quadrados
```

## 13.6 Rotação

Rotação é o giro de uma figura.

Ângulos comuns:

- 90°;
- 180°;
- 270°;
- 360°.

Uma rotação de 360° retorna a figura à posição inicial.

## 13.7 Reflexão

Reflexão é o espelhamento de uma figura.

Pode ocorrer:

- horizontalmente;
- verticalmente;
- diagonalmente.

## 13.8 Simetria

Uma figura tem simetria quando pode ser dividida em partes correspondentes.

Exemplo:
- um quadrado tem vários eixos de simetria;
- uma letra A maiúscula pode ter simetria vertical, dependendo da fonte;
- uma letra F não possui simetria vertical nem horizontal.

## 13.9 Planificação de sólidos

Algumas questões podem envolver cubos. Um cubo possui:

- 6 faces;
- 12 arestas;
- 8 vértices.

Planificação é a representação do sólido aberto em um plano.

Em questões de cubo, observe faces opostas. Em um dado comum:

```text
faces opostas somam 7
```

Mas isso só vale se a questão indicar o dado tradicional.

---

# 14. Raciocínio matricial

## 14.1 Conceito geral

Raciocínio matricial envolve padrões organizados em linhas e colunas. A questão apresenta uma matriz de números, letras ou figuras, e o candidato deve descobrir a regra que relaciona os elementos.

Esse tipo de questão exige observar:

- padrão nas linhas;
- padrão nas colunas;
- diagonais;
- operações entre elementos;
- alternância;
- soma;
- subtração;
- multiplicação;
- posição;
- rotação de figuras;
- quantidade de elementos.

## 14.2 Matrizes numéricas

Exemplo:

| 2 | 4 | 6 |
|---|---|---|
| 3 | 6 | 9 |
| 4 | 8 | ? |

Observe as linhas:

- 2, 4, 6: soma de 2 em 2.
- 3, 6, 9: multiplicação por 2 e por 3.
- 4, 8, ?: seguindo o padrão, 12.

Resposta:

```text
12
```

## 14.3 Operação por linha

Exemplo:

| A | B | C |
|---:|---:|---:|
| 2 | 3 | 5 |
| 4 | 6 | 10 |
| 7 | 8 | ? |

Regra:

```text
A + B = C
```

Logo:

```text
7 + 8 = 15
```

Resposta:

```text
15
```

## 14.4 Operação por coluna

Exemplo:

| 2 | 5 | 7 |
|---:|---:|---:|
| 4 | 10 | 14 |
| 6 | ? | 21 |

Observe as colunas:

Coluna 1:
```text
2, 4, 6
```

Coluna 2:
```text
5, 10, ?
```

Coluna 3:
```text
7, 14, 21
```

Cada coluna segue multiplicação:

- 2, 4, 6: +2;
- 5, 10, 15: +5;
- 7, 14, 21: +7.

Resposta:

```text
15
```

## 14.5 Matrizes com letras

Use a posição das letras no alfabeto.

```text
A = 1
B = 2
C = 3
...
Z = 26
```

Exemplo:

| A | C | E |
|---|---|---|
| B | D | F |
| C | E | ? |

Convertendo:

Primeira linha:
```text
1, 3, 5
```

Segunda:
```text
2, 4, 6
```

Terceira:
```text
3, 5, ?
```

Resposta:

```text
G
```

Pois G = 7.

## 14.6 Matrizes com figuras

Observe:

- quantidade de lados;
- quantidade de pontos;
- posição do elemento;
- rotação;
- preenchimento;
- alternância de cor;
- sentido das setas;
- soma ou subtração de elementos visuais.

Exemplo conceitual:

Linha 1:
- triângulo, quadrado, pentágono.

Linha 2:
- quadrado, pentágono, hexágono.

Linha 3:
- pentágono, hexágono, ?

A regra é aumentar um lado por posição.

Resposta:
- heptágono.

---

# 15. Problemas de associação lógica

## 15.1 Conceito geral

Problemas de associação lógica envolvem relacionar pessoas, objetos, cargos, idades, cidades, horários ou características, a partir de pistas.

Exemplo:

> Ana, Bruno e Carla trabalham em setores diferentes: TI, RH e Financeiro. Ana não trabalha em TI. Bruno trabalha no Financeiro. Quem trabalha em TI?

Resolução:

- Bruno = Financeiro.
- Ana não é TI.
- Sobra TI para Carla.
- Ana = RH.

Resposta:
- Carla trabalha em TI.

## 15.2 Tabela de possibilidades

Para problemas mais complexos, monte uma tabela.

Exemplo:

| Pessoa | TI | RH | Financeiro |
|---|---|---|---|
| Ana | Não | ? | ? |
| Bruno | Não | Não | Sim |
| Carla | ? | ? | Não |

Depois, preencha com sim/não até sobrar uma única possibilidade.

## 15.3 Dicas

- Comece pelas pistas diretas.
- Marque impossibilidades.
- Use exclusão.
- Não tire conclusões antes de preencher a tabela.
- Cuidado com pistas negativas.

---

# 16. Problemas com verdades e mentiras

## 16.1 Conceito geral

Questões com pessoas que dizem verdades ou mentiras exigem testar hipóteses. Geralmente o enunciado informa que algumas afirmações são verdadeiras e outras falsas.

## 16.2 Estratégia

1. Escolha uma afirmação e suponha que seja verdadeira.
2. Veja as consequências.
3. Verifique se gera contradição.
4. Se gerar contradição, a hipótese está errada.
5. Teste a alternativa seguinte.

## 16.3 Exemplo resolvido

Três técnicos fizeram afirmações sobre uma falha:

Ana:
> A falha está no servidor.

Bruno:
> A falha não está no servidor.

Carla:
> Ana está dizendo a verdade.

Sabe-se que apenas uma pessoa mentiu.

Se Ana diz verdade, então a falha está no servidor.  
Bruno mente.  
Carla diz verdade.

Resultado:
- apenas Bruno mentiu.

Consistente.

Logo:
- a falha está no servidor.

---

# 17. Roteiro de estudo da disciplina

## Semana 1 — Fundamentos da lógica proposicional

Estude:

- proposições;
- conectivos;
- tabelas-verdade;
- condicional;
- bicondicional;
- tautologia e contradição.

Prática:
- montar tabelas-verdade simples;
- traduzir frases para símbolos.

## Semana 2 — Equivalências e negações

Estude:

- leis de De Morgan;
- equivalência da condicional;
- contrapositiva;
- negação de proposições compostas;
- negação de quantificadores.

Prática:
- resolver questões de negação;
- reescrever frases equivalentes.

## Semana 3 — Argumentação e diagramas

Estude:

- premissas e conclusões;
- validade;
- modus ponens;
- modus tollens;
- falácias;
- diagramas lógicos;
- quantificadores.

Prática:
- desenhar diagramas;
- verificar se conclusões são necessárias.

## Semana 4 — Problemas práticos

Estude:

- problemas aritméticos;
- sequências;
- raciocínio geométrico;
- matrizes;
- associação lógica;
- verdades e mentiras.

Prática:
- resolver questões variadas;
- cronometrar blocos de exercícios.

---

# 18. Resumo de revisão rápida

## Proposição

É uma frase declarativa que pode ser verdadeira ou falsa.

## Conectivos

| Símbolo | Nome | Ideia |
|---|---|---|
| ¬ | negação | não |
| ∧ | conjunção | e |
| ∨ | disjunção inclusiva | ou |
| ⊻ | disjunção exclusiva | ou um ou outro |
| → | condicional | se... então |
| ↔ | bicondicional | se, e somente se |

## Condicional

```text
p → q
```

Só é falsa quando:

```text
p = V e q = F
```

## Equivalências essenciais

```text
p → q ≡ ¬p ∨ q
p → q ≡ ¬q → ¬p
¬(p ∧ q) ≡ ¬p ∨ ¬q
¬(p ∨ q) ≡ ¬p ∧ ¬q
```

## Negações importantes

| Original | Negação |
|---|---|
| p ∧ q | ¬p ∨ ¬q |
| p ∨ q | ¬p ∧ ¬q |
| p → q | p ∧ ¬q |
| Todo A é B | Algum A não é B |
| Algum A é B | Nenhum A é B |
| Nenhum A é B | Algum A é B |

## Argumentos válidos

Modus Ponens:

```text
p → q
p
Logo, q
```

Modus Tollens:

```text
p → q
¬q
Logo, ¬p
```

## Falácias

Afirmação do consequente:

```text
p → q
q
Logo, p
```

Negação do antecedente:

```text
p → q
¬p
Logo, ¬q
```

Ambas são inválidas.

---

# 19. Exercícios comentados

## Questão 1

Considere a proposição:

> O sistema está ativo e o banco de dados está disponível.

A negação correta é:

A) O sistema não está ativo e o banco de dados não está disponível.  
B) O sistema não está ativo ou o banco de dados não está disponível.  
C) O sistema está ativo ou o banco de dados está disponível.  
D) Se o sistema está ativo, então o banco de dados está disponível.  
E) O sistema está ativo e o banco de dados não está disponível.

**Gabarito: B.**

Comentário: a negação de p ∧ q é ¬p ∨ ¬q. A negação de “e” vira “ou”.

---

## Questão 2

A proposição “Se o usuário está autenticado, então acessa o sistema” é falsa quando:

A) o usuário está autenticado e acessa o sistema.  
B) o usuário está autenticado e não acessa o sistema.  
C) o usuário não está autenticado e acessa o sistema.  
D) o usuário não está autenticado e não acessa o sistema.  
E) o sistema está indisponível.

**Gabarito: B.**

Comentário: a condicional p → q só é falsa quando p é verdadeira e q é falsa.

---

## Questão 3

A proposição equivalente a “Se estudo, então sou aprovado” é:

A) Se sou aprovado, então estudo.  
B) Se não estudo, então não sou aprovado.  
C) Não estudo ou sou aprovado.  
D) Estudo e não sou aprovado.  
E) Sou aprovado e estudo.

**Gabarito: C.**

Comentário: p → q equivale a ¬p ∨ q.

---

## Questão 4

A contrapositiva de “Se o sistema falha, então o serviço é interrompido” é:

A) Se o serviço é interrompido, então o sistema falha.  
B) Se o sistema não falha, então o serviço não é interrompido.  
C) Se o serviço não é interrompido, então o sistema não falha.  
D) O sistema falha e o serviço não é interrompido.  
E) O sistema não falha ou o serviço é interrompido.

**Gabarito: C.**

Comentário: a contrapositiva de p → q é ¬q → ¬p.

---

## Questão 5

A negação de “Todo desenvolvedor conhece Java” é:

A) Nenhum desenvolvedor conhece Java.  
B) Todo desenvolvedor não conhece Java.  
C) Algum desenvolvedor não conhece Java.  
D) Algum desenvolvedor conhece Java.  
E) Nenhum profissional conhece Java.

**Gabarito: C.**

Comentário: a negação de “todo A é B” é “algum A não é B”.

---

## Questão 6

A negação de “Algum servidor está ativo” é:

A) Todo servidor está ativo.  
B) Nenhum servidor está ativo.  
C) Algum servidor não está ativo.  
D) Todo servidor não está inativo.  
E) Existe servidor ativo.

**Gabarito: B.**

Comentário: a negação de “algum” é “nenhum”.

---

## Questão 7

Considere as premissas:

1. Todo analista é servidor.  
2. João é analista.

Conclusão correta:

A) João pode ser servidor.  
B) João não é servidor.  
C) João é servidor.  
D) Todo servidor é analista.  
E) Nenhum analista é servidor.

**Gabarito: C.**

Comentário: se todo analista pertence ao conjunto dos servidores e João é analista, então João necessariamente é servidor.

---

## Questão 8

Considere as premissas:

1. Se estudo, então sou aprovado.  
2. Não fui aprovado.

Conclusão válida:

A) Estudei.  
B) Não estudei.  
C) Fui aprovado.  
D) Posso ter estudado.  
E) A primeira premissa é falsa.

**Gabarito: B.**

Comentário: trata-se de Modus Tollens: p → q; ¬q; logo, ¬p.

---

## Questão 9

Considere as premissas:

1. Se chove, a rua fica molhada.  
2. A rua ficou molhada.

A conclusão “choveu” é:

A) necessariamente verdadeira.  
B) necessariamente falsa.  
C) inválida como conclusão necessária.  
D) equivalente à primeira premissa.  
E) uma negação da primeira premissa.

**Gabarito: C.**

Comentário: é a falácia da afirmação do consequente. A rua pode ter ficado molhada por outro motivo.

---

## Questão 10

A negação de “A nota é maior que 70” é:

A) A nota é menor que 70.  
B) A nota é igual a 70.  
C) A nota é menor ou igual a 70.  
D) A nota é maior ou igual a 70.  
E) A nota é diferente de 70.

**Gabarito: C.**

Comentário: a negação de > é ≤.

---

## Questão 11

Quantas linhas possui a tabela-verdade de uma proposição composta formada por 4 proposições simples?

A) 4.  
B) 8.  
C) 12.  
D) 16.  
E) 32.

**Gabarito: D.**

Comentário: o número de linhas é 2^n. Para n = 4, temos 2^4 = 16.

---

## Questão 12

A proposição p ∧ q é verdadeira quando:

A) p é verdadeira e q é falsa.  
B) p é falsa e q é verdadeira.  
C) p e q são verdadeiras.  
D) p e q são falsas.  
E) pelo menos uma delas é verdadeira.

**Gabarito: C.**

Comentário: a conjunção “e” só é verdadeira quando todas as partes são verdadeiras.

---

## Questão 13

A proposição p ∨ q é falsa quando:

A) p e q são verdadeiras.  
B) p é verdadeira e q é falsa.  
C) p é falsa e q é verdadeira.  
D) p e q são falsas.  
E) exatamente uma delas é verdadeira.

**Gabarito: D.**

Comentário: a disjunção inclusiva só é falsa quando todas as proposições são falsas.

---

## Questão 14

A proposição “p se, e somente se, q” é verdadeira quando:

A) p é sempre verdadeira.  
B) q é sempre falsa.  
C) p e q têm valores lógicos iguais.  
D) p e q têm valores lógicos diferentes.  
E) p é verdadeira e q é falsa.

**Gabarito: C.**

Comentário: a bicondicional é verdadeira quando ambas são verdadeiras ou ambas são falsas.

---

## Questão 15

“Nem todo sistema é seguro” equivale a:

A) Todo sistema é seguro.  
B) Nenhum sistema é seguro.  
C) Algum sistema não é seguro.  
D) Algum sistema é seguro.  
E) Todo sistema não é seguro.

**Gabarito: C.**

Comentário: “nem todo A é B” equivale a “algum A não é B”.

---

## Questão 16

Em uma equipe, a razão entre desenvolvedores backend e frontend é 3:2. Se há 25 profissionais, quantos são backend?

A) 10.  
B) 12.  
C) 15.  
D) 18.  
E) 20.

**Gabarito: C.**

Comentário: total de partes = 3 + 2 = 5. Cada parte vale 25 ÷ 5 = 5. Backend = 3 × 5 = 15.

---

## Questão 17

Um processo que levava 120 segundos passou a levar 90 segundos. A redução percentual foi de:

A) 15%.  
B) 20%.  
C) 25%.  
D) 30%.  
E) 40%.

**Gabarito: C.**

Comentário: redução = 120 - 90 = 30. Percentual = 30/120 = 0,25 = 25%.

---

## Questão 18

Complete a sequência:

```text
3, 7, 11, 15, 19, ...
```

A) 20.  
B) 21.  
C) 22.  
D) 23.  
E) 24.

**Gabarito: D.**

Comentário: a sequência aumenta de 4 em 4. Próximo termo = 19 + 4 = 23.

---

## Questão 19

Complete a sequência:

```text
2, 6, 18, 54, ...
```

A) 72.  
B) 108.  
C) 120.  
D) 144.  
E) 162.

**Gabarito: E.**

Comentário: cada termo é multiplicado por 3. 54 × 3 = 162.

---

## Questão 20

Complete a sequência:

```text
1, 4, 9, 16, 25, ...
```

A) 30.  
B) 32.  
C) 34.  
D) 36.  
E) 40.

**Gabarito: D.**

Comentário: são quadrados perfeitos: 1², 2², 3², 4², 5². O próximo é 6² = 36.

---

## Questão 21

Uma malha 2x2 possui quantos quadrados ao todo?

A) 2.  
B) 4.  
C) 5.  
D) 6.  
E) 8.

**Gabarito: C.**

Comentário: há 4 quadrados pequenos e 1 quadrado grande, totalizando 5.

---

## Questão 22

Considere a matriz:

| 2 | 3 | 5 |
|---:|---:|---:|
| 4 | 6 | 10 |
| 7 | 8 | ? |

A regra é que o terceiro número de cada linha é a soma dos dois primeiros. O valor de ? é:

A) 12.  
B) 13.  
C) 14.  
D) 15.  
E) 16.

**Gabarito: D.**

Comentário: 7 + 8 = 15.

---

## Questão 23

Se “A = 1, B = 2, C = 3”, então a sequência A, C, E, G, ... continua com:

A) H.  
B) I.  
C) J.  
D) K.  
E) L.

**Gabarito: B.**

Comentário: as posições são 1, 3, 5, 7. A próxima é 9, que corresponde à letra I.

---

## Questão 24

Três pessoas — Ana, Bruno e Carla — trabalham em setores distintos: TI, RH e Financeiro. Bruno trabalha no Financeiro. Ana não trabalha em TI. Logo:

A) Ana trabalha em TI.  
B) Carla trabalha em RH.  
C) Carla trabalha em TI.  
D) Bruno trabalha em TI.  
E) Ana trabalha no Financeiro.

**Gabarito: C.**

Comentário: Bruno = Financeiro. Ana não é TI e não pode ser Financeiro, então Ana = RH. Sobra TI para Carla.

---

## Questão 25

Em uma sala com 13 pessoas, é correto afirmar que:

A) todas nasceram em meses diferentes.  
B) pelo menos duas nasceram no mesmo mês.  
C) nenhuma nasceu no mesmo mês.  
D) exatamente duas nasceram no mesmo mês.  
E) todas nasceram no mesmo mês.

**Gabarito: B.**

Comentário: há 12 meses e 13 pessoas. Pelo princípio da casa dos pombos, pelo menos duas nasceram no mesmo mês.

---

# 20. Lista de pontos que merecem revisão constante

1. Diferença entre proposição e frase não proposicional.
2. Tabela-verdade da condicional.
3. Negação de proposições compostas.
4. Leis de De Morgan.
5. Equivalência p → q ≡ ¬p ∨ q.
6. Contrapositiva.
7. Diferença entre recíproca, inversa e contrapositiva.
8. Negação de “todo”, “algum” e “nenhum”.
9. Diagramas lógicos.
10. Modus Ponens e Modus Tollens.
11. Falácias condicionais.
12. Sequências alternadas.
13. Problemas com porcentagem.
14. Matrizes numéricas.
15. Problemas de associação lógica.

---

# 21. Método de revisão ativa

Raciocínio Lógico exige revisão ativa. Apenas reler fórmulas não é suficiente.

Para cada erro, registre:

**Tipo de questão:** negação de condicional  
**Erro cometido:** neguei “se p então q” como “se p então não q”  
**Regra correta:** a negação de p → q é p ∧ ¬q  
**Exemplo correto:** “Se estudo, passo” nega-se como “estudo e não passo”  
**Como evitar:** lembrar que a condicional só é falsa quando antecedente é verdadeiro e consequente é falso

## 21.1 Como praticar

Use blocos curtos de exercícios:

- 10 questões de proposições;
- 10 questões de negação;
- 10 questões de equivalência;
- 10 questões de diagramas;
- 10 questões de sequências;
- 10 questões de problemas aritméticos.

Após cada bloco, revise os erros antes de fazer outro.

## 21.2 Sinais de evolução

Você está evoluindo quando:

- consegue identificar rapidamente o conectivo principal;
- sabe negar frases com “todo”, “algum” e “nenhum”;
- não confunde recíproca com contrapositiva;
- monta tabelas-verdade sem hesitar;
- percebe quando uma conclusão é apenas possível, não necessária;
- consegue transformar enunciados longos em símbolos ou tabelas.

---

# 22. Conclusão da disciplina

Raciocínio Lógico é uma disciplina de construção gradual. Os conceitos básicos sustentam os assuntos mais avançados. Se o candidato não dominar proposições, conectivos, negações e equivalências, terá dificuldade em argumentos, diagramas e problemas mais elaborados.

Para a FGV, o ponto central é a atenção ao detalhe. A banca pode alterar o sentido de uma questão usando uma única palavra: “todo”, “algum”, “nenhum”, “se”, “somente se”, “ou”, “não”, “necessariamente” ou “pelo menos”.

O estudo ideal combina:

- leitura conceitual;
- exemplos resolvidos;
- memorização das equivalências essenciais;
- prática com questões;
- revisão ativa dos erros.

No contexto do cargo de Desenvolvimento de Software, essa disciplina também fortalece a capacidade de pensar de forma estruturada, analisar condições, validar regras e compreender fluxos lógicos — habilidades diretamente ligadas ao trabalho com sistemas.

---

## Próxima disciplina sugerida

**Atualidades e Inteligência Artificial**, por envolver temas recentes, conceitos de IA, ética, governança e privacidade. Para essa disciplina, será importante usar informações atualizadas e conceitos bem contextualizados.
