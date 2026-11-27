const videos = [
  {
    id: 1,
    title: "Sword Art Online – Season 1 Episode 1",
    genre: "Petualangan",
    duration: "23:47",
    thumbnail: "https://img.youtube.com/vi/6ohYYtxfDCg/maxresdefault.jpg",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Kirito memasuki dunia virtual VRMMORPG Sword Art Online dan menyadari tidak ada jalan keluar."
  },
  {
    id: 2,
    title: "Attack on Titan – Season 1 Episode 1",
    genre: "Petualangan",
    duration: "24:11",
    thumbnail: "https://img.youtube.com/vi/MGRm4IzK1dQ/maxresdefault.jpg",
    url: "https://www.w3schools.com/html/movie.mp4",
    description: "Eren menyaksikan kehancuran kota dan bersumpah membasmi semua titan."
  },
  {
    id: 3,
    title: "Naruto – Episode 1",
    genre: "Petualangan",
    duration: "22:35",
    thumbnail: "https://img.youtube.com/vi/QczGoCmX-pI/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Naruto Uzumaki, ninja muda penuh semangat yang bermimpi menjadi Hokage."
  },
  {
    id: 4,
    title: "My Hero Academia – Episode 1",
    genre: "Petualangan",
    duration: "23:55",
    thumbnail: "https://img.youtube.com/vi/ct5ahNjqx6g/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Izuku Midoriya hidup di dunia di mana semua orang memiliki kekuatan super, kecuali dirinya."
  },
  {
    id: 5,
    title: "Demon Slayer – Episode 1",
    genre: "Petualangan",
    duration: "23:28",
    thumbnail: "https://img.youtube.com/vi/VQGCKyvzIM4/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    description: "Tanjiro Kamado memulai perjalanan sebagai pemburu iblis untuk menyelamatkan adiknya."
  },
  {
    id: 6,
    title: "One Piece – Episode 1",
    genre: "Petualangan",
    duration: "24:01",
    thumbnail: "https://img.youtube.com/vi/S8_YwFLn8I0/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    description: "Monkey D. Luffy memulai petualangannya untuk menjadi Raja Bajak Laut."
  },
  {
    id: 7,
    title: "Jujutsu Kaisen – Episode 1",
    genre: "Petualangan",
    duration: "23:40",
    thumbnail: "https://img.youtube.com/vi/4A_X-Dvl0ws/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    description: "Yuji Itadori secara tak sengaja menelan jari Sukuna dan menjadi wadah kutukan terkuat."
  },
  {
    id: 8,
    title: "Haikyuu!! – Episode 1",
    genre: "School",
    duration: "24:15",
    thumbnail: "https://img.youtube.com/vi/MRcPDTZzrGg/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    description: "Shoyo Hinata berjuang keras untuk masuk tim voli SMA meski bertubuh pendek."
  },
  {
    id: 9,
    title: "Komi Can't Communicate – Episode 1",
    genre: "School / Comedy",
    duration: "23:20",
    thumbnail: "https://img.youtube.com/vi/G2rQkkFT5y4/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    description: "Komi Shouko ingin punya 100 teman tapi tidak bisa bicara — komedi sekolah yang manis."
  },
  {
    id: 10,
    title: "Spy x Family – Episode 1",
    genre: "Comedy / Petualangan",
    duration: "24:00",
    thumbnail: "https://img.youtube.com/vi/yoAFXNRwDiw/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    description: "Agen rahasia membentuk keluarga palsu — tapi semuanya punya rahasia tersendiri."
  },
  {
    id: 11,
    title: "Classroom of the Elite – Episode 1",
    genre: "School",
    duration: "23:50",
    thumbnail: "https://img.youtube.com/vi/5sauCiITDFg/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    description: "Sekolah bergengsi dengan sistem tersembunyi yang kejam. Kiyotaka punya rahasia besar."
  },
  {
    id: 12,
    title: "Dr. Stone – Episode 1",
    genre: "Petualangan",
    duration: "24:02",
    thumbnail: "https://img.youtube.com/vi/eJj0Vfap1Hk/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    description: "Senku menggunakan sains untuk membangun kembali peradaban setelah dunia membatu."
  },
  {
    id: 13,
    title: "No Game No Life – Episode 1",
    genre: "Petualangan / Comedy",
    duration: "23:30",
    thumbnail: "https://img.youtube.com/vi/t9TGaOdFd2c/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    description: "Dua kakak-adik jenius diundang ke dunia di mana segalanya ditentukan lewat permainan."
  },
  {
    id: 14,
    title: "Tokyo Revengers – Episode 1",
    genre: "Petualangan",
    duration: "23:45",
    thumbnail: "https://img.youtube.com/vi/1Hf-ZlZsMnk/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    description: "Takemichi kembali ke masa lalu untuk menyelamatkan cinta pertamanya dari geng berbahaya."
  },
  {
    id: 15,
    title: "The Rising of the Shield Hero – Episode 1",
    genre: "Petualangan",
    duration: "47:08",
    thumbnail: "https://img.youtube.com/vi/7CcmUBRKaJE/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
    description: "Naofumi dipanggil ke dunia fantasi sebagai Pahlawan Perisai dan langsung dikhianati."
  },
  {
    id: 16,
    title: "Overlord – Episode 1",
    genre: "Petualangan",
    duration: "23:40",
    thumbnail: "https://img.youtube.com/vi/sO3-OPFHhIU/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    description: "Pemain terakhir sebuah game online terjebak dalam dunia game sebagai karakter terkuat."
  },
  {
    id: 17,
    title: "Fullmetal Alchemist: Brotherhood – Episode 1",
    genre: "Petualangan",
    duration: "24:20",
    thumbnail: "https://img.youtube.com/vi/--IcmZkvL0Q/maxresdefault.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    description: "Edward dan Alphonse Elric mengorbankan segalanya demi mengembalikan tubuh mereka."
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
