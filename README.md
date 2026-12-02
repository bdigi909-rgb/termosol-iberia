# Termosol Iberia

Build a one-page landing site in SPANISH (lang="es") for "Termosol Iberia S.L.", a Spanish company that insulates non-habitable attics (buhardillas / desvanes) of single-family homes by blowing insulation (insuflado), financed through the Spanish CAE system (Certificados de Ahorro Energético, Real Decreto 36/2023). Mobile-first, fast, professional, trustworthy.

DESIGN
- Colors: deep teal-navy #0F2A2E (primary/dark sections), amber #E8A33D (accent; always dark text #0F2A2E on amber), light teal-grey #EEF4F3 and #F4F7F6 for alternate sections, white background, body text #0F2A2E, secondary text #4A6266.
- Fonts (Google Fonts): Space Grotesk for headings, Inter for body.
- Simple line icons (lucide). No emojis, no gradients, no stock testimonials, no invented stats.
- Smooth scroll to anchors. Sticky header.

SECTIONS (in order)
1. Header: logo (simple house icon + "Termosol Iberia"), nav links: Cómo funciona (#como-funciona), Calcula tu ahorro (#calculadora), Sin letra pequeña (#transparencia), Preguntas (#faq), button "Comprobar mi vivienda" (#contacto). Hamburger menu on mobile.
2. Hero (dark #0F2A2E): pill "Sistema CAE · Real Decreto 36/2023"; H1 "Aísla tu buhardilla en un día y deja de calentar el tejado."; paragraph: "Insuflamos aislamiento en buhardillas y desvanes no habitables de viviendas unifamiliares en zonas climáticas C, D y E. El valor de los Certificados de Ahorro Energético (CAE) financia gran parte o la totalidad de la obra, y te lo confirmamos por escrito antes de empezar."; buttons "Ver si mi casa es elegible" (amber, #contacto) and "Calcular mi ahorro" (outline, #calculadora); 3 check items: Sin obras dentro de casa / Instalación en 1 día / Precio final cerrado por escrito.
   On the right (stacked below on mobile): white card form id="contacto", title "Comprueba tu vivienda en 2 minutos", subtitle "Te llamamos para confirmar si cumples los requisitos. Sin compromiso." Fields with labels: Nombre (required), Teléfono (required, Spanish phone validation), Código postal (required, 5 digits), Tipo de vivienda (select: Casa unifamiliar, Adosado, Otro), checkbox "Tengo una buhardilla o desván sin uso como vivienda", required consent checkbox linking to privacy policy. Button "Quiero que me llamen". Validate with zod + react-hook-form. On submit save the lead to a database table "leads" (id, created_at, nombre, telefono, codigo_postal, tipo_vivienda, tiene_buhardilla boolean, zona_estimada text, superficie int, kwh_estimado int, source text default 'landing') using Lovable Cloud, with RLS allowing anonymous INSERT only (no public select). Show a success message "¡Gracias! Te llamaremos en menos de 24 h laborables." Also include in the lead the last values chosen in the calculator if the user used it.
3. Trust strip (#EEF4F3, 4 items): "Empresa inscrita en el REA — Nº [Nº REA]" / "Ahorro verificado por verificador acreditado ENAC" / "1 día de instalación, sin escombros ni mudanzas" / "Zonas climáticas C, D y E — Castilla y León, Castilla-La Mancha, Aragón…".
4. Cómo funciona (#como-funciona): eyebrow "Cómo funciona", H2 "Cuatro pasos, y tú solo abres la puerta.", intro "Nos ocupamos de todo el expediente CAE: certificado energético, instalación, fotos, verificación y cesión del ahorro al sujeto delegado." 4 numbered cards: 1 Estudio gratuito — Comprobamos tu zona climática, el año de construcción (catastro) y el acceso a la buhardilla. 2 Presupuesto cerrado — Te damos por escrito el precio de la obra, el valor CAE que se descuenta y lo que pagas tú. Sin sorpresas. 3 Instalación en 1 día — Insuflamos lana mineral o celulosa con el espesor que exige el CTE para tu zona. Fotos antes y después. 4 Ahorras desde el primer invierno — Gestionamos la verificación y la emisión de los CAE. Tú notas la casa más templada y la factura más baja.
5. Interactive calculator (#calculadora, bg #F4F7F6): H2 "¿Cuánta energía dejarías de perder?", text "Estimación según los valores oficiales de la ficha RES022 del catálogo CAE (MITECO, BOE 6/6/2026). El ahorro real se limita al 50 % del consumo de calefacción de tu certificado energético." Controls: toggle buttons Zona climática C / D / E (default E); toggle buttons Año de construcción "Hasta 1978" / "1979 – 2006" / "Desde 2007" (default Hasta 1978); slider Superficie 30–200 m² step 5 (default 100). Result card (dark): "Ahorro estimado de energía: X kWh/año" where X = surface × VAUZ, formatted es-ES. VAUZ table (kWh/m²): C: 70 / 60 / 60; D: 125 / 100 / 100; E: 150 / 130 / 100 (columns = ≤1978 / 1979-2006 / ≥2007). Button "Confirmar con un técnico" scrolls to form. Optional: a field "Código postal" is NOT needed here. Do not show any euro amount.
6. Sin letra pequeña (#transparencia): eyebrow, H2 "Has visto anuncios de «aislamiento por 1 €». Así trabajamos nosotros." 3 cards: "Precio final antes de firmar — El importe que pagas queda fijado en el contrato. Si el ahorro certificado resulta menor, la diferencia es asunto nuestro, no tuyo." / "No somos «el Gobierno» — Somos una empresa privada. La obra se financia con CAE, un mecanismo estatal en el que las energéticas compran el ahorro que generas." / "Te explicamos la fiscalidad — El valor de los CAE puede tener efectos en tu declaración de la renta. Te lo detallamos por escrito con el presupuesto."
7. FAQ (#faq) accordion: ¿Qué viviendas son elegibles? (Viviendas privadas existentes en zonas climáticas C, D o E con una buhardilla, desván o bajocubierta no habitable y accesible.) / ¿Qué es un CAE? (Un Certificado de Ahorro Energético acredita 1 kWh de ahorro anual de energía final. Las empresas energéticas obligadas los compran para cumplir sus objetivos de eficiencia.) / ¿Necesito un certificado energético? (Sí. Si no lo tienes, lo gestionamos nosotros con un técnico competente como parte del expediente.) / ¿Qué material usáis? (Lana mineral o celulosa insuflada, con marcado CE y declaración de prestaciones, en el espesor que exige el CTE para tu zona.) / ¿Cuánto tarda todo el proceso? (La visita y el presupuesto en pocos días; la instalación, un día. La verificación del ahorro la gestionamos después, sin que tengas que hacer nada.)
8. CTA band (amber): "Este invierno, que el calor se quede en casa." + dark button "Comprobar mi vivienda gratis" (#contacto).
9. Footer (dark): "Termosol Iberia S.L.", "CIF [CIF] · [Dirección]", "Empresa instaladora inscrita en el REA nº [Nº REA]"; Contacto: [Teléfono], [Email]; Legal: Aviso legal, Política de privacidad, Cookies (create simple placeholder pages /aviso-legal, /privacidad, /cookies with RGPD/LOPDGDD placeholder text in Spanish).
Also: floating WhatsApp button bottom-right linking to https://wa.me/[TELEFONO] (keep the placeholder), a minimal cookie banner (accept / reject, reject equally visible), SEO meta tags in Spanish (title "Aislamiento de buhardillas financiado con CAE | Termosol Iberia", description), Open Graph tags.
Keep all bracketed placeholders exactly as written so the owner can fill them later.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://termosol-iberia.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/05f8ac7d-4d2d-4b23-b21d-b6237bc562a0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
