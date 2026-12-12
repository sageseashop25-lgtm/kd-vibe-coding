# Presenter Script — Developing Taste in Vibe Coding

**Format:** 22 slides · ~45 minutes · bilingual (English `EN` / Malay `MS`)
**How to use:** Each slide block starts with a **cue line** (slide number, time, what to click). Read the `EN` line, then the `MS` line — or switch mid-sentence. Lines in *italics* are stage directions, not spoken.

**Keyboard:** `→` / `Space` = next · `←` = back · `C` = slide grid · `F` = fullscreen · `R` = reset deck.

---

## Timing overview

| Slide | Segment | Time | Running |
|---|---|---|---|
| 01 | Welcome | 1:30 | 1:30 |
| 02 | The Door Knob Test | 2:00 | 3:30 |
| 03 | UI vs UX | 1:30 | 5:00 |
| 04 | Good vs Bad UX | 2:00 | 7:00 |
| 05 | AI Slop | 2:00 | 9:00 |
| 06 | Why Taste Matters | 2:00 | 11:00 |
| 07 | Constraints Create Creativity | 2:30 | 13:30 |
| 08 | Visual Direction | 2:00 | 15:30 |
| 09 | Design Language | 2:30 | 18:00 |
| 10 | Mood Board Builder | 2:30 | 20:30 |
| 11 | Why Tailwind Wins | 1:30 | 22:00 |
| 12 | DESIGN.md | 2:00 | 24:00 |
| 13 | README.md | 1:30 | 25:30 |
| 14 | AGENT.md | 1:30 | 27:00 |
| 15 | The Vibe Coding Workflow | 2:00 | 29:00 |
| 16 | Ask Better Questions | 2:00 | 31:00 |
| 17 | Final Taste Challenge | 3:30 | 34:30 |
| 18 | Resources | 1:30 | 36:00 |
| 19 | AI in the Creative World | 2:00 | 38:00 |
| 20 | The 10 Rules | 2:00 | 40:00 |
| 21 | MyRakyat Digital | 5:00 | 45:00 |
| 22 | Feedback / QR | 0:30 | 45:30 |

*Buffer: trim the interactive slides (07, 10, 17) if you need to land under 40 minutes.*

---

## Slide 01 — Welcome · 1:30

*Cue: deck opens here. Click **Start Journey** when ready.*

**EN:** "Welcome. This is *Developing Taste in Vibe Coding* — a hands-on workshop for AI builders, brought to you by Kracked Devs. Here's the one idea to hold onto: AI can generate. Taste decides. In the next forty minutes I want to move you from *making things with AI* to *recognising what's worth making*. You'll leave with a taste score — measured, not guessed — and one shift in how you work: the bottleneck is no longer making. It's recognising. So the goal today is not to become better at prompting. **It's to become better at making design decisions.**"

**MS:** "Selamat datang. Ini *Developing Taste in Vibe Coding* — bengal praktikal untuk pembina AI, dibawakan oleh Kracked Devs. Satu idea untuk anda pegang: AI boleh menjana, citarasa yang menentukan. Dalam empat puluh minit ini, saya mahu membawa anda daripada sekadar *membina* kepada *mengenali apa yang baik*. Matlamatnya bukan jadi lebih baik menulis prompt — **matlamatnya ialah menjadi lebih baik membuat keputusan reka bentuk.**"

---

## Slide 02 — The Door Knob Test · 2:00

*Cue: click **Try it** on Door A, then Door B. Let the room react.*

**EN:** "Two doors. Same size, same wall, same room behind them. Go ahead — try to open each one. Door A first. … Door B. Most people pull the gold handle, then stop. The second door opens in one try. This is the door knob test, and it's about something called *affordance* — a clue about how to use something. Door A is prettier. Door B tells you what to do in under a second. Now, which is better UX? The gold handle, or the easy-to-understand one? It's the easy-to-understand handle. Users care about clarity more than aesthetics. A handle that needs a label is a design that failed to explain itself. **Beautiful things can still be confusing — design is not decoration.**"

**MS:** "Dua pintu. Sama saiz, sama dinding, sama bilik di sebaliknya. Cuba buka setiap satu. Pintu A dulu. … Pintu B sekarang. Kebanyakan orang tarik pemegang emas itu, lalu terhenti. Pintu kedua terbuka pada cubaan pertama. Ini dipanggil *affordance* — petunjuk tentang cara guna sesuatu. Pint A lebih cantik. Door B beritahu apa yang perlu dibuat dalam masa kurang dari satu saat. Persoalannya: mana satu UX yang lebih baik? Pemegang yang mudah difahami. Pengguna mengutamakan kejelasan berbanding estetik. Pemegang yang perlu label ialah reka bentuk yang gagal menerangkan dirinya. **Benda yang cantik pun boleh mengelirukan — reka bentuk bukan sekadar hiasan.**"

*Key line to repeat:* "If the user has to think, the design has already cost you."

---

## Slide 03 — UI vs UX · 1:30

*Cue: switch the lens — click **UI Looks**, then **UX Works**.*

**EN:** "Same product, two different jobs. Watch what changes when I switch the lens. In the UI lens you see colour, type, radius, shadow, spacing, icon weight — things you can screenshot. In the UX lens you see a sequence: the cart shows the total before committing, the address autofills from the last order, payment is one tap, confirmation arrives in eleven seconds. Those you cannot screenshot — but you can feel them. So: which of these is UI? A purple button, fast checkout, good search, clear navigation? The purple button. Colours and visuals are UI. Behaviour is UX. **UI is how something looks. UX is how something works.**"

