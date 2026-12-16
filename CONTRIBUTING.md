# Kā ieteikt izmaiņas Rajona Novusa Turnīra lapā

Lapa: https://v0-rajona-novusa-turnirs.vercel.app
Kods: https://github.com/jpugulis/novuss

Repozitorijs ir publisks: jebkurš var ieteikt izmaiņas ar **pull request** (PR). Tavas izmaiņas lapā
parādās tikai tad, kad Jānis tās pārskata un apstiprina (merge). Pēc tam Vercel lapu publicē
automātiski pāris minūšu laikā.

Vajag tikai bezmaksas GitHub kontu.

## A. Mazs teksta labojums (bez programmēšanas)

1. Atver failu GitHub, piemēram `components/next-tournament.tsx`.
2. Spied zīmuļa ikonu (**Edit this file**) — GitHub piedāvās izveidot savu kopiju (fork), piekrīti.
3. Izlabo tekstu, apakšā spied **Commit changes…** → **Propose changes** → **Create pull request**.
4. Īsi uzraksti, ko un kāpēc mainīji.

## B. Lielākas izmaiņas (uz sava datora)

Vajag: Git, Node.js 20+ un pnpm (`npm i -g pnpm`). Ērtāk ar GitHub CLI (`gh`).

```bash
gh repo fork jpugulis/novuss --clone   # izveido savu kopiju un nolejupielādē
cd novuss
git checkout -b mana-izmaina           # jauns zars katrai izmaiņai
pnpm install
pnpm dev                               # lapa atveras http://localhost:3000
```

Kad izmaiņas gatavas:

```bash
pnpm lint && pnpm build                # abiem jāiziet bez kļūdām
git add -A
git commit -m "Īss apraksts, ko mainīju"
git push -u origin mana-izmaina
gh pr create --repo jpugulis/novuss --base main   # atver PR uz Jāņa repo
```

Bez `gh`: izveido fork ar pogu **Fork** GitHub lapā, klonē savu kopiju, un pēc `git push` GitHub
pats piedāvās pogu **Compare & pull request**.

## Noteikumi

- **Viens PR = viena izmaiņa.** Apraksti, ko mainīji; vizuālām izmaiņām pievieno ekrānuzņēmumu.
- **Turnīru rezultātus** (`lib/seasons.generated.json`, `lib/players.json`) katru mēnesi atjauno Jānis
  pēc tablo foto (sk. `TURNIRA-ATJAUNOSANA.md`). Ja pamani kļūdu rezultātos, labāk atver **Issue**
  vai PR ar paskaidrojumu un avotu (tablo foto).
- **Bildes** liek `public/images/` un pievieno sarakstam `galleryImages` failā `lib/tournament-data.ts`
  (ar parakstu un gadu). Lūdzu, ne lielākas par ~3 MB; animācijas kā `.webp`, nevis GIF.
- Nepievieno paroles, atslēgas vai citus noslēpumus. Jaunus ārējos servisus (skripti, iframe, fonti no
  citām lapām) bloķē drošības iestatījumi `next.config.mjs` — ja tādu vajag, paskaidro PR aprakstā.
- Lapas teksti ir latviešu valodā.

## Ja izmanto AI aģentu (Claude, Codex u.c.)

Iedod aģentam šo failu vai saiti uz to un pasaki, ko gribi mainīt. Aģentam noderīgi fakti:

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, framer-motion; pakotņu pārvaldnieks
  **pnpm** (nevis npm/yarn). Lapa ir viena: `app/page.tsx` saliek sadaļas no `components/`.
- Galvenie faili: `components/next-tournament.tsx` (nākamais turnīrs), `components/gallery-section.tsx`
  un `lib/tournament-data.ts` (galerija, sezonu komentāri), `lib/seasons.generated.json` (rezultāti),
  `next.config.mjs` (drošības galvenes, CSP).
- Pirms PR: `pnpm lint` un `pnpm build` bez kļūdām. Strādā savā fork zarā, PR uz `jpugulis/novuss` `main`.
- Nemaini atkarību versijas vai `pnpm-lock.yaml`, ja uzdevums to neprasa.
