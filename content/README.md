# Actualizar las stories de Flying Pictures

La edición visible está en `home-stories.json`. Los originales viven en la carpeta **Flying Stories** de la biblioteca de Cloudinary, en el entorno `dkmjguzvx`. Puedes archivar ahí cuantas ediciones quieras. El sitio muestra las cinco entradas del catálogo en el orden indicado.

## Qué va en cada círculo

Los nombres de los círculos se mantienen entre ediciones. Cada mes se renuevan las historias que contienen.

| Español | English | Contenido |
| --- | --- | --- |
| Fun fact | Fun fact | Un detalle de Flying, de un globo o del vuelo. La primera edición muestra dónde encontrar la matrícula del globo monarca. |
| Archivo | Archive | Una historia del archivo de Flying contada a partir de una foto, un recorte o un recuerdo de quien estuvo allí. |
| La flota | Our fleet | Los globos de Flying, sus nombres y los detalles que permiten reconocerlos. |
| Viajeros | Guest stories | Videos de la experiencia de vuelo y testimonios en palabras de los pasajeros. |
| Selección | Our pick | El paquete que recomienda el equipo este mes y el enlace a su ficha. |

## Cada mes

1. Sube la foto o el clip a **Flying Stories** desde la biblioteca de Cloudinary. Asigna un nombre nuevo a cada original y copia su **Public ID**. La biblioteca puede asignar un sufijo al ID.
2. En la entrada que quieras renovar, sustituye el medio y escribe los textos `es` y `en`. Una foto usa `image` y un clip usa `video`. Pega el Public ID tal como aparece, incluida su ruta. Ejemplo de la edición actual: `flying-stories/2026-11/turco`.
3. El círculo toma su miniatura de la primera pantalla. Para elegir otro encuadre, indica el Public ID de una foto en `cover`. Para elegir la imagen de espera de un video, incluye `image` junto a `video`. Si solo indicas `video`, Cloudinary genera ambas imágenes a partir del primer fotograma.
4. Conserva la entrada `featured-offer` para **Selección / Our pick**. Cambia su `packageSlug` al paquete que corresponda, por ejemplo `transport` o `celebration`. El enlace respeta el idioma del visitante.
5. Ejecuta `npm run validate:data` para revisar el catálogo y `npm run verify:stories` para comprobar los archivos en Cloudinary y el peso de las cinco portadas. Revisa los encuadres en `/es` y `/en` y publica el cambio con el despliegue habitual del sitio.

El sitio solicita miniaturas cuadradas de 144 px. Al abrir una pantalla pide su imagen optimizada o su video MP4 adaptado a un máximo de 720 × 1280 px. Elige clips que se entiendan sin sonido y mantén lo importante por encima del texto del tercio inferior. El presupuesto conjunto para las miniaturas es de 25 KB.

La primera edición usa la foto original del globo XB-IPS y la ficha «Bienvenida la Mariposa Monarca» del archivo de Flying. La historia de Jet News corresponde a la página 4 del manual S3, y los nombres de la flota a la página 9. El clip del amanecer procede de la toma DJI_0214 del archivo de Flying.
