# Mindfulness-IBE: falas para gravar

Arquivo gerado por `scripts/gerar_falas_mindfulness.js` a partir de `protocolo.json` (protocolo v2.1). Não edite à mão: mude o texto no protocolo e gere de novo.

São as falas que o aplicativo lê em voz alta hoje, com a voz do aparelho. Cada fala é lida uma vez, no início do passo; o restante do passo é silêncio, com um sino na troca.

- **Total:** 81 falas, cerca de 2599 palavras (por volta de 20 min de áudio em ritmo calmo).
- **Código:** identifica a fala e pode ser o nome do arquivo de áudio (por exemplo, `s1-padrao-ancora-som.mp3`).
- **Passo de m:ss:** duração do passo em que a fala toca. A gravação precisa caber com folga nesse tempo.
- Falas iguais em mais de um dia, âncora ou ramo aparecem uma vez só.
- O aplicativo fala o nome do passo antes da instrução; ele está incluído em cada fala.

## Falas gerais

**`geral-fechamento`** · ao terminar o último passo de qualquer sessão

> Agora a nota de desconforto e o registro.

## Falas montadas na hora

Estas dependem do dia, da nota ou de um texto digitado pela pessoa. Com áudio gravado, cada variação vira um arquivo; as da prática livre continuam com a voz do aparelho.

- **Semana 3, ramo TRAUMA-INFORMADO, "Aproximação gradual da respiração"**, antes do dia 4 (uma gravação para cada dia, de 1 a 3):
  > Aproximação gradual da respiração. Hoje é o dia [1, 2 ou 3] de prática. A aproximação começa no dia 4: neste minuto, continue na âncora externa.
- **O mesmo passo**, quando a nota está acima de 3:
  > Aproximação gradual da respiração. Sua nota está acima de 3: neste minuto, continue na âncora externa.
- **Semana 5, ramo TRAUMA-INFORMADO, "Escaneamento gradual"**: depois da fala do passo, uma destas três frases:
  > Tronco e rosto entram apenas se a nota estiver em 3 ou menos durante toda a prática.

  > Hoje tronco e rosto ficam de fora: registre a nota para avaliar.

  > Hoje tronco e rosto ficam de fora: a nota passou de 3 nesta prática.
- **Prática livre e retomada** (o nome e a duração são escolhidos pela pessoa):
  > [Nome da prática]. Prática de [N] min. Quando perceber que se distraiu, note e volte com gentileza.

## Semana 1: Estabilização com âncoras externas e psicoeducação

### Ramo PADRÃO

**`s1-padrao-postura-som-e-tato-externo`** · passo de 1:00 · âncora som; âncora tato externo

> Postura. Sentado, com apoio, pés no chão, mãos descansadas. Olhos abertos, com olhar suave num ponto a 1,5 ou 2 metros, ou fechados se você se sentir seguro.

**`s1-padrao-ancora-som`** · passo de 2:00 · âncora som

> Âncora de hoje: som. Leve a atenção para os sons do ambiente, os de perto e os de longe. Apenas ouça, sem nomear de onde vêm e sem julgar se são agradáveis ou não.

**`s1-padrao-sustentacao-som`** · passo de 6:00 · âncora som

> Sustentação. Continue ouvindo os sons do ambiente. Quando perceber que se distraiu, diga mentalmente "distraí" e volte a ouvir, com gentileza.

**`s1-padrao-psicoeducacao`** · passo de 2:00

> Psicoeducação. Observe como a mente tende a divagar. Isso é normal e não é falha: o treino é justamente voltar.

**`s1-padrao-fechamento`** · passo de 1:00

> Fechamento. Três respirações naturais, sem controlar o ritmo. Compare como está agora com o início.

**`s1-padrao-curta-som`** · passo de 5:00 · âncora som, sessão curta

> Sessão encurtada: som. Sessão de 5 minutos, de olhos abertos. Leve a atenção para os sons do ambiente, os de perto e os de longe. Apenas ouça, sem nomear de onde vêm e sem julgar se são agradáveis ou não. Quando perceber que se distraiu, diga mentalmente "distraí" e volte com gentileza.