**MS:** "Produk yang sama, dua kerja yang berbeza. Tengok apa yang berubah bila saya tukar lensa. Dalam lensa UI anda nampak warna, tipografi, lengkung, bayang, jarak, berat ikon — benda yang boleh di-screenshot. Dalam lensa UX anda nampak urutan: gerobak tunjuk jumlah sebelum komit, alamat diisi automatik, bayaran satu sentuhan, pengesahan tiba dalam sebelas saat. Benda ini tak boleh di-screenshot — tapi boleh dirasai. Jadi, mana satukah UI? Butang ungu, daftar keluar pantas, carian baik, navigasi jelas? Butang ungu. Warna dan visual ialah UI. Perilaku ialah UX. **UI ialah rupa sesuatu. UX ialah cara ia berfungsi.**"

---

## Slide 04 — Good vs Bad UX · 2:00

*Cue: vote on Pair 01 and Pair 02 — click a side before the answer reveals. Remind them the zoom button is only for preview.*

**EN:** "Real interfaces, same job. Vote before the answer appears. Pair one — a revenue dashboard: left or right? Pair two — a sprint board: left or right? The left one, in both pairs. You already knew. The interesting question is *why* you knew so fast. Look for four signals. Hierarchy — one thing is clearly first, everything else waits. Spacing — grouped things belong together, gaps carry meaning. Readability — comfortable line length, real contrast, calm type. Accessibility — colour is never the only signal, and targets are large. **The prettiest interface is not always the easiest interface.**"

**MS:** "Antara muka sebenar, kerja yang sama. Undi sebelum jawapan muncul. Pasangan satu — papan pendapatan: kiri atau kanan? Pasangan dua — papan sprint: kiri atau kanan? Yang kiri, kedua-duanya. Anda dah tahu. Soalan yang menarik ialah *kenapa* anda tahu secepat itu. Cari empat isyarat. Hierarki — satu benda jelas duluan, selebihnya menunggu. Jarak — benda berkumpul itu milik bersama, ruang kosong ada makna. Kebolehbacaan — panjang baris yang selesa, kontras sebenar, taip yang tenang. Kebolehaksesan — warna bukan satu-satunya isyarat, dan sasaran besar. **Antara muka paling cantik tidak semestinya paling mudah digunakan.**"

---

## Slide 05 — AI Slop · 2:00

*Cue: let them scan the four sites. Click an answer — note the explanation now changes for each wrong choice.*

**EN:** "Four sites, all generated from one lazy prompt. One of them loses your trust in under three seconds. Have a look. Which feels least trustworthy — A, B, C or D? It's Site C — but they all share the disease. Site C has no hierarchy at all: nine equal pastel cards, three competing actions, nothing to read first. When everything shouts equally, nothing is trusted. If you picked A, B or D, the explanation on screen tells you why that one still worked — and why C was worse. AI slop usually contains too many colours, inconsistent styles, random spacing and no hierarchy. Here's the point: **AI slop is not an AI problem. It is a decision-making problem.**"

**MS:** "Empat laman, semuanya dijana daripada satu prompt yang malas. Satu daripadanya hilang kepercayaan anda dalam masa kurang dari tiga saat. Tengok baik-baik. Mana satu rasa paling tidak dipercayai — A, B, C atau D? Laman C — tapi semuanya menghidap penyakit yang sama. Laman C tiada hierarki langsung: sembilan kad pastel yang sama rata, tiga tindakan bersaing, tiada apa untuk dibaca dahulu. Bila semuanya menjerit sama kuat, tiada apa yang dipercayai. Kalau anda pilih A, B atau D, penjelasan di skrin beritahu kenapa pilihan itu masih berfungsi — dan kenapa C lebih teruk. AI slop biasanya ada terlalu banyak warna, gaya tidak konsisten, jarak rawak dan tiada hierarki. Intinya: **AI slop bukan masalah AI. Ia masalah membuat keputusan.**"

---

## Slide 06 — Why Taste Matters · 2:00

*Cue: point at the prompt card, then the two mocks (open the Website A live link at coffee-cart-studio.vercel.app if useful), then the always-visible explanation card.*

**EN:** "Same prompt, same model, same afternoon — two completely different results. Here's the prompt: *'Build a landing page for a coffee subscription.'* Website A — labelled simply 'Direction', and you can open the live build at coffee-cart-studio.vercel.app — says 'BeanBox', 'Start Your Coffee Journey Today', three CTAs. Website B: 'Roast & Ritual', 'Small-batch, roasted Tuesdays', 'Good coffee, on a schedule you set.' Why is B better? Better taste — not a better prompt. Website B got a real point of view: a name, a voice, a constraint, a hierarchy. AI follows direction. Direction comes from humans. The prompt was identical — the decisions were not. And that's the whole argument in three sentences: taste is the ability to recognise which of two acceptable answers is the better one. The same prompt produced both coffee sites — the tool did not change, the judgement behind it did. **Every time you pick, reject and refine an AI output, you are training the skill that makes the difference.** Example: Website B names a roast, a rhythm and a price. Website A says 'Start Your Coffee Journey Today' — and gives you nothing you can act on."

