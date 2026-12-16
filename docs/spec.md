# Garage64 Mobile — Especificação

> Documento vivo. Fonte da verdade sobre **o que** o app é.
> Não descreve implementação, descreve comportamento e regras.

---

## 1. Visão geral

App mobile de catálogo e configurador de carros pra entusiastas (JDM, muscle, clássicos, track, street).

O usuário navega por um catálogo, abre a ficha completa de um carro, monta builds ajustando specs em tempo real, recebe validação do que aquele carro suporta ou não, e salva as builds pra consultar depois.

**Objetivo duplo:** peça de portfólio + aprendizado prático de React Native/Expo.

**Idiomas da interface:** português e inglês, escolhidos em Settings. Vale pra labels, mensagens de erro, estados vazios e textos dos carros. Marcas, modelos, nomes de motor e de jogos ficam como são. Na primeira abertura o app usa português se o aparelho estiver em português, e inglês no resto. Os nomes de tela e de campo citados neste documento são os em inglês.

---

## 2. Stack

| Camada     | Tecnologia                  |
| ---------- | --------------------------- |
| App        | React Native + Expo         |
| Linguagem  | TypeScript                  |
| Backend    | Função serverless na Vercel |
| Banco      | Supabase                    |
| IA         | Google Gemini               |
| Catálogo   | Supabase, com o mock local em `.ts` como origem e reserva |

---

## 3. Navegação

**Bottom tabs — 4:**

1. **Catalog**
2. **Builds**
3. **Assistant**
4. **Settings**

A barra de tabs depende da plataforma. No **iOS** é a barra do sistema (Liquid Glass no iOS 26+), com a animação dele. No **Android e na web** é desenhada pelo app: uma pílula flutuante sobre o conteúdo, a 21 px das laterais e de baixo (no Android, 21 px acima da área de gestos), com ícone e nome em cada aba e um destaque que desliza até a escolhida. Cada tab tem o próprio Stack, que dá o header com título grande no iOS.

**Foto de perfil.** No canto superior esquerdo das quatro tabs há a foto de perfil (ou as iniciais; convidado vê um ícone de pessoa). Tocar nela abre a tela **Account**. Sem banco configurado, o botão não aparece.

**Telas fora das tabs** (empilhadas por cima, escondendo a tab bar):

- **Car Detail** — Stack por cima do Catalog. Não é tab.
- **Account** — aberta pela foto de perfil. No iOS é o modal do sistema; no Android e na web, uma folha que sobe de baixo. Ver seção 8.1.
- **Build Configurator** — acessado de dentro do Car Detail ("Create build") ou da tab Builds (editar uma build salva).

---

## 4. Tab: Catalog

### 4.1 Listagem

Grid de cards. **2 cards por linha** em tela de referência (iPhone 14).

Cada card exibe:

- Imagem do carro
- Nome
- Marca
- Ano
- Tipo
- Potência em HP

Toque no card → abre **Car Detail**.

### 4.1.1 Filtros

Botão de filtro no header do Catalog, com três categorias: **marca**, **país** e **tipo**. No iOS abre um **balão de menu nativo** ancorado no botão, com um submenu por categoria, o título "N cars" no topo e "Clear all" no fim. No Android e na web abre um **balão** no canto, sob o botão, com as mesmas opções. As opções saem do próprio catálogo, então um carro novo aparece nos filtros sozinho. O país é mostrado pelo nome (Japan), não pelo código (JP).

**Regra de combinação:**

- **Dentro de uma categoria é OU.** Marcar Nissan e Toyota mostra os carros das duas marcas.
- **Entre categorias é E.** Marcar Nissan, Toyota e Sports Coupe mostra só os Sports Coupe dessas duas marcas.
- **Categoria sem nada marcado não filtra.** Sem nenhum filtro, aparecem todos os carros.

No Android e na web, o balão fecha tocando fora ou em "Show N cars". "Clear all" desmarca tudo nos dois. No balão do iOS a escolha múltipla não fecha o menu a cada toque, mas o iOS recria o menu e o submenu aberto volta pro menu principal (limitação documentada do Expo). Escolha única fecha o balão ao escolher.

### 4.2 Car Detail

Tela sobreposta ao Catalog. Exibe **todos** os dados do carro presentes no mock:

- Imagem — `info.image`
- Identificação — `info`: marca, modelo, ano, cor, geração, país
- Tipo — `specs.type`
- Especificações completas — `specs`
- Performance — `performance`
- Curiosidades — `history.curiosities`
- Aparições em mídia — `history.appearances`, em etiquetas; um texto longo quebra a linha dentro da tela

A "década" não é campo armazenado: deriva de `info.year`. O país é armazenado como código ISO de duas letras (`info.countryCode`, ex.: `"JP"`); o nome por extenso vem da tabela `src/data/countries.ts`.

**Formatação dos campos de dois números.** `weight` e `topSpeed` guardam a mesma grandeza em duas unidades ([kg, lb] e [km/h, mph]) e aparecem como `1560 kg / 3395 lb`. `torque` guarda duas grandezas diferentes, o valor e a rotação onde ele acontece ([Nm, RPM]), e aparece como `392 Nm at 4400 rpm`. Motor rotativo (`valves: 0`) mostra "None (rotary)".

Ao final da tela: botão **"Create build"** e **"Compare"**. O comparador permanece nessa tela, abaixo do botão de Create build. Ao clicar em Compare, o comparador se expande pra baixo e surge um botão "Choose car", que abre uma lista com os outros carros. Escolhido o carro, aparece a comparação em barras com os dois.

**Métricas comparadas** e o que conta como melhor: hp, torque, top speed e consumption (km/L), **maior é melhor**; acceleration (0 a 100 km/h) e weight, **menor é melhor**.

**Barras.** Cada carro tem uma barra por métrica. O comprimento verde é o score do carro, onde 1 é o melhor dos dois (para "menor é melhor", o score é o menor valor dividido pelo valor do carro). O carro melhor fica com a barra verde cheia; o carro pior tem verde até o seu score e **vermelho do seu score até o teto do outro**. Um ponteiro marca o fim do verde de cada barra. Ao lado do nome da métrica aparece quem ganhou e por quantos % (diferença em relação ao maior valor).

---

## 5. Build Configurator

Acessado pelo botão "Create build" dentro do Car Detail.

### 5.1 Controles

Todos os controles são listados **verticalmente, um por linha**.

Todo controle **inicia no valor padrão do carro**, vindo do mock.

| Tipo de controle           | Aplicado a                                                                                       | Comportamento                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Slider**                 | `specs.displacement`, `specs.valves`                                                             | Passo de 0,1 L na cilindrada e de 4 nas válvulas, começando no valor de fábrica. Motor rotativo (`valves: 0`) não tem slider de válvulas |
| **Toggle (interruptor)**   | Tração integral (AWD) e NOS                                                                      | Interruptor do sistema no iOS; no Android e na web, desenhado pelo app, com a bolinha em 150 ms. Sem texto "yes/no" |
| **Escolha única**          | `specs.aspiration`, `specs.transmission`, `specs.wheels`, `specs.brakes`, `specs.steering`       | Lista de linhas com uma opção ativa. Não é segmented control porque os textos de fábrica (rodas, freios) são longos |

**De onde vêm as opções.** O mock guarda só **um** valor por carro em cada campo categórico, o de fábrica. As opções do configurador vêm do catálogo de peças (`src/data/partsCatalog.ts`): toda lista começa com **Factory** (o texto do próprio carro) e segue com upgrades que valem pra qualquer carro, cada um com seu efeito em peso, tempo de 0 a 100 e consumo. A aspiração tem quatro opções fixas: naturally aspirated, supercharged, single turbo e twin turbo.

**Tração.** O controle de tração é o toggle AWD, não uma lista. `specs.traction` só define o valor inicial do toggle ("4x4 (AWD)" liga, "4x2 (RWD)" desliga).

> Slider de faixa: cilindrada de (fábrica − 0,6 L, mínimo 1,0) até (fábrica + 1,5 L, máximo 8,0). Válvulas de (fábrica − 8, mínimo 4) até (fábrica + 16).

### 5.2 Saída em tempo real

Abaixo dos controles, um painel que **recalcula a cada alteração**, sem botão de confirmação:

- HP
- Torque
- Top speed
- Acceleration
- Consumption

### 5.3 Validação de compatibilidade

