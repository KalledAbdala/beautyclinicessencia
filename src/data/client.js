import { clinicMedia } from "./media.js";
import alinePortrait from "../assets/aline.jpg";
import mayaraPortrait from "../assets/Mayara.jpg";
import joicePortrait from "../assets/joice.jpg";

const whatsappNumber = "5515996104540";

export const clinic = {
  name: "Essência Beauty Clinic",
  descriptor: "Beleza com propósito. Cuidado com alma.",
  location: "Votorantim · São Paulo",
  address: "Rua Natalina Galli Caldini, 60 · Jardim Residencial Chácara Ondina · Votorantim, SP · 18112-674",
  phone: "(15) 99610-4540",
  phoneLink: "tel:+5515996104540",
  mapEmbed: "https://www.google.com/maps?q=-23.535655%2C-47.4319774&z=16&output=embed",
  instagram: "https://www.instagram.com/beautyclinicessencia/",
  whatsapp: (message = "Olá! Gostaria de conhecer os serviços da Essência Beauty Clinic.") =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
  map: "https://www.google.com/maps/search/?api=1&query=Ess%C3%A9ncia+Beauty+Clinic+Votorantim",
  rating: "5,0",
  reviewCount: 52,
  googleReviewsUrl: "https://www.google.com/maps/place/Ess%C3%AAncia+Beauty+Clinic/@-23.535655,-47.4319774,17z/data=!4m8!3m7!1s0x94cf61ca887f1f6d:0x82707d01481addb2!8m2!3d-23.535655!4d-47.4319774!9m1!1b1",
  reviews: [
    { name: "Amanda Fialho", quote: "Ambiente aconchegante e acolhedor." },
    { name: "Priscila Sueiro", quote: "Acolhedor, organizado, limpo." },
    { name: "Viviane Ribeiro", quote: "Todas as profissionais são excelentes." },
    { name: "Vanessa Cristina Gonçalves", quote: "Excelentes profissionais." },
    { name: "Maria Alice Martins", quote: "Profissionais extremamente competentes." },
    { name: "Camila Santana", quote: "Atendimento excelente, ambiente acolhedor." },
  ],
  hours: [
    ["Segunda a sexta", "8h às 18h30"],
    ["Sábado", "8h às 17h"],
    ["Domingo", "Fechado"],
  ],
  hero: clinicMedia.teamPhoto,
  logo: clinicMedia.brandLogo,
  teamPhoto: clinicMedia.teamPhoto,
  mediaPhotos: clinicMedia.photos,
  videos: clinicMedia.videos,
  services: [
    {
      category: "Cabelo",
      title: "Fios com identidade",
      description: "Visagismo, progressiva e iluminação que valoriza a beleza natural dos fios, inclusive dos cachos.",
      professional: "Aline Pedroso · Cabeleireira e visagista",
      photo: clinicMedia.photos[4].src,
      instagram: "https://www.instagram.com/aline_pedrosostudio/",
      message: "Olá! Gostaria de saber mais sobre os serviços de cabelo com a Aline.",
      tags: ["Visagismo", "Progressiva", "Iluminação de cachos"],
    },
    {
      category: "Cílios e sobrancelhas",
      title: "Seu olhar, em evidência",
      description: "Serviços para cílios e sobrancelhas com a profissional responsável pelo espaço de Lash e Sobrancelhas.",
      professional: "Mayara Rodrigues · Cílios e sobrancelhas",
      photo: clinicMedia.photos[0].src,
      instagram: "https://www.instagram.com/mayararodrigues.beauty/",
      message: "Olá! Gostaria de saber mais sobre os serviços de cílios e sobrancelhas com a Mayara.",
      tags: ["Lash", "Sobrancelhas"],
    },
    {
      category: "Estética facial",
      title: "Um tempo para você",
      description: "Cuidados de estética facial em um espaço pensado para acolher e valorizar a sua autoestima.",
      professional: "Joice Soares · Estética facial",
      photo: clinicMedia.photos[1].src,
      instagram: "https://www.instagram.com/joicesoaresestetica/",
      message: "Olá! Gostaria de conhecer os cuidados de estética facial com a Joice.",
      tags: ["Estética facial", "Atendimento personalizado"],
    },
    {
      category: "Depilação",
      title: "Cuidado que vai além da pele",
      description: "Depilação a LED e outros cuidados de depilação realizados por profissional de estética.",
      professional: "Joice Soares · Depilação",
      photo: clinicMedia.photos[2].src,
      instagram: "https://www.instagram.com/joicesoaresestetica/",
      message: "Olá! Gostaria de saber mais sobre a depilação a LED.",
      tags: ["Depilação a LED", "Consulte a clínica"],
    },
  ],
  team: [
    {
      initials: "AP",
      name: "Aline Pedroso",
      photo: alinePortrait,
      role: "Cabeleireira e visagista",
      description: "Trabalhos de cabelo e visagismo, com publicações sobre progressiva e iluminação de cabelos cacheados.",
      instagram: "https://www.instagram.com/aline_pedrosostudio/",
    },
    {
      initials: "MR",
      name: "Mayara Rodrigues",
      photo: mayaraPortrait,
      role: "Cílios e sobrancelhas",
      description: "Responsável pelas áreas de Lash e Sobrancelhas apresentadas nos destaques da clínica.",
      instagram: "https://www.instagram.com/mayararodrigues.beauty/",
    },
    {
      initials: "JS",
      name: "Joice Soares",
      photo: joicePortrait,
      role: "Estética facial e depilação",
      description: "Atua com estética facial e depilação definitiva, incluindo conteúdo sobre depilação a LED.",
      instagram: "https://www.instagram.com/joicesoaresestetica/",
    },
  ],
  experience: [
    "Clientes destacam um ambiente aconchegante e acolhedor.",
    "As avaliações mencionam a limpeza e a organização do espaço.",
    "O atendimento da equipe e o trabalho da Aline aparecem entre os elogios.",
  ],
};

export default clinic;