**MS:** "Prompt yang sama, model yang sama, petang yang sama — dua hasil yang sangat berbeza. Ini promptnya: *'Bina laman untuk langganan kopi.'* Laman A — dilabel 'Direction', dan anda boleh buka binaan sebenar di coffee-cart-studio.vercel.app — kata 'BeanBox', 'Mulakan Perjalanan Kopi Anda Hari Ini', tiga CTA. Laman B: 'Roast & Ritual', 'Kumpulan kecil, dibakar setiap Selasa', 'Kopi yang baik, ikut jadual anda.' Kenapa B lebih baik? Citarasa yang lebih baik — bukan prompt yang lebih baik. Laman B ada sudut pandang sebenar: nama, suara, kekangan, hierarki. AI mengikut arahan. Arahan datang dari manusia. Promptnya sama — keputusannya tidak. Dan itu keseluruhan hujah dalam tiga ayat: citarasa ialah kebolehan mengenali mana antara dua jawapan yang boleh diterima itu lebih baik. Prompt yang sama menghasilkan kedua-dua laman kopi — alatnya tidak berubah, pertimbangan di sebaliknya berubah. **Setiap kali anda memilih, menolak dan memperbaiki hasil AI, anda sedang melatih kemahiran yang membuat perbezaan.** Contoh: Laman B menyebut asal kopi, irama dan harga. Laman A kata 'Mulakan Perjalanan Kopi Anda Hari Ini' — dan tak beri apa-apa yang boleh anda buat."

---

## Slide 07 — Constraints Create Creativity · 2:30

*Cue: let them pick a colour in Brief A (100) and Brief B (5); the timers run. Then click the answer.*

**EN:** "Two briefs, one button to design. Pick a colour and we'll time you. Brief A has a hundred colours. Brief B has five. Go. … You felt it, didn't you? With a hundred colours you compare, second-guess and stall. With five you decide in a breath. Creative professionals use limitations to make decisions faster — a palette is not a cage, it is a shortcut. Constraints work because they remove the decisions that do not matter, they make inconsistency visible immediately, and they give you a reason to say no. **Unlimited choices create anxiety. Constraints create clarity.**"

**MS:** "Dua brif, satu butang untuk direka. Pilih warna dan kami masa anda. Brif A ada seratus warna. Brif B ada lima. Mulakan. … Anda rasa kan? Dengan seratus warna anda banding, ragu, dan tersekat. Dengan lima, anda buat keputusan dalam satu nafas. Profesional kreatif guna kekangan untuk buat keputusan lebih laju — palet bukan sangkar, ia jalan pintas. Kekangan berkesan kerana ia buang keputusan yang tak penting, ia nampakkan ketidakkonsistenan serta-merta, dan ia bagi anda alasan untuk kata tidak. **Pilihan tanpa had mewujudkan kebimbangan. Kekangan mewujudkan kejelasan.**"

---

## Slide 08 — Visual Direction · 2:00

*Cue: click each layer from 04 down to 01. Emphasise reading bottom-to-top.*

**EN:** "Four layers, bottom to top. Most people start at the top and wonder why it looks generic. Let's read it from the bottom. Layer one is Design Language — the vocabulary you design with: 'Japandi', 'editorial', 'calm', 'high-contrast'. Without words, you cannot direct anything — you can only hope. Layer two, the mood board: feeling, references, texture. Layer three, the design system: tokens, rules, reusable parts. Layer four, components: buttons, cards, inputs. Every layer inherits the one below it. At the language layer, ask: which two styles are we blending? What three adjectives describe the feeling? What is this deliberately *not*? **Before choosing components, choose a direction.**"

**MS:** "Empat lapisan, dari bawah ke atas. Kebanyakan orang mula dari atas dan tertanya kenapa nampak generik. Mari baca dari bawah. Lapisan satu ialah Bahasa Reka Bentuk — perbendaharaan kata yang anda guna mereka: 'Japandi', 'editorial', 'tenang', 'kontras tinggi'. Tanpa kata, anda tak boleh mengarah apa-apa — anda hanya boleh berharap. Lapisan dua, papan mood: rasa, rujukan, tekstur. Lapisan tiga, sistem reka bentuk: token, peraturan, bahagian boleh guna semula. Lapisan empat, komponen: butang, kad, input. Setiap lapisan mewarisi lapisan di bawahnya. Di lapisan bahasa, tanya: dua gaya apa yang kita campur? Tiga kata sifat apa yang terangkan rasa ini? Apa yang ini *sengaja bukan*? **Sebelum pilih komponen, pilih arah.**"

---

## Slide 09 — Design Language · 2:30

*Cue: click a few styles — Japandi is the worked example. Then the quiz.*

**EN:** "Eight styles, eight different worlds. Click one to see what it says and how to prompt for it. Take Japandi: Japanese minimalism meets Scandinavian warmth — low furniture, natural materials, generous empty space, muted earth tones. The prompt fragment is right there: 'Japandi: warm neutral palette, low-density layout, soft rounded forms, natural textures, generous whitespace.' Now the brief: a meditation app for women. Which style — Cybercore, Japandi, Brutalism or Graffiti? Japandi. It communicates calmness, simplicity and mindfulness — exactly what a meditation product must promise before it says a single word. Cybercore would fight the product's entire purpose. Here's the rule: **style is not decoration you add at the end. It is the meaning the interface carries before anyone reads it.** Name the style, and half your layout decisions are already made."