Junto da saída, antes de salvar, o app exibe se o carro **suporta** a configuração montada.

As restrições vêm do próprio mock, no grupo `rules` de cada carro:

| Campo                        | Restringe                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `allowAWD: boolean`          | Se o carro aceita tração integral                                               |
| `allowNOS: boolean`          | Se o carro aceita óxido nitroso                                                 |
| `allowedAspirations: string[]` | Lista fechada de aspirações válidas (ex.: `["Single-Turbo", "Twin-Turbo"]`)   |
| `canChangeTraction: boolean` | Se a tração pode ser alterada em relação à de fábrica                           |
| `maxHP: number`              | Teto de potência que o conjunto mecânico suporta                                |

**Avisos possíveis** (`BuildWarning.code`): `awd-not-supported`, `traction-change-not-allowed`, `nos-not-supported`, `aspiration-not-allowed` e `hp-over-limit`. O `hp-over-limit` compara o HP **calculado** com `maxHP`.

**Aspiração normalizada.** `specs.aspiration` ("Sequential Twin-Turbocharged") e `rules.allowedAspirations` ("Twin Turbo", "Turbo", "Supercharged (rare aftermarket)") descrevem a mesma coisa com palavras diferentes. Os dois lados são convertidos pra um id canônico por palavra-chave (`supercharged`, `twin-turbo`, `single-turbo`, `naturally-aspirated`) antes de comparar. Comparar o texto cru reprovaria o carro de fábrica.

**Invariante.** A configuração de fábrica de qualquer carro nunca gera aviso.

**Comportamento:** configuração inválida é **exibida como aviso**, não bloqueada silenciosamente. O usuário vê o que está errado e por quê. Aviso nunca desabilita o botão de salvar.

> **Decisão em aberto:** build inválida pode ser salva com o aviso anexado, ou o botão de salvar fica desabilitado? Ver seção 11. Resposta: pode salvar com o aviso anexado.

### 5.4 Salvar

Campo de **nome** e botão **"Save build"** ao final. O nome começa como "<modelo> build" e é editável. Ao salvar, o app volta pra tab Builds.

Abrir uma build salva pela tab Builds reabre o configurador em modo edição ("Save changes"), com os controles nos valores salvos. "Reset to factory" volta todos os controles ao valor de fábrica.

### 5.5 Modelo de cálculo (v1, local)

Não são dados reais de performance (seção 12): é um modelo simples e previsível, implementado em `src/engine/calculate.ts`. Roda no aparelho e é uma função pura, então na fase 3 pode virar uma chamada de API com a mesma assinatura.

Toda fórmula é uma **razão em relação à configuração de fábrica**. Por isso a configuração de fábrica reproduz `car.performance` exatamente, e isso é verificado nos 14 carros (`npm run verify:engine`).

```
hp          = hpBase × (cilindrada/base)^0.9 × (aspiração/base) × (válvulas/base)^0.3 × NOS
torque      = torqueBase × (hp/hpBase)^0.95            (a rotação do pico não muda)
peso        = pesoBase + 55 kg por litro extra + equipamento da aspiração + peças + AWD
topSpeed    = topSpeedBase × (hp/hpBase)^(1/3)         (limitada pelo arrasto, só depende de potência)
aceleração  = tempoBase × √((peso/hp)/(pesoBase/hpBase)) × câmbio × tração
consumo     = consumoBase ÷ (cilindrada^0.8 × aspiração × (peso/base)^0.3 × peças)
```

| Fator                | Valor                                                                         |
| -------------------- | ----------------------------------------------------------------------------- |
| Potência da aspiração | aspirado 1,00; supercharged 1,28; single turbo 1,40; twin turbo 1,50         |
| Peso do equipamento   | aspirado 0; supercharged +30 kg; single turbo +35 kg; twin turbo +55 kg       |
| Consumo da aspiração  | aspirado 1,00; supercharged 1,12; single turbo 1,10; twin turbo 1,18          |
| NOS                   | potência × 1,12; não altera peso nem consumo                                  |
| AWD ligado (era RWD)  | +70 kg e tempo de 0 a 100 × 0,95                                              |
| AWD desligado (era AWD) | −70 kg e tempo de 0 a 100 × 1,06                                            |
| Peças                 | cada opção do catálogo tem delta de peso e multiplicadores de aceleração e consumo (câmbio é a que mais pesa em aceleração) |

