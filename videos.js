
const videos = [
  { id:1, title:"ANIME 1", genre:"Stream", duration:"23:47", thumbnail:"https://cdn1.images.hentaicity.com/videos/0330/31266/1080p.jpg", url:"https://www.hentaicity.com/flv/0330/31266/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:2, title:"ANIME 2", genre:"Stream", duration:"24:11", thumbnail:"https://cdn1.images.hentaicity.com/videos/0740/30820/1080p.jpg", url:"https://www.hentaicity.com/flv/0740/30820/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:3, title:"ANIME 3", genre:"Stream", duration:"22:35", thumbnail:"https://cdn1.images.hentaicity.com/videos/0312/30429/1080p.jpg", url:"https://www.hentaicity.com/flv/0312/30429/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:4, title:"ANIME 4", genre:"Stream", duration:"23:55", thumbnail:"https://cdn1.images.hentaicity.com/videos/0397/30430/1080p.jpg", url:"https://www.hentaicity.com/flv/0397/30430/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:5, title:"ANIME 5", genre:"Stream", duration:"23:28", thumbnail:"https://cdn1.images.hentaicity.com/videos/0692/29790/1080p.jpg", url:"https://www.hentaicity.com/flv/0692/29790/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:6, title:"ANIME 6", genre:"Stream", duration:"24:01", thumbnail:"https://cdn1.images.hentaicity.com/videos/0912/28741/1080p.jpg", url:"https://www.hentaicity.com/flv/0912/28741/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:7, title:"ANIME 7", genre:"Stream", duration:"23:40", thumbnail:"https://cdn1.images.hentaicity.com/videos/0451/29313/1080p.jpg", url:"https://www.hentaicity.com/flv/0451/29313/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:8, title:"ANIME 8", genre:"Stream", duration:"24:15", thumbnail:"https://cdn1.images.hentaicity.com/videos/0712/36362/1080p.jpg", url:"https://www.hentaicity.com/flv/0712/36362/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:9, title:"ANIME 9", genre:"Stream", duration:"23:20", thumbnail:"https://cdn1.images.hentaicity.com/videos/0503/37108/1080p.jpg", url:"https://www.hentaicity.com/flv/0503/37108/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:10, title:"ANIME 10", genre:"Stream", duration:"24:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0137/36864/1080p.jpg", url:"https://www.hentaicity.com/flv/0137/36864/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:11, title:"ANIME 11", genre:"Stream", duration:"23:50", thumbnail:"https://cdn1.images.hentaicity.com/videos/0506/37257/1080p.jpg", url:"https://www.hentaicity.com/flv/0506/37257/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:12, title:"ANIME 12", genre:"Stream", duration:"24:02", thumbnail:"https://cdn1.images.hentaicity.com/videos/0161/37532/1080p.jpg", url:"https://www.hentaicity.com/flv/0161/37532/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:13, title:"ANIME 13", genre:"Stream", duration:"23:30", thumbnail:"https://cdn1.images.hentaicity.com/videos/0393/37102/1080p.jpg", url:"https://www.hentaicity.com/flv/0393/37102/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:14, title:"ANIME 14", genre:"Stream", duration:"23:45", thumbnail:"https://cdn1.images.hentaicity.com/videos/0865/36853/1080p.jpg", url:"https://www.hentaicity.com/flv/0865/36853/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:15, title:"ANIME 15", genre:"Stream", duration:"47:08", thumbnail:"https://cdn1.images.hentaicity.com/videos/0365/36607/1080p.jpg", url:"https://www.hentaicity.com/flv/0365/36607/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:16, title:"ANIME 16", genre:"Stream", duration:"23:40", thumbnail:"https://cdn1.images.hentaicity.com/videos/0812/36572/1080p.jpg", url:"https://www.hentaicity.com/flv/0812/36572/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:17, title:"ANIME 17", genre:"Stream", duration:"24:20", thumbnail:"https://cdn1.images.hentaicity.com/videos/0333/36345/1080p.jpg", url:"https://www.hentaicity.com/flv/0333/36345/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:18, title:"ANIME 18", genre:"Stream", duration:"24:05", thumbnail:"https://cdn1.images.hentaicity.com/videos/0632/36240/1080p.jpg", url:"https://www.hentaicity.com/flv/0632/36240/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:19, title:"ANIME 19", genre:"Stream", duration:"23:30", thumbnail:"https://cdn1.images.hentaicity.com/videos/0803/34954/1080p.jpg", url:"https://www.hentaicity.com/flv/0803/34954/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:20, title:"ANIME 20", genre:"Stream", duration:"24:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0670/35454/1080p.jpg", url:"https://www.hentaicity.com/flv/0670/35454/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:21, title:"ANIME 21", genre:"Stream", duration:"23:45", thumbnail:"https://cdn1.images.hentaicity.com/videos/0947/33686/1080p.jpg", url:"https://www.hentaicity.com/flv/0947/33686/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:22, title:"ANIME 22", genre:"Stream", duration:"24:10", thumbnail:"https://cdn1.images.hentaicity.com/videos/0702/34280/1080p.jpg", url:"https://www.hentaicity.com/flv/0702/34280/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:23, title:"ANIME 23", genre:"Stream", duration:"24:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0989/32681/1080p.jpg", url:"https://www.hentaicity.com/flv/0989/32681/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:24, title:"ANIME 24", genre:"Stream", duration:"47:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0630/33734/1080p.jpg", url:"https://www.hentaicity.com/flv/0630/33734/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:25, title:"ANIME 25", genre:"Stream", duration:"23:50", thumbnail:"https://cdn1.images.hentaicity.com/videos/0270/29983/1080p.jpg", url:"https://www.hentaicity.com/flv/0270/29983/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:26, title:"ANIME 26", genre:"Stream", duration:"23:55", thumbnail:"https://cdn1.images.hentaicity.com/videos/0397/30430/1080p.jpg", url:"https://www.hentaicity.com/flv/0397/30430/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:27, title:"ANIME 27", genre:"Stream", duration:"24:05", thumbnail:"https://cdn1.images.hentaicity.com/videos/0803/30671/1080p.jpg", url:"https://www.hentaicity.com/flv/0803/30671/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:28, title:"ANIME 28", genre:"Stream", duration:"23:40", thumbnail:"https://cdn1.images.hentaicity.com/videos/0315/29099/1080p.jpg", url:"https://www.hentaicity.com/flv/0315/29099/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:29, title:"ANIME 29", genre:"Stream", duration:"47:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0936/29098/1080p.jpg", url:"https://www.hentaicity.com/flv/0936/29098/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:30, title:"ANIME 30", genre:"Stream", duration:"23:30", thumbnail:"https://cdn1.images.hentaicity.com/videos/0664/29310/1080p.jpg", url:"https://www.hentaicity.com/flv/0664/29310/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:31, title:"ANIME 31", genre:"Stream", duration:"24:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0226/26860/1080p.jpg", url:"https://www.hentaicity.com/flv/0226/26860/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:32, title:"ANIME 32", genre:"Stream", duration:"23:50", thumbnail:"https://cdn1.images.hentaicity.com/videos/0870/28135/1080p.jpg", url:"https://www.hentaicity.com/flv/0870/28135/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." },
  { id:33, title:"ANIME 33", genre:"Stream", duration:"24:00", thumbnail:"https://cdn1.images.hentaicity.com/videos/0273/28131/1080p.jpg", url:"https://www.hentaicity.com/flv/0273/28131/mobile.mp4", desc:"Anime For You, Santai Saja Alyz Is Free." }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRandomVideos(excludeId = null, count = 8) {
  const pool = excludeId
    ? videos.filter(v => v.id !== excludeId)
    : videos;
  return shuffle(pool).slice(0, count);
}