**MS:** "Lapan gaya, lapan dunia yang berbeza. Klik satu untuk napa apa yang dikatakannya dan cara prompt-nya. Ambil Japandi: minimalisme Jepun bertemu kehangatan Skandinavia — perabot rendah, bahan semula jadi, ruang kosong yang luas, warna bumi yang lembut. Fragmen prompt-nya ada di sini: 'Japandi: palet neutral hangat, susun atur rendah ketumpatan, bentuk bulat lembut, tekstur semula jadi, ruang putih yang banyak.' Sekarang brifnya: aplikasi meditasi untuk wanita. Gaya apa — Cybercore, Japandi, Brutalism atau Graffiti? Japandi. Ia menyampaikan ketenangan, kesederhanaan dan kesedaran — tepat apa yang produk meditasi mesti janjikan sebelum ia sebut satu pun perkataan. Cybercore akan melawan tujuan produk itu. Peraturannya: **gaya bukan hiasan yang anda tambah di akhir. Ia ialah makna yang dibawa antara muka sebelum sesiapa membacanya.** Namakan gayanya, dan separuh keputusan susun atur anda dah siap."

---

## Slide 10 — Mood Board Builder · 2:30

*Cue: drag or click a few tiles onto the board. Find references via Cosmos / Pinterest. Clear board to reset.*

**EN:** "Hands on. Drag tiles onto the board — or just click them. Build a direction, then judge the feeling it creates. If you need references, Cosmos and Pinterest are right there. I'll put a few tiles in: soft neutrals, low contrast, wide spacing. What feeling does this mood board create — chaos, luxury, calm or speed? Calm. Soft neutrals, low contrast, wide spacing, rounded forms, natural texture. Mood boards communicate emotional direction — they are the fastest way to agree on a feeling before anyone argues about a pixel. **The one question a mood board answers is: *how should users feel?*** Not 'what should it look like' — that comes later, and it follows from the feeling."

**MS:** "Praktikal. Seret kepingan ke atas papan — atau cuma klik. Bina satu arah, kemudian nilai rasa yang terhasil. Kalau perlu rujukan, Cosmos dan Pinterest ada di sini. Saya masukkan beberapa kepingan: neutral lembut, kontras rendah, jarak luas. Rasa apa yang papan mood ini hasilkan — huru-hara, mewah, tenang atau laju? Tenang. Neutral lembut, kontras rendah, jarak luas, bentuk bulat, tekstur semula jadi. Papan mood menyampaikan arah emosi — cara terpantas untuk bersetuju tentang rasa sebelum sesiapa berbalah tentang satu piksel. **Satu soalan yang dijawab papan mood: *bagaimana pengguna patut berasa?*** Bukan 'macam mana rupa dia' — itu datang kemudian, dan ia mengikut rasa tadi."

---

## Slide 11 — Why Tailwind Wins · 1:30

*Cue: toggle between Messy CSS and Tailwind. Read the rendered card — identical pixels.*

**EN:** "Same card, two implementations. Toggle and read the code as an AI would. Identical pixels — completely different code. Which is easier for AI? Tailwind. Predictable structure produces better AI output. In messy CSS the model must guess your class names, your cascade, your file layout. In Tailwind the vocabulary is fixed, visible and local — so the model spends its attention on design instead of archaeology. But be clear about what it is: **Tailwind is not design. Tailwind is structure.** It will not make a page beautiful. It will make the beautiful version reachable — and reproducible by a model."

**MS:** "Kad yang sama, dua pelaksanaan. Togol dan baca kodnya seperti AI yang membacanya. Piksel yang sama — kod yang sangat berbeza. Mana satu lebih mudah untuk AI? Tailwind. Struktur yang boleh diramal menghasilkan output AI yang lebih baik. Dalam CSS yang bersepah, model kena agak nama kelas, kaskad, dan susunan fail. Dalam Tailwind, perbendaharaan kata ditetapkan, nampak, dan setempat — jadi model guna perhatiannya pada reka bentuk, bukan menggali kod. Tapi jelas apa dia: **Tailwind bukan reka bentuk. Tailwind ialah struktur.** Ia tak akan buat laman jadi cantik. Ia akan buat versi yang cantik itu boleh dicapai — dan boleh diulang semula oleh model."

---

## Slide 12 — DESIGN.md · 2:00

*Cue: point at the palette and the four rules. Note: this is the actual design system of this deck.*

**EN:** "This is the file that carries your taste into every future conversation with a model. DESIGN.md. Here's the real one from this deck: Light Academia × Japandi × Bento — warm, quiet, premium; never cute, never corporate. One accent: dusty lavender, #C9A0DC. Paper #FBF9F6, ink #1E1B18 — no pure black, no second accent. Instrument Serif for display, Instrument Sans for body, Geist Mono for code and data only. Then four rules: one accent colour — lavender is a guest, not a host. Space is a feature — if it feels crowded, remove something. No gradient text, no neon, no decorative motion. Motion is 300 milliseconds or less, and only for meaning. What does DESIGN.md preserve? **Taste. Without it, every new session starts from the model's average taste** — which is exactly the average of everything."

**MS:** "Ini fail yang membawa citarasa anda ke setiap perbualan seterusnya dengan model. DESIGN.md. Ini fail sebenar dari dek ini: Light Academia × Japandi × Bento — hangat, tenang, premium; jangan comel, jangan korporat. Satu warna aksen: ungu kekelabuan, #C9A0DC. Kertas #FBF9F6, dakwat #1E1B18 — tiada hitam tulen, tiada aksen kedua. Instrument Serif untuk tajuk, Instrument Sans untuk badan, Geist Mono untuk kod dan data sahaja. Empat peraturan: satu warna aksen — lavender itu tetamu, bukan tuan. Ruang ialah ciri — kalau rasa sesak, buang sesuatu. Tiada teks gradien, tiada neon, tiada gerakan hiasan. Gerakan 300 milisaat atau kurang, dan hanya untuk makna. Apa yang dipelihara DESIGN.md? **Citarasa. Tanpa dia, setiap sesi baru bermula dari citarasa purata model** — iaitu purata daripada segalanya."