A velocidade em mph usa a mesma razão aplicada à velocidade em mph do mock. Os valores são arredondados no fim: hp, torque e velocidade inteiros, aceleração e consumo com uma casa.

---

## 6. Tab: Builds

Listagem de todas as builds criadas pelo usuário.

### 6.1 Card

Mesmo card do Catalog, mas ocupando **o dobro do espaço horizontal**.

Onde o Catalog mostra 2 por linha, Builds mostra **1 por linha** — no mesmo aparelho, na mesma resolução. O espaço extra existe pra caber mais informação da build.

O card da build exibe:

- Imagem do carro base
- Nome da build (definido pelo usuário)
- Carro base (nome + ano)
- Resultado calculado: HP, torque, top speed, acceleration, consumption
- Indicador de compatibilidade ("Compatible" ou "N warnings")

Tocar no card abre o configurador em modo edição. As builds aparecem da mais recente pra mais antiga; editar uma build não muda a data de criação.

### 6.2 Ações

- **Filtrar** builds
- **Renomear** builds (lápis no card, abre um modal)
- **Excluir** builds (lixeira no card, pede confirmação)

**Critérios de filtro** (todos opcionais e combináveis, seção 11 item 5): carro base, marca, faixa de HP e compatibilidade. Usam o mesmo menu (iOS) e o mesmo balão do app (Android e web) do Catalog.

- Carro base e marca: múltipla escolha, OU dentro do critério. As opções são só as dos carros que têm build salva.
- Faixa de HP, escolha única: Any, Under 200, 200 to 300, 300 to 400, 400 and up. Cada faixa é `[min, max)`: 300 HP cai em "300 to 400".
- Compatibilidade, escolha única: All, Compatible, With warnings.
- Entre critérios diferentes é E.

Sem nenhuma build salva, a tab mostra um estado vazio explicando como criar a primeira.

---

## 7. Tab: Assistant

**Estado:** em produção.

Chatbot que tira dúvidas do usuário sobre o mundo automotivo, usando a API gratuita do Gemini atrás de uma função no servidor.

- Para quem tem conta, chama a pessoa pelo primeiro nome (se o nome tiver várias palavras, só a primeira) quando for natural, não em toda resposta.
- Responde sobre todo o universo automotivo (veículos, specs, história, marcas, mecânica, manutenção, preparação, corridas, mercado, frota, leis de trânsito, cultura, jogos, filmes e miniaturas) e recusa o que não tem relação com veículos.
- Texto puro, no idioma da última mensagem do usuário (o idioma escolhido no app não força o da resposta). Recebe o catálogo do app como contexto e diz quando não sabe.
- Não consulta a internet. Em números que mudam com o tempo, informa o ano de referência, trata como aproximado e avisa que pode estar desatualizado.
- Limite de 30 perguntas por usuário e 500 no total por dia. Mensagens de até 2000 caracteres.
- A tela vazia avisa que as respostas vêm do Google Gemini, podem ser revisadas pelo Google, que o primeiro nome de quem tem conta também é enviado e que não se deve enviar dados pessoais.
- Sem `EXPO_PUBLIC_API_URL` e as variáveis do Supabase, responde que está offline.
- As mensagens ficam só em memória e são apagadas quando a pessoa entra ou sai da conta.

O contrato da API está em `docs/deploy.md`, seção 5.

---

## 8. Tab: Settings

- **Language** — seletor PT / EN. A escolha é salva no aparelho.
- **Theme** — três cartões com título e explicação, o escolhido marcado: Automatic (segue o aparelho), Light e Dark (forçam o esquema). A escolha é salva no aparelho.
- **About the project** — descrição do Garage64
- **About the creator** — perfil do autor
- **Links** — perfil no GitHub, perfil no LinkedIn e código-fonte

### 8.1 Conta

**A conta é opcional.** Sem entrar, a pessoa usa o app como convidado.

