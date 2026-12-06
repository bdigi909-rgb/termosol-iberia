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
} satisfies Record<string, ProvinceContent>;

export const PROVINCE_LIST: ProvinceContent[] = Object.values(PROVINCES);

export function provinceTitle(name: string) {
  return `Aislamiento de desván en ${name} financiado con CAE | Termosol Iberia`;
}