---

## Slide 13 — README.md · 1:30

*Cue: point at the three-file comparison at the bottom.*

**EN:** "The second file: README.md. This one explains the project to the person who just opened it — including you, in six months. What it is, how to install, how to run, how it's organised. So: where do installation instructions belong — README, DESIGN or AGENT? README. It answers the questions a person asks in the first five minutes. Three files, side by side. **README is for humans: what and how to run. DESIGN is for taste: what good looks like. AGENT is for AI: how to behave here.**"

**MS:** "Fail kedua: README.md. Ini menjelaskan projek kepada orang yang baru membukanya — termasuk anda, enam bulan kemudian. Apa dia, cara pasang, cara jalankan, cara ia disusun. Jadi: ke mana arahan pemasangan patut pergi — README, DESIGN atau AGENT? README. Ia jawab soalan yang ditanya orang dalam lima minit pertama. Tiga fail, bersebelahan. **README untuk manusia: apa dan cara jalankan. DESIGN untuk citarasa: macam mana rupa yang baik. AGENT untuk AI: cara berkelakuan di sini.**"

---

## Slide 14 — AGENT.md · 1:30

*Cue: point at the "Do" and "Do not" lists.*

**EN:** "Third file: AGENT.md. This tells an AI how to work inside your project without being asked twice. 'Use Tailwind. Avoid Bootstrap.' Where does that belong — README, DESIGN or AGENT? AGENT.md. A human reading the README does not need to know which CSS framework the model is allowed to use — but the model absolutely does. Before writing code: read DESIGN.md first, it's the source of truth for anything visual. Reuse existing tokens before adding new ones. Don't introduce a second accent. Don't use placeholder images or lorem ipsum. Run the build before reporting a task complete. Why it matters: every time you re-explain a constraint, you spend attention you could have spent on design. **AGENT.md is where a constraint goes to become permanent.**"

**MS:** "Fail ketiga: AGENT.md. Ini beritahu AI cara bekerja dalam projek anda tanpa perlu diminta dua kali. 'Guna Tailwind. Elak Bootstrap.' Ke mana ini patut pergi — README, DESIGN atau AGENT? AGENT.md. Orang yang baca README tak perlu tahu rangka kerja CSS apa yang model dibenarkan guna — tapi model sangat perlu. Sebelum tulis kod: baca DESIGN.md dulu, ia sumber kebenaran untuk apa-apa yang visual. Guna semula token sedia ada sebelum tambah yang baru. Jangan perkenalkan aksen kedua. Jangan guna imej placeholder atau lorem ipsum. Jalankan build sebelum lapor tugas siap. Kenapa penting: setiap kali anda terangkan semula satu kekangan, anda belanjakan perhatian yang boleh dibelanjakan untuk reka bentuk. **AGENT.md ialah tempat kekangan menjadi kekal.**"

---

## Slide 15 — The Vibe Coding Workflow · 2:00

*Cue: click through the ten steps. Pause on steps 01–04 — none involve code. Then point at the three build ideas.*

**EN:** "Modern Vibe Coding Workflow. Ten steps. Notice where the first four sit — none of them involve code. Specification, questions, mood board, visual reference. Then DESIGN.md, Google Stitch, V0, vibe coding, deploy, showcase. Let's look at direction. Specification: write down what you're building and who it's for, in plain sentences. This is the artefact every later step is measured against — and the one that stops you building the wrong thing beautifully. Your output is a one-page brief you'd be happy to hand to a stranger. Steps one to five are direction, six to eight are building, nine and ten are shipping. The tool buttons are all here: Copilot, the Kracked Devs style grid, the Medium article on fifty styles, Google Stitch, V0, KD Showcase and Rakyat Digital. On this page you can also see three project ideas: a time capsule that only opens on the date you set, a mood compass that answers with a palette and a ritual, and a tiny museum of ordinary objects. Pick one and run it through the ten steps. **Professionals do not start with coding. They start with direction.**"

**MS:** "Aliran Kerja Vibe Coding Moden. Sepuluh langkah. Perhatikan di mana empat langkah pertama duduk — tiada satu pun melibatkan kod. Spesifikasi, soalan, papan mood, rujukan visual. Kemudian DESIGN.md, Google Stitch, V0, vibe coding, deploy, showcase. Mari tengok arah. Spesifikasi: tulis apa yang anda bina dan untuk siapa, dalam ayat biasa. Ini artefact yang setiap langkah seterusnya diukur — dan yang menghentikan anda daripada membina benda yang salah dengan cantik. Hasilnya: brif satu muka surat yang sanggup anda serahkan kepada orang asing. Langkah satu sampai lima ialah arah, enam sampai lapan ialah pembinaan, sembilan dan sepuluh ialah penghantaran. Butang alat semuanya ada: Copilot, grid gaya Kracked Devs, artikel Medium tentang lima puluh gaya, Google Stitch, V0, KD Showcase dan Rakyat Digital. Di halaman ini juga ada tiga idea projek: kapsul masa yang hanya terbuka pada tarikh yang anda tetapkan, kompas mood yang jawab dengan palet dan satu ritual kecil, serta muzium kecil benda-benda biasa. Pilih satu dan jalankan melalui sepuluh langkah tadi. **Profesional tak mula dengan kod. Mereka mula dengan arah.**"

---

## Slide 16 — Ask Better Questions · 2:00

*Cue: step through the six questions. Read the weak vs strong answer aloud.*