**`s1-padrao-postura-visao`** · passo de 1:00 · âncora visão

> Postura. Sentado, com apoio, pés no chão, mãos descansadas. Hoje os olhos ficam abertos, com olhar suave.

**`s1-padrao-ancora-visao`** · passo de 2:00 · âncora visão

> Âncora de hoje: visão. Pouse o olhar, de forma suave, no objeto neutro que você escolheu: uma pedra, um ponto na parede ou uma vela apagada. Apenas veja o objeto, sem analisar nem julgar.

**`s1-padrao-sustentacao-visao`** · passo de 6:00 · âncora visão

> Sustentação. Mantenha o olhar suave no objeto. Quando perceber que se distraiu, diga mentalmente "distraí" e volte a olhar, com gentileza.

**`s1-padrao-curta-visao`** · passo de 5:00 · âncora visão, sessão curta

> Sessão encurtada: visão. Sessão de 5 minutos, de olhos abertos. Pouse o olhar, de forma suave, no objeto neutro que você escolheu: uma pedra, um ponto na parede ou uma vela apagada. Apenas veja o objeto, sem analisar nem julgar. Quando perceber que se distraiu, diga mentalmente "distraí" e volte com gentileza.

**`s1-padrao-ancora-tato-externo`** · passo de 2:00 · âncora tato externo

> Âncora de hoje: tato externo. Escolha um ponto de contato: os pés tocando o chão, as mãos sobre as coxas ou o corpo apoiado na cadeira. Sinta o contato nesse ponto. Fique no que toca o corpo por fora, não em sensações internas, como o ar nas narinas.

**`s1-padrao-sustentacao-tato-externo`** · passo de 6:00 · âncora tato externo

> Sustentação. Mantenha a atenção no ponto de contato. Quando perceber que se distraiu, diga mentalmente "distraí" e volte ao contato, com gentileza.

**`s1-padrao-curta-tato-externo`** · passo de 5:00 · âncora tato externo, sessão curta

> Sessão encurtada: tato externo. Sessão de 5 minutos, de olhos abertos. Escolha um ponto de contato: os pés tocando o chão, as mãos sobre as coxas ou o corpo apoiado na cadeira. Sinta o contato nesse ponto. Fique no que toca o corpo por fora, não em sensações internas, como o ar nas narinas. Quando perceber que se distraiu, diga mentalmente "distraí" e volte com gentileza.


### Ramo TRAUMA-INFORMADO

Mesmas falas do ramo PADRÃO.

## Semana 2: Respiração lenta ritmada e regulação autonômica

### Ramo PADRÃO

**`s2-padrao-postura`** · passo de 1:00

> Postura. Sentado, com uma mão sobre o abdômen, apenas para sentir o movimento.

**`s2-padrao-calibracao`** · passo de 2:00

> Calibração. 5 respirações naturais; depois comece a contar 5-5 ou 4-6, internamente ou com um aplicativo ou metrônomo que marque o ritmo.

**`s2-padrao-manutencao`** · passo de 10:00

> Manutenção. Mantenha o ritmo. Se a mente divagar, volte à contagem. Se houver desconforto no peito, diminua o volume e mantenha o ritmo.

**`s2-padrao-retorno`** · passo de 2:00

> Retorno. Solte o padrão, respire naturalmente e note o estado do corpo.


### Ramo TRAUMA-INFORMADO

**`s2-trauma-ancora-externa`** · passo de 2:00

> Âncora externa. Olhos abertos, atenção nos sons do ambiente, como na Semana 1. Anote a nota de desconforto.

**`s2-trauma-natural`** · passo de 1:00

> Respiração natural, olhos abertos. Sem mudar nada, apenas olhe para o guia visual (por exemplo, um círculo que cresce e diminui num aplicativo) ou ouça o metrônomo.

**`s2-trauma-ritmo-guiado-curto`** · passo de 3:00 · dias 1 e 2

> Ritmo guiado. Acompanhe o guia em 4-6, com volume pequeno. A atenção fica no guia que você vê ou ouve. Mãos sobre as coxas ou nos braços da cadeira, não sobre o abdômen. Nos dias 1 e 2, faça só 3 min e complete com a âncora sonora.