| Ação | Comportamento |
| --- | --- |
| Criar conta | nome (2 a 60), e-mail e senha (8 a 72). As builds feitas como convidado continuam |
| Entrar | e-mail e senha. As builds de convidado são copiadas para a conta e se juntam às dela |
| Sair | volta a um convidado novo, sem builds; o chat é limpo |
| Foto | escolher da galeria (recorte quadrado), trocar ou remover. Sem foto, as iniciais do primeiro e do último nome |
| Nome | editável |
| E-mail e senha | trocar exige a senha atual |
| Excluir conta | pede confirmação e apaga a conta, a foto e as builds |

- **Não há envio de e-mail:** o endereço não é verificado e não existe "esqueci a senha".
- A foto é pública para quem tiver o link. O perfil não aparece para outros usuários.

---

## 9. Design

**Identidade:** garagem de concessionária. Industrial, oficina, showroom.

**Cor de destaque:** amarelo — sempre. É a cor de ação, seleção e ênfase em todo o app.

**Temas:** light e dark, ambos completos. O amarelo é o destaque nos dois.

Consequência prática: nenhuma cor pode ser hardcoded em componente. Todo valor de cor sai de um objeto de tema central (`src/theme/colors.ts`), senão o toggle de tema não funciona.

**Amarelo no claro.** O amarelo de preenchimento (botões, switch, barras) é o mesmo nos dois temas. Mas o amarelo puro não tem contraste sobre branco, então o **texto e os ícones** em amarelo usam um âmbar mais escuro no tema claro (token `accentText`).

**Nativo e desenhado pelo app.** Onde o iOS tem componente próprio, o app usa o do sistema, com a animação dele: barra de abas, pilha de telas, modal da conta, folha do seletor de carro, alerta para renomear a build, interruptor, menu de filtro e controle segmentado. No Android e na web esses elementos são desenhados pelo app e animados conforme a seção 9.1. O filtro no Android e na web é um balão no canto, sob o botão do header. Conteúdo (listas de specs, textos) fica em superfície sólida; o vidro é só pra controles.

**Cards.** Os cards de carro e de build não usam vidro. Têm a superfície própria do Garage64: preenchimento em degradê sutil e borda de 1 pt em degradê (clara no canto superior esquerdo, sumindo no inferior direito), igual em todas as plataformas. A estrutura do card não pode depender do conteúdo: nome e marca em uma linha, tipo e HP sempre em linhas próprias no rodapé, e os cards de uma mesma linha da grade têm sempre a mesma altura.

**Feedback de toque.** Ao pressionar, o card clareia por inteiro e não escala. O clareado sobe e volta em 150 ms. A intensidade é bem sutil.

**Web.** Mesma barra e mesmas animações do Android. O botão de filtro vai no header como componente. Título grande e menu nativo só existem no iOS.

**Carregamento.** Enquanto algo carrega (catálogo, detalhe, configurador, builds, conta, resposta do Assistant), a tela mostra um **skeleton**: blocos no formato do conteúdo, pulsando juntos. Na web, o `index.html` já traz um skeleton enquanto o JavaScript baixa. Com o banco configurado, o catálogo da última resposta fica guardado no aparelho e aparece na hora na abertura seguinte, enquanto a resposta nova é buscada.

---

### 9.1 Animações