**EN:** "Six questions. Answer them honestly and half the design work is already done. One: who is it for — a named person, not a demographic. 'A woman in her first year of a tech job, working nights.' Two: what should users do — one verb. If there are three, you have three products. Three: how should it feel — adjectives with edges. 'Calm and credible' is usable; 'nice' is not. Four: what should we avoid — the anti-brief. No stock photos, no purple gradients, no jargon. Five: what references should inspire it — three concrete links or images. References beat imagination, every time. Six: what constraints should exist — five colours, two typefaces, one accent. Here's weak versus strong. Weak: 'Everyone who wants to learn.' Strong: 'A woman in her first year of a tech job, working nights, who needs a mentor in the same field and has twenty minutes.' **The quality of your output depends on the quality of your questions.**"

**MS:** "Enam soalan. Jawab dengan jujur dan separuh kerja reka bentuk dah siap. Satu: untuk siapa — seorang yang bernama, bukan demografi. 'Seorang wanita tahun pertama kerjaya teknologi, bekerja pada waktu malam.' Dua: apa yang pengguna patut buat — satu kata kerja. Kalau ada tiga, anda ada tiga produk. Tiga: macam mana ia patut berasa — kata sifat yang ada tepi. 'Tenang dan dipercayai' boleh guna; 'best' tidak. Empat: apa yang kita elakkan — anti-brif. Tiada stok foto, tiada gradien ungu, tiada jargon. Lima: rujukan apa yang patut ilhamkan — tiga pautan atau imej konkrit. Rujukan mengalahkan imaginasi, setiap kali. Enam: kekangan apa yang patut ada — lima warna, dua taip, satu aksen. Ini lemah lawan kuat. Lemah: 'Semua orang yang nak belajar.' Kuat: 'Seorang wanita tahun pertama kerjaya teknologi, bekerja malam, yang perlukan mentor dalam bidang sama dan ada dua puluh minit.' **Kualiti hasil bergantung pada kualiti soalan anda.**"

---

## Slide 17 — Final Taste Challenge · 3:30

*Cue: make the four decisions live — style, colour, typography, mood board. Let the preview and score update.*

**EN:** "Your turn. The brief: build a mentorship platform for women entering tech. Make four decisions and watch what they add up to. One — style: Cybercore, Japandi, Neo-Brutalism or Dark Academia? Two — colour. Three — typography: mono everywhere, serif display plus sans body, all caps heavy, or three families? Four — mood board: neon and grid lines, warm neutrals and texture, high-contrast posters, or mixed with no thread? Watch the preview. 'Meridian — for women entering tech. Find a mentor who has already walked your next step. Twenty-minute sessions with women working in the field you're aiming for.' Notice the score climbing. **Great vibe coders do not start with prompts. They start with references, constraints and direction.** Ask yourself: which of those four decisions did the taste work?"

**MS:** "Sekarang giliran anda. Brifnya: bina platform mentoran untuk wanita yang masuk ke bidang teknologi. Buat empat keputusan dan tengok apa yang terhasil. Satu — gaya: Cybercore, Japandi, Neo-Brutalism atau Dark Academia? Dua — warna. Tiga — tipografi: mono semua, serif tajuk tambah sans badan, semua huruf besar tebal, atau tiga keluarga? Empat — papan mood: neon dan garis grid, neutral hangat dan tekstur, poster kontras tinggi, atau campuran tanpa benang? Tengok pratonton. 'Meridian — untuk wanita dalam teknologi. Cari mentor yang dah melalui langkah seterusnya anda. Sesi dua puluh minit dengan wanita yang bekerja dalam bidang yang anda sasarkan.' Perhatikan skor naik. **Vibe coder yang hebat tak mula dengan prompt. Mereka mula dengan rujukan, kekangan dan arah.** Tanya diri: keputusan yang mana satu yang sebenarnya buat kerja citarasa?"

---

## Slide 18 — Resources · 1:30

*Cue: point at the four-card ambassador gallery and the form CTA. Full URLs are in the Sources section.*

**EN:** "Where to look when you need a reference, a vocabulary, or a tool that already knows the rules. From our ambassadors: C-fu's UI/UX gallery, and Miaaa's live studio site — notice the pacing, not just the palette. From the community: KD Showcase and the Rakyat Digital Builders showcase — study what shipped, not what was prompted. Two references worth saving: the UX Planet article on fifty design styles — that's the vocabulary behind slide nine — and Cosmos for curated collections with far less algorithm and far more intent. There's also the Internet Archive for studying real layouts, the comparative lab, and the design skill in the repo. And the form: **submit your two links — project and live URL — and set the project to Public first.**"

**MS:** "Ke mana nak tengok bila anda perlukan rujukan, perbendaharaan kata, atau alat yang dah tahu peraturannya. Dari duta kami: galeri UI/UX C-fu, dan laman studio langsung Miaaa — perhatikan rentaknya, bukan sekadar paletnya. Dari komuniti: KD Showcase dan showcase Rakyat Digital Builders — kaji apa yang dihantar, bukan apa yang diprompt. Dua rujukan yang patut disimpan: artikel UX Planet tentang lima puluh gaya reka bentuk — itu perbendaharaan di sebalik slaid sembilan — dan Cosmos untuk koleksi terkurasi dengan jauh kurang algoritma dan jauh lebih niat. Ada juga Internet Archive untuk mengkaji susun atur sebenar, makmal perbandingan, dan kemahiran reka bentuk dalam repo. Dan borang: **hantar dua pautan anda — projek dan URL langsung — dan tukar projek ke Public dulu.**"

---

## Slide 19 — AI in the Creative World · 2:00

