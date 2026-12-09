/* Riskzonen – data. Geografi åk 7–9, Lgr22 GE.7-9.1.2: rumslig utbredning av sårbara platser
   som riskerar att återkommande drabbas av naturhändelser. */
window.TS = {
  NIVAER: [
    { intro: "Nivå ett. Vad brukar hända här? Titta på platsen och välj." },
    { intro: "Nivå två. Varför återkommer det just här? Välj den orsak som passar." },
    { intro: "Nivå tre. Vad minskar risken för människorna som bor här?" }
  ],
  RATT: "Rätt!",
  FEL1: "Titta igen. Läs vad som står om platsen.",
  FEL2: "Här är rätt kort.",
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du har tränat på varför vissa platser är sårbara och hur risken kan minska.",

  UPPGIFTER: [
    /* ---------- nivå 1: vad brukar hända här ---------- */
    {
      niva: 1, r: 0,
      fraga: "Japan ligger där två plattor i jordskorpan möts. Vad brukar hända där?",
      alt: ["Jordbävning", "Torka", "Översvämning av smältvatten"],
      forklaring: "Japan ligger på Stillahavsplattans kant, där den möter den eurasiska plattan. Plattorna pressas mot varandra och rör sig ryckvis – därför skakar marken ofta.",
      scen: { typ: "plats", namn: "jordskalv" }
    },
    {
      niva: 1, r: 1,
      fraga: "Island ligger mitt på en spricka mellan två plattor. Vad brukar hända där?",
      alt: ["Jordskalv i öknen", "Vulkanutbrott", "Orkaner"],
      forklaring: "På Island glider Nordamerikanska och Eurasiska plattan ifrån varandra. Magma stiger upp genom sprickan och når ytan som lava – ön är byggd av vulkanutbrott.",
      scen: { typ: "plats", namn: "vulkan" }
    },
    {
      niva: 1, r: 2,
      fraga: "Bangladesh ligger i Gangesdeltat, bara några meter över havet. Vad brukar hända där?",
      alt: ["Vulkanutbrott", "Jordbävning", "Översvämning"],
      forklaring: "Landet är lågt och platt, och flera stora floder möts där. När monsunregnen kommer svämmar floderna över stora områden nästan varje år.",
      scen: { typ: "plats", namn: "flod" }
    },
    {
      niva: 1, r: 0,
      fraga: "Filippinerna ligger i Stilla havet där havet är varmt. Vad brukar komma därifrån?",
      alt: ["Tropisk cyklon", "Torka", "Jordbävning i öknen"],
      forklaring: "Varma hav runt Filippinerna ger näring åt tropiska cykloner, som kallas tyfoner där. De kommer oftast från Stilla havet i öster och drar in över öarna.",
      scen: { typ: "plats", namn: "cyklon" }
    },
    {
      niva: 1, r: 1,
      fraga: "Sahel ligger söder om Sahara. Vad brukar hända där?",
      alt: ["Översvämning varje månad", "Torka", "Vulkanutbrott"],
      forklaring: "I Sahel kommer regnet bara under några månader, och många år kommer det knappt alls. Marken torkar, skörden slår fel och människor och djur måste flytta sig.",
      scen: { typ: "plats", namn: "torka" }
    },

    /* ---------- nivå 2: varför återkommer det här ---------- */
    {
      niva: 2, r: 0,
      fraga: "Varför återkommer jordbävningarna i Japan?",
      alt: ["Två plattor möts och den ena pressas under den andra",
        "Det regnar mycket på sommaren",
        "Havet runt Japan är kallt"],
      forklaring: "Japan ligger vid en gräns där Stillahavsplattan pressas under den eurasiska plattan. Rörelsen bygger upp spänningar som släpper i jordbävningar, om och om igen.",
      scen: { typ: "plats", namn: "jordskalv" }
    },
    {
      niva: 2, r: 1,
      fraga: "Varför återkommer vulkanutbrotten på Island?",
      alt: ["Ön ligger i en torr öken",
        "Plattorna glider ifrån varandra och magma stiger upp",
        "Det blåser starka vindar över ön"],
      forklaring: "Island ligger på den mittatlantiska ryggen, där två plattor rör sig ifrån varandra. Sprickorna öppnar vägen för magma, och därför finns där både sprickor och vulkaner.",
      scen: { typ: "plats", namn: "vulkan" }
    },
    {
      niva: 2, r: 2,
      fraga: "Varför översvämmas Bangladesh nästan varje år?",
      alt: ["Det finns många vulkaner i landet",
        "Landet ligger på en plattgräns",
        "Lågt delta och kraftiga monsunregn"],
      forklaring: "Stora delar av Bangladesh ligger bara några meter över havet, och floderna från Himalaya fylls av monsunregnet. Vattnet har ingenstans att ta vägen.",
      scen: { typ: "plats", namn: "flod" }
    },
    {
      niva: 2, r: 0,
      fraga: "Varför drar tyfoner in över Filippinerna?",
      alt: ["Havet är varmt och cyklonerna bildas över det",
        "Landet ligger nära en plattgräns",
        "Bergen i landet skapar torka"],
      forklaring: "Tropiska cykloner bildas över hav som är minst 26–27 grader varmt. Filippinerna ligger mitt i det varma Stilla havet och ligger dessutom i den väg cyklonerna oftast tar.",
      scen: { typ: "plats", namn: "cyklon" }
    },
    {
      niva: 2, r: 1,
      fraga: "Varför blir det torka i Sahel?",
      alt: ["Jordskorpan rör sig under marken",
        "Regnet kommer sällan och marken torkar ut",
        "Floder från bergen svämmar över"],
      forklaring: "Sahel ligger i övergången mot Sahara. Regnet faller bara under några månader och uteblir helt vissa år, så marken och skörden torkar.",
      scen: { typ: "plats", namn: "torka" }
    },

    /* ---------- nivå 3: minska risken ---------- */
    {
      niva: 3, r: 1,
      fraga: "Vad minskar risken för människor i ett jordbävningsområde i Japan?",
      alt: ["Att bygga högre hus av tunga stenblock",
        "Hus som tål skakningar och tidig varning",
        "Att fylla igen alla dalgångar"],
      forklaring: "Hus som är byggda för att svaja och hålla ihop räddar liv, och ett varningssystem som når ut några sekunder före skakningen ger tid att skydda sig.",
      scen: { typ: "plats", namn: "jordskalv" }
    },
    {
      niva: 3, r: 0,
      fraga: "Vad minskar risken vid en vulkan på Island?",
      alt: ["Att övervaka berget och evakuera i tid",
        "Att bygga byar så nära kratern som möjligt",
        "Att fylla kratern med vatten"],
      forklaring: "Vulkaner går att övervaka: mätare känner små skakningar och markhöjningar innan ett utbrott. Med varning kan människor och djur flyttas undan innan lavan kommer.",
      scen: { typ: "plats", namn: "vulkan" }
    },
    {
      niva: 3, r: 2,
      fraga: "Vad minskar risken för översvämning i Bangladesh?",
      alt: ["Att bygga fler hus på de lägsta öarna",
        "Att gräva bort flodbankarna",
        "Vallar, skyddsrum på högre mark och tidig varning"],
      forklaring: "Vallar håller undan vattnet, skyddsrum på högre mark ger människor en plats att ta sig till, och varningar i tid gör att de hinner dit.",
      scen: { typ: "plats", namn: "flod" }
    },
    {
      niva: 3, r: 1,
      fraga: "Vad minskar risken när en tyfon är på väg mot Filippinerna?",
      alt: ["Att vänta tills stormen har kommit",
        "Starka hus och evakuering före landfall",
        "Att samla alla människor på stranden"],
      forklaring: "Byggnader som tål vind och regn skyddar, och evakuering innan stormen når land är det som räddar flest liv.",
      scen: { typ: "plats", namn: "cyklon" }
    },
    {
      niva: 3, r: 0,
      fraga: "Vad minskar risken för torka i Sahel?",
      alt: ["Samla regnvatten och odla torktåliga grödor",
        "Odla grödor som kräver mycket vatten",
        "Hugga ner träden så att marken blir varm"],
      forklaring: "Vatten som samlas när regnet kommer räcker längre, och grödor som klarar lite vatten ger skörd även ett torrt år. Träd håller kvar fukt i marken och skyddar mot erosion.",
      scen: { typ: "plats", namn: "torka" }
    }
  ]
};