**`s2-trauma-ancora-sonora`** · passo de 3:00 · dias 1 e 2

> Âncora sonora. Nos dias 1 e 2, faça só 3 min e complete com a âncora sonora.

**`s2-trauma-volta-ancora`** · passo de 3:00

> Volta à âncora externa. Solte o ritmo, volte aos sons ou ao contato dos pés com o chão. Anote a nota de desconforto.

**`s2-trauma-ritmo-guiado`** · passo de 6:00 · dias 3 a 7

> Ritmo guiado. Acompanhe o guia em 4-6, com volume pequeno. A atenção fica no guia que você vê ou ouve. Mãos sobre as coxas ou nos braços da cadeira, não sobre o abdômen. Nos dias 1 e 2, faça só 3 min e complete com a âncora sonora.


## Semana 3: Atenção focada: sustentar, perceber a distração e voltar

### Ramo PADRÃO

**`s3-padrao-chegada`** · passo de 2:00

> Chegada. Sente-se, note os pontos de apoio do corpo e os sons do ambiente.

**`s3-padrao-nucleo`** · passo de 12:00

> Núcleo de atenção focada. Atenção na respiração como ela é, sem mudar o ritmo. Escolha um único ponto e mantenha-o até o fim: (a) o ar passando pelas narinas ou (b) o movimento do abdômen subindo e descendo.


### Ramo TRAUMA-INFORMADO

**`s3-trauma-chegada`** · passo de 1:00

> Chegada. Olhos abertos, pés no chão. Anote a nota de desconforto.

**`s3-trauma-ancora-externa`** · passo de 8:00

> Atenção focada em âncora externa. Escolha uma âncora única e estável: um som contínuo (ventilador, metrônomo baixo) ou o contato das mãos com um objeto de textura (uma pedra, um tecido). Mesmo ciclo do ramo padrão: sustentar, perceber "distraí", voltar.

**`s3-trauma-aproximacao`** · passo de 1:00

> Aproximação gradual da respiração. Mantenha os olhos abertos e note o movimento da respiração pelas mãos apoiadas na barriga, como se fosse um movimento de fora. Se a nota subir, volte à âncora externa.


## Semana 4: Descentramento e desfusão: observar pensamentos como eventos mentais

### Ramo PADRÃO

**`s4-padrao-chegada`** · passo de 2:00

> Chegada. Respiração natural, atenção focada como na Semana 3.

**`s4-padrao-tela`** · passo de 14:00

> Tela de cinema. Imagine uma tela neutra à sua frente. Quando surgir um pensamento, coloque-o na tela com a frase "estou tendo o pensamento de que...". O pensamento aparece na tela; você é quem assiste. Ele passa, outro virá, e você continua aí. Se ficar muito tempo sem pensamentos, volte à respiração até o próximo aparecer.


### Ramo TRAUMA-INFORMADO

**`s4-trauma-chegada`** · passo de 2:00

> Chegada. Olhos abertos, atenção nos sons. Anote a nota de desconforto.

**`s4-trauma-papel`** · passo de 7:00

> Pensamentos no papel. Volte aos sons. Quando surgir um pensamento, escreva no papel, em poucas palavras, "estou tendo o pensamento de que..." e coloque o papel sobre a mesa, um pouco afastado. Volte aos sons. Se surgir uma lembrança traumática, não escreva detalhes: escreva só "lembrança difícil", afaste o papel e volte à âncora.

**`s4-trauma-olhar`** · passo de 1:00

> Olhar os papéis. Olhe para os papéis sobre a mesa. Note que são pensamentos escritos, ali fora, e que você está aqui, olhando para eles.

**`s4-trauma-fechamento`** · passo de 2:00

> Fechamento. Pés no chão, sons do ambiente. Anote a nota de desconforto. Os papéis podem ir para o lixo ou ser guardados, como preferir.


## Semana 5: Escaneamento corporal e monitoramento aberto

### Ramo PADRÃO

**`s5-padrao-chegada`** · passo de 2:00

