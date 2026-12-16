// Português dos textos que vêm do catálogo (mock e tabela cars) e das peças do configurador. A chave é o texto em inglês:
// o dado continua em inglês, porque o motor e os filtros comparam esses valores. Sem entrada, aparece o original.
export const CAR_TEXT_PT: Record<string, string> = {
  // cores
  "Red": "Vermelho",
  "White": "Branco",
  "Blue": "Azul",
  "Black": "Preto",
  "Black / Gold Stripes": "Preto / faixas douradas",
  "Neon Green": "Verde neon",
  "Light Green": "Verde claro",
  "Metallic Red": "Vermelho metálico",
  "Magmarot Red": "Vermelho Magma",
  "Orange Papaya": "Laranja papaia",

  // gerações
  "10th Gen (R34, 1999 - 2002)": "10ª geração (R34, 1999 - 2002)",
  "4th Gen (A80, 1993 - 2002)": "4ª geração (A80, 1993 - 2002)",
  "964 Gen 911 (1989 - 1994)": "911 geração 964 (1989 - 1994)",
  "1st Gen": "1ª geração",
  "5th Gen (EG chassis, 1991 - 1995)": "5ª geração (chassi EG, 1991 - 1995)",
  "3rd Gen (FD3S, 1992 - 2002": "3ª geração (FD3S, 1992 - 2002)",
  "3rd Gen M3 (E36, 1992 - 1999)": "M3 de 3ª geração (E36, 1992 - 1999)",
  "1st Gen Impreza (GC8, 1992 - 2000)": "Impreza de 1ª geração (GC8, 1992 - 2000)",
  "W126 S-Class Coupe (C126, 1981 - 1991)": "Cupê Classe S W126 (C126, 1981 - 1991)",
  "7th Gen Silvia (S15, 1999 - 2002)": "Silvia de 7ª geração (S15, 1999 - 2002)",
  "DB5 (1963 - 1965, evolution of the DB4)": "DB5 (1963 - 1965, evolução do DB4)",
  "Omega A (First Generation, 1986 - 1993)": "Omega A (primeira geração, 1986 - 1993)",
  "McLaren F1 (1992 - 1998) — F1 GTR Racing Variant": "McLaren F1 (1992 - 1998), versão de corrida F1 GTR",
  "1st Gen (A110, 1963 - 1977)": "1ª geração (A110, 1963 - 1977)",

  // tipos
  "Sports Coupe": "Cupê esportivo",
  "Muscle car": "Muscle car",
  "Hatchback": "Hatch",
  "Grand Tourer": "Gran turismo",
  "Sedan": "Sedã",
  "Race Car": "Carro de corrida",

  // motores e arquitetura
  "Mercedes-Benz M117 V8 (AMG-modified)": "Mercedes-Benz M117 V8 (modificado pela AMG)",
  "BMW S70/2 V12 (race-modified)": "BMW S70/2 V12 (preparado para corrida)",
  "I6 (Inline-6)": "I6 (6 em linha)",
  "I4 (Inline-4)": "I4 (4 em linha)",
  "F6 (Flat-6 / Boxer)": "F6 (boxer de 6)",
  "F4 (Flat-4 / Boxer)": "F4 (boxer de 4)",
  "Rotary (2-rotor)": "Rotativo (2 rotores)",

  // comando de válvulas
  "DOHC (belt-driven)": "DOHC (correia)",
  "DOHC (chain-driven)": "DOHC (corrente)",
  "SOHC (per bank), chain-driven": "SOHC (por bancada), corrente",
  "OHV (pushrod)": "OHV (varetas)",
  "DOHC VTEC, belt-driven": "DOHC VTEC, correia",
  "N/A (rotary ports)": "Não se aplica (janelas do rotativo)",
  "DOHC, Double VANOS, chain-driven": "DOHC, Double VANOS, corrente",
  "DOHC, belt-driven": "DOHC, correia",
  "SOHC, timing chain": "SOHC, corrente",
  "DOHC, timing chain, VTC (Variable Timing Control on intake)": "DOHC, corrente, VTC (comando variável na admissão)",
  "DOHC, timing chain": "DOHC, corrente",
  "OHV (pushrod), timing chain": "OHV (varetas), corrente",

  // aspiração (ficha e configurador)
  "Twin-Turbocharged (parallel)": "Biturbo (paralelo)",
  "Sequential Twin-Turbocharged": "Biturbo sequencial",
  "Naturally Aspirated": "Aspirado",
  "Single Turbocharged": "Turbo simples",
  "Single Turbocharged (ball-bearing turbo)": "Turbo simples (rolamento de esferas)",
  "Naturally aspirated": "Aspirado",
  "Supercharged": "Supercharger",
  "Single turbo": "Turbo simples",
  "Twin turbo": "Biturbo",

  // câmbio
  "6-speed manual (Getrag V160)": "Manual de 6 marchas (Getrag V160)",
  "5-speed manual (G50/10)": "Manual de 5 marchas (G50/10)",
  "4-speed manual (Toploader)": "Manual de 4 marchas (Toploader)",
  "5-speed manual": "Manual de 5 marchas",
  "6-speed manual (Getrag 420G)": "Manual de 6 marchas (Getrag 420G)",
  "5-speed manual (close-ratio, heavy-duty gearbox)": "Manual de 5 marchas (relações curtas, caixa reforçada)",
  "4-speed automatic (reinforced in AMG builds)": "Automático de 4 marchas (reforçado nas versões AMG)",
  "6-speed manual / 4-speed automatic optional": "Manual de 6 marchas / automático de 4 opcional",
  "5-speed manual (ZF) / 3-speed automatic optional": "Manual de 5 marchas (ZF) / automático de 3 opcional",
  "5-speed manual / 4-speed automatic optional": "Manual de 5 marchas / automático de 4 opcional",
  "6-speed sequential manual (straight-cut gears)": "Sequencial de 6 marchas (dentes retos)",
  "Close-ratio manual": "Manual de relações curtas",
  "Sequential gearbox": "Câmbio sequencial",
  "Dual-clutch (DCT)": "Dupla embreagem (DCT)",

  // rodas
  "18 inch OEM forged alloys (Front 9J / Rear 9J)": "Liga forjada original aro 18 (diant. 9J / tras. 9J)",
  "17 inch OEM alloy (Front 8J / Rear 9J)": "Liga original aro 17 (diant. 8J / tras. 9J)",
  "18 inch magnesium Speedline (Front 9J / Rear 11J)": "Speedline de magnésio aro 18 (diant. 9J / tras. 11J)",
  "15 inch steel or styled steel wheels": "Aço aro 15, lisas ou estilizadas",
  "15 inch OEM alloy (Front 6J / Rear 6J)": "Liga original aro 15 (diant. 6J / tras. 6J)",
  "17 inch OEM alloy (Front 8J / Rear 8.5J)": "Liga original aro 17 (diant. 8J / tras. 8,5J)",
  "17 inch OEM forged alloy (Front ~7.5J / Rear ~8.5J)": "Liga forjada original aro 17 (diant. ~7,5J / tras. ~8,5J)",
  "17 inch forged BBS (Front ~8J / Rear ~8J)": "BBS forjada aro 17 (diant. ~8J / tras. ~8J)",
  "17 AMG Aero / Monoblock alloys": "Liga AMG Aero / Monoblock aro 17",
  "17 inch OEM alloy (Front ~7.5J / Rear ~8J)": "Liga original aro 17 (diant. ~7,5J / tras. ~8J)",
  "15 chrome wire wheels (knock-off hubs)": "Raiadas cromadas aro 15 (cubo rápido)",
  "16 inch OEM alloy": "Liga original aro 16",
  "18 inch center-lock racing wheels": "Rodas de corrida aro 18 com porca central",
  "13 inch alloy wheels": "Liga aro 13",
  "Lightweight forged alloys": "Liga forjada leve",
  "Magnesium racing wheels": "Rodas de corrida em magnésio",

  // direção
  "Hydraulic rack-and-pinion steering": "Pinhão e cremalheira hidráulica",
  "Manual rack-and-pinion (no power steering)": "Pinhão e cremalheira mecânica (sem assistência)",
  "Recirculating ball steering (power-assisted optional)": "Esferas recirculantes (assistência opcional)",
  "Rack-and-pinion steering (manual or hydraulic assist depending on spec)": "Pinhão e cremalheira (mecânica ou hidráulica, conforme a versão)",
  "Rack-and-pinion, hydraulic": "Pinhão e cremalheira, hidráulica",
  "Recirculating ball steering with hydraulic power assist": "Esferas recirculantes com assistência hidráulica",
  "Recirculating ball steering": "Esferas recirculantes",
  "Unassisted rack-and-pinion steering": "Pinhão e cremalheira sem assistência",
  "Rack-and-pinion steering (unassisted)": "Pinhão e cremalheira (sem assistência)",
  "Quick-ratio rack": "Caixa de direção rápida",
  "Electric power assist": "Assistência elétrica",

  // freios
  "Brembo ventilated discs (4-piston front / 2-piston rear)": "Discos ventilados Brembo (4 pistões diant. / 2 tras.)",
  "Ventilated disc brakes (4-piston front / 2-piston rear)": "Discos ventilados (4 pistões diant. / 2 tras.)",
  "Ventilated discs (Big Red 4-piston calipers, derived from 964 Turbo)": "Discos ventilados (pinças Big Red de 4 pistões, derivadas do 964 Turbo)",
  "Front disc / rear drum (power brakes optional)": "Disco na frente / tambor atrás (servo-freio opcional)",
  "Front ventilated discs / rear solid discs": "Discos ventilados na frente / sólidos atrás",
  "Ventilated discs (4-piston front / 2-piston rear)": "Discos ventilados (4 pistões diant. / 2 tras.)",
  "Ventilated discs front and rear with ABS": "Discos ventilados nas quatro rodas com ABS",
  "Ventilated discs with 4-piston front / 2-piston rear calipers": "Discos ventilados com pinças de 4 pistões diant. / 2 tras.",
  "Ventilated disc brakes with ABS": "Discos ventilados com ABS",
  "Ventilated discs (4-piston front / 2-piston rear on Spec-R)": "Discos ventilados (4 pistões diant. / 2 tras. no Spec-R)",
  "Servo-assisted disc brakes front and rear (Girling)": "Discos nas quatro rodas com servo (Girling)",
  "Ventilated front discs / solid rear discs with ABS": "Discos ventilados na frente / sólidos atrás, com ABS",
  "Carbon fiber ventilated racing discs": "Discos de corrida ventilados em fibra de carbono",
  "Disc brakes front / rear (early versions had rear discs replacing older drums)": "Discos na frente e atrás (os discos traseiros substituíram os antigos tambores)",
  "Big brake kit": "Kit de freios maiores",
  "Carbon-ceramic discs": "Discos de carbono-cerâmica",

  // curiosidades
  "Known as 'Godzilla', the R34 introduced the famous Multi-Function Display (MFD) developed with assistance from engineers connected to Polyphony Digital, showing real-time engine and driving telemetry.":
    "Apelidado de 'Godzilla', o R34 estreou o famoso Multi-Function Display (MFD), desenvolvido com ajuda de engenheiros ligados à Polyphony Digital, que mostra a telemetria do motor e da condução em tempo real.",
  "ATTESA E-TS AWD normally sends most power to the rear, behaving like an RWD car until slip is detected.":
    "A tração ATTESA E-TS manda a maior parte da força para trás e se comporta como um carro de tração traseira até detectar perda de aderência.",
  "Despite the official 280 PS limit from Japan's “gentlemen's agreement,” real output is widely believed to be higher.":
    "Apesar do limite oficial de 280 PS do “acordo de cavalheiros” japonês, acredita-se amplamente que a potência real era maior.",
  "The RB26 is known for its iron block strength and ability to handle extreme boost levels.":
    "O RB26 é conhecido pelo bloco de ferro resistente, que aguenta pressões de turbo extremas.",
  "The 2JZ-GTE became one of the most respected performance engines ever due to its closed-deck iron block and massively overbuilt internals.":
    "O 2JZ-GTE virou um dos motores de alto desempenho mais respeitados da história, pelo bloco de ferro fechado e pelos internos superdimensionados.",
  "Sequential twin turbos deliver strong low-end torque while maintaining top-end power.":
    "Os dois turbos sequenciais entregam torque forte em baixa rotação sem perder potência em alta.",
  "The A80 Supra emphasized aerodynamic efficiency, featuring a very low drag coefficient (~0.31).":
    "O Supra A80 priorizou a aerodinâmica, com coeficiente de arrasto muito baixo (~0,31).",
  "Official horsepower was capped by Japan's 280 PS agreement, but real output is widely believed to exceed that figure.":
    "A potência oficial era limitada pelo acordo japonês de 280 PS, mas acredita-se amplamente que a real passava disso.",
  "Built primarily for homologation, with roughly 90-100 units produced, making it one of the rarest air-cooled 911 variants.":
    "Feito principalmente para homologação, com cerca de 90 a 100 unidades, é uma das versões mais raras do 911 refrigerado a ar.",
  "Features seam-welded chassis reinforcement, thinner glass, aluminum panels, and minimal sound insulation.":
    "Tem chassi reforçado com solda contínua, vidros mais finos, painéis de alumínio e isolamento acústico mínimo.",
  "Uses a race-derived version of the M64 engine, closely related to the Carrera Cup competition motor.":
    "Usa uma versão do motor M64 derivada das pistas, parente próxima do motor da Carrera Cup.",
  "Deletes most comfort equipment, including rear seats and power steering, emphasizing driver skill and mechanical feedback.":
    "Dispensa quase todo o conforto, inclusive bancos traseiros e direção assistida, priorizando a habilidade do piloto e a resposta mecânica.",
  "The 1967 Mustang Shelby GT-500 is essentially the peak of human evolution, it's the only machine capable of making a grown man weep with joy while simultaneously making his insurance agent weep in terror. If God had a mid-life crisis, he wouldn't buy a Porsche, he'd buy a 1967 Shelby, just to prove he still has better taste than the rest of us.":
    "O Mustang Shelby GT-500 1967 é basicamente o auge da evolução humana: a única máquina capaz de fazer um homem feito chorar de alegria enquanto o corretor de seguros dele chora de pavor. Se Deus tivesse uma crise de meia-idade, não compraria um Porsche, compraria um Shelby 1967, só para provar que ainda tem mais bom gosto que o resto de nós.",
  "The 1967 Shelby GT-500 is the automotive equivalent of dropping a live grenade into a library, it makes everything else look painfully boring, slow, and overly engineered, proving that human beings peaked in 1967 and have just been adjusting fuel injection ever since.":
    "O Shelby GT-500 1967 é o equivalente automotivo de jogar uma granada numa biblioteca: faz todo o resto parecer chato, lento e complicado demais, provando que a humanidade atingiu o auge em 1967 e desde então só vem ajustando injeção eletrônica.",
  "The 1967 Shelby GT-500 is essentially what happens when God decides to apologize for the existence of the minivan. It is less of a car and more of a geological event fueled by gasoline and the sheer audacity of Carroll Shelby. Driving one isn't a commute, it's a high-stakes negotiation with physics where the exhaust note does all the talking and your neighbors do all the crying. It is, quite frankly, the peak of human achievement—everything we've invented since, from the internet to sliced bread, has just been a desperate attempt to distract ourselves from the fact that we'll never top this.":
    "O Shelby GT-500 1967 é o que acontece quando Deus resolve pedir desculpas pela existência da minivan. É menos um carro e mais um evento geológico movido a gasolina e à pura ousadia de Carroll Shelby. Dirigir um não é ir ao trabalho, é uma negociação arriscada com a física, em que o escapamento fala e os vizinhos choram. É, sinceramente, o auge da humanidade: tudo o que inventamos depois, da internet ao pão de forma fatiado, foi só uma tentativa desesperada de esquecer que nunca vamos superar isso.",
  "The EG6 SiR was one of the first compact cars to deliver 100+ hp per liter naturally aspirated, a major engineering milestone in the early 1990s.":
    "O EG6 SiR foi um dos primeiros compactos aspirados a passar de 100 hp por litro, um grande marco de engenharia no início dos anos 1990.",
  "Featured factory VTEC, allowing a high redline near 8,200 rpm — unusually high for its era.":
    "Saía de fábrica com VTEC, que permitia girar até cerca de 8.200 rpm, algo incomum na época.",
  "Double-wishbone suspension on all four corners gave it handling superior to many larger sports cars.":
    "A suspensão de braços duplos nas quatro rodas dava a ele um comportamento melhor que o de muitos esportivos maiores.",
  "Extremely popular in Japanese street racing culture and later became a global tuning icon.":
    "Muito popular nos rachas de rua japoneses, depois virou ícone mundial da preparação.",
  "The RX-7 FD was the first mass-produced car to use a sequential twin-turbo system on a rotary engine.":
    "O RX-7 FD foi o primeiro carro de produção em série a usar dois turbos sequenciais num motor rotativo.",
  "Known for near 50:50 weight distribution and extremely low polar moment, producing legendary steering precision.":
    "Conhecido pela distribuição de peso quase 50:50 e pelo momento polar muito baixo, que dão uma precisão de direção lendária.",
  "Rotary engines are compact and rev smoothly but demand strict maintenance (oil metering, cooling, apex seals).":
    "Motores rotativos são compactos e giram com suavidade, mas exigem manutenção rigorosa (dosagem de óleo, arrefecimento, apex seals).",
  "The 1999 models belong to the final evolution of the FD, benefiting from chassis and reliability refinements.":
    "Os modelos de 1999 são a última evolução do FD, com refinamentos de chassi e de confiabilidade.",
  "The European-spec M3 used individual throttle bodies and advanced variable valve timing (Double VANOS), making it one of the most technologically sophisticated NA engines of the 1990s.":
    "O M3 europeu usava borboletas individuais e comando variável avançado (Double VANOS), um dos motores aspirados mais sofisticados dos anos 1990.",
  "Redline approaches 8,000 rpm, unusually high for a 3.2L engine of its era.":
    "O corte fica perto de 8.000 rpm, muito alto para um motor 3.2 da época.",
  "Often praised for having one of the best handling balances ever engineered in a road car.":
    "É frequentemente elogiado por ter um dos melhores equilíbrios dinâmicos já feitos num carro de rua.",
  "The US-market M3 differed significantly, using the less powerful S52 engine (~240 hp).":
    "O M3 vendido nos Estados Unidos era bem diferente, com o motor S52, menos potente (~240 hp).",
  "Built to celebrate Subaru's third consecutive World Rally Championship manufacturers' title and the brand's 40th anniversary.":
    "Feito para comemorar o terceiro título seguido de construtores da Subaru no Mundial de Rally e os 40 anos da marca.",
  "Production was extremely limited: 400 units for Japan, plus small numbers for export markets, making it one of the rarest Imprezas ever made.":
    "A produção foi muito limitada: 400 unidades para o Japão e poucas para exportação, um dos Impreza mais raros já feitos.",
  "Features widened fenders, unique suspension tuning by Subaru Tecnica International (STI), and a shorter wheelbase feel due to aggressive geometry.":
    "Tem para-lamas alargados, acerto de suspensão exclusivo da Subaru Tecnica International (STI) e uma sensação de entre-eixos curto pela geometria agressiva.",
  "The 2.2L engine was chosen for improved torque and rally durability rather than peak horsepower.":
    "O motor 2.2 foi escolhido pelo torque e pela durabilidade no rally, não pela potência máxima.",
  "Before Mercedes officially acquired AMG (merger began in the early 1990s), AMG operated as an independent tuner, meaning each car could differ significantly.":
    "Antes de a Mercedes comprar a AMG (a fusão começou no início dos anos 1990), a AMG era uma preparadora independente, então cada carro podia ser bem diferente.",
  "The 560 SEC AMG became famous for combining S-Class luxury with supercar-level speed, something rare in the late 1980s.":
    "O 560 SEC AMG ficou famoso por unir o luxo do Classe S a velocidade de superesportivo, algo raro no fim dos anos 1980.",
  "Known for aggressive widebody kits, deeper air dams, performance cams, ported heads, and custom interiors.":
    "Conhecido pelos kits widebody agressivos, spoilers dianteiros mais baixos, comandos de competição, cabeçotes retrabalhados e interiores personalizados.",
  "Nicknamed by enthusiasts as one of the original 'autobahn missiles.'":
    "Os entusiastas o chamam de um dos primeiros 'mísseis de autobahn'.",
  "The Spec-R received a ball-bearing turbocharger, improving spool time and throttle response compared to earlier SR20DET versions.":
    "O Spec-R recebeu turbo com rolamento de esferas, que enche mais rápido e responde melhor que o das versões anteriores do SR20DET.",
  "Featured a helical limited-slip differential, greatly enhancing traction during spirited driving.":
    "Tinha diferencial autoblocante helicoidal, que melhora muito a tração em condução esportiva.",
  "One of the lightest Japanese turbo sports coupes of its era, contributing to excellent handling balance.":
    "Um dos cupês turbo japoneses mais leves da época, o que ajuda no ótimo equilíbrio.",
  "Production ended in 2002, marking the final Silvia, as Nissan never produced a direct successor.":
    "A produção acabou em 2002 e foi o último Silvia, pois a Nissan nunca fez um sucessor direto.",
  "The DB5 introduced several luxury features uncommon in the early 1960s, including power windows, reclining seats, and optional air conditioning.":
    "O DB5 trouxe itens de luxo incomuns no início dos anos 1960, como vidros elétricos, bancos reclináveis e ar-condicionado opcional.",
  "Built using a lightweight Superleggera (Italian for “super light”) body construction method by Carrozzeria Touring.":
    "A carroceria usa o método leve Superleggera (“superleve” em italiano) da Carrozzeria Touring.",
  "Considered one of the most beautiful grand tourers ever designed, blending performance with handcrafted luxury.":
    "Considerado um dos gran turismos mais bonitos já desenhados, unindo desempenho e luxo artesanal.",
  "Only about 1,059 units were produced, enhancing its collector value.":
    "Só cerca de 1.059 unidades foram feitas, o que aumenta o valor para colecionadores.",
  "The Omega 3000 served as Opel's flagship performance sedan before the arrival of the Lotus Omega, which pushed the platform into true supercar territory.":
    "O Omega 3000 foi o sedã esportivo topo de linha da Opel antes do Lotus Omega, que levou a plataforma ao nível de superesportivo.",
  "Known for combining German executive comfort with strong autobahn performance.":
    "Conhecido por unir o conforto executivo alemão a um ótimo desempenho na autobahn.",
  "Aerodynamic design helped achieve a relatively low drag coefficient for its class (~0.28-0.30 depending on trim).":
    "O desenho aerodinâmico deu a ele um coeficiente de arrasto baixo para a categoria (~0,28 a 0,30, conforme a versão).",
  "Widely used in European highway patrol fleets due to its high-speed stability.":
    "Muito usado por polícias rodoviárias europeias pela estabilidade em alta velocidade.",
  "Developed when McLaren was persuaded to race the F1 despite it originally being designed purely as a road car.":
    "Surgiu quando a McLaren foi convencida a levar o F1 às pistas, embora ele tivesse sido projetado só como carro de rua.",
  "Won the 1995 24 Hours of Le Mans overall, an extraordinary achievement for a car derived from a production vehicle.":
    "Venceu as 24 Horas de Le Mans de 1995 no geral, um feito extraordinário para um carro derivado de produção.",
  "Features a full carbon-fiber monocoque — revolutionary for the early 1990s.":
    "Tem monocoque todo em fibra de carbono, revolucionário no início dos anos 1990.",
  "The cockpit maintains the legendary central driving position, improving weight distribution and visibility.":
    "O cockpit mantém a lendária posição central de pilotagem, que melhora a distribuição de peso e a visibilidade.",
  "Aerodynamic bodywork, massive cooling ducts, and stripped interior transformed the road-going F1 into a dominant endurance machine.":
    "Carroceria aerodinâmica, grandes dutos de arrefecimento e interior depenado transformaram o F1 de rua numa máquina dominante de endurance.",
  "Built with a fiberglass body, drastically reducing weight and giving the car an exceptional power-to-weight ratio for the 1960s.":
    "A carroceria de fibra de vidro reduz muito o peso e dá uma relação peso-potência excepcional para os anos 1960.",
  "Rear-engine layout provided excellent traction on loose rally surfaces but required skilled driving due to lift-off oversteer tendencies.":
    "O motor traseiro dava ótima tração em pisos soltos de rally, mas exigia habilidade por causa da tendência a sair de traseira ao aliviar o acelerador.",
  "The A110 helped establish Alpine as a serious motorsport manufacturer before Renault fully integrated the brand.":
    "O A110 firmou a Alpine como fabricante séria de competição antes de a Renault incorporar a marca de vez.",
  "Its engineering philosophy prioritized agility over raw horsepower.":
    "A filosofia do projeto priorizava agilidade em vez de potência bruta.",

  // aparições
  "2 Fast 2 Furious (driven by Brian O'Conner)": "+Velozes +Furiosos (guiado por Brian O'Conner)",
  "The Fast and the Furious (2001), as Brian O'Conner's orange Supra.": "Velozes e Furiosos (2001), o Supra laranja de Brian O'Conner.",
  "Not a mainstream car, but highly respected in collector auctions": "Não é um carro popular, mas é muito respeitado em leilões de colecionadores",
  "Appears in high-end simulators and racing titles such as Gran Turismo": "Aparece em simuladores e jogos de corrida como Gran Turismo",
  "Frequently featured in classic car media and American muscle documentaries.": "Presença frequente em mídias de clássicos e documentários sobre muscle cars.",
  "Appears across numerous racing games including Gran Turismo and Forza.": "Aparece em vários jogos de corrida, como Gran Turismo e Forza.",
  "The Shelby Mustang line became one of the strongest symbols of the 1960s muscle car era.": "A linha Shelby Mustang virou um dos maiores símbolos da era dos muscle cars dos anos 1960.",
  "The Fast and the Furious: Tokyo Drift (Han's RX-7)": "Velozes e Furiosos: Desafio em Tóquio (o RX-7 do Han)",
  "Driven by inspiration from Colin McRae.": "Inspirado pela pilotagem de Colin McRae.",
  "Seen in classic car events and collector auctions due to its rarity.": "Visto em encontros de clássicos e leilões, pela raridade.",
  "Extremely popular in drifting culture": "Muito popular na cultura do drift",
  "Goldfinger (1964), James Bond's car": "007 contra Goldfinger (1964), o carro de James Bond",
  "Thunderball": "007 contra a Chantagem Atômica",
  "GoldenEye": "007 contra GoldenEye",
  "Skyfall": "007: Operação Skyfall",
  "No Time to Die": "007: Sem Tempo para Morrer",
  "Not popular in mainstrean": "Pouco presente na cultura popular",
  "Legendary status in motorsport history, especially tied to the 24 Hours of Le Mans.": "Lendário na história do automobilismo, sobretudo pelas 24 Horas de Le Mans.",
  "Inaugural World Rally Championship (1973)": "Primeiro Campeonato Mundial de Rally (1973)",
};
