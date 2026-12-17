import { ENRIQUE_PHOTOS } from "./enrique-photos";

const britishMindMexicanHeart = "minigallery3_wbdxcz";
const monarchBalloon = { publicId: "Mariposa_monarca_sqd2vg", width: 1920, height: 1080 } as const;

export const IMAGES = {
  home: {
    hero: {
      background: "hero1_rszxmn",
      slides: [
        { publicId: "hero1_rszxmn", width: 2160, height: 1715, focusX: "49%", subjectTop: 0.21 },
        { publicId: "thumbnail_zjstmn", width: 3840, height: 2560, focusX: "54%", subjectTop: 0.145 },
        { publicId: "thumbnail_vnugqt", width: 3840, height: 2560, focusX: "38%", subjectTop: 0.308 },
        { ...monarchBalloon, focusX: "50%", subjectTop: 0.05 },
      ],
    },
    brandLogos: [
      { publicId: "bbclogo150150_kqylht", alt: "BBC", group: "media" },
      { publicId: "columbialogo_birqjy", alt: "Columbia", group: "company" },
      { publicId: "Discoveryogo150150_qrubrn", alt: "Discovery", group: "media" },
      { publicId: "natgeoogo150150_leob98", alt: "National Geographic", group: "media" },
      { publicId: "redbullogo150150_z0uxsl", alt: "Red Bull", group: "company" },
      { publicId: "telcelogo150150_wslrln", alt: "Telcel", group: "company" },
    ],
    liveMonitoring: {
      background: "Rectangle_40_lkwnum",
      card1: "livemonitoring_ujhljj",
      card2: "yellowcard_dvlrgw",
    },
    flightExperience: {
      background: "flightexp_kisynt",
      flights: {
        shared: "toggle1_pydq5z",
        private: "toggle2_dasi0j",
        vip: "toggle3_fd1suy",
      },
      awards: {
        certificate: "1000311531_ulo08q",
        badge: "awward_nvceuz",
      },
      bottomCards: {
        tradition: "twocards_1_oijkmu",
        safety: "Rectangle_40_1_x4el6d",
      },
    },
    whyChoose: {
      background: "Rectangle_44_1_cuhoex",
      cards: [
        "minigallery1_auhyyf",
        "Rectangle_42_1_wzpq0p",
        britishMindMexicanHeart,
      ],
    },
    reviews: {
      background: "backgroundreviews_uptzt8",
    },
  },

  flightExperiences: {
    hero: {
      background: "flightHero_tqysvs",
      badge: "trustbadges1_2x_1_1_pq9pzn"
    },
    flights: {
      classic: "Rectangle_37_1_wzbwjr",
      journey: "Rectangle_37_2_vkbxog",
      transport: "Rectangle_37_3_qspece",
      open: "Rectangle_37_4_gdprri",
      proposal: "Rectangle_37_5_vswg5d",
      anniversary: "Rectangle_37_6_mtrsye",
      birthday: "Rectangle_37_7_lozhvd",
      vip: "Rectangle_37_8_xkxdci",
      corporate: "Rectangle_37_9_vw580e",
    }
  },

  contact: {
    hero: {
      background: "Rectangle_33_2_wn4nfc",
      booking: "Rectangle_39_2_fqsef8",
    },  
  },

  plan: {
    hero: { background: "Rectangle_33_3_vuzq4o" },
    sunrise: { banner: "Rectangle_39_3_tb3pon" },
    gettingHere: {
      shuttle: "Rectangle_45_1_1_cqxhvc",
      selfDrive: "Rectangle_45_2_ziopij",
    },
    weatherPolicy: { cancelation: "Rectangle_110_wcyjww" },
    dressTo: {
      cards: [
        "Rectangle_41_1_1_zak6mv",
        "Group_45_elmmvt",
        "Rectangle_43_1_1_mumuyh",
      ],
    }
  },

  safety: {
    historyHero: {
      publicId: "flying-pictures/site/legado/andre-heller-escultura-roja-japon",
      width: 1800, height: 1279, objectPosition: "38% 30%",
    },
    hero: { background: "Rectangle_33_1_ltf6qb" },
    legacy: { background: "Rectangle_36_1_jk4r63" },
    finest: {
      cards: [
        ENRIQUE_PHOTOS.maintenanceDetail,
        "Rectangle_123_1_x3ehkj",
        ENRIQUE_PHOTOS.durability,
        ENRIQUE_PHOTOS.maintenance,
      ],
    },
    mastery: { background: "pilotos1_cg67fi.webp" },
    safety: { background: "Rectangle_40_lkwnum" },
    tale: {
      cards: [
        { publicId: "flying-pictures/site/legado/archivo-britanico-flying-pictures", width: 1080, height: 1350, objectPosition: "50% 27%" },
        { publicId: britishMindMexicanHeart, width: 365, height: 437, objectPosition: "50% 28%" },
        { publicId: "flying-pictures/site/legado/aviacion-corporativa-helicoptero", width: 1436, height: 601, objectPosition: "68% 42%", aspectRatio: "5:6", gravity: "xy_center,x_985,y_300" },
        { publicId: ENRIQUE_PHOTOS.pyramids, width: 2752, height: 1536, objectPosition: "55% 45%", aspectRatio: "5:6" },
        { publicId: ENRIQUE_PHOTOS.today, width: 2752, height: 1536, objectPosition: "52% 55%" },
      ],
    },
  },

  product: {
    gallery: {
      itinerary: [
        "Rectangle_95_q6zuu9",
        "Rectangle_95_2_igqjpj",
        "Rectangle_95_1_r4guqo",
        "Rectangle_95_3_1_km1j7h",
        "Rectangle_95_4_hzsd3x",
      ],
      classic: [
        "uc_l4srpt",
        "traditional_02",
        "traditional_03",
        "traditional_04",
        "traditional_05",
        "traditional_06"
      ],
      journey: [
        "thumbnail_joqzvo",
        "Rectangle_41_6_qcbkkl",
        "flightHero_tqysvs",
        "Rectangle_33_3_vuzq4o",
        "Rectangle_39_1_xdhqj7",
        "Rectangle_41_5_1_q9jkki",
        "Rectangle_41_3_ptng3e",
        "Rectangle_41_7_ukxg3h",
        "Rectangle_41_2_fyibpj"
      ],
      vip: [
        "thumbnail_vnugqt",
        "vip_02",
        "vip_03",
        "vip_04",
        "vip_05",
        "vip_06"
      ],
      transport: [
        "thumbnail_eilzjm",
        "transport_02",
        "transport_03",
        "transport_04",
        "transport_05",
        "transport_06"
      ],
      open: [
        "flightHero_tqysvs",
        "Rectangle_41_6_qcbkkl",
        "Rectangle_33_3_vuzq4o",
        "Rectangle_41_5_1_q9jkki",
        "Rectangle_41_2_fyibpj",
        "Rectangle_41_7_ukxg3h"
      ],
      celebration: [
        "thumbnail_gaj5x0", "Rectangle_41_6_qcbkkl", "vip_06", "flightHero_tqysvs"
      ],
      private: [
        "thumbnail_zjstmn", "Rectangle_41_6_qcbkkl", "vip_06", "flightHero_tqysvs"
      ],
      charter: [
        "thumbnail_cylgjq", "vip_02", "vip_03", "vip_04", "vip_05", "vip_06"
      ],
      corporate: [
        "corporate_06",
        "corporate_02",
        "corporate_03",
        "corporate_04",
        "corporate_05"
      ]
    },

  included: [
    "time-svgrepo-com_1_1_gqc8wb",
    "coffee-svgrepo-com_1_auw4bq",
    "certificado-Icons-flying-website_1_jhc3ht",
    "brindis-Icons-flying-website_1_fddfxh",
    "safe-Icons-flying-website_1_jchgm1",
    "experiencia-pilotos-Icons-flying-website_1_xsbqfh"
  ],

  recomended: [
    "transporte-Icons-flying-website_1_obnomy",
    "desayuno-Icons-flying-website_1_wsivvv",
    "camara-Icons-flying-website_1_uxofpi"
  ]
}
} as const;