> Chegada. Respiração natural, atenção focada breve.

**`s5-padrao-escaneamento`** · passo de 8:00

> Escaneamento corporal. Dos pés ao topo da cabeça, cerca de 30 segundos por região. Note as sensações como informação neutra ("pressão na panturrilha direita"), sem rotular como dor ou tensão. Se uma região trouxer desconforto igual ou acima de 6, abra os olhos, volte à respiração por alguns ciclos e siga para a região seguinte, sem insistir.

**`s5-padrao-camada1`** · passo de 1:00

> Abertura do campo, camada 1. Respiração e sons

**`s5-padrao-camada2`** · passo de 2:00

> Abertura do campo, camada 2. Acrescente as sensações do corpo, sem escolher

**`s5-padrao-camada3`** · passo de 2:00

> Abertura do campo, camada 3. Acrescente os pensamentos, como eventos que passam

**`s5-padrao-camada4`** · passo de 4:00

> Abertura do campo, camada 4. Atenção sem escolha, em que tudo o que surgir é o objeto.

**`s5-padrao-fechamento`** · passo de 1:00

> Fechamento. Estreite a atenção de volta a algumas respirações naturais.


### Ramo TRAUMA-INFORMADO

**`s5-trauma-chegada`** · passo de 2:00

> Chegada. Olhos abertos, sons do ambiente. Anote a nota de desconforto.

**`s5-trauma-escaneamento`** · passo de 5:00 · dias 1 a 3

> Escaneamento gradual. Sempre de olhos abertos: dias 1 a 3, só as regiões de contato com o exterior: pés no chão, mãos, costas na cadeira. Se uma região incomodar, volte aos pés no chão.

**`s5-trauma-camada1`** · passo de 2:00

> Abertura em camadas, camada 1. Sons

**`s5-trauma-camada2`** · passo de 2:00

> Abertura em camadas, camada 2. Sons e contato do corpo com a cadeira e o chão

**`s5-trauma-camada3`** · passo de 3:00

> Abertura em camadas, camada 3. Acrescente pensamentos como eventos que passam. A atenção totalmente sem escolha é opcional e só deve ser feita se não houver sinais de desligamento ou estranheza.

**`s5-trauma-fechamento`** · passo de 2:00

> Fechamento. Volte à âncora externa. Anote a nota de desconforto.

**`s5-trauma-escaneamento-dias-4-a-7`** · passo de 5:00 · dias 4 a 7

> Escaneamento gradual. Sempre de olhos abertos: dias 4 a 6, acrescente pernas e braços. Se uma região incomodar, volte aos pés no chão.


## Semana 6: Aceitação: surfar a emoção

### Ramo PADRÃO

**`s6-padrao-chegada`** · passo de 2:00

> Chegada. Respiração natural.

**`s6-padrao-escolha`** · passo de 2:00

> Escolha da emoção. Pergunte-se "que emoção difícil está mais presente hoje?" e escolha uma. Se nenhuma estiver presente, lembre uma situação levemente desconfortável, nunca traumática.

**`s6-padrao-fase1`** · passo de 3:00

> Surfar a emoção, fase 1. Localize a emoção como sensação no corpo e descreva onde e como é (pressão, calor, vazio)

**`s6-padrao-fase2`** · passo de 4:00

> Surfar a emoção, fase 2. Fique com a sensação, respirando naturalmente, sem expulsar nem alimentar

**`s6-padrao-fase3`** · passo de 4:00

> Surfar a emoção, fase 3. Note o movimento: a sensação muda de intensidade, de lugar e de qualidade

**`s6-padrao-fase4`** · passo de 3:00

> Surfar a emoção, fase 4. Note como ela sobe e desce, como ondas, sem precisar contar.

**`s6-padrao-autocompaixao`** · passo de 2:00

> Autocompaixão. Um gesto de cuidado (mão no peito, mão no braço ou as mãos juntas, o que for mais confortável) e frases como "isto é difícil", "dificuldade faz parte da vida", "posso ser gentil comigo agora".


### Ramo TRAUMA-INFORMADO

**`s6-trauma-chegada`** · passo de 2:00

