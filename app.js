// Content and hash router for the portfolio. Each case renders from the CASES data below.

const A = (name) => `assets/${name}.jpg`;
const BEHANCE = "https://www.behance.net/gallery/185153969/Portfolio-Sebastian-Carrillo";

const CASES = [
  {
    slug: "ucal-differentiators",
    title: "Lead with the differentiator",
    client: "UCAL", side: "Brand side", year: "2026",
    metric: "−28%", metricLabel: "cost per lead",
    thumb: "ucal-diff-qs-gold",
    insight: "Prospects compare universities on proof, not promises.",
    body: [
      "Each ad opened with UCAL's strongest proof point: the QS Gold rating, credit transfer of up to 100%, accessible tuition and employer demand for its graduates.",
      "The copy answered prospects' most pressing questions, and a single visual style ran across every program, so each new piece reinforced the last.",
      "Cost per lead on paid digital fell by 28%.",
    ],
    images: ["ucal-diff-qs-gold", "ucal-diff-transfer-100", "ucal-diff-s650", "ucal-diff-8-of-10", "ucal-diff-63", "ucal-diff-qs-psychology", "ucal-diff-business-leader", "ucal-diff-qs-curriculum"],
    rows: [2, 3, 3],
  },
  {
    slug: "ucal-business-school",
    title: "A Business School campaign, made with AI",
    client: "UCAL", side: "Brand side", year: "2026",
    metric: "+19%", metricLabel: "landing page leads",
    thumb: "ucal-bs-business",
    insight: "Business has changed. The way it is taught should change too.",
    body: [
      "UCAL's first major campaign produced about 95% with AI.",
      "Wrote the script and visual direction, and directed the AI production with the agency through several rounds of feedback. The system ran across film, key visuals and every paid format.",
      "Leads to the program's landing page grew by 19%.",
    ],
    video: "https://www.youtube-nocookie.com/embed/PTlT4-wcPRw",
    images: ["ucal-bs-business", "ucal-bs-administration", "ucal-bs-story", "ucal-bs-marketing", "ucal-bs-adm-mkt", "ucal-bs-vertical"],
    rows: [3, 3],
  },
  {
    slug: "ucal-transfers",
    title: "Two doubts, answered up front",
    client: "UCAL", side: "Brand side", year: "2026",
    metric: "+14%", metricLabel: "landing page leads",
    thumb: "ucal-tr-accounting",
    insight: "Transfer students hesitate over two things: how many credits will count and how long it will take.",
    body: [
      "Prospects' WhatsApp chats, talks with the sales advisors and a survey showed where technical-degree graduates hesitated. The campaign answered both doubts up front: credit transfer of up to 100% and a bachelor's degree in two more years, under the question \"Hit your ceiling as a technician?\"",
      "Recruited and managed 20 UGC creators, screening profiles for fit with the brand's personality and tone and giving feedback on their content.",
      "Leads to the transfer landing page grew by 14%.",
    ],
    images: ["ucal-tr-accounting", "ucal-tr-engineering", "ucal-tr-accounting-story", "ucal-tr-design-1", "ucal-tr-transfer-gown", "ucal-tr-design-2", "ucal-tr-design-3"],
    rows: [3, 2, 2],
  },
  {
    slug: "ucal-ai-production",
    title: "AI production at scale",
    client: "UCAL", side: "Brand side", year: "2026",
    metric: "10", metricLabel: "ad variations a day",
    thumb: "ucal-ai-engineering",
    insight: "One visual system, many programs, produced in-house.",
    body: [
      "Built prompt templates for each product and business unit, and used them with ChatGPT, Gemini, Midjourney and Veo 3 to produce up to 10 paid digital ad variations a day in-house.",
      "Competitor research was automated with Claude, pulling large volumes of ads from the Meta Ad Library to compare angles and formats before concepting.",
    ],
    images: ["ucal-ai-engineering", "ucal-ai-accounting", "ucal-ai-communication", "ucal-ai-graphic-design", "ucal-ai-interiors", "ucal-ai-cpa-communication", "ucal-ai-cpa-design", "ucal-ai-cpa-interiors", "ucal-ai-film", "ucal-ai-strategist", "ucal-ai-marketing", "ucal-ai-dgp"],
    rows: [3, 3, 3, 3],
  },
  {
    slug: "spec-farmersdog",
    title: "Family eats real food",
    client: "The Farmer's Dog", side: "Spec work · unsolicited", year: "2026",
    metric: "3", metricLabel: "hooks to A/B test",
    thumb: "spec-farmersdog-c", loop: "loop-farmersdog",
    insight: "We treat our dogs like family in every way except the bowl: the $180 bed, the sweater, the birthday cake, and then the same brown pellets twice a day for years.",
    brief: [
      ["Audience", "US dog owners who already spend on their dog and still feed kibble. Solution-aware."],
      ["Insight", "They spoil the dog everywhere except dinner."],
      ["Bet", "A contradiction every owner recognizes, played for laughs, earns more attention than another ingredient list."],
      ["Measure", "Hook rate by hook, then click-through to the quiz and cost per first box."],
    ],
    body: [
      "Benchmark first. The Farmer's Dog's brand films sell food as love, and its TikTok work leans on creators and convenience. Its ads rarely use humor, so humor became the angle: the contradiction between how much owners spend on their dog and what goes in the bowl.",
      "Three hooks, three moments, one dog. The spoiled dog: \"his bed: $180 / his sweater: $45 / his dinner:\", landing as kibble hits the bowl. The dinner stare: \"he's not begging. he's asking why his food looks like that.\" The picky eater: \"me: it's dinner / him:\", as he walks away from a full bowl.",
      "One shared body: a bowl of fresh food, a dog that dives in and licks it clean. The copy uses only what the brand claims (real meat and veggies, made fresh, portioned for your dog, human-grade, developed by board-certified vet nutritionists) and closes on \"Family eats real food.\" No packaging is shown, so nothing on screen invents a label.",
      "One dog, one apartment: every still came from the same reference image in Nano Banana Pro so the dog never changes, then was animated with Kling 3.0. Sound design and music were generated with ElevenLabs and CassetteAI, and the captions and close were set by hand in Remotion. Not commissioned or published by The Farmer's Dog.",
    ],
    mp4s: [
      ["spec-farmersdog-a", "Hook A: the spoiled dog"],
      ["spec-farmersdog-b", "Hook B: the dinner stare"],
      ["spec-farmersdog-c", "Hook C: the picky eater"],
    ],
  },
  {
    slug: "spec-starface",
    title: "Your fingers aren't skincare",
    client: "Starface", side: "Spec work · unsolicited", year: "2026",
    metric: "3", metricLabel: "hooks to A/B test",
    thumb: "spec-starface-a", loop: "loop-starface",
    insight: "Everyone knows not to pick. Everyone picks anyway: in the mirror at 1 a.m., under a fourth layer of concealer, with a hand that keeps drifting back to the jaw in class.",
    brief: [
      ["Audience", "Gen Z in the US with occasional breakouts. Problem-aware: they know patches exist."],
      ["Insight", "The pimple isn't what makes it worse. Their hands are."],
      ["Bet", "Starface's least-used claim, that the star protects the spot from picking, beats another \"cute patch\" ad."],
      ["Measure", "Hook rate by hook, then CTR and cost per purchase on the winner."],
    ],
    body: [
      "Benchmark first. Starface's paid social leans on creators wearing stars as an accessory, limited drops and acne positivity. The claim it uses least is the most functional one: the star shields the spot and reminds you not to pick. That became the angle.",
      "Three hooks, three behaviors, three audiences, all with native captions. The picker at 1 a.m.: \"me at 1am about to make it so much worse:\". The concealer layerer in the car mirror: \"layer 4 of concealer and it's still the main character\". The student who can't stop touching his jaw: \"my hand every 4 seconds in lecture:\".",
      "One shared body: a star comes off the sheet and goes on the spot, with the brand's own three words, \"absorbs. shrinks. protects.\" The close lands the line, \"your fingers aren't skincare.\", and uses only claims Starface makes, footnote included: 100% hydrocolloid, clinically proven to shrink pimples in 6 hours.",
      "Stills generated with Nano Banana Pro and the compact with GPT Image, using Starface's product photos as reference, then animated with Kling 3.0. Sound design and music were generated with ElevenLabs and CassetteAI, and the captions and close were set by hand in Remotion. Every frame was reviewed before animating, and the one shot where the star missed the spot was redone. Not commissioned or published by Starface.",
    ],
    mp4s: [
      ["spec-starface-a", "Hook A: the 1 a.m. picker"],
      ["spec-starface-b", "Hook B: the concealer"],
      ["spec-starface-c", "Hook C: the lecture"],
    ],
  },
  {
    slug: "spec-liquidiv",
    title: "Water alone isn't keeping up",
    client: "Liquid I.V.", side: "Spec work · unsolicited", year: "2026",
    metric: "3", metricLabel: "hooks to A/B test",
    thumb: "spec-liquidiv-a", loop: "loop-liquidiv",
    insight: "Nobody notices they're dehydrated until water alone stops keeping up: after a long flight, an open bar, a hot class.",
    brief: [
      ["Audience", "US adults who drink water and don't think they need more. Problem-unaware."],
      ["Insight", "You only notice dehydration once water alone stops keeping up."],
      ["Bet", "Three specific moments (a flight, the morning after, a hot class) beat a generic hydration claim."],
      ["Measure", "Hook rate by hook, then CTR and cost per purchase on the winner."],
    ],
    body: [
      "Spec direct-response ad for Liquid I.V. Sugar-Free, built the way a performance team tests: one body and one close, three hooks, each aimed at a different moment and audience.",
      "Hook A, travel: \"6 hour flight. 1 tiny cup of water.\" Hook B, the morning after a wedding: \"the open bar was free. this isn't.\", without promising a hangover cure. Hook C, fitness: \"me thinking water is enough:\". No dialogue, native captions, the problem shown, not explained.",
      "The shared body is the ritual: the stick tears, the powder blooms in the water, the bottle shakes, \"Same water. Better hydration.\" The close uses only the claim the brand already makes, better hydration than water alone, with the real Sugar-Free pack and a \"Shop Sugar-Free\" button.",
      "Hooks were generated with Nano Banana Pro and the product shots with GPT Image 2, using the real pack as a reference so the label stays exact, then animated with Kling 3.0. Sound design generated with ElevenLabs, close typography set by hand. Not commissioned or published by Liquid I.V.",
    ],
    mp4s: [
      ["spec-liquidiv-a", "Hook A: the flight"],
      ["spec-liquidiv-b", "Hook B: the morning after"],
      ["spec-liquidiv-c", "Hook C: hot yoga"],
    ],
    portrait: true,
  },
  {
    slug: "spec-quietwell",
    title: "No before. No after.",
    client: "Quietwell", side: "Spec work · fictional brand", year: "2026",
    metric: "3", metricLabel: "hooks to A/B test",
    thumb: "spec-quietwell-b", loop: "loop-quietwell",
    insight: "In GLP-1 ads, the before-and-after is the promise everyone makes and the one regulators are closing in on. The honest ad starts where the person is.",
    brief: [
      ["Audience", "US adults who have thought about GLP-1 medication and distrust the ads for it."],
      ["Insight", "They have tried for years and were promised results every time. A new promise sounds like the old ones."],
      ["Bet", "Three true moments (food noise, the drawer of things that didn't work, \"eat less, move more\") beat a transformation claim."],
      ["Measure", "Hook rate by hook, then CTR and cost per started medical intake on the winner."],
    ],
    body: [
      "Spec direct-response ad for a fictional GLP-1 telehealth brand, written for the category's rules. No patients, no doctors on camera, no before-and-after and no promised results: only hands, objects and plain sentences.",
      "Hook A, food noise: \"11pm. not hungry. still thinking about food.\" Hook B, distrust: \"every 'before and after' i ever believed:\", over a drawer of abandoned products. Hook C, stigma: \"'just eat less, move more' (year 9 of doing exactly that)\".",
      "The shared body says what the service does in two sentences: a licensed clinician reviews your health history first, and FDA-approved medication only if it's right for you. The close refuses the category's favorite device, \"No before. No after.\", promises the full price up front and carries the risk line.",
      "Why this way: in late 2025, US state attorneys general pressed Meta over misleading weight-loss drug ads, AI-generated ones among them. So AI builds only the settings here, never a person's result. Stills with Nano Banana Pro, motion with Kling 3.0, sound with ElevenLabs, typography set by hand. Quietwell does not exist.",
    ],
    mp4s: [
      ["spec-quietwell-a", "Hook A: food noise"],
      ["spec-quietwell-b", "Hook B: distrust"],
      ["spec-quietwell-c", "Hook C: stigma"],
    ],
    portrait: true,
  },
  {
    slug: "spec-baldecash",
    title: "Tu talento no necesita historial",
    client: "BaldeCash", side: "Spec work · unsolicited", year: "2026",
    metric: "5", metricLabel: "pieces: Reel, carousel, static",
    thumb: "spec-baldecash-ugc", loop: "loop-baldecash",
    insight: "\"I have the talent. What I don't have is a credit history.\" Banks judge students on something they have not had the chance to build yet.",
    brief: [
      ["Audience", "Peruvian university students with no credit history who think financing is out of reach."],
      ["Insight", "Banks judge students on something they haven't had the chance to build."],
      ["Bet", "The one argument only BaldeCash can make (no credit history, no guarantor) beats product-and-price catalog ads."],
      ["Measure", "CTR and cost per application against the current catalog ads."],
    ],
    body: [
      "Spec proposal for BaldeCash, the Peruvian fintech that finances laptops for students with no credit history and no guarantor. Its paid social leads with product and price; the opportunity was to bring the one argument only BaldeCash can make into the ads.",
      "The hook is a native meme caption: \"my laptop when my only job is changing the slides:\". Mid-presentation, Diego's old laptop gives out on its own: the screen stutters, a band of interference rolls across it and it goes black, while the hallway light stays on. No dialogue, show don't tell: his frozen face, then his phone lighting up on the desk as the group chat blows up.",
      "The close sells: \"Jubila a la poderosa\" (retire the old warhorse), no credit history, no guarantor, just your ID, a new laptop from S/49 a month, apply in 5 minutes. The line: \"Tu talento no necesita historial\". The same concept adapts to a meme-style carousel and a split static, ready to A/B test against catalog ads.",
      "Every story beat is AI footage: frames made with Nano Banana Pro from one base image to keep the person and the room consistent, animated with Kling 3.0 using start and end frames so the screen dies on camera. Sound design (voice-free) was generated with ElevenLabs and the close typography was set by hand in Asap, the brand's typeface. Not commissioned or published by BaldeCash.",
    ],
    mp4: "spec-baldecash-ugc", strip: true,
    portrait: true,
    images: [
      ["spec-baldecash-car1", "Carousel 1/3: the meme"],
      ["spec-baldecash-car2", "Carousel 2/3: the line"],
      ["spec-baldecash-car3", "Carousel 3/3: the offer"],
      ["spec-baldecash-static", "Static: from the phone vs. full screen"],
    ],
  },
  {
    slug: "izipay-heladizimo",
    title: "Verano Heladizimo",
    client: "izipay", side: "Conceptual work · VML", year: "2024",
    metric: "Pitch", metricLabel: "concept recreated with AI",
    thumb: "izipay-heladizimo-fans", made: true,
    insight: "In a Lima heatwave, people walk into whichever business has air conditioning. The coolest shop on the block gets the customers.",
    brief: [
      ["Audience", "Small merchants in Lima (bodegas, menú restaurants, salons) losing customers to the February heat."],
      ["Insight", "In a heatwave, customers choose the shop with air conditioning, not the one with the best prices."],
      ["Mechanic", "Buy an izipay POS Android + Arisale and enter the raffle for an air conditioner for your shop."],
      ["Measure", "POS Android sales during the campaign and cost per sale on paid social."],
    ],
    body: [
      "In February, Lima went past 30°C and people started looking for air-conditioned places to escape the heat, usually small businesses that attracted customers without trying.",
      "The idea, pitched to the creative director: izipay raffles air conditioners among merchants who buy a POS Android with Arisale, so their shop becomes the neighborhood's refuge from the heat. Teasers posed the problem in izipay's \"Eso no tiene sentido\" voice, and the key visual explained the mechanic in three steps. TikTok scripts dramatized it, from a shop so cold the staff wear jackets to an owner who sleeps at the shop to escape the heat at home.",
      "The Reel opens on the teaser's question, \"¿Tienes más ventiladores que clientes?\": an empty bodega with five fans aimed at the owner. A voiceover says it plainly: in this heat, customers go wherever there is air conditioning. Then the mechanic, one tap on the POS, and the payoff: the same bodega two weeks later, cool and full. \"Así, los clientes se quedan contigo.\" Three scenes, one message, no jokes in the way.",
      "Conceptual work, recreated in 2026 from the original pitch, following izipay's own social system: the logo tab, its red and teal, words highlighted in red boxes and a heavy rounded sans close to the brand's Museo Sans. Every still came from one reference image in Nano Banana Pro so the bodega and its owner never change, animated with Kling 3.0, with the voiceover and sound design generated with ElevenLabs and the cumbia with CassetteAI. Captions and end card were set by hand in Remotion.",
    ],
    mp4: "izipay-heladizimo-ugc", strip: true, portrait: true,
    images: [
      ["izipay-heladizimo-fans", "Teaser: \"¿Tienes más ventiladores que clientes?\""],
      ["izipay-heladizimo-type", "Teaser: type-only post"],
      ["izipay-heladizimo-kv", "Key visual and mechanic"],
    ],
  },
  {
    slug: "movistar-creative-excellence",
    title: "Price as a creative variable",
    client: "Movistar Peru", side: "Agency · VML", year: "2024–2025",
    metric: "+45%", metricLabel: "CTR · CPC −30%",
    thumb: "movistar-chip-plan",
    insight: "People rarely judge a price on its own. They judge it against what they already pay.",
    body: [
      "Led Movistar Peru's Creative Excellence program across home internet, mobile plans and devices, with ads that drove purchases in Movistar's online store. Static and carousel ads were compared by CTR, clicks, engagement rate and impressions.",
      "Putting the price up front only worked for mobile plans. The difference was the reference point: someone switching operators compares the full price with their current bill, while an existing customer only weighs what they would add to it.",
      "So the price changed shape with the ask. The full price, kept low, when the ask was to switch. For customers adding a line, two shapes: only the difference, or the combined price of fiber and line. A bundle price with a time frame for Movistar Total. And no price at all when the message was value.",
      "Testing also confirmed that percentage discounts performed better on lower-priced plans and fixed-amount discounts on higher-priced devices, measured on both ad and sales metrics. Designers were briefed with insights rather than raw figures, each piece with one clear objective.",
      "Three pieces here are the original files. The chip and value ads were rebuilt in high resolution from the originals, and the two discount ads were recreated with illustrative offers to show the formats tested.",
      "Paid social CTR rose by 45% and CPC fell by 30%.",
    ],
    images: [
      ["movistar-chip-plan", "Switch: the full price, kept low"],
      ["movistar-duo-plus-20", "Add a line: only the difference"],
      ["movistar-fiber-plus-mobile", "Complete the bundle: the combined price"],
      ["movistar-total-149", "Bundle: a price with a time frame"],
      ["movistar-total-benefits", "Value: no price at all"],
      ["movistar-plan-50", "Lower-priced plan: a percentage (recreated)"],
      ["movistar-device-300", "Device: a fixed amount (recreated)"],
    ],
    rows: [2, 2, 3],
  },
  {
    slug: "aws-vanishing-emails",
    title: "Vanishing Emails",
    client: "AWS & Slalom", side: "Agency · VML", year: "2024",
    metric: "Bronze", metricLabel: "Cannes Lions, Innovation",
    thumbUrl: "https://img.youtube.com/vi/y38ZLtFSQ64/hqdefault.jpg",
    insight: "When promotions expire, their carbon footprint fades away.",
    body: [
      "Stored emails, especially promotional ones, consume energy in data centers long after they stop being useful. Most people never think about it.",
      "Vanishing Emails offers a one-click way to delete every expired promotional email. Co-developed the product idea, wrote the case video script and website copy, and built the deck with the creative director.",
      "Awarded a Cannes Lions Bronze in Innovation, 2024.",
    ],
    video: "https://www.youtube-nocookie.com/embed/y38ZLtFSQ64",
  },
  {
    slug: "reporting-loop",
    title: "Reporting that writes itself",
    client: "UCAL", side: "Brand side", year: "2026",
    metric: "−80%", metricLabel: "hours on paid media reporting",
        insight: "The slowest part of a creative loop is rarely the creative. It is waiting for someone to put the numbers together.",
    body: [
      "Paid media reporting for Google and Meta was fully automated with Claude and MCP connectors. Performance data now reaches the team in time to shape the next round of concepts, instead of arriving in a monthly report.",
      "The time that used to go into putting the numbers together now goes into deciding what to test next.",
      "The hours spent on paid media reporting fell by 80%.",
    ],
    tile: true, flow: true,
  },
];