*Cue: click through the Min Miaa builds, then the KrackedDevs founder's build. Let the work speak; name one design decision per project.*

**EN:** "One more resources page — this one is for play. Min Miaa built these five experiments with AI. First, a gallery of three.js — notice how depth and motion change the feel of a page. Second, an illustration journey — look at how each step builds on the last. Third, 'Do you remember your last dream' — atmosphere made from small decisions, not one big effect. Fourth, 'About Beach, Tulum' — a strong sense of place through pacing, texture and restraint. Fifth, the Digital Inspiration Lab — a playground of digital ideas. Then Miia KD Lab at aimirah.me, and her Personal Design System at aimirah-mi4.netlify.app — a system built around her own preferences and taste. Three more from Miia: a Digital Playground at 4im-flux.vercel.app, KD Lab Creative at kdlabcreative-aimirah.vercel.app, and from the founder of KrackedDevs, Fluid at fluid.krackeddevs.com — watch the movement. Don't collect them. Take one decision from each — a transition, a texture, a way of setting a mood — and write it into DESIGN.md. **AI can generate worlds. Taste decides which details are worth keeping.**"

**MS:** "Satu lagi halaman rujukan — kali ini untuk bereksperimen. Min Miaa bina lima projek ini dengan AI. Pertama, galeri three.js — perhatikan bagaimana kedalaman dan pergerakan ubah rasa sesuatu halaman. Kedua, perjalanan ilustrasi — tengok bagaimana setiap langkah bina pada langkah sebelumnya. Ketiga, 'Do you remember your last dream' — suasana dibina daripada keputusan kecil, bukan satu kesan besar. Keempat, 'About Beach, Tulum' — rasa tempat yang kuat melalui rentak, tekstur dan kekangan. Kelima, Digital Inspiration Lab — taman permainan idea digital. Kemudian Miia KD Lab di aimirah.me, dan Sistem Reka Bentuk Peribadinya di aimirah-mi4.netlify.app — sistem yang dibina ikut citarasa dan pilihannya sendiri. Tiga lagi daripada Miia: Digital Playground di 4im-flux.vercel.app, KD Lab Creative di kdlabcreative-aimirah.vercel.app, dan daripada pengasas KrackedDevs, Fluid di fluid.krackeddevs.com — perhatikan pergerakannya. Jangan sekadar kumpul. Ambil satu keputusan daripada setiap satu — peralihan, tekstur, cara membawa mood — dan tulis dalam DESIGN.md. **AI boleh hasilkan dunia. Citarasa yang tentukan detail mana patut disimpan.**"

---

## Slide 20 — The 10 Rules · 2:00

*Cue: read the ten rules with rhythm — short lines, pause between each.*

**EN:** "Your final master. The ten rules of vibe coding. One: taste beats prompting. Two: references beat imagination. Three: mood boards beat assumptions. Four: constraints improve creativity. Five: design language creates identity. Six: design systems create consistency. Seven: recognition beats generation. Eight: DESIGN.md preserves taste. Nine: AGENT.md preserves execution. Ten: shipping creates growth. Here's the closing thought. AI is no longer the bottleneck. The bottleneck is your ability to recognise good design. **The future belongs to people with taste.**"

**MS:** "Panduan akhir anda. Sepuluh peraturan vibe coding. Satu: citarasa mengalahkan prompt. Dua: rujukan mengalahkan imaginasi. Tiga: papan mood mengalahkan andaian. Empat: kekangan meningkatkan kreativiti. Lima: bahasa reka bentuk mewujudkan identiti. Enam: sistem reka bentuk mewujudkan konsistensi. Tujuh: pengenalan mengalahkan penjanaan. Lapan: DESIGN.md memelihara citarasa. Sembilan: AGENT.md memelihara pelaksanaan. Sepuluh: penghantaran mewujudkan pertumbuhan. Ini fikiran penutup. AI bukan lagi halangan. Halangannya ialah kebolehan anda mengenali reka bentuk yang baik. **Masa depan milik orang yang ada citarasa.**"

---

## Slide 21 — MyRakyat Digital · 5:00

*Cue: this is the 5-minute segment. Work through the three hubs, then the numbers, then the call to action.*

**EN:** "For our last five minutes, something closer to home. Launched in 2024 under the Ministry of Digital, MyRakyat Digital is Malaysia's national platform for digital literacy and AI readiness. It exists so nobody is left behind as the country moves toward becoming an AI nation. Three hubs. The Digital Literacy Hub covers the basics, online safety and lifelong learning. The Digital Skills Hub builds industry-relevant skills, confidence with new technology and employability. The Rakyat Builders Hub is where you register a profile, join the community, find events, track progress through GitHub and showcase AI solutions. Why does it matter to this room? The content is localised for Malaysians, available in suitable languages, and government-supported in cost. That removes the two usual barriers: 'is this for me?' and 'can I afford it?' The numbers on the site: nine hundred thousand registered users, nine hundred thousand certificates issued, and two point nine million learning minutes completed. What to do today: go to rakyatdigital.gov.my, create your profile, join Rakyat Builders, and put your V0 build on the showcase. Your GitHub activity becomes visible progress, not a private habit. Then come back to the form and **submit the project link and the live URL — and set the project to Public.**"