> Chegada. Olhos abertos, âncora externa. Anote a nota de desconforto.

**`s6-trauma-escolha`** · passo de 2:00

> Escolha da emoção. Só emoções de intensidade 4 ou menos. Nunca evoque lembranças.

**`s6-trauma-fase1`** · passo de 2:00

> Surfar a emoção, fase 1. Localize a emoção no corpo; se localizar no corpo for desconfortável, descreva a emoção por uma imagem externa (uma cor, um clima)

**`s6-trauma-fase2`** · passo de 3:00

> Surfar a emoção, fase 2. Fique com ela, mantendo os pés no chão como âncora de segurança

**`s6-trauma-fase3`** · passo de 3:00

> Surfar a emoção, fase 3. Note as mudanças

**`s6-trauma-fase4`** · passo de 2:00

> Surfar a emoção, fase 4. Volte gradualmente aos sons do ambiente.

**`s6-trauma-autocompaixao`** · passo de 2:00

> Autocompaixão. Escolha o gesto que for seguro para você; usar só as frases, sem gesto, também vale.


## Semana 7: Valores e ação comprometida

### Ramo PADRÃO

**`s7-padrao-chegada`** · passo de 2:00

> Chegada. Respiração natural.

**`s7-padrao-releitura`** · passo de 3:00

> Releitura do Mapa de Domínios. Leia em silêncio suas notas e o domínio escolhido.

**`s7-padrao-meditacao`** · passo de 10:00

> Meditação de conexão com valores. Com base no domínio escolhido, imagine: "daqui a 10 anos, olhando para trás, como eu gostaria de ter vivido esta área?". Não é fantasia de resultado; é a qualidade de vida que você quer cultivar. Se surgir ansiedade ou autocrítica, use a desfusão (Semana 4) ou surfe a emoção (Semana 6).

**`s7-padrao-acao`** · passo de 5:00

> Ação comprometida da semana. Escolha UMA ação concreta, observável e possível em até 7 dias. Critérios: específica, mensurável, possível, ligada ao valor e com prazo.


### Ramo TRAUMA-INFORMADO

**`s7-trauma-chegada`** · passo de 2:00

> Chegada. Âncora externa.


## Semana 8: Consolidação e plano de manutenção

### Ramo PADRÃO

**`s8-padrao-chegada`** · passo de 3:00

> Chegada. Respiração natural.

**`s8-padrao-bloco-atencao-focada`** · passo de 12:00 · bloco atenção focada

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: atenção focada. Como fazer (atenção focada, como na Semana 3): Atenção na respiração como ela é, sem mudar o ritmo. Escolha um único ponto e mantenha-o até o fim: (a) o ar passando pelas narinas ou (b) o movimento do abdômen subindo e descendo.

**`s8-padrao-integracao`** · passo de 3:00

> Integração. Note o que mudou desde a Semana 1.

**`s8-padrao-bloco-desfusao`** · passo de 12:00 · bloco desfusão

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: desfusão. Como fazer (desfusão, como na Semana 4): Imagine uma tela neutra à sua frente. Quando surgir um pensamento, coloque-o na tela com a frase "estou tendo o pensamento de que...". O pensamento aparece na tela; você é quem assiste. Ele passa, outro virá, e você continua aí. Se ficar muito tempo sem pensamentos, volte à respiração até o próximo aparecer.

**`s8-padrao-bloco-escaneamento-corporal`** · passo de 12:00 · bloco escaneamento corporal

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: escaneamento corporal. Como fazer (escaneamento corporal, como na Semana 5): Dos pés ao topo da cabeça, cerca de 30 segundos por região. Note as sensações como informação neutra ("pressão na panturrilha direita"), sem rotular como dor ou tensão. Se uma região trouxer desconforto igual ou acima de 6, abra os olhos, volte à respiração por alguns ciclos e siga para a região seguinte, sem insistir.

**`s8-padrao-bloco-monitoramento-aberto`** · passo de 12:00 · bloco monitoramento aberto

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: monitoramento aberto. Como fazer (monitoramento aberto, como na Semana 5): Respiração e sons. Acrescente as sensações do corpo, sem escolher. Acrescente os pensamentos, como eventos que passam. Atenção sem escolha, em que tudo o que surgir é o objeto.

