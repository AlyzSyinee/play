const WORKER = "https://proxy.alyzsaderz.workers.dev/";

function prox(url) {
  return WORKER + "?url=" + encodeURIComponent(url);
}

const videos = [
  {
    id: 1,
    title: "My Sister and Her Friend are Too Erotic, My Dick Won't Go Down! 1 - Sister train sex",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0557/35212/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0557/35212/mobile.mp4",
    description: "Watch My Sister and Her Friend are Too Erotic, My Dick Won't Go Down! 1 - Sister train sex. Uploaded by harem to Hentai City. Tons of free tsundere hentai porn videos."
  },
  {
    id: 2,
    title: "My Sister and Her Friend are Too Erotic, My Dick Won't Go Down! 2 - Busty teen public sex",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0837/35213/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0837/35213/mobile.mp4",
    description: "Watch My Sister and Her Friend are Too Erotic, My Dick Won't Go Down! 2 - Busty teen public sex. Uploaded by harem to Hentai City. Tons of free cumshot hentai porn videos."
  },
  {
    id: 3,
    title: "Eroge! Make Sexy Games 5 - Constipated hentai girl needs her butthole lubricated",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0958/36935/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0958/36935/mobile.mp4",
    description: "Watch Eroge! Make Sexy Games 5 - Constipated hentai girl needs her butthole lubricated. Uploaded by jennyjav to Hentai City. Tons of free vibrator hentai porn videos."
  },
  {
    id: 4,
    title: "Eroge! Make Sexy Games 4 - Hentai blonde and brunette masturbate to see who gets fucked first",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0315/36933/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0315/36933/mobile.mp4",
    description: "Watch Eroge! Make Sexy Games 4 - Hentai blonde and brunette masturbate to see who gets fucked first. Uploaded by jennyjav to Hentai City. Tons of free masturbating hentai porn videos."
  },
  {
    id: 5,
    title: "Pet 2 - Teacher slams his cock inside wet hentai pussy while another masturbates while watching",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0496/37766/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0496/37766/mobile.mp4",
    description: "Watch Pet 2 - Teacher slams his cock inside wet hentai pussy while another masturbates while watching. Uploaded by jennyjav to Hentai City. Tons of free teacher hentai porn videos."
  },
  {
    id: 6,
    title: "Pet 2 - Teacher slams his cock inside wet hentai pussy while another masturbates while watching",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0496/37766/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0496/37766/mobile.mp4",
    description: "Watch Pet 2 - Teacher slams his cock inside wet hentai pussy while another masturbates while watching. Uploaded by jennyjav to Hentai City. Tons of free teacher hentai porn videos."
  },
  {
    id: 7,
    title: "Lecherous Convenience Store Manager 4 - Boss's niece becomes hentai sex slave to save job",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0132/36227/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0132/36227/mobile.mp4",
    description: "Watch Lecherous Convenience Store Manager 4 - Boss's niece becomes hentai sex slave to save job. Uploaded by YinRai to Hentai City. Tons of free blackmailed hentai porn videos."
  },
  {
    id: 8,
    title: "JK and Manager 1 - Thief is blackmailed into fucking ugly bastard manager",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0476/29189/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0476/29189/mobile.mp4",
    description: "Watch JK and Manager 1 - Thief is blackmailed into fucking ugly bastard manager. Uploaded by YinRai to Hentai City. Tons of free blackmailed hentai porn videos."
  },
  {
    id: 9,
    title: "JK and Manager 2 - Busty anime teen fucked by pervert manager in bathroom",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0093/29190/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0093/29190/mobile.mp4",
    description: "Watch JK and Manager 2 - Busty anime teen fucked by pervert manager in bathroom. Uploaded by YinRai to Hentai City. Tons of free blackmailed hentai porn videos."
  },
  {
    id: 10,
    title: "JK and Manager 3 - Virgin hentai teen spanked and fucked by ugly bastard",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0669/29191/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0669/29191/mobile.mp4",
    description: "Watch JK and Manager 3 - Virgin hentai teen spanked and fucked by ugly bastard. Uploaded by YinRai to Hentai City. Tons of free ugly bastard hentai porn videos."
  },
  {
    id: 11,
    title: "JK and Manager 4 - Pervert manager fucks sisters in back store room",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0897/29192/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0897/29192/mobile.mp4",
    description: "Watch JK and Manager 4 - Pervert manager fucks sisters in back store room. Uploaded by YinRai to Hentai City. Tons of free pussy licking hentai porn videos."
  },
  {
    id: 12,
    title: "JK and Manager 5 - Ugly bastard blackmails and creampies his hot sister",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0661/29193/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0661/29193/mobile.mp4",
    description: "Watch JK and Manager 5 - Ugly bastard blackmails and creampies his hot sister. Uploaded by YinRai to Hentai City. Tons of free blackmailed hentai porn videos."
  },
  {
    id: 13,
    title: "JK and Manager 6 - Ugly bastard fucks teenie anal virgin in her butt hole",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0240/29194/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0240/29194/mobile.mp4",
    description: "Watch JK and Manager 6 - Ugly bastard fucks teenie anal virgin in her butt hole. Uploaded by YinRai to Hentai City. Tons of free ugly bastard hentai porn videos."
  },
  {
    id: 14,
    title: "Lecherous Convenience Store Manager 1 - Busty hentai teen virgin gets her tight pussy fucked by perv",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0703/36223/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0703/36223/mobile.mp4",
    description: "Watch Lecherous Convenience Store Manager 1 - Busty hentai teen virgin gets her tight pussy fucked by perv. Uploaded by YinRai to Hentai City. Tons of free teen hentai porn videos."
  },
  {
    id: 15,
    title: "Lecherous Convenience Store Manager 2 - Pervy manager fucks busty hentai teen employees",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0194/36224/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0194/36224/mobile.mp4",
    description: "Watch Lecherous Convenience Store Manager 2 - Pervy manager fucks busty hentai teen employees. Uploaded by YinRai to Hentai City. Tons of free ugly bastard hentai porn videos."
  },
  {
    id: 16,
    title: "Reason I Fuck My Niece 2 - Hentai academy girl is fucked by uncle and the pizza guy",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0667/32603/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0667/32603/mobile.mp4",
    description: "Watch Reason I Fuck My Niece 2 - Hentai academy girl is fucked by uncle and the pizza guy. Uploaded by Mangatoon to Hentai City. Tons of free love potion hentai porn videos."
  },
  {
    id: 17,
    title: "Reason I Fuck My Niece 3 - Hentai teen girl is fucked by police officer with baton",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0853/32604/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0853/32604/mobile.mp4",
    description: "Watch Reason I Fuck My Niece 3 - Hentai teen girl is fucked by police officer with baton. Uploaded by Mangatoon to Hentai City. Tons of free schoolgirl hentai porn videos."
  },
  {
    id: 18,
    title: "Reason I Fuck My Niece 4 - Hentai uncle creampies his niece and sister-in-law while brother watches",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0549/32605/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0549/32605/mobile.mp4",
    description: "Watch Reason I Fuck My Niece 4 - Hentai uncle creampies his niece and sister-in-law while brother watches. Uploaded by Mangatoon to Hentai City. Tons of free threesome hentai porn videos."
  },
  {
    id: 19,
    title: "Reason I Fuck My Niece 5 - Hentai uncle pimps out his niece to an ugly bastard",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0163/32606/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0163/32606/mobile.mp4",
    description: "Watch Reason I Fuck My Niece 5 - Hentai uncle pimps out his niece to an ugly bastard. Uploaded by Mangatoon to Hentai City. Tons of free family hentai porn videos."
  },
  {
    id: 20,
    title: "Within the Little Flower Bud 3 - Pervy neighbor bangs hentai mom and daughter",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0641/32120/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0641/32120/mobile.mp4",
    description: "Watch Within the Little Flower Bud 3 - Pervy neighbor bangs hentai mom and daughter. Uploaded by YinRai to Hentai City. Tons of free panties hentai porn videos."
  },
  {
    id: 21,
    title: "My Teacher Did to Me... 2 - Busty teen banged hard by her hentai teacher",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0289/31271/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0289/31271/mobile.mp4",
    description: "Watch My Teacher Did to Me... 2 - Busty teen banged hard by her hentai teacher. Uploaded by Bladx to Hentai City. Tons of free wet pussy hentai porn videos."
  },
  {
    id: 22,
    title: "My Uncle 3 - Busty anime teen gets fucked by uncle on public train",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0693/29792/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0693/29792/mobile.mp4",
    description: "Watch My Uncle 3 - Busty anime teen gets fucked by uncle on public train. Uploaded by Bladx to Hentai City. Tons of free uniform hentai porn videos."
  },
  {
    id: 23,
    title: "Special Express 2 - Train conductor chains ups girls as hentai sex slaves",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0539/35473/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0539/35473/mobile.mp4",
    description: "Watch Special Express 2 - Train conductor chains ups girls as hentai sex slaves. Uploaded by iamyou to Hentai City. Tons of free fetish hentai porn videos."
  },
  {
    id: 24,
    title: "Married in the Boonies 4 - Busty blonde russian wife in hentai maid outfit cheats on husband",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0770/32546/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0770/32546/mobile.mp4",
    description: "Watch Married in the Boonies 4 - Busty blonde russian wife in hentai maid outfit cheats on husband. Uploaded by Mangatoon to Hentai City. Tons of free cheating hentai porn videos."
  },
  {
    id: 25,
    title: "Papa Katsu 2 - Hentai dad fucks his teen stepdaughter in dirty public bathroom",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0127/32512/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0127/32512/mobile.mp4",
    description: "Watch Papa Katsu 2 - Hentai dad fucks his teen stepdaughter in dirty public bathroom. Uploaded by Mangatoon to Hentai City. Tons of free public sex hentai porn videos."
  },
  {
    id: 26,
    title: "Erotic Semen Extraction Tales of Colette the Alcumist 1 - Petite futa girl fucks virgin",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0418/33406/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0418/33406/mobile.mp4",
    description: "Watch Erotic Semen Extraction Tales of Colette the Alcumist 1 - Petite futa girl fucks virgin. Uploaded by Mangatoon to Hentai City. Tons of free fantasy hentai porn videos."
  },
  {
    id: 27,
    title: "Hypnosis Academy (2018) 2 - Virgin hentai teen and pregnant classmate are mind control fucked",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0184/30861/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0184/30861/mobile.mp4",
    description: "Watch Hypnosis Academy (2018) 2 - Virgin hentai teen and pregnant classmate are mind control fucked. Uploaded by Mangatoon to Hentai City. Tons of free hypnosis hentai porn videos."
  },
  {
    id: 28,
    title: "In the End, She's a Wife 2 - Busty hentai milf teacher gives a blowjob and fuck in bathroom",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0915/38026/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0915/38026/mobile.mp4",
    description: "Watch In the End, She's a Wife 2 - Busty hentai milf teacher gives a blowjob and fuck in bathroom. Uploaded by fluffy to Hentai City. Tons of free wife hentai porn videos."
  },
  {
    id: 29,
    title: "Dangerous Forest Tag 2 - Hentai orc slides aside her panties and slams his cock in",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0755/37531/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0755/37531/mobile.mp4",
    description: "Watch Dangerous Forest Tag 2 - Hentai orc slides aside her panties and slams his cock in. Uploaded by jennyjav to Hentai City. Tons of free beast hentai porn videos."
  },
  {
    id: 30,
    title: "Fairy Tale Game of Tag 1 - Hentai wolf gets a boobjob from Red Riding Hood",
    thumbnail: "https://cdn1.images.hentaicity.com/videos/0352/33664/1080p.jpg",
    url: "https://www.hentaicity.com/flv/0352/33664/mobile.mp4",
    description: "Watch Fairy Tale Game of Tag 1 - Hentai wolf gets a boobjob from Red Riding Hood. Uploaded by Hentaihunter to Hentai City. Tons of free beast hentai porn videos."
  }
];
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRandomVideos(exclude = null, count = 8) {
  const pool = exclude !== null ? videos.filter(v => v.id !== exclude) : videos;
  return shuffle(pool).slice(0, count);
}
