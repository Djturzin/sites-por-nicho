/* TEXTOS DO QUIZ
   Pode editar tudo que está entre aspas. Não apague aspas, vírgulas nem chaves.
   nivel: "pare" = contraindicação | "cuidado" = precisa de avaliação | "info" = só orientação */
window.QUIZ = {
  contato: {
    /* Número com 55 e DDD, só dígitos. Exemplo: "5521999999999". Vazio = usa o link abaixo. */
    whatsapp: "5521971082526",
    mensagem: "Oi! Fiz o quiz da caneta e fiquei com uma dúvida.",
    botaoWhatsapp: "Chamar no WhatsApp",
    textoWhatsapp: "Mande sua pergunta direto no WhatsApp. Ela também pode ser respondida na live de quinta, 17/12, às 19h.",
    botao: "Mandar minha dúvida",
    link: "https://www.instagram.com/connexa_mulheres/",
    texto: "A nutricionista Michelle Dutra Fortes Pedrozo responde na live de quinta, 17/12, às 19h. Comente CONNEXA e traga sua pergunta."
  },
  perguntas: [
    { id: "momento", img: "canetas", titulo: "Como está sua história com a caneta?", opcoes: [
      { t: "Estou pensando em usar" }, { t: "Já uso com receita" },
      { t: "Uso sem acompanhamento", nivel: "cuidado", aviso: "Uso sem acompanhamento", porque: "Dose, efeitos colaterais e alimentação precisam de alguém olhando junto. Marque uma consulta e leve a caixa." },
      { t: "Só curiosidade" } ] },
    { id: "idade", img: "mulher3", titulo: "Qual é a sua idade?", opcoes: [
      { t: "Menos de 18", nivel: "pare", aviso: "Menos de 18 anos", porque: "Para emagrecer, a segurança e a eficácia não foram estabelecidas na bula para essa idade." },
      { t: "18 a 39" }, { t: "40 a 49" }, { t: "50 a 59" }, { t: "60 ou mais" } ] },
    { id: "indicacao", img: "salada", titulo: "Algum médico já disse que você tem obesidade, sobrepeso com outra doença ou diabetes tipo 2?", ajuda: "Outra doença: pressão alta, colesterol, apneia do sono, coração, pré-diabetes.", opcoes: [
      { t: "Sim" },
      { t: "Não", nivel: "semindicacao", aviso: "Sem indicação confirmada", porque: "A bula indica a caneta para obesidade, sobrepeso com doença associada ou diabetes tipo 2. Fora disso, ela pode trazer risco sem trazer benefício." },
      { t: "Não sei", nivel: "info", aviso: "Indicação a confirmar", porque: "Peça ao médico para avaliar se você está entre as pessoas para quem a caneta é indicada." } ] },
    { id: "tireoide", img: "capsulas", titulo: "Você ou alguém da família já teve câncer medular de tireoide ou NEM 2?", ajuda: "NEM 2 é uma síndrome genética rara, a neoplasia endócrina múltipla tipo 2.", opcoes: [
      { t: "Sim", nivel: "pare", aviso: "Câncer medular de tireoide ou NEM 2", porque: "É contraindicação na bula, mesmo quando o caso é só na família." },
      { t: "Não" },
      { t: "Teve câncer de tireoide, mas não sei o tipo", nivel: "cuidado", aviso: "Tipo do câncer de tireoide", porque: "Só o tipo medular aparece como contraindicação. Descubra qual foi antes de começar." },
      { t: "Não sei", nivel: "cuidado", aviso: "Histórico de tireoide na família", porque: "Vale perguntar em casa e contar ao médico antes de começar." } ] },
    { id: "alergia", img: "creatina", titulo: "Já teve alergia a alguma caneta ou a um componente dela?", opcoes: [
      { t: "Sim", nivel: "pare", aviso: "Alergia à caneta", porque: "Alergia ao remédio ou a qualquer componente da fórmula é contraindicação." },
      { t: "Não" }, { t: "Nunca usei" } ] },
    { id: "gravidez", img: "mulher1", titulo: "Está grávida, amamentando ou planejando engravidar?", opcoes: [
      { t: "Estou grávida", nivel: "pare", aviso: "Gravidez", porque: "Não deve ser usada para emagrecer na gestação. Se você já usa, fale com seu médico hoje." },
      { t: "Estou amamentando", nivel: "cuidado", aviso: "Amamentação", porque: "O uso depende da avaliação do médico." },
      { t: "Quero engravidar", nivel: "cuidado", aviso: "Planos de engravidar", porque: "A bula da tirzepatida orienta parar pelo menos 1 mês antes. Outras canetas têm prazos próprios." },
      { t: "Nenhuma das opções" } ] },
    { id: "condicoes", img: "rins", varias: true, titulo: "Você tem ou já teve alguma destas condições?", ajuda: "Pode marcar mais de uma.", opcoes: [
      { t: "Pancreatite", nivel: "cuidado", aviso: "Pancreatite", porque: "A bula pede cautela para quem já teve. Dor forte na barriga durante o uso é motivo para procurar atendimento." },
      { t: "Pedra ou inflamação na vesícula", nivel: "cuidado", aviso: "Vesícula", porque: "Problemas de vesícula foram relatados nos estudos." },
      { t: "Gastroparesia ou doença grave no estômago ou intestino", nivel: "cuidado", aviso: "Estômago ou intestino", porque: "A caneta deixa o estômago mais lento. Nesses casos graves o uso não é recomendado na bula." },
      { t: "Doença nos rins", nivel: "cuidado", aviso: "Rins", porque: "Vômito e diarreia desidratam e podem piorar a função dos rins. A quantidade de proteína também precisa ser ajustada." },
      { t: "Retinopatia diabética", nivel: "cuidado", aviso: "Olhos e diabetes", porque: "Avise o médico antes de começar." },
      { t: "Nenhuma", nenhuma: true } ] },
    { id: "remedios", img: "capsulas", varias: true, titulo: "Você usa algum destes remédios?", ajuda: "Pode marcar mais de um.", opcoes: [
      { t: "Insulina", nivel: "cuidado", aviso: "Insulina", porque: "Junto com a caneta, aumenta o risco de o açúcar cair demais. O médico pode precisar ajustar a dose." },
      { t: "Glibenclamida, gliclazida ou glimepirida", nivel: "cuidado", aviso: "Remédio para diabetes", porque: "Aumenta o risco de o açúcar cair demais. O médico pode precisar ajustar a dose." },
      { t: "Anticoncepcional em comprimido", nivel: "cuidado", aviso: "Pílula anticoncepcional", porque: "A tirzepatida pode reduzir a absorção da pílula. Pergunte sobre outro método no começo e a cada aumento de dose." },
      { t: "Nenhum", nenhuma: true } ] },
    { id: "emocional", img: "coracao", titulo: "Comida ou humor têm sido um assunto difícil para você?", ajuda: "Por exemplo, transtorno alimentar ou depressão, hoje ou no passado.", opcoes: [
      { t: "Sim", nivel: "cuidado", aviso: "Comida e humor", porque: "Conte isso na consulta, faz parte do cuidado. Se estiver muito difícil agora, o CVV atende de graça pelo 188, a qualquer hora." },
      { t: "Não" },
      { t: "Prefiro falar com um profissional", nivel: "cuidado", aviso: "Uma conversa reservada", porque: "Tudo bem. Leve esse assunto para alguém da sua confiança na área da saúde." } ] }
  ],
  resultados: {
    pare: { titulo: "Pare e fale com um médico antes", texto: "Pelo menos uma resposta pode contraindicar a caneta. Não comece por conta própria. Se você já usa, procure seu médico o quanto antes." },
    cuidado: { titulo: "Só com avaliação cuidadosa", texto: "Suas respostas têm pontos que mudam a decisão, a dose ou o acompanhamento. Leve esta lista para a consulta." },
    semindicacao: { titulo: "Talvez a caneta não seja para você", texto: "Pelas respostas, falta uma indicação confirmada. Uma consulta ajuda a achar o caminho que faz sentido para o seu corpo." },
    ok: { titulo: "Nenhum alerta nas suas respostas", texto: "Isso ainda não é uma liberação. Quem decide é o médico, com exames e receita." }
  },
  levar: ["A caneta é indicada para o meu caso?", "Quais exames preciso fazer antes?", "Quanta proteína eu preciso por dia?", "Como protejo meus músculos enquanto emagreço?", "O que faço se eu passar mal ou perder o apetite?"]
};