**`s8-padrao-bloco-surfar-a-emocao`** · passo de 12:00 · bloco surfar a emoção

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: surfar a emoção. Como fazer (surfar a emoção, como na Semana 6): Pergunte-se "que emoção difícil está mais presente hoje?" e escolha uma. Se nenhuma estiver presente, lembre uma situação levemente desconfortável, nunca traumática. Localize a emoção como sensação no corpo e descreva onde e como é (pressão, calor, vazio). Fique com a sensação, respirando naturalmente, sem expulsar nem alimentar. Note o movimento: a sensação muda de intensidade, de lugar e de qualidade. Note como ela sobe e desce, como ondas, sem precisar contar.

**`s8-padrao-bloco-valores`** · passo de 12:00 · bloco valores

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: valores. Como fazer (valores, como na Semana 7): Com base no domínio escolhido, imagine: "daqui a 10 anos, olhando para trás, como eu gostaria de ter vivido esta área?". Não é fantasia de resultado; é a qualidade de vida que você quer cultivar. Se surgir ansiedade ou autocrítica, use a desfusão (Semana 4) ou surfe a emoção (Semana 6).


### Ramo TRAUMA-INFORMADO

**`s8-trauma-chegada`** · passo de 3:00

> Chegada. Âncora externa.

**`s8-trauma-bloco-atencao-focada`** · passo de 12:00 · bloco atenção focada

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: atenção focada. Como fazer (atenção focada, como na Semana 3): Escolha uma âncora única e estável: um som contínuo (ventilador, metrônomo baixo) ou o contato das mãos com um objeto de textura (uma pedra, um tecido). Mesmo ciclo do ramo padrão: sustentar, perceber "distraí", voltar.

**`s8-trauma-bloco-desfusao`** · passo de 12:00 · bloco desfusão

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: desfusão. Como fazer (desfusão, como na Semana 4): Material: pequenos papéis ou cartões e uma caneta. Volte aos sons. Quando surgir um pensamento, escreva no papel, em poucas palavras, "estou tendo o pensamento de que..." e coloque o papel sobre a mesa, um pouco afastado. Volte aos sons. Se surgir uma lembrança traumática, não escreva detalhes: escreva só "lembrança difícil", afaste o papel e volte à âncora.

**`s8-trauma-bloco-escaneamento-corporal`** · passo de 12:00 · bloco escaneamento corporal

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: escaneamento corporal. Como fazer (escaneamento corporal, como na Semana 5): Sempre de olhos abertos: dias 1 a 3, só as regiões de contato com o exterior: pés no chão, mãos, costas na cadeira; dias 4 a 6, acrescente pernas e braços. Tronco e rosto entram apenas se a nota estiver em 3 ou menos durante toda a prática. Se uma região incomodar, volte aos pés no chão.

**`s8-trauma-bloco-monitoramento-aberto`** · passo de 12:00 · bloco monitoramento aberto

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: monitoramento aberto. Como fazer (monitoramento aberto, como na Semana 5): Sons. Sons e contato do corpo com a cadeira e o chão. Acrescente pensamentos como eventos que passam. A atenção totalmente sem escolha é opcional e só deve ser feita se não houver sinais de desligamento ou estranheza.

**`s8-trauma-bloco-surfar-a-emocao`** · passo de 12:00 · bloco surfar a emoção

> Bloco à escolha. Você escolhe, conforme o dia, qual habilidade praticar: atenção focada, desfusão, escaneamento corporal, monitoramento aberto, surfar a emoção ou valores. Agora você é quem conduz a própria prática. Hoje: surfar a emoção. Como fazer (surfar a emoção, como na Semana 6): Só emoções de intensidade 4 ou menos. Nunca evoque lembranças. Localize a emoção no corpo; se localizar no corpo for desconfortável, descreva a emoção por uma imagem externa (uma cor, um clima). Fique com ela, mantendo os pés no chão como âncora de segurança. Note as mudanças. Volte gradualmente aos sons do ambiente.