// Display order: results first, then conceptual and spec work.
const ORDER = [
  "movistar-creative-excellence", "ucal-differentiators", "ucal-business-school", "ucal-transfers",
  "ucal-ai-production", "reporting-loop", "aws-vanishing-emails",
  "izipay-heladizimo", "spec-quietwell", "spec-farmersdog", "spec-starface", "spec-liquidiv", "spec-baldecash",
];
CASES.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

// Spanish copy for each case, keyed by slug. Anything missing falls back to English.
const ES = {
  "ucal-differentiators": {
    title: "Abrir con el diferenciador", side: "Lado marca", metricLabel: "costo por lead",
    insight: "Los postulantes comparan universidades por pruebas, no por promesas.",
    body: [
      "Cada anuncio abría con la prueba más fuerte de UCAL: la calificación QS Gold, la convalidación de hasta el 100% de los cursos, una pensión accesible y la demanda de sus egresados entre los empleadores.",
      "El copy respondía las preguntas más urgentes de los postulantes, y un solo estilo visual recorría todas las carreras, de modo que cada pieza nueva reforzaba la anterior.",
      "El costo por lead en pauta digital bajó 28%.",
    ],
  },
  "ucal-business-school": {
    title: "Escuela de Negocios: una campaña hecha con IA", side: "Lado marca", metricLabel: "leads a la landing",
    insight: "Los negocios cambiaron. La forma de enseñarlos también debería cambiar.",
    body: [
      "La primera gran campaña de UCAL producida en cerca de 95% con IA.",
      "Guion y dirección visual propios, y dirección de la producción con IA junto a la agencia en varias rondas de feedback. El sistema se aplicó al video, a los key visuals y a todos los formatos de pauta.",
      "Los leads a la landing del programa crecieron 19%.",
    ],
  },
  "ucal-transfers": {
    title: "Dos dudas, respondidas de entrada", side: "Lado marca", metricLabel: "leads a la landing",
    insight: "El postulante de traslado duda por dos cosas: cuántos cursos le van a convalidar y cuánto tiempo le va a tomar.",
    body: [
      "Los chats de WhatsApp de los postulantes, las conversaciones con los asesores de venta y una encuesta mostraron dónde dudaban los egresados de carreras técnicas. La campaña respondió las dos dudas de entrada: convalidación de hasta el 100% de los cursos y el título universitario en dos años más, bajo la pregunta \"¿Llegaste a tu techo siendo técnico?\"",
      "Selección y gestión de 20 creadores UGC, con filtro de perfiles por afinidad con la personalidad y el tono de la marca, y feedback sobre su contenido.",
      "Los leads a la landing de traslados crecieron 14%.",
    ],
  },
  "ucal-ai-production": {
    title: "Producción con IA a escala", side: "Lado marca", metricLabel: "variaciones de anuncios al día",
    insight: "Un solo sistema visual, muchas carreras, producido en casa.",
    body: [
      "Plantillas de prompts por producto y unidad de negocio, usadas con ChatGPT, Gemini, Midjourney y Veo 3 para producir en casa hasta 10 variaciones de anuncios al día.",
      "La investigación de la competencia se automatizó con Claude, que extrae grandes volúmenes de anuncios de la Biblioteca de anuncios de Meta para comparar ángulos y formatos antes de conceptualizar.",
    ],
  },
  "reporting-loop": {
    title: "El reporte se arma solo", side: "Lado marca", metricLabel: "horas en reportería de pauta",
    insight: "La parte más lenta del ciclo creativo casi nunca es la creatividad. Es esperar a que alguien junte los números.",
    body: [
      "La reportería de pauta de Google y Meta se automatizó por completo con Claude y conectores MCP. Ahora los datos llegan al equipo a tiempo para definir la siguiente ronda de conceptos, en vez de llegar en un reporte mensual.",
      "El tiempo que antes se iba en juntar los números ahora se va en decidir qué probar después.",
      "Las horas dedicadas a la reportería de pauta bajaron 80%.",
    ],
  },
  "spec-farmersdog": {
    title: "La familia come comida de verdad", side: "Trabajo especulativo · sin encargo", metricLabel: "ganchos para prueba A/B",
    insight: "Tratamos al perro como familia en todo menos en el plato: la cama de US$180, el suéter, la torta de cumpleaños y, después, las mismas bolitas marrones dos veces al día durante años.",
    brief: [
      ["Público", "Dueños de perros en EE. UU. que ya gastan en su perro y siguen dándole croquetas. Conocen la solución."],
      ["Insight", "Engríen al perro en todo, menos en la comida."],
      ["Apuesta", "Una contradicción que todo dueño reconoce, contada con humor, gana más atención que otra lista de ingredientes."],
      ["Qué medir", "Tasa de gancho por cada uno, luego clics al quiz y costo por primera caja."],
    ],
    body: [
      "Primero, el benchmark. Los films de marca de The Farmer's Dog venden la comida como amor, y su trabajo en TikTok se apoya en creadores y en la conveniencia. Sus anuncios casi no usan el humor, así que el humor se volvió el ángulo: la contradicción entre lo que el dueño gasta en su perro y lo que pone en el plato.",
      "Tres ganchos, tres momentos, un solo perro. El perro engreído: \"his bed: $180 / his sweater: $45 / his dinner:\", justo cuando las croquetas caen al plato. La mirada en la cena: \"he's not begging. he's asking why his food looks like that.\" El mañoso: \"me: it's dinner / him:\", mientras deja el plato lleno y se va.",
      "Un solo cuerpo en común: un plato de comida fresca y un perro que se lanza y lo deja limpio. El copy usa solo lo que la marca afirma (carne y verduras de verdad, hecho fresco, porcionado para tu perro, calidad apta para humanos, desarrollado por nutricionistas veterinarios certificados) y cierra con \"Family eats real food.\" No se muestra el empaque, para que nada en pantalla invente una etiqueta.",
      "Un perro, un departamento: todos los cuadros salieron de la misma imagen de referencia en Nano Banana Pro para que el perro nunca cambie, y se animaron con Kling 3.0. El diseño sonoro y la música se generaron con ElevenLabs y CassetteAI, y los textos y el cierre se armaron a mano en Remotion. No es un trabajo encargado ni publicado por The Farmer's Dog.",
    ],
    mp4Captions: ["Gancho A: el perro engreído", "Gancho B: la mirada en la cena", "Gancho C: el mañoso"],
  },
  "spec-starface": {
    title: "Tus dedos no son skincare", side: "Trabajo especulativo · sin encargo", metricLabel: "ganchos para prueba A/B",
    insight: "Todos saben que no hay que reventarse los granos. Todos lo hacen igual: frente al espejo a la 1 a. m., bajo la cuarta capa de corrector, con una mano que vuelve a la mandíbula en plena clase.",
    brief: [
      ["Público", "Gen Z en EE. UU. con brotes ocasionales. Conocen el problema y saben que existen los parches."],
      ["Insight", "No es el grano lo que lo empeora. Son sus manos."],
      ["Apuesta", "La afirmación que Starface menos usa, que la estrella protege el grano de las manos, le gana a otro anuncio de \"parche bonito\"."],
      ["Qué medir", "Tasa de gancho por cada uno, luego CTR y costo por compra del ganador."],
    ],
    body: [
      "Primero, el benchmark. La pauta de Starface se apoya en creadoras que usan las estrellas como accesorio, en lanzamientos limitados y en la positividad frente al acné. La afirmación que menos usa es la más funcional: la estrella protege el grano y te recuerda no tocarlo. Ese fue el ángulo.",
      "Tres ganchos, tres conductas, tres públicos, todos con textos nativos. La que se revienta el grano a la 1 a. m.: \"me at 1am about to make it so much worse:\". La que tapa el grano con corrector en el espejo del auto: \"layer 4 of concealer and it's still the main character\". El estudiante que no deja de tocarse la mandíbula: \"my hand every 4 seconds in lecture:\".",
      "Un solo cuerpo en común: la estrella sale de la lámina y va sobre el grano, con las tres palabras de la propia marca, \"absorbs. shrinks. protects.\" El cierre aterriza la frase, \"your fingers aren't skincare.\", y usa solo afirmaciones de Starface, con su nota al pie: 100% hidrocoloide, clínicamente probado para reducir granos en 6 horas.",
      "Los cuadros se generaron con Nano Banana Pro y el estuche con GPT Image, con las fotos de producto de Starface como referencia, y se animaron con Kling 3.0. El diseño sonoro y la música se generaron con ElevenLabs y CassetteAI, y los textos y el cierre se armaron a mano en Remotion. Cada cuadro se revisó antes de animarlo, y se rehízo la única toma en que la estrella no tapaba el grano. No es un trabajo encargado ni publicado por Starface.",
    ],
    mp4Captions: ["Gancho A: la 1 a. m.", "Gancho B: el corrector", "Gancho C: la clase"],
  },
  "spec-liquidiv": {
    title: "El agua sola ya no alcanza", side: "Trabajo especulativo · sin encargo", metricLabel: "ganchos para prueba A/B",
    insight: "Nadie nota que está deshidratado hasta que el agua sola ya no alcanza: después de un vuelo largo, de una barra libre, de una clase de hot yoga.",
    brief: [
      ["Público", "Adultos en EE. UU. que toman agua y no creen necesitar más. No saben que tienen el problema."],
      ["Insight", "Solo notas la deshidratación cuando el agua sola ya no alcanza."],
      ["Apuesta", "Tres momentos concretos (un vuelo, la mañana después, una clase de hot yoga) le ganan a una promesa genérica de hidratación."],
      ["Qué medir", "Tasa de gancho por cada uno, luego CTR y costo por compra del ganador."],
    ],
    body: [
      "Anuncio especulativo de respuesta directa para Liquid I.V. Sugar-Free, armado como prueba un equipo de performance: un solo cuerpo y un solo cierre, con tres ganchos, cada uno para un momento y un público distinto.",
      "Gancho A, viajes: \"6 hour flight. 1 tiny cup of water.\" Gancho B, la mañana después de un matrimonio: \"the open bar was free. this isn't.\", sin prometer que cura la resaca. Gancho C, deporte: \"me thinking water is enough:\". Sin diálogos, con textos nativos: el problema se muestra, no se explica.",
      "El cuerpo común es el ritual: el sobre se rasga, el polvo florece en el agua, la botella se agita, \"Same water. Better hydration.\" El cierre usa solo la afirmación que la marca ya hace, mejor hidratación que el agua sola, con el sobre Sugar-Free real y el botón \"Shop Sugar-Free\".",
      "Los ganchos se generaron con Nano Banana Pro y las tomas de producto con GPT Image 2, con el sobre real como referencia para que la etiqueta salga exacta, y se animaron con Kling 3.0. El diseño sonoro se generó con ElevenLabs y la tipografía del cierre se armó a mano. No es un trabajo encargado ni publicado por Liquid I.V.",
    ],
    mp4Captions: ["Gancho A: el vuelo", "Gancho B: la mañana después", "Gancho C: hot yoga"],
  },
  "spec-quietwell": {
    title: "Sin antes. Sin después.", side: "Trabajo especulativo · marca ficticia", metricLabel: "ganchos para prueba A/B",
    insight: "En los anuncios de GLP-1, el antes y después es la promesa que todos hacen y la que los reguladores están cercando. El anuncio honesto empieza donde está la persona.",
    brief: [
      ["Público", "Adultos en EE. UU. que han pensado en un medicamento GLP-1 y desconfían de sus anuncios."],
      ["Insight", "Llevan años intentándolo y cada vez les prometieron resultados. Una promesa nueva suena igual que las anteriores."],
      ["Apuesta", "Tres momentos reales (pensar en comida sin hambre, el cajón de lo que no funcionó, el \"come menos y muévete más\") le ganan a una promesa de transformación."],
      ["Qué medir", "Tasa de gancho por cada uno, luego CTR y costo por evaluación médica iniciada del ganador."],
    ],
    body: [
      "Anuncio especulativo de respuesta directa para una marca ficticia de telemedicina GLP-1, escrito para las reglas de la categoría. Sin pacientes, sin médicos en cámara, sin antes y después y sin resultados prometidos: solo manos, objetos y frases simples.",
      "Gancho A, pensar en comida sin hambre: \"11pm. not hungry. still thinking about food.\" Gancho B, desconfianza: \"every 'before and after' i ever believed:\", sobre un cajón de productos abandonados. Gancho C, estigma: \"'just eat less, move more' (year 9 of doing exactly that)\".",
      "El cuerpo común dice qué hace el servicio en dos frases: un profesional de salud licenciado revisa primero tu historial, y medicamento aprobado por la FDA solo si es adecuado para ti. El cierre renuncia al recurso favorito de la categoría, \"No before. No after.\", promete el precio completo desde el inicio y lleva la línea de riesgos.",
      "Por qué así: a fines de 2025, fiscales generales de varios estados de EE. UU. presionaron a Meta por anuncios engañosos de medicamentos para bajar de peso, entre ellos los generados con IA. Por eso aquí la IA solo construye los escenarios, nunca el resultado de una persona. Imágenes con Nano Banana Pro, movimiento con Kling 3.0, sonido con ElevenLabs y tipografía hecha a mano. Quietwell no existe.",
    ],
    mp4Captions: ["Gancho A: pensar en comida", "Gancho B: desconfianza", "Gancho C: estigma"],
  },
  "spec-baldecash": {
    side: "Trabajo especulativo · sin encargo", metric: "5", metricLabel: "piezas: Reel, carrusel y estático",
    insight: "\"Tengo el talento. Lo que no tengo es historial.\" El banco mide al estudiante por algo que todavía no tuvo oportunidad de construir.",
    brief: [
      ["Público", "Universitarios peruanos sin historial crediticio que creen que el financiamiento no es para ellos."],
      ["Insight", "El banco mide al estudiante por algo que todavía no pudo construir."],
      ["Apuesta", "El único argumento que solo BaldeCash puede usar (sin historial, sin garante) le gana a los anuncios de catálogo con producto y precio."],
      ["Qué medir", "CTR y costo por solicitud frente a los anuncios de catálogo actuales."],
    ],
    body: [
      "Propuesta especulativa para BaldeCash, la fintech peruana que financia laptops a estudiantes sin historial crediticio ni garante. Su pauta habla de producto y precio; la oportunidad era llevar a los anuncios el argumento que solo ellos pueden usar.",
      "El gancho es un texto nativo de meme: \"mi laptop cuando mi único trabajo es pasar las diapositivas:\". En plena exposición, la laptop vieja de Diego se malogra sola: la pantalla tartamudea, la cruza una banda de interferencia y se va a negro, mientras la luz del pasadizo sigue prendida. Sin diálogos, mostrar y no contar: su cara congelada y luego su celular que se ilumina sobre la mesa mientras el grupo lo bombardea.",
      "El cierre vende: \"Jubila a la poderosa\", sin historial crediticio, sin garante, solo con DNI, laptop nueva desde S/49 al mes, solicita en 5 minutos. La firma: \"Tu talento no necesita historial\". El mismo concepto se adapta a un carrusel tipo meme y a un estático partido, listos para una prueba A/B contra los anuncios de catálogo.",
      "Toda la historia es metraje generado con IA: cuadros hechos con Nano Banana Pro a partir de una sola imagen base para mantener a la persona y el cuarto, animados con Kling 3.0 con cuadro inicial y final para que la pantalla muera en cámara. El diseño sonoro, sin voces, se generó con ElevenLabs y la tipografía del cierre se armó a mano con Asap, la fuente de la marca. No es un trabajo encargado ni publicado por BaldeCash.",
    ],
    captions: ["Carrusel 1/3: el meme", "Carrusel 2/3: la frase", "Carrusel 3/3: la oferta", "Estático: desde el cel vs. pantalla completa"],
  },
  "izipay-heladizimo": {
    side: "Trabajo conceptual · VML", metric: "Pitch", metricLabel: "concepto recreado con IA",
    insight: "En una ola de calor en Lima, la gente entra al negocio que tenga aire acondicionado. El local más fresco de la cuadra se queda con los clientes.",
    brief: [
      ["Público", "Pequeños comercios de Lima (bodegas, menús, salones) que pierden clientes por el calor de febrero."],
      ["Insight", "Con calor, el cliente elige el local con aire acondicionado, no el de mejores precios."],
      ["Mecánica", "Compra un POS Android + Arisale de izipay y participa en el sorteo de un aire acondicionado para tu negocio."],
      ["Qué medir", "Ventas de POS Android durante la campaña y costo por venta en pauta."],
    ],
    body: [
      "En febrero, Lima pasó los 30 °C y la gente empezó a buscar lugares con aire acondicionado para escapar del calor, casi siempre pequeños negocios que atraían clientes sin proponérselo.",
      "La idea, presentada al director creativo: izipay sortea aires acondicionados entre los comercios que compran un POS Android con Arisale, para que su local sea el refugio del barrio contra el calor. Los teasers plantean el problema en la voz de \"Eso no tiene sentido\" de izipay, y el key visual explica la mecánica en tres pasos. Los guiones para TikTok lo dramatizan: desde un local tan frío que el personal usa casaca hasta un dueño que duerme en la tienda para escapar del calor de su casa.",
      "El Reel abre con la pregunta del teaser, \"¿Tienes más ventiladores que clientes?\": una bodega vacía con cinco ventiladores apuntando a la dueña. Una voz en off lo dice simple: con este calor, los clientes se van donde hay aire. Luego la mecánica, un toque en el POS, y el remate: la misma bodega dos semanas después, fresca y llena. \"Así, los clientes se quedan contigo.\" Tres escenas, un solo mensaje y nada que distraiga.",
      "Trabajo conceptual, recreado en 2026 a partir del pitch original, con el sistema de redes de izipay: la pestaña con el logo, su rojo y su turquesa, palabras destacadas en cajas rojas y una sans redondeada y pesada cercana a la Museo Sans de la marca. Todos los cuadros salieron de una sola imagen de referencia en Nano Banana Pro para que la bodega y su dueña nunca cambien, se animaron con Kling 3.0, con la voz en off y el diseño sonoro generados con ElevenLabs y la cumbia con CassetteAI. Los textos y el cierre se armaron a mano en Remotion.",
    ],
    captions: ["Teaser: \"¿Tienes más ventiladores que clientes?\"", "Teaser: post tipográfico", "Key visual y mecánica"],
  },
  "movistar-creative-excellence": {
    title: "El precio como variable creativa", client: "Movistar Perú", side: "Agencia · VML",
    insight: "Casi nadie juzga un precio por sí solo. Lo juzga contra lo que ya paga.",
    body: [
      "Liderazgo del programa Creative Excellence de Movistar Perú para internet hogar, planes móviles y equipos, con anuncios que llevaban a comprar en la tienda online de Movistar. Los estáticos y carruseles se comparaban por CTR, clics, tasa de engagement e impresiones.",
      "Poner el precio adelante solo funcionaba en planes móviles. La diferencia era el punto de referencia: quien cambia de operador compara el precio completo con su recibo actual, mientras que un cliente actual solo evalúa cuánto le sumaría.",
      "Entonces el precio cambió de forma según el pedido. El precio completo, bajo, cuando el pedido era cambiarse. Para el cliente que suma una línea, dos formas: solo la diferencia o el precio combinado de fibra y línea. Un precio de paquete con plazo para Movistar Total. Y ningún precio cuando el mensaje era valor.",
      "Las pruebas también confirmaron que los descuentos en porcentaje rendían mejor en planes de menor precio y los descuentos en monto fijo en equipos de mayor precio, medido tanto en métricas de anuncios como de ventas. Los diseñadores recibían briefs con insights en lugar de cifras, y cada pieza tenía un solo objetivo.",
      "Tres piezas son los archivos originales. Las de chip y de valor se reconstruyeron en alta resolución a partir de las originales, y las dos de descuento se recrearon con ofertas ilustrativas para mostrar los formatos probados.",
      "El CTR en paid social subió 45% y el CPC bajó 30%.",
    ],
    captions: ["Cambiarse: el precio completo, bajo", "Sumar una línea: solo la diferencia", "Completar el paquete: el precio combinado", "Paquete: un precio con plazo", "Valor: ningún precio", "Plan de menor precio: porcentaje (recreada)", "Equipo: monto fijo (recreada)"],
  },
  "aws-vanishing-emails": {
    side: "Agencia · VML", metric: "Bronce", metricLabel: "Cannes Lions, Innovación",
    insight: "Cuando las promociones vencen, su huella de carbono se desvanece.",
    body: [
      "Los correos almacenados, sobre todo los promocionales, consumen energía en los centros de datos mucho después de dejar de ser útiles. Casi nadie piensa en eso.",
      "Vanishing Emails permite borrar con un clic todos los correos promocionales vencidos. Co-desarrollo de la idea de producto, guion del video caso, copy del sitio web y presentación junto al director creativo.",
      "Cannes Lions 2024, Bronce en Innovación.",
    ],
  },
};

