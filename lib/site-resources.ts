export const SITE_ORIGIN = "https://www.kokovit.si";

export const sitePages = [
    {
        path: "/",
        title: "Kokovit – naravni substrat",
        description: "Naravni substrat Kokovit za visoke grede, vrtove in rastlinjake.",
        markdown: `# Kokovit – naravni substrat

Kokovit je visokokakovosten naravni substrat iz kokosovih vlaken, šote in drugih organskih snovi. Namenjen je visokim gredam, vrtovom, rastlinjakom in okrasnim gredam.

## Raziščite Kokovit

- [O nas](/onas): spoznajte podjetje in zgodbo izdelka.
- [Uporaba](/uporaba): navodila za uporabo substrata.
- [Izdelki](/trgovina): izberite velikost pakiranja.
- [Partnerji](/partnerji): poiščite prodajna mesta.
- [Splošni pogoji](/splosni-pogoji)
- [Politika zasebnosti](/politika-zasebnosti)
- [Politika piškotkov](/politika-piskotkov)`,
    },
    { path: "/onas", title: "O nas – Kokovit", description: "Spoznajte Kokovit in naravni substrat.", markdown: "# O nas\n\nSpoznajte podjetje Kokovit in naš naravni substrat za vrtnarjenje." },
    { path: "/uporaba", title: "Uporaba substrata – Kokovit", description: "Navodila za uporabo Kokovit substrata.", markdown: "# Uporaba\n\nNavodila in nasveti za uporabo Kokovit substrata pri vrtnarjenju." },
    { path: "/partnerji", title: "Partnerji – Kokovit", description: "Prodajna mesta in partnerji Kokovit.", markdown: "# Partnerji\n\nPoiščite prodajna mesta in partnerje Kokovit." },
    { path: "/kolekcija", title: "Kolekcija – Kokovit", description: "Izdelki iz kolekcije Kokovit.", markdown: "# Kolekcija\n\nOglejte si kolekcijo izdelkov Kokovit." },
    { path: "/izdelki/45l", title: "Kokovit 45 l", description: "Kokovit substrat v 45-litrskem pakiranju.", markdown: "# Kokovit 45 l\n\nNaravni Kokovit substrat v 45-litrskem pakiranju." },
    { path: "/izdelki/70l", title: "Kokovit 70 l", description: "Kokovit substrat v 70-litrskem pakiranju.", markdown: "# Kokovit 70 l\n\nNaravni Kokovit substrat v 70-litrskem pakiranju." },
    { path: "/izdelki/bigbag", title: "Kokovit Big Bag", description: "Kokovit substrat v pakiranju Big Bag.", markdown: "# Kokovit Big Bag\n\nNaravni Kokovit substrat v pakiranju Big Bag." },
    { path: "/trgovina", title: "Trgovina – Kokovit", description: "Izberite in naročite Kokovit substrat.", markdown: "# Trgovina\n\nIzberite Kokovit substrat in pakiranje." },
    { path: "/trgovina/kolekcija", title: "Kolekcija – Kokovit", description: "Izdelki iz kolekcije Kokovit.", markdown: "# Kolekcija\n\nOglejte si izdelke iz kolekcije Kokovit." },
    { path: "/trgovina/substrat", title: "Substrat – Kokovit", description: "Pakiranja Kokovit substrata.", markdown: "# Substrat\n\nOglejte si razpoložljiva pakiranja Kokovit substrata." },
    { path: "/docs/api", title: "Kokovit API", description: "Dokumentacija za javni MCP endpoint Kokovit.", markdown: "# Kokovit API\n\nRead-only MCP endpoint za odkrivanje javnih strani Kokovit. Podpira inicializacijo, seznam orodij in orodje `list_public_pages`.\n\n- OpenAPI: [/api/openapi.json](/api/openapi.json)\n- Health: [/api/health](/api/health)\n- MCP server card: [/.well-known/mcp/server-card.json](/.well-known/mcp/server-card.json)" },
    { path: "/splosni-pogoji", title: "Splošni pogoji – Kokovit", description: "Splošni pogoji poslovanja Kokovit.", markdown: "# Splošni pogoji\n\nPreberite splošne pogoje poslovanja Kokovit." },
    { path: "/politika-zasebnosti", title: "Politika zasebnosti – Kokovit", description: "Informacije o obdelavi osebnih podatkov.", markdown: "# Politika zasebnosti\n\nPreberite, kako Kokovit obdeluje osebne podatke." },
    { path: "/politika-piskotkov", title: "Politika piškotkov – Kokovit", description: "Informacije o uporabi piškotkov.", markdown: "# Politika piškotkov\n\nPreberite informacije o piškotkih na spletni strani Kokovit." },
] as const;
