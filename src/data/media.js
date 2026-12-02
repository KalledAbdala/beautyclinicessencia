import teamPhoto from "../assets/equipe-essencia.jpg";
import brandLogo from "../assets/logo.jpg";
import lashes from "../assets/resultado-cilios-sobrancelhas.jpg";
import eyes from "../assets/resultado-olhar.jpg";
import purposeCampaign from "../assets/campanha-beleza-proposito.jpg";
import hair from "../assets/resultado-cabelo.jpg";
import highlights from "../assets/iluminacao-cabelo.jpg";
import smoothHair from "../assets/cabelo-liso-brilho.jpg";
import renewalCampaign from "../assets/campanha-vamos-renovar.jpg";

const teamVideo = new URL("../assets/video-essencia-01.mp4", import.meta.url).href;
const detailVideo = new URL("../assets/video-essencia-02.mp4", import.meta.url).href;
const careVideo = new URL("../assets/video-essencia-03.mp4", import.meta.url).href;

export const clinicMedia = {
  brandLogo,
  teamPhoto,
  photos: [
    { src: lashes, alt: "Detalhe de cílios e sobrancelhas em um atendimento de beleza", caption: "Um olhar que revela sua essência", category: "Cílios e sobrancelhas" },
    { src: eyes, alt: "Resultado de cuidado para o olhar e a pele", caption: "Beleza nos detalhes", category: "Olhar" },
    { src: purposeCampaign, alt: "Peça da Essência Beauty Clinic com a mensagem Beleza com propósito", caption: "Beleza com propósito", category: "A Essência" },
    { src: hair, alt: "Cabelo com acabamento e movimento", caption: "Movimento e identidade", category: "Cabelo" },
    { src: highlights, alt: "Cabelos longos com iluminação em tons claros", caption: "Iluminação que valoriza os fios", category: "Cabelo" },
    { src: smoothHair, alt: "Cabelo longo com acabamento liso e brilho", caption: "Brilho e cuidado", category: "Cabelo" },
    { src: renewalCampaign, alt: "Retrato com a frase Vamos renovar sua beleza? em uma peça da Essência Beauty Clinic", caption: "Vamos renovar sua beleza?", category: "A Essência" },
    { src: teamPhoto, alt: "As três profissionais reunidas em frente à marca Essência Beauty Clinic", caption: "As pessoas por trás da Essência", category: "Nossa equipe" },
  ],
  videos: [
    { src: teamVideo, title: "Um momento de cuidado na Essência", caption: "Conheça um pouco do trabalho da clínica." },
    { src: detailVideo, title: "Beleza em movimento", caption: "Um registro em vídeo dos cuidados da Essência." },
    { src: careVideo, title: "Cuidado com a sua essência", caption: "Mais um pedacinho do dia a dia da clínica." },
  ],
};

export default clinicMedia;