let LANG = "en";
try { LANG = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en"); } catch (e) { /* storage blocked: keep default */ }
const T = (en, es) => (LANG === "es" ? es : en);

// A case in the active language: Spanish overrides on top of the English base.
function loc(c) {
  const es = LANG === "es" ? ES[c.slug] : null;
  if (!es) return c;
  const images = (c.images || []).map((im, i) => (Array.isArray(im) && es.captions?.[i] ? [im[0], es.captions[i]] : im));
  const mp4s = c.mp4s && c.mp4s.map((m, i) => [m[0], es.mp4Captions?.[i] || m[1]]);
  return { ...c, ...es, images, mp4s };
}

const app = document.getElementById("app");
const foot = document.getElementById("footer");
const NAME = "Sebastian Carrillo Brake";
const MAIL = "scbrake98@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/sebastian-carrillo-brake-a62b37145";
const CV = "assets/cv-sebastian-carrillo-brake.pdf";
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const thumbSrc = (c) => c.thumbUrl || A(c.thumb);
const isSpec = (c) => c.slug.startsWith("spec-");

// Width-to-height ratio of a piece, read from its name: Stories are 9:16, feed pieces on portrait cases 4:5, the rest square
const ratio = (name, c) => (/-(story|vertical)$/.test(name) ? 0.5625 : c.portrait ? 0.8 : 1);

// Muted loop of a spec ad; played only while on screen (see the observer below)
const loopVideo = (c, eager) =>
  `<video class="loop" src="assets/${c.loop}.mp4" poster="${A(c.thumb)}" muted loop playsinline preload="${eager ? "auto" : "none"}" aria-hidden="true"></video>`;

function workView() {
  const all = CASES.map(loc);
  const real = all.filter((c) => !isSpec(c));
  const spec = all.filter(isSpec);
  const reel = ["spec-farmersdog", "spec-starface", "spec-liquidiv"].map((s) => all.find((c) => c.slug === s));

  const card = (c) => `
    <li class="card">
      <a href="#/work/${c.slug}">
        <div class="card-media">${c.tile
          ? `<span class="card-tile"><b>${esc(c.metric)}</b><small>${esc(c.metricLabel)}</small></span>`
          : `<img src="${thumbSrc(c)}" alt="" loading="lazy">`}</div>
        <p class="card-metric"><b>${esc(c.metric)}</b><span>${esc(c.metricLabel)}</span></p>
        <h3>${esc(c.title)}</h3>
        <p class="card-meta">${esc(c.client)} · ${esc(c.side)} · ${c.year}</p>
      </a>
    </li>`;
  const specCard = (c) => `
    <li class="card card-spec">
      <a href="#/work/${c.slug}">
        <div class="card-media">${loopVideo(c, false)}</div>
        <h3>${esc(c.title)}</h3>
        <p class="card-meta">${esc(c.client)} · ${esc(c.metric)} ${esc(c.metricLabel)}</p>
      </a>
    </li>`;
  const brands = ["Movistar", "izipay", "Santander", "AWS &amp; Slalom", "Cementos Pacasmayo", "Cementos Sol", "Viru", "Kulhaus", "Sublime", "UCAL"];
  const industries = T(
    ["Telecom", "Payments", "Banking", "Cloud", "Construction", "Agro-export", "Retail", "Consumer goods", "Education"],
    ["Telecomunicaciones", "Pagos", "Banca", "Nube", "Construcción", "Agroexportación", "Retail", "Consumo masivo", "Educación"]);
  const step = (b, p) => `<li><b>${b}</b><p>${p}</p></li>`;

  return `
    <div class="view">
      <section class="hero dark">
        <div class="wrap">
          <div class="hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">${T("Performance Creative Strategist · Meta, TikTok &amp; Google", "Performance Creative Strategist · Meta, TikTok y Google")}</p>
              <h1 class="display">${T("Ads that say <span class=nb><em>one thing</em>.</span> And sell it.", "Anuncios que dicen <span class=nb><em>una sola cosa</em>.</span> Y la venden.")}</h1>
              <p class="hero-lead">${T(
                "One idea that matters to someone who has never heard of the brand, said plainly. Then the results decide the next round. Agency side at VML for Movistar and izipay. Brand side at UCAL, leading the campaigns and the agencies.",
                "Una idea que le importe a alguien que nunca oyó de la marca, dicha simple. Después, los resultados deciden la siguiente ronda. En agencia, en VML, para Movistar e izipay. En marca, en UCAL, a cargo de las campañas y las agencias.")}</p>
              <div class="actions">
                <a class="btn btn-primary" href="#cases" data-scroll="cases">${T("See the work", "Ver el trabajo")} <span aria-hidden="true">↓</span></a>
                <a class="btn btn-ghost" href="${CV}" target="_blank" rel="noopener">${T("Download CV", "Descargar CV")}</a>
                <a class="btn btn-ghost" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div class="reel" aria-label="${T("Spec ads", "Anuncios especulativos")}">
              ${reel.map((c) => `<a class="phone" href="#/work/${c.slug}">${loopVideo(c, true)}<span>${esc(c.client)}</span></a>`).join("")}
            </div>
          </div>
          <dl class="stats">
            <div class="stat"><dt>CTR, Movistar</dt><dd>+45%</dd></div>
            <div class="stat"><dt>${T("Cost per lead, izipay", "Costo por lead, izipay")}</dt><dd>−40%</dd></div>
            <div class="stat"><dt>${T("Cost per lead, UCAL", "Costo por lead, UCAL")}</dt><dd>−28%</dd></div>
            <div class="stat"><dt>${T("Cannes Lions, Innovation", "Cannes Lions, Innovación")}</dt><dd>${T("Bronze", "Bronce")}</dd></div>
          </dl>
        </div>
      </section>

      <section class="trust" aria-label="${T("Brands and industries", "Marcas e industrias")}">
        <div class="wrap trust-grid">
          <div><h2 class="label">${T("Brands", "Marcas")}</h2><ul>${brands.map((b) => `<li>${b}</li>`).join("")}</ul></div>
          <div><h2 class="label">${T("Industries", "Industrias")}</h2><ul>${industries.map((b) => `<li>${b}</li>`).join("")}</ul></div>
        </div>
      </section>

      <section class="sec" id="cases">
        <div class="wrap">
          <div class="sec-head"><h2>${T("Selected work", "Trabajo seleccionado")}</h2><p>${real.length} ${T("cases · results first", "casos · primero los resultados")}</p></div>
          <ul class="cards">${real.map(card).join("")}</ul>
        </div>
      </section>

      <section class="sec dark">
        <div class="wrap">
          <div class="sec-head"><h2>${T("Spec ads, made with AI", "Anuncios especulativos con IA")}</h2><p>${T("Unsolicited. Each one: a benchmark, a brief and hooks to A/B test.", "Sin encargo. Cada uno: benchmark, brief y ganchos para prueba A/B.")}</p></div>
          <ul class="cards cards-spec">${spec.map(specCard).join("")}</ul>
        </div>
      </section>

      <section class="sec" aria-label="${T("How the work gets done", "Cómo se hace el trabajo")}">
        <div class="wrap">
          <div class="sec-head"><h2>${T("How I work", "Cómo trabajo")}</h2><p>${T("The loop behind every case", "El ciclo detrás de cada caso")}</p></div>
          <ol class="steps">
            ${step(T("Read the data", "Leer los datos"), T(
              "CTR, CPC, cost per lead and sales across Meta, TikTok and Google. KPI reporting automated with Claude, so decisions never wait for a monthly report.",
              "CTR, CPC, costo por lead y ventas en Meta, TikTok y Google. Reportes de KPIs automatizados con Claude, para que las decisiones no esperen un reporte mensual."))}
            ${step(T("Find the angle", "Encontrar el ángulo"), T(
              "Competitor ads pulled at scale from the Meta Ad Library, social listening and one hypothesis per product and audience.",
              "Anuncios de la competencia extraídos a escala de la Biblioteca de anuncios de Meta, social listening y una hipótesis por producto y audiencia."))}
            ${step(T("Brief and produce", "Briefear y producir"), T(
              "Briefs built on insights designers can act on, and prompt templates by product that ship up to 10 variations a day.",
              "Briefs con insights que el equipo de diseño puede ejecutar, y plantillas de prompts por producto que entregan hasta 10 variaciones al día."))}
            ${step(T("Test and iterate", "Probar e iterar"), T(
              "Keep the winners, change one variable at a time (hook, copy, type, layout) and start the next round.",
              "Se quedan los ganadores, se cambia una variable a la vez (gancho, copy, tipografía, layout) y empieza la siguiente ronda."))}
          </ol>
        </div>
      </section>
    </div>`;
}

// The automated reporting loop, drawn in HTML so it follows the language and the screen
function flowDiagram() {
  const box = (cls, small, b, p) => `<li class="flow-box${cls}"><small>${small}</small><b>${b}</b><p>${p}</p></li>`;
  return `
    <figure class="flow">
      <ol>
        <li class="flow-src"><span>Meta Ads</span><span>Google Ads</span></li>
        ${box(" is-dark", T("Automated", "Automatizado"), T("Claude + MCP connectors", "Claude + conectores MCP"), T("Pull the numbers from both platforms", "Traen los números de ambas plataformas"))}
        ${box("", T("Ready to read", "Listo para leer"), T("One report for the team", "Un solo reporte para el equipo"), T("Winners, losers and what changed", "Qué ganó, qué perdió y qué cambió"))}
        ${box("", T("Decision", "Decisión"), T("Next round of concepts", "Siguiente ronda de conceptos"), T("Keep, cut or iterate", "Mantener, cortar o iterar"))}
      </ol>
      <figcaption>${T("<b>New ads go live</b> and the loop starts again, without waiting for a monthly report.", "<b>Los anuncios nuevos salen</b> y el ciclo empieza otra vez, sin esperar un reporte mensual.")}</figcaption>
    </figure>`;
}

function caseView(slug) {
  const i = CASES.findIndex((c) => c.slug === slug);
  if (i < 0) return workView();
  const c = loc(CASES[i]);
  const next = loc(CASES[(i + 1) % CASES.length]);
  const spec = isSpec(c) || c.made;
  const imgs = (c.images || []).map((im) => (Array.isArray(im) ? { name: im[0], caption: im[1] } : { name: im }));
  const fig = ({ name, caption }) => `<figure style="--ar:${ratio(name, c)}"><img src="${A(name)}" alt="${esc(caption || c.title)}" loading="lazy" data-zoom>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
  const videoFig = (n, cap) => `<figure style="--ar:0.5625"><video src="assets/${n}.mp4" poster="${A(n)}" controls playsinline preload="none"></video><figcaption>${esc(cap)}</figcaption></figure>`;
  const label = (en, es) => `<h2 class="label">${T(en, es)}</h2>`;
  const brief = c.brief ? `${label("The brief", "El brief")}<dl class="brief">${c.brief.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "";

  // What opens the case: a campaign strip, the hooks next to their brief, a film or the diagram
  const media = c.strip && c.mp4 ? `<div class="jrow strip">${videoFig(c.mp4, "Reel")}${imgs.map(fig).join("")}</div><section class="brief-row">${brief}</section>`
    : c.mp4s ? `<div class="hooks"><div class="hooks-videos">${c.mp4s.map(([n, cap]) => videoFig(n, cap)).join("")}</div><section class="hooks-brief">${brief}</section></div>`
    : c.video ? `<div class="embed"><iframe src="${c.video}" title="${esc(c.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
    : c.flow ? flowDiagram() : "";

  // Statics as justified rows: every row fills the width and nothing is cropped
  let rows = "";
  if (!c.strip && imgs.length) {
    const rest = imgs.slice();
    const sizes = (c.rows || []).slice();
    while (rest.length) rows += `<div class="jrow">${rest.splice(0, sizes.shift() || 3).map(fig).join("")}</div>`;
  }

  // Spec cases keep their production notes apart from the strategy
  const paras = spec ? c.body.slice(0, -1) : c.body;
  const isResult = (p, k) => !spec && k === paras.length - 1 && p.length < 90;
  const idea = `<div class="idea">${label("The idea", "La idea")}<p>${esc(c.insight)}</p></div>`;
  const done = `<div class="done">${label("What was done", "Qué se hizo")}${paras.map((p, k) => `<p${isResult(p, k) ? ' class="result"' : ""}>${esc(p)}</p>`).join("")}</div>`;
  const made = spec ? `<div class="made">${label("How it was made", "Cómo se hizo")}<p>${esc(c.body[c.body.length - 1])}</p></div>` : "";
  const body = rows
    ? `<div class="case-body with-gallery${paras.join("").length > 900 ? " is-long" : ""}"><div class="case-col">${idea}${done}${made}</div><div class="case-col">${rows}</div></div>`
    : `<div class="case-body"><div class="case-col">${idea}${made}</div><div class="case-col">${done}</div></div>`;

  return `
    <article class="view">
      <header class="mast dark">
        <div class="wrap">
          <a class="back" href="#/work">${T("← All work", "← Todo el trabajo")}</a>
          <div class="mast-grid">
            <div>
              <p class="eyebrow">${esc(c.client)} · ${esc(c.side)} · ${c.year}</p>
              <h1 class="display">${esc(c.title)}</h1>
            </div>
            <p class="mast-metric"><b>${esc(c.metric)}</b><span>${esc(c.metricLabel)}</span></p>
          </div>
        </div>
      </header>
      <div class="case"><div class="wrap">${media}${body}</div></div>
      <a class="next-case" href="#/work/${next.slug}">
        <div class="wrap"><span class="label">${T("Next case", "Siguiente caso")} · ${esc(next.client)}</span><b>${esc(next.title)} <i aria-hidden="true">→</i></b></div>
      </a>
    </article>`;
}

function aboutView() {
  const job = (b, span, p) => `<li><b>${b}</b><span>${span}</span><p>${p}</p></li>`;
  const chips = (list) => `<ul class="chips">${list.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  return `
    <div class="view">
      <header class="mast dark">
        <div class="wrap about-mast">
          <div>
            <p class="eyebrow">${T("About", "Perfil")}</p>
            <h1 class="display">${T(
              "<span>Agency craft.</span> <span><em>Client</em> accountability.</span>",
              "<span>Oficio de agencia.</span> <span>Responsabilidad de <span class=nb><em>cliente</em>.</span></span>")}</h1>
          </div>
          <div>
            <p class="lead">${T(
              "Every piece I brief has one objective, which keeps feedback honest and fast. When something is not working, I explain the objective and the reason, not just the fix. That is why I am usually the one asked to lead big campaigns, crisis messages and the work with agencies. Along the way I automate whatever slows the team down, so the next round starts sooner.",
              "Cada pieza que briefeo tiene un solo objetivo, y eso mantiene el feedback honesto y rápido. Cuando algo no funciona, explico el objetivo y la razón, no solo el arreglo. Por eso suelo ser a quien le piden liderar las campañas grandes, los mensajes de crisis y el trabajo con agencias. En el camino automatizo lo que frena al equipo, para que la siguiente ronda empiece antes.")}</p>
            <ul class="facts">
              <li>${T("Lima, Peru (GMT-5)", "Lima, Perú (GMT-5)")}</li>
              <li>${T("English C1 (Cambridge CAE)", "Inglés C1 (Cambridge CAE)")}</li>
              <li>${T("Spanish, native", "Español nativo")}</li>
            </ul>
          </div>
        </div>
      </header>
      <section class="sec">
        <div class="wrap about-cols">
          <div class="block">
            <h2 class="label">${T("Experience", "Experiencia")}</h2>
            <ul class="timeline">
              ${job("UCAL · Communications Coordinator, Marketing", T("2026 – Present", "2026 – Actualidad"), T(
                "In charge of all external communications: paid digital ads, organic content, OOH and press. AI production, UGC creators and results presented to the CEO and board.",
                "A cargo de toda la comunicación externa: pauta digital, contenido orgánico, OOH y prensa. Producción con IA, creadores UGC y resultados presentados al CEO y al directorio."))}
              ${job("VML · Senior Data Strategist", "2025 – 2026", T(
                "Brand and communication strategy for Santander Consumer Peru, Cementos Sol and izipay, with data-driven insights so creative teams worked toward each client's business objective. Trained 100+ people in applied AI.",
                "Estrategia de marca y de comunicación para Santander Consumer Perú, Cementos Sol e izipay, con insights basados en datos para que los equipos creativos trabajaran hacia el objetivo de negocio de cada cliente. Capacitación en IA aplicada a más de 100 personas."))}
              ${job("VML · Performance Lead", "2024 – 2025", T(
                "Movistar Peru's Creative Excellence program: CTR +45%, CPC −30%.",
                "Programa Creative Excellence de Movistar Perú: CTR +45%, CPC −30%."))}
              ${job("VML · Senior Copywriter", "2023 – 2024", T(
                "izipay lead generation: cost per lead −40%, leads +17%. Effie Gold, Silver and Bronze. Cannes Lions Bronze for AWS &amp; Slalom.",
                "Generación de leads para izipay: costo por lead −40%, leads +17%. Effie Oro, Plata y Bronce. Cannes Lions Bronce para AWS &amp; Slalom."))}
              ${job("VML · Senior Content Manager", "2022 – 2023", T(
                "Content for Cementos Pacasmayo, Viru and Kulhaus, plus a consumer electronics brand: construction, agro-export, retail and consumer tech.",
                "Contenido para Cementos Pacasmayo, Viru y Kulhaus, además de una marca de tecnología de consumo: construcción, agroexportación, retail y tecnología."))}
              ${job("Fiverr · Creative Copywriter", "2016 – 2022", T(
                "English-language copy for international clients.",
                "Copy en inglés para clientes internacionales."))}
            </ul>
          </div>
          <div>
            <div class="block">
              <h2 class="label">${T("Recognition", "Premios")}</h2>
              <ul class="timeline">
                ${job(T("Cannes Lions · Bronze, Innovation", "Cannes Lions · Bronce, Innovación"), "2024", 'AWS &amp; Slalom, "Vanishing Emails".')}
                ${job(T("Effie Awards · Gold, Silver and Bronze", "Effie Awards · Oro, Plata y Bronce"), "2024", 'izipay, "Con izipay recibes el dinero de tus ventas En One".')}
              </ul>
            </div>
            <div class="block">
              <h2 class="label">${T("Also", "Además")}</h2>
              <ul class="timeline">
                ${job(T("Effie Awards case writer", "Redacción de casos Effie"), "VML", T(
                  "Entries for Nestlé, izipay and UTP: each campaign distilled into its strongest results, and why it worked.",
                  "Casos para Nestlé, izipay y UTP: cada campaña reducida a sus resultados más fuertes y a por qué funcionó."))}
                ${job("The Future 100", "VML", T(
                  "Research and writing for The Future 100, VML's annual trends report.",
                  "Investigación y redacción para The Future 100, el reporte anual de tendencias de VML."))}
                ${job(T("AI workshops", "Talleres de IA"), T("2024 – Present", "2024 – Actualidad"), T(
                  "Practical generative AI workshops for teams at Nestlé, Interbank, Intercorp, La Rambla, La Tinka, PUCP and WPP.",
                  "Talleres prácticos de IA generativa para equipos de Nestlé, Interbank, Intercorp, La Rambla, La Tinka, PUCP y WPP."))}
              </ul>
            </div>
            <div class="block">
              <h2 class="label">${T("Education", "Educación")}</h2>
              <ul class="timeline">${job(T("Bachelor's Degree in Communication Sciences", "Bachiller en Ciencias de la Comunicación"), "2021", "Universidad de Lima")}</ul>
            </div>
          </div>
        </div>
      </section>
      <section class="sec wash">
        <div class="wrap">
          <div class="sec-head"><h2>${T("Toolkit", "Herramientas")}</h2></div>
          <div class="toolkit">
            <div><h3 class="label">${T("Strategy &amp; performance", "Estrategia y performance")}</h3>
              ${chips([T("Creative briefs", "Briefs creativos"), T("Angle &amp; hook research", "Investigación de ángulos y ganchos"), "Meta Ad Library", T("A/B testing", "Pruebas A/B"), "Meta Ads Manager", "TikTok Ads Manager", "Google Ads", "Social listening"])}</div>
            <div><h3 class="label">${T("AI &amp; production", "IA y producción")}</h3>
              ${chips(["ChatGPT", "Claude", "Gemini", "Perplexity", "Midjourney", "Nano Banana", "Higgsfield", "Google Flow", "Veo 3", "Kling", "ElevenLabs", "Canva", "CapCut", "Premiere Pro", "Remotion", "Lovable", "Apps Script"])}</div>
          </div>
        </div>
      </section>
    </div>`;
}

const contactLinks = () => `
  <a href="mailto:${MAIL}"><b>${MAIL}</b><span>${T("Email", "Correo")}</span></a>
  <a href="${LINKEDIN}" target="_blank" rel="noopener"><b>LinkedIn</b><span>${T("Profile ↗", "Perfil ↗")}</span></a>
  <a href="${CV}" target="_blank" rel="noopener"><b>CV</b><span>PDF ↓</span></a>`;

function contactView() {
  return `
    <section class="view contact dark">
      <div class="wrap contact-grid">
        <div>
          <p class="eyebrow">${T("Contact", "Contacto")}</p>
          <h1 class="display">${T("Let's make ads that <em>earn</em> their budget.", "Hagamos anuncios que <em>se ganen</em> su presupuesto.")}</h1>
        </div>
        <div class="contact-links">
          ${contactLinks()}
          <a href="${BEHANCE}" target="_blank" rel="noopener"><b>Behance</b><span>${T("Earlier work ↗", "Trabajo anterior ↗")}</span></a>
        </div>
      </div>
    </section>`;
}

// Footer: the invitation to talk on every page but Contact, where it would repeat the page
function footer(tab) {
  const cta = tab === "contact" ? "" : `
      <div class="foot-cta">
        <p class="display">${T("Let's make ads that <em>earn</em> their budget.", "Hagamos anuncios que <em>se ganen</em> su presupuesto.")}</p>
        <div class="contact-links">${contactLinks()}</div>
      </div>`;
  foot.innerHTML = `
    <div class="wrap">${cta}
      <div class="foot-base"><span>${NAME} · Creative Strategist</span><span>${T("Lima, Peru (GMT-5)", "Lima, Perú (GMT-5)")}</span></div>
    </div>`;
}

// Text that lives in index.html rather than in a view
function chrome(tab, slug) {
  document.documentElement.lang = LANG;
  const c = slug && CASES.find((x) => x.slug === slug);
  const page = c ? loc(c).title : tab === "about" ? T("About", "Perfil") : tab === "contact" ? T("Contact", "Contacto") : "";
  document.title = `${page ? page + " · " : ""}${NAME} · Creative Strategist`;
  const labels = { work: T("Work", "Trabajo"), about: T("About", "Perfil"), contact: T("Contact", "Contacto") };
  document.querySelectorAll(".tabs a").forEach((a) => {
    a.textContent = labels[a.dataset.tab];
    const on = a.dataset.tab === tab;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  document.querySelector(".skip").textContent = T("Skip to content", "Saltar al contenido");
  footer(tab);
}

// Spec loops play only while on screen, and never for people who prefer reduced motion
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.35 })
  : null;
function watchLoops() {
  if (calm || !io) return;
  io.disconnect();
  document.querySelectorAll("video.loop").forEach((v) => io.observe(v));
}

// Going back to a page returns to where the reader left it; following a link starts at the top
const seen = {};
let here = location.hash || "#/work";
let followed = false;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function render(keepScroll) {
  const hash = location.hash || "#/work";
  const [, part = "work", slug] = hash.split("/");
  const tab = ["about", "contact"].includes(part) ? part : "work";
  const back = !followed && seen[hash];
  chrome(tab, tab === "work" ? slug : null);
  app.innerHTML = tab === "about" ? aboutView() : tab === "contact" ? contactView() : slug ? caseView(slug) : workView();
  here = hash;
  if (keepScroll !== true) window.scrollTo({ top: back || 0, behavior: "instant" });
  followed = false;
  watchLoops();
}

// Language toggle: re-render in place, keep the reader where they were
document.querySelector(".lang").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-lang]");
  if (!b || b.dataset.lang === LANG) return;
  LANG = b.dataset.lang;
  try { localStorage.setItem("lang", LANG); } catch (err) { /* storage blocked */ }
  render(true);
});

