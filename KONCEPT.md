# Rimlighetskollen – koncept

**Mål (en sak per app):** träna rimlighetsbedömning – att uppskatta innan man räknar och att upptäcka ett svar som är orimligt stort eller litet.

**Målgrupp:** åk 4–6 (9–12 år). Frågan läses av eleven och läses också upp.

**Kärnmekanik (touch först):** ett scenario ritas (varukorg med prislappar, en räkning på ett kort, en sak) + en fråga + tre stora svarskort. Ett tryck = svar. Fel svar kostar inget: ledtråd, sedan pulserande rätt kort. Stjärna bara vid rätt på första försöket.

**Nivåer (5 uppgifter vardera):**
1. Räkna ungefär: 19+24+38 kr, 3×95 kr, 4×18 kr, 2 l/dag i 7 dagar, 248 km dit och tillbaka.
2. Rimligt eller inte: 48×3=1 440, 199+203=402, 6×70=42, 1 000−350=650, 25×4=1 000.
3. Välj rimlig storlek: skolväska (6 kg), glas (2 dl), klassrum (9 m), fotbollsmatch (60 min), vuxen (75 kg).

**5-minuterssession:** 15 uppgifter, ca 20 s per uppgift inklusive förklaring.

**Belöning barnet kan berätta om:** "Jag hittade svaret som var tio gånger för stort."

**Vad barnet lär:** överslagsräkning, positionssystemets nollor, rimliga enheter och storlekar i vardagen.

**Lgr22:** MA.4-6.1.8 "Rimlighetsbedömning vid uppskattningar och beräkningar."

**Varför iPad:** allt ryms på en skärm, tre kort med minst 72 px höjd, inget drag, inget tangentbord, ljudet är förinspelat (omni) och går att stänga av.

## Testplan (mätbar)
- 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight == 0`, `scrollWidth-innerWidth == 0`.
- Hela sessionen spelas med `Input.dispatchTouchEvent`: 15 uppgifter, stjärnor räknas, förklaring visas, nivåövergång och slutskärm fungerar.
- Rätt svar kontrolleras mot data: varje uppgift har exakt ett rätt index, och förklaringens tal stämmer med uppgiften (testas i verify.cjs).
- Ingen talsyntes i koden (`speechSynthesis` = 0), varje replik har en mp3.
- Kortbild 1200×900 tagen i spelmoment.

## Validering (go/no-go)
Delegation till en andra agent fanns inte i denna körnings verktygslåda; granskningen gjordes i stället mot de tre kraven med datafilen som underlag och skrevs hit:
(a) frivilligt 5 minuter – 15 korta uppgifter med direkt återkoppling, stjärnor och en tydlig slutskärm; mekaniken är ett tryck per uppgift.
(b) verkligt kunskapskrav – MA.4-6.1.8, ordagrant ur get_curriculum ("Rimlighetsbedömning vid uppskattningar och beräkningar.").
(c) teknisk risk – låg: statisk app, samma skelett som talsystemet, inget canvas, inget nätberoende utom röstfilerna. **GO.**