**MS:** "Untuk lima minit terakhir kita, sesuatu yang lebih dekat dengan kita. Dilancarkan pada 2024 di bawah Kementerian Digital, MyRakyat Digital ialah platform nasional Malaysia untuk literasi dan kemahiran digital serta kesediaan AI. Ia wujud supaya tiada siapa tertinggal ketika negara bergerak ke arah menjadi negara AI. Tiga hab. Hab Literasi Digital meliputi asas, keselamatan dalam talian dan pembelajaran sepanjang hayat. Hab Kemahiran Digital membina kemahiran industri, keyakinan dengan teknologi baru dan kebolehgajian. Hab Rakyat Builders ialah tempat anda daftar profil, sertai komuniti, cari acara, jejak progres melalui GitHub dan pamerkan penyelesaian AI. Kenapa ini penting untuk bilik ini? Kandungannya ditempatkan untuk warga Malaysia, tersedia dalam bahasa yang sesuai, dan kosnya disokong kerajaan. Itu buang dua halangan biasa: 'ini untuk saya ke?' dan 'mampu saya ke?' Angka dari laman itu: sembilan ratus ribu pengguna berdaftar, sembilan ratus ribu sijil dikeluarkan, dan dua juta sembilan ratus ribu minit pembelajaran. Apa yang boleh dibuat hari ini: pergi ke rakyatdigital.gov.my, cipta profil, sertai Rakyat Builders, dan letak hasil V0 anda di showcase. Aktiviti GitHub anda jadi progres yang nampak, bukan tabiat yang tersembunyi. Kemudian kembali ke borang dan **hantar pautan projek serta URL langsung — dan tukar projek ke Public.**"

---

## Slide 22 — Feedback / QR · 0:30

*Cue: hold on this slide. Point at the QR. Do not advance until scans slow down.*

**EN:** "Last thing. Scan to leave feedback — two links, one sentence, two ratings, about one minute. **Your feedback shapes the next session.** If you'd rather keep it private, leave your name out — we'll credit you as Anonymous Builder. Terima kasih. Let's keep building."

**MS:** "Satu perkara terakhir. Imbas untuk memberi maklum balas — dua pautan, satu ayat, dua penarafan, lebih kurang satu minit. **Maklum balas anda membentuk sesi seterusnya.** Kalau nak kekal tanpa nama, biarkan ruang nama kosong — kami akan kredit anda sebagai Pembina Tanpa Nama. Terima kasih. Teruskan membina."

---

# References & sources

## A. Presenter cues used above

| Ref | What it points to |
|---|---|
| `S01–S22` | Slide number in the deck counter (top-right `01 / 22`) |
| `→ Space PgDn` | Next slide · `← PgUp Backspace` previous · `Home`/`End` first/last |
| `C` | Slide grid — click any page to jump · `F` fullscreen · `Esc` close overlay · `R` reset whole deck |
| `~45:30` | Total speaking time; trim S07, S10, S17, S19 to land under 40 min |

## B. Primary sources (facts & figures)

| Source | Used on | URL |
|---|---|---|
| MyRakyat Digital — hubs, 2024 launch, Ministry of Digital, MD2030, 0.9M users / 0.9M certificates / 2.9M learning minutes | S21 | https://rakyatdigital.gov.my/ |
| Rakyat Digital Builders — showcase programme | S15, S18, S20 | https://rakyatdigital.gov.my/rakyat-builders |
| Kracked Devs — hosting community | S01 | https://krackeddevs.com/ |
| KD Showcase — community work gallery | S15, S18 | https://krackeddevs.com/showcase |
| UX Planet — *50 Design Styles Every Designer Should Know for Better Prompting* | S09, S18 | https://uxplanet.org/50-design-styles-every-designer-should-know-for-better-prompting-56c09d55db62 |
| Apple Human Interface Guidelines — 44pt touch targets, readability sizing (design system basis) | S01–S21 (deck-wide) | https://developer.apple.com/design/human-interface-guidelines/ |
| C-fu UI/UX Gallery | S18 | https://c-fu.github.io/kracked_designs/index.html#grid |
| C-fu UI/UX Comparative Lab | S18 | https://c-fu.github.io/UI-UX-Comparative-Lab/ |
| Miaaa — KD Mirah Studio | S18 | https://kdmirah-studio.vercel.app/ |
| Internet Archive | S18 | https://archive.org/ |
| Cosmos — curated reference collections | S10, S18 | https://www.cosmos.so/ |
| Pinterest — mood board references | S10 | https://www.pinterest.com/ |

## C. Tools linked in the deck

| Tool | Used on | URL |
|---|---|---|
| V0 — build + deploy | S15, S18, S21 | https://v0.app/ |
| Google Stitch — wireframes | S15 | https://stitch.google.com/ |
| Microsoft Copilot — spec + DESIGN.md | S15 | https://copilot.com/home |
| UI/UX Pro Max Skill | S18 | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| Google Form — feedback & build submission | S18, S21 | https://forms.gle/g5DiN45ktp9oh2eG7 |
| Deck repository (README example on S12 uses a placeholder URL) | S12 | https://github.com/kd/vibe-coding-deck *(placeholder)* · actual: https://github.com/sageseashop25-lgtm/kd-vibe-coding |

## D. Deck-internal references

| Ref | What it is |
|---|---|
| `DESIGN.md` (S12) | Light Academia × Japandi × Bento; dusty lavender `#C9A0DC`; paper `#FBF9F6`; ink `#1E1B18`; Instrument Serif / Sans / Geist Mono; four rules |
| `README.md` (S13) | For humans — what and how to run |
| `AGENT.md` (S14) | For AI — how to behave in the project |
| `The 10 Rules` (S19) | Recap of the whole session |

> **Note on S12:** the README shown on the slide is an illustrative example with placeholder install commands. The real repo is listed in section C.