document.addEventListener("click", (e) => {
  // Buttons that point at a section of the page, not a route
  const s = e.target.closest("[data-scroll]");
  if (s) {
    e.preventDefault();
    document.getElementById(s.dataset.scroll)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    return;
  }
  if (e.target.closest('a[href^="#/"]')) followed = true;
});

// Only one ad plays at a time
document.addEventListener("play", (e) => {
  if (!e.target.matches?.("video[controls]")) return;
  document.querySelectorAll("video[controls]").forEach((v) => { if (v !== e.target) v.pause(); });
}, true);

// Lightbox: every static on the page, with arrows to move between them
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector("figcaption");
let shots = [], at = 0, opener = null;
function show(n) {
  at = (n + shots.length) % shots.length;
  lbImg.src = shots[at].src;
  lbImg.alt = shots[at].alt;
  const cap = shots[at].closest("figure")?.querySelector("figcaption")?.textContent || "";
  lbCap.textContent = shots.length > 1 ? `${at + 1} / ${shots.length}${cap ? " · " + cap : ""}` : cap;
}
function closeLb() {
  lb.hidden = true;
  document.body.classList.remove("locked");
  opener?.focus?.();
}
app.addEventListener("click", (e) => {
  const img = e.target.closest("img[data-zoom]");
  if (!img) return;
  shots = [...app.querySelectorAll("img[data-zoom]")];
  opener = document.activeElement;
  lb.classList.toggle("single", shots.length < 2);
  lb.querySelector(".lb-close").textContent = T("Close", "Cerrar");
  show(shots.indexOf(img));
  lb.hidden = false;
  document.body.classList.add("locked");
  lb.querySelector(".lb-close").focus();
});
lb.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (b) show(at + Number(b.dataset.step));
  else if (e.target !== lbImg) closeLb();
});
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") show(at + 1);
  if (e.key === "ArrowLeft") show(at - 1);
});

// Remember where each page was left, ignoring the jump that a new page causes
window.addEventListener("scroll", () => { if ((location.hash || "#/work") === here) seen[here] = window.scrollY; }, { passive: true });
window.addEventListener("hashchange", () => render());
render();