| Nome | Onde | Movimento | Tempo e curva |
| --- | --- | --- | --- |
| tab-enter | troca de aba | o conteúdo, sem o header, sobe 10 px enquanto aparece | 320 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| page-enter | abrir tela interna | entra da direita, a largura inteira | 320 ms, `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| page-leave | voltar | sai para a direita, com sombra `-8px 0 24px rgba(0,0,0,0.10)`; a de baixo fica parada | 320 ms, mesma curva |
| sheet-rise / sheet-backdrop | abrir folha de baixo | o painel sobe; o fundo escurece | 320 ms `cubic-bezier(0.2, 0.8, 0.2, 1)`; 280 ms ease-out |
| sheet-close | fechar folha | o painel desce e o fundo clareia juntos | 230 ms, `cubic-bezier(0.4, 0, 0.6, 1)` |
| tab-highlight | barra de abas | a pílula desliza até a aba, passa um pouco e volta | 300 ms, `cubic-bezier(0.3, 1.2, 0.4, 1)` |
| microtransições | botões, chips, opções, interruptor, toque no card | cor, posição e opacidade | 150 ms |

Com "reduzir movimento" ligado no aparelho, telas, folhas e barra não se movem.

Na web, a saída de uma tela é animada pelo botão voltar do app; o voltar do navegador troca sem animação.

A tabela vale para o que o app desenha. No iOS só a **tab-enter** (no conteúdo) e as microtransições dos elementos próprios são aplicadas; o resto é do sistema.

---

## 10. Modelo de dados

### Car (mock, somente leitura)

Fonte da verdade: `src/types/car.ts`. Os dados vivem em `src/data/carsMoch.ts`.

O `Car` **não é achatado**: são cinco grupos aninhados, e todo acesso passa pelo grupo (`car.info.model`, `car.performance.hp`, `car.specs.type`).

```
Car {
  info: {
    id: number
    brand, model: string
    year: number
    color: string
    image: string           // URL
    countryCode: string     // ISO 2 letras, ex.: "JP"
    generation: string
  }

  specs: {
    type: string            // ex.: "Sports Coupe"
    engine, engineLayout: string
    valves: number
    valvetrain: string
    displacement: number    // litros
    traction: string
    aspiration: string
    weight: number[]        // [kg, lb]
    transmission: string
    wheels: string
    steering: string
    brakes: string
  }

  performance: {
    hp: number
    torque: number[]        // [Nm, RPM]
    topSpeed: number[]      // [km/h, mph]
    acceleration: number    // 0-100 km/h, em segundos
    consumption: number     // km/L
  }

  rules: {
    allowAWD: boolean
    allowNOS: boolean
    allowedAspirations: string[]
    canChangeTraction: boolean
    maxHP: number
  }

  history: {
    curiosities: string[]
    appearances: string[]
  }
}
```

**Campos multivalor.** `weight`, `torque` e `topSpeed` são arrays de dois números, não escalares. A ordem é fixa e está anotada acima. Ler `car.performance.topSpeed` devolve um array, não um número.

### Build (criada pelo usuário)

Fonte da verdade: `src/types/build.ts`.

```
Build {
  id
  carId          → referência a Car.info.id
  name           → definido pelo usuário
  config: {
    displacement: number        // litros
    valves: number
    aspiration: "naturally-aspirated" | "supercharged" | "single-turbo" | "twin-turbo"
    transmission, wheels, steering, brakes: string   // id da opção, ou "factory"
    awd: boolean
    nos: boolean
  }
  computed       → mesma forma de Car.performance
  warnings[]     → { code, message }, avisos de compatibilidade no momento do salvamento
  createdAt      → ISO 8601
}
```

Com o Supabase configurado, as builds ficam na tabela `builds` e pertencem à conta ou, para convidados, ao usuário anônimo daquele aparelho; as que já estavam no aparelho são movidas pro banco uma vez. Sem o Supabase, ficam no AsyncStorage sob a chave versionada `garage64:builds:v1`. A leitura é defensiva nos dois casos: JSON corrompido vira lista vazia e itens inválidos são descartados, sem derrubar o app. Sem conexão com o banco, a lista aparece vazia.

**Princípio 1:** a Build guarda a **referência** ao carro, não uma cópia dos dados dele.

**Princípio 2:** `Car.specs` descreve apenas o que saiu de fábrica. Toda modificação — inclusive opções que nenhum carro tem de origem, como NOS — existe somente em `Build.config`. O configurador lê `Car.specs` para definir o valor inicial de cada controle e `Car.rules` para saber o que é permitido, mas nunca escreve no `Car`.

---

## 11. Pontos em aberto

Itens que precisam de decisão antes ou durante a construção.

1. **Fórmulas de cálculo.** Como cada spec afeta HP, torque, top speed, acceleration e consumption? Não está definido. É o coração do app e precisa ser escrito antes de codar o motor de cálculo. Resposta: ainda não comecei a estudar a arte liberal da aritmética por falta de tempo depois de ter tido uma péssima formação na escola. Então, aceito sugestões de cálculos que o agente der. **Resolvido:** modelo proposto e implementado, ver seção 5.5. Os coeficientes são uma proposta para revisão.

2. **Persistência das builds na v1.** O mock é local e somente leitura. Onde as builds salvas ficam? Memória (some ao fechar o app), AsyncStorage (persiste local) ou Supabase já na v1? Resposta: Localmente, em AsyncStorage.

3. **Autenticação.** "Builds do usuário" implica usuário. Tem login? Se sim, Supabase Auth. Se não, as builds são anônimas e locais. Resposta: anônimas e locais na v1. **Revisto depois:** contas opcionais com e-mail e senha (seção 8.1).

4. **Next.js + Supabase — sobreposição.** O Supabase já expõe API própria e o app pode consumir direto pelo SDK. Se existe backend Next.js, ele precisa de responsabilidade própria: lógica de cálculo no servidor, chaves de API protegidas, integração com o Assistant. Sem isso, é uma camada a mais sem função. Resposta: é isso mesmo. **Resolvido na fase 4:** no lugar de um projeto Next.js, uma função da Vercel no próprio repositório guarda a chave e fala com o Gemini.

5. **Critérios de filtro na tab Builds.** Por carro base? Por marca? Por faixa de HP? Por compatibilidade? Resposta: todos os critérios são opcionais e podem ser combinados.

6. **Build inválida.** Salva com aviso ou bloqueia o botão? Resposta: aviso.

7. **Imagens dos carros.** De onde vêm e sob qual licença? Projeto de portfólio público com imagens de terceiros é risco real de direito autoral. Resposta: já tem.

8. **História em prosa.** Versões anteriores desta spec previam um texto corrido de história por carro, na Car Detail. O modelo atual não tem esse campo — `history` só guarda `curiosities[]` e `appearances[]`. Manter só as listas, ou acrescentar um campo de texto e preencher os 14 carros do mock? Resposta: só as listas do mock. Não haverá campo de história em prosa.

9. **NOS não é campo de `specs`.** A seção 5.1 prevê um toggle de NOS e `rules.allowNOS` existe, mas nenhum carro tem NOS nas especificações de fábrica — o que faz sentido, já que é modificação, não item original. Confirma que opções assim vivem só na `config` da Build, nunca em `Car.specs`? Resposta: sim. `Car.specs` guarda apenas o que saiu de fábrica; modificações vivem só na `config` da Build.

10. **Campo `color`.** Existe em `info` e está preenchido nos 14 carros, mas nenhuma tela da spec o exibe. É dado morto ou entra na Car Detail? Resposta: entra na Car Detail.

11. **Distribuição.** Como alguém que não é o autor abre o app no celular? Resposta: link web mais APK Android. Consequência: a seção 12 deixou de proibir a versão web, e a web passou a ser suportada. Plano em `docs/deploy.md`.

12. **Tração contraditória nos dados.** `canChangeTraction` é `false` nos 14 carros, mas `allowAWD` é `true` no Supra (que é RWD de fábrica). Ligar AWD nele gera o aviso de mudança de tração, porque a regra mais restritiva vale. Se a intenção era permitir, `canChangeTraction` do Supra precisa virar `true`.

---

## 12. Fora de escopo

Definir o que o app **não** faz é o que impede o escopo de inchar.

- Não é rede social. Sem perfil público, sem seguir, sem curtir, sem comentar.
- Não vende nada. Sem marketplace, sem anúncio, sem checkout.
- Não tem dados reais de performance. Todos os cálculos são simulados por modelo próprio.
- Não tem edição de catálogo pelo usuário. O catálogo é fixo.
- Não tem compartilhamento de builds entre usuários.
- Não tem recursos exclusivos da web. A versão web existe só como forma de distribuição (seção 11, item 11): sem o vidro e os menus nativos do iOS.

---

## 13. Fases

**Fase 1 — v1 completa, sem backend. Feita.**
Catalog, Car Detail, Compare, Build Configurator (controles, cálculo em tempo real e validação), Builds (listagem, nomeação, filtro) e Settings (tema, about, links). É aqui que mora o aprendizado de React Native.

**Fase 2 — Persistência. Feita.**
Supabase com catálogo e builds no banco, convidado anônimo e contas opcionais.

**Fase 3 — Cálculo no servidor. Não feita.**
A decisão do ponto 4 da seção 11 justificou um backend, que hoje existe só pro Assistant.

**Fase 4 — Assistant. Feita.**

O plano de deploy está em `docs/deploy.md`.
