export interface ProvinceContent {
  slug: string;
  name: string;
  /** Climate zone of the provincial capital (CTE DB-HE, annex B). */
  capitalZone: "D" | "E";
  intro: string;
  climate: string;
  homes: string;
  towns: string[];
}

export const PROVINCES = {
  valladolid: {
    slug: "aislamiento-desvan-valladolid",
    name: "Valladolid",
    capitalZone: "D",
    intro:
      "En Valladolid los inviernos son largos, con heladas frecuentes y nieblas que pueden durar días en el valle del Duero. Si tu casa tiene un desván o una buhardilla sin aislar, buena parte del calor de la calefacción se escapa por el tejado. Insuflamos aislamiento en un solo día y el programa CAE puede financiar gran parte o la totalidad de la obra.",
    climate:
      "La capital está en zona climática D, pero algunos municipios de la provincia, según su altitud, pueden estar en zona E. En los dos casos, aislar el desván es una de las mejoras con más ahorro por euro invertido.",
    homes:
      "Trabajamos sobre todo en chalés, adosados y casas de pueblo con bajocubierta accesible, tanto en el alfoz de la capital como en la Tierra de Campos y la Ribera del Duero vallisoletana.",
    towns: ["Valladolid", "Laguna de Duero", "Medina del Campo", "Arroyo de la Encomienda", "Tordesillas", "Peñafiel"],
  },
  burgos: {
    slug: "aislamiento-desvan-burgos",
    name: "Burgos",
    capitalZone: "E",
    intro:
      "Burgos es una de las capitales más frías de España: la calefacción se enciende pronto en otoño y no se apaga hasta bien entrada la primavera. Un desván sin aislar significa pagar meses de gasóleo, gas o electricidad para calentar el tejado. Con el aislamiento insuflado, el desván queda aislado en un día, sin obras en las habitaciones.",
    climate:
      "La capital y gran parte de la provincia están en zona climática E, la más exigente de la península. Es justo donde el ahorro por aislar la cubierta es mayor, y por tanto donde los CAE cubren una parte más grande de la obra.",
    homes:
      "Nos encontramos a menudo con casas de piedra en los pueblos, chalés de los años 70 y 80 sin aislamiento en el techo y viviendas unifamiliares en las comarcas de la Ribera, la Bureba y Las Merindades.",
    towns: ["Burgos", "Miranda de Ebro", "Aranda de Duero", "Briviesca", "Medina de Pomar", "Villarcayo"],
  },
  leon: {
    slug: "aislamiento-desvan-leon",
    name: "León",
    capitalZone: "E",
    intro:
      "En León el frío llega pronto y la temporada de calefacción es de las más largas del país. Si tu vivienda tiene un desván o una buhardilla sin uso, aislarla es la forma más rápida de notar la diferencia en la factura y en el confort de las habitaciones de arriba. Lo hacemos en un día, por insuflado, y te confirmamos por escrito lo que cubre el CAE antes de empezar.",
    climate:
      "La capital está en zona climática E. El Bierzo, más bajo, tiene un clima algo más suave, mientras que la montaña leonesa es todavía más fría. Comprobamos la zona exacta de tu municipio en el estudio gratuito.",
    homes:
      "Trabajamos en casas unifamiliares del alfoz de León, en viviendas tradicionales de los pueblos y en chalés de El Bierzo con bajocubierta accesible.",
    towns: ["León", "Ponferrada", "San Andrés del Rabanedo", "Villaquilambre", "Astorga", "La Bañeza"],
  },
  salamanca: {
    slug: "aislamiento-desvan-salamanca",
    name: "Salamanca",
    capitalZone: "D",
    intro:
      "Salamanca tiene inviernos secos y fríos, con mucha diferencia de temperatura entre el día y la noche. En una casa con el desván sin aislar, las habitaciones de arriba se enfrían enseguida y la calefacción trabaja de más. Aislamos tu desván o buhardilla en un día, sin escombros, y el programa CAE puede financiar gran parte de la obra.",
    climate:
      "La capital está en zona climática D. Las zonas de sierra, como la de Béjar o la Sierra de Francia, son más frías y pueden estar en zona E. En ambos casos el aislamiento de la cubierta reduce mucho las pérdidas de calor.",
    homes:
      "Atendemos chalés y adosados de las urbanizaciones del alfoz, casas de pueblo del Campo Charro y viviendas unifamiliares en la sierra con desván accesible.",
    towns: ["Salamanca", "Santa Marta de Tormes", "Villamayor", "Carbajosa de la Sagrada", "Béjar", "Ciudad Rodrigo"],
  },
  palencia: {
    slug: "aislamiento-desvan-palencia",
    name: "Palencia",
    capitalZone: "D",
    intro:
      "En Palencia el invierno se nota: heladas, viento en la Tierra de Campos y nieve en la Montaña Palentina. Si tu casa tiene un desván sin aislar, el calor se escapa por la cubierta y el gasto en calefacción se dispara. Insuflamos aislamiento en el desván o la buhardilla en un día, y el CAE puede cubrir gran parte del coste.",
    climate:
      "La capital está en zona climática D, y el norte de la provincia, en la Montaña Palentina, puede pasar a zona E. Cuanto más frío es el municipio, mayor es el ahorro y mayor el valor de los CAE generados.",
    homes:
      "Trabajamos en casas de adobe y ladrillo de la Tierra de Campos, en chalés y adosados cerca de la capital y en viviendas de montaña del norte de la provincia.",
    towns: ["Palencia", "Aguilar de Campoo", "Guardo", "Venta de Baños", "Villamuriel de Cerrato", "Dueñas"],
  },
  avila: {
    slug: "aislamiento-desvan-avila",
    name: "Ávila",
    capitalZone: "E",
    intro:
      "Ávila es la capital de provincia más alta de España y sus inviernos son largos y muy fríos. En una casa con el desván o la buhardilla sin aislar, gran parte del calor se pierde por el tejado y la calefacción no para. Insuflamos aislamiento en un solo día, sin obras en las habitaciones, y el programa CAE puede financiar gran parte o la totalidad de la obra.",
    climate:
      "La capital está en zona climática E, igual que buena parte de la provincia. El valle del Tiétar, al sur, es más suave. Comprobamos la zona exacta de tu municipio en el estudio gratuito.",
    homes:
      "Trabajamos en casas de piedra y granito de los pueblos, en chalés de las urbanizaciones de la sierra y en viviendas unifamiliares de La Moraña y el valle del Tormes.",
    towns: ["Ávila", "Arévalo", "Las Navas del Marqués", "El Barco de Ávila", "Arenas de San Pedro", "Piedrahíta"],
  },
  segovia: {
    slug: "aislamiento-desvan-segovia",
    name: "Segovia",
    capitalZone: "D",
    intro:
      "En Segovia el invierno es seco y frío, con heladas casi todas las noches y nieve en la sierra. Si tu desván o tu buhardilla no está aislado, las habitaciones de arriba se enfrían enseguida y la factura de calefacción sube. Aislamos el desván por insuflado en un día y te confirmamos por escrito lo que cubre el CAE antes de empezar.",
    climate:
      "La capital está en zona climática D, y los municipios de la sierra de Guadarrama, más altos, pueden estar en zona E. En los dos casos, aislar la cubierta es una de las mejoras más rentables de la casa.",
    homes:
      "Atendemos chalés y adosados del entorno de la capital, casas de sierra en El Espinar y La Granja, y viviendas de pueblo de la Tierra de Pinares con bajocubierta accesible.",
    towns: ["Segovia", "El Espinar", "Cuéllar", "La Lastrilla", "Real Sitio de San Ildefonso", "Palazuelos de Eresma"],
  },
  soria: {
    slug: "aislamiento-desvan-soria",
    name: "Soria",
    capitalZone: "E",
    intro:
      "Soria tiene uno de los inviernos más duros de la península: muchos días bajo cero y una temporada de calefacción que dura buena parte del año. Un desván sin aislar es dinero que se va por el tejado. Insuflamos aislamiento en tu desván o buhardilla en un día, sin escombros, y el CAE puede financiar gran parte del coste.",
    climate:
      "La capital y casi toda la provincia están en zona climática E, la más fría. Es donde aislar la cubierta ahorra más energía, y por tanto donde los CAE cubren una parte mayor de la obra.",
    homes:
      "Trabajamos en casas tradicionales de piedra de los pueblos, en viviendas de las comarcas de Pinares y del Burgo de Osma, y en chalés y adosados del entorno de la capital.",
    towns: ["Soria", "Almazán", "El Burgo de Osma", "Ólvega", "San Leonardo de Yagüe", "Covaleda"],
  },
  zamora: {
    slug: "aislamiento-desvan-zamora",
    name: "Zamora",
    capitalZone: "D",
    intro:
      "En Zamora los inviernos traen nieblas, heladas y semanas enteras de frío, sobre todo en el norte de la provincia. Si tu casa tiene un desván sin aislar, el calor de la calefacción se escapa por la cubierta. Lo aislamos por insuflado en un solo día y el programa CAE puede financiar gran parte o la totalidad de la obra.",
    climate:
      "La capital está en zona climática D, mientras que Sanabria y la zona de montaña del noroeste están en zona E. Comprobamos la zona de tu municipio en el estudio gratuito.",
    homes:
      "Atendemos casas de pueblo de Tierra de Campos y de la comarca de Toro, viviendas de montaña en Sanabria y chalés y adosados del entorno de Zamora y Benavente.",
    towns: ["Zamora", "Benavente", "Toro", "Puebla de Sanabria", "Morales del Vino", "Villaralbo"],
  },
  rioja: {
    slug: "aislamiento-desvan-la-rioja",
    name: "La Rioja",
    capitalZone: "D",
    intro:
      "En La Rioja el invierno es frío y húmedo en el valle del Ebro, y mucho más duro en la Sierra de Cameros. Si tu vivienda tiene un desván o una buhardilla sin aislar, buena parte del calor se pierde por el tejado. Insuflamos aislamiento en un día, sin obras en casa, y te confirmamos por escrito lo que cubre el CAE antes de empezar.",
    climate:
      "Logroño está en zona climática D. Los pueblos de la sierra, como los de Cameros o la sierra de la Demanda, son más fríos y pueden estar en zona E.",
    homes:
      "Trabajamos en casas unifamiliares y adosados del entorno de Logroño, en viviendas de los pueblos de la Rioja Alta y la Rioja Baja y en casas de montaña con bajocubierta accesible.",
    towns: ["Logroño", "Calahorra", "Arnedo", "Haro", "Santo Domingo de la Calzada", "Nájera"],
  },
  navarra: {
    slug: "aislamiento-desvan-navarra",
    name: "Navarra",
    capitalZone: "D",
    intro:
      "En Navarra el frío cambia mucho según la zona: inviernos húmedos en Pamplona, muy fríos en el Pirineo y más secos en la Ribera. En cualquier caso, un desván sin aislar hace que la calefacción trabaje de más. Aislamos tu desván o buhardilla por insuflado en un día y el CAE puede financiar gran parte de la obra.",
    climate:
      "Pamplona está en zona climática D, y los valles del Pirineo navarro están en zona E. La Ribera tiene inviernos algo más suaves. Comprobamos la zona de tu municipio en el estudio gratuito.",
    homes:
      "Atendemos casas unifamiliares y adosados de la Cuenca de Pamplona, caseríos y casas de piedra de la montaña y viviendas de pueblo de la zona media y la Ribera.",
    towns: ["Pamplona", "Tudela", "Barañáin", "Burlada", "Estella-Lizarra", "Tafalla"],
  },
  alava: {
    slug: "aislamiento-desvan-alava",
    name: "Álava",
    capitalZone: "D",
    intro:
      "En Álava los inviernos son fríos y húmedos, con heladas frecuentes en la Llanada. Si tu casa tiene un desván o una buhardilla sin aislar, el calor se escapa por la cubierta y la factura de calefacción sube. Insuflamos aislamiento en un día, sin escombros, y el programa CAE puede financiar gran parte o la totalidad de la obra.",
    climate:
      "Vitoria-Gasteiz está en zona climática D. Las zonas de montaña de la provincia son más frías, y la Rioja Alavesa algo más suave. En todos los casos, aislar la cubierta reduce mucho las pérdidas de calor.",
    homes:
      "Trabajamos en viviendas unifamiliares y adosados del entorno de Vitoria-Gasteiz, en caseríos y casas de los pueblos de la Llanada y en viviendas de la Rioja Alavesa.",
    towns: ["Vitoria-Gasteiz", "Laudio/Llodio", "Amurrio", "Agurain/Salvatierra", "Laguardia", "Oion/Oyón"],
  },
  huesca: {
    slug: "aislamiento-desvan-huesca",
    name: "Huesca",
    capitalZone: "D",
    intro:
      "En Huesca el invierno es frío y seco en el llano, y muy duro en el Pirineo. Si tu desván o tu buhardilla no está aislado, las habitaciones de arriba pierden calor enseguida. Aislamos el desván por insuflado en un día, sin obras en casa, y te confirmamos por escrito lo que cubre el CAE antes de empezar.",
    climate:
      "La capital está en zona climática D, y los valles del Pirineo, como el de Jaca, están en zona E. Comprobamos la zona exacta de tu municipio en el estudio gratuito.",
    homes:
      "Atendemos casas unifamiliares y adosados del entorno de Huesca, Monzón y Barbastro, y casas de piedra de los pueblos del Somontano y del Pirineo con desván accesible.",
    towns: ["Huesca", "Monzón", "Barbastro", "Fraga", "Jaca", "Sabiñánigo"],
  },
  teruel: {
    slug: "aislamiento-desvan-teruel",
    name: "Teruel",
    capitalZone: "D",
    intro:
      "Teruel tiene inviernos largos y fríos, con temperaturas bajo cero muchas noches, sobre todo en las sierras. Un desván sin aislar significa pagar calefacción para calentar el tejado. Insuflamos aislamiento en tu desván o buhardilla en un solo día, y el programa CAE puede financiar gran parte de la obra.",
    climate:
      "La capital está en zona climática D, pero muchos municipios de la sierra de Albarracín, Gúdar y el Maestrazgo, más altos, están en zona E. Cuanto más frío es el municipio, mayor es el ahorro.",
    homes:
      "Trabajamos en casas de pueblo de piedra y tapial, en viviendas unifamiliares del entorno de Teruel y Alcañiz y en casas de las comarcas del Jiloca y las Cuencas Mineras.",
    towns: ["Teruel", "Alcañiz", "Andorra", "Calamocha", "Utrillas", "Monreal del Campo"],
  },
  cuenca: {
    slug: "aislamiento-desvan-cuenca",
    name: "Cuenca",
    capitalZone: "D",
    intro:
      "En Cuenca los inviernos son fríos y secos, con heladas fuertes en la Serranía. Si tu casa tiene un desván o una buhardilla sin aislar, buena parte de la calefacción se pierde por la cubierta. Aislamos el desván por insuflado en un día, sin escombros, y te confirmamos por escrito lo que cubre el CAE antes de empezar.",
    climate:
      "La capital está en zona climática D, y los pueblos más altos de la Serranía de Cuenca pueden estar en zona E. Comprobamos la zona de tu municipio en el estudio gratuito.",
    homes:
      "Atendemos casas de pueblo de La Mancha conquense y de La Alcarria, viviendas unifamiliares del entorno de Cuenca y Tarancón y casas de la Serranía con desván accesible.",
    towns: ["Cuenca", "Tarancón", "San Clemente", "Motilla del Palancar", "Quintanar del Rey", "Las Pedroñeras"],
  },
  guadalajara: {
    slug: "aislamiento-desvan-guadalajara",
    name: "Guadalajara",
    capitalZone: "D",
    intro:
      "En Guadalajara el invierno es frío, y en el norte y el señorío de Molina las heladas son de las más fuertes del país. Si tu desván o tu buhardilla no está aislado, el calor se va por el tejado. Insuflamos aislamiento en un día, sin obras en las habitaciones, y el programa CAE puede financiar gran parte o la totalidad de la obra.",
    climate:
      "La capital está en zona climática D, mientras que Sigüenza, Molina de Aragón y la sierra norte están en zona E. En los dos casos, aislar la cubierta es una de las mejoras con más ahorro.",
    homes:
      "Trabajamos en chalés y adosados del corredor del Henares, en casas de pueblo de La Alcarria y en viviendas de piedra de la sierra norte y del señorío de Molina.",
    towns: ["Guadalajara", "Azuqueca de Henares", "Alovera", "Cabanillas del Campo", "Sigüenza", "Molina de Aragón"],
  },
} satisfies Record<string, ProvinceContent>;

export const PROVINCE_LIST: ProvinceContent[] = Object.values(PROVINCES);

export function provinceTitle(name: string) {
  return `Aislamiento de desván en ${name} financiado con CAE | Termosol Iberia`;
}
