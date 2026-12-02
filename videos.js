/*
  ============================================================
  AQUÍ AGREGAS TUS VIDEOS
  ============================================================
  Solo pega el link en "url". Funciona con:
    - Instagram  (https://www.instagram.com/reel/XXXX/)
    - TikTok     (https://www.tiktok.com/@usuario/video/123456)
    - YouTube    (watch, youtu.be o shorts)
    - Google Drive (link de "compartir" del archivo; ponlo como "Cualquiera con el enlace")
    - Vimeo
    - Un archivo .mp4 dentro de la carpeta assets (ej. "assets/reel1.mp4")

  "cliente" sirve para los filtros de la sección de reels.
  Si "url" está vacío, la tarjeta aparece como "Próximamente".
  Si Instagram no deja ver un video dentro de la página, agrégale  soloLink: true
  y se mostrará como botón "Ver en Instagram".
  Para quitar un video, borra su bloque { ... }.
*/

const REELS = [
  { titulo: "Clip 01", cliente: "La Mesa Norteña", url: "https://www.instagram.com/p/DT8HDiWCGQe/" },
  { titulo: "Clip 02", cliente: "La Mesa Norteña", url: "https://www.instagram.com/reel/DedRqyoD9Zz/" },
  { titulo: "Clip 03", cliente: "La Mesa Norteña", url: "https://www.instagram.com/reel/Ddz_EfOlHDJ/" },
  { titulo: "Clip 04", cliente: "La Mesa Norteña", url: "https://www.instagram.com/p/DYf_0dzgscf/" },
  { titulo: "Clip 05", cliente: "La Mesa Norteña", url: "https://www.instagram.com/reel/DeHqpJ3HYKX/" },
  { titulo: "Reel de running 01", cliente: "Running", url: "https://www.instagram.com/reel/DV1avTEkbcV/" },
  { titulo: "Reel de running 02", cliente: "Running", url: "https://www.instagram.com/reel/DVqiIErEZYP/" },
  { titulo: "Reel de running 03", cliente: "Running", url: "https://www.instagram.com/reel/DWzA3txkZw2/" },
  { titulo: "Reel de running 04", cliente: "Running", url: "https://www.instagram.com/reel/DWELOweBpvc/" },
  { titulo: "Reel de running 05", cliente: "Running", url: "https://www.instagram.com/reel/DW6P_c_BWvB/" },
  { titulo: "Reel de running 06", cliente: "Running", url: "https://www.instagram.com/reel/DVo97NikVqU/" },
  { titulo: "Reel 01", cliente: "Doctores y arquitectos", url: "https://www.instagram.com/p/DgaKNSsBBUR/" },
  { titulo: "Reel 02", cliente: "Doctores y arquitectos", url: "https://www.instagram.com/p/DflB7z6vbLk/" },
  { titulo: "Reel 03", cliente: "Doctores y arquitectos", url: "https://www.instagram.com/p/Df8lFnsPt1R/" },
  { titulo: "Reel 04 · Arquitecto", cliente: "Doctores y arquitectos", url: "https://www.instagram.com/p/DbwiHcQs4b9/" },
  { titulo: "Video para marca 01", cliente: "Marcas", url: "https://www.instagram.com/p/Dak-zIAhcoT/" },
  { titulo: "Video para marca 02", cliente: "Marcas", url: "https://www.instagram.com/lamesadelnorte/reel/Da-3PCORSWS/" },
  { titulo: "Video para marca 03", cliente: "Marcas", url: "https://www.instagram.com/lamesadelnorte/reel/DbLxjFkjURk/" },
  { titulo: "Video para marca 04", cliente: "Marcas", url: "https://www.instagram.com/p/DgavTcVvL91/" },
  { titulo: "Video para marca 05", cliente: "Marcas", url: "https://www.instagram.com/reel/DfnPQcBkr6Z/" },
];

// Texto corto que sale debajo del nombre de cada fila de reels (la llave debe ser igual a "cliente")
const GRUPOS = {
  "La Mesa Norteña": "Podcast · Clips verticales sacados de cada episodio para Instagram, TikTok y Shorts.",
  "Running": "Cuenta personal · Videos de running; yo grababa y editaba todo.",
  "Doctores y arquitectos": "Freelance · Reels para profesionales, con tomas de apoyo creadas con IA.",
  "Marcas": "Videos para marcas · Me pasan el brief y me encargo de todo, de la idea a la entrega.",
};

const YOUTUBE = [
  { titulo: "Podcast completo · Episodio", cliente: "La Mesa Norteña", url: "https://www.youtube.com/watch?v=XIoOhj0joNg" },
  { titulo: "Podcast multicámara · Episodio 2", cliente: "Socialmente Incorrectas", url: "https://www.youtube.com/watch?v=B9t6_EHAGP8" },
  { titulo: "Stream IRL · Pizza con piña", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=Yi4zC5iVsYc" },
  { titulo: "Stream · Probando dulces colombianos", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=LHc6MMnfqzg" },
  { titulo: "Stream · Abriendo cositas de TikTok Shop", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=pdsKRXXyP94" },
  { titulo: "Stream · Electroshocks por responder mal", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=pRVfubKwFb8" },
];

const GAMEPLAYS = [
  { titulo: "Peak · Las chicas que no pudieron hacerlo", cliente: "Xumiiz", url: "https://www.youtube.com/watch?v=IOHr035lkZo" },
  { titulo: "Probando los juegos de Friv", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=J853q5Ydo3g" },
  { titulo: "Photomaly · Pensé que iba solo a tomar fotos", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=We-88WD6Rlg" },
  { titulo: "Leaf It Alone · 1,000,000 de hojas", cliente: "El Mariana", url: "https://www.youtube.com/watch?v=WGiysr2H2OE" },
  { titulo: "The Last of Us · Cap. 1", cliente: "Rivers", url: "https://www.youtube.com/watch?v=f-59DDXZ4gI" },
  { titulo: "Minecraft · Mato 20 veces al dragón", cliente: "Personal", url: "https://www.youtube.com/watch?v=3PSUDEdFhFM" },
];
