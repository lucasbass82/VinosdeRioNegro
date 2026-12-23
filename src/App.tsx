
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import logoAppPhoto from "./assets/otros/logo-app.jpeg";
import logoRegionAltoValle from "./assets/logos-region/logo-region-alto-valle.png";
import logoRegionValleMedio from "./assets/logos-region/logo-region-valle-medio.png";
import logoRegionCordillera from "./assets/logos-region/logo-region-cordillera.png";
import logoRegionEstepa from "./assets/logos-region/logo-region-estepa.png";
import logoRegionMar from "./assets/logos-region/logo-region-mar.png";
import rioNegroRiverPhoto from "./assets/otros/rio-negro-river.jpg";
import mapaProvinciaPhoto from "./assets/otros/mapa-provincia.jpg";
import agendaBrindisPhoto from "./assets/otros/agenda-brindis.jpg";
import tiendaHeaderPhoto from "./assets/otros/tienda-header.jpg";
import headPerfilPhoto from "./assets/otros/head-perfil.png";
import bodegaMirasPhoto from "./assets/bodega-fotos/bodega-miras.png";
import bodegaAnielloPhoto from "./assets/bodega-fotos/bodega-aniello.png";
import bodegaHumbertoCanalePhoto from "./assets/bodega-fotos/bodega-humberto-canale.png";
import bodegaVideladDornaPhoto from "./assets/bodega-fotos/bodega-videla-dorna.png";
import bodegaWapisaPhoto from "./assets/bodega-fotos/bodega-wapisa.png";
import fincaFraschettiPhoto from "./assets/bodega-fotos/finca-fraschetti.png";
import experienciaPinotPhoto from "./assets/experiencias/experiencia-pinot.png";
import tarjetaExperienciaRvPinotPhoto from "./assets/experiencias/tarjeta-experiencia-ruta-del-vino-pinot-noir.png";
import headExperienciaRvPinotPhoto from "./assets/experiencias/head-experiencia-ruta-del-vino-pinot-noir.png";
import tarjetaDescripcionRvPinotPhoto from "./assets/experiencias/tarjeta-descripcion-ruta-del-vino-pinot-noir.png";
import experienciaPinotAltovalleBellacomalcriadoFichaPhoto from "./assets/fichas-vinos/experiencia-pinot-altovalle-bellacomalcriado-ficha.png";
import experienciaPinotVallemedioCalfulenFichaPhoto from "./assets/fichas-vinos/experiencia-pinot-vallemedio-calfulen-ficha.png";
import experienciaPinotEstepaAraucanaFichaPhoto from "./assets/fichas-vinos/experiencia-pinot-estepa-araucana-ficha.png";
import experienciaPinotIntroPhoto from "./assets/experiencias/experiencia-pinot-intro.png";
import cajaExperienciaRvMalbecPhoto from "./assets/experiencias/caja-experiencia-ruta-del-vino-malbec.png";
import headExperienciaRvMalbecPhoto from "./assets/experiencias/head-experiencia-ruta-del-vino-malbec.png";
import experienciaMalbecIntroPhoto from "./assets/experiencias/experiencia-malbec-intro.png";
import botonAgrestisMalbec from "./assets/botones-vinos/boton-agrestis-malbec.png";
import botonVerziereMalbec from "./assets/botones-vinos/boton-verziere-malbec.png";
import botonEnclaveSurMalbec from "./assets/botones-vinos/boton-enclave-sur-malbec.png";
import botonTrinaReservaMalbec from "./assets/botones-vinos/boton-trina-reserva-de-malbec.png";
import botonDonAmaroMalbec from "./assets/botones-vinos/boton-don-amaro-malbec.png";
import botonRiberaDelCuarzoMalbec from "./assets/botones-vinos/boton-ribera-del-cuarzo-malbec.png";
import fichaAgrestisMalbec from "./assets/fichas-vinos/experiencia-malbec-alto-valle-agrestis-ficha.png";
import fichaVerziereMalbec from "./assets/fichas-vinos/experiencia-malbec-alto-valle-verziere-ficha.png";
import fichaEnclaveSurMalbec from "./assets/fichas-vinos/experiencia-malbec-valle-medio-enclave-sur-ficha.png";
import fichaTrinaMalbec from "./assets/fichas-vinos/experiencia-malbec-valle-medio-trina-ficha.png";
import fichaDonAmaroMalbec from "./assets/fichas-vinos/experiencia-malbec-mar-don-amaro-ficha.png";
import fichaRiberaDelCuarzoMalbec from "./assets/fichas-vinos/experiencia-malbec-estepa-ribera-del-cuarzo-ficha.png";
import botonBardaPn from "./assets/botones-vinos/boton-barda-pinot-noir.png";
import fichaBodegaChacraBardaPn from "./assets/fichas-vinos/ficha-bodega-chacra-barda-pinot-noir.png";
import botonExperienciaCordilleraEstepa from "./assets/experiencias/boton-experiencia-cordillera-estepa.png";
import headExperienciaCordilleraEstepa from "./assets/experiencias/head-experiencia-regiones-cordillera-estepa.png";
import experienciaCordilleraEstepaIntro from "./assets/experiencias/experiencia-region-cordillera-estepa-intro.png";
import botonDeBernardiGewurztraminerCe from "./assets/botones-vinos/boton-de-bernardi-gewurztraminer.png";
import botonDeBernardiMerlotCe from "./assets/botones-vinos/boton-familia-de-bernardi-merlot.png";
// Renombrado en disco desde boton-finca-fraschetti-pinot-noir.png: ese nombre
// ya lo usaba el botón de Inicio (v7, sin borde) — este es la versión limpia
// nueva, solo para esta Experiencia (ver nueva-experiencia-cordillera-estepa.txt).
import botonFincaFraschettiPnCe from "./assets/botones-vinos/boton-finca-fraschetti-pinot-noir-cordillera-estepa.png";
import botonAraucanaAzulCe from "./assets/botones-vinos/boton-ribera-del-cuarzo-araucana-azul.png";
import botonAraucanaRioDeLosCiervosMalbecCe from "./assets/botones-vinos/boton-ribera-del-cuarzo-araucana-rio-de-los-ciervos-malbec.png";
import botonClasicoMerlotRoseCe from "./assets/botones-vinos/boton-ribera-del-cuarzo-clasico-merlot-rose.png";
import fichaDeBernardiGewurztraminerCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-familia-de-bernardi-gewurztraminer-ficha.png";
import fichaDeBernardiMerlotCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-familia-de-bernardi-merlot-ficha.png";
import fichaFincaFraschettiPnCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-finca-fraschetti-pinot-noir-ficha.png";
import fichaAraucanaAzulCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-ribera-del-cuarzo-araucana-azul-ficha.png";
import fichaAraucanaRioDeLosCiervosMalbecCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-ribera-del-cuarzo-araucana-rio-de-los-ciervos-malbec-ficha.png";
import fichaClasicoMerlotRoseCe from "./assets/fichas-vinos/experiencia-region-cordillera-estepa-ribera-del-cuarzo-clasico-merlot-rose-ficha.png";

// Tarjetas "botón" + fichas de los 16 vinos destacados de Inicio
// ("Vinos Cerca Tuyo" y "Vinos recomendados"). Ver HOME_NEARBY_CARDS /
// HOME_RECOMMENDED_CARDS más abajo.
import botonBellacoMalcriadoPn from "./assets/botones-vinos/boton-bellaco-malcriado-pinot-noir.png";
import botonDeBernardiPn from "./assets/botones-vinos/boton-de-bernardi-pinot-noir.png";
import botonWapisaPn from "./assets/botones-vinos/boton-wapisa-pinot-noir.png";
import botonAraucanaPn from "./assets/botones-vinos/boton-araucana-rio-de-los-ciervos-pinot-noir.png";
import botonCalfulenPnReserva from "./assets/botones-vinos/boton-calfulen-pinot-noir-reserva.png";
import fichaDeBernardiPn from "./assets/fichas-vinos/ficha-de-bernardi-pinot-noir.png";
import fichaWapisaPn from "./assets/fichas-vinos/ficha-wapisa-pinot-noir.png";

import cursosPhoto from "./assets/otros/cursos.png";
import oliviasYSaboresPhoto from "./assets/fichas-eventos/olivas-y-sabores.png";
import botonBalc2026Photo from "./assets/fichas-eventos/boton-balc2026.png";
import fichaBalc2026Photo from "./assets/fichas-eventos/ficha-balc2026.png";
import botonOlivasSaboresEventoPhoto from "./assets/fichas-eventos/boton-evento-olivasysabores.png";
import fichaOlivasSaboresEventoPhoto from "./assets/fichas-eventos/ficha-evento-olivasysabores.png";
import tarjetaCataMalbecVinopolitanPhoto from "./assets/fichas-eventos/tarjeta-cata-de-malbec-vinopolitan.png";
import fichaCataMalbecVinopolitanPhoto from "./assets/fichas-eventos/ficha-cata-de-malbec-vinopolitan.png";
import fichaAntiguaBodegaPatagonicaPhoto from "./assets/fichas-bodegas/ficha-antigua-bodega-patagonica.jpeg";
import fichaBodegaAgrestisPhoto from "./assets/fichas-bodegas/ficha-bodega-agrestis.jpeg";
import fichaBodegaDonAmaroPhoto from "./assets/fichas-bodegas/ficha-bodega-amaro-don-amaro.jpeg";
import fichaBodegaAonikenkPhoto from "./assets/fichas-bodegas/ficha-bodega-aonikenk.jpeg";
import fichaBodegaBonomiYBernalPhoto from "./assets/fichas-bodegas/ficha-bodega-bonomi-y-bernal.jpeg";
import fichaBodegaChacraPhoto from "./assets/fichas-bodegas/ficha-bodega-chacra.jpeg";
import fichaBodegaCostaPhoto from "./assets/fichas-bodegas/ficha-bodega-costa.jpeg";
import fichaDominioDeFerenezaPhoto from "./assets/fichas-bodegas/ficha-bodega-dominio-de-fereneza.jpeg";
import fichaBodegaFabreMontmayouPhoto from "./assets/fichas-bodegas/ficha-bodega-fabre-montmayou.jpeg";
import fichaBodegaFamiliaDellanzoPhoto from "./assets/fichas-bodegas/ficha-bodega-familia-dellanzo.jpeg";
import fichaBodegaFavrettoPhoto from "./assets/fichas-bodegas/ficha-bodega-favretto.jpeg";
import fichaBodegaFincaAnielloPhoto from "./assets/fichas-bodegas/ficha-bodega-finca-anielo.jpeg";
import fichaBodegaFlorDelPradoPhoto from "./assets/fichas-bodegas/ficha-bodega-flor-del-prado.jpeg";
import fichaBodegaGennariPhoto from "./assets/fichas-bodegas/ficha-bodega-gennari.jpeg";
import fichaBodegaGeromeMarteauPhoto from "./assets/fichas-bodegas/ficha-bodega-gerome-marteau.jpeg";
import fichaHumbertoCanalePhoto from "./assets/fichas-bodegas/ficha-bodega-humberto-canale.jpeg";
import fichaBodegaTronelliPhoto from "./assets/fichas-bodegas/ficha-bodega-humberto-tronelli.jpeg";
import fichaBodegaMirasPhoto from "./assets/fichas-bodegas/ficha-bodega-miras.jpeg";
import fichaBodegaNoemiaPhoto from "./assets/fichas-bodegas/ficha-bodega-noemia.jpeg";
import fichaBodegaPujantePhoto from "./assets/fichas-bodegas/ficha-bodega-pujante.jpeg";
import fichaTierraDelVientoPhoto from "./assets/fichas-bodegas/ficha-bodega-tierra-del-viento.jpeg";
import fichaBodegaTrinaPhoto from "./assets/fichas-bodegas/ficha-bodega-trina.jpeg";
import fichaBodegaWeinglasPhoto from "./assets/fichas-bodegas/ficha-bodega-weinglas.jpeg";
import fichaBodegaMoschiniPhoto from "./assets/fichas-bodegas/ficha-bodega-y-viñedos-moschini.jpeg";
import fichaBodegaSanSebastianPhoto from "./assets/fichas-bodegas/ficha-bodega-y-viñedos-san-sebastian.jpeg";
import fichaChacrasDeFigaroPhoto from "./assets/fichas-bodegas/ficha-chacras-del-figaro.jpeg";
import fichaEnclaveSurPhoto from "./assets/fichas-bodegas/ficha-enclave-sur.jpeg";
import fichaFamiliaDeBernardiPhoto from "./assets/fichas-bodegas/ficha-familia-de-bernardi.jpeg";
import fichaFamiliaHerreroPhoto from "./assets/fichas-bodegas/ficha-familia-herrero.jpeg";
import fichaFincaFraschettiBodegaPhoto from "./assets/fichas-bodegas/ficha-finca-fraschetti.jpeg";
import fichaRiberaDelCuarzoBodegaPhoto from "./assets/fichas-bodegas/ficha-ribera-del-cuarzo.jpeg";
import fichaBodegaVidelaDornaPhoto from "./assets/fichas-bodegas/ficha-videla-dorna.jpeg";
import fichaVinasDeLuciaPhoto from "./assets/fichas-bodegas/ficha-viñas-de-lucia.jpeg";
import fichaVinasDelLagoPhoto from "./assets/fichas-bodegas/ficha-viñas-del-lago.jpeg";
import fichaWapisaBodegaPhoto from "./assets/fichas-bodegas/ficha-wapisa.jpeg";
import vinopolitanPhoto from "./assets/fichas-eventos/vinopolitan.png";
import piquillinPhoto from "./assets/fichas-eventos/piquillin.png";
import rioTintoPhoto from "./assets/fichas-eventos/rio-tinto.png";
import logoLaMasiaPhoto from "./assets/fichas-eventos/logo-la-masia.png";
import logoPlaceresVinotecaPhoto from "./assets/fichas-eventos/logo-placeres-vinoteca.png";
import logoSantoRemedioPhoto from "./assets/fichas-eventos/logo-santo-remedio.png";
import logoVinotecaCavasPhoto from "./assets/fichas-eventos/logo-vinoteca-cavas.png";
import logoCepasPhoto from "./assets/fichas-eventos/logo-cepas.png";
import logoLaVinotecaPhoto from "./assets/fichas-eventos/logo-la-vinoteca.png";
import logoTintoVineriaPhoto from "./assets/fichas-eventos/logo-tinto-vineria.png";
import logoAcequiaCasaDeVinosPhoto from "./assets/fichas-eventos/logo-acequia-casa-de-vinos.png";
import logoPatagoniaVinosPhoto from "./assets/fichas-eventos/logo-patagonia-vinos.png";
import logoVientosDelSurPhoto from "./assets/fichas-eventos/logo-vientos-del-sur.png";
import logoVinotecaAlmaPhoto from "./assets/fichas-eventos/logo-vinoteca-alma.png";
import logoRusticaVinotecaPhoto from "./assets/fichas-eventos/logo-rustica-vinoteca.png";
import logoElGranTabacalPhoto from "./assets/fichas-eventos/logo-el-gran-tabacal.png";
import logoVinotecaLaPizcaPhoto from "./assets/fichas-eventos/logo-vinoteca-la-pizca.png";
import logoVinotecaRaicesPhoto from "./assets/fichas-eventos/logo-vinoteca-raices.png";
import logoVinotecaMalArreadoPhoto from "./assets/fichas-eventos/logo-vinoteca-mal-arreado.png";
import logoVinotecaElRegioPhoto from "./assets/fichas-eventos/logo-vinoteca-el-regio.png";

import bodegaVinasDeLuciaPhoto from "./assets/bodega-fotos/bodega-vinas-de-lucia.jpg";
import bodegaFamiliaHerreroPhoto from "./assets/bodega-fotos/bodega-familia-herrero.jpg";
import bodegaDonAmaroPhoto from "./assets/bodega-fotos/bodega-don-amaro.jpg";
import bodegaEnclaveSurPhoto from "./assets/bodega-fotos/bodega-enclave-sur.jpg";
import bodegaTrinaPhoto from "./assets/bodega-fotos/bodega-trina.jpg";
import bodegaFamiliaDeBernardiPhoto from "./assets/bodega-fotos/bodega-familia-de-bernardi.jpg";
import bodegaRiberaDelCuarzoPhoto from "./assets/bodega-fotos/bodega-ribera-del-cuarzo.jpg";
import bodegaRivusPhoto from "./assets/bodega-fotos/bodega-rivus.png";
import bodegaUnRefugioPhoto from "./assets/bodega-fotos/bodega-un-refugio.png";
import fichaBodegaRivusPhoto from "./assets/fichas-bodegas/ficha-bodega-rivus.png";
import fichaBodegaUnRefugioPhoto from "./assets/fichas-bodegas/ficha-bodega-un-refugio.png";
import rivusMalbecReservaPhoto from "./assets/botellas/rivus-malbec-reserva.webp";
import rivusCabernetSauvignonReservaPhoto from "./assets/botellas/rivus-cabernet-sauvignon-reserva.webp";
import rivusPinotNoirPhoto from "./assets/botellas/rivus-pinot-noir.webp";
import unRefugioMalbecPhoto from "./assets/botellas/un-refugio-malbec.webp";

import savuMalbecPhoto from "./assets/botellas/savu-malbec.webp";
import savuMalbecRosadoPhoto from "./assets/botellas/savu-malbec-rosado.webp";
import savuSyrahPhoto from "./assets/botellas/savu-syrah.webp";
import savuCabernetSauvignonPhoto from "./assets/botellas/savu-cabernet-sauvignon.webp";
import familiaHerreroTintoPhoto from "./assets/botellas/familia-herrero-tinto-malbec-y-cabernet-sauvignon.webp";
import familiaHerreroBlancoPhoto from "./assets/botellas/familia-herrero-blanco-chenin.webp";
import donAmaroMalbecPhoto from "./assets/botellas/bodega-amaro-don-amaro-malbec.webp";
import enclaveSurPinotNoirPhoto from "./assets/botellas/enclave-sur-pinot-noir.webp";
import enclaveSurRosadoPhoto from "./assets/botellas/enclave-sur-rosado.webp";
import enclaveSurChardonnayPhoto from "./assets/botellas/enclave-sur-chardonnay.webp";
import enclaveSurMalbecPhoto from "./assets/botellas/enclave-sur-malbec.webp";
import enclaveSeleccionCabernetSauvignonPhoto from "./assets/botellas/enclave-seleccion-cabernet-sauvignon.webp";
import enclaveSurReservaMalbecBlendPhoto from "./assets/botellas/enclave-sur-reserva-malbec-blend.webp";
import enclaveSurReservaMalbecPhoto from "./assets/botellas/enclave-sur-reserva-malbec.webp";
import enclaveSurReservaCabernetFrancPhoto from "./assets/botellas/enclave-sur-reserva-cabernet-franc.webp";
import enclaveSurReservaCabernetSauvignonPhoto from "./assets/botellas/enclave-sur-reserva-cabernet-sauvignon.webp";
import enclaveSurReservaMerlotPhoto from "./assets/botellas/enclave-sur-reserva-merlot.webp";
import trinaBlendDeMalbecPhoto from "./assets/botellas/bodega-trina-blend-de-malbec.webp";
import trinaNaranjoDeCriollasPhoto from "./assets/botellas/bodega-trina-naranjo-de-criollas.webp";
import trinaReservaDeMalbecPhoto from "./assets/botellas/bodega-trina-reserva-de-malbec.webp";
import deBernardiPinotNoirPhoto from "./assets/botellas/familia-de-bernardi-pinot-noir.webp";
import deBernardiGewurztraminerPhoto from "./assets/botellas/familia-de-bernardi-gewurztraminer.webp";
import deBernardiMerlotPhoto from "./assets/botellas/familia-de-bernardi-merlot.webp";
import deBernardiMerlotRosePhoto from "./assets/botellas/familia-de-bernardi-merlot-rose.webp";
import araucanaRioDeLosCiervosMalbecRosePhoto from "./assets/botellas/ribera-del-cuarzo-araucana-río-de-los-ciervos-malbec-rose.webp";
import araucanaRioDeLosCiervosPinotNoirPhoto from "./assets/botellas/ribera-del-cuarzo-araucana-río-de-los-ciervos-pinot-noir.webp";
import araucanaRioDeLosCiervosMalbecPhoto from "./assets/botellas/ribera-del-cuarzo-araucana-río-de-los-ciervos-malbec.webp";
import araucanaAzulPhoto from "./assets/botellas/ribera-del-cuarzo-araucana-azul.webp";
import clasicoPatinasBlancasPhoto from "./assets/botellas/ribera-del-cuarzo-clásico-patinas-blancas.webp";
import clasicoMerlotRosePhoto from "./assets/botellas/ribera-del-cuarzo-clásico-merlot-rose.webp";
import clasicoMerlotPhoto from "./assets/botellas/ribera-del-cuarzo-clásico-merlot.webp";
import clasicoMalbecPhoto from "./assets/botellas/ribera-del-cuarzo-clásico-malbec.webp";
import parcelaUnicaPhoto from "./assets/botellas/ribera-del-cuarzo-parcela-unica.webp";

import mirasJovemMalbecPhoto from "./assets/botellas/bodega-miras-jovem-malbec.webp";
import humbertoCanaleGranReservaMalbecPhoto from "./assets/botellas/bodega-humberto-canale-gran-reserva-malbec.webp";
import wapisaSauvignonBlancPhoto from "./assets/botellas/wapisa-sauvignon-blanc.webp";
import wapisaPinotNoirPhoto from "./assets/botellas/wapisa-pinot-noir.webp";
import wapisaCabernetSauvignonPhoto from "./assets/botellas/wapisa-cabernet-sauvignon.webp";
import wapisaMalbecPhoto from "./assets/botellas/wapisa-malbec.webp";

// Fotos reales de Antigua Bodega Patagónica (reemplazan las imágenes viejas /wines/antigua-*.png)
import fincaFraschettiPinotNoirPhoto from "./assets/botellas/finca-fraschetti-pinot-noir.webp";
import antiguaUnSauvignonBlancPhoto from "./assets/botellas/antigua-bodega-patagonica-un-sauvignon-blanc.webp";
import antiguaUnChardonnayPhoto from "./assets/botellas/antigua-bodega-patagonica-un-chardonnay.webp";
import antiguaUnRosePhoto from "./assets/botellas/antigua-bodega-patagonica-un-rose.webp";
import antiguaUnMalbecReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-malbec-reserva.webp";
import antiguaUnPinotNoirReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-pinot-noir-reserva.webp";
import antiguaUnGranCorteReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-gran-corte-reserva.webp";
import antiguaUnMalbecGranReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-malbec-gran-reserva.webp";
import antiguaUnMerlotGranReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-merlot-gran-reserva.webp";
import antiguaBellacoPinotNoirPhoto from "./assets/botellas/antigua-bodega-patagonica-bellaco-malcriado-pinot-noir.webp";
import antiguaBellacoMerlotPhoto from "./assets/botellas/antigua-bodega-patagonica-bellaco-malcriado-merlot.webp";
import antiguaBellacoMalbecPhoto from "./assets/botellas/antigua-bodega-patagonica-bellaco-malcriado-malbec.webp";
import antiguaUnPinotNoirGranReservaPhoto from "./assets/botellas/antigua-bodega-patagonica-un-pinot-noir-gran-reserva.webp";

// Prompt 2 — Alto Valle tanda 1 + Bodega Costa: fotos de portada
import bodegaCostaPhoto from "./assets/bodega-fotos/bodega-costa.jpg";
import chacrasDelFigaroPhoto from "./assets/bodega-fotos/chacras-del-figaro.png";
import bodegaFamiliaDellanzoPhoto from "./assets/bodega-fotos/bodega-familia-dellanzo.png";
import bodegaYVinedosSanSebastianPhoto from "./assets/bodega-fotos/bodega-y-viñedos-san-sebastian.png";
import bodegaGennariPhoto from "./assets/bodega-fotos/bodega-gennari.jpg";
import bodegaAonikenkPhoto from "./assets/bodega-fotos/bodega-aonikenk.jpg";
import bodegaAgrestisPhoto from "./assets/bodega-fotos/bodega-agrestis.jpg";
import bodegaHumbertoTronelliPhoto from "./assets/bodega-fotos/bodega-humberto-tronelli.png";

// Prompt 2 — Bodega Costa
import bodegaCostaChardonnayPhoto from "./assets/botellas/bodega-costa-chardonnay.webp";
import bodegaCostaRieslingPhoto from "./assets/botellas/bodega-costa-riesling.webp";
import bodegaCostaPinotNoirPhoto from "./assets/botellas/bodega-costa-pinot-noir.webp";
import bodegaCostaMalbecPhoto from "./assets/botellas/bodega-costa-malbec.webp";
import bodegaCostaPetitVerdotPhoto from "./assets/botellas/bodega-costa-petit-verdot.webp";

// Prompt 2 — Chacras de Fígaro
import chacrasDelFigaroPrimoBacioMalbecPhoto from "./assets/botellas/chacras-del-figaro-primo-bacio-malbec.webp";
import chacrasDelFigaroFigaro9Photo from "./assets/botellas/chacras-del-figaro-figaro-9.webp";

// Prompt 2 — Familia Dellanzo
import dellanzoPuntaDeRielBlendEstibaUnicaPhoto from "./assets/botellas/bodega-familia-dellanzo-punta-de-riel-blend-estiba-unica.webp";
import dellanzoPuntaDeRielMalbecPhoto from "./assets/botellas/bodega-familia-dellanzo-punta-de-riel-malbec.webp";
import dellanzoBuonaTerraRosadoPhoto from "./assets/botellas/bodega-familia-dellanzo-buona-terra-rosado.webp";
import dellanzoBuonaTerraTorrontesPhoto from "./assets/botellas/bodega-familia-dellanzo-buona-terra-torrontes.webp";

// Prompt 2 — San Sebastián
import sanSebastianLechuzaReservaMalbecPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-lechuza-reserva-malbec.webp";
import sanSebastianLechuzaReservaCabernetFrancPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-lechuza-reserva-cabernet-franc.webp";
import sanSebastianLechuzaReservaMerlotPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-lechuza-reserva-merlot.webp";
import sanSebastianLechuzaReservaTrousseauPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-lechuza-reserva-trousseau.webp";
import sanSebastianGranReservaLechuzaBlendPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-gran-reserva-lechuza-blend-malbec-merlot.webp";
import sanSebastianFenomenoMalbecRosePhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-fenómeno-malbec-rose.webp";
import sanSebastianFenomenoMalbecPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-fenómeno-malbec.webp";
import sanSebastianFenomenoNaranjoTorrontesPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-fenómeno-naranjo-torrontes.webp";
import sanSebastianFenomenoMerlotPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-fenómeno-merlot.webp";
import sanSebastianReservaHollejosCabernetFrancPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-reserva-hollejos-cabernet-franc.webp";
import sanSebastianReservaHollejosMalbecPhoto from "./assets/botellas/bodega-y-viñedos-san-sebastian-reserva-hollejos-malbec.webp";

// Prompt 2 — Gennari
import gennariMalbecPhoto from "./assets/botellas/bodega-gennari-malbec.webp";
import gennariRosePhoto from "./assets/botellas/bodega-gennari-rose.webp";
import gennariSingleVineyardPhoto from "./assets/botellas/bodega-gennari-single-vineyard.webp";

// Prompt 2 — Aonikenk
import aonikenkPincenMerlotPhoto from "./assets/botellas/bodega-aonikenk-pincen-merlot.webp";
import aonikenkPincenCabernetSauvignonPhoto from "./assets/botellas/bodega-aonikenk-pincen-cabernet-sauvignon.webp";
import aonikenkPincenRosadoPhoto from "./assets/botellas/bodega-aonikenk-pincen-rosado.webp";

// Prompt 2 — Agrestis
import agrestisMalbecPhoto from "./assets/botellas/bodega-agrestis-malbec.webp";
import agrestisCabernetSauvignonPhoto from "./assets/botellas/bodega-agrestis-cabernet-sauvignon.webp";
import agrestisTenuisPinotNoirPhoto from "./assets/botellas/bodega-agrestis-tenuis-pinot-noir.webp";

// Prompt 2 — Tronelli
import tronelliGranReservaCabernetFrancPhoto from "./assets/botellas/bodega-humberto-tronelli-gran-reserva-cabernet-franc.webp";
import tronelliGranReservaMalbecPhoto from "./assets/botellas/bodega-humberto-tronelli-gran-reserva-malbec.webp";
import tronelliReservaMalbecPhoto from "./assets/botellas/bodega-humberto-tronelli-reserva-malbec.webp";
import tronelliMalbecPhoto from "./assets/botellas/bodega-humberto-tronelli-malbec.webp";
import tronelliMerlotPhoto from "./assets/botellas/bodega-humberto-tronelli-merlot.webp";
import tronelliRosePhoto from "./assets/botellas/bodega-humberto-tronelli-rose.webp";
import tronelliTorrontesPhoto from "./assets/botellas/bodega-humberto-tronelli-torrontes.webp";
import tronelliCosechaTardiaPhoto from "./assets/botellas/bodega-humberto-tronelli-cosecha-tardia.webp";
import tronelliBlendPhoto from "./assets/botellas/bodega-humberto-tronelli-blend-malbec-cabernet-franc-merlot.webp";

// Prompt 3 — Alto Valle tanda final: fotos de portada
import bodegaWeinglasPhoto from "./assets/bodega-fotos/bodega-weinglas.jpeg";
import bodegaFabreMontmayouPhoto from "./assets/bodega-fotos/bodega-fabre-montmayou.jpeg";
import vinasDelLagoPhoto from "./assets/bodega-fotos/viñas-del-lago.jpeg";
import bodegaTierraDelVientoPhoto from "./assets/bodega-fotos/bodega-tierra-del-viento.jpeg";
import bodegaYVinedosMoschiniPhoto from "./assets/bodega-fotos/bodega-y-viñedos-moschini.jpeg";
import bodegaChacraPhoto from "./assets/bodega-fotos/bodega-chacra.jpeg";
import bodegaNoemiaPhoto from "./assets/bodega-fotos/bodega-noemia.jpeg";
import bodegaFavrettoPhoto from "./assets/bodega-fotos/bodega-favretto.jpeg";
import bodegaFlorDelPradoPhoto from "./assets/bodega-fotos/bodega-flor-del-prado.jpeg";
import bodegaBonomiYBernalPhoto from "./assets/bodega-fotos/bodega-bonomi-y-bernal.jpeg";
import bodegaPujanteVinedosPatagonicosPhoto from "./assets/bodega-fotos/bodega-pujante-viñedos-patagonicos.jpeg";
import bodegaDominioDeFerenezaPhoto from "./assets/bodega-fotos/bodega-dominio-de-fereneza.jpeg";
import bodegaGeromeMarteauPhoto from "./assets/bodega-fotos/bodega-gerome-marteau.jpeg";

// Prompt 3 — Weinglas
import weinglasQuinta12MerlotPhoto from "./assets/botellas/bodega-weinglas-quinta-12-merlot.webp";
import weinglasQuinta12MalbecPhoto from "./assets/botellas/bodega-weinglas-quinta-12-malbec.webp";
import weinglasBlackGranReservaMerlotPhoto from "./assets/botellas/bodega-weinglas-black-gran-reserva-merlot.webp";
import weinglasBlackGranReservaCabernetSauvignonPhoto from "./assets/botellas/bodega-weinglas-black-gran-reserva-cabernet-sauvignon.webp";
import weinglasBlackGranReservaMalbecPhoto from "./assets/botellas/bodega-weinglas-black-gran-reserva-malbec.webp";

// Prompt 3 — Fabre Montmayou
import fabreMontmayouGranReservaMerlotPhoto from "./assets/botellas/bodega-fabre-montmayou-patagonia-gran-reserva-merlot.webp";
import fabreMontmayouBarrelSelectMalbecPhoto from "./assets/botellas/bodega-fabre-montmayou-patagonia-gran-reserva-malbec.webp";

// Prompt 3 — Viñas del Lago Pellegrini
import vinasDelLagoCabernetSauvignonPhoto from "./assets/botellas/viñas-del-lago-pellegrini-cabernet-sauvignon.webp";
import vinasDelLagoMalbecPhoto from "./assets/botellas/viñas-del-lago-pellegrini-malbec.webp";
import vinasDelLagoMerlotPhoto from "./assets/botellas/viñas-del-lago-pellegrini-merlot.webp";

// Prompt 3 — Tierra del Viento
import tierraDelVientoReservaMalbecPhoto from "./assets/botellas/bodega-tierra-del-viento-reserva-malbec.webp";
import tierraDelVientoReservaSyrahPhoto from "./assets/botellas/bodega-tierra-del-viento-reserva-syrah.webp";
import tierraDelVientoMalbecPhoto from "./assets/botellas/bodega-tierra-del-viento-malbec.webp";
import tierraDelVientoMerlotPhoto from "./assets/botellas/bodega-tierra-del-viento-merlot.webp";

// Prompt 3 — Moschini
import moschiniKm1120MalbecReservaPhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-malbec-reserva.webp";
import moschiniKm1120MalbecJovenPhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-malbec.webp";
import moschiniKm1120MerlotPhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-merlot.webp";
import moschiniKm1120CabernetFrancPhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-cabernet-franc.webp";
import moschiniDolzoBlancoNaturalDulcePhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-dolzo-blanco-natural-dulce.webp";
import moschiniBlancoPhoto from "./assets/botellas/bodega-y-viñedos-moschini-km-1120-blanco.webp";

// Prompt 3 — Bodega Chacra
import chacraRokaMalbecPhoto from "./assets/botellas/bodega-chacra-roka-malbec.webp";
import chacraLunitaPinotNoirPhoto from "./assets/botellas/bodega-chacra-lunita-pinot-noir.webp";
import chacraMainqueChardonnayPhoto from "./assets/botellas/bodega-chacra-mainque-chardonnay.webp";
import chacraChardonnayPhoto from "./assets/botellas/bodega-chacra-chardonnay.webp";
import chacraCincuentaYCincoPinotNoirPhoto from "./assets/botellas/bodega-chacra-cincuenta-y-cinco-pinot-noir.webp";
import chacraTreintaYDosPinotNoirPhoto from "./assets/botellas/bodega-chacra-treinta-y-dos-pinot-noir.webp";
import chacraTroussseauPhoto from "./assets/botellas/bodega-chacra-trosseau.webp";
import chacraSinAzufrePinotNoirPhoto from "./assets/botellas/bodega-chacra-sin-azufre-pinot-noir.webp";
import chacraBardaPinotNoirPhoto from "./assets/botellas/bodega-chacra-barda-pinot-noir.webp";

// Prompt 3 — Bodega Noemía
import noemiaALisaMalbecPhoto from "./assets/botellas/bodega-noemia-alisa-malbec.webp";
import noemiaJAlbertoMalbecPhoto from "./assets/botellas/bodega-noemia-j-alberto-malbec.webp";
import noemiaMalbecPhoto from "./assets/botellas/bodega-noemia-malbec.webp";

// Prompt 3 — Favretto
import favretto70AniosPhoto from "./assets/botellas/bodega-favretto-ferruiccio-favretto-70-años-malbec-cabernet-sauvignon.webp";
import favrettoGranMalbecPhoto from "./assets/botellas/bodega-favretto-ferruiccio-favretto-gran-malbec.webp";
import favrettoOirMerlotPhoto from "./assets/botellas/bodega-favretto-oir-merlot.webp";
import favrettoOirCabernetFrancPhoto from "./assets/botellas/bodega-favretto-oir-cabernet-franc.webp";
import favrettoOirSauvignonBlancPhoto from "./assets/botellas/bodega-favretto-oir-sauvignon-blanc.webp";
import favrettoOirSyrahPhoto from "./assets/botellas/bodega-favretto-oir-syrah.webp";
import favrettoOirPinotNoirPhoto from "./assets/botellas/bodega-favretto-oir-pinot-noir.webp";

// Prompt 3 — Flor del Prado
import florDelPradoPinotNoirPhoto from "./assets/botellas/bodega-flor-del-prado-pinot-noir.webp";
import florDelPradoChardonnayPhoto from "./assets/botellas/bodega-flor-del-prado-chardonnay.webp";
import florDelPradoSauvignonBlancPhoto from "./assets/botellas/bodega-flor-del-prado-sauvignon-blanc.webp";
import florDelPradoMalbecRosePhoto from "./assets/botellas/bodega-flor-del-prado-malbec-rose.webp";
import florDelPradoMalbecPhoto from "./assets/botellas/bodega-flor-del-prado-malbec.webp";
import florDelPradoCabernetFrancPhoto from "./assets/botellas/bodega-flor-del-prado-cabernet-franc.webp";

// Prompt 3 — Bonomi y Bernal
import bonomiYBernalTorminiBlancDeBlancsPhoto from "./assets/botellas/bodega-bonomi-y-bernal-tormini-blanc-de-blancs.webp";
import bonomiYBernalVerziereMalbecPhoto from "./assets/botellas/bodega-bonomi-y-bernal-tormini-verziere-malbec.webp";
import bonomiYBernalSelvapianaBlendDeGuardaPhoto from "./assets/botellas/bodega-bonomi-y-bernal-selvapiana-blend-de-guarda.webp";

// Prompt 3 — Pujante (Arrayán)
import pujanteArrayanGranPinotPhoto from "./assets/botellas/bodega-pujante-viñedos-patagonicos-arrayan-gran-pinot.webp";
import pujanteArrayanGranMalbecPhoto from "./assets/botellas/bodega-pujante-viñedos-patagonicos-arrayan-gran-malbec.webp";
import pujanteArrayanMalbecBurdeosEcoPhoto from "./assets/botellas/bodega-pujante-viñedos-patagonicos-arrayan-malbec-burdeos-eco.webp";
import pujanteArrayanCabernetFrancMalbecBurdeosEcoPhoto from "./assets/botellas/bodega-pujante-viñedos-patagonicos-arrayan-cabernet-franc-malbec-burdeos-eco.webp";

// Prompt 3 — Dominio de Freneza
import ferenezaLaVojaPinotNoirPhoto from "./assets/botellas/bodega-dominio-de-fereneza-la-voja-pinot-noir.webp";
import ferenezaLaVojaChardonnayPhoto from "./assets/botellas/bodega-dominio-de-fereneza-la-voja-chardonnay.webp";
import ferenezaLaFerenezaPinotNoirPhoto from "./assets/botellas/bodega-dominio-de-fereneza-la-freneza-pinot-noir.webp";
import ferenezaLaRufaPinotNoirRosePhoto from "./assets/botellas/bodega-dominio-de-fereneza-la-rufa-pinot-noir-rose.webp";
import ferenezaIlKavaliroPhoto from "./assets/botellas/bodega-dominio-de-fereneza-il-kavaliro.webp";

// Prompt 3 — Gérôme Marteau
import geromeMarteauJovenMalbecPhoto from "./assets/botellas/bodega-gerome-marteau-linea-joven-malbec.webp";
import geromeMarteauRoseDeMalbecPhoto from "./assets/botellas/bodega-gerome-marteau-rose-de-malbec.webp";
import geromeMarteauTorrontesTardioPhoto from "./assets/botellas/bodega-gerome-marteau-torrontes-tardio.webp";
import geromeMarteauTorrontesPhoto from "./assets/botellas/bodega-gerome-marteau-torrontes.webp";
import geromeMarteauPremiumMalbecPhoto from "./assets/botellas/bodega-gerome-marteau-premium-malbec.webp";
import geromeMarteauPremiumMerlotPhoto from "./assets/botellas/bodega-gerome-marteau-premium-merlot.webp";
import geromeMarteauReservaCabernetFrancPhoto from "./assets/botellas/bodega-gerome-marteau-reserva-cabernet-franc.webp";
import geromeMarteauReservaMalbecPhoto from "./assets/botellas/bodega-gerome-marteau-reserva-malbec.webp";
import geromeMarteauRebecaDeTerroirsPhoto from "./assets/botellas/bodega-gerome-marteau-rebeca-de-terroirs.webp";

import videlaDornaGranCalfuenMalbecPhoto from "./assets/botellas/videla-dorna-gran-calfuen-malbec.webp";

// Fotos reales que reemplazan las imágenes viejas de fichas ya cargadas (Aniello, Miras, Humberto Canale, Videla Dorna)
import anielo006MerlotPhoto from "./assets/botellas/bodega-finca-anielo-006-merlot.webp";
import anielo006PinotNoirPhoto from "./assets/botellas/bodega-finca-anielo-006-pinot-noir.webp";
import mirasPinotSalvajeCuriosoPhoto from "./assets/botellas/bodega-miras-pinot-salvaje-curiosos.webp";
import humbertoCanaleOldVineyardPinotNoirPhoto from "./assets/botellas/bodega-humberto-canale-old-vineyard-pinot-noir.webp";
import videlaDornaCalfuenPinotNoirReservaPhoto from "./assets/botellas/videla-dorna-calfuen-pinot-noir-reserva.webp";

// Catálogo nuevo — Bodega Finca Aniello
import anielo006ChardonnayPhoto from "./assets/botellas/bodega-finca-anielo-006-chardonnay.webp";
import anielo006MalbecPhoto from "./assets/botellas/bodega-finca-anielo-006-malbec.webp";
import anieloSoilPinotNoirPhoto from "./assets/botellas/bodega-finca-anielo-soil-pinot-noir.webp";
import anieloSoilMalbecPhoto from "./assets/botellas/bodega-finca-anielo-soil-malbec.webp";
import anieloSoilMerlotPhoto from "./assets/botellas/bodega-finca-anielo-soil-merlot.webp";
import anieloSoilBlancoPinotNoirPhoto from "./assets/botellas/bodega-finca-anielo-soil-blanco-pinot-noir.webp";
import anieloVina1932TrousseauPhoto from "./assets/botellas/bodega-finca-anielo-viña-1932-trousseau.webp";

// Catálogo nuevo — Bodega Miras
import mirasCrianzaMalbecPhoto from "./assets/botellas/bodega-miras-crianza-malbec.webp";
import mirasCrianzaMerlotPhoto from "./assets/botellas/bodega-miras-crianza-merlot.webp";
import familiaMirasMalbecPhoto from "./assets/botellas/bodega-miras-familia-miras-malbec.webp";
import familiaMirasSemillonPhoto from "./assets/botellas/bodega-miras-familia-miras-semillon.webp";
import mirasJovemChardonnayPhoto from "./assets/botellas/bodega-miras-jovem-chardonnay.webp";
import mirasJovemMerlotPhoto from "./assets/botellas/bodega-miras-jovem-merlot.webp";
import mirasNaranjoCuriososPhoto from "./assets/botellas/bodega-miras-jovem-naranjo-curiosos.webp";
import mirasJovemPinotNoirPhoto from "./assets/botellas/bodega-miras-jovem-pinot-noir.webp";
import mirasJovemRosePhoto from "./assets/botellas/bodega-miras-jovem-rose.webp";
import mirasJovemSemillonPhoto from "./assets/botellas/bodega-miras-jovem-semillon.webp";
import mirasTrosseauCuriosoPhoto from "./assets/botellas/bodega-miras-jovem-trosseau-curiosos.webp";
import mirasLivianoMalbecPhoto from "./assets/botellas/bodega-miras-liviano-malbec.webp";

// Catálogo nuevo — Humberto Canale
import barziCanaleBlendDeFamiliaPhoto from "./assets/botellas/bodega-humberto-canale-barzi-canale-blend-de-familia.webp";
import barziCanalePinotNoirPhoto from "./assets/botellas/bodega-humberto-canale-barzi-canale-pinot-noir.webp";
import humbertoCanaleBlushPhoto from "./assets/botellas/bodega-humberto-canale-blush.webp";
import estateCabernetFrancPhoto from "./assets/botellas/bodega-humberto-canale-estate-cabernet-franc.webp";
import estateCabernetSauvignonPhoto from "./assets/botellas/bodega-humberto-canale-estate-cabernet-sauvignon.webp";
import estateMalbecPhoto from "./assets/botellas/bodega-humberto-canale-estate-malbec.webp";
import estateMerlotPhoto from "./assets/botellas/bodega-humberto-canale-estate-merlot.webp";
import estatePinotNoirPhoto from "./assets/botellas/bodega-humberto-canale-estate-pinot-noir.webp";
import estateSauvignonBlancPhoto from "./assets/botellas/bodega-humberto-canale-estate-sauvignon-blanc.webp";
import estateSauvignonGrisPhoto from "./assets/botellas/bodega-humberto-canale-estate-sauvignon-gris.webp";
import granReservaCabernetFrancPhoto from "./assets/botellas/bodega-humberto-canale-gran-reserva-cabernet-franc.webp";
import granReservaMerlotPhoto from "./assets/botellas/bodega-humberto-canale-gran-reserva-merlot.webp";
import granReservaPinotNoirPhoto from "./assets/botellas/bodega-humberto-canale-gran-reserva-pinot-noir.webp";
import intimoCabernetSauvignonPhoto from "./assets/botellas/bodega-humberto-canale-intimo-cabernet-sauvignon.webp";
import intimoMalbecMerlotCabernetPhoto from "./assets/botellas/bodega-humberto-canale-intimo-malbec-merlot-cabernet.webp";
import intimoMalbecPhoto from "./assets/botellas/bodega-humberto-canale-intimo-malbec.webp";
import intimoSauvignonSemillonPhoto from "./assets/botellas/bodega-humberto-canale-intimo-sauvignon-semillon.webp";
import oldVineyardBlendPhoto from "./assets/botellas/bodega-humberto-canale-old-vineyard-blend.webp";
import oldVineyardMalbecPhoto from "./assets/botellas/bodega-humberto-canale-old-vineyard-malbec.webp";
import oldVineyardRieslingPhoto from "./assets/botellas/bodega-humberto-canale-old-vineyard-riesling.webp";
import oldVineyardSemillonPhoto from "./assets/botellas/bodega-humberto-canale-old-vineyard-semillon.webp";
import humbertoCanaleRoseNoirPhoto from "./assets/botellas/bodega-humberto-canale-rose-noir.webp";

// Catálogo nuevo — Bodega Videla Dorna
import calfulenMalbecPhoto from "./assets/botellas/videla-dorna-calfuen-malbec.webp";
import calfulenMerlotPhoto from "./assets/botellas/videla-dorna-calfuen-merlot.webp";
import calfulenRieslingPhoto from "./assets/botellas/videla-dorna-calfuen-riesling.webp";
import calfulenTorrontesPhoto from "./assets/botellas/videla-dorna-calfuen-torrontes.webp";
import maromaBlendPhoto from "./assets/botellas/videla-dorna-maroma-blend.webp";
import maromaRosadoPhoto from "./assets/botellas/videla-dorna-maroma-rosado.webp";
import maromaSauvignonBlancPhoto from "./assets/botellas/videla-dorna-maroma-sauvignon-blanc.webp";

type RegionKey =
  | "alto-valle"
  | "valle-medio"
  | "mar"
  | "linea-sur"
  | "cordillera";

type Winery = {
  id: string;
  name: string;
  city: string;
  region: RegionKey;
  description: string;
  shortDescription: string;
  hours: string;
  openNow: boolean;
  wines: string[];
  shops: string[];
  activity: string;
  // Solo true donde está confirmado que la bodega vende directo al público;
  // sin dato, se omite (no se asume). Suma la bodega a "Disponible en".
  ventaDirecta?: boolean;
  benefit: string;
  rating?: number;
  distance: string;
  image: string;
  address?: string;
  addressCoordinates?: string;
};

type Shop = {
  id: string;
  name: string;
  city: string;
  address: string;
  coordinates?: string;
  description: string;
  hours: string;
  openNow: boolean;
  wines: string[];
  benefit: string;
  distance: string;
};

type Wine = {
  id: string;
  name: string;
  varietal: string;
  winery: string;
  style: string;
  note?: string;
  description?: string;
  availableAt: string[];
  tag: string;
  image: string;
  vintage?: string;
  aging?: string;
  servingTemp?: string;
  tastingVista?: string;
  tastingNariz?: string;
  tastingBoca?: string;
};

type EventTimeframe = "ahora" | "hoy" | "finde";

type EventItem = {
  id: string;
  title: string;
  place: string;
  when: string;
  city: string;
  benefit: string;
  organizer?: string;
  // Chip de Agenda fijo; solo se usa si el evento no tiene fecha real.
  timeframe: EventTimeframe;
  // Fechas reales "AAAA-MM-DD" (solo las confirmadas). Sin endDate el evento
  // no vence; sin startDate se toma endDate como único día.
  startDate?: string;
  endDate?: string;
};

type FavoriteItem = {
  id: string;
  name: string;
  city?: string;
  kind: "wine" | "winery" | "shop" | "event";
};

type CartItem = {
  wine: Wine;
  quantity: number;
};

type TabKey =
  | "home"
  | "map"
  | "search"
  | "agenda"
  | "bodegas"
  | "profile"
  | "shop"
  | "winelist"
  | "nearby"
  | "vinotecas";

type DetailEntry =
  | { kind: "wine"; id: string; fromShop?: boolean }
  | { kind: "winery"; id: string }
  | { kind: "shop"; id: string }
  | { kind: "event"; id: string };

type DetailState = DetailEntry | null;

const theme = {
  bgTop: "#FBF8F3",
  bgBottom: "#FBF8F3",
  paper: "#FBF8F3",
  card: "#FBF8F3",
  text: "#141410",
  subtext: "#6b635b",
  line: "#E6DED5",
  wine: "#c2243f",
  wineDark: "#c2243f",
  gold: "#9c7a3c",
  cream: "#FBF8F3",
  river: "#0a3a5c",
  valley: "#3c7824",
};

const REGION_META: Record<
  RegionKey,
  { title: string; subtitle: string; image: string; tint: string }
> = {
  "alto-valle": {
    title: "Alto Valle",
    subtitle: "La cuna histórica del vino rionegrino.",
    image:
      "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=1400&q=80",
    tint: "rgba(168,182,111,0.20)",
  },
  "valle-medio": {
    title: "Valle Medio",
    subtitle: "Historia familiar y nuevos proyectos con identidad.",
    image:
      "https://images.unsplash.com/photo-1464638681273-0962e9b53566?auto=format&fit=crop&w=1400&q=80",
    tint: "rgba(63,142,78,0.10)",
  },
  "mar": {
    title: "Mar",
    subtitle: "Frescura atlántica y experiencias distintas.",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1400&q=80",
    tint: "rgba(21,119,200,0.10)",
  },
  "linea-sur": {
    title: "Estepa",
    subtitle: "Territorio emergente para futuras experiencias.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    tint: "rgba(63,142,78,0.10)",
   },
  "cordillera": {
    title: "Cordillera",
    subtitle: "Vinos de montaña y paisajes patagónicos.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
    tint: "#efe7dc",
  },
};

const REGION_LOGO: Record<RegionKey, string> = {
  "alto-valle": logoRegionAltoValle,
  "valle-medio": logoRegionValleMedio,
  cordillera: logoRegionCordillera,
  "linea-sur": logoRegionEstepa,
  mar: logoRegionMar,
};

// Artículo correcto para el título "Bodegas ___ {región}" (RegionsScreen).
const REGION_ARTICLE: Record<RegionKey, string> = {
  cordillera: "de la",
  "alto-valle": "del",
  "valle-medio": "del",
  mar: "del",
  "linea-sur": "de la",
};

const ALL_SHOP_NAMES = [
  "Vinoteca Vinopolitan",
  "Vinoteca Río Tinto",
  "Vinoteca Piquillín",
  "Vinoteca Olivas y Sabores",
  // Simplificación consciente: todo vino, en toda vinoteca de la provincia,
  // hasta que se cargue disponibilidad real por local.
  "La Masía",
  "Placeres Vinoteca",
  "Santo Remedio",
  "Vinoteca Cavas",
  "Cepas",
  "La Vinoteca",
  "Tinto Vinería",
  "Acequia Casa de Vinos",
  "Patagonia Vinos",
  "Vientos del Sur",
  "Rústica Vinoteca",
  "Vinoteca Alma",
  "El Gran Tabacal",
  "Vinoteca La Pizca",
  "Vinoteca Raíces",
  "Vinoteca Mal Arreado",
  "Vinoteca Piscis",
  "Vinoteca El Regio",
];

const WINERIES_DATA: Winery[] = [
  {
    id: "w1",
    name: "Bodega Miras",
    city: "Mainqué",
    region: "alto-valle",
    description:
      "Bodega patagónica enfocada en Pinot Noir, visitas y degustaciones con identidad local.",
    shortDescription:
      "Bodega patagónica de Mainqué enfocada en Pinot Noir, con visitas y degustaciones.",
    hours: "10:00 a 18:00",
    openNow: true,
    wines: [
      "Mira Jovem – Pinot Salvaje",
      "Mira Jovem Malbec",
      "Mira Crianza Malbec",
      "Mira Crianza Merlot",
      "Familia Miras Malbec",
      "Familia Miras Semillón",
      "Mira Jovem Chardonnay",
      "Mira Jovem Merlot",
      "Mira Jovem Naranjo",
      "Mira Jovem Pinot Noir",
      "Mira Jovem Rosé",
      "Mira Jovem Semillón",
      "Mira Jovem Trousseau",
      "Mira Liviano Malbec",
    ],
    shops: ALL_SHOP_NAMES,
    activity: "Degustación hoy 19:00",
    benefit: "15% OFF socios",
    rating: 4.8,
    distance: "245 km",
    image: bodegaMirasPhoto,
    addressCoordinates: "-38.9799754, -67.9354898",
    address: "Ruta Nacional 22, Km 1208, General Fernández Oro, Río Negro",
  },
  {
    id: "w2",
    name: "Bodega Finca Aniello",
    city: "Mainqué",
    region: "alto-valle",
    description:
      "Proyecto del Alto Valle con experiencias, música en vivo y vinos muy buscados.",
    shortDescription:
      "Bodega familiar del Alto Valle con líneas 006 y Soil, música en vivo y vinos muy buscados.",
    hours: "11:00 a 19:00",
    openNow: false,
    wines: [
      "Aniello 006 Merlot",
      "Aniello 006 Pinot Noir",
      "Aniello 006 Chardonnay",
      "Aniello 006 Malbec",
      "Aniello Soil Pinot Noir",
      "Aniello Soil Malbec",
      "Aniello Soil Merlot",
      "Aniello Soil Blanco de Pinot Noir",
      "Aniello Viña 1932 Trousseau",
    ],
    shops: ALL_SHOP_NAMES,
    activity: "Música en vivo sábado 20:30",
    benefit: "10% OFF socios",
    rating: 4.7,
    distance: "248 km",
    image: bodegaAnielloPhoto,
    addressCoordinates: "-39.0724394, -67.2884889",
    address: "Ruta Nacional 22, Km 1208, Mainqué, Río Negro",
  },
 {
  id: "w2a",
  name: "Antigua Bodega Patagónica",
  city: "Cervantes",
  region: "alto-valle",
  description:
    "Proyecto del Alto Valle con una amplia línea de vinos que combina tradición e innovación, desde la línea UN hasta Bellaco Malcriado.",
  shortDescription:
    "Bodega insignia de Cervantes, con las líneas Un y Bellaco Malcriado.",
  hours: "10:00 a 18:00",
  openNow: true,
  wines: [
    "UN Sauvignon Blanc",
    "UN Chardonnay",
    "UN Rosé",
    "UN Malbec Reserva",
    "UN Pinot Noir Reserva",
    "UN Gran Corte Reserva",
    "UN Malbec Gran Reserva",
    "UN Merlot Gran Reserva",
    "UN Pinot Noir Gran Reserva",
    "Bellaco Malcriado Pinot Noir",
    "Bellaco Malcriado Merlot",
    "Bellaco Malcriado Malbec"
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas y degustaciones",
  benefit: "10% OFF socios",
  rating: 4.8,
  distance: "",
  image: "/antigua-bodega-patagonica.png",
  addressCoordinates: "-39.0468724, -67.4942948",
},
  
  
  {
    id: "w3",
    name: "Humberto Canale",
    city: "General Roca",
    region: "alto-valle",
    description:
      "Bodega histórica de Río Negro con etiquetas emblemáticas y visitas guiadas.",
    shortDescription:
      "Bodega histórica de Río Negro con etiquetas emblemáticas y visitas guiadas.",
    hours: "09:00 a 17:00",
    openNow: true,
    wines: [
      "Old Vineyard Pinot Noir",
      "Gran Reserva Malbec",
      "Barzi Canale Blend de Familia",
      "Barzi Canale Pinot Noir",
      "Humberto Canale Blush",
      "Estate Cabernet Franc",
      "Estate Cabernet Sauvignon",
      "Estate Malbec",
      "Estate Merlot",
      "Estate Pinot Noir",
      "Estate Sauvignon Blanc",
      "Estate Sauvignon Gris",
      "Gran Reserva Cabernet Franc",
      "Gran Reserva Merlot",
      "Gran Reserva Pinot Noir",
      "Intimo Cabernet Sauvignon",
      "Intimo Malbec Merlot Cabernet",
      "Intimo Malbec",
      "Intimo Sauvignon Semillón",
      "Old Vineyard Blend",
      "Old Vineyard Malbec",
      "Old Vineyard Riesling",
      "Old Vineyard Semillón",
      "Humberto Canale Rosé Noir",
    ],
    shops: ALL_SHOP_NAMES,
    activity: "Visita guiada mañana 11:00",
    benefit: "Copa de regalo para socios",
    rating: 4.9,
    distance: "285 km",
    image: bodegaHumbertoCanalePhoto,
    addressCoordinates: "-39.0687096, -67.6409601",
    address: "Chacra 186, J.J. Gómez, General Roca, Río Negro",
  },
  {
    id: "w4",
    name: "Bodega Videla Dorna",
    city: "Luis Beltrán",
    region: "valle-medio",
    description:
      "Bodega familiar del Valle Medio con fuerte raíz territorial y vinos de perfil rionegrino.",
    shortDescription:
      "Bodega de Luis Beltrán en el Valle Medio, conocida por su línea Calfulén.",
    hours: "10:30 a 17:30",
    openNow: true,
    wines: [
      "Calfulén Reserva Pinot Noir",
      "Gran Calfulén Malbec",
      "Calfulén Reserva Malbec",
      "Calfulén Merlot",
      "Calfulén Riesling",
      "Calfulén Torrontés",
      "Maroma Blend",
      "Maroma Rosado",
      "Maroma Sauvignon Blanc",
    ],
    shops: ALL_SHOP_NAMES,
    activity: "Visita guiada y experiencia campestre",
    benefit: "10% OFF socios",
    rating: 4.8,
    distance: "170 km",
    image: bodegaVideladDornaPhoto,
    addressCoordinates: "-39.2729464, -65.7280558",
    address: "Av. Sarmiento y Av. Champleaux, Sección Chacras, Luis Beltrán, Río Negro",
  },
  {
    id: "w5",
    name: "Wapisa",
    city: "San Javier",
    region: "mar",
    description:
      "Bodega con impronta atlántica, vinos frescos y una propuesta singular vinculada al mar.",
    shortDescription:
      "Bodega de San Javier con cava submarina en el Golfo San Matías.",
    hours: "11:00 a 18:00",
    openNow: true,
    wines: [
      "Wapisa Pinot Noir",
      "Wapisa Sauvignon Blanc",
      "Wapisa Cabernet Sauvignon",
      "Wapisa Malbec",
    ],
    shops: ALL_SHOP_NAMES,
    activity: "Recorrido y degustación con perfil oceánico",
    benefit: "Beneficio especial para socios",
    rating: 4.9,
    distance: "32 km",
    image: bodegaWapisaPhoto,
    addressCoordinates: "-40.7660462, -63.3579418",
},
 {
  id: "w6",
  name: "Finca Fraschetti",
  region: "cordillera",
  city: "El Bolsón",
  description: "Bodega de montaña que combina tradición, naturaleza y pasión por el vino.",
  shortDescription:
    "Bodega de El Bolsón, en la Comarca Andina, con vinos de clima frío.",
  hours: "10:00 a 18:00",
  openNow: true,
  wines: ["Finca Fraschetti Pinot Noir"],
  shops: ALL_SHOP_NAMES,
  activity: "Degustación con vista a la cordillera",
  benefit: "Copa de cortesía",
  rating: 4.7,
  distance: "160 km",
  image: fincaFraschettiPhoto,
  addressCoordinates: "-41.9765922, -71.5227415",
  address: "Subida del Marqués y Ruta 40, El Bolsón, Río Negro",
},
{
  id: "w7",
  name: "Viñas de Lucía",
  city: "San Javier",
  region: "mar",
  description:
    "Emprendimiento familiar desde 2004, marca Savu, uno de los pocos proyectos del Valle Inferior de Río Negro, con influencia marítima atlántica.",
  shortDescription:
    "Emprendimiento familiar de San Javier, sobre la costa, bajo la marca Savu.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: ["Savu Malbec", "Savu Malbec Rosado", "Savu Syrah", "Savu Cabernet Sauvignon"],
  shops: ALL_SHOP_NAMES,
  activity: "Circuito municipal de agroturismo",
  benefit: "",
  distance: "",
  image: bodegaVinasDeLuciaPhoto,
  addressCoordinates: "-40.7499219, -63.2670243",
  address: "Entrada de San Javier, ~25 km de Viedma, Valle de Viedma",
},
{
  id: "w8",
  name: "Familia Herrero",
  city: "Guardia Mitre",
  region: "mar",
  description:
    "Mini emprendimiento familiar en Guardia Mitre, sobre la costa del Río Negro. Producción a pequeña escala, sin visitas turísticas confirmadas.",
  shortDescription:
    "Mini bodega familiar de Guardia Mitre, sobre la costa del Río Negro.",
  hours: "Sin visitas públicas confirmadas",
  openNow: false,
  wines: ["Familia Herrero Vino Casero Tinto", "Familia Herrero Vino Casero Blanco"],
  shops: ALL_SHOP_NAMES,
  activity: "Producción familiar, contactar por Facebook",
  benefit: "",
  distance: "",
  image: bodegaFamiliaHerreroPhoto,
},
{
  id: "w9",
  name: "Bodega Don Amaro",
  city: "San Antonio Oeste",
  region: "mar",
  description:
    "Bodega y olivar de la familia Mañana en San Antonio Oeste, primer vino elaborado en la región, parte del circuito Caminos del Vino.",
  shortDescription:
    "Bodega y olivar de San Antonio Oeste, con recorrido por viñedos y degustación.",
  hours: "08:00 a 20:00, todos los días",
  openNow: true,
  wines: ["Don Amaro Malbec"],
  shops: ALL_SHOP_NAMES,
  activity: "Recorrido por viñedos, olivares y bodega + degustación",
  benefit: "",
  distance: "",
  image: bodegaDonAmaroPhoto,
  addressCoordinates: "-40.7088813, -64.9990844",
  address: "Cruce de Ruta 3 y Ruta 251, cerca de San Antonio Oeste (~10 km de Las Grutas)",
},
{
  id: "w10",
  name: "Enclave Sur",
  city: "Choele Choel",
  region: "valle-medio",
  description:
    "Proyecto del Grupo Trafen, con chacras en Choele Choel, Darwin, Luis Beltrán y Paso Piedra, en el Valle Medio. Venta directa y entrega a domicilio.",
  shortDescription:
    "Bodega del Valle Medio, con vinos artesanales de Choele Choel.",
  hours: "Solo entrega a domicilio en Choele Choel",
  openNow: false,
  wines: [
    "Enclave Sur Pinot Noir",
    "Enclave Sur Rosado Dulce Natural",
    "Enclave Sur Chardonnay",
    "Enclave Sur Malbec",
    "Enclave Sur Cabernet Sauvignon",
    "Enclave Sur Malbec Blend",
    "Enclave Sur Reserva Malbec",
    "Enclave Sur Reserva Cabernet Franc",
    "Enclave Sur Cabernet Sauvignon Reserva",
    "Enclave Sur Reserva Merlot",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Venta directa, sin visitas públicas",
  ventaDirecta: true,
  benefit: "",
  distance: "",
  image: bodegaEnclaveSurPhoto,
  addressCoordinates: "-39.3063868, -65.6706568",
},
{
  id: "w11",
  name: "Bodega Trina",
  city: "Río Colorado",
  region: "valle-medio",
  description:
    "Proyecto familiar que revitalizó viñedos antiguos del Valle de Río Colorado desde 2021, con un blend de Malbec insignia de tres suelos distintos.",
  shortDescription:
    "Bodega de Río Colorado, con restaurante propio y alojamiento boutique junto al río.",
  hours: "Todos los días excepto sábados (reservar)",
  openNow: true,
  wines: ["Trina Blend de Malbec", "Trina Naranjo de Criollas", "Trina Reserva Malbec"],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas guiadas, restaurante y alojamiento boutique",
  benefit: "",
  distance: "",
  image: bodegaTrinaPhoto,
  addressCoordinates: "-38.9808169, -64.1106288",
  address: "Arturo Benini 1471, Colonia Reig, Río Colorado, Río Negro",
},
{
  id: "w12",
  name: "Familia De Bernardi",
  city: "El Bolsón",
  region: "cordillera",
  description:
    "La bodega más austral de Río Negro (2011), con prácticas orgánicas y biodinámicas. Su Pinot Noir 2020 obtuvo 95 puntos del crítico Tim Atkin.",
  shortDescription:
    "La bodega más austral de Río Negro, en El Bolsón, con Pinot Noir premiado.",
  hours: "Con reserva previa (sin horario fijo)",
  openNow: false,
  wines: [
    "De Bernardi Pinot Noir",
    "De Bernardi Gewürztraminer",
    "De Bernardi Merlot",
    "De Bernardi Merlot Rosé",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas y degustaciones con reserva previa",
  benefit: "",
  distance: "",
  image: bodegaFamiliaDeBernardiPhoto,
  addressCoordinates: "-41.9853674, -71.4595973",
  address: "Al pie del Cerro Piltriquitrón, \"Villa Turismo\", El Bolsón",
},
{
  id: "w13",
  name: "Ribera del Cuarzo",
  city: "Valle Azul",
  region: "alto-valle",
  description:
    "Viñedo único en Valle Azul, con suelos de ceniza y cuarzo de origen volcánico. Marca Araucana, boutique orientada a exportación, liderada por Felipe Menéndez desde 2018.",
  shortDescription:
    "Bodega boutique del Alto Valle, orientada a exportación, en la barda de Valle Azul.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Araucana Río de los Ciervos Malbec Rosé",
    "Araucana Río de los Ciervos Pinot Noir",
    "Araucana Río de los Ciervos Malbec",
    "Araucana Azul",
    "Clásico Pátinas Blancas",
    "Clásico Merlot Rosé",
    "Clásico Merlot",
    "Clásico Malbec",
    "Parcela Única",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Bodega boutique orientada a exportación",
  benefit: "",
  distance: "",
  image: bodegaRiberaDelCuarzoPhoto,
  addressCoordinates: "-39.1867759, -66.8734098",
  address: "Ruta Provincial N° 7, Km 12, Lote 8, Valle Azul, Río Negro. CP 8336.",
},
{
  id: "w14",
  name: "Bodega Costa",
  city: "Mainqué",
  region: "alto-valle",
  description: "Vinos de autor. Viticultura de precisión, producción limitada y biológica.",
  shortDescription: "Bodega de autor de Mainqué, con producción limitada y viticultura biológica.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Bodega Costa Chardonnay Patagónico",
    "Bodega Costa Riesling Patagónico",
    "Bodega Costa Sapo Pinot Noir",
    "Bodega Costa Sapo Malbec",
    "Bodega Costa Sapo Petit Verdot",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Vinos de autor, producción limitada y biológica",
  benefit: "",
  distance: "",
  image: bodegaCostaPhoto,
  addressCoordinates: "-39.0988041, -67.5879104",
},
{
  id: "w15",
  name: "Chacras de Fígaro",
  city: "Allen",
  region: "alto-valle",
  description: "Bodega boutique de Allen, Alto Valle de Río Negro.",
  shortDescription: "Bodega boutique de Allen, Alto Valle de Río Negro.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: ["Primo Bacio Malbec", "Fígaro 9"],
  shops: ALL_SHOP_NAMES,
  activity: "Bodega boutique de Allen",
  benefit: "",
  distance: "",
  image: chacrasDelFigaroPhoto,
},
{
  id: "w16",
  name: "Bodega Familia Dellanzo",
  city: "Barda del Medio",
  region: "alto-valle",
  description: "Bodega familiar del Alto Valle, con producción en tres chacras propias y venta directa de sus vinos.",
  shortDescription: "Bodega familiar de Barda del Medio, con venta directa de sus vinos.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Punta de Riel Blend Estiba Única",
    "Punta de Riel Malbec",
    "Buona Terra Rosado",
    "Buona Terra Torrontés",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Venta directa en bodega",
  ventaDirecta: true,
  benefit: "",
  distance: "",
  image: bodegaFamiliaDellanzoPhoto,
  addressCoordinates: "-38.68124, -68.1757222",
  address: "Sección Chacras, Lote 69, Calle Rural 11, Campo Grande/Colonia El Manzano. CP 8305.",
},
{
  id: "w17",
  name: "Bodega y Viñedos San Sebastián",
  city: "Cervantes",
  region: "alto-valle",
  description: "Bodega familiar boutique de Cervantes, en el circuito Caminos del Vino, con las líneas Lechuza y Fenómeno.",
  shortDescription: "Bodega boutique de Cervantes, con las líneas Lechuza y Fenómeno.",
  hours: "Con reserva previa (sin horario fijo)",
  openNow: false,
  wines: [
    "Lechuza Reserva Malbec",
    "Lechuza Reserva Cabernet Franc",
    "Lechuza Reserva Merlot",
    "Lechuza Reserva Trousseau",
    "Gran Reserva Lechuza Blend Malbec Merlot",
    "Fenómeno Malbec Rosé",
    "Fenómeno Malbec",
    "Fenómeno Naranjo Torrontés",
    "Fenómeno Merlot",
    "Reserva Hollejos Cabernet Franc",
    "Reserva Hollejos Malbec",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Visita guiada y degustación con reserva previa",
  benefit: "",
  distance: "",
  image: bodegaYVinedosSanSebastianPhoto,
  addressCoordinates: "-39.0296848, -67.42989",
  address: "Chacra N° 297, Cervantes, Río Negro.",
},
{
  id: "w18",
  name: "Bodega Gennari",
  city: "Fernández Oro",
  region: "alto-valle",
  description: "Negocio familiar de Fernández Oro fundado en 1957, dedicado a la elaboración de vinos y frutos secos.",
  shortDescription: "Negocio familiar de Fernández Oro desde 1957, vinos y frutos secos.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: ["Gennari Malbec", "Gennari Rosé", "Gennari Single Vineyard"],
  shops: ALL_SHOP_NAMES,
  activity: "Local de venta de vinos y frutos secos",
  ventaDirecta: true,
  benefit: "",
  distance: "",
  image: bodegaGennariPhoto,
  addressCoordinates: "-38.9649401, -67.8844992",
  address: "Ruta Provincial N° 65, Km 1181, General Fernández Oro.",
},
{
  id: "w19",
  name: "Bodega Aonikenk",
  city: "Fernández Oro",
  region: "alto-valle",
  description: "Bodega familiar de Fernández Oro (familia Rastrilla), con su línea Pincén, en el circuito Caminos del Vino.",
  shortDescription: "Bodega familiar de Fernández Oro, con su línea Pincén.",
  hours: "Mié a vie ~11:00, fines de semana ~12:00",
  openNow: true,
  wines: ["Pincén Merlot", "Pincén Cabernet Sauvignon", "Pincén Rosado"],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas guiadas con reserva previa",
  benefit: "",
  distance: "",
  image: bodegaAonikenkPhoto,
  addressCoordinates: "-38.9617252, -67.9207304",
  address: "Chacra 129, Ruta Provincial 65, General Fernández Oro (Barrio Los Frutales).",
},
{
  id: "w20",
  name: "Bodega Agrestis",
  city: "General Roca",
  region: "alto-valle",
  description: "Bodega de General Roca especializada en espumante (método champenoise) y Pinot Noir, con visitas y almuerzos con reserva previa.",
  shortDescription: "Bodega de General Roca especializada en espumante y Pinot Noir.",
  hours: "Con reserva previa",
  openNow: false,
  wines: ["Agrestis Malbec", "Agrestis Cabernet Sauvignon", "Tenuis Pinot Noir"],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas, degustación y almuerzos con reserva previa",
  benefit: "",
  distance: "",
  image: bodegaAgrestisPhoto,
  addressCoordinates: "-39.0834168, -67.5994151",
  address: "Gobernador Castello 1539, General Roca. CP 8334.",
},
{
  id: "w21",
  name: "Bodega Tronelli",
  city: "General Roca",
  region: "alto-valle",
  description: "Bodega familiar de General Roca, con casi 100 años de historia.",
  shortDescription: "Bodega familiar de General Roca, con casi 100 años de historia.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Tronelli Gran Reserva Cabernet Franc",
    "Tronelli Gran Reserva Malbec",
    "Reserva Malbec",
    "Tronelli Malbec",
    "Tronelli Merlot",
    "Tronelli Rosé",
    "Tronelli Torrontés",
    "Tronelli Cosecha Tardía",
    "Tronelli Blend (Malbec-Cabernet Franc-Merlot)",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Contactar por Instagram para visitas",
  benefit: "",
  distance: "",
  image: bodegaHumbertoTronelliPhoto,
  addressCoordinates: "-39.0397659, -67.5337581",
  address: "Martín Miguel de Güemes 1614, General Roca, Río Negro",
},
{
  id: "w22",
  name: "Bodega Weinglas",
  city: "General Roca",
  region: "alto-valle",
  description: "Bodega de General Roca, Alto Valle de Río Negro.",
  shortDescription: "Bodega de General Roca, Alto Valle de Río Negro.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Quinta 12 Merlot",
    "Quinta 12 Malbec",
    "Black Gran Reserva Merlot",
    "Black Gran Reserva Cabernet Sauvignon",
    "Black Gran Reserva Malbec",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Sin datos de visitas confirmados",
  benefit: "",
  distance: "",
  image: bodegaWeinglasPhoto,
},
{
  id: "w23",
  name: "Bodega Fabre Montmayou",
  city: "General Roca",
  region: "alto-valle",
  description: "Bodega con sede en General Roca y viñedos en Allen, parte del grupo Fabre Montmayou (marca Infinitus).",
  shortDescription: "Bodega con sede en General Roca y viñedos en Allen, marca Infinitus.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Fabre Montmayou Patagonia Gran Reserva Merlot",
    "Fabre Montmayou Patagonia Barrel Select Malbec",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Contactar a través del sitio web",
  benefit: "",
  distance: "",
  image: bodegaFabreMontmayouPhoto,
  address: "Ruta 22 y Rajneri",
},
{
  id: "w24",
  name: "Viñas del Lago Pellegrini",
  city: "Contralmirante Cordero",
  region: "alto-valle",
  description: "Viñedo junto al Lago Pellegrini, con visitas guiadas, degustaciones y alojamiento tipo hostel.",
  shortDescription: "Viñedo junto al Lago Pellegrini, con visitas guiadas y alojamiento tipo hostel.",
  hours: "Con reserva",
  openNow: false,
  wines: [
    "Viñas del Lago Pellegrini Cabernet Sauvignon",
    "Viñas del Lago Pellegrini Malbec",
    "Viñas del Lago Pellegrini Merlot",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas guiadas, degustaciones y alojamiento",
  benefit: "",
  distance: "",
  image: vinasDelLagoPhoto,
  addressCoordinates: "-38.7565275, -68.0970153",
  address: "A metros del Lago Pellegrini.",
},
{
  id: "w25",
  name: "Tierra del Viento",
  city: "Contralmirante Cordero",
  region: "alto-valle",
  description: "Proyecto artesanal de venta directa cerca del Lago Pellegrini, a cargo del enólogo Nicolás Ginóbili.",
  shortDescription: "Proyecto artesanal de venta directa cerca del Lago Pellegrini.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Tierra del Viento Reserva Malbec",
    "Tierra del Viento Reserva Syrah",
    "Tierra del Viento Malbec",
    "Tierra del Viento Merlot",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Venta directa",
  ventaDirecta: true,
  benefit: "",
  distance: "",
  image: bodegaTierraDelVientoPhoto,
  addressCoordinates: "-38.7239065, -68.0674713",
},
{
  id: "w26",
  name: "Bodega y Viñedos Moschini",
  city: "Ingeniero Huergo",
  region: "alto-valle",
  description: "Bodega familiar de Ingeniero Huergo, con impronta italiana, recorridos con almuerzo y su tradicional Fiesta del Vino Patero.",
  shortDescription: "Bodega familiar de Ingeniero Huergo, con impronta italiana.",
  hours: "Con reserva previa",
  openNow: false,
  wines: [
    "Moschini Km1120 Malbec Reserva",
    "Moschini Km1120 Malbec Joven",
    "Moschini Km1120 Merlot",
    "Moschini Km1120 Cabernet Franc",
    "Moschini Dolzó Blanco Natural Dulce",
    "Moschini Blanco",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Visitas guiadas, degustación y almuerzo con reserva previa",
  benefit: "",
  distance: "",
  image: bodegaYVinedosMoschiniPhoto,
  addressCoordinates: "-39.0634803, -67.2057532",
  address: "Chacra 433, Lote 6, Ingeniero Huergo.",
},
{
  id: "w27",
  name: "Bodega Chacra",
  city: "Mainqué",
  region: "alto-valle",
  description: "Productora de renombre mundial de Pinot Noir y Chardonnay biodinámicos, fundada en 2004 por Piero Incisa della Rocchetta. Sin sala de degustación pública.",
  shortDescription: "Productora de renombre mundial de Pinot Noir y Chardonnay biodinámicos.",
  hours: "Sin sala de degustación pública",
  openNow: false,
  wines: [
    "Roka Malbec",
    "Lunita Pinot Noir",
    "Mainqué Chardonnay",
    "Chacra Chardonnay",
    "Chacra Cincuenta y Cinco Pinot Noir",
    "Chacra Treinta y Dos Pinot Noir",
    "Chacra Trousseau",
    "Sin Azufre Pinot Noir",
    "Barda Pinot Noir",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Producción biodinámica, sin sala de degustación pública",
  benefit: "",
  distance: "",
  image: bodegaChacraPhoto,
  addressCoordinates: "-39.0339961, -67.3294159",
  address: "Distrito Mainqué (zona Chacra 357). Sin dirección pública para visitas.",
},
{
  id: "w28",
  name: "Bodega Noemía",
  city: "Mainqué",
  region: "alto-valle",
  description: "Productora premium biodinámica fundada en 2001 por la condesa Noemi Marone Cinzano y el enólogo Hans Vinding-Diers, en Mainqué.",
  shortDescription: "Productora premium biodinámica fundada en 2001 en Mainqué.",
  hours: "Sin horario fijo",
  openNow: false,
  wines: ["A Lisa Malbec", "J Alberto Malbec", "Noemía Malbec"],
  shops: ALL_SHOP_NAMES,
  activity: "Producción biodinámica, visitas solo con cita previa",
  benefit: "",
  distance: "",
  image: bodegaNoemiaPhoto,
  addressCoordinates: "-39.0376042, -67.3270916",
  address: "Chacra 357, Mainqué (junto a Bodega Chacra).",
},
{
  id: "w29",
  name: "Bodega Favretto",
  city: "Villa Regina",
  region: "alto-valle",
  description: "Bodega familiar de Villa Regina desde 1948, con horario de atención fijo y recorrido con degustación de 3 vinos.",
  shortDescription: "Bodega familiar de Villa Regina desde 1948.",
  hours: "Lunes a viernes 8:00-12:00 y 15:00-19:00 · Sábado 8:00-12:00 · Domingo cerrado",
  openNow: false,
  wines: [
    "Ferruccio Favretto 70 Años (Malbec y Cabernet Sauvignon)",
    "Ferruccio Favretto Gran Malbec",
    "OIR Merlot",
    "OIR Cabernet Franc",
    "OIR Sauvignon Blanc",
    "OIR Syrah",
    "OIR Pinot Noir",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Recorrido y degustación de 3 vinos",
  benefit: "",
  distance: "",
  image: bodegaFavrettoPhoto,
  addressCoordinates: "-39.110489, -67.1090254",
  address: "Chacra 104, Lote 4, Villa Regina (segunda chacra en General Godoy).",
},
{
  id: "w30",
  name: "Bodega Flor del Prado",
  city: "Cipolletti",
  region: "alto-valle",
  description: "Marca histórica cipoleña recuperada, con producción en Chacra El Puente, Cipolletti.",
  shortDescription: "Marca histórica cipoleña recuperada, en Chacra El Puente.",
  hours: "Sin horario público fijo",
  openNow: false,
  wines: [
    "Flor del Prado Pinot Noir",
    "Flor del Prado Chardonnay",
    "Flor del Prado Sauvignon Blanc",
    "Flor del Prado Malbec Rosé",
    "Flor del Prado Malbec",
    "Flor del Prado Cabernet Franc",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Contactar por Instagram para coordinar visita",
  benefit: "",
  distance: "",
  image: bodegaFlorDelPradoPhoto,
  addressCoordinates: "-38.9467659, -68.0167154",
  address: "Chacra El Puente, Ruta Nacional 22 Km 1215 y Calle 225, CP 8324, Cipolletti.",
},
{
  id: "w31",
  name: "Bodega Bonomi y Bernal",
  city: "Cipolletti",
  region: "alto-valle",
  description: "Bodega de Cipolletti, se presenta como \"premium luxury winery\".",
  shortDescription: "Bodega de Cipolletti, se presenta como \"premium luxury winery\".",
  hours: "Horario a confirmar",
  openNow: false,
  wines: ["Tormini Blanc de Blancs", "Verziere Malbec", "Selvapiana Blend de Guarda"],
  shops: ALL_SHOP_NAMES,
  activity: "Sin datos de visitas confirmados",
  benefit: "",
  distance: "",
  image: bodegaBonomiYBernalPhoto,
  addressCoordinates: "-39.0460065, -67.3032938",
},
{
  id: "w32",
  name: "Bodega Pujante Viñedos Patagónicos",
  city: "Allen",
  region: "alto-valle",
  description: "Proyecto joven entre Allen y Guerrico, marca Arrayán, aún sin bodega propia construida.",
  shortDescription: "Proyecto joven entre Allen y Guerrico, marca Arrayán.",
  hours: "Sin visitas públicas por ahora",
  openNow: false,
  wines: [
    "Arrayán Gran Pinot",
    "Arrayán Gran Malbec",
    "Arrayán Malbec Burdeos Eco",
    "Arrayán Cabernet Franc Malbec Burdeos Eco",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Sin visitas públicas por ahora",
  benefit: "",
  distance: "",
  image: bodegaPujanteVinedosPatagonicosPhoto,
  addressCoordinates: "-38.9795062, -67.8280092",
  address: "Entre Allen y Guerrico, ~10 ha.",
},
{
  id: "w33",
  name: "Dominio de Freneza",
  city: "Fernández Oro",
  region: "alto-valle",
  description: "Proyecto boutique a cargo del enólogo Agustín Lombroni, con viñedos en Mainqué y San Patricio del Chañar, vinificado en Bodega Gennari.",
  shortDescription: "Proyecto boutique con viñedos en Mainqué y San Patricio del Chañar.",
  hours: "Sin horarios públicos",
  openNow: false,
  wines: [
    "La Voja Pinot Noir",
    "La Voja Chardonnay",
    "La Freneza Pinot Noir",
    "La Rufa Pinot Noir Rosé",
    "Il Kavaliro",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Producción boutique",
  benefit: "",
  distance: "",
  image: bodegaDominioDeFerenezaPhoto,
  addressCoordinates: "-38.9247499, -67.958306",
},
{
  id: "w34",
  name: "Bodega Gérôme Marteau",
  city: "Fernández Oro",
  region: "alto-valle",
  description: "Bodega con orígenes en Fernández Oro, hoy con producción en General Roca y Allen, y el histórico espacio recuperado \"La Falda\" en Cipolletti.",
  shortDescription: "Bodega con orígenes en Fernández Oro, producción en General Roca y Allen.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Gérôme Marteau Joven Malbec",
    "Fresca Rosé de Malbec",
    "Fresca Torrontés Tardío",
    "Fresca Torrontés",
    "Premium Malbec",
    "Premium Merlot",
    "Gérôme Marteau Reserva Cabernet Franc",
    "Gérôme Marteau Reserva Malbec",
    "Rebeca Blend de Terroirs",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Espacio visitable La Falda en Cipolletti",
  benefit: "",
  distance: "",
  image: bodegaGeromeMarteauPhoto,
  addressCoordinates: "-38.939491, -67.9638961",
},
{
  id: "w35",
  name: "Bodega Rivus",
  city: "Darwin",
  region: "valle-medio",
  description: "Proyecto dedicado a la producción de vinos orgánicos en Darwin, sobre la Ruta Nacional 22. Sus viñedos, conducidos a cordón unilateral, favorecen una maduración más pareja de los racimos y una mayor homogeneidad en la fruta. La selección comienza en la cosecha y continúa manualmente en bodega, cuidando cada racimo para elaborar vinos de alta calidad, auténticos del terruño de Río Negro.",
  shortDescription: "Proyecto dedicado a la producción de vinos orgánicos en Darwin, sobre la Ruta Nacional 22.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: [
    "Rivus Malbec Reserva",
    "Rivus Cabernet Sauvignon Reserva",
    "Rivus Pinot Noir",
  ],
  shops: ALL_SHOP_NAMES,
  activity: "Sin visitas públicas por ahora",
  benefit: "",
  distance: "",
  image: bodegaRivusPhoto,
  addressCoordinates: "-39.1927939, -65.8007772",
},
{
  id: "w36",
  name: "Bodega Un Refugio",
  city: "General Conesa",
  region: "mar",
  description: "El proyecto de Pablo Rodriguez en General Conesa se desarrolla a partir de un emprendimiento familiar que decidió implantar en el año 2012 un viñedo de aproximadamente una hectárea y media de Malbec con el fin de elaborar, en principio, un 'vino artesanal' que represente las características del terruño.",
  shortDescription: "Emprendimiento familiar de General Conesa con un viñedo de Malbec implantado en 2012.",
  hours: "Horario a confirmar",
  openNow: false,
  wines: ["Un Refugio Malbec Crianza"],
  shops: ALL_SHOP_NAMES,
  activity: "Sin visitas públicas por ahora",
  benefit: "",
  distance: "",
  image: bodegaUnRefugioPhoto,
  // Aproximada: el link de Google Maps apunta a "Colonia Santa Teresita"
  // (General Conesa), no a un pin propio de la bodega.
  addressCoordinates: "-40.1511128, -64.3539992",
},
];

const WINERIES = [...WINERIES_DATA].sort((a, b) => {
  const priority = "Antigua Bodega Patagónica";
  if (a.name === priority) return -1;
  if (b.name === priority) return 1;
  return 0;
});

// Ficha nueva (imagen a ancho completo) de cada una de las 37 bodegas, por id.
const WINERY_FICHA_BY_ID: Record<string, string> = {
  w1: fichaBodegaMirasPhoto,
  w2: fichaBodegaFincaAnielloPhoto,
  w2a: fichaAntiguaBodegaPatagonicaPhoto,
  w3: fichaHumbertoCanalePhoto,
  w4: fichaBodegaVidelaDornaPhoto,
  w5: fichaWapisaBodegaPhoto,
  w6: fichaFincaFraschettiBodegaPhoto,
  w7: fichaVinasDeLuciaPhoto,
  w8: fichaFamiliaHerreroPhoto,
  w9: fichaBodegaDonAmaroPhoto,
  w10: fichaEnclaveSurPhoto,
  w11: fichaBodegaTrinaPhoto,
  w12: fichaFamiliaDeBernardiPhoto,
  w13: fichaRiberaDelCuarzoBodegaPhoto,
  w14: fichaBodegaCostaPhoto,
  w15: fichaChacrasDeFigaroPhoto,
  w16: fichaBodegaFamiliaDellanzoPhoto,
  w17: fichaBodegaSanSebastianPhoto,
  w18: fichaBodegaGennariPhoto,
  w19: fichaBodegaAonikenkPhoto,
  w20: fichaBodegaAgrestisPhoto,
  w21: fichaBodegaTronelliPhoto,
  w22: fichaBodegaWeinglasPhoto,
  w23: fichaBodegaFabreMontmayouPhoto,
  w24: fichaVinasDelLagoPhoto,
  w25: fichaTierraDelVientoPhoto,
  w26: fichaBodegaMoschiniPhoto,
  w27: fichaBodegaChacraPhoto,
  w28: fichaBodegaNoemiaPhoto,
  w29: fichaBodegaFavrettoPhoto,
  w30: fichaBodegaFlorDelPradoPhoto,
  w31: fichaBodegaBonomiYBernalPhoto,
  w32: fichaBodegaPujantePhoto,
  w33: fichaDominioDeFerenezaPhoto,
  w34: fichaBodegaGeromeMarteauPhoto,
  w35: fichaBodegaRivusPhoto,
  w36: fichaBodegaUnRefugioPhoto,
};

const WINES: Wine[] = [
  {
    id: "v1",
    name: "Mira Jovem – Pinot Salvaje",
    varietal: "Sauvignon Blanc y Pinot Noir",
    winery: "Bodega Miras",
    style: "Vibrante y delicado",
    note: "Vino blanco experimental que combina Sauvignon Blanc y Pinot Noir en una cofermentación poco convencional. Con prensado conjunto y mínima intervención, expresa frescura, pureza y un carácter singular.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Ideal para regalar",
    image: mirasPinotSalvajeCuriosoPhoto,
    aging: "Sin crianza",
    servingTemp: "8 – 10 °C",
    tastingVista: "Color amarillo tenue con reflejos rosados.",
    tastingNariz: "Aromas frescos y expresivos que recuerdan a frutas blancas, cítricos y ligeros toques herbales.",
    tastingBoca: "En boca es vibrante y delicado, con buena acidez, final fresco y personalidad única.",
  },
  {
    id: "v2",
    name: "Aniello 006 Merlot",
    varietal: "Merlot",
    winery: "Bodega Finca Aniello",
    style: "Amable y redondo",
    note: "Muy versátil, ideal para una cena y uno de los más buscados.",
    description: "Cosecha manual en tres fechas según el tipo de suelo y vinificación independiente. Maceración en frío y fermentación alcohólica lenta en cubas de hormigón, con temperatura controlada y levaduras indígenas y seleccionadas. La fermentación maloláctica tiene lugar en barricas de roble francés nuevas, de segundo y tercer uso. El vino tiene una crianza de 8 meses en barricas.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Muy buscado",
    image: anielo006MerlotPhoto,
    aging: "8 meses en barricas de roble francés",
    servingTemp: "16 – 18 °C",
    tastingVista: "Merlot de atractivo color rubí.",
    tastingNariz: "Aromas de frutos negros y especias. Carácter balsámico. Roble presente en armonía con su tipicidad varietal.",
    tastingBoca: "Sensación agradable en la boca, taninos sedosos, final largo y persistente.",

  },
  {
    id: "v3", 
    name: "Old Vineyard Pinot Noir",
    varietal: "Pinot Noir",
    winery: "Humberto Canale",
    style: "Complejo y largo",
    note: "Etiqueta clásica, con personalidad y excelente estructura.",
    description: "Las cepas seleccionadas provienen de Finca La Isabel, el paño puro más viejo de la Patagonia, plantado por inversores franceses en 1969 y adquirido a fines de los años 90 por la familia Canale. De color rojo rubí con notas tejas, ofrece aromas de cerezas frescas y nuez, en armonía con suaves ahumados aportados por la barrica de roble francés. En boca es balanceado, elegante y complejo, de tacto sedoso y fruta integrada con la madera. Su final amplio y persistente y su tipicidad lo destacan entre los Pinot Noir de la Patagonia.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Reserva",
    image: humbertoCanaleOldVineyardPinotNoirPhoto,
    servingTemp: "14 – 16 °C",
    tastingVista: "Rojo rubí con notas tejas, típico de esta variedad.",
    tastingNariz: "Carácter frutado con cerezas frescas y nuez, en armonía con suaves ahumados de la barrica de roble francés.",
    tastingBoca: "Balanceado, elegante y complejo. Tacto sedoso, fruta integrada con la madera y final amplio y persistente.",
  },
  {
    id: "v4",
    name: "Aniello 006 Pinot Noir",
    varietal: "Pinot Noir",
    winery: "Bodega Finca Aniello",
    style: "Suave y expresivo",
    note: "Una etiqueta muy patagónica, perfecta para quienes buscan algo delicado.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Descubrimiento",
    image: anielo006PinotNoirPhoto
  },
  {
    id: "v5",
    name: "Calfulén Reserva Pinot Noir",
    varietal: "Pinot Noir",
    winery: "Bodega Videla Dorna",
    style: "Patagónico y delicado",
    note: "Expresa la elegancia del Valle Medio con fruta fresca, tensión y perfil refinado.",
    description: "Calfulén Reserva es un Pinot Noir elegante y fresco, de color rojo cereza. Sus aromas de cerezas y frutillas se combinan con notas de vainilla y chocolate aportadas por la crianza en roble. En boca presenta taninos sedosos y gran equilibrio. Sus uvas nacen en una isla de origen aluvional, rodeada por brazos del río y sauces, una condición singular del Valle Medio que imprime frescura y personalidad propia.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Valle Medio",
    image: videlaDornaCalfuenPinotNoirReservaPhoto,
    vintage: "2014",
    aging: "12 meses en roble francés",
    servingTemp: "16 – 18 °C",
    tastingVista: "Rojo cereza brillante de intensidad media, con matices rubí.",
    tastingNariz: "Aromas a cerezas y frutillas frescas, con notas de vainilla y chocolate provenientes de su crianza en roble.",
    tastingBoca: "Entrada suave y elegante, taninos sedosos y buen equilibrio. Final persistente y frutado.",
  },
  {
    id: "v6",
    name: "Wapisa Pinot Noir",
    varietal: "Pinot Noir",
    winery: "Wapisa",
    style: "Fresco y oceánico",
    note: "Pinot Noir de perfil atlántico, con frescura e identidad distinta dentro de Río Negro.",
    description: "La brisa del mar y la complejidad del suelo se expresan en este Pinot Noir. Su frescura refleja el carácter de una zona única: la Patagonia Atlántica.",
    availableAt: ALL_SHOP_NAMES,
    tag: "Atlántico",
    image: wapisaPinotNoirPhoto,
    vintage: "2019",
    aging: "Sin paso por barrica",
    servingTemp: "12 – 14 °C",
    tastingVista: "Rojo rubí brillante.",
    tastingNariz: "Aromas a frutillas y frambuesas frescas, con notas de pétalos de rosas y guindas.",
    tastingBoca: "Fresco y delicado, con taninos firmes de textura sedosa.",
  },
  {
  id: "v7",
  name: "Finca Fraschetti Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Finca Fraschetti",
  style: "Elegante y de montaña",
  note: "Fruta roja fresca, acidez vibrante y final persistente.",
  description: "Finca Fraschetti Pinot Noir es un vino tinto de alta gama elaborado por la bodega pionera Finca Fraschetti, en El Bolsón, Río Negro, al pie del cerro Piltriquitrón. Expresa la esencia de la Patagonia a través de un viñedo 100 % orgánico y sostenible, con manejo artesanal, vendimia manual y mínima intervención. El resultado es un Pinot Noir elegante, complejo y de gran personalidad.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Nuevo en Cordillera",
  image: fincaFraschettiPinotNoirPhoto,
  vintage: "2015",
  aging: "36 meses en barricas de roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso, con reflejos granate.",
  tastingNariz: "Aromas delicados a frutos rojos, con sutiles notas especiadas y tostadas de la madera.",
  tastingBoca: "De gran elegancia y estructura, con taninos finos y sedosos, acidez equilibrada y un final largo y persistente.",
},
{
  id: "v8",
  name: "UN Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Antigua Bodega Patagónica",
  style: "Blanco fresco y aromático",
  note: "Vino blanco de gran frescura, con notas cítricas y herbales características del Alto Valle.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Blanco recomendado",
  image: antiguaUnSauvignonBlancPhoto
},
{
  id: "v9",
  name: "UN Chardonnay",
  varietal: "Chardonnay",
  winery: "Antigua Bodega Patagónica",
  style: "Blanco equilibrado y elegante",
  note: "De gran expresión frutal, con buena estructura, frescura y un final persistente.",
  description: "De gran expresión frutal, con buena estructura, frescura y un final persistente.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Blanco recomendado",
  image: antiguaUnChardonnayPhoto,
  aging: "Sin crianza",
  servingTemp: "8 – 10 °C",
  tastingVista: "Colores amarillo verdosos.",
  tastingNariz: "Notas cítricas (limón, pomelo), manzana verde, pera y frutas blancas, complementadas con dejos tropicales y flores.",
  tastingBoca: "Presenta un paladar amplio, volumen equilibrado, textura cremosa y una acidez refrescante que aporta gran vivacidad.",
},
{
  id: "v10",
  name: "UN Rosé",
  varietal: "Pinot Noir y Sauvignon Blanc",
  winery: "Antigua Bodega Patagónica",
  style: "Rosado fresco y frutado",
  note: "Elegante y refrescante, con aromas de frutas rojas y una acidez equilibrada que invita a seguir disfrutándolo.",
  description: "UN Rosé es un vino de estilo moderno y refrescante. Este rosado nace de una cofermentación de Pinot Noir y Sauvignon Blanc, logrando un perfil seco, frutado y muy gastronómico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Ideal para el verano",
  image: antiguaUnRosePhoto,
  aging: "Sin crianza",
  servingTemp: "7 – 10 °C",
  tastingVista: "Color rosado “piel de cebolla”, brillante y atractivo.",
  tastingNariz: "Perfil frutal intenso, donde el Pinot Noir aporta notas de frutillas y frambuesas, mientras que el Sauvignon Blanc suma aromas de duraznos y matices dulces.",
  tastingBoca: "Seco, fresco y muy agradable, con buena acidez y un final frutado que invita a seguir bebiendo.",
},
  {
  id: "v11",
  name: "UN Malbec Reserva",
  varietal: "Malbec",
  winery: "Antigua Bodega Patagónica",
  style: "Tinto intenso y equilibrado",
  note: "Expresa el carácter del Alto Valle con notas de frutos negros, especias y taninos suaves. Crianza en roble que aporta complejidad sin perder frescura.",
  description: "UN Reserva Malbec 2019 es una expresión fiel del Malbec patagónico. Esta etiqueta Reserva combina fruta, frescura y complejidad, mostrando una evolución armónica gracias a su crianza y paso por botella.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: antiguaUnMalbecReservaPhoto,
  vintage: "2019",
  aging: "9 meses en barricas de roble",
  servingTemp: "15 – 18 °C",
  tastingVista: "Color rojo violáceo intenso y brillante.",
  tastingNariz: "Expresivo y complejo, con notas de ciruela, cereza y moras, acompañadas por aromas acaramelados como vainilla y chocolate, provenientes de su paso por barrica.",
  tastingBoca: "Con astringencia presente, acidez marcada y un perfil jugoso y fresco, logrando un vino equilibrado y persistente.",
},
{
  id: "v12",
  name: "UN Pinot Noir Reserva",
  varietal: "Pinot Noir",
  winery: "Antigua Bodega Patagónica",
  style: "Elegante y complejo",
  note: "Pinot Noir de gran expresión, con aromas de cerezas, frambuesas y delicadas notas especiadas. La crianza en roble aporta complejidad y un final persistente.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: antiguaUnPinotNoirReservaPhoto
},
{
  id: "v13",
  name: "UN Gran Corte Reserva",
  varietal: "Blend",
  winery: "Antigua Bodega Patagónica",
  style: "Blend complejo y elegante",
  note: "Corte de variedades seleccionadas del Alto Valle, con gran concentración, equilibrio y una crianza en roble que aporta profundidad y persistencia.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Blend Reserva",
  image: antiguaUnGranCorteReservaPhoto
},
{
  id: "v14",
  name: "UN Malbec Gran Reserva",
  varietal: "Malbec",
  winery: "Antigua Bodega Patagónica",
  style: "Gran Reserva de guarda",
  note: "Malbec de gran concentración y elegancia, con aromas de frutos negros maduros, cacao y especias. Su prolongada crianza en roble aporta complejidad, estructura y un final persistente.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Gran Reserva",
  image: antiguaUnMalbecGranReservaPhoto
},
{
  id: "v15",
  name: "UN Merlot Gran Reserva",
  varietal: "Merlot",
  winery: "Antigua Bodega Patagónica",
  style: "Gran Reserva de guarda",
  note: "Merlot elegante y de gran complejidad, con notas de ciruelas maduras, frutos negros, vainilla y cacao. Su crianza en barricas aporta una textura sedosa y un final largo y armonioso.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Gran Reserva",
  image: antiguaUnMerlotGranReservaPhoto
},
{
  id: "v16",
  name: "Bellaco Malcriado Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Antigua Bodega Patagónica",
  style: "Joven y expresivo",
  note: "Pinot Noir de perfil moderno, con aromas de cerezas y frambuesas, taninos suaves y una marcada frescura que invita a seguir disfrutándolo.",
  description: "Bellaco Malcriado es un Pinot Noir joven, fresco y expresivo, con la fruta como protagonista y sin crianza en madera. Elaborado con mínima intervención y uvas de viñedos propios, busca mostrar el Pinot Noir de manera directa y auténtica. En el Alto Valle, los días soleados, las noches frescas y los suelos irrigados por ríos patagónicos dan vinos vibrantes, frutados y de gran frescura.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Edición especial",
  image: antiguaBellacoPinotNoirPhoto,
  vintage: "2024",
  aging: "Sin paso por madera",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo rubí brillante de intensidad media, con reflejos violáceos.",
  tastingNariz: "Aromas a frutas rojas frescas como cereza, frutilla y frambuesa; notas florales sutiles y un toque especiado.",
  tastingBoca: "Joven, fresco y expresivo, con mucha fruta y acidez vibrante. Taninos suaves y final frutado y persistente.",
},
{
  id: "v17",
  name: "Bellaco Malcriado Merlot",
  varietal: "Merlot",
  winery: "Antigua Bodega Patagónica",
  style: "Joven y frutado",
  note: "Merlot de gran expresión frutal, con notas de ciruelas maduras y frutas rojas, de cuerpo medio y final amable.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Edición especial",
  image: antiguaBellacoMerlotPhoto
},
{
  id: "v18",
  name: "Bellaco Malcriado Malbec",
  varietal: "Malbec",
  winery: "Antigua Bodega Patagónica",
  style: "Joven e intenso",
  note: "Malbec vibrante, con aromas de frutos negros y violetas, taninos redondos y un final fresco que refleja el carácter del Alto Valle.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Edición especial",
  image: antiguaBellacoMalbecPhoto
},
{
  id: "v106",
  name: "UN Pinot Noir Gran Reserva",
  varietal: "Pinot Noir",
  winery: "Antigua Bodega Patagónica",
  style: "Gran Reserva de guarda",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Gran Reserva",
  image: antiguaUnPinotNoirGranReservaPhoto,
},
{
  id: "v19",
  name: "Savu Malbec",
  varietal: "Malbec",
  winery: "Viñas de Lucía",
  style: "Redondo y ahumado",
  description: "Un Malbec patagónico de zona marítima, con aromas a ciruelas dulces y toques florales. Elaborado de manera tradicional en tanques de acero inoxidable con levaduras seleccionadas, tiene contacto con roble americano durante la fermentación para aportar complejidad. Se clarifica con clara de huevo y se filtra antes de embotellar.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: savuMalbecPhoto,
  aging: "Contacto con roble americano durante la fermentación",
  servingTemp: "14,5 °C",
  tastingVista: "Rojo rubí con matiz violeta brillante y de baja intensidad.",
  tastingNariz: "Ciruela dulce, ahumados y toque floral. Alcohol bien integrado e intensidad aromática media.",
  tastingBoca: "Redondo y sobrio, de ataque semidulce y acidez media. Taninos jóvenes, astringencia media, cuerpo medio y persistencia media.",
},
{
  id: "v20",
  name: "Savu Malbec Rosado",
  varietal: "Malbec",
  winery: "Viñas de Lucía",
  style: "Fresco y frutado",
  description: "Un rosado fresco del Valle de Viedma, en la región de Mar, Río Negro. De estilo liviano y seco, expresa la pureza del terroir patagónico con aromas a frutos rojos y flores. Su acidez viva y su frescura lo hacen ideal para disfrutar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: savuMalbecRosadoPhoto,
  aging: "Sin paso por barrica",
  servingTemp: "6 – 8 °C",
  tastingVista: "Color rosado frambuesa brillante",
  tastingNariz: "Aromas expresivos a frutos rojos dulces y sutiles toques florales",
  tastingBoca: "Ataque suave, meloso, con buen equilibrio de acidez y una persistencia agradable y refrescante",
},
{
  id: "v21",
  name: "Savu Syrah",
  varietal: "Syrah",
  winery: "Viñas de Lucía",
  style: "Suave y especiado",
  description: "Un vino tinto patagónico de zona marítima que expresa la identidad del Valle de Viedma, en la región de Mar, Río Negro. De estilo suave y delicado, combina aromas de fruta negra y un toque especiado. Un Syrah de cuerpo ligero y buen equilibrio.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: savuSyrahPhoto,
  aging: "Sin paso por barrica",
  servingTemp: "16 – 18 °C",
  tastingVista: "Color rojo bordó de intensidad media con reflejos intensos",
  tastingNariz: "Notas frutadas a moras, ciruelas dulces y sutiles toques especiados",
  tastingBoca: "Paso suave, sedoso, con un ataque ligeramente dulce, taninos jóvenes y acidez equilibrada",
},
{
  id: "v22",
  name: "Savu Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Viñas de Lucía",
  style: "Estructurado y herbáceo",
  description: "Vino tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas. De taninos marcados y buena capacidad de guarda, expresa el carácter de la zona marítima-fluvial del sur. Una elaboración artesanal de tirada limitada que busca la expresión directa de la fruta y el viento patagónico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: savuCabernetSauvignonPhoto,
  aging: "Sin paso por barrica",
  servingTemp: "16 – 18 °C",
  tastingVista: "Color rojo rubí intenso con reflejos violáceos",
  tastingNariz: "Aromas a cassis, pimiento verde y notas herbáceas.",
  tastingBoca: "Taninos marcados, estructura firme, buen equilibrio y baja a media astringencia.",
},
{
  id: "v23",
  name: "Familia Herrero Vino Casero Tinto",
  varietal: "Malbec y Cabernet Sauvignon",
  winery: "Familia Herrero",
  style: "Corte con cuerpo",
  description: "Vino Casero Tinto de Familia Herrero es un corte de Malbec y Cabernet Sauvignon que combina la fruta madura y untuosidad del Malbec con la estructura y frescura herbácea del Cabernet. Tinto de cuerpo medio a alto y buena complejidad, que refleja la identidad del Valle de Viedma, en la región de Mar, Río Negro.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: familiaHerreroTintoPhoto,
  vintage: "2022",
  aging: "Sin crianza en roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Color rojo bordó de intensidad media y buen brillo",
  tastingNariz: "Perfil frutado con presencia de frutos rojos o negros, mermelada y sutil toque vegetal o especiado",
  tastingBoca: "Estructura firme, taninos equilibrados y paso elegante",
},
{
  id: "v24",
  name: "Familia Herrero Vino Casero Blanco",
  varietal: "Corte blanco",
  winery: "Familia Herrero",
  style: "Fresco y mineral",
  description: "Vino Casero Blanco de Familia Herrero es un blanco versátil de acidez marcada, con aromas a manzana verde, membrillo y flores blancas. Fresco y mineral, ideal para climas fríos como el patagónico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: familiaHerreroBlancoPhoto,
  vintage: "2022",
  aging: "Sin crianza",
  servingTemp: "8 – 10 °C",
  tastingVista: "Amarillo pálido con reflejos verdosos, brillante.",
  tastingNariz: "Aromas a manzana verde, membrillo y flores blancas, con sutiles notas minerales",
  tastingBoca: "Fresco, de acidez marcada, con buen equilibrio y final mineral.",
},
{
  id: "v25",
  name: "Don Amaro Malbec",
  varietal: "Malbec",
  winery: "Bodega Don Amaro",
  style: "Robusto e intenso",
  description: "Don Amaro Malbec es un vino tinto artesanal y orgánico elaborado por la Bodega Don Amaro, ubicada en San Antonio Oeste, provincia de Río Negro. Nace de un emprendimiento familiar que combina tradición, pasión y respeto por la naturaleza, con una producción limitada que refleja la identidad del terroir patagónico atlántico, influenciado por los vientos marítimos y la cercanía al mar. Un Malbec con personalidad única, que ha sido reconocido en concursos de vinos artesanales, incluyendo Medalla de Oro, y forma parte de los Caminos del Vino de Río Negro.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Costa/Mar",
  image: donAmaroMalbecPhoto,
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso con reflejos violáceos.",
  tastingNariz: "Aromas a frutas rojas y negras, con notas florales y sutiles toques especiados.",
  tastingBoca: "De cuerpo medio a completo, taninos suaves y redondos, acidez equilibrada y un final persistente.",
},
{
  id: "v26",
  name: "Enclave Sur Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Enclave Sur",
  style: "Delicado y elegante",
  description: "Un Pinot Noir patagónico de autor, elaborado por el grupo de viñateros Enclave Sur en el Valle Medio de Río Negro. De color rojo rubí con un leve matiz teja, ofrece aromas expresivos de frutillas, frutos rojos dulces, flores y frutos secos, con un sutil toque de vainilla. Suave y fresco, de cuerpo delicado, con ataque dulce, acidez media, taninos jóvenes y persistencia media.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSurPinotNoirPhoto,
  vintage: "2020",
  aging: "Paso por barrica.",
  servingTemp: "12 – 14 °C",
  tastingVista: "Rojo rubí con leve matiz teja, brillante y de baja intensidad.",
  tastingNariz: "Frutillas, frutos rojos dulces, flores, frutos secos y sutil vainilla.",
  tastingBoca: "Suave y fresco, ataque dulce, acidez media, cuerpo delicado y taninos jóvenes. Persistencia media.",
},
{
  id: "v27",
  name: "Enclave Sur Rosado Dulce Natural",
  varietal: "50% Pinot Noir y 50% Malbec",
  winery: "Enclave Sur",
  style: "Fresco y frutado",
  description: "Nace en el viñedo La Modesta de Luis Beltrán, en el corazón del Valle Medio del Río Negro. Elaborado artesanalmente por un grupo de productores locales bajo el sello Enclave Sur, expresa con naturalidad y elegancia la frescura del sur argentino. Este blend de Pinot Noir y Malbec se prensa directamente en frío y fermenta lentamente a baja temperatura para preservar su carácter frutado, dulce y delicado.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSurRosadoPhoto,
  vintage: "2023",
  aging: "Sin paso por barrica.",
  servingTemp: "8 – 10 °C",
  tastingVista: "Rosa pálido.",
  tastingNariz: "Aromas cítricos, vegetales y sutiles frutos rojos.",
  tastingBoca: "Dulce, fresco, de cuerpo liviano y muy agradable.",
},
{
  id: "v28",
  name: "Enclave Sur Chardonnay",
  varietal: "Chardonnay",
  winery: "Enclave Sur",
  style: "Untuoso y cítrico",
  description: "Uvas cosechadas a mano en cajas de 20 kg. Fermentación tradicional con levaduras indígenas en tanque de acero inoxidable, con contacto con roble y temperatura controlada entre 13 y 15 °C. Solo se elaboraron unos 1000 litros de este Chardonnay.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSurChardonnayPhoto,
  vintage: "2022",
  aging: "Tanque de acero inoxidable con contacto con roble",
  servingTemp: "12,5 °C",
  tastingVista: "Dorado con matiz verdoso.",
  tastingNariz: "Aromas frutados de manzana verde y peras, con alcohol bien integrado. Volumen aromático medio.",
  tastingBoca: "Vivo y ligero, de ataque semidulce y acidez media. Buen equilibrio y persistencia media.",
},
{
  id: "v29",
  name: "Enclave Sur Malbec",
  varietal: "Malbec",
  winery: "Enclave Sur",
  style: "Untuoso e intenso",
  description: "Enclave Sur Malbec es un vino de autor elaborado de forma asociativa por productores del Valle Medio de Río Negro, con uvas seleccionadas y dirección enológica de Mario Lazcano. Los días cálidos y las noches frescas de la región favorecen la concentración, el equilibrio y la tipicidad de sus uvas.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSurMalbecPhoto,
  vintage: "2020",
  aging: "Selección de parcelas. Crianza en barricas de roble francés.",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo violáceo oscuro y brillante.",
  tastingNariz: "Aromas intensos a ciruelas y guindas en compota, con sutiles toques de vainilla y chocolate.",
  tastingBoca: "Vino concentrado, complejo, elegante y equilibrado, con taninos aterciopelados y un final largo y persistente.",
},
{
  id: "v30",
  name: "Enclave Sur Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Enclave Sur",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSeleccionCabernetSauvignonPhoto,
},
{
  id: "v31",
  name: "Enclave Sur Malbec Blend",
  varietal: "Malbec Blend",
  winery: "Enclave Sur",
  style: "Corte con estructura",
  description: "Corte con base de Malbec, que aporta fruta madura y untuosidad, combinado con otras variedades para sumar estructura y complejidad. Tinto de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: enclaveSurReservaMalbecBlendPhoto,
},
{
  id: "v32",
  name: "Enclave Sur Reserva Malbec",
  varietal: "Malbec",
  winery: "Enclave Sur",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: enclaveSurReservaMalbecPhoto,
},
{
  id: "v33",
  name: "Enclave Sur Reserva Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Enclave Sur",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: enclaveSurReservaCabernetFrancPhoto,
},
{
  id: "v34",
  name: "Enclave Sur Cabernet Sauvignon Reserva",
  varietal: "Cabernet Sauvignon",
  winery: "Enclave Sur",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: enclaveSurReservaCabernetSauvignonPhoto,
},
{
  id: "v35",
  name: "Enclave Sur Reserva Merlot",
  varietal: "Merlot",
  winery: "Enclave Sur",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: enclaveSurReservaMerlotPhoto,
},
{
  id: "v36",
  name: "Trina Blend de Malbec",
  varietal: "Blend de Malbec",
  winery: "Bodega Trina",
  style: "Vino insignia",
  description: "Vino insignia de la bodega, resultado del corte de tres clones de Malbec provenientes de los tres suelos distintos de la chacra (arcilloso, calcáreo y arenoso).",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: trinaBlendDeMalbecPhoto,
},
{
  id: "v37",
  name: "Trina Naranjo de Criollas",
  varietal: "Naranjo (uvas blancas criollas)",
  winery: "Bodega Trina",
  style: "Ámbar y tánico",
  description: "Vino \"naranjo\", elaborado con uvas blancas maceradas con su piel, lo que le da un color ámbar/naranja y mayor estructura tánica que un blanco tradicional. Aromas a fruta madura, cáscara de naranja y notas herbales.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: trinaNaranjoDeCriollasPhoto,
},
{
  id: "v38",
  name: "Trina Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Trina",
  style: "Decantación natural",
  description: "Trina Reserva Malbec 2024 combina uvas de suelos arenosos, arcillosos y pedregosos de una chacra en Colonia Reig, Valle Medio. La cosecha es manual. La vinificación incluye prefermentación en frío, fermentos indígenas y maceración de 12 a 16 días. Su crianza de 12 meses en barricas seleccionadas de roble francés aporta complejidad y equilibrio.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: trinaReservaDeMalbecPhoto,
  vintage: "2024",
  aging: "12 meses en barricas de roble francés",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso, de gran profundidad y brillo.",
  tastingNariz: "Aromas a ciruelas y cerezas cocidas, con notas tostadas y un sutil fondo especiado.",
  tastingBoca: "Taninos dulces y aterciopelados, frutas rojas maduras, buena estructura y final largo y equilibrado.",
},
{
  id: "v39",
  name: "De Bernardi Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Familia De Bernardi",
  style: "Delicado y terroso",
  description: "Elegante y complejo, con notas de cerezas, frutillas y frutos rojos, sutiles matices florales y especiados, gran frescura y taninos delicados. Sin paso por madera, conserva una expresión pura del varietal. El frío de la Cordillera prolonga la maduración de la uva, favoreciendo la concentración de aromas, polifenoles y taninos, y dando origen a vinos de marcada identidad. 95 puntos Tim Atkin (2024).",
  availableAt: ALL_SHOP_NAMES,
  tag: "Cordillera",
  image: deBernardiPinotNoirPhoto,
  vintage: "2020",
  aging: "Sin crianza",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo rubí brillante de intensidad media y reflejos violáceos",
  tastingNariz: "Aromas a cerezas, frutillas y frutos rojos, con sutiles matices florales y especiados",
  tastingBoca: "Gran frescura, taninos delicados y un final largo y elegante",
},
{
  id: "v40",
  name: "De Bernardi Gewürztraminer",
  varietal: "Gewürztraminer",
  winery: "Familia De Bernardi",
  style: "Exótico y perfumado",
  description: "El Gewürztraminer de la Familia De Bernardi es un vino blanco exótico y perfumado de producción muy limitada, elaborado en una bodega boutique ubicada al pie del cerro Piltriquitrón, en El Bolsón, Río Negro. Sus viñedos patagónicos, en un entorno de clima frío y gran amplitud térmica, dan origen a un vino de carácter único, que expresa toda la identidad del terroir de la región.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Cordillera",
  image: deBernardiGewurztraminerPhoto,
  vintage: "2020",
  servingTemp: "8 – 10 °C",
  tastingVista: "Amarillo brillante con reflejos verdosos.",
  tastingNariz: "Aromas intensos y complejos de lichi, rosas, jazmín y especias.",
  tastingBoca: "Fresco, elegante y envolvente, con gran expresión aromática y un final persistente.",
},
{
  id: "v41",
  name: "De Bernardi Merlot",
  varietal: "Merlot",
  winery: "Familia De Bernardi",
  style: "Intenso y estructurado",
  description: "Vino tinto intenso, estructurado y complejo, con notas de frutos negros, chocolate, café y vainilla. Pasa dos años por barricas de primer uso de roble francés. 92 puntos Tim Atkin.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Cordillera",
  image: deBernardiMerlotPhoto,
  vintage: "2017",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo intenso con reflejos violáceos.",
  tastingNariz: "Notas de frutos negros, chocolate, café, especias y sutiles toques florales o de vainilla.",
  tastingBoca: "Potente, carnoso y elegante, con taninos firmes y un final persistente.",
},
{
  id: "v42",
  name: "De Bernardi Merlot Rosé",
  varietal: "Merlot Rosé",
  winery: "Familia De Bernardi",
  style: "Fresco y aromático",
  description: "Fresco y aromático, con esencias de frutos rojos, especias y hierbas. Es la versión de Merlot que no pasa por madera: más frutado y ligero que el tinto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Cordillera",
  image: deBernardiMerlotRosePhoto,
  vintage: "2022",
  tastingVista: "Color rosa pálido",
  tastingNariz: "Frutos rojos, especias y hierbas",
  tastingBoca: "Fresco, con acidez equilibrada",
},
{
  id: "v43",
  name: "Araucana Río de los Ciervos Malbec Rosé",
  varietal: "Malbec",
  winery: "Ribera del Cuarzo",
  style: "Fresco y frutado",
  description: "Este rosado de Bodega Ribera del Cuarzo es una expresión auténtica de la Patagonia. Sus notas frutales y florales, delicadas y frescas, reflejan la pureza del aire patagónico. Elaborado con 100% Malbec, de cosecha manual en bandejas de 13 kg. Sus suelos son franco-arcillosos y franco-arenosos, con diversos porcentajes de gravas.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: araucanaRioDeLosCiervosMalbecRosePhoto,
  aging: "8 meses sobre lías. Sin paso por madera.",
  servingTemp: "8 – 10 °C",
  tastingVista: "Color rosa salmón brillante.",
  tastingNariz: "Notas frutales y florales, delicadas y frescas.",
  tastingBoca: "Fresco y equilibrado, con acidez vivaz y final persistente.",
},
{
  id: "v44",
  name: "Araucana Río de los Ciervos Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Ribera del Cuarzo",
  style: "Delicado y elegante",
  description: "Araucana Río de los Ciervos es un Pinot Noir de Valle Azul, de fruta y frescura protagonistas. El paisaje abierto, el clima seco y la marcada amplitud térmica de la región imprimen una expresión patagónica singular. Presenta aromas de fresa, cereza y frambuesa, con notas florales y especiadas; en boca es elegante, fresco y de taninos sedosos.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: araucanaRioDeLosCiervosPinotNoirPhoto,
  vintage: "2020",
  aging: "Sin paso por madera",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo rubí brillante con matices cereza.",
  tastingNariz: "Aromas de fresa, cereza y frambuesa, con sutiles notas florales y especiadas.",
  tastingBoca: "Elegante, fresco y de taninos sedosos, con un final limpio y persistente.",
},
{
  id: "v45",
  name: "Araucana Río de los Ciervos Malbec",
  varietal: "Malbec",
  winery: "Ribera del Cuarzo",
  style: "Complejo y mineral",
  description: "Araucana Río de los Ciervos Malbec es un vino tinto patagónico de Ribera del Cuarzo, elaborado principalmente en Valle Azul, Río Negro. Expresa la identidad del valle y de sus viñedos a lo largo del río Negro. Su estilo combina la frescura de la Patagonia y una marcada expresión frutal, con elegancia y equilibrio.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: araucanaRioDeLosCiervosMalbecPhoto,
  vintage: "2021",
  aging: "8 a 9 meses en barricas de roble francés.",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo rubí o violáceo intenso y brillante.",
  tastingNariz: "Aromas a frutos rojos, notas de vegetación silvestre y un toque mineral.",
  tastingBoca: "Gran frescura, acidez equilibrada, taninos integrados y un volumen fluido.",
},
{
  id: "v46",
  name: "Araucana Azul",
  varietal: "Malbec, Merlot y Petit Verdot",
  winery: "Ribera del Cuarzo",
  style: "Blend elegante",
  description: "Araucana Azul es un vino tinto de Ribera del Cuarzo, elaborado con Malbec, Merlot y Petit Verdot. Expresa la identidad de Valle Azul, en Río Negro. Sus viñedos se encuentran sobre la barda del lecho prehistórico del río Negro, con suelos aluvionales de ceniza y piedra. El clima patagónico permite obtener uvas de gran carácter y elegancia.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: araucanaAzulPhoto,
  vintage: "2020",
  aging: "9 meses en roble francés (30 % de primer uso) y 12 meses en botella.",
  servingTemp: "14 – 16 °C",
  tastingVista: "Color violáceo profundo.",
  tastingNariz: "Aromáticamente expresivo, con notas de frutos rojos, bayas, hierbas y sutiles trazos de cedro ahumado.",
  tastingBoca: "Estructura firme, paso envolvente y un final largo.",
},
{
  id: "v47",
  name: "Clásico Pátinas Blancas",
  varietal: "Sauvignon Blanc y Semillón",
  winery: "Ribera del Cuarzo",
  style: "Fresco y cítrico",
  description: "Las pátinas del desierto son formaciones de suelo típicas de la estepa patagónica, modeladas por el viento durante milenios. Clásico Pátinas Blancas nace de una parcela antigua de Sauvignon Blanc con plantas de Semillón, sobre suelos aluviales de antiguas intrusiones del Río Negro, en la zona fría de Valle Azul. Un blanco de elegancia, frescura y ligereza que expresa las zonas frías de la Patagonia.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: clasicoPatinasBlancasPhoto,
  aging: "Sin crianza",
  servingTemp: "8 – 10 °C",
  tastingVista: "Amarillo pálido con sutiles reflejos verdosos.",
  tastingNariz: "Peras frescas, manzanas maduras y cítricos, con dejos herbales o florales y un toque mineral.",
  tastingBoca: "Acidez marcada y filosa, cuerpo ligero, buena textura y final persistente y vibrante.",
},
{
  id: "v48",
  name: "Clásico Merlot Rosé",
  varietal: "Merlot",
  winery: "Ribera del Cuarzo",
  style: "Suave y liviano",
  description: "El Ribera del Cuarzo Clásico Merlot Rosé es un vino patagónico de alta gama, elaborado 100% con uvas Merlot en Valle Azul, Río Negro. Sus viñedos se desarrollan sobre suelos aluviales, con antiguas intrusiones del Río Negro, en una zona fría que aporta acidez natural y gran expresión al vino.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: clasicoMerlotRosePhoto,
  vintage: "2024",
  aging: "Sin paso por barrica",
  servingTemp: "8 – 10 °C",
  tastingVista: "Color piel de cebolla o salmón tenue, muy brillante y atractivo.",
  tastingNariz: "Aromas delicados de frutos rojos silvestres como frutillas y frambuesas, con toques cítricos de pomelo rosado y un sutil fondo floral.",
  tastingBoca: "Entrada fresca y seca con carácter. Presenta un paso ágil, buen volumen y una mineralidad persistente en el final.",
},
{
  id: "v49",
  name: "Clásico Merlot",
  varietal: "Merlot",
  winery: "Ribera del Cuarzo",
  style: "Estructurado y expresivo",
  description: "Un Merlot estructurado y expresivo de Valle Azul, con aromas de frutos negros maduros, cassis, sutiles especias y un fondo mineral que evoca el suelo de cuarzo. Equilibrado y fresco, con taninos finos y pulidos, acidez vibrante y un final de fruta pura y persistente. Crianza de 8 a 12 meses: 50% en roble francés y 50% en concreto sin roble.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: clasicoMerlotPhoto,
  aging: "8 a 12 meses, 50% en barricas de roble francés (30% primer uso - 40% segundo uso - 30% tercer y cuarto uso) - 50% en concreto sin roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí profundo, de gran intensidad y brillo.",
  tastingNariz: "Frutos negros maduros y cassis, con sutiles especias y un fondo mineral.",
  tastingBoca: "Equilibrado y fresco, con taninos finos, acidez vibrante y un final frutal persistente.",
},
{
  id: "v50",
  name: "Clásico Malbec",
  varietal: "Malbec",
  winery: "Ribera del Cuarzo",
  style: "Fresco y con sentido de lugar",
  description: "Ribera del Cuarzo Clásico Malbec es un vino tinto patagónico elaborado con uvas de viñedos antiguos de más de 40 años, ubicados en Valle Azul, Río Negro. Expresa la identidad del terroir a través de un equilibrio entre fruta, estructura y elegancia. Su crianza combina barricas de roble francés y piletas de concreto, resaltando la pureza varietal y el carácter de la región.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: clasicoMalbecPhoto,
  vintage: "2020",
  aging: "70% en roble francés: 8 meses. 30% en piletas de concreto.",
  servingTemp: "17 °C",
  tastingVista: "Rojo rubí intenso con reflejos violáceos.",
  tastingNariz: "Aromas de frutas rojas y negras, con notas florales y sutiles toques especiados.",
  tastingBoca: "De cuerpo medio a completo, taninos suaves y redondos, acidez equilibrada y final persistente.",
},
{
  id: "v51",
  name: "Parcela Única",
  varietal: "Malbec, Merlot y Petit Verdot",
  winery: "Ribera del Cuarzo",
  style: "Composición única de suelo",
  description: "Blend de 48% Malbec, 40% Merlot, 12% Petit Verdot. Suelos de origen eólico, enriquecidos con ceniza volcánica y potasio, con alto contenido de carbonato de calcio — una composición química poco común incluso a nivel mundial. Un vino que expresa la identidad del Valle Azul y el carácter único de la estepa patagónica.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: parcelaUnicaPhoto,
  aging: "16 meses en barricas de roble francés de distintos usos",
  servingTemp: "16 – 18 °C",
  tastingVista: "Color violáceo profundo, de gran intensidad y brillo",
  tastingNariz: "Aromas a frutos rojos y bayas, notas especiadas y de madera fina, con gran complejidad.",
  tastingBoca: "Estructurado y elegante, de taninos firmes y pulidos, con acidez vibrante y un final largo, con gran potencial de guarda",
},
{
  id: "v52",
  name: "Mira Jovem Malbec",
  varietal: "Malbec",
  winery: "Bodega Miras",
  style: "Joven y frutado",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemMalbecPhoto,
},
{
  id: "v53",
  name: "Gran Reserva Malbec",
  varietal: "Malbec",
  winery: "Humberto Canale",
  style: "Estructurado y de guarda",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: humbertoCanaleGranReservaMalbecPhoto,
},
{
  id: "v54",
  name: "Wapisa Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Wapisa",
  style: "Fresco y herbáceo",
  description: "Wapisa Sauvignon Blanc es un vino fresco y expresivo, elaborado en la región de Mar, Río Negro. Sus aromas cítricos y herbáceos reflejan la pureza del terroir patagónico, logrando un blanco vibrante, equilibrado y de gran frescura. Sin paso por barrica ni fermentación maloláctica, se elabora mediante un método protectivo que preserva sus aromas y carácter varietal.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Atlántico",
  image: wapisaSauvignonBlancPhoto,
  vintage: "2019",
  aging: "Sin paso por barrica",
  servingTemp: "8 – 10 °C",
  tastingVista: "Amarillo pálido brillante, con reflejos verdosos",
  tastingNariz: "Aromas cítricos a pomelo rosa y lima, flores blancas y un delicado toque de jengibre.",
  tastingBoca: "Equilibrado, fresco e intenso, con guayaba tropical, acidez vibrante y un paso limpio.",
},
{
  id: "v55",
  name: "Gran Calfulén Malbec",
  varietal: "Malbec",
  winery: "Bodega Videla Dorna",
  style: "Intenso y untuoso",
  description: "Gran Calfulén es un Malbec de gran personalidad, elegante y concentrado, con taninos sedosos y acidez equilibrada. Sus aromas a ciruelas maduras, violetas y moras se combinan con vainilla, coco y chocolate aportados por su crianza en roble. Sin filtrar, puede presentar precipitados naturales. Se recomienda decantar 30 minutos antes de beber.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: videlaDornaGranCalfuenMalbecPhoto,
  aging: "Crianza en roble",
  tastingVista: "Rojo intenso con tonos violáceos.",
  tastingNariz: "Ciruelas maduras, violetas y moras, con vainilla, coco y chocolate.",
  tastingBoca: "Elegante y muy concentrado, con taninos sedosos y acidez equilibrada.",
},
{
  id: "v56",
  name: "Aniello 006 Chardonnay",
  varietal: "Chardonnay",
  winery: "Bodega Finca Aniello",
  style: "Riverside Estate",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "006",
  image: anielo006ChardonnayPhoto,
},
{
  id: "v57",
  name: "Aniello 006 Malbec",
  varietal: "Malbec",
  winery: "Bodega Finca Aniello",
  style: "Riverside Estate",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "006",
  image: anielo006MalbecPhoto,
},
{
  id: "v58",
  name: "Aniello Soil Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Finca Aniello",
  style: "Mineral y de suelo",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Soil",
  image: anieloSoilPinotNoirPhoto,
},
{
  id: "v59",
  name: "Aniello Soil Malbec",
  varietal: "Malbec",
  winery: "Bodega Finca Aniello",
  style: "Mineral y de suelo",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Soil",
  image: anieloSoilMalbecPhoto,
},
{
  id: "v60",
  name: "Aniello Soil Merlot",
  varietal: "Merlot",
  winery: "Bodega Finca Aniello",
  style: "Mineral y de suelo",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Soil",
  image: anieloSoilMerlotPhoto,
},
{
  id: "v61",
  name: "Aniello Soil Blanco de Pinot Noir",
  varietal: "Pinot Noir (vinificado en blanco)",
  winery: "Bodega Finca Aniello",
  style: "Mineral y de suelo",
  description: "Blanco elaborado a partir de uva tinta Pinot Noir vinificada sin contacto con los hollejos, de color pálido y perfil delicado. Aromas a frutas blancas y cítricos, con la textura y sutileza características de la variedad.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Soil",
  image: anieloSoilBlancoPinotNoirPhoto,
},
{
  id: "v62",
  name: "Aniello Viña 1932 Trousseau",
  varietal: "Trousseau",
  winery: "Bodega Finca Aniello",
  style: "Viñedo histórico",
  description: "Tinto ligero de color rubí pálido, con aromas a frutos rojos frescos, especias suaves y un carácter terroso. Taninos delicados y acidez marcada, de estilo cercano al Pinot Noir.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Viña 1932",
  image: anieloVina1932TrousseauPhoto,
},
{
  id: "v63",
  name: "Mira Crianza Malbec",
  varietal: "Malbec",
  winery: "Bodega Miras",
  style: "Con paso por madera",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Crianza",
  image: mirasCrianzaMalbecPhoto,
},
{
  id: "v64",
  name: "Mira Crianza Merlot",
  varietal: "Merlot",
  winery: "Bodega Miras",
  style: "Con paso por madera",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Crianza",
  image: mirasCrianzaMerlotPhoto,
},
{
  id: "v65",
  name: "Familia Miras Malbec",
  varietal: "Malbec",
  winery: "Bodega Miras",
  style: "Selección de familia",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Familia Miras",
  image: familiaMirasMalbecPhoto,
},
{
  id: "v66",
  name: "Familia Miras Semillón",
  varietal: "Semillón",
  winery: "Bodega Miras",
  style: "Selección de familia",
  description: "Blanco de cuerpo untuoso, con aromas a cera de abeja, frutos secos y flores blancas, y un fondo cítrico. Buena acidez y textura suave en boca; gana complejidad y notas a miel con el tiempo en botella.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Familia Miras",
  image: familiaMirasSemillonPhoto,
},
{
  id: "v67",
  name: "Mira Jovem Chardonnay",
  varietal: "Chardonnay",
  winery: "Bodega Miras",
  style: "Fresco y accesible",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemChardonnayPhoto,
},
{
  id: "v68",
  name: "Mira Jovem Merlot",
  varietal: "Merlot",
  winery: "Bodega Miras",
  style: "Fresco y accesible",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemMerlotPhoto,
},
{
  id: "v69",
  name: "Mira Jovem Naranjo",
  varietal: "Naranjo (uva blanca macerada)",
  winery: "Bodega Miras",
  style: "Experimental y curioso",
  description: "Vino \"naranjo\", elaborado con uvas blancas maceradas con su piel, lo que le da un color ámbar/naranja y mayor estructura tánica que un blanco tradicional. Aromas a fruta madura, cáscara de naranja y notas herbales.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Curiosos",
  image: mirasNaranjoCuriososPhoto,
},
{
  id: "v70",
  name: "Mira Jovem Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Miras",
  style: "Fresco y accesible",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemPinotNoirPhoto,
},
{
  id: "v71",
  name: "Mira Jovem Rosé",
  varietal: "Rosado",
  winery: "Bodega Miras",
  style: "Fresco y accesible",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemRosePhoto,
},
{
  id: "v72",
  name: "Mira Jovem Semillón",
  varietal: "Semillón",
  winery: "Bodega Miras",
  style: "Fresco y accesible",
  description: "Blanco de cuerpo untuoso, con aromas a cera de abeja, frutos secos y flores blancas, y un fondo cítrico. Buena acidez y textura suave en boca; gana complejidad y notas a miel con el tiempo en botella.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Joven",
  image: mirasJovemSemillonPhoto,
},
{
  id: "v73",
  name: "Mira Jovem Trousseau",
  varietal: "Trousseau",
  winery: "Bodega Miras",
  style: "Experimental y curioso",
  description: "Tinto ligero de color rubí pálido, con aromas a frutos rojos frescos, especias suaves y un carácter terroso. Taninos delicados y acidez marcada, de estilo cercano al Pinot Noir.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Curiosos",
  image: mirasTrosseauCuriosoPhoto,
},
{
  id: "v74",
  name: "Mira Liviano Malbec",
  varietal: "Malbec",
  winery: "Bodega Miras",
  style: "Ligero y fácil de tomar",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Liviano",
  image: mirasLivianoMalbecPhoto,
},
{
  id: "v75",
  name: "Barzi Canale Blend de Familia",
  varietal: "41% Malbec, 28% Merlot, 21% Cabernet Franc y 10% Petit Verdot",
  winery: "Humberto Canale",
  style: "Elegante de familia",
  description: "Barzi Canale Blend de Familia es el vino más exclusivo de la familia. Rinde culto al trabajo en equipo en la bodega, al respeto por la tierra y al uso consciente y responsable de sus recursos naturales. Un corte tinto de excepción que expresa un terroir único, la historia familiar en la Patagonia y un legado centenario, con el sello de la actual generación.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Barzi Canale",
  image: barziCanaleBlendDeFamiliaPhoto,
  vintage: "2017",
  aging: "18 meses en barricas de roble francés. 20 meses en botella.",
  servingTemp: "16 – 18 °C. Decantar al menos una hora antes de beber.",
  tastingVista: "De color rojo granate intenso, con matiz vivaz.",
  tastingNariz: "Aromas a frutos rojos y negros en combinación con especias.",
  tastingBoca: "Muy suave y sedoso, de muy buen volumen y equilibrio, muy fresco, con persistente y elegante final.",
},
{
  id: "v76",
  name: "Barzi Canale Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Humberto Canale",
  style: "Elegante de familia",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Barzi Canale",
  image: barziCanalePinotNoirPhoto,
},
{
  id: "v77",
  name: "Humberto Canale Blush",
  varietal: "Rosado",
  winery: "Humberto Canale",
  style: "Fresco y liviano",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Blush",
  image: humbertoCanaleBlushPhoto,
},
{
  id: "v78",
  name: "Estate Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateCabernetFrancPhoto,
},
{
  id: "v79",
  name: "Estate Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateCabernetSauvignonPhoto,
},
{
  id: "v80",
  name: "Estate Malbec",
  varietal: "Malbec",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateMalbecPhoto,
},
{
  id: "v81",
  name: "Estate Merlot",
  varietal: "Merlot",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateMerlotPhoto,
},
{
  id: "v82",
  name: "Estate Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estatePinotNoirPhoto,
},
{
  id: "v83",
  name: "Estate Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Blanco de aromas frescos y herbáceos, con notas cítricas, hierba recién cortada y en ocasiones pomelo. En boca es seco, de acidez marcada y cuerpo liviano, ideal como aperitivo.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateSauvignonBlancPhoto,
},
{
  id: "v84",
  name: "Estate Sauvignon Gris",
  varietal: "Sauvignon Gris",
  winery: "Humberto Canale",
  style: "Accesible y frutado",
  description: "Blanco de perfil aromático intermedio entre el Sauvignon Blanc y el Pinot Gris, con notas a durazno, flores blancas y un toque mineral. Cuerpo medio y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Estate",
  image: estateSauvignonGrisPhoto,
},
{
  id: "v85",
  name: "Gran Reserva Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Humberto Canale",
  style: "Estructurado y de guarda",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: granReservaCabernetFrancPhoto,
},
{
  id: "v86",
  name: "Gran Reserva Merlot",
  varietal: "Merlot",
  winery: "Humberto Canale",
  style: "Estructurado y de guarda",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: granReservaMerlotPhoto,
},
{
  id: "v87",
  name: "Gran Reserva Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Humberto Canale",
  style: "Estructurado y de guarda",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: granReservaPinotNoirPhoto,
},
{
  id: "v88",
  name: "Intimo Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Humberto Canale",
  style: "Boutique y concentrado",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Intimo",
  image: intimoCabernetSauvignonPhoto,
},
{
  id: "v89",
  name: "Intimo Malbec Merlot Cabernet",
  varietal: "Malbec, Merlot y Cabernet Sauvignon",
  winery: "Humberto Canale",
  style: "Boutique y concentrado",
  description: "Corte de varias variedades que combina la fruta y estructura de cada una, buscando equilibrio, complejidad y un perfil de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Intimo",
  image: intimoMalbecMerlotCabernetPhoto,
},
{
  id: "v90",
  name: "Intimo Malbec",
  varietal: "Malbec",
  winery: "Humberto Canale",
  style: "Boutique y concentrado",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Intimo",
  image: intimoMalbecPhoto,
},
{
  id: "v91",
  name: "Intimo Sauvignon Semillón",
  varietal: "Sauvignon Blanc y Semillón",
  winery: "Humberto Canale",
  style: "Boutique y concentrado",
  description: "Corte de varias variedades que combina la fruta y estructura de cada una, buscando equilibrio, complejidad y un perfil de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Intimo",
  image: intimoSauvignonSemillonPhoto,
},
{
  id: "v92",
  name: "Old Vineyard Blend",
  varietal: "Blend",
  winery: "Humberto Canale",
  style: "Carácter de viñedo antiguo",
  description: "Corte de varias variedades que combina la fruta y estructura de cada una, buscando equilibrio, complejidad y un perfil de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Viñedo antiguo",
  image: oldVineyardBlendPhoto,
},
{
  id: "v93",
  name: "Old Vineyard Malbec",
  varietal: "Malbec",
  winery: "Humberto Canale",
  style: "Carácter de viñedo antiguo",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Viñedo antiguo",
  image: oldVineyardMalbecPhoto,
},
{
  id: "v94",
  name: "Old Vineyard Riesling",
  varietal: "Riesling",
  winery: "Humberto Canale",
  style: "Carácter de viñedo antiguo",
  description: "Blanco de acidez marcada y aromas florales, con notas cítricas, de durazno y un carácter mineral distintivo. Seco o semiseco según el estilo, ideal para climas fríos como el patagónico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Viñedo antiguo",
  image: oldVineyardRieslingPhoto,
},
{
  id: "v95",
  name: "Old Vineyard Semillón",
  varietal: "Semillón",
  winery: "Humberto Canale",
  style: "Carácter de viñedo antiguo",
  description: "Blanco de cuerpo untuoso, con aromas a cera de abeja, frutos secos y flores blancas, y un fondo cítrico. Buena acidez y textura suave en boca; gana complejidad y notas a miel con el tiempo en botella.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Viñedo antiguo",
  image: oldVineyardSemillonPhoto,
},
{
  id: "v96",
  name: "Humberto Canale Rosé Noir",
  varietal: "Pinot Noir (vinificado en rosado)",
  winery: "Humberto Canale",
  style: "Fresco y liviano",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Rosé Noir",
  image: humbertoCanaleRoseNoirPhoto,
},
{
  id: "v97",
  name: "Calfulén Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Videla Dorna",
  style: "Elegante y concentrado",
  description: "Este vino honra la memoria de Calfulén, un querido hombre de raíces mapuches que vivió en La Esmeralda. Maestro del campo, de personalidad fuerte, serena y profunda. Cultivado en una isla de origen aluvional, rodeada de río y sauces, este Malbec Reserva expresa las singularidades de su terroir. Elegante y concentrado, combina fruta y flores con notas de moca y chocolate aportadas por su crianza en roble.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: calfulenMalbecPhoto,
  vintage: "2017",
  aging: "Crianza en roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo intenso con tonos violáceos.",
  tastingNariz: "Ciruelas, violetas y regaliz, combinados con moca y chocolate.",
  tastingBoca: "Elegante y concentrado, con taninos sedosos y acidez equilibrada.",
},
{
  id: "v98",
  name: "Calfulén Merlot",
  varietal: "Merlot",
  winery: "Bodega Videla Dorna",
  style: "Fresco del Valle Medio",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: calfulenMerlotPhoto,
},
{
  id: "v99",
  name: "Calfulén Riesling",
  varietal: "Riesling",
  winery: "Bodega Videla Dorna",
  style: "Fresco del Valle Medio",
  description: "Este Riesling nace en un antiguo parral implantado en 1958, en Finca La Isabel, Pomona, Río Negro. De color amarillo verdoso, ofrece aromas cítricos con sutiles notas florales y minerales. En boca es muy fresco, equilibrado y suave, con una agradable acidez y un final intenso.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: calfulenRieslingPhoto,
  vintage: "2019",
  aging: "Sin paso por barrica",
  servingTemp: "9 – 11 °C",
  tastingVista: "Amarillo verdoso.",
  tastingNariz: "Aromas cítricos, con sutiles notas florales y minerales.",
  tastingBoca: "Muy fresco, equilibrado y suave, con agradable acidez y un final intenso.",
},
{
  id: "v100",
  name: "Calfulén Torrontés",
  varietal: "Torrontés",
  winery: "Bodega Videla Dorna",
  style: "Fresco del Valle Medio",
  description: "Torrontés Riojano de color amarillo pálido con reflejos verdes. De nariz muy floral y frutada, con notas de jazmín, pomelo, maracuyá y duraznos. Un vino fresco, ideal para acompañar aperitivos, comida oriental o thai y platos a base de pollo y especias.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: calfulenTorrontesPhoto,
  aging: "Sin paso por barrica.",
  servingTemp: "8 – 10 °C",
  tastingVista: "Amarillo pálido con reflejos verdes.",
  tastingNariz: "Floral y frutada: jazmín, pomelo, maracuyá y duraznos.",
  tastingBoca: "De carácter fresco.",
},
{
  id: "v101",
  name: "Maroma Blend",
  varietal: "Malbec, Merlot y Pinot Noir",
  winery: "Bodega Videla Dorna",
  style: "Suave y versátil",
  description: "Cruzando el río en la balsa a maroma, está la isla La Esmeralda, el lugar donde crecimos y donde nació este vino. Maroma nos remite a su magia y encanto, y al río que riega nuestros viñedos, de donde salen las uvas para hacer este blend de carácter fuerte, noble y patagónico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Maroma",
  image: maromaBlendPhoto,
  aging: "Sin paso por barrica.",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo con tonos violáceos.",
  tastingNariz: "Frutos rojos con notas a ciruelas, cerezas y chocolate.",
  tastingBoca: "Suave, con taninos redondos y dulces y un final largo.",
},
{
  id: "v102",
  name: "Maroma Rosado",
  varietal: "Malbec y Sauvignon Blanc",
  winery: "Bodega Videla Dorna",
  style: "Suave y versátil",
  description: "Cruzando el río en la balsa a maroma, está la isla La Esmeralda, el lugar donde crecimos y donde nació este vino. Maroma presenta un color rosado-naranja muy suave, brillante y límpido. Sus aromas cítricos se combinan con sutiles notas de peras, durazno blanco y flores. En boca es muy fresco y equilibrado, con una agradable acidez y un largo final que invita a tomarlo bien fresco.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Maroma",
  image: maromaRosadoPhoto,
  vintage: "2018",
  aging: "Sin paso por barrica.",
  servingTemp: "8 – 10 °C",
  tastingVista: "Rosado-naranja suave, brillante y límpido.",
  tastingNariz: "Cítricos con notas de peras, durazno blanco y flores.",
  tastingBoca: "Muy fresco y equilibrado, con agradable acidez y un largo final.",
},
{
  id: "v103",
  name: "Maroma Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Bodega Videla Dorna",
  style: "Suave y versátil",
  description: "Maroma nos remite a su magia y encanto, y al río que riega nuestros viñedos, de donde salen uvas para hacer este Sauvignon Blanc de carácter fuerte, noble y patagónico. Presenta un color verdoso, brillante y límpido. En nariz se aprecian aromas cítricos con sutiles y agradables notas de peras y durazno blanco. En boca es muy fresco y equilibrado, con una agradable acidez y un largo final.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Maroma",
  image: maromaSauvignonBlancPhoto,
  vintage: "2017",
  aging: "Sin paso por barrica.",
  servingTemp: "6 – 8 °C",
  tastingVista: "Verdoso, brillante y límpido.",
  tastingNariz: "Aromas cítricos con sutiles notas de peras y durazno blanco.",
  tastingBoca: "Muy fresco y equilibrado, con agradable acidez y un largo final.",
},
{
  id: "v104",
  name: "Wapisa Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Wapisa",
  style: "Estructurado y herbáceo",
  description: "Wapisa Cabernet Sauvignon es un vino tinto de cuerpo firme y estructurado que refleja el carácter del terruño de la región de Mar, Río Negro. Su crianza en barricas aporta complejidad y equilibrio, combinando fruta madura, notas especiadas y un elegante carácter herbáceo.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Atlántico",
  image: wapisaCabernetSauvignonPhoto,
  vintage: "2019",
  aging: "11 meses en barricas de roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso y profundo",
  tastingNariz: "Aromas a moras, grosellas y confitura de ciruela, con notas especiadas de pimienta negra y eucalipto",
  tastingBoca: "Taninos amables, cuerpo equilibrado, paso largo y un sutil carácter mineral o salino",
},
{
  id: "v105",
  name: "Wapisa Malbec",
  varietal: "Malbec",
  winery: "Wapisa",
  style: "Untuoso e intenso",
  description: "Wapisa Malbec es un vino tinto patagónico de Bodega Tapiz, reconocido por su origen costero. Parte de su producción incluye una estiba bajo el mar, un proceso pionero en Argentina que modifica y acelera sutilmente la evolución del vino en botella, aportando complejidad y elegancia.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Atlántico",
  image: wapisaMalbecPhoto,
  aging: "8 meses en barricas de roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo brillante con reflejos violáceos",
  tastingNariz: "Aromas a frutos negros (ciruelas, moras y cerezas negras), con toques minerales, especias y vainilla.",
  tastingBoca: "Taninos maduros, estructura equilibrada, frescura y un sutil toque salino característico de su influencia marítima",
},
{
  id: "v107",
  name: "Bodega Costa Chardonnay Patagónico",
  varietal: "Chardonnay",
  winery: "Bodega Costa",
  style: "Untuoso y cítrico",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bodegaCostaChardonnayPhoto,
},
{
  id: "v108",
  name: "Bodega Costa Riesling Patagónico",
  varietal: "Riesling",
  winery: "Bodega Costa",
  style: "Fresco y mineral",
  description: "Blanco de acidez marcada y aromas florales, con notas cítricas, de durazno y un carácter mineral distintivo. Seco o semiseco según el estilo, ideal para climas fríos como el patagónico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bodegaCostaRieslingPhoto,
},
{
  id: "v109",
  name: "Bodega Costa Sapo Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Costa",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bodegaCostaPinotNoirPhoto,
},
{
  id: "v110",
  name: "Bodega Costa Sapo Malbec",
  varietal: "Malbec",
  winery: "Bodega Costa",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bodegaCostaMalbecPhoto,
},
{
  id: "v111",
  name: "Bodega Costa Sapo Petit Verdot",
  varietal: "Petit Verdot",
  winery: "Bodega Costa",
  style: "Oscuro y estructurado",
  description: "Tinto de color muy oscuro e intenso, con taninos firmes y estructura robusta. Aromas a frutos negros, violetas y notas especiadas. Variedad usada tradicionalmente en cortes por el color y cuerpo que aporta, aquí expresada como varietal.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bodegaCostaPetitVerdotPhoto,
},
{
  id: "v112",
  name: "Primo Bacio Malbec",
  varietal: "Malbec",
  winery: "Chacras de Fígaro",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacrasDelFigaroPrimoBacioMalbecPhoto,
},
{
  id: "v113",
  name: "Fígaro 9",
  varietal: "Malbec",
  winery: "Chacras de Fígaro",
  style: "De guarda, con roble",
  description: "Malbec de guarda, criado en barricas de roble francés y americano, que suma notas de vainilla, especias y tostado sobre la fruta madura típica de la variedad. Tinto de cuerpo alto y buena estructura.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacrasDelFigaroFigaro9Photo,
},
{
  id: "v114",
  name: "Punta de Riel Blend Estiba Única",
  varietal: "Blend",
  winery: "Bodega Familia Dellanzo",
  style: "Corte con estructura",
  description: "Corte de varias variedades que combina la fruta y estructura de cada una, buscando equilibrio, complejidad y un perfil de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: dellanzoPuntaDeRielBlendEstibaUnicaPhoto,
},
{
  id: "v115",
  name: "Punta de Riel Malbec",
  varietal: "Malbec",
  winery: "Bodega Familia Dellanzo",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: dellanzoPuntaDeRielMalbecPhoto,
},
{
  id: "v116",
  name: "Buona Terra Rosado",
  varietal: "Rosado",
  winery: "Bodega Familia Dellanzo",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: dellanzoBuonaTerraRosadoPhoto,
},
{
  id: "v117",
  name: "Buona Terra Torrontés",
  varietal: "Torrontés",
  winery: "Bodega Familia Dellanzo",
  style: "Aromático y floral",
  description: "Blanco muy aromático, con notas florales intensas (jazmín, geranio) y de frutas frescas como durazno y uva moscatel. Sorprende por ser seco en boca pese a lo perfumado, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: dellanzoBuonaTerraTorrontesPhoto,
},
{
  id: "v118",
  name: "Lechuza Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianLechuzaReservaMalbecPhoto,
},
{
  id: "v119",
  name: "Lechuza Reserva Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianLechuzaReservaCabernetFrancPhoto,
},
{
  id: "v120",
  name: "Lechuza Reserva Merlot",
  varietal: "Merlot",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianLechuzaReservaMerlotPhoto,
},
{
  id: "v121",
  name: "Lechuza Reserva Trousseau",
  varietal: "Trousseau",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Ligero y terroso",
  description: "Tinto ligero de color rubí pálido, con aromas a frutos rojos frescos, especias suaves y un carácter terroso. Taninos delicados y acidez marcada, de estilo cercano al Pinot Noir.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianLechuzaReservaTrousseauPhoto,
},
{
  id: "v122",
  name: "Gran Reserva Lechuza Blend Malbec Merlot",
  varietal: "Malbec y Merlot",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Corte con complejidad",
  description: "Corte de Malbec y Merlot que combina la fruta madura y untuosidad del Malbec con la suavidad y redondez del Merlot. Tinto de cuerpo medio a alto y buena complejidad.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianGranReservaLechuzaBlendPhoto,
},
{
  id: "v123",
  name: "Fenómeno Malbec Rosé",
  varietal: "Rosado",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: sanSebastianFenomenoMalbecRosePhoto,
},
{
  id: "v124",
  name: "Fenómeno Malbec",
  varietal: "Malbec",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: sanSebastianFenomenoMalbecPhoto,
},
{
  id: "v125",
  name: "Fenómeno Naranjo Torrontés",
  varietal: "Naranjo (Torrontés macerado)",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Ámbar y tánico",
  description: "Vino \"naranjo\", elaborado con uvas Torrontés maceradas con su piel, lo que le da un color ámbar/naranja y mayor estructura tánica que un blanco tradicional. Aromas a fruta madura, flores y notas herbales.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: sanSebastianFenomenoNaranjoTorrontesPhoto,
},
{
  id: "v126",
  name: "Fenómeno Merlot",
  varietal: "Merlot",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: sanSebastianFenomenoMerlotPhoto,
},
{
  id: "v127",
  name: "Reserva Hollejos Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianReservaHollejosCabernetFrancPhoto,
},
{
  id: "v128",
  name: "Reserva Hollejos Malbec",
  varietal: "Malbec",
  winery: "Bodega y Viñedos San Sebastián",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: sanSebastianReservaHollejosMalbecPhoto,
},
{
  id: "v129",
  name: "Gennari Malbec",
  varietal: "Malbec",
  winery: "Bodega Gennari",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: gennariMalbecPhoto,
},
{
  id: "v130",
  name: "Gennari Rosé",
  varietal: "Rosado",
  winery: "Bodega Gennari",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: gennariRosePhoto,
},
{
  id: "v131",
  name: "Gennari Single Vineyard",
  varietal: "Malbec",
  winery: "Bodega Gennari",
  style: "Parcela única",
  description: "Malbec de una única parcela seleccionada de la bodega, sin corte con otras variedades. Color rojo violáceo intenso, aromas a ciruela madura y frutos negros, taninos suaves y buena expresión del terroir de Fernández Oro.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: gennariSingleVineyardPhoto,
},
{
  id: "v132",
  name: "Pincén Merlot",
  varietal: "Merlot",
  winery: "Bodega Aonikenk",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: aonikenkPincenMerlotPhoto,
},
{
  id: "v133",
  name: "Pincén Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Bodega Aonikenk",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: aonikenkPincenCabernetSauvignonPhoto,
},
{
  id: "v134",
  name: "Pincén Rosado",
  varietal: "Rosado",
  winery: "Bodega Aonikenk",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: aonikenkPincenRosadoPhoto,
},
{
  id: "v135",
  name: "Agrestis Malbec",
  varietal: "Malbec",
  winery: "Bodega Agrestis",
  style: "Untuoso e intenso",
  description: "El Agrestis Malbec es un vino tinto de producción limitada, elaborado por Bodega Agrestis en General Roca, Río Negro. Con uvas de viñedo propio, expresa la identidad del Alto Valle con fruta, estructura y equilibrio.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: agrestisMalbecPhoto,
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo violáceo intenso y brillante.",
  tastingNariz: "Aromas a frutas negras como ciruela y mora, con sutiles notas florales y especiadas.",
  tastingBoca: "Entrada amable, buena estructura y taninos equilibrados. Final largo y persistente.",
},
{
  id: "v136",
  name: "Agrestis Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Bodega Agrestis",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: agrestisCabernetSauvignonPhoto,
},
{
  id: "v137",
  name: "Tenuis Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Agrestis",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: agrestisTenuisPinotNoirPhoto,
},
{
  id: "v138",
  name: "Tronelli Gran Reserva Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega Tronelli",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: tronelliGranReservaCabernetFrancPhoto,
},
{
  id: "v139",
  name: "Tronelli Gran Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Tronelli",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: tronelliGranReservaMalbecPhoto,
},
{
  id: "v140",
  name: "Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Tronelli",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: tronelliReservaMalbecPhoto,
},
{
  id: "v141",
  name: "Tronelli Malbec",
  varietal: "Malbec",
  winery: "Bodega Tronelli",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliMalbecPhoto,
},
{
  id: "v142",
  name: "Tronelli Merlot",
  varietal: "Merlot",
  winery: "Bodega Tronelli",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliMerlotPhoto,
},
{
  id: "v143",
  name: "Tronelli Rosé",
  varietal: "Rosado",
  winery: "Bodega Tronelli",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliRosePhoto,
},
{
  id: "v144",
  name: "Tronelli Torrontés",
  varietal: "Torrontés",
  winery: "Bodega Tronelli",
  style: "Aromático y floral",
  description: "Blanco muy aromático, con notas florales intensas (jazmín, geranio) y de frutas frescas como durazno y uva moscatel. Sorprende por ser seco en boca pese a lo perfumado, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliTorrontesPhoto,
},
{
  id: "v145",
  name: "Tronelli Cosecha Tardía",
  varietal: "Cosecha tardía",
  winery: "Bodega Tronelli",
  style: "Dulce y untuoso",
  description: "Vino de cosecha tardía, dulce y untuoso, con aromas a fruta madura, miel y notas de pasas de uva. Ideal para acompañar postres o quesos de sabor intenso.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliCosechaTardiaPhoto,
},
{
  id: "v146",
  name: "Tronelli Blend (Malbec-Cabernet Franc-Merlot)",
  varietal: "Malbec, Cabernet Franc y Merlot",
  winery: "Bodega Tronelli",
  style: "Corte con complejidad",
  description: "Corte de Malbec, Cabernet Franc y Merlot que combina fruta madura, frescura herbácea y suavidad, buscando equilibrio y complejidad. Tinto de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tronelliBlendPhoto,
},
{
  id: "v147",
  name: "Quinta 12 Merlot",
  varietal: "Merlot",
  winery: "Bodega Weinglas",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: weinglasQuinta12MerlotPhoto,
},
{
  id: "v148",
  name: "Quinta 12 Malbec",
  varietal: "Malbec",
  winery: "Bodega Weinglas",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: weinglasQuinta12MalbecPhoto,
},
{
  id: "v149",
  name: "Black Gran Reserva Merlot",
  varietal: "Merlot",
  winery: "Bodega Weinglas",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: weinglasBlackGranReservaMerlotPhoto,
},
{
  id: "v150",
  name: "Black Gran Reserva Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Bodega Weinglas",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: weinglasBlackGranReservaCabernetSauvignonPhoto,
},
{
  id: "v151",
  name: "Black Gran Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Weinglas",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: weinglasBlackGranReservaMalbecPhoto,
},
{
  id: "v152",
  name: "Fabre Montmayou Patagonia Gran Reserva Merlot",
  varietal: "Merlot",
  winery: "Bodega Fabre Montmayou",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: fabreMontmayouGranReservaMerlotPhoto,
},
{
  id: "v153",
  name: "Fabre Montmayou Patagonia Barrel Select Malbec",
  varietal: "Malbec",
  winery: "Bodega Fabre Montmayou",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: fabreMontmayouBarrelSelectMalbecPhoto,
},
{
  id: "v154",
  name: "Viñas del Lago Pellegrini Cabernet Sauvignon",
  varietal: "Cabernet Sauvignon",
  winery: "Viñas del Lago Pellegrini",
  style: "Estructurado y herbáceo",
  description: "Tinto de cuerpo firme y estructurado, con aromas a cassis, pimiento verde y notas herbáceas que evolucionan hacia especias y tabaco con la crianza. Taninos marcados y buena capacidad de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: vinasDelLagoCabernetSauvignonPhoto,
},
{
  id: "v155",
  name: "Viñas del Lago Pellegrini Malbec",
  varietal: "Malbec",
  winery: "Viñas del Lago Pellegrini",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: vinasDelLagoMalbecPhoto,
},
{
  id: "v156",
  name: "Viñas del Lago Pellegrini Merlot",
  varietal: "Merlot",
  winery: "Viñas del Lago Pellegrini",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: vinasDelLagoMerlotPhoto,
},
{
  id: "v157",
  name: "Tierra del Viento Reserva Malbec",
  varietal: "Malbec",
  winery: "Tierra del Viento",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: tierraDelVientoReservaMalbecPhoto,
},
{
  id: "v158",
  name: "Tierra del Viento Reserva Syrah",
  varietal: "Syrah",
  winery: "Tierra del Viento",
  style: "Especiado y ahumado",
  description: "Tinto de fruta negra madura (moras, ciruela negra), con notas especiadas y a veces ahumadas. Cuerpo medio a alto, taninos firmes pero maduros.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: tierraDelVientoReservaSyrahPhoto,
},
{
  id: "v159",
  name: "Tierra del Viento Malbec",
  varietal: "Malbec",
  winery: "Tierra del Viento",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tierraDelVientoMalbecPhoto,
},
{
  id: "v160",
  name: "Tierra del Viento Merlot",
  varietal: "Merlot",
  winery: "Tierra del Viento",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: tierraDelVientoMerlotPhoto,
},
{
  id: "v161",
  name: "Moschini Km1120 Malbec Reserva",
  varietal: "Malbec",
  winery: "Bodega y Viñedos Moschini",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: moschiniKm1120MalbecReservaPhoto,
},
{
  id: "v162",
  name: "Moschini Km1120 Malbec Joven",
  varietal: "Malbec",
  winery: "Bodega y Viñedos Moschini",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: moschiniKm1120MalbecJovenPhoto,
},
{
  id: "v163",
  name: "Moschini Km1120 Merlot",
  varietal: "Merlot",
  winery: "Bodega y Viñedos Moschini",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: moschiniKm1120MerlotPhoto,
},
{
  id: "v164",
  name: "Moschini Km1120 Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega y Viñedos Moschini",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: moschiniKm1120CabernetFrancPhoto,
},
{
  id: "v165",
  name: "Moschini Dolzó Blanco Natural Dulce",
  varietal: "No especificado",
  winery: "Bodega y Viñedos Moschini",
  style: "Dulce y floral",
  description: "Blanco dulce natural, de aromas florales y frutados intensos (durazno, miel), con buena acidez que equilibra el dulzor. Ideal para acompañar postres o tomar solo, bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: moschiniDolzoBlancoNaturalDulcePhoto,
},
{
  id: "v166",
  name: "Moschini Blanco",
  varietal: "No especificado",
  winery: "Bodega y Viñedos Moschini",
  style: "Fresco y cítrico",
  description: "Blanco fresco de la Patagonia, con acidez natural marcada por el clima frío y ventoso de la región. Notas cítricas y florales, ideal para acompañar mariscos y pescados.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: moschiniBlancoPhoto,
},
{
  id: "v167",
  name: "Roka Malbec",
  varietal: "Malbec",
  winery: "Bodega Chacra",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraRokaMalbecPhoto,
},
{
  id: "v168",
  name: "Lunita Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Chacra",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraLunitaPinotNoirPhoto,
},
{
  id: "v169",
  name: "Mainqué Chardonnay",
  varietal: "Chardonnay",
  winery: "Bodega Chacra",
  style: "Untuoso y cítrico",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraMainqueChardonnayPhoto,
},
{
  id: "v170",
  name: "Chacra Chardonnay",
  varietal: "Chardonnay",
  winery: "Bodega Chacra",
  style: "Untuoso y cítrico",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraChardonnayPhoto,
},
{
  id: "v171",
  name: "Chacra Cincuenta y Cinco Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Chacra",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca. Línea de viñedo identificada por el año de plantación, \"55\".",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraCincuentaYCincoPinotNoirPhoto,
},
{
  id: "v172",
  name: "Chacra Treinta y Dos Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Chacra",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca. Línea de viñedo identificada por el año de plantación, \"32\", una de las más antiguas y cotizadas de la bodega.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraTreintaYDosPinotNoirPhoto,
},
{
  id: "v173",
  name: "Chacra Trousseau",
  varietal: "Trousseau",
  winery: "Bodega Chacra",
  style: "Ligero y terroso",
  description: "Tinto ligero de color rubí pálido, con aromas a frutos rojos frescos, especias suaves y un carácter terroso. Taninos delicados y acidez marcada, de estilo cercano al Pinot Noir.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraTroussseauPhoto,
},
{
  id: "v174",
  name: "Sin Azufre Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Chacra",
  style: "Delicado y elegante",
  description: "Pinot Noir elaborado sin agregado de sulfitos. Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos, flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraSinAzufrePinotNoirPhoto,
},
{
  id: "v175",
  name: "Barda Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Chacra",
  style: "Delicado y elegante",
  description: "Puro, mineral y potente, con sabores concentrados de ciruela roja y frambuesa seca, acompañados por notas carnosas y acentos de sándalo. De final persistente y taninos aterciopelados. Nacido en el Alto Valle, una región de clima seco, gran amplitud térmica y tradición vitivinícola centenaria, donde el Pinot Noir encuentra condiciones excepcionales para desarrollar intensidad y carácter.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: chacraBardaPinotNoirPhoto,
  vintage: "2020",
  aging: "Sin crianza",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo rubí profundo con reflejos violáceos, brillante y de capa media a alta.",
  tastingNariz: "Aromas a ciruela roja y frambuesa seca, acompañados por notas carnosas y acentos de sándalo.",
  tastingBoca: "Puro, mineral y potente, de gran concentración, con taninos aterciopelados y un final persistente.",
},
{
  id: "v176",
  name: "A Lisa Malbec",
  varietal: "Malbec",
  winery: "Bodega Noemía",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: noemiaALisaMalbecPhoto,
},
{
  id: "v177",
  name: "J Alberto Malbec",
  varietal: "Malbec",
  winery: "Bodega Noemía",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: noemiaJAlbertoMalbecPhoto,
},
{
  id: "v178",
  name: "Noemía Malbec",
  varietal: "Malbec",
  winery: "Bodega Noemía",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto. Etiqueta insignia de la bodega, de alta cotización.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: noemiaMalbecPhoto,
},
{
  id: "v179",
  name: "Ferruccio Favretto 70 Años (Malbec y Cabernet Sauvignon)",
  varietal: "Malbec y Cabernet Sauvignon",
  winery: "Bodega Favretto",
  style: "Corte con estructura",
  description: "Corte de Malbec y Cabernet Sauvignon que combina la fruta madura y untuosidad del Malbec con la estructura y frescura herbácea del Cabernet. Tinto de cuerpo medio a alto y buena complejidad.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favretto70AniosPhoto,
},
{
  id: "v180",
  name: "Ferruccio Favretto Gran Malbec",
  varietal: "Malbec",
  winery: "Bodega Favretto",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoGranMalbecPhoto,
},
{
  id: "v181",
  name: "OIR Merlot",
  varietal: "Merlot",
  winery: "Bodega Favretto",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoOirMerlotPhoto,
},
{
  id: "v182",
  name: "OIR Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega Favretto",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoOirCabernetFrancPhoto,
},
{
  id: "v183",
  name: "OIR Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Bodega Favretto",
  style: "Fresco y cítrico",
  description: "Blanco de aromas frescos y herbáceos, con notas cítricas, hierba recién cortada y en ocasiones pomelo. En boca es seco, de acidez marcada y cuerpo liviano, ideal como aperitivo.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoOirSauvignonBlancPhoto,
},
{
  id: "v184",
  name: "OIR Syrah",
  varietal: "Syrah",
  winery: "Bodega Favretto",
  style: "Especiado y ahumado",
  description: "Tinto de fruta negra madura (moras, ciruela negra), con notas especiadas y a veces ahumadas. Cuerpo medio a alto, taninos firmes pero maduros.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoOirSyrahPhoto,
},
{
  id: "v185",
  name: "OIR Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Favretto",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: favrettoOirPinotNoirPhoto,
},
{
  id: "v186",
  name: "Flor del Prado Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Flor del Prado",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoPinotNoirPhoto,
},
{
  id: "v187",
  name: "Flor del Prado Chardonnay",
  varietal: "Chardonnay",
  winery: "Bodega Flor del Prado",
  style: "Untuoso y cítrico",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoChardonnayPhoto,
},
{
  id: "v188",
  name: "Flor del Prado Sauvignon Blanc",
  varietal: "Sauvignon Blanc",
  winery: "Bodega Flor del Prado",
  style: "Fresco y cítrico",
  description: "Blanco de aromas frescos y herbáceos, con notas cítricas, hierba recién cortada y en ocasiones pomelo. En boca es seco, de acidez marcada y cuerpo liviano, ideal como aperitivo.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoSauvignonBlancPhoto,
},
{
  id: "v189",
  name: "Flor del Prado Malbec Rosé",
  varietal: "Rosado",
  winery: "Bodega Flor del Prado",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoMalbecRosePhoto,
},
{
  id: "v190",
  name: "Flor del Prado Malbec",
  varietal: "Malbec",
  winery: "Bodega Flor del Prado",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoMalbecPhoto,
},
{
  id: "v191",
  name: "Flor del Prado Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega Flor del Prado",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: florDelPradoCabernetFrancPhoto,
},
{
  id: "v192",
  name: "Tormini Blanc de Blancs",
  varietal: "Blend de blancas",
  winery: "Bodega Bonomi y Bernal",
  style: "Corte fresco y floral",
  description: "Blanco de corte, elaborado a partir de más de una variedad blanca. Perfil fresco, con notas cítricas y florales, y buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bonomiYBernalTorminiBlancDeBlancsPhoto,
},
{
  id: "v193",
  name: "Verziere Malbec",
  varietal: "85% Malbec y 15% Merlot",
  winery: "Bodega Bonomi y Bernal",
  style: "Untuoso e intenso",
  description: "Verziere es un Malbec de producción limitada elaborado por Bodega Bonomi y Bernal en General Roca, Río Negro. Refleja la identidad del Alto Valle con fruta, frescura y equilibrio. Una parte se elabora con maceración carbónica parcial y se complementa con 15% de Merlot para aportar volumen y redondez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bonomiYBernalVerziereMalbecPhoto,
  aging: "Maceración carbónica parcial. 8 meses en barricas de roble francés.",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo violáceo intenso, brillante y de gran limpieza.",
  tastingNariz: "Aromas a fruta roja madura como ciruela y mora, con notas florales y un leve especiado.",
  tastingBoca: "Entrada amable, taninos pulidos, buena estructura y equilibrio. Final largo y persistente.",
},
{
  id: "v194",
  name: "Selvapiana Blend de Guarda",
  varietal: "Blend",
  winery: "Bodega Bonomi y Bernal",
  style: "Corte con complejidad",
  description: "Corte de varias variedades tintas pensado para la guarda, que combina la fruta y estructura de cada una, buscando equilibrio y complejidad. Cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: bonomiYBernalSelvapianaBlendDeGuardaPhoto,
},
{
  id: "v195",
  name: "Arrayán Gran Pinot",
  varietal: "Pinot Noir",
  winery: "Bodega Pujante Viñedos Patagónicos",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: pujanteArrayanGranPinotPhoto,
},
{
  id: "v196",
  name: "Arrayán Gran Malbec",
  varietal: "Malbec",
  winery: "Bodega Pujante Viñedos Patagónicos",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: pujanteArrayanGranMalbecPhoto,
},
{
  id: "v197",
  name: "Arrayán Malbec Burdeos Eco",
  varietal: "Malbec",
  winery: "Bodega Pujante Viñedos Patagónicos",
  style: "Untuoso e intenso, producción ecológica",
  description: "Malbec de producción ecológica, con el perfil típico de la variedad: color rojo violáceo intenso, aromas a ciruela madura y frutos rojos, taninos suaves y buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: pujanteArrayanMalbecBurdeosEcoPhoto,
},
{
  id: "v198",
  name: "Arrayán Cabernet Franc Malbec Burdeos Eco",
  varietal: "Cabernet Franc y Malbec",
  winery: "Bodega Pujante Viñedos Patagónicos",
  style: "Corte con complejidad, producción ecológica",
  description: "Corte de Cabernet Franc y Malbec de producción ecológica, que combina frescura herbácea y fruta madura. Tinto de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: pujanteArrayanCabernetFrancMalbecBurdeosEcoPhoto,
},
{
  id: "v199",
  name: "La Voja Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Dominio de Freneza",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: ferenezaLaVojaPinotNoirPhoto,
},
{
  id: "v200",
  name: "La Voja Chardonnay",
  varietal: "Chardonnay",
  winery: "Dominio de Freneza",
  style: "Untuoso y cítrico",
  description: "Blanco de cuerpo medio a alto, con aromas a fruta de pepita (manzana, pera) y cítricos, que puede sumar notas de manteca y vainilla si pasa por barrica. Untuoso en boca, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: ferenezaLaVojaChardonnayPhoto,
},
{
  id: "v201",
  name: "La Freneza Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Dominio de Freneza",
  style: "Delicado y elegante",
  description: "Tinto delicado y elegante, de color rubí claro, con aromas a frutos rojos (cereza, frambuesa), flores y notas terrosas. Cuerpo liviano, taninos suaves y acidez fresca.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: ferenezaLaFerenezaPinotNoirPhoto,
},
{
  id: "v202",
  name: "La Rufa Pinot Noir Rosé",
  varietal: "Rosado",
  winery: "Dominio de Freneza",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: ferenezaLaRufaPinotNoirRosePhoto,
},
{
  id: "v203",
  name: "Il Kavaliro",
  varietal: "Syrah",
  winery: "Dominio de Freneza",
  style: "Vino de autor",
  description: "Vino de autor de la bodega, de perfil de cuerpo medio a alto, elaborado con especial cuidado enológico.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: ferenezaIlKavaliroPhoto,
},
{
  id: "v204",
  name: "Gérôme Marteau Joven Malbec",
  varietal: "Malbec",
  winery: "Bodega Gérôme Marteau",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauJovenMalbecPhoto,
},
{
  id: "v205",
  name: "Fresca Rosé de Malbec",
  varietal: "Rosado",
  winery: "Bodega Gérôme Marteau",
  style: "Fresco y frutado",
  description: "Rosado fresco de color salmón o frambuesa pálido, con aromas a frutos rojos y flores. Liviano, seco y de acidez viva, ideal para tomar bien frío.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauRoseDeMalbecPhoto,
},
{
  id: "v206",
  name: "Fresca Torrontés Tardío",
  varietal: "Torrontés",
  winery: "Bodega Gérôme Marteau",
  style: "Dulce y floral",
  description: "Blanco de cosecha tardía elaborado con Torrontés, dulce y aromático, con notas florales y de fruta madura. Ideal para acompañar postres.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauTorrontesTardioPhoto,
},
{
  id: "v207",
  name: "Fresca Torrontés",
  varietal: "Torrontés",
  winery: "Bodega Gérôme Marteau",
  style: "Aromático y floral",
  description: "Blanco muy aromático, con notas florales intensas (jazmín, geranio) y de frutas frescas como durazno y uva moscatel. Sorprende por ser seco en boca pese a lo perfumado, con buena acidez.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauTorrontesPhoto,
},
{
  id: "v208",
  name: "Premium Malbec",
  varietal: "Malbec",
  winery: "Bodega Gérôme Marteau",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauPremiumMalbecPhoto,
},
{
  id: "v209",
  name: "Premium Merlot",
  varietal: "Merlot",
  winery: "Bodega Gérôme Marteau",
  style: "Suave y aterciopelado",
  description: "Tinto suave y aterciopelado, con aromas a ciruela, cereza y chocolate. Taninos redondeados y buena estructura, de perfil más amable que otros tintos de guarda.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauPremiumMerlotPhoto,
},
{
  id: "v210",
  name: "Gérôme Marteau Reserva Cabernet Franc",
  varietal: "Cabernet Franc",
  winery: "Bodega Gérôme Marteau",
  style: "Fresco y herbáceo",
  description: "Tinto de perfil más fresco y herbáceo que el Cabernet Sauvignon, con notas a frutos rojos, pimienta y un carácter vegetal elegante. Taninos suaves y acidez viva.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: geromeMarteauReservaCabernetFrancPhoto,
},
{
  id: "v211",
  name: "Gérôme Marteau Reserva Malbec",
  varietal: "Malbec",
  winery: "Bodega Gérôme Marteau",
  style: "Untuoso e intenso",
  description: "Variedad insignia de Argentina. Tinto de color rojo violáceo intenso, con aromas a ciruela madura, frutos rojos y negros, y notas especiadas. En boca es untuoso, de taninos suaves y buena acidez, con cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: geromeMarteauReservaMalbecPhoto,
},
{
  id: "v212",
  name: "Rebeca Blend de Terroirs",
  varietal: "Blend",
  winery: "Bodega Gérôme Marteau",
  style: "Corte con complejidad",
  description: "Corte que combina uvas de distintos terroirs de la bodega, buscando equilibrio y complejidad entre los distintos orígenes. Tinto de cuerpo medio a alto.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Alto Valle",
  image: geromeMarteauRebecaDeTerroirsPhoto,
},
{
  id: "v213",
  name: "Rivus Malbec Reserva",
  varietal: "Malbec",
  winery: "Bodega Rivus",
  style: "Complejo y estructurado",
  description: "Elaborado con uvas de alta calidad del Valle Medio, expresa el carácter del terroir patagónico. Añejado en barricas de roble francés y americano, logra complejidad, estructura y equilibrio. De producción orgánica y biodinámica, refleja el cuidado del suelo y la identidad regional. Certificación orgánica: Argencert / Ecocert.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: rivusMalbecReservaPhoto,
  vintage: "2012",
  aging: "Hasta 14 meses en barricas de roble francés y americano",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso, con reflejos violáceos o teja",
  tastingNariz: "Frutos negros maduros, notas especiadas y sutiles toques tostados del roble.",
  tastingBoca: "Taninos redondos y bien integrados, con buena estructura y final persistente",
},
{
  id: "v214",
  name: "Rivus Cabernet Sauvignon Reserva",
  varietal: "Cabernet Sauvignon",
  winery: "Bodega Rivus",
  style: "Equilibrado y persistente",
  description: "Elaborado bajo estrictas normas de producción orgánica y biodinámica, expresa el carácter único del terroir del sur argentino. Su cuidadosa crianza en madera aporta estructura, complejidad y equilibrio. Certificación orgánica: Argencert / Ecocert.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Reserva",
  image: rivusCabernetSauvignonReservaPhoto,
  vintage: "2008",
  aging: "En barricas de roble",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo rubí intenso, con reflejos violáceos o teja",
  tastingNariz: "Frutos negros y rojos maduros, notas especiadas y sutiles toques tostados del roble.",
  tastingBoca: "Taninos suaves y bien integrados, buen equilibrio entre fruta y madera, y final persistente.",
},
{
  id: "v215",
  name: "Rivus Pinot Noir",
  varietal: "Pinot Noir",
  winery: "Bodega Rivus",
  style: "Elegante y delicado",
  description: "Expresa el carácter de esta región fría del norte patagónico, con baja intensidad de color, perfil elegante y notas a frutas rojas. Proviene de un viñedo implantado en Darwin, con cosecha manual y fermentación en piletas de hormigón. Su elaboración busca resaltar la pureza de la variedad y las características del terruño.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Valle Medio",
  image: rivusPinotNoirPhoto,
  vintage: "2015",
  aging: "Sin paso por barrica",
  servingTemp: "14 – 16 °C",
  tastingVista: "Rojo teja o rubí brillante, de baja intensidad",
  tastingNariz: "Aromas a cerezas, guindas y frutos rojos, con sutiles toques complejos",
  tastingBoca: "Suave y delicado, de cuerpo medio-bajo, con taninos finos y equilibrada acidez",
},
{
  id: "v216",
  name: "Un Refugio Malbec Crianza",
  varietal: "Malbec",
  winery: "Bodega Un Refugio",
  style: "Suave y carnoso",
  description: "Un Refugio nace de un emprendimiento familiar en Gral. Conesa. Su viñedo de Malbec, implantado en 2012, expresa las singularidades del terruño patagónico. Las uvas se cosechan a mano y fermentan con levaduras indígenas en piletas de hormigón revestidas en epoxi, con una maceración de 2 a 3 semanas. El vino cría 4 meses en barricas de roble francés y luego reposa en botella en una cava subterránea.",
  availableAt: ALL_SHOP_NAMES,
  tag: "Mar",
  image: unRefugioMalbecPhoto,
  aging: "4 meses en barricas de roble francés",
  servingTemp: "16 – 18 °C",
  tastingVista: "Rojo bordó con matiz teja, de brillo bajo y alta intensidad",
  tastingNariz: "Aromas a moras y ciruelas maduras, con un sutil toque terroso ahumado",
  tastingBoca: "Suave y carnoso, con buen equilibrio, baja acidez y final persistente",
},
].sort((a, b) => {
  const priority = "Antigua Bodega Patagónica";
  const aPriority = a.winery === priority;
  const bPriority = b.winery === priority;
  if (aPriority && !bPriority) return -1;
  if (!aPriority && bPriority) return 1;
  return 0;
});

// Datos reales de contacto/ubicación; el resto de los campos son placeholders
// hasta confirmar catálogo, horarios y beneficios con cada comercio.
const SHOPS: Shop[] = [
  {
    id: "s1",
    name: "Vinoteca Vinopolitan",
    city: "Viedma",
    address: "Rivadavia 890",
    coordinates: "-40.8191012, -62.9852478",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s2",
    name: "Vinoteca Río Tinto",
    city: "Viedma",
    address: "San Martín 420",
    coordinates: "-40.8064210, -62.9956966",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s3",
    name: "Vinoteca Piquillín",
    city: "Viedma",
    address: "Colón 508",
    coordinates: "-40.8104261, -62.9925086",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s4",
    name: "Vinoteca Olivas y Sabores",
    city: "Viedma",
    address: "Moreno 973",
    coordinates: "-40.8091376, -63.0011012",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s5",
    name: "La Masía",
    city: "General Roca",
    address: "Tucumán 128",
    coordinates: "-39.02957951, -67.56655164",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 09:00-13:00 y 17:30-22:00 hs. Domingos 10:00-13:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s6",
    name: "Placeres Vinoteca",
    city: "General Roca",
    address: "Tucumán 662",
    coordinates: "-39.02867418, -67.57380969",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 09:00-13:00 y 17:30-22:00 hs. Domingos 10:30-13:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s7",
    name: "Santo Remedio",
    city: "General Roca",
    address: "Mendoza 1472",
    coordinates: "-39.02989273, -67.56401771",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 10:30-13:15 y 18:00-22:30 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s8",
    name: "Vinoteca Cavas",
    city: "Cipolletti",
    address: "Brentana 98",
    coordinates: "-38.9416717, -67.9900236",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours:
      "Lunes 18:30-22:30 hs. Martes a Jueves 10:30-13:30 y 18:30-22:30 hs. Viernes y Sábados 10:30-13:30 y 18:30-23:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s9",
    name: "Cepas",
    city: "Cipolletti",
    address: "Saenz Peña 410",
    coordinates: "-38.9379704, -67.9902365",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours:
      "Lunes 18:30-22:30 hs. Martes a Jueves 10:30-13:30 y 18:30-22:30 hs. Viernes y Sábados 10:30-13:30 y 18:30-23:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s10",
    name: "La Vinoteca",
    city: "Cipolletti",
    address: "Av. Alem 1325",
    coordinates: "-38.9389284, -67.9813893",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 10:00-14:00 y 17:00-21:30 hs. Domingos 10:00-13:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s11",
    name: "Tinto Vinería",
    city: "San Carlos de Bariloche",
    address: "Av. Juan Manuel de Rosas 437",
    coordinates: "-41.1324559, -71.3155805",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 10:00-13:00 y 14:00-20:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s12",
    name: "Acequia Casa de Vinos",
    city: "San Carlos de Bariloche",
    address: "Av. Exequiel Bustillo 13024 (L.2)",
    coordinates: "-41.1011127, -71.4452592",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Consultar horario",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s13",
    name: "Patagonia Vinos",
    city: "San Carlos de Bariloche",
    address: "Av. San Martín 586",
    coordinates: "-41.1345634, -71.3102300",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours:
      "Lunes, Miércoles a Sábados 10:00-14:00 y 17:00-22:00 hs. Martes 10:00-14:00 y 23:00-00:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s14",
    name: "Vientos del Sur",
    city: "Villa Regina",
    address: "San Lorenzo 839",
    coordinates: "-39.1044559, -67.0900195",
    description:
      "Descripción pendiente de confirmar con el comercio. Horario según una fuente de 2013, no confirmado que el local siga abierto.",
    hours: "Todos los días 10:00-01:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s15",
    name: "Rústica Vinoteca",
    city: "Las Grutas",
    address: "Dirección a confirmar",
    coordinates: "-40.8119157, -65.0928355",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours:
      "Miércoles a Martes 11:00-13:00 hs. Miércoles a Sábados y Lunes/Martes también 19:00-21:00 hs (19:00-21:30 vie/sáb). Domingos solo 11:00-13:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s16",
    name: "Vinoteca Alma",
    city: "El Bolsón",
    address: "Dirección a confirmar",
    coordinates: "-41.9613852, -71.5353478",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 10:00-13:00 y 16:30-20:30 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s17",
    name: "El Gran Tabacal",
    city: "General Conesa",
    address: "Dirección a confirmar",
    coordinates: "-40.1076505, -64.4518589",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s18",
    name: "Vinoteca La Pizca",
    city: "Choele Choel",
    address: "Dirección a confirmar",
    coordinates: "-39.2940185, -65.6563995",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 10:00-14:00 y 18:00-22:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s19",
    name: "Vinoteca Raíces",
    city: "Fernández Oro",
    address: "Dirección a confirmar",
    coordinates: "-38.953462, -67.9189225",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 18:00-23:00 hs. Domingos 12:00-14:00 hs.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s20",
    name: "Vinoteca Mal Arreado",
    city: "Dina Huapi",
    address: "Dirección a confirmar",
    coordinates: "-41.0736612, -71.1695871",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 18:00-21:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    // Sin logo: tarjetas y ficha muestran su nombre (ShopNameMark), no una foto.
    id: "s21",
    name: "Vinoteca Piscis",
    city: "Sierra Grande",
    address: "Dirección a confirmar",
    coordinates: "-41.608166, -65.3612843",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Lunes a Sábados 18:00-21:00 hs. Domingos cerrado.",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
  {
    id: "s22",
    name: "Vinoteca El Regio",
    city: "San Antonio Oeste",
    address: "Dirección a confirmar",
    coordinates: "-40.7285601, -64.9390216",
    description: "Descripción pendiente de confirmar con el comercio.",
    hours: "Horario a confirmar",
    openNow: false,
    wines: WINES.map((w) => w.name),
    benefit: "Beneficio a confirmar",
    distance: "Distancia a confirmar",
  },
].sort((a, b) => {
  const priority = "Vinoteca Olivas y Sabores";
  if (a.name === priority) return -1;
  if (b.name === priority) return 1;
  return 0;
});

const EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "BALC 2026",
    organizer: "Asociación Empresaria Hotelera Gastronómica de Bariloche",
    place: "Vinoteca Olivas y Sabores",
    when: "Hoy · 19:00",
    city: "San Carlos de Bariloche",
    benefit: "1 copa de regalo",
    timeframe: "hoy",
    endDate: "2026-10-12",
  },
  {
    id: "e2",
    title: "Experiencia Ruta del Vino Pinot Noir",
    organizer: "Antigua Bodega Patagónica",
    place: "Vinoteca Olivas y Sabores",
    when: "Sábado · 20:30",
    city: "Viedma",
    benefit: "10% OFF socios",
    timeframe: "finde",
    startDate: "2026-10-24",
    endDate: "2026-10-24",
  },
  {
    id: "e3",
    title: "Cata de Malbecs del Alto Valle",
    place: "Vinoteca Vinopolitan",
    when: "Hoy · 20:00",
    city: "Viedma",
    benefit: "1 copa de regalo",
    timeframe: "hoy",
  },
];

// Eventos que viven de forma permanente en "Todos los eventos" (Agenda) en
// vez de en el carrusel filtrado por chip de fecha.
const AGENDA_ALL_EVENTS_IDS = ["e1"];

// ---- Fechas de eventos: vencidos y chip de Agenda ----

// "AAAA-MM-DD" de una fecha en hora local.
function isoDay(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function addDays(d: Date, days: number): Date {
  const out = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  out.setDate(out.getDate() + days);
  return out;
}

// Vencido = ya pasó su último día. Sin endDate nunca vence.
function isEventOver(event: EventItem, now: Date): boolean {
  return !!event.endDate && event.endDate < isoDay(now);
}

// Eventos que siguen vigentes (Inicio y Agenda ocultan los vencidos).
function upcomingEvents(now: Date): EventItem[] {
  return EVENTS.filter((e) => !isEventOver(e, now));
}

// Chip de Agenda: con fecha real, "hoy" si hoy cae dentro del evento y
// "finde" si toca el sábado o domingo de esta semana; null = más adelante
// (va a "Todos los eventos"). Sin fecha, el timeframe fijo.
function eventTimeframe(event: EventItem, now: Date): EventTimeframe | null {
  if (!event.endDate) return event.timeframe;
  const start = event.startDate ?? event.endDate;
  const today = isoDay(now);
  if (start <= today && today <= event.endDate) return "hoy";
  const day = now.getDay(); // 0 = domingo
  const saturday = isoDay(addDays(now, day === 0 ? -1 : 6 - day));
  const sunday = isoDay(addDays(now, day === 0 ? 0 : 7 - day));
  if (start <= sunday && event.endDate >= saturday) return "finde";
  return null;
}

// ---- Helpers de auditoría (I4–I11) ----

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const openInMaps = (query: string) => {
  window.open(mapsUrl(query), "_blank", "noopener");
};

// Dirección para el "place" de un evento: primero vinoteca, luego bodega.
const addressForPlace = (place: string): string | null => {
  const shop = SHOPS.find((s) => s.name === place);
  if (shop) {
    if (!isPlaceholderText(shop.address)) return `${shop.address}, ${shop.city}`;
    return shop.coordinates || shop.city;
  }
  const winery = WINERIES.find((w) => w.name === place);
  if (winery && winery.address) return `${winery.address}, ${winery.city}`;
  return null;
};

// Eventos con tarjeta/ficha propias (BALC 2026, Olivas y Sabores): en vez del
// contenido genérico de evento, muestran su propio botón/ficha y un botón
// bordó con texto y acción particulares. Cualquier evento fuera de este mapa
// sigue usando la tarjeta y la pantalla de detalle genéricas.
type FeaturedEventConfig = {
  boton: string;
  ficha: string;
  buttonLabel: string;
  onButtonClick: (event: EventItem) => void;
};

const FEATURED_EVENTS: Record<string, FeaturedEventConfig> = {
  e1: {
    boton: botonBalc2026Photo,
    ficha: fichaBalc2026Photo,
    buttonLabel: "Quiero más info",
    onButtonClick: () =>
      window.open("https://barilochealacarta.com/", "_blank", "noopener"),
  },
  e2: {
    boton: botonOlivasSaboresEventoPhoto,
    ficha: fichaOlivasSaboresEventoPhoto,
    buttonLabel: "¡Quiero ir!",
    onButtonClick: (event) => {
      const address = addressForPlace(event.place);
      if (address) openInMaps(address);
    },
  },
  e3: {
    boton: tarjetaCataMalbecVinopolitanPhoto,
    ficha: fichaCataMalbecVinopolitanPhoto,
    buttonLabel: "Cómo llegar",
    onButtonClick: () =>
      window.open(
        "https://www.google.com/maps/search/?api=1&query=-40.8191635,-62.9852614",
        "_blank",
        "noopener"
      ),
  },
};

// Texto para comparar en búsquedas y filtros: sin mayúsculas, sin acentos ni
// diéresis y sin espacios al borde ("Calfulén" == "calfulen").
const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

// Campos con valor placeholder (dato no confirmado) que no deben mostrarse.
const isPlaceholderText = (value?: string) =>
  !value || /a confirmar|pendiente|no especificado/i.test(value);

const hasRealVarietal = (varietal?: string) =>
  !!varietal && varietal !== "No especificado";

// Subtítulo "Bodega · Varietal", sin el varietal cuando es placeholder.
const wineSubtitle = (wine: Wine) =>
  hasRealVarietal(wine.varietal)
    ? `${wine.winery} · ${wine.varietal}`
    : wine.winery;

const varietalOrDefault = (varietal: string | undefined, fallback: string) =>
  hasRealVarietal(varietal) ? (varietal as string) : fallback;

// Chip de filtro de un vino (un solo chip por vino). Agrupa los varietales que
// están escritos de distintas formas; el resto queda con su varietal tal cual.
// null = sin chip (varietal "No especificado"). No cambia ningún dato.
function varietalChip(wine: Wine): string | null {
  const v = wine.varietal;
  if (!hasRealVarietal(v)) return null;
  // Rosados: "Rosé", "Rosado", "Merlot Rosé", "vinificado en rosado", o el
  // nombre lo dice (Enclave Sur Rosado Dulce Natural, que además es corte,
  // va solo acá).
  if (/ros[eé]|rosado/i.test(v) || /ros[eé]|rosado|blush/i.test(wine.name)) return "Rosé";
  // Trina Blend de Malbec: corte de tres clones de Malbec, una sola uva.
  if (v === "Blend de Malbec") return "Malbec";
  if (/^naranjo\b/i.test(v)) return "Naranjo";
  // Cortes tintos y blancos: más de una uva, "Blend" o "Corte".
  if (/blend|corte|,|\sy\s|%/i.test(v)) return "Blend";
  return v;
}

// ---- Tipo de vino y "También te pueden gustar" ----

type WineType = "tinto" | "blanco" | "rosé" | "naranjo";

// Vinos cuyo tipo no se deduce del varietal, decididos a mano. null = sin
// tipo: se les sugieren vinos de su bodega y nunca se sugieren a otros vinos.
const WINE_TYPE_BY_ID: Record<string, WineType | null> = {
  v1: "blanco", // Mira Jovem – Pinot Salvaje (Sauvignon Blanc y Pinot Noir)
  v61: "blanco", // Aniello Soil Blanco de Pinot Noir
  v165: "blanco", // Moschini Dolzó Blanco Natural Dulce (No especificado)
  v166: "blanco", // Moschini Blanco (No especificado)
  v194: "tinto", // Selvapiana Blend de Guarda
  v212: "tinto", // Rebeca Blend de Terroirs
  v13: null, // UN Gran Corte Reserva (Blend)
  v92: null, // Old Vineyard Blend
  v114: null, // Punta de Riel Blend Estiba Única
  v145: null, // Tronelli Cosecha Tardía
};

const WHITE_GRAPES = [
  "Chardonnay",
  "Sauvignon Blanc",
  "Torrontés",
  "Semillón",
  "Riesling",
  "Gewürztraminer",
  "Sauvignon Gris",
];
const RED_GRAPES = [
  "Malbec",
  "Pinot Noir",
  "Merlot",
  "Cabernet Sauvignon",
  "Cabernet Franc",
  "Syrah",
  "Trousseau",
  "Petit Verdot",
];

// Tipo deducido del varietal (WINES no tiene un campo de tipo): rosado y
// naranjo según varietalChip; blanco/tinto si todas las uvas del varietal
// (o del corte) son blancas/tintas. null = no se puede deducir.
function wineType(wine: Wine): WineType | null {
  if (wine.id in WINE_TYPE_BY_ID) return WINE_TYPE_BY_ID[wine.id];
  const chip = varietalChip(wine);
  if (chip === "Rosé") return "rosé";
  if (chip === "Naranjo") return "naranjo";
  if (/^(Corte blanco|Blend de blancas)$/i.test(wine.varietal)) return "blanco";
  const grapes = wine.varietal
    .replace(/\d+%\s*/g, "")
    .replace(/^Blend de\s+/i, "")
    .replace(/\s+Blend$/i, "")
    .split(/,\s*|\s+y\s+/)
    .map((g) => g.trim())
    .filter(Boolean);
  if (grapes.length && grapes.every((g) => WHITE_GRAPES.includes(g))) return "blanco";
  if (grapes.length && grapes.every((g) => RED_GRAPES.includes(g))) return "tinto";
  return null;
}

// "También te pueden gustar" (WineDetail y WineOriginBlocks): 2 vinos del
// mismo tipo, primero de la misma bodega, después de la misma región, después
// del mismo varietal (chip); a igualdad, el orden de WINES. Un vino sin tipo
// recibe vinos de su bodega (de cualquier tipo).
const SIMILAR_WINES_COUNT = 2;

function similarWines(wine: Wine): Wine[] {
  const type = wineType(wine);
  if (type === null) {
    return WINES.filter(
      (w) => w.id !== wine.id && w.winery === wine.winery
    ).slice(0, SIMILAR_WINES_COUNT);
  }
  const regionOf = (w: Wine) =>
    WINERIES.find((x) => x.name === w.winery)?.region;
  const region = regionOf(wine);
  const chip = varietalChip(wine);
  const score = (w: Wine) =>
    (w.winery === wine.winery ? 4 : 0) +
    (region !== undefined && regionOf(w) === region ? 2 : 0) +
    (chip !== null && varietalChip(w) === chip ? 1 : 0);
  return WINES.filter((w) => w.id !== wine.id && wineType(w) === type)
    .map((w, i) => ({ w, i, s: score(w) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, SIMILAR_WINES_COUNT)
    .map((x) => x.w);
}

// ---- Recomendados de Home ----

const ANTIGUA_NAME = "Antigua Bodega Patagónica";
// Las 4 zonas de RUTA_ZONES distintas de la de Antigua Bodega Patagónica (alto-valle).
const OTHER_ZONES: RegionKey[] = [
  "cordillera",
  "valle-medio",
  "mar",
  "linea-sur",
];

// "Vinos recomendados" y "Vinos Cerca Tuyo" de Inicio ya no usan una selección
// calculada: son listas fijas de 8 tarjetas cada una (ver HOME_NEARBY_CARDS /
// HOME_RECOMMENDED_CARDS más abajo). HOME_NEARBY_WINES se conserva porque sigue
// alimentando la pantalla "Ver todas" (tab "nearby").

// ---- Geolocalización: distancia real y orden híbrido (Etapa 2) ----

type Coords = [number, number];

// WINERIES_DATA/SHOPS guardan las coordenadas como texto "lat, lng".
function parseCoords(value?: string): Coords | null {
  if (!value) return null;
  const parts = value.split(",").map((p) => parseFloat(p.trim()));
  if (parts.length !== 2 || parts.some((n) => Number.isNaN(n))) return null;
  return [parts[0], parts[1]];
}

function haversineDistanceKm(a: Coords, b: Coords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

// Texto de distancia: real si hay ubicación del usuario y coordenadas
// cargadas, si no el texto fijo que ya tenía el lugar (fallback intacto).
function distanceLabelFromCoords(
  coordsText: string | undefined,
  userCoords: Coords | null,
  fallback: string
): string {
  const c = parseCoords(coordsText);
  if (userCoords && c) return `${haversineDistanceKm(userCoords, c).toFixed(1)} km`;
  return fallback;
}

// Reordena bodegas por distancia real, dejando siempre a Antigua Bodega
// Patagónica primera (regla de negocio existente) y las que no tienen
// coordenadas al final (no se excluyen, solo quedan últimas). Sin ubicación
// del usuario, devuelve el orden curado original sin tocarlo.
function sortWineriesByDistance<T extends Winery>(
  items: T[],
  userCoords: Coords | null
): T[] {
  if (!userCoords) return items;
  const antigua = items.filter((w) => w.name === ANTIGUA_NAME);
  const rest = items.filter((w) => w.name !== ANTIGUA_NAME);
  const withDistance = rest.map((w) => {
    const c = parseCoords(w.addressCoordinates);
    return { w, dist: c ? haversineDistanceKm(userCoords, c) : Infinity };
  });
  withDistance.sort((a, b) => a.dist - b.dist);
  return [...antigua, ...withDistance.map((x) => x.w)];
}

// Mismo criterio que sortWineriesByDistance, pero para listas de vinos:
// resuelve la bodega de origen de cada vino (mismo patrón que ya usa el
// resto del código, WINERIES.find(w => w.name === wine.winery)) y ordena
// por la distancia de esa bodega.
function sortWinesByWineryDistance(
  wines: Wine[],
  userCoords: Coords | null
): Wine[] {
  if (!userCoords) return wines;
  const antiguaWines = wines.filter((w) => w.winery === ANTIGUA_NAME);
  const restWines = wines.filter((w) => w.winery !== ANTIGUA_NAME);
  const withDistance = restWines.map((wine) => {
    const winery = WINERIES.find((w) => w.name === wine.winery);
    const c = winery ? parseCoords(winery.addressCoordinates) : null;
    return { wine, dist: c ? haversineDistanceKm(userCoords, c) : Infinity };
  });
  withDistance.sort((a, b) => a.dist - b.dist);
  return [...antiguaWines, ...withDistance.map((x) => x.wine)];
}


// Subtítulo de una vinoteca en "Disponible en": suma la distancia real sin
// pisar el beneficio (son datos distintos, no se reemplazan entre sí).
function shopAvailabilitySubtitle(shop: Shop, userCoords: Coords | null): string {
  const distanceText = distanceLabelFromCoords(shop.coordinates, userCoords, "");
  const hasBenefit = !isPlaceholderText(shop.benefit);
  if (hasBenefit && distanceText) return `${shop.city} · ${shop.benefit} · ${distanceText}`;
  if (hasBenefit) return `${shop.city} · ${shop.benefit}`;
  if (distanceText) return `${shop.city} · ${distanceText}`;
  return shop.city;
}

// Orden por cercanía real al usuario, compartido por "Disponible en" (ficha
// de vino) y "Dónde conseguir sus vinos" (ficha de bodega): lo que no tiene
// coordenadas queda al final. Sin ubicación, devuelve el orden original.
function sortByUserDistance<T>(
  items: T[],
  getCoords: (item: T) => string | undefined,
  userCoords: Coords | null
): T[] {
  if (!userCoords) return items;
  const withDistance = items.map((item) => {
    const c = parseCoords(getCoords(item));
    return { item, dist: c ? haversineDistanceKm(userCoords, c) : Infinity };
  });
  withDistance.sort((a, b) => a.dist - b.dist);
  return withDistance.map((x) => x.item);
}

// Opciones de "Disponible en": las vinotecas del vino más su bodega
// productora si vende directo (ventaDirecta), todas ordenadas juntas por
// distancia real, sin la regla "Antigua primera" (no aplica acá). Sin
// ubicación del usuario, la bodega va primera y las vinotecas quedan en su
// orden original.
type AvailabilityOption =
  | { kind: "shop"; shop: Shop }
  | { kind: "winery"; winery: Winery };

function wineAvailabilityOptions(
  wine: Wine,
  userCoords: Coords | null
): AvailabilityOption[] {
  const shops: AvailabilityOption[] = wine.availableAt
    .map((name) => SHOPS.find((s) => s.name === name))
    .filter((s): s is Shop => Boolean(s))
    .map((shop) => ({ kind: "shop", shop }));
  const winery = WINERIES.find((w) => w.name === wine.winery);
  const options: AvailabilityOption[] = winery?.ventaDirecta
    ? [{ kind: "winery", winery }, ...shops]
    : shops;
  return sortByUserDistance(
    options,
    (o) => (o.kind === "shop" ? o.shop.coordinates : o.winery.addressCoordinates),
    userCoords
  );
}

function wineryDirectSaleSubtitle(winery: Winery, userCoords: Coords | null): string {
  const distanceText = distanceLabelFromCoords(winery.addressCoordinates, userCoords, "");
  const base = `Comprá directo en la bodega · ${winery.city}`;
  return distanceText ? `${base} · ${distanceText}` : base;
}

// Lista de "Disponible en" compartida por WineDetail y WineOriginBlocks.
function WineAvailabilityList({
  wine,
  userCoords,
  onOpenShop,
  onOpenWinery,
}: {
  wine: Wine;
  userCoords: Coords | null;
  onOpenShop: (id: string) => void;
  onOpenWinery: (name: string) => void;
}) {
  const options = wineAvailabilityOptions(wine, userCoords);
  if (options.length === 0) {
    return <div style={styles.placeText}>Sin distribución confirmada</div>;
  }
  return (
    <div style={styles.stack12}>
      {options.map((o) =>
        o.kind === "shop" ? (
          <ResultRow
            key={o.shop.id}
            title={o.shop.name}
            subtitle={shopAvailabilitySubtitle(o.shop, userCoords)}
            onClick={() => onOpenShop(o.shop.id)}
          />
        ) : (
          <ResultRow
            key={o.winery.id}
            title={o.winery.name}
            subtitle={wineryDirectSaleSubtitle(o.winery, userCoords)}
            onClick={() => onOpenWinery(o.winery.name)}
          />
        )
      )}
    </div>
  );
}

// Ciudades conocidas para el saludo de Inicio: todas las que ya aparecen en
// WINERIES_DATA/SHOPS, con coordenada de centro aproximada (geocodificada a
// nivel localidad; en 2 casos —Las Grutas y Valle Azul— el centro
// administrativo de Nominatim caía muy lejos del lugar real, así que se usó
// la coordenada exacta de un comercio/bodega ya cargado ahí). "greeting" es
// la forma corta para "¡Hola, X!" (ej. "Roca", "Bariloche"); el resto usa el
// mismo nombre que ya usa la app en city/addressCoordinates.
const KNOWN_CITIES: { name: string; greeting: string; coords: Coords }[] = [
  { name: "Viedma", greeting: "Viedma", coords: [-40.8084274, -62.994722] },
  { name: "General Roca", greeting: "Roca", coords: [-39.0268342, -67.5754674] },
  { name: "Cipolletti", greeting: "Cipo", coords: [-38.931342, -67.9905921] },
  {
    name: "San Carlos de Bariloche",
    greeting: "Bariloche",
    coords: [-41.1334781, -71.3101474],
  },
  { name: "Villa Regina", greeting: "Villa Regina", coords: [-39.0987435, -67.0852996] },
  { name: "Las Grutas", greeting: "Las Grutas", coords: [-40.8119157, -65.0928355] },
  { name: "El Bolsón", greeting: "Bolsón", coords: [-41.9649027, -71.5348197] },
  { name: "Allen", greeting: "Allen", coords: [-38.9795062, -67.8280092] },
  { name: "Barda del Medio", greeting: "Barda del Medio", coords: [-38.7256442, -68.1558658] },
  { name: "Cervantes", greeting: "Cervantes", coords: [-39.0540087, -67.3940797] },
  { name: "Choele Choel", greeting: "Choele", coords: [-39.2932355, -65.6615828] },
  {
    name: "Contralmirante Cordero",
    greeting: "Contralmirante Cordero",
    coords: [-38.7578252, -68.0997165],
  },
  { name: "Valle Azul", greeting: "Valle Azul", coords: [-39.1867759, -66.8734098] },
  { name: "Fernández Oro", greeting: "Fernández Oro", coords: [-38.9563161, -67.9212057] },
  { name: "Guardia Mitre", greeting: "Guardia Mitre", coords: [-40.425038, -63.6721943] },
  { name: "Ingeniero Huergo", greeting: "Huergo", coords: [-39.0694381, -67.2362915] },
  { name: "Luis Beltrán", greeting: "Beltrán", coords: [-39.3107313, -65.7635561] },
  { name: "Mainqué", greeting: "Mainqué", coords: [-39.0612216, -67.3101776] },
  { name: "Río Colorado", greeting: "Río Colorado", coords: [-38.9908428, -64.0957548] },
  { name: "San Antonio Oeste", greeting: "San Antonio", coords: [-40.7302125, -64.9389955] },
  { name: "San Javier", greeting: "San Javier", coords: [-40.7499219, -63.2670243] },
  // Resto de la provincia (Valle Medio, Línea Sur, costa y cordillera). "El
  // Cuy" es el pueblo real, distinto de "Valle Azul" de arriba.
  { name: "General Conesa", greeting: "Conesa", coords: [-40.1076505, -64.4518589] },
  { name: "Lamarque", greeting: "Lamarque", coords: [-39.4240795, -65.7014299] },
  { name: "Darwin", greeting: "Darwin", coords: [-39.2040404, -65.7400555] },
  { name: "Coronel Belisle", greeting: "Belisle", coords: [-39.1863818, -65.9541176] },
  { name: "Chimpay", greeting: "Chimpay", coords: [-39.164431, -66.1457519] },
  { name: "Chichinales", greeting: "Chichinales", coords: [-39.1148098, -66.9424288] },
  { name: "General Enrique Godoy", greeting: "Godoy", coords: [-39.0793017, -67.159883] },
  { name: "Dina Huapi", greeting: "Dina Huapi", coords: [-41.0736612, -71.1695871] },
  { name: "Pilcaniyeu", greeting: "Pilcaniyeu", coords: [-41.1226452, -70.7215709] },
  { name: "Comallo", greeting: "Comallo", coords: [-41.0318057, -70.2629206] },
  { name: "Ingeniero Jacobacci", greeting: "Jacobacci", coords: [-41.3305058, -69.552274] },
  { name: "Maquinchao", greeting: "Maquinchao", coords: [-41.2485581, -68.7019736] },
  { name: "Los Menucos", greeting: "Menucos", coords: [-40.8428, -68.0859] },
  { name: "Valcheta", greeting: "Valcheta", coords: [-40.6804699, -66.1628028] },
  { name: "Sierra Grande", greeting: "Sierra Grande", coords: [-41.608166, -65.3612843] },
  { name: "El Cuy", greeting: "El Cuy", coords: [-39.9265426, -68.3452125] },
];
const MAX_GREETING_CITY_DISTANCE_KM = 150;

// Saludo de Inicio: sin ubicación concedida (idle/denied/unavailable, ya
// colapsados a userCoords null) se queda igual que siempre. Con ubicación,
// busca la ciudad conocida más cercana por Haversine; si la más cercana
// queda a una distancia irrazonable, saludo genérico sin nombre de ciudad.
function homeGreeting(userCoords: Coords | null): string {
  if (!userCoords) return "¡Hola, Viedma!";
  const { city, distanceKm } = nearestKnownCity(userCoords);
  return distanceKm > MAX_GREETING_CITY_DISTANCE_KM
    ? "¡Hola!"
    : `¡Hola, ${city.greeting}!`;
}

// Ciudad conocida más cercana a unas coordenadas (saludo de Inicio y
// "Vinotecas recomendadas").
function nearestKnownCity(coords: Coords): {
  city: (typeof KNOWN_CITIES)[number];
  distanceKm: number;
} {
  let city = KNOWN_CITIES[0];
  let distanceKm = haversineDistanceKm(coords, city.coords);
  for (const candidate of KNOWN_CITIES.slice(1)) {
    const d = haversineDistanceKm(coords, candidate.coords);
    if (d < distanceKm) {
      city = candidate;
      distanceKm = d;
    }
  }
  return { city, distanceKm };
}

type UserLocationState =
  | { status: "idle" }
  | { status: "unavailable" }
  | { status: "denied" }
  | { status: "granted"; coords: Coords };

// Nunca bloquea: sin soporte, sin permiso o mientras no responde, el estado
// se queda en algo distinto de "granted" y todo lo que dependa de esto usa
// su fallback normal (ver distanceLabelFromCoords / sortWineriesByDistance).
function useUserLocation(): UserLocationState {
  const [state, setState] = useState<UserLocationState>({ status: "idle" });

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setState({ status: "unavailable" });
      return;
    }
    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let permissionStatus: PermissionStatus | undefined;

    // Solo un rechazo explícito del permiso pasa a "denied". Timeout o
    // posición no disponible (típico la primera vez en celular) reintentan,
    // así el saludo se actualiza solo sin refrescar.
    const request = () => {
      clearTimeout(retryTimer);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          setState({
            status: "granted",
            coords: [pos.coords.latitude, pos.coords.longitude],
          });
        },
        (err) => {
          if (cancelled) return;
          if (err.code === err.PERMISSION_DENIED) {
            setState({ status: "denied" });
          } else {
            retryTimer = setTimeout(request, 3000);
          }
        },
        { enableHighAccuracy: false, timeout: 10000 }
      );
    };

    request();

    // Si el permiso se concede más tarde (ej. desde la barra de direcciones),
    // se vuelve a pedir la posición.
    const onPermissionChange = () => {
      if (permissionStatus?.state === "granted") request();
    };
    navigator.permissions
      ?.query({ name: "geolocation" })
      .then((status) => {
        if (cancelled) return;
        permissionStatus = status;
        status.addEventListener("change", onPermissionChange);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      clearTimeout(retryTimer);
      permissionStatus?.removeEventListener("change", onPermissionChange);
    };
  }, []);

  return state;
}

// 5 bodegas: Antigua primera, luego la primera bodega (orden del array WINERIES)
// de cada una de las otras 4 zonas.
const HOME_RECOMMENDED_WINERIES: Winery[] = (() => {
  const antigua = WINERIES.find((w) => w.name === ANTIGUA_NAME);
  const rest = OTHER_ZONES.map((zone) =>
    WINERIES.find((w) => w.region === zone)
  ).filter((w): w is Winery => Boolean(w));
  return [...(antigua ? [antigua] : []), ...rest];
})();

// Chips de varietal de MapScreen. "Cerca mío" no es un varietal real: es el
// filtro por defecto. (También los usa la lista "Ver todas" -> tab "nearby".)
const VARIETAL_CHIPS = [
  "Cerca mío",
  "Pinot Noir",
  "Merlot",
  "Malbec",
  "Blend",
  "Rosé",
  "Chardonnay",
];

// ~20 vinos para la pantalla "Ver todas" (tab "nearby"): los que tienen alguno
// de los 6 varietales de VARIETAL_CHIPS (sin contar "Cerca mío"). Primero los de
// Antigua (hasta 3, regla de negocio "Antigua siempre primera"), luego
// round-robin por esos mismos 6 varietales en orden del array WINES
// (determinístico) hasta completar 20.
const HOME_NEARBY_WINE_VARIETALS = VARIETAL_CHIPS.slice(1);

const HOME_NEARBY_WINES: Wine[] = (() => {
  const eligible = WINES.filter((w) =>
    HOME_NEARBY_WINE_VARIETALS.includes(w.varietal)
  );
  const antiguaWines = eligible
    .filter((w) => w.winery === ANTIGUA_NAME)
    .slice(0, 3);

  const restByVarietal: Record<string, Wine[]> = {};
  HOME_NEARBY_WINE_VARIETALS.forEach((v) => {
    restByVarietal[v] = eligible.filter(
      (w) => w.varietal === v && w.winery !== ANTIGUA_NAME
    );
  });

  const picked: Wine[] = [];
  const cursor: Record<string, number> = {};
  HOME_NEARBY_WINE_VARIETALS.forEach((v) => {
    cursor[v] = 0;
  });

  const target = 20 - antiguaWines.length;
  while (picked.length < target) {
    let progressed = false;
    for (const v of HOME_NEARBY_WINE_VARIETALS) {
      if (picked.length >= target) break;
      const next = restByVarietal[v][cursor[v]];
      if (next) {
        picked.push(next);
        cursor[v] += 1;
        progressed = true;
      }
    }
    if (!progressed) break;
  }

  return [...antiguaWines, ...picked];
})();

// ---- Recorrido de Ruta del Vino ----
// Vinos elegidos a mano, en orden: salen en Inicio (HOME_HERO_WINES) y encabezan el recorrido de su región; el resto
// se completa con un vino por bodega (ver JOURNEY).
const HOME_PICKS = [
  "v16", "v9", "v2", "v1", "v39", "v28", "v6", "v44",
  "v11", "v10", "v75", "v3", "v7", "v5", "v19", "v43",
];

type JourneyStop = {
  region: RegionKey;
  title: string;
  color: string;
  ink: string;
  wines: Wine[];
  wineCount: number;
  wineryCount: number;
};

const JOURNEY_WINES_PER_STOP = 8;

const JOURNEY: JourneyStop[] = (
  [
    { region: "cordillera", color: "#7a4a80", ink: "#fff" },
    { region: "alto-valle", color: "#3f7029", ink: "#fff" },
    { region: "valle-medio", color: "#9dbb55", ink: "#1f2a0c" },
    { region: "linea-sur", color: "#e8ab48", ink: "#2e1c02" },
    { region: "mar", color: "#17678a", ink: "#fff" },
  ] as Array<Pick<JourneyStop, "region" | "color" | "ink">>
).map((stop) => {
  const wineries = WINERIES.filter((w) => w.region === stop.region);
  const names = new Set(wineries.map((w) => w.name));
  const wines = WINES.filter((w) => names.has(w.winery));
  const picks = HOME_PICKS.map((id) => wines.find((w) => w.id === id)).filter(
    (w): w is Wine => Boolean(w)
  );
  // Antigua siempre primera (regla de negocio) donde está.
  picks.sort(
    (a, b) => Number(b.winery === ANTIGUA_NAME) - Number(a.winery === ANTIGUA_NAME)
  );
  const chosen: Wine[] = [];
  const add = (list: Wine[], onePerWinery: boolean) =>
    list.forEach((w) => {
      if (chosen.length >= JOURNEY_WINES_PER_STOP || chosen.includes(w)) return;
      if (onePerWinery && chosen.some((c) => c.winery === w.winery)) return;
      chosen.push(w);
    });
  add(picks, true);
  add(wines, true);
  add(picks, false);
  add(wines, false);
  return {
    ...stop,
    title: REGION_META[stop.region].title,
    wines: chosen,
    wineCount: wines.length,
    wineryCount: wineries.length,
  };
});

// ---- Color de cada vino, según su uva ----
type WineColor = { bg: string; word: string; ink: string };
const DARK_INK = "#1c1013";
const GRAPE_COLORS: Record<string, WineColor> = {
  Malbec: { bg: "#d42845", word: "#ffb3b3", ink: "#fff" },
  "Pinot Noir": { bg: "#74bfe0", word: "#d9f1fb", ink: DARK_INK },
  Merlot: { bg: "#7a4a9c", word: "#d6b6ea", ink: "#fff" },
  "Cabernet Sauvignon": { bg: "#1d6b52", word: "#93d3b8", ink: "#fff" },
  "Cabernet Franc": { bg: "#f08a45", word: "#ffd9b5", ink: DARK_INK },
  Syrah: { bg: "#3f45a3", word: "#b9bdf7", ink: "#fff" },
  Trousseau: { bg: "#f29bb0", word: "#ffdbe3", ink: DARK_INK },
  "Petit Verdot": { bg: "#2c5d8f", word: "#a9cdf0", ink: "#fff" },
  Blend: { bg: "#e2a23c", word: "#ffe3a8", ink: DARK_INK },
  Rosé: { bg: "#ffc7ba", word: "#ff927f", ink: DARK_INK },
  Naranjo: { bg: "#f7a24b", word: "#ffdcae", ink: DARK_INK },
  Chardonnay: { bg: "#f2d04e", word: "#fff1b0", ink: DARK_INK },
  "Sauvignon Blanc": { bg: "#b9d65a", word: "#e9f5bd", ink: DARK_INK },
  "Sauvignon Gris": { bg: "#a9c3b0", word: "#dbeade", ink: DARK_INK },
  Torrontés: { bg: "#f6bd55", word: "#ffe7b5", ink: DARK_INK },
  Semillón: { bg: "#8fd6c2", word: "#d5f4ea", ink: DARK_INK },
  Riesling: { bg: "#8cc9d9", word: "#d6f0f6", ink: DARK_INK },
  Gewürztraminer: { bg: "#d9a5e0", word: "#f3dcf6", ink: DARK_INK },
};

function wineColor(wine: Wine): WineColor {
  const byGrape = GRAPE_COLORS[varietalChip(wine) ?? ""];
  if (byGrape) return byGrape;
  const type = wineType(wine);
  if (type === "blanco") return GRAPE_COLORS.Chardonnay;
  if (type === "rosé") return GRAPE_COLORS["Rosé"];
  if (type === "naranjo") return GRAPE_COLORS.Naranjo;
  return GRAPE_COLORS.Blend;
}

// La uva en letras enormes detrás de la botella, cortada en renglones.
const GRAPE_WORD_LINES: Record<string, string[]> = {
  Malbec: ["Mal", "bec"],
  Merlot: ["Mer", "lot"],
  Chardonnay: ["Chardon", "nay"],
  Trousseau: ["Trous", "seau"],
  Torrontés: ["Torron", "tés"],
  Semillón: ["Semi", "llón"],
  Riesling: ["Ries", "ling"],
  Naranjo: ["Naran", "jo"],
  Gewürztraminer: ["Gewürz", "traminer"],
};

function grapeWord(wine: Wine): { lines: string[]; fontSize: number } {
  const type = wineType(wine);
  const chip =
    varietalChip(wine) ??
    (type ? type.charAt(0).toUpperCase() + type.slice(1) : "Vino");
  const word = chip.length > 20 ? "Blend" : chip;
  const lines = GRAPE_WORD_LINES[word] ?? word.split(" ");
  const longest = Math.max(...lines.map((l) => l.length));
  return { lines, fontSize: Math.min(124, Math.round(270 / (longest * 0.54))) };
}

function GlobalStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      html, body, #root {
        margin: 0;
        min-height: 100%;
        background: ${theme.bgTop};
      }

      body {
        font-family: "Inter", sans-serif;
      }

      button, input {
        font-family: "Inter", sans-serif;
      }

      ::selection { background: ${theme.wine}; color: #fff; }

      input { caret-color: ${theme.wine}; }
      /* 16px: con menos, iPhone hace zoom solo al tocar el campo. */
      input { font-size: 16px !important; }
      input::placeholder { color: ${theme.subtext}; opacity: 1; }

      :focus-visible {
        outline: 2px solid ${theme.wine};
        outline-offset: 2px;
      }

      /* Respuesta al toque en todo lo que se puede tocar. */
      button, [role="button"] {
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
        transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
      }
      button:active, [role="button"]:active { transform: scale(0.98); }
      [role="button"]:has(button:active) { transform: none; }

      /* Celular: la app ocupa toda la pantalla. Pantallas más grandes: marco
         centrado con aire alrededor. */
      .app-page {
        min-height: 100vh;
        min-height: 100dvh;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        overflow: hidden;
        background: ${theme.bgTop};
      }
      .app-frame {
        width: 100%;
        height: 100vh;
        height: 100dvh;
        display: flex;
        flex-direction: column;
        position: relative;
        overflow: hidden;
        background: ${theme.paper};
      }
      @media (min-width: 560px) {
        .app-page { padding: 24px; background: #efe8df; }
        .app-frame {
          max-width: 430px;
          height: calc(100vh - 48px);
          height: calc(100dvh - 48px);
          max-height: 900px;
          border-radius: 32px;
          box-shadow: 0 24px 80px rgba(61, 23, 35, 0.16);
        }
      }

      .nav-icon, .nav-icon span { display: flex; height: 20px; align-items: center; }

      @media (max-width: 345px) { nav button > span:last-child { font-size: 10px !important; letter-spacing: -0.4px !important; } }

      /* Los carruseles se deslizan con el dedo: sin barra a la vista. */
      .no-scrollbar { scrollbar-width: none; }
      .no-scrollbar::-webkit-scrollbar { display: none; }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-delay: 0ms !important;
          transition-duration: 0.01ms !important;
        }
      }

      /* La botella entra una vez al abrir la ficha. */
      @keyframes bottleIn {
        from { transform: translateY(70px) rotate(16deg); opacity: 0; }
        to { transform: rotate(9deg); opacity: 1; }
      }
      .ficha-bottle { animation: bottleIn 520ms cubic-bezier(0.23, 1, 0.32, 1) both; }

      @keyframes splashLogoEntrance {
        0% { opacity: 0; transform: scale(0.88); }
        100% { opacity: 1; transform: scale(1); }
      }

      @keyframes splashShimmer {
        0% { background-position: -120% 0; }
        100% { background-position: 220% 0; }
      }

      ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }

      ::-webkit-scrollbar-thumb {
        background: #D9D1C8;
        border-radius: 999px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }
    `}</style>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabKey>("home");
  const [detailStack, setDetailStack] = useState<DetailEntry[]>([]);
  const detail: DetailState = detailStack[detailStack.length - 1] ?? null;
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    { id: "v1", name: "Mira Jovem – Pinot Salvaje", kind: "wine" },
    { id: "w1", name: "Bodega Miras", city: "Mainqué", kind: "winery" },
    { id: "w4", name: "Bodega Videla Dorna", city: "Luis Beltrán", kind: "winery" },
    { id: "w5", name: "Wapisa", city: "San Javier", kind: "winery" },
    { id: "w6", name: "Finca Fraschetti", city: "El Bolsón", kind: "winery" },
    { id: "w13", name: "Ribera del Cuarzo", city: "Valle Azul", kind: "winery" },
    { id: "e1", name: "BALC 2026", kind: "event" },
  ]);
  const [search, setSearch] = useState("");
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [ageGate, setAgeGate] = useState<"checking" | "ask" | "denied" | "ok">(
    "checking"
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const userLocation = useUserLocation();
  const userCoords = userLocation.status === "granted" ? userLocation.coords : null;

  const scrollRef = useRef<HTMLDivElement>(null);
  // Contenedor con scroll propio del detalle (vino/bodega/vinoteca/evento),
  // separado de scrollRef (que ahora se queda montado, oculto, mientras hay
  // un detalle abierto encima — ver PASO 0 de auditoria-volver-app.txt).
  const detailScrollRef = useRef<HTMLDivElement>(null);
  const scrollPositions = useRef<number[]>([]);
  const prevStackLen = useRef(0);
  // Scroll de Home guardado al salir por un acceso directo (actividad,
  // "Ver todo"/"Ver todas") para restaurarlo al volver con "Volver".
  const homeScrollPosition = useRef(0);
  const restoringHomeScroll = useRef(false);
  const [cameFromHomeShortcut, setCameFromHomeShortcut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashFading(true), 1500);
    const hideTimer = setTimeout(() => setShowSplash(false), 1800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    setAgeGate(
      localStorage.getItem("vrn_age_verified") === "true" ? "ok" : "ask"
    );
  }, []);

  const confirmAge = () => {
    localStorage.setItem("vrn_age_verified", "true");
    setAgeGate("ok");
  };
  const denyAge = () => setAgeGate("denied");
  const retryAgeGate = () => setAgeGate("ask");

  useLayoutEffect(() => {
    const el = detail ? detailScrollRef.current : scrollRef.current;
    if (!el) return;
    const len = detailStack.length;
    const wentBack = len < prevStackLen.current;
    prevStackLen.current = len;
    if (restoringHomeScroll.current) {
      el.scrollTop = homeScrollPosition.current;
      restoringHomeScroll.current = false;
    } else {
      el.scrollTop = wentBack ? scrollPositions.current[len] ?? 0 : 0;
    }
  }, [detailStack, tab]);

  const pushDetail = (entry: DetailEntry) =>
    setDetailStack((stack) => {
      const activeEl = detail ? detailScrollRef.current : scrollRef.current;
      if (activeEl) {
        scrollPositions.current[stack.length] = activeEl.scrollTop;
      }
      return [...stack, entry];
    });
  const openWine = (id: string, fromShop?: boolean) =>
    pushDetail({ kind: "wine", id, fromShop });
  const openWinery = (id: string) => pushDetail({ kind: "winery", id });
  const openShop = (id: string) => pushDetail({ kind: "shop", id });
  const openEvent = (id: string) => pushDetail({ kind: "event", id });
  const closeDetail = () => setDetailStack((stack) => stack.slice(0, -1));
  // El botón ☰ ya no se renderiza (headers sin menú ni ícono de perfil);
  // se deja este no-op para no tocar las firmas de onMenuClick que todavía
  // se pasan por Header/PhotoHeader y las pantallas intermedias.
  const toggleMenu = () => {};

  const goToTab = (nextTab: TabKey) => {
    setDetailStack([]);
    setCameFromHomeShortcut(false);
    setTab(nextTab);
  };

  // Accesos directos desde Home (actividad puntual vía openEvent aparte, y
  // "Ver todo"/"Ver todas" de Agenda/Bodegas/Vinos Cerca Tuyo/Vinos
  // recomendados) que van a un tab entero, no a un detalle: guardan el
  // scroll de Home para poder restaurarlo con backToHome().
  const goHomeShortcut = (nextTab: TabKey) => {
    homeScrollPosition.current = scrollRef.current?.scrollTop ?? 0;
    setCameFromHomeShortcut(true);
    setDetailStack([]);
    setTab(nextTab);
  };

  const backToHome = () => {
    restoringHomeScroll.current = true;
    goToTab("home");
  };

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const toggleFavorite = (item: FavoriteItem) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === item.id)
        ? prev.filter((f) => f.id !== item.id)
        : [...prev, item]
    );
  };

  const addToCart = (wine: Wine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.wine.id === wine.id);
      if (existing) {
        return prev.map((item) =>
          item.wine.id === wine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { wine, quantity: 1 }];
    });
  };

  const removeFromCart = (wineId: string) => {
    setCart((prev) => prev.filter((item) => item.wine.id !== wineId));
  };

  const updateQuantity = (wineId: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.wine.id === wineId
          ? { ...item, quantity: Math.max(1, qty) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const detailView = useMemo(() => {
    const current = detailStack[detailStack.length - 1];
    if (!current) return null;
    if (current.kind === "wine")
      return WINES.find((x) => x.id === current.id);
    if (current.kind === "winery")
      return WINERIES.find((x) => x.id === current.id);
    if (current.kind === "event")
      return EVENTS.find((x) => x.id === current.id);
    return SHOPS.find((x) => x.id === current.id);
  }, [detailStack]);

  const results = useMemo(() => {
    const q = normalizeText(search);

    // Solo se compara contra: nombre de vino, bodega y varietal; nombre,
    // vinos y ciudad de la bodega; nombre y ciudad de la vinoteca. NO contra
    // descripciones largas, región ni el catálogo completo de la vinoteca
    // (evita falsos positivos tipo "Chacra" por texto de descripción).
    // Sin distinguir mayúsculas ni acentos (normalizeText).
    const wines = WINES.filter((w) =>
      normalizeText([w.name, w.winery, w.varietal].join(" ")).includes(q)
    );

    const wineries = WINERIES.filter((w) =>
      normalizeText([w.name, ...w.wines, w.city].join(" ")).includes(q)
    );

    const shops = SHOPS.filter((s) =>
      normalizeText([s.name, s.city].join(" ")).includes(q)
    );

    return {
      wines: q ? wines : WINES,
      wineries: q ? wineries : WINERIES,
      shops: q ? shops : SHOPS,
    };
  }, [search]);

  if (showSplash) {
    return (
      <>
        <GlobalStyles />
        <div
          style={{
            ...styles.splashPage,
            opacity: splashFading ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        >
          <div style={styles.splashLogoEntranceWrap}>
            <div style={styles.splashLogoWrap}>
              <img
                src={logoAppPhoto}
                alt="Vinos Río Negro — De la Cordillera al Mar"
                style={styles.splashLogo}
              />
              <div style={styles.splashShimmerOverlay} />
            </div>
          </div>
        </div>
      </>
    );
  }
  if (ageGate !== "ok") {
    return (
      <>
        <GlobalStyles />
        <div style={styles.ageGatePage}>
          {ageGate === "ask" && (
            <div style={styles.ageGateCard}>
              <img
                src={logoAppPhoto}
                alt="Vinos Río Negro — De la Cordillera al Mar"
                style={styles.ageGateLogo}
              />
              <p style={styles.ageGateQuestion}>¿Sos mayor de 18 años?</p>
              <button style={styles.ageGateYes} onClick={confirmAge}>
                Sí, soy mayor
              </button>
              <button style={styles.ageGateNo} onClick={denyAge}>
                No
              </button>
            </div>
          )}
          {ageGate === "denied" && (
            <div style={styles.ageGateCard}>
              <p style={styles.ageGateQuestion}>
                Esta app es solo para mayores de 18 años.
              </p>
              <button style={styles.primaryButton} onClick={retryAgeGate}>
                Volver a intentar
              </button>
            </div>
          )}
        </div>
      </>
    );
  }
  return (
    <>
      <GlobalStyles />
      <div className="app-page">
        <div className="app-frame">
         {!detail && tab === "search" && (
  <Header
    currentTab={tab}
    onMenuClick={toggleMenu}
    onProfile={() => goToTab("profile")}
  />
)}

     {/* Pantallas de tab: se quedan siempre montadas mientras siguen siendo
         el tab activo (solo se ocultan con display:none al abrir un
         detalle encima), para que no pierdan su estado interno de
         navegación (filtro de región, varietal, tab/caja de Tienda, etc.)
         al volver — ver auditoria-volver-app.txt. Solo se desmontan de
         verdad al cambiar de tab con goToTab. */}
     <div style={{ display: detail ? "none" : "contents" }}>
     {tab === "agenda" ? (
       <AgendaScreen
         onMenuClick={toggleMenu}
         onProfile={() => goToTab("profile")}
         showBackToHome={cameFromHomeShortcut}
         onBackToHome={backToHome}
         toggleFavorite={toggleFavorite}
         isFavorite={isFavorite}
       />
     ) : tab === "shop" ? (
       <ShopScreen
         onOpenWine={(id) => openWine(id, true)}
         onOpenWinery={(name) => {
           const found = WINERIES.find((w) => w.name === name);
           if (found) openWinery(found.id);
         }}
         onMenuClick={toggleMenu}
         onProfile={() => goToTab("profile")}
         cart={cart}
         addToCart={addToCart}
         removeFromCart={removeFromCart}
         updateQuantity={updateQuantity}
         clearCart={clearCart}
         toggleFavorite={toggleFavorite}
         isFavorite={isFavorite}
       />
     ) : (
     <Screen
       ref={scrollRef}
       header={
         tab in PHOTO_HEADER_CONFIG ? (
           <PhotoHeader
             {...PHOTO_HEADER_CONFIG[tab as keyof typeof PHOTO_HEADER_CONFIG]}
             onMenuClick={toggleMenu}
             onProfile={() => goToTab("profile")}
           />
         ) : undefined
       }
     >
            {tab === "home" ? (
              <HomeScreen
                onOpenWinery={openWinery}
                onOpenShop={openShop}
                onOpenEvent={openEvent}
                onOpenWine={openWine}
                onSetTab={goToTab}
                onSetTabFromHome={goHomeShortcut}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                search={search}
                setSearch={setSearch}
                userCoords={userCoords}
              />
            ) : tab === "map" ? (
              <MapScreen
                onOpenWine={openWine}
                onSetTab={goToTab}
                userCoords={userCoords}
              />
            ) : tab === "search" ? (
              <SearchScreen
                search={search}
                setSearch={setSearch}
                results={results}
                onOpenWine={openWine}
                onOpenWinery={openWinery}
                onOpenShop={openShop}
              />
            ) : tab === "bodegas" ? (
              <RegionsScreen
                onOpenWine={openWine}
                onOpenWinery={openWinery}
                showBackToHome={cameFromHomeShortcut}
                onBackToHome={backToHome}
              />
            ) : tab === "winelist" ? (
              <WineListScreen
                onOpenWine={openWine}
                onSetTab={goToTab}
                onBack={backToHome}
                search={search}
                setSearch={setSearch}
              />
            ) : tab === "nearby" ? (
              <WineListScreen
                onOpenWine={openWine}
                onSetTab={goToTab}
                onBack={backToHome}
                wines={sortWinesByWineryDistance(HOME_NEARBY_WINES, userCoords)}
                search={search}
                setSearch={setSearch}
              />
            ) : tab === "vinotecas" ? (
              <ShopListScreen
                onOpenShop={openShop}
                showBackToHome={cameFromHomeShortcut}
                onBackToHome={backToHome}
                userCoords={userCoords}
              />
            ) : (
              <ProfileScreen
                favorites={favorites}
                onOpenWine={openWine}
                onOpenWinery={openWinery}
                onOpenShop={openShop}
                onOpenEvent={openEvent}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            )}
     </Screen>
     )}
     </div>

          {detail && detailView && (
            <Screen
              ref={detailScrollRef}
              header={
                detail.kind === "event" &&
                !FEATURED_EVENTS[(detailView as EventItem).id] ? (
                  <PhotoHeader
                    imageUrl={eventHeaderImage((detailView as EventItem).place)}
                    title={(detailView as EventItem).title}
                    subtitle={`${(detailView as EventItem).place} · ${
                      (detailView as EventItem).city
                    }`}
                    onMenuClick={toggleMenu}
                    onProfile={() => goToTab("profile")}
                  />
                ) : undefined
              }
            >
              {detail.kind === "wine" ? (
                <WineDetail
                  wine={detailView as Wine}
                  onBack={closeDetail}
                  onOpenShop={openShop}
                  onOpenWinery={(name) => {
                    const found = WINERIES.find((w) => w.name === name);
                    if (found) openWinery(found.id);
                  }}
                  onOpenWine={(name) => {
                    const found = WINES.find((w) => w.name === name);
                    if (found) openWine(found.id);
                  }}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  fromShop={detail.fromShop}
                  onAddToCart={addToCart}
                  userCoords={userCoords}
                />
              ) : detail.kind === "winery" ? (
                <WineryDetail
                  winery={detailView as Winery}
                  onOpenWine={(name) => {
                    const found = WINES.find((w) => w.name === name);
                    if (found) openWine(found.id);
                  }}
                  onOpenShop={(name) => {
                    const found = SHOPS.find((s) => s.name === name);
                    if (found) openShop(found.id);
                  }}
                  onBack={closeDetail}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  userCoords={userCoords}
                />
              ) : detail.kind === "event" ? (
                <EventDetailScreen
                  event={detailView as EventItem}
                  onBack={closeDetail}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              ) : (
                <ShopDetail
                  shop={detailView as Shop}
                  onBack={closeDetail}
                  onOpenWine={(name) => {
                    const found = WINES.find((w) => w.name === name);
                    if (found) openWine(found.id);
                  }}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  userCoords={userCoords}
                />
              )}
            </Screen>
          )}

          {!detail && <BottomNav tab={tab} setTab={goToTab} />}
        </div>
      </div>
    </>
  );
}
const SHOP_TABS = ["Cajas Experiencia", "Vinos", "Cursos"] as const;

const SHOP_VARIETAL_BANNERS: Array<{
  label: string;
  varietal: string;
}> = [
  { label: "Pinot Noir", varietal: "Pinot Noir" },
  { label: "Malbec", varietal: "Malbec" },
  { label: "Merlot", varietal: "Merlot" },
  { label: "Cabernet", varietal: "Cabernet Sauvignon" },
];

type ExperienceWine = {
  id: string;
  name: string;
  cardImage: string;
  fichaImage: string;
  // Nombre exacto en WINERIES_DATA de la bodega real de este vino, para el
  // bloque "Bodega de origen" de su ficha.
  winery: string;
  // Id real en WINES de este vino, para el mapeo centralizado WINE_FICHA_BY_ID
  // (ver fichas-nuevas-en-wine-detail.txt) que usa también WineDetail.
  wineId: string;
};

const PINOT_EXPERIENCE_WINES: ExperienceWine[] = [
  {
    id: "cordillera-debernardi",
    name: "Familia De Bernardi",
    cardImage: botonDeBernardiPn,
    fichaImage: fichaDeBernardiPn,
    winery: "Familia De Bernardi",
    wineId: "v39",
  },
  {
    id: "altovalle-chacrabarda",
    name: "Chacra Barda",
    cardImage: botonBardaPn,
    fichaImage: fichaBodegaChacraBardaPn,
    winery: "Bodega Chacra",
    wineId: "v175",
  },
  {
    id: "altovalle-bellacomalcriado",
    name: "Bellaco Malcriado",
    cardImage: botonBellacoMalcriadoPn,
    fichaImage: experienciaPinotAltovalleBellacomalcriadoFichaPhoto,
    winery: "Antigua Bodega Patagónica",
    wineId: "v16",
  },
  {
    id: "vallemedio-calfulen",
    name: "Calfulén",
    cardImage: botonCalfulenPnReserva,
    fichaImage: experienciaPinotVallemedioCalfulenFichaPhoto,
    winery: "Bodega Videla Dorna",
    wineId: "v5",
  },
  {
    id: "estepa-araucana",
    name: "Araucana",
    cardImage: botonAraucanaPn,
    fichaImage: experienciaPinotEstepaAraucanaFichaPhoto,
    winery: "Ribera del Cuarzo",
    wineId: "v44",
  },
  {
    id: "mar-wapisa",
    name: "Wapisa",
    cardImage: botonWapisaPn,
    fichaImage: fichaWapisaPn,
    winery: "Wapisa",
    wineId: "v6",
  },
];

// Región de cada vino según el logo que trae su botón/ficha: Agrestis y
// Verziere → Alto Valle, Enclave Sur y Trina → Valle Medio, Don Amaro →
// Mar, Clásico (Ribera del Cuarzo) → Estepa. La bodega "Bodega Agrestis"
// existe como bodega propia en WINERIES_DATA (w20, con "Agrestis Malbec"
// en su lista de vinos) — no es Humberto Canale (w3).
const MALBEC_EXPERIENCE_WINES: ExperienceWine[] = [
  {
    id: "altovalle-agrestis",
    name: "Agrestis Malbec",
    cardImage: botonAgrestisMalbec,
    fichaImage: fichaAgrestisMalbec,
    winery: "Bodega Agrestis",
    wineId: "v135",
  },
  {
    id: "altovalle-verziere",
    name: "Verziere Malbec",
    cardImage: botonVerziereMalbec,
    fichaImage: fichaVerziereMalbec,
    winery: "Bodega Bonomi y Bernal",
    wineId: "v193",
  },
  {
    id: "vallemedio-enclavesur",
    name: "Enclave Sur Malbec",
    cardImage: botonEnclaveSurMalbec,
    fichaImage: fichaEnclaveSurMalbec,
    winery: "Enclave Sur",
    wineId: "v29",
  },
  {
    id: "vallemedio-trina",
    name: "Trina Reserva Malbec",
    cardImage: botonTrinaReservaMalbec,
    fichaImage: fichaTrinaMalbec,
    winery: "Bodega Trina",
    wineId: "v38",
  },
  {
    id: "mar-donamaro",
    name: "Don Amaro Malbec",
    cardImage: botonDonAmaroMalbec,
    fichaImage: fichaDonAmaroMalbec,
    winery: "Bodega Don Amaro",
    wineId: "v25",
  },
  {
    id: "estepa-riberadelcuarzo",
    name: "Clásico Malbec",
    cardImage: botonRiberaDelCuarzoMalbec,
    fichaImage: fichaRiberaDelCuarzoMalbec,
    winery: "Ribera del Cuarzo",
    wineId: "v50",
  },
];

// A diferencia de Pinot y Malbec (armadas por varietal, 5 regiones), esta va
// por REGIÓN: 3 de Cordillera + 3 de Estepa, varietales mixtos.
const CORDILLERA_ESTEPA_EXPERIENCE_WINES: ExperienceWine[] = [
  {
    id: "cordillera-debernardigewurztraminer",
    name: "De Bernardi Gewürztraminer",
    cardImage: botonDeBernardiGewurztraminerCe,
    fichaImage: fichaDeBernardiGewurztraminerCe,
    winery: "Familia De Bernardi",
    wineId: "v40",
  },
  {
    id: "cordillera-debernardimerlot",
    name: "De Bernardi Merlot",
    cardImage: botonDeBernardiMerlotCe,
    fichaImage: fichaDeBernardiMerlotCe,
    winery: "Familia De Bernardi",
    wineId: "v41",
  },
  {
    id: "cordillera-fincafraschetti",
    name: "Finca Fraschetti Pinot Noir",
    cardImage: botonFincaFraschettiPnCe,
    fichaImage: fichaFincaFraschettiPnCe,
    winery: "Finca Fraschetti",
    wineId: "v7",
  },
  {
    id: "estepa-araucanaazul",
    name: "Araucana Azul",
    cardImage: botonAraucanaAzulCe,
    fichaImage: fichaAraucanaAzulCe,
    winery: "Ribera del Cuarzo",
    wineId: "v46",
  },
  {
    id: "estepa-araucanariodelosciervosmalbec",
    name: "Araucana Río de los Ciervos Malbec",
    cardImage: botonAraucanaRioDeLosCiervosMalbecCe,
    fichaImage: fichaAraucanaRioDeLosCiervosMalbecCe,
    winery: "Ribera del Cuarzo",
    wineId: "v45",
  },
  {
    id: "estepa-clasicomerlotrose",
    name: "Clásico Merlot Rosé",
    cardImage: botonClasicoMerlotRoseCe,
    fichaImage: fichaClasicoMerlotRoseCe,
    winery: "Ribera del Cuarzo",
    wineId: "v48",
  },
];

type ExperienceBox = {
  name: string;
  description: string;
  // Solo el producto destacado lleva este campo; su presencia activa la imagen
  // de tarjeta, el tap en toda la tarjeta, el header custom y el detalle con
  // imagen. Los demás boxes caen en el comportamiento por defecto de siempre.
  featured?: {
    cardImage: string;
    headerImage: string;
    // Ya no se renderiza para Pinot (reemplazada por wineCards); se deja
    // asignada ahí para no perder el import del asset original. Opcional
    // porque las experiencias con wineCards no la necesitan.
    detailImage?: string;
    wineCards?: ExperienceWine[];
    // Imagen de intro (fija, no clickeable) y aspect-ratio de las tarjetas
    // de wineCards — cada experiencia puede traer botones con proporción
    // distinta (ver Malbec vs Pinot), por eso no van hardcodeados.
    introImage?: string;
    cardAspectRatio?: string;
  };
};

const EXPERIENCE_BOXES: ExperienceBox[] = [
  {
    name: "Experiencia Ruta del Vino Pinot Noir",
    description:
      "6 Pinot Noir de toda la provincia, de la cordillera al mar.",
    featured: {
      cardImage: tarjetaExperienciaRvPinotPhoto,
      headerImage: headExperienciaRvPinotPhoto,
      detailImage: tarjetaDescripcionRvPinotPhoto,
      wineCards: PINOT_EXPERIENCE_WINES,
      introImage: experienciaPinotIntroPhoto,
      cardAspectRatio: "1966 / 813",
    },
  },
  {
    name: "Experiencia Ruta del Vino Malbec",
    description:
      "6 Malbec rionegrinos para descubrir el carácter patagónico.",
    featured: {
      cardImage: cajaExperienciaRvMalbecPhoto,
      headerImage: headExperienciaRvMalbecPhoto,
      wineCards: MALBEC_EXPERIENCE_WINES,
      introImage: experienciaMalbecIntroPhoto,
      cardAspectRatio: "2022 / 889",
    },
  },
  {
    name: "Experiencia Ruta del Vino Cordillera y Estepa",
    description:
      "3 vinos de Cordillera y 3 de Estepa, los extremos de la provincia en una sola caja.",
    featured: {
      cardImage: botonExperienciaCordilleraEstepa,
      headerImage: headExperienciaCordilleraEstepa,
      wineCards: CORDILLERA_ESTEPA_EXPERIENCE_WINES,
      introImage: experienciaCordilleraEstepaIntro,
      cardAspectRatio: "2022 / 889",
    },
  },
];

const WINE_COURSES: Array<{ name: string; description: string }> = [
  {
    name: "Introducción al vino rionegrino",
    description:
      "Descubrí las regiones, varietales y estilos únicos de Río Negro. Ideal para principiantes.",
  },
  {
    name: "Maridaje patagónico",
    description:
      "Aprendé a combinar los mejores vinos locales con la gastronomía de la región.",
  },
  {
    name: "Sommelier Nivel 1",
    description:
      "El primer paso para convertirte en un experto en vinos. Certificación incluida.",
  },
];

function ShopScreen({
  onOpenWine,
  onOpenWinery,
  onMenuClick,
  onProfile,
  cart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleFavorite,
  isFavorite,
}: {
  onOpenWine: (id: string) => void;
  onOpenWinery: (name: string) => void;
  onMenuClick: () => void;
  onProfile?: () => void;
  cart: CartItem[];
  addToCart: (wine: Wine) => void;
  removeFromCart: (wineId: string) => void;
  updateQuantity: (wineId: string, qty: number) => void;
  clearCart: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  const [activeShopTab, setActiveShopTab] =
    useState<(typeof SHOP_TABS)[number]>("Cajas Experiencia");
  // Filtro de varietal de la lista "Vinos disponibles" (tab Vinos) — vive acá,
  // junto a `search`, para no perderse si se abre el carrito y se vuelve.
  const [shopVarietalFilter, setShopVarietalFilter] = useState("Todos");
  const [openProduct, setOpenProduct] = useState<ExperienceBox | null>(null);
  const [openExperienceWine, setOpenExperienceWine] =
    useState<ExperienceWine | null>(null);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [cartView, setCartView] = useState<
    "none" | "cart" | "checkout" | "confirm"
  >("none");

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cartView === "confirm") {
    return (
      <OrderConfirmScreen
        onBackToShop={() => {
          clearCart();
          setCartView("none");
        }}
      />
    );
  }

  let body: React.ReactNode;

  if (cartView === "cart") {
    body = (
      <Screen
        header={
        <PhotoHeader
          imageUrl={experienciaPinotPhoto}
          title="Tu carrito"
          subtitle="Revisá los vinos que elegiste antes de confirmar."
          onMenuClick={onMenuClick}
          onProfile={onProfile}
        />
        }
      >
          <CartScreen
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onBack={() => setCartView("none")}
            onCheckout={() => setCartView("checkout")}
          />
      </Screen>
    );
  } else if (cartView === "checkout") {
    body = (
      <Screen
        header={
        <PhotoHeader
          imageUrl={experienciaPinotPhoto}
          title="Finalizar compra"
          subtitle="Últimos pasos para completar tu pedido."
          onMenuClick={onMenuClick}
          onProfile={onProfile}
        />
        }
      >
          <CheckoutScreen
            cart={cart}
            onBack={() => setCartView("cart")}
            onConfirm={() => setCartView("confirm")}
          />
      </Screen>
    );
  } else if (openProduct) {
    body = (
      <Screen
        header={
        openExperienceWine ? undefined : (
        <PhotoHeader
          imageUrl={openProduct.featured?.headerImage ?? experienciaPinotPhoto}
          title={openProduct.name}
          subtitle="La Patagonia en una caja"
          onMenuClick={onMenuClick}
          onProfile={onProfile}
          hideText={Boolean(openProduct.featured)}
          gradient={
            openProduct.featured
              ? "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0))"
              : undefined
          }
          aspectRatio={openProduct.featured ? "2010 / 783" : undefined}
        />
        )
        }
      >
          {openProduct.featured?.wineCards ? (
            openExperienceWine ? (
              <WineExperienceFichaScreen
                wine={openExperienceWine}
                onBack={() => setOpenExperienceWine(null)}
                onOpenWinery={onOpenWinery}
              />
            ) : (
              <WineExperienceListScreen
                wines={openProduct.featured.wineCards}
                introImage={openProduct.featured.introImage!}
                introAlt={openProduct.name}
                cardAspectRatio={openProduct.featured.cardAspectRatio!}
                onSelectWine={setOpenExperienceWine}
                onBack={() => {
                  setOpenProduct(null);
                  setOpenExperienceWine(null);
                }}
              />
            )
          ) : (
            <ProductDetailScreen
              name={openProduct.name}
              description={openProduct.description}
              detailImage={openProduct.featured?.detailImage}
              onBack={() => setOpenProduct(null)}
            />
          )}
      </Screen>
    );
  } else {
    body = (
      <ShopMainView
        onOpenWine={onOpenWine}
        onMenuClick={onMenuClick}
        onProfile={onProfile}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        activeShopTab={activeShopTab}
        setActiveShopTab={setActiveShopTab}
        shopVarietalFilter={shopVarietalFilter}
        setShopVarietalFilter={setShopVarietalFilter}
        setOpenProduct={setOpenProduct}
        search={search}
        setSearch={setSearch}
        filterOpen={filterOpen}
        setFilterOpen={setFilterOpen}
      />
    );
  }

  return (
    <>
      {body}
      {cartView === "none" && cart.length > 0 && (
        <CartBar
          totalQuantity={totalQuantity}
          onPress={() => setCartView("cart")}
        />
      )}
    </>
  );
}

function ShopMainView({
  onOpenWine,
  onMenuClick,
  onProfile,
  addToCart,
  toggleFavorite,
  isFavorite,
  activeShopTab,
  setActiveShopTab,
  shopVarietalFilter,
  setShopVarietalFilter,
  setOpenProduct,
  search,
  setSearch,
  filterOpen,
  setFilterOpen,
}: {
  onOpenWine: (id: string) => void;
  onMenuClick: () => void;
  onProfile?: () => void;
  addToCart: (wine: Wine) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  activeShopTab: (typeof SHOP_TABS)[number];
  setActiveShopTab: (tab: (typeof SHOP_TABS)[number]) => void;
  shopVarietalFilter: string;
  setShopVarietalFilter: (varietal: string) => void;
  setOpenProduct: (product: ExperienceBox) => void;
  search: string;
  setSearch: (value: string) => void;
  filterOpen: boolean;
  setFilterOpen: (updater: (prev: boolean) => boolean) => void;
}) {
  const headerConfig =
    activeShopTab === "Cajas Experiencia"
      ? {
          title: "Cajas Experiencia",
          subtitle: "La provincia entera, en una caja.",
        }
      : activeShopTab === "Cursos"
      ? {
          title: "Cursos de vino",
          subtitle: "Aprendé, descubrí y viví el vino rionegrino.",
        }
      : {
          title: "Vinos",
          subtitle: "Nuestros vinos, para vos — con envío a todo el país.",
        };

  const filteredShopWines = WINES.filter((w) => {
    const matchesVarietal =
      shopVarietalFilter === "Todos" || w.varietal === shopVarietalFilter;
    const q = normalizeText(search);
    const matchesSearch =
      !q || normalizeText([w.name, w.winery, w.varietal].join(" ")).includes(q);
    return matchesVarietal && matchesSearch;
  });

  return (
    <Screen
      header={
      <PhotoHeader
        {...headerConfig}
        imageUrl={tiendaHeaderPhoto}
        aspectRatio="800 / 383"
        onMenuClick={onMenuClick}
        onProfile={onProfile}
      />
      }
    >
        <div style={styles.stack22}>
          <div className="no-scrollbar" style={styles.chipsRow}>
            {SHOP_TABS.map((t) => (
              <button
                key={t}
                style={activeShopTab === t ? styles.chipActive : styles.chip}
                onClick={() => setActiveShopTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {activeShopTab === "Vinos" ? (
            <>
              <div style={styles.rowGap10}>
                <div style={{ ...styles.searchBar, marginTop: 0, flex: 1 }}>
                  <SearchIcon />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.inputBig}
                    placeholder="Buscá tu vino o bodega"
                  />
                </div>
                <button
                  style={
                    filterOpen ? styles.menuButtonActive : styles.menuButton
                  }
                  onClick={() => setFilterOpen((prev) => !prev)}
                >
                  <FunnelIcon />
                </button>
              </div>

              <div
                style={{
                  ...styles.gradientCard,
                  background: `linear-gradient(rgba(20,20,16,0.55), rgba(20,20,16,0.55)), url('${experienciaPinotPhoto}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div style={styles.locationGreeting}>
                  Descubrí el vino rionegrino
                </div>
                <div style={styles.locationBody}>
                  Hay un Río Negro distinto en cada copa. De la cordillera al
                  mar, viñedos, paisajes y personas dan vida a vinos con
                  identidades únicas. Recorré regiones, descubrí nuevas
                  bodegas y varietales, y encontrá ese vino que todavía no
                  conocías.
                </div>
              </div>

              <div className="no-scrollbar" style={styles.chipsRow}>
                <button
                  style={
                    shopVarietalFilter === "Todos"
                      ? styles.chipActive
                      : styles.chip
                  }
                  onClick={() => setShopVarietalFilter("Todos")}
                >
                  Todos
                </button>
                {SHOP_VARIETAL_BANNERS.map((banner) => (
                  <button
                    key={banner.label}
                    style={
                      shopVarietalFilter === banner.varietal
                        ? styles.chipActive
                        : styles.chip
                    }
                    onClick={() => setShopVarietalFilter(banner.varietal)}
                  >
                    {banner.label}
                  </button>
                ))}
              </div>

              <SectionTitle title="Vinos disponibles" action="Ver todos" />

              <div style={styles.shopWineGrid}>
                {filteredShopWines.map((wine) => (
                  <ShopWineCard
                    key={wine.id}
                    wine={wine}
                    onClick={() => onOpenWine(wine.id)}
                    onAddToCart={addToCart}
                    toggleFavorite={toggleFavorite}
                    isFavorite={isFavorite}
                  />
                ))}
              </div>
            </>
          ) : activeShopTab === "Cajas Experiencia" ? (
            <div style={styles.stack12}>
              {EXPERIENCE_BOXES.map((box) => (
                <ShopListCard
                  key={box.name}
                  image={box.featured?.cardImage ?? experienciaPinotPhoto}
                  name={box.name}
                  description={box.description}
                  actionLabel="Ver →"
                  onAction={() => setOpenProduct(box)}
                  onCardClick={
                    box.featured ? () => setOpenProduct(box) : undefined
                  }
                />
              ))}
            </div>
          ) : (
            <div style={styles.stack12}>
              {WINE_COURSES.map((course) => (
                <ShopListCard
                  key={course.name}
                  image={cursosPhoto}
                  name={course.name}
                  description={course.description}
                  actionLabel="Ver curso →"
                />
              ))}
            </div>
          )}
        </div>
    </Screen>
  );
}

function ShopWineCard({
  wine,
  onClick,
  onAddToCart,
  toggleFavorite,
  isFavorite,
}: {
  wine: Wine;
  onClick: () => void;
  onAddToCart: (wine: Wine) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  return (
    <div style={styles.shopWineCard} onClick={onClick}>
      <div
        style={{
          ...styles.shopWineThumb,
          height: 150,
          padding: "12px 0 8px",
          backgroundOrigin: "content-box",
          backgroundColor: wineColor(wine).bg,
          backgroundImage: `url('${wine.image}')`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <button
          style={styles.shopCardHeartButton}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite({ id: wine.id, name: wine.name, kind: "wine" });
          }}
        >
          <HeartIcon active={isFavorite(wine.id)} />
        </button>
      </div>
      <div style={styles.shopWineName}>{wine.name}</div>
      <div style={styles.shopWineWinery}>{wine.winery}</div>
      <div style={styles.rowBetweenCenter}>
        <span style={styles.shopWinePrice}>$</span>
        <button
          style={styles.addToCartButton}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(wine);
          }}
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}

function ShopListCard({
  image,
  name,
  description,
  actionLabel,
  onAction,
  onCardClick,
}: {
  image: string;
  name: string;
  description: string;
  actionLabel: string;
  onAction?: () => void;
  onCardClick?: () => void;
}) {
  return (
    <div
      style={onCardClick ? { ...styles.card, cursor: "pointer" } : styles.card}
      onClick={onCardClick}
    >
      <div
        style={{
          ...styles.shopListCardImage,
          backgroundImage: `url('${image}')`,
        }}
      />
      <div style={styles.itemTitle}>{name}</div>
      <div style={styles.placeText}>{description}</div>
      <button style={styles.sectionAction} onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}

function WineExperienceListScreen({
  wines,
  introImage,
  introAlt,
  cardAspectRatio,
  onSelectWine,
  onBack,
}: {
  wines: ExperienceWine[];
  introImage: string;
  introAlt: string;
  cardAspectRatio: string;
  onSelectWine: (wine: ExperienceWine) => void;
  onBack: () => void;
}) {
  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>
      {/* A sangre: -16 a cada lado cancela el padding de sheetSurface */}
      <div style={{ marginLeft: -16, marginRight: -16, ...styles.stack12 }}>
        <img
          src={introImage}
          alt={introAlt}
          style={{ width: "100%", display: "block" }}
        />
        {wines.map((wine) => (
          <button
            key={wine.id}
            onClick={() => onSelectWine(wine)}
            style={{
              display: "block",
              width: "100%",
              padding: 0,
              border: "none",
              background: "none",
              cursor: "pointer",
            }}
          >
            <img
              src={wine.cardImage}
              alt={wine.name}
              style={{
                width: "100%",
                aspectRatio: cardAspectRatio,
                display: "block",
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function WineExperienceFichaScreen({
  wine,
  onBack,
  onOpenWinery,
}: {
  wine: ExperienceWine;
  onBack: () => void;
  onOpenWinery: (name: string) => void;
}) {
  const originWinery = WINERIES.find((w) => w.name === wine.winery);
  const fullWine = WINES.find((w) => w.id === wine.wineId);
  return (
    <div style={styles.stack22}>
      {fullWine && <WineFicha wine={fullWine} onBack={onBack} />}

      <WineryOriginBlock winery={originWinery} onOpenWinery={onOpenWinery} />
    </div>
  );
}

function ProductDetailScreen({
  name,
  description,
  detailImage,
  onBack,
}: {
  name: string;
  description: string;
  detailImage?: string;
  onBack: () => void;
}) {
  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      {detailImage ? (
        <>
          {/* A sangre: -16 a cada lado cancela el padding de sheetSurface */}
          <div style={{ marginLeft: -16, marginRight: -16 }}>
            <img
              src={detailImage}
              alt={name}
              style={{ width: "100%", display: "block" }}
            />
          </div>
          <button style={{ ...styles.primaryButton, width: "100%" }}>
            Comprar — $
          </button>
        </>
      ) : (
        <div style={styles.card}>
          <div style={styles.detailTitle}>{name}</div>
          <div style={styles.placeText}>{description}</div>
          <div style={{ ...styles.itemSub, marginTop: 12 }}>
            6 botellas · Envío a todo el país · Selección curada
          </div>
          <button style={{ ...styles.primaryButton, width: "100%" }}>
            Comprar — $
          </button>
        </div>
      )}
    </div>
  );
}

function CartBar({
  totalQuantity,
  onPress,
}: {
  totalQuantity: number;
  onPress: () => void;
}) {
  return (
    <div style={styles.cartBar} onClick={onPress}>
      <div style={styles.cartBarLeft}>
        <span style={styles.cartBarBadge}>{totalQuantity}</span>
        <ShoppingBagIcon white />
        <span style={styles.cartBarLabel}>Ver carrito →</span>
      </div>
      <span style={styles.cartBarTotal}>$</span>
    </div>
  );
}

function CartScreen({
  cart,
  onUpdateQuantity,
  onRemove,
  onBack,
  onCheckout,
}: {
  cart: CartItem[];
  onUpdateQuantity: (wineId: string, qty: number) => void;
  onRemove: (wineId: string) => void;
  onBack: () => void;
  onCheckout: () => void;
}) {
  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      {cart.length === 0 ? (
        <div style={styles.card}>
          <div style={styles.itemTitle}>Tu carrito está vacío</div>
          <div style={styles.placeText}>
            Agregá vinos desde la Tienda para verlos acá.
          </div>
        </div>
      ) : (
        <>
          <div style={styles.stack12}>
            {cart.map((item) => (
              <div key={item.wine.id} style={styles.cartItemRow}>
                <div
                  style={{
                    ...styles.wineThumbSmall,
                    backgroundImage: `url('${item.wine.image}')`,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={styles.itemTitle}>{item.wine.name}</div>
                  <div style={styles.itemSub}>{item.wine.winery}</div>
                  <div style={styles.cartQuantityRow}>
                    <button
                      style={styles.cartQtyButton}
                      onClick={() =>
                        onUpdateQuantity(item.wine.id, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span style={styles.cartQtyValue}>{item.quantity}</span>
                    <button
                      style={styles.cartQtyButton}
                      onClick={() =>
                        onUpdateQuantity(item.wine.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <div style={styles.cartItemRight}>
                  <span style={styles.shopWinePrice}>$</span>
                  <button
                    style={styles.cartRemoveButton}
                    onClick={() => onRemove(item.wine.id)}
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            style={{ ...styles.primaryButton, width: "100%" }}
            onClick={onCheckout}
          >
            Finalizar compra →
          </button>
        </>
      )}
    </div>
  );
}

function CheckoutScreen({
  cart,
  onBack,
  onConfirm,
}: {
  cart: CartItem[];
  onBack: () => void;
  onConfirm: () => void;
}) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      <div style={styles.stack12}>
        <input style={styles.inputField} placeholder="Nombre" />
        <input style={styles.inputField} placeholder="Email" />
        <input style={styles.inputField} placeholder="Dirección" />
        <input style={styles.inputField} placeholder="Ciudad y provincia" />
      </div>

      <div style={styles.card}>
        <div style={styles.itemTitle}>Resumen del pedido</div>
        <div style={{ ...styles.rowBetweenCenter, marginTop: 10 }}>
          <span style={styles.placeText}>{totalItems} vinos</span>
          <span style={styles.shopWinePrice}>$</span>
        </div>
      </div>

      <button
        style={{ ...styles.primaryButton, width: "100%" }}
        onClick={onConfirm}
      >
        Confirmar pedido →
      </button>
    </div>
  );
}

function OrderConfirmScreen({ onBackToShop }: { onBackToShop: () => void }) {
  return (
    <div style={styles.orderConfirmPage}>
      <div style={styles.orderConfirmIcon}>
        <CheckIcon white size={40} />
      </div>
      <div style={styles.orderConfirmTitle}>¡Pedido recibido!</div>
      <div style={styles.orderConfirmText}>
        Te contactaremos pronto para coordinar el envío. Los vinos de Río
        Negro ya están en camino.
      </div>
      <button style={styles.orderConfirmButton} onClick={onBackToShop}>
        Volver a la tienda
      </button>
    </div>
  );
}

function Header({
  currentTab,
  onMenuClick,
  onProfile,
}: {
  currentTab: TabKey;
  onMenuClick: () => void;
  onProfile?: () => void;
}) {
 const title =
   currentTab === "profile"
     ? "Perfil"
     : currentTab === "search"
     ? "Resultados de tu búsqueda"
     : "Buscar vinos";
 const isSearch = currentTab === "search";

  return (
    <div style={styles.header}>
      <div
        style={{
          ...styles.headerTitleWrap,
          minHeight: isSearch ? 0 : 118,
          paddingRight: 0,
        }}
      >
        <div
          style={{
            ...styles.headerTitle,
            whiteSpace: "pre-line",
            fontSize: isSearch ? 26 : 36,
            lineHeight: 1.1,
            marginTop: isSearch ? 0 : 10,
          }}
        >
          {title}
        </div>

        <img
          src="/logo-vinos-rn.png"
          alt="Vinos de Río Negro"
          style={{
            ...styles.headerBrandArt,
            width: 285,
            height: 285,
            top: -112,
            right: -84,
            opacity: 0.94,
          }}
        />
      </div>
    </div>
  );
  }

const HOME_PHOTO_URL =
  "https://images.unsplash.com/photo-1763786470689-5ff88c985885?fm=jpg&q=70&w=1400&auto=format&fit=crop";

// Perfil tipo "Ruta del Vino": la foto se ve con sus colores reales en la mitad
// superior y solo oscurece hacia abajo, donde va el título/subtítulo.
const DEFAULT_HEADER_GRADIENT =
  "linear-gradient(to bottom, rgba(10,10,8,0) 0%, rgba(10,10,8,0.06) 45%, rgba(10,10,8,0.55) 82%, rgba(10,10,8,0.85) 100%)";

// Hace que una tarjeta (div) funcione como botón: foco, Enter/Espacio y lectores
// de pantalla. Ignora teclas que vienen de un botón interno (ej. el corazón).
function pressable(onClick?: () => void) {
  if (!onClick) return {};
  return {
    role: "button",
    tabIndex: 0,
    onClick,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    },
  };
}

// Pantalla con scroll propio. Con `header`, la foto se desplaza junto con el
// contenido (antes quedaba fija y ocupaba un tercio del celular).
const Screen = React.forwardRef<
  HTMLDivElement,
  { header?: React.ReactNode; children: React.ReactNode }
>(function Screen({ header, children }, ref) {
  if (!header) {
    return (
      <div ref={ref} style={styles.content}>
        {children}
      </div>
    );
  }
  return (
    <div ref={ref} style={styles.screenScroll}>
      {header}
      <div style={styles.sheetSurface}>{children}</div>
    </div>
  );
});

function PhotoHeader({
  imageUrl,
  title,
  subtitle,
  onMenuClick,
  onProfile,
  gradient,
  height = 230,
  aspectRatio,
  hideText = false,
}: {
  imageUrl: string;
  title: string;
  subtitle: string;
  onMenuClick: () => void;
  onProfile?: () => void;
  gradient?: string;
  height?: number;
  // Ancho/alto de la imagen: la muestra entera a cualquier ancho de pantalla
  // (reemplaza al alto fijo).
  aspectRatio?: string;
  hideText?: boolean;
}) {
  return (
    <div
      style={{
        ...styles.homePhoto,
        ...(aspectRatio ? { aspectRatio } : { height }),
        backgroundImage: `${gradient || DEFAULT_HEADER_GRADIENT}, url('${imageUrl}')`,
      }}
    >
      {!hideText && (
        <div style={styles.homePhotoTextWrap}>
          <div style={styles.homePhotoTitle} translate="no">
            {title}
          </div>
          <div style={styles.homePhotoSubtitle}>{subtitle}</div>
        </div>
      )}
    </div>
  );
}

const RUTA_DEL_VINO_GRADIENT =
  "linear-gradient(to bottom, rgba(10,10,8,0.02) 0%, rgba(10,10,8,0.05) 55%, rgba(10,10,8,0.72) 100%)";

// "agenda" y "shop" NO están acá: esas pantallas tienen sub-navegación propia
// (EventDetailScreen / tabs de Tienda + ProductDetailScreen) y necesitan un
// PhotoHeader distinto según su estado interno, así que cada una renderiza
// el suyo (ver AgendaScreen y ShopScreen).
const PHOTO_HEADER_CONFIG: Record<
  "map" | "winelist" | "nearby" | "vinotecas" | "profile",
  {
    imageUrl: string;
    title: string;
    subtitle: string;
    gradient?: string;
    height?: number;
    aspectRatio?: string;
  }
> = {
  map: {
    imageUrl: rioNegroRiverPhoto,
    title: "Mapa",
    subtitle: "Encontrá vinos, bodegas y experiencias cerca tuyo.",
  },
  winelist: {
    imageUrl: HOME_PHOTO_URL,
    title: "Buscá tu vino",
    subtitle: "Todos los vinos rionegrinos, en un solo lugar.",
  },
  nearby: {
    imageUrl: rioNegroRiverPhoto,
    title: "Vinos cerca tuyo",
    subtitle: "Los vinos que tenemos cerca tuyo, en un solo lugar.",
  },
  vinotecas: {
    imageUrl: mapaProvinciaPhoto,
    title: "Vinotecas",
    subtitle: "Dónde encontrar vinos rionegrinos.",
    gradient: RUTA_DEL_VINO_GRADIENT,
    aspectRatio: "1220 / 691",
  },
  profile: {
    imageUrl: headPerfilPhoto,
    title: "Tu perfil",
    subtitle: "Tus beneficios, guardados y actividad en Vinos de Río Negro.",
  },
};

// Tarjeta de un evento dentro de un carrusel horizontal: si el evento tiene
// ficha propia en FEATURED_EVENTS, muestra su imagen "boton" con el corazón
// de favorito superpuesto; si no, la tarjeta de texto genérica de siempre.
// La usan "Actividades destacadas" (Inicio) y los carruseles de Agenda.
function EventCarouselCard({
  event,
  onOpen,
  isFavorite,
  toggleFavorite,
  variant = "compact",
}: {
  event: EventItem;
  onOpen: () => void;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (item: FavoriteItem) => void;
  variant?: "compact" | "full";
}) {
  const featured = FEATURED_EVENTS[event.id];
  // Chip "Finalizado" (solo llega acá un vencido desde los favoritos del Perfil).
  const finished = isEventOver(event, new Date());
  if (featured) {
    return (
      <div
        style={
          variant === "full"
            ? styles.eventCardFull
            : {
                ...styles.horizontalCard,
                width: 245,
                flexShrink: 0,
                position: "relative",
                cursor: "pointer",
              }
        }
        {...pressable(onOpen)}
      >
        <img
          src={featured.boton}
          alt={event.title}
          style={{
            width: "100%",
            display: "block",
            borderRadius: 16,
          }}
        />
        {finished && (
          <div style={{ position: "absolute", top: 10, left: 10 }}>
            <Badge kind="closed">Finalizado</Badge>
          </div>
        )}
        <button
          style={styles.shopCardHeartButton}
          aria-label={isFavorite(event.id) ? "Quitar de guardados" : "Guardar"}
          onClick={(ev) => {
            ev.stopPropagation();
            toggleFavorite({ id: event.id, name: event.title, kind: "event" });
          }}
        >
          <HeartIcon active={isFavorite(event.id)} />
        </button>
      </div>
    );
  }
  return (
    <div
      style={
        variant === "full"
          ? { ...styles.card, ...styles.eventCardFull }
          : { ...styles.card, ...styles.horizontalCard, cursor: "pointer" }
      }
      {...pressable(onOpen)}
    >
      <div style={styles.rowGap12}>
        <div style={styles.iconBadgeWine}>
          <SparklesIcon white />
        </div>
        <div style={{ flex: 1 }}>
          <div style={styles.itemTitle}>{event.title}</div>
          <div style={styles.itemSub}>
            {event.place} · {event.city}
          </div>
          <div style={styles.itemMeta}>{event.when}</div>
          <div style={{ marginTop: 10 }}>
            <Badge kind="benefit">{event.benefit}</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

// Íconos de pin custom vía divIcon: evita el bug clásico de CRA/webpack con
// los PNG default de Leaflet, y de paso nos da el color distinto que pide
// el Cambio 1 para distinguir bodega / vinoteca / usuario de un vistazo.
function pinIcon(color: string, size = 14) {
  return L.divIcon({
    className: "",
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 0 3px rgba(0,0,0,0.45);"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

const WINERY_PIN_ICON = pinIcon(theme.wine);
const SHOP_PIN_ICON = pinIcon(theme.gold);
const USER_PIN_ICON = pinIcon(theme.river, 16);

// Ajusta el zoom/centro inicial para que entren todos los pines (Cambio 1).
function FitMapBounds({ bounds }: { bounds: L.LatLngBoundsExpression }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(bounds, { padding: [20, 20] });
  }, [map, bounds]);
  return null;
}

function HomeMap({
  wineries,
  shops,
  userCoords,
  onOpenWinery,
  onOpenShop,
}: {
  wineries: Winery[];
  shops: Shop[];
  userCoords: Coords | null;
  onOpenWinery: (id: string) => void;
  onOpenShop: (id: string) => void;
}) {
  const wineryPins = wineries
    .map((w) => ({ winery: w, coords: parseCoords(w.addressCoordinates) }))
    .filter((p): p is { winery: Winery; coords: Coords } => p.coords !== null);

  const shopPins = shops
    .map((s) => ({ shop: s, coords: parseCoords(s.coordinates) }))
    .filter((p): p is { shop: Shop; coords: Coords } => p.coords !== null);

  const allPoints: Coords[] = [
    ...wineryPins.map((p) => p.coords),
    ...shopPins.map((p) => p.coords),
    ...(userCoords ? [userCoords] : []),
  ];
  if (allPoints.length === 0) return null;
  const bounds = L.latLngBounds(allPoints);

  return (
    <div style={styles.decorativeMapImage}>
      <MapContainer
        bounds={bounds}
        style={{ width: "100%", height: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitMapBounds bounds={bounds} />
        {wineryPins.map(({ winery, coords }) => (
          <Marker key={winery.id} position={coords} icon={WINERY_PIN_ICON}>
            <Popup>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{winery.name}</div>
              <button
                style={styles.primaryButton}
                onClick={() => onOpenWinery(winery.id)}
              >
                Ver ficha →
              </button>
            </Popup>
          </Marker>
        ))}
        {shopPins.map(({ shop, coords }) => (
          <Marker key={shop.id} position={coords} icon={SHOP_PIN_ICON}>
            <Popup>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{shop.name}</div>
              <button
                style={styles.primaryButton}
                onClick={() => onOpenShop(shop.id)}
              >
                Ver ficha →
              </button>
            </Popup>
          </Marker>
        ))}
        {userCoords && (
          <Marker position={userCoords} icon={USER_PIN_ICON}>
            <Popup>Estás acá</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

// Vinos de la portada de Inicio: uno por uva, para que cada paso cambie de
// color. Empieza por Antigua (regla de negocio "Antigua siempre primera").
const HOME_HERO_WINES: Wine[] = ["v11", ...HOME_PICKS].reduce<Wine[]>((acc, id) => {
  const wine = WINES.find((w) => w.id === id);
  if (wine && !acc.some((w) => wineColor(w).bg === wineColor(wine).bg)) acc.push(wine);
  return acc;
}, []);

// Portada de Inicio: un vino por pantalla, a todo color. Al deslizar, el fondo
// de toda la portada pasa al color del vino siguiente.
function HomeHero({
  search,
  setSearch,
  onSearch,
  onOpenWine,
}: {
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
  onOpenWine: (id: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const color = wineColor(HOME_HERO_WINES[index]);

  return (
    <div style={{ ...styles.hero, background: color.bg, color: color.ink }}>
      <div style={styles.heroTop}>
        <h1 style={styles.heroTitle}>¿Qué abrimos hoy?</h1>
        <div style={{ ...styles.searchBar, marginTop: 16, padding: "13px 16px", border: 0, boxShadow: "none" }}>
          <button
            type="button"
            style={{ ...styles.searchBarIconButton, color: theme.text }}
            onClick={onSearch}
            aria-label="Buscar"
          >
            <SearchIcon />
          </button>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSearch();
            }}
            aria-label="Buscá tu vino o bodega"
            placeholder="Buscá tu vino o bodega"
            style={styles.searchBarInput}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar"
        style={styles.heroTrack}
        onScroll={(e) => {
          const el = e.currentTarget;
          const next = Math.round(el.scrollLeft / el.clientWidth);
          if (next !== index && HOME_HERO_WINES[next]) setIndex(next);
        }}
      >
        {HOME_HERO_WINES.map((wine, i) => {
          const word = grapeWord(wine);
          const winery = WINERIES.find((w) => w.name === wine.winery);
          return (
            <button
              key={wine.id}
              style={styles.heroSlide}
              onClick={() => onOpenWine(wine.id)}
            >
              <span
                aria-hidden="true"
                style={{
                  ...styles.fichaWord,
                  top: 6,
                  color: wineColor(wine).word,
                  fontSize: word.fontSize,
                }}
              >
                {word.lines.map((line) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </span>
              <img
                src={wine.image}
                alt=""
                loading={i < 2 ? "eager" : "lazy"}
                style={styles.heroBottle}
              />
              <span style={styles.heroCaption}>
                <span style={styles.heroWineName}>{wine.name}</span>
                <span style={{ display: "block", marginTop: 8, fontSize: 15, lineHeight: 1.35 }}>
                  {wine.winery}
                  {winery && (
                    <>
                      <br />
                      {REGION_META[winery.region].title}
                    </>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div style={styles.heroDots}>
        {HOME_HERO_WINES.map((wine, i) => (
          <button
            key={wine.id}
            style={styles.heroDot}
            aria-label={`Ver ${wine.name}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => {
              const el = trackRef.current;
              el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
            }}
          >
            <span
              style={{
                ...styles.heroDotMark,
                transform: i === index ? "scale(1)" : "scale(0.6)",
                opacity: i === index ? 1 : 0.5,
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// Accesos por uva de Inicio, con una botella de muestra de cada una.
const GRAPE_TILES = [
  "Malbec",
  "Pinot Noir",
  "Chardonnay",
  "Merlot",
  "Sauvignon Blanc",
  "Cabernet Franc",
  "Torrontés",
]
  .map((grape) => ({ grape, wine: WINES.find((w) => w.varietal === grape) }))
  .filter((t): t is { grape: string; wine: Wine } => Boolean(t.wine));

// Ruta del Vino: el recorrido "de la cordillera al mar". Cada región es una loma de
// color (los del logo), con sus botellas paradas encima y el río que las une.
function RouteJourney({
  onOpenWine,
  onOpenRegion,
}: {
  onOpenWine: (id: string) => void;
  onOpenRegion: (region: RegionKey) => void;
}) {
  return (
    <div style={styles.journey}>
      <div style={styles.journeySky}>
        <h1 style={styles.journeyTitle} translate="no">
          Ruta del Vino
        </h1>
        <p style={styles.journeyIntro}>
          Recorré Río Negro de la cordillera al mar y conocé los vinos de cada región.
        </p>
        <svg
          viewBox="0 0 390 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={styles.journeyPeaks}
        >
          <path fill="#b98bb0" d="M0 78 58 30 100 62 172 0 232 56 284 22 340 68 390 38V130H0z" />
          <path fill="#fff" opacity="0.88" d="M172 0 141 27 159 23 173 35 187 23 207 32zM58 30 37 48 56 45 70 51 79 46z" />
        </svg>
      </div>

      <div style={{ position: "relative" }}>
      {/* Un solo trazo de punta a punta; el mar (última región) lo tapa. */}
      <svg
        viewBox="0 0 390 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={styles.journeyRiver}
      >
        <path
          d="M334 -14C330 60 236 60 238 125S368 200 364 262 232 330 236 395 366 470 360 530 240 580 246 640 352 700 356 760 300 840 330 900"
          fill="none"
          stroke="#2a80a6"
          strokeWidth={13}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {JOURNEY.map((stop, i) => (
        <section
          key={stop.region}
          style={{
            ...styles.journeyStop,
            background: stop.color,
            color: stop.ink,
            zIndex: stop.region === "mar" ? 1 : undefined,
          }}
          aria-label={stop.title}
        >
          <svg
            viewBox="0 0 390 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={styles.journeyHill}
          >
            <path
              fill={stop.color}
              d={
                i % 2 === 0
                  ? "M0 40C70 2 140 6 210 28S330 48 390 14V60H0z"
                  : "M0 18C80 -6 150 40 230 42S340 6 390 24V60H0z"
              }
            />
          </svg>
          <div style={styles.journeyStopHead}>
            <h2 style={styles.journeyStopTitle}>{stop.title}</h2>
            {stop.wineryCount > 0 ? (
              <button
                style={styles.journeyStopLink}
                onClick={() => onOpenRegion(stop.region)}
              >
                {stop.wineryCount === 1 ? "Ver la bodega" : `Ver ${stop.wineryCount} bodegas`}
              </button>
            ) : (
              <p style={styles.journeyStopNote}>{REGION_META[stop.region].subtitle}</p>
            )}
          </div>
          <div className="no-scrollbar" style={styles.journeyBottles}>
            {stop.wines.map((wine) => (
              <button
                key={wine.id}
                style={styles.journeyBottle}
                onClick={() => onOpenWine(wine.id)}
              >
                <img
                  src={wine.image}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  style={styles.journeyBottleImage}
                />
                <span style={styles.journeyBottleName}>{wine.name}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      </div>
    </div>
  );
}

function HomeScreen({
  onOpenWinery,
  onOpenShop,
  onOpenEvent,
  onOpenWine,
  onSetTab,
  onSetTabFromHome,
  favorites,
  toggleFavorite,
  search,
  setSearch,
  userCoords,
}: {
  onOpenWinery: (id: string) => void;
  onOpenShop: (id: string) => void;
  onOpenEvent: (id: string) => void;
  onOpenWine: (id: string) => void;
  onSetTab: (tab: TabKey) => void;
  onSetTabFromHome: (tab: TabKey) => void;
  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  search: string;
  setSearch: (value: string) => void;
  userCoords: Coords | null;
}) {
  const homeEvents = upcomingEvents(new Date());

  return (
    <div style={styles.homeBleed}>
      <HomeHero
        search={search}
        setSearch={setSearch}
        onSearch={() => onSetTab("search")}
        onOpenWine={onOpenWine}
      />

      <div style={{ ...styles.sheetSurface, ...styles.stack22, marginTop: -28 }}>
      <SectionTitle
        title="Elegí por uva"
        action={`Ver los ${WINES.length} vinos`}
        onAction={() => onSetTabFromHome("winelist")}
      />
      <div className="no-scrollbar" style={styles.horizontalScroller}>
        {GRAPE_TILES.map(({ grape, wine }) => (
          <button
            key={grape}
            style={{
              ...styles.grapeTile,
              background: wineColor(wine).bg,
              color: wineColor(wine).ink,
            }}
            onClick={() => {
              setSearch(grape);
              onSetTab("search");
            }}
          >
            {grape}
            <img src={wine.image} alt="" loading="lazy" style={styles.grapeTileBottle} />
          </button>
        ))}
      </div>

      <SectionTitle
        title={homeGreeting(userCoords)}
        action="Vinos cerca tuyo"
        onAction={() => onSetTabFromHome("nearby")}
      />
      <HomeMap
        wineries={WINERIES}
        shops={SHOPS}
        userCoords={userCoords}
        onOpenWinery={onOpenWinery}
        onOpenShop={onOpenShop}
      />

      {/* Solo eventos vigentes; sin ninguno, la sección no se muestra. */}
      {homeEvents.length > 0 && (
        <>
          <SectionTitle
            title="Eventos destacados"
            action="Ver todos"
            onAction={() => onSetTabFromHome("agenda")}
          />

          <div className="no-scrollbar" style={styles.horizontalScroller}>
            {homeEvents.map((e) => (
              <EventCarouselCard
                key={e.id}
                event={e}
                onOpen={() => onOpenEvent(e.id)}
                isFavorite={(id) => favorites.some((f) => f.id === id)}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </>
      )}

      <SectionTitle
        title="Bodegas recomendadas"
        action="Ver todas"
        onAction={() => onSetTabFromHome("bodegas")}
      />

      <div className="no-scrollbar" style={styles.horizontalScroller}>
        {sortWineriesByDistance(HOME_RECOMMENDED_WINERIES, userCoords).map((w) => {
          const distanceText = distanceLabelFromCoords(w.addressCoordinates, userCoords, "");
          const open = wineryOpenNow(w, new Date());
          return (
          <div key={w.id} style={styles.horizontalImageCard}>
            <ImageCard
              title={w.name}
              subtitle={[w.city, REGION_META[w.region].title, distanceText]
                .filter(Boolean)
                .join(" · ")}
              description={w.description}
              feature={w.activity}
              image={w.image}
              badge={
                open === null ? null : (
                  <Badge kind={open ? "open" : "closed"} compact>
                    {open ? "Abierta" : "Cerrada"}
                  </Badge>
                )
              }
              onFavorite={(e) => {
                e.stopPropagation();
                toggleFavorite({
                  id: w.id,
                  name: w.name,
                  city: w.city,
                  kind: "winery",
                });
              }}
              favoriteActive={favorites.some((f) => f.id === w.id)}
              onClick={() => onOpenWinery(w.id)}
            />
          </div>
          );
        })}
      </div>

      <SectionTitle
        title="Vinotecas recomendadas"
        action="Ver todas"
        onAction={() => onSetTabFromHome("vinotecas")}
      />

      <div className="no-scrollbar" style={styles.horizontalScroller}>
        {homeRecommendedShops(userCoords).map((s) => {
          const open = shopOpenNow(s, new Date());
          return (
            <div key={s.id} style={styles.horizontalImageCard}>
              <ImageCard
                title={s.name}
                subtitle={shopCitySubtitle(s, userCoords)}
                description={SHOP_CARD_DESCRIPTIONS[s.name] ?? ""}
                feature=""
                image={shopHeaderImage(s.name)}
                imageFit="contain"
                imageMark={<ShopNameMark name={s.name} fontSize={30} />}
                badge={
                  open === null ? null : (
                    <Badge kind={open ? "open" : "closed"} compact>
                      {open ? "Abierta" : "Cerrada"}
                    </Badge>
                  )
                }
                onFavorite={(e) => {
                  e.stopPropagation();
                  toggleFavorite({
                    id: s.id,
                    name: s.name,
                    city: s.city,
                    kind: "shop",
                  });
                }}
                favoriteActive={favorites.some((f) => f.id === s.id)}
                onClick={() => onOpenShop(s.id)}
              />
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

function WineListScreen({
  onOpenWine,
  onSetTab,
  onBack,
  wines = WINES,
  search,
  setSearch,
}: {
  onOpenWine: (id: string) => void;
  onSetTab: (tab: TabKey) => void;
  onBack: () => void;
  wines?: Wine[];
  search: string;
  setSearch: (value: string) => void;
}) {
  const varietals = Array.from(
    new Set(
      wines.map(varietalChip).filter((c): c is string => c !== null)
    )
  );
  const [activeVarietal, setActiveVarietal] = useState("Todos");

  const shownWines =
    activeVarietal === "Todos"
      ? wines
      : wines.filter((w) => varietalChip(w) === activeVarietal);

  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      <div style={{ ...styles.searchBar, marginTop: 0 }}>
        <button
          type="button"
          style={styles.searchBarIconButton}
          onClick={() => onSetTab("search")}
          aria-label="Buscar"
        >
          <SearchIcon />
        </button>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSetTab("search");
          }}
          placeholder="Buscá tu vino o bodega"
          style={styles.searchBarInput}
        />
      </div>

      <div className="no-scrollbar" style={styles.chipsRow}>
        <button
          style={activeVarietal === "Todos" ? styles.chipActive : styles.chip}
          onClick={() => setActiveVarietal("Todos")}
        >
          Todos
        </button>
        {varietals.map((v) => (
          <button
            key={v}
            style={activeVarietal === v ? styles.chipActive : styles.chip}
            onClick={() => setActiveVarietal(v)}
          >
            {v}
          </button>
        ))}
      </div>

      <div style={styles.wineCardGrid}>
        {shownWines.map((wine) => (
          <WineGridCard
            key={wine.id}
            color={wineColor(wine).bg}
              image={wine.image}
            title={wine.name}
            subtitle={varietalOrDefault(wine.varietal, "Vino")}
            tag={wine.tag}
            onClick={() => onOpenWine(wine.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SearchScreen({
  search,
  setSearch,
  results,
  onOpenWine,
  onOpenWinery,
  onOpenShop,
}: {
  search: string;
  setSearch: (value: string) => void;
  results: {
    wines: Wine[];
    wineries: Winery[];
    shops: Shop[];
  };
  onOpenWine: (id: string) => void;
  onOpenWinery: (id: string) => void;
  onOpenShop: (id: string) => void;
}) {
  const hasQuery = search.trim().length > 0;
  const noResults =
    hasQuery &&
    !results.wines.length &&
    !results.wineries.length &&
    !results.shops.length;

  return (
    <div style={styles.stack22}>
      <div style={styles.searchHeroCard}>
        <img src="/logo-vinos-rn.png" alt="Vinos de Río Negro" style={styles.searchHeroArt} />
        <div style={styles.searchInputWrapBig}>
          <SearchIcon />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.inputBig}
            placeholder="Buscá tu vino o bodega"
          />
        </div>
      </div>

      <div className="no-scrollbar" style={styles.chipsRow}>
        {["Pinot Noir", "Malbec", "Miras", "Chacra"].map((chip) => (
          <button key={chip} style={styles.chip} onClick={() => setSearch(chip)}>
            {chip}
          </button>
        ))}
      </div>

      {noResults ? (
        <div style={styles.card}>
          <div style={styles.itemTitle}>
            No encontramos resultados para tu búsqueda
          </div>
          <div style={styles.placeText}>
            Probá con el nombre de un vino, una bodega, un varietal o una
            vinoteca.
          </div>
        </div>
      ) : (
        <>
          {(!hasQuery || results.wines.length > 0) && (
            <Block title="Vinos">
              <div style={styles.wineCardGrid}>
                {results.wines.map((wine) => (
                  <WineGridCard
                    key={wine.id}
                    color={wineColor(wine).bg}
              image={wine.image}
                    title={wine.name}
                    subtitle={varietalOrDefault(wine.varietal, "Vino")}
                    tag={wine.tag}
                    onClick={() => onOpenWine(wine.id)}
                  />
                ))}
              </div>
            </Block>
          )}

          {(!hasQuery || results.wineries.length > 0) && (
            <Block title="Bodegas">
              <div style={styles.stack12}>
                {results.wineries.map((item) => (
                  <ResultRow
                    key={item.id}
                    title={item.name}
                    subtitle={`${item.city} · ${REGION_META[item.region].title}`}
                    onClick={() => onOpenWinery(item.id)}
                  />
                ))}
              </div>
            </Block>
          )}

          {(!hasQuery || results.shops.length > 0) && (
            <Block title="Dónde comprar">
              <div style={styles.stack12}>
                {results.shops.map((item) => (
                  <ResultRow
                    key={item.id}
                    title={item.name}
                    subtitle={
                      isPlaceholderText(item.benefit)
                        ? item.city
                        : `${item.city} · ${item.benefit}`
                    }
                    onClick={() => onOpenShop(item.id)}
                  />
                ))}
              </div>
            </Block>
          )}
        </>
      )}
    </div>
  );
}

function ImageCard({
  title,
  subtitle,
  description,
  feature,
  image,
  badge,
  onFavorite,
  favoriteActive,
  onClick,
  imageFit = "cover",
  imageMark,
}: {
  title: string;
  subtitle: string;
  description: string;
  feature: string;
  image: string | null;
  badge: React.ReactNode;
  onFavorite: (e: React.MouseEvent<HTMLButtonElement>) => void;
  favoriteActive: boolean;
  onClick: () => void;
  // "contain": logo entero sobre crema (vinotecas), sin la sombra de foto.
  imageFit?: "cover" | "contain";
  // Sin imagen: se muestra centrado en el recuadro (p. ej. ShopNameMark).
  imageMark?: React.ReactNode;
}) {
  return (
    <div style={styles.imageCard} {...pressable(onClick)}>
      <div
        style={
          imageFit === "contain"
            ? {
                ...styles.imageCardTop,
                position: "relative",
                ...(image ? { backgroundImage: `url('${image}')` } : {}),
                backgroundSize: "contain",
                backgroundOrigin: "content-box",
                backgroundColor: theme.cream,
                borderBottom: `1px solid ${theme.line}`,
              }
            : {
                ...styles.imageCardTop,
                // Sombra sutil solo arriba, para que el chip y el corazón se lean
                // sobre fotos claras; el resto de la foto queda sin tapar.
                backgroundImage: `linear-gradient(180deg, rgba(16,10,9,0.28) 0%, rgba(16,10,9,0) 45%), url('${image}')`,
              }
        }
      >
        {!image && imageMark && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
            }}
          >
            {imageMark}
          </div>
        )}
        <div style={{ ...styles.rowBetweenTop, position: "relative" }}>
          <div style={styles.rowGap8}>{badge}</div>
          <button
            style={
              imageFit === "contain"
                ? {
                    ...styles.iconGlassButton,
                    // Sobre crema el corazón blanco no se ve: va oscuro.
                    color: theme.text,
                    border: `1px solid ${theme.line}`,
                    background: "rgba(255,255,255,0.7)",
                  }
                : styles.iconGlassButton
            }
            aria-label={favoriteActive ? "Quitar de guardados" : "Guardar"}
            onClick={onFavorite}
          >
            <HeartIcon active={favoriteActive} />
          </button>
        </div>
      </div>

      <div style={styles.imageCardBody}>
        <div style={styles.imageCardTitle}>{title}</div>
        <div style={styles.imageCardSub}>{subtitle}</div>
        <div style={styles.placeText}>{description}</div>
        <div style={styles.rowBetweenCenter}>
          <div style={styles.featureText}>{feature}</div>
          <ChevronRightIcon />
        </div>
      </div>
    </div>
  );
}
function RegionsScreen({
  onOpenWine,
  onOpenWinery,
  showBackToHome,
  onBackToHome,
}: {
  onOpenWine: (id: string) => void;
  onOpenWinery: (id: string) => void;
  showBackToHome?: boolean;
  onBackToHome?: () => void;
}) {
  const [activeRegion, setActiveRegion] = useState<RegionKey | "todas">("todas");
  const listRef = useRef<HTMLDivElement>(null);

  // "Ver todas" las bodegas desde Inicio: directo a la lista, sin pasar por
  // todo el recorrido.
  useEffect(() => {
    if (showBackToHome) listRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const openRegion = (region: RegionKey) => {
    setActiveRegion(region);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const wineries =
    activeRegion === "todas"
      ? WINERIES
      : WINERIES.filter((w) => w.region === activeRegion);

  const title =
    activeRegion === "todas"
      ? "Bodegas de Río Negro"
      : `Bodegas ${REGION_ARTICLE[activeRegion]} ${REGION_META[activeRegion].title}`;

  return (
    <div style={styles.homeBleed}>
      <RouteJourney onOpenWine={onOpenWine} onOpenRegion={openRegion} />

      <div
        ref={listRef}
        style={{
          ...styles.sheetSurface,
          ...styles.stack22,
          marginTop: -28,
          alignContent: "start",
          minHeight: "calc(100dvh - 66px)",
        }}
      >
      {showBackToHome && (
        <button style={styles.backButton} onClick={onBackToHome}>
          <ArrowLeftIcon /> Volver
        </button>
      )}

      <SectionTitle title={title} />

      <div className="no-scrollbar" style={{ ...styles.chipsRow, margin: "0 -16px", padding: "0 16px" }}>
        <button
          style={activeRegion === "todas" ? styles.chipActive : styles.chip}
          onClick={() => setActiveRegion("todas")}
        >
          Todas
        </button>
        {JOURNEY.map((stop) => (
          <button
            key={stop.region}
            style={
              activeRegion === stop.region
                ? {
                    ...styles.chipActive,
                    background: stop.color,
                    color: stop.ink,
                    border: `1px solid ${stop.color}`,
                  }
                : styles.chip
            }
            onClick={() => setActiveRegion(stop.region)}
          >
            {stop.title}
          </button>
        ))}
      </div>

      <div style={styles.stack12}>
        {wineries.length === 0 && (
          <div style={styles.card}>
            <div style={styles.placeText}>
              Todavía no hay bodegas cargadas en esta región.
            </div>
          </div>
        )}
        {wineries.map((w) => (
          <div
            key={w.id}
            style={styles.resultRow}
            {...pressable(() => onOpenWinery(w.id))}
          >
            <div
              style={{
                width: 92,
                height: 78,
                borderRadius: 18,
                backgroundImage: `url('${w.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1 }}>
              <div style={styles.itemTitle}>{w.name}</div>
              <div style={styles.itemSub}>
                {w.city} · {REGION_META[w.region].title}
              </div>
              <div style={styles.placeText}>{w.shortDescription}</div>
            </div>

            <ChevronRightIcon />
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}

function MapScreen({
  onOpenWine,
  onSetTab,
  userCoords,
}: {
  onOpenWine: (id: string) => void;
  onSetTab: (tab: TabKey) => void;
  userCoords: Coords | null;
}) {
  const [varietalFilter, setVarietalFilter] = useState("Cerca mío");
  const [search, setSearch] = useState("");

  const filteredWines = sortWinesByWineryDistance(
    WINES.filter((w) => {
      const matchesVarietal =
        varietalFilter === "Cerca mío" || varietalChip(w) === varietalFilter;
      const q = normalizeText(search);
      const matchesSearch =
        !q || normalizeText([w.name, w.winery, w.varietal].join(" ")).includes(q);
      return matchesVarietal && matchesSearch;
    }),
    userCoords
  );

  return (
    <div style={styles.stack22}>
      <div style={{ ...styles.searchBar, marginTop: 0 }}>
        <SearchIcon />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.inputBig}
          placeholder="Buscá tu vino o bodega"
        />
      </div>

      <div style={styles.compactLocationBar}>
        <span style={styles.itemTitle}>📍 Estás en Viedma</span>
      </div>

      <div style={styles.gradientCard}>
        <div style={styles.locationStatusRow}>
          <span style={styles.locationDot} />
          <span style={styles.locationEyebrow}>Ubicación detectada</span>
        </div>
        <div style={styles.locationGreeting}>Estás en Viedma</div>
        <div style={styles.locationBody}>
          Más de {WINES.length} etiquetas de los mejores vinos rionegrinos
          cerca tuyo
        </div>
        <div style={styles.rowGap10Wrap}>
          <button
            style={styles.primaryButton}
            onClick={() => onSetTab("winelist")}
          >
            Ver disponibles →
          </button>
        </div>
      </div>

      <div className="no-scrollbar" style={styles.chipsRow}>
        {VARIETAL_CHIPS.map((chip) => (
          <button
            key={chip}
            style={varietalFilter === chip ? styles.chipActive : styles.chip}
            onClick={() => setVarietalFilter(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <SectionTitle
        title="Vinos cerca tuyo"
        action="Ver todos"
        onAction={() => onSetTab("winelist")}
      />

      {filteredWines.length ? (
        <div style={styles.stack12}>
          {filteredWines.map((wine) => (
            <MapWineRow
              key={wine.id}
              wine={wine}
              onClick={() => onOpenWine(wine.id)}
            />
          ))}
        </div>
      ) : (
        <div style={styles.card}>
          <div style={styles.itemTitle}>Sin resultados</div>
          <div style={styles.placeText}>
            Todavía no tenemos cargado ningún vino de este varietal.
          </div>
        </div>
      )}
    </div>
  );
}

function WineThumbRow({
  image,
  title,
  subtitle,
  extra,
  onClick,
}: {
  image: string;
  title: string;
  subtitle: string;
  extra?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div style={styles.resultRow} {...pressable(onClick)}>
      <div
        style={{
          ...styles.wineThumbSmall,
          backgroundImage: `url('${image}')`,
        }}
      />
      <div style={{ flex: 1 }}>
        <div style={styles.itemTitle}>{title}</div>
        <div style={styles.itemSub}>{subtitle}</div>
        {extra}
      </div>
      <ChevronRightIcon />
    </div>
  );
}

function WineGridCard({
  image,
  color,
  title,
  subtitle,
  tag,
  onClick,
}: {
  image: string;
  // Fondo de la foto: el color de la uva (vinos, botella recortada).
  color?: string;
  title: string;
  subtitle: string;
  tag?: string;
  onClick?: () => void;
}) {
  return (
    <div style={styles.wineGridCard} {...pressable(onClick)}>
      <div
        style={{
          ...styles.wineGridCardPhoto,
          ...(color
            ? { height: 168, padding: "14px 0 10px", backgroundOrigin: "content-box", backgroundColor: color }
            : {}),
          backgroundImage: `url('${image}')`,
        }}
      />
      <div style={styles.wineGridCardBody}>
        <div style={styles.wineGridCardTitle}>{title}</div>
        <div style={styles.wineGridCardSubtitle}>{subtitle}</div>
        {tag && (
          <div style={{ marginTop: "auto", paddingTop: 6 }}>
            <Badge kind="neutral">{tag}</Badge>
          </div>
        )}
      </div>
    </div>
  );
}

function MapWineRow({ wine, onClick }: { wine: Wine; onClick: () => void }) {
  const shopName = wine.availableAt.includes("Vinoteca Olivas y Sabores")
    ? "Vinoteca Olivas y Sabores"
    : wine.availableAt[0] || "Vinoteca a confirmar";
  return (
    <WineThumbRow
      image={wine.image}
      title={wine.name}
      subtitle={wineSubtitle(wine)}
      onClick={onClick}
      extra={
        <div style={styles.mapPinRow}>
          <MapPinIcon />
          <span style={styles.mapPinText}>{shopName}</span>
        </div>
      }
    />
  );
}

const GENERIC_VINOTECA_PHOTO =
  "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?fm=jpg&q=70&w=1400&auto=format&fit=crop";

function eventHeaderImage(place: string): string {
  if (place.includes("Olivas y Sabores")) return oliviasYSaboresPhoto;
  const winery = WINERIES.find((w) => w.name === place);
  if (winery) return winery.image;
  return GENERIC_VINOTECA_PHOTO;
}

const SHOP_HEADER_IMAGES: Record<string, string> = {
  "Vinoteca Olivas y Sabores": oliviasYSaboresPhoto,
  "Vinoteca Vinopolitan": vinopolitanPhoto,
  "Vinoteca Piquillín": piquillinPhoto,
  "Vinoteca Río Tinto": rioTintoPhoto,
  "La Masía": logoLaMasiaPhoto,
  "Placeres Vinoteca": logoPlaceresVinotecaPhoto,
  "Santo Remedio": logoSantoRemedioPhoto,
  "Vinoteca Cavas": logoVinotecaCavasPhoto,
  Cepas: logoCepasPhoto,
  "La Vinoteca": logoLaVinotecaPhoto,
  "Tinto Vinería": logoTintoVineriaPhoto,
  "Acequia Casa de Vinos": logoAcequiaCasaDeVinosPhoto,
  "Patagonia Vinos": logoPatagoniaVinosPhoto,
  "Vientos del Sur": logoVientosDelSurPhoto,
  "Vinoteca Alma": logoVinotecaAlmaPhoto,
  "Rústica Vinoteca": logoRusticaVinotecaPhoto,
  "El Gran Tabacal": logoElGranTabacalPhoto,
  "Vinoteca La Pizca": logoVinotecaLaPizcaPhoto,
  "Vinoteca Raíces": logoVinotecaRaicesPhoto,
  "Vinoteca Mal Arreado": logoVinotecaMalArreadoPhoto,
  "Vinoteca El Regio": logoVinotecaElRegioPhoto,
};

// Logo de la vinoteca (se muestra entero, contain sobre crema), o null si no
// tiene: en ese caso va ShopNameMark en el mismo recuadro, sin foto de stock.
function shopHeaderImage(name: string): string | null {
  return SHOP_HEADER_IMAGES[name] ?? null;
}

// Vinotecas sin logo (hoy solo Piscis): su nombre en bordó con la tipografía
// de los títulos, para que se vea como los logos sobre crema de las demás.
function ShopNameMark({ name, fontSize }: { name: string; fontSize: number }) {
  return (
    <span
      style={{
        fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
        fontWeight: 700,
        fontSize,
        lineHeight: 1.1,
        letterSpacing: -0.4,
        color: theme.wine,
        textAlign: "center",
      }}
    >
      {name.replace(/^Vinoteca\s+/, "")}
    </span>
  );
}

// ---- Vinotecas recomendadas de Inicio / "Ver todas" (tab "vinotecas") ----

// Descripción corta de cada vinoteca para sus tarjetas. Aparte de SHOPS: la
// ficha de la vinoteca sigue usando shop.description.
const SHOP_CARD_DESCRIPTIONS: Record<string, string> = {
  "Vinoteca Vinopolitan":
    "Una selección cuidada de vinos patagónicos, pensada para descubrir de a poco.",
  "Vinoteca Río Tinto": "Vinos de la región elegidos con criterio, para todos los gustos.",
  "Vinoteca Piquillín": "Un rincón de barrio para encontrar tu próxima botella favorita.",
  "Vinoteca Olivas y Sabores": "Vinos y productos regionales, en un mismo lugar.",
  "La Masía": "Vinoteca de referencia en General Roca, con variedad de etiquetas locales.",
  "Placeres Vinoteca": "Un espacio pensado para disfrutar y descubrir vinos de la zona.",
  "Santo Remedio": "Buenos vinos a mano, cerca de todo.",
  "Vinoteca Cavas": "Vinos y cervezas artesanales, en un ambiente cálido.",
  Cepas: "Una propuesta variada de vinos regionales y nacionales.",
  "La Vinoteca": "El lugar de siempre para renovar la bodega de casa.",
  "Tinto Vinería": "Selección de vinos patagónicos en el corazón de Bariloche.",
  "Acequia Casa de Vinos": "Una casa de vinos con identidad patagónica.",
  "Patagonia Vinos": "Etiquetas de la región para acompañar cualquier ocasión.",
  "Vientos del Sur": "Vinos de siempre, con la calidez de un negocio de pueblo.",
  "Rústica Vinoteca": "Vinos para disfrutar frente al mar, en Las Grutas.",
  "Vinoteca Alma": "Un lugar tranquilo para elegir con calma tu próxima botella.",
  "El Gran Tabacal": "Vinos y productos regionales de Conesa y alrededores.",
  "Vinoteca La Pizca": "Vinos del Valle Medio, elegidos con dedicación.",
  "Vinoteca Raíces": "Una vinoteca de pueblo, con etiquetas que vale la pena conocer.",
  "Vinoteca Mal Arreado": "Vinos con onda, cerca de Bariloche.",
  "Vinoteca Piscis": "Vinos de la costa, para todos los momentos.",
  "Vinoteca El Regio": "Vinos y variedad, a metros de la ruta principal.",
};

// Abierta/Cerrada calculado desde el texto real de shop.hours (openNow de
// SHOPS es un placeholder). Formato esperado por tramo: "<días> HH:MM-HH:MM
// [y HH:MM-HH:MM] hs." o "<días> cerrado". Si algún tramo no se entiende
// ("Horario a confirmar", "Consultar horario", horarios irregulares), el
// horario entero se descarta y no se muestra chip. Día 0 = lunes.
const SHOP_DAY_INDEX: Record<string, number> = {
  lunes: 0,
  martes: 1,
  miércoles: 2,
  jueves: 3,
  viernes: 4,
  sábado: 5,
  sábados: 5,
  domingo: 6,
  domingos: 6,
};

const SHOP_HOURS_SEGMENT_RE =
  /^(.+?)\s+(cerrado|\d{1,2}:\d{2}-\d{1,2}:\d{2}(?:\s+y\s+\d{1,2}:\d{2}-\d{1,2}:\d{2})*)$/i;

// Por día: lista de tramos [inicio, fin] en minutos (fin > 1440 si cruza la
// medianoche); [] = cerrado; undefined = el horario no dice nada de ese día.
type ShopWeekSchedule = Array<Array<[number, number]> | undefined>;

function parseShopDays(text: string): number[] | null {
  const t = text.trim().toLowerCase();
  if (t === "todos los días") return [0, 1, 2, 3, 4, 5, 6];
  const days: number[] = [];
  for (const part of t.split(/,\s*|\s+y\s+/)) {
    const ends = part.split(/\s+a\s+/).map((d) => SHOP_DAY_INDEX[d.trim()]);
    if (ends.length > 2 || ends.some((i) => i === undefined)) return null;
    if (ends.length === 1) {
      days.push(ends[0]);
      continue;
    }
    for (let i = ends[0]; ; i = (i + 1) % 7) {
      days.push(i);
      if (i === ends[1]) break;
    }
  }
  return days.length > 0 ? days : null;
}

function parseShopHours(hours: string): ShopWeekSchedule | null {
  const toMinutes = (hhmm: string) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  const week: ShopWeekSchedule = new Array(7).fill(undefined);
  const segments = hours
    .split(/\bhs\b\.?/)
    .map((s) => s.trim().replace(/\.$/, "").trim())
    .filter(Boolean);
  if (segments.length === 0) return null;
  for (const segment of segments) {
    const match = segment.match(SHOP_HOURS_SEGMENT_RE);
    if (!match) return null;
    const days = parseShopDays(match[1]);
    if (!days) return null;
    const intervals: Array<[number, number]> =
      match[2].toLowerCase() === "cerrado"
        ? []
        : match[2].split(/\s+y\s+/).map((range) => {
            const [start, end] = range.split("-").map(toMinutes);
            return [start, end <= start ? end + 1440 : end];
          });
    for (const d of days) week[d] = [...(week[d] ?? []), ...intervals];
  }
  return week;
}

const SHOP_SCHEDULES = new Map(SHOPS.map((s) => [s.id, parseShopHours(s.hours)]));

// Bodegas: mismo parser que las vinotecas. Hoy ninguna tiene un horario con
// días en este formato (openNow de WINERIES_DATA es fijo), así que no muestran
// chip Abierta/Cerrada hasta que se cargue un horario real.
const WINERY_SCHEDULES = new Map(
  WINERIES_DATA.map((w) => [w.id, parseShopHours(w.hours)])
);

// true/false según la hora del dispositivo; null si no se puede saber.
function shopOpenNow(shop: Shop, now: Date): boolean | null {
  return openNowFromSchedule(SHOP_SCHEDULES.get(shop.id), now);
}

function wineryOpenNow(winery: Winery, now: Date): boolean | null {
  return openNowFromSchedule(WINERY_SCHEDULES.get(winery.id), now);
}

function openNowFromSchedule(
  week: ShopWeekSchedule | null | undefined,
  now: Date
): boolean | null {
  if (!week) return null;
  const today = (now.getDay() + 6) % 7;
  const yesterday = (today + 6) % 7;
  const t = now.getHours() * 60 + now.getMinutes();
  if (week[yesterday]?.some(([, end]) => end > 1440 && t + 1440 < end)) return true;
  const todays = week[today];
  if (!todays) return null;
  return todays.some(([start, end]) => t >= start && t < end);
}

// Sin ubicación, las vinotecas se ordenan como si el usuario estuviera en
// Viedma (mismo default que el saludo "¡Hola, Viedma!"), sin mostrar km.
const VINOTECAS_DEFAULT_COORDS: Coords =
  KNOWN_CITIES.find((c) => c.name === "Viedma")?.coords ?? KNOWN_CITIES[0].coords;

function shopsByDistance(origin: Coords): Shop[] {
  return SHOPS.map((s) => {
    const c = parseCoords(s.coordinates);
    return { s, dist: c ? haversineDistanceKm(origin, c) : Infinity };
  })
    .sort((a, b) => a.dist - b.dist)
    .map((x) => x.s);
}

// 5 vinotecas: primero todas las de la ciudad del usuario (ciudad conocida
// más cercana, mismo tope de 150 km que el saludo), después las más cercanas
// de otras localidades.
const HOME_RECOMMENDED_SHOPS_COUNT = 5;

function homeRecommendedShops(userCoords: Coords | null): Shop[] {
  const origin = userCoords ?? VINOTECAS_DEFAULT_COORDS;
  const { city, distanceKm } = nearestKnownCity(origin);
  const sorted = shopsByDistance(origin);
  const local =
    distanceKm <= MAX_GREETING_CITY_DISTANCE_KM
      ? sorted.filter((s) => s.city === city.name)
      : [];
  const others = sorted.filter((s) => !local.includes(s));
  return [...local, ...others].slice(0, HOME_RECOMMENDED_SHOPS_COUNT);
}

// "Ciudad · X km" (sin ubicación, solo la ciudad).
function shopCitySubtitle(shop: Shop, userCoords: Coords | null): string {
  return [shop.city, distanceLabelFromCoords(shop.coordinates, userCoords, "")]
    .filter(Boolean)
    .join(" · ");
}

// Listado completo de "Ver todas" desde "Vinotecas recomendadas": mismo
// patrón de fila que Ruta del Vino (RegionsScreen), sin filtro por zona.
function ShopListScreen({
  onOpenShop,
  showBackToHome,
  onBackToHome,
  userCoords,
}: {
  onOpenShop: (id: string) => void;
  showBackToHome?: boolean;
  onBackToHome?: () => void;
  userCoords: Coords | null;
}) {
  const shops = shopsByDistance(userCoords ?? VINOTECAS_DEFAULT_COORDS);

  return (
    <div style={styles.stack22}>
      {showBackToHome && (
        <button style={styles.backButton} onClick={onBackToHome}>
          <ArrowLeftIcon /> Volver
        </button>
      )}

      <SectionTitle title="Vinotecas de Río Negro" />

      <div style={styles.stack12}>
        {shops.map((s) => {
          const logo = shopHeaderImage(s.name);
          return (
            <div
              key={s.id}
              style={styles.resultRow}
              onClick={() => onOpenShop(s.id)}
            >
              <div
                style={{
                  width: 92,
                  height: 78,
                  borderRadius: 18,
                  ...(logo ? { backgroundImage: `url('${logo}')` } : {}),
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundColor: theme.cream,
                  border: `1px solid ${theme.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {!logo && <ShopNameMark name={s.name} fontSize={19} />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={styles.itemTitle}>{s.name}</div>
                <div style={styles.itemSub}>{shopCitySubtitle(s, userCoords)}</div>
                <div style={styles.placeText}>{SHOP_CARD_DESCRIPTIONS[s.name] ?? ""}</div>
              </div>

              <ChevronRightIcon />
            </div>
          );
        })}
      </div>
    </div>
  );
}

const AGENDA_FILTERS: Array<{ key: EventTimeframe; label: string }> = [
  { key: "ahora", label: "Ahora" },
  { key: "hoy", label: "Hoy" },
  { key: "finde", label: "Este finde" },
];

function AgendaScreen({
  onMenuClick,
  onProfile,
  showBackToHome,
  onBackToHome,
  toggleFavorite,
  isFavorite,
}: {
  onMenuClick: () => void;
  onProfile?: () => void;
  showBackToHome?: boolean;
  onBackToHome?: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  const [filter, setFilter] = useState<EventTimeframe>("hoy");
  const [openEvent, setOpenEvent] = useState<EventItem | null>(null);
  // Solo eventos vigentes. Los de fecha real más adelante (sin chip) van a
  // "Todos los eventos", junto a los fijos de AGENDA_ALL_EVENTS_IDS.
  const now = new Date();
  const upcoming = upcomingEvents(now);
  const shownEvents = upcoming.filter(
    (e) =>
      eventTimeframe(e, now) === filter && !AGENDA_ALL_EVENTS_IDS.includes(e.id)
  );
  const allEventsSection = upcoming.filter(
    (e) =>
      AGENDA_ALL_EVENTS_IDS.includes(e.id) || eventTimeframe(e, now) === null
  );

  const agendaScrollRef = useRef<HTMLDivElement>(null);
  const listScrollPos = useRef(0);

  const openThisEvent = (e: EventItem) => {
    listScrollPos.current = agendaScrollRef.current?.scrollTop ?? 0;
    setOpenEvent(e);
  };

  useLayoutEffect(() => {
    const el = agendaScrollRef.current;
    if (!el) return;
    el.scrollTop = openEvent ? 0 : listScrollPos.current;
  }, [openEvent]);

  if (openEvent) {
    const isFeaturedEvent = Boolean(FEATURED_EVENTS[openEvent.id]);
    return (
      <Screen
        ref={agendaScrollRef}
        header={
          !isFeaturedEvent ? (
          <PhotoHeader
            imageUrl={eventHeaderImage(openEvent.place)}
            title={openEvent.title}
            subtitle={`${openEvent.place} · ${openEvent.city}`}
            onMenuClick={onMenuClick}
            onProfile={onProfile}
          />
          ) : undefined
        }
      >
          <EventDetailScreen
            event={openEvent}
            onBack={() => setOpenEvent(null)}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
      </Screen>
    );
  }

  return (
    <Screen
      ref={agendaScrollRef}
      header={
      <PhotoHeader
        imageUrl={agendaBrindisPhoto}
        title="Agenda"
        subtitle="Eventos y degustaciones para vivir el vino en tu ciudad."
        onMenuClick={onMenuClick}
        onProfile={onProfile}
      />
      }
    >
        <div style={styles.stack22}>
          {showBackToHome && (
            <button style={styles.backButton} onClick={onBackToHome}>
              <ArrowLeftIcon /> Volver
            </button>
          )}

          <SectionTitle title="Eventos cerca tuyo" />

          <div style={styles.rowGap10Wrap}>
            {AGENDA_FILTERS.map((f) => (
              <button
                key={f.key}
                style={filter === f.key ? styles.chipActive : styles.chip}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {shownEvents.length === 0 ? (
            <div style={styles.card}>
              <div style={styles.itemTitle}>Sin eventos</div>
              <div style={styles.placeText}>
                No hay eventos para este momento. Probá con otro filtro.
              </div>
            </div>
          ) : (
            <div className="no-scrollbar" style={styles.eventCardFullScroller}>
              {shownEvents.map((e) => (
                <EventCarouselCard
                  key={e.id}
                  event={e}
                  onOpen={() => openThisEvent(e)}
                  isFavorite={isFavorite}
                  toggleFavorite={toggleFavorite}
                  variant="full"
                />
              ))}
            </div>
          )}

          {allEventsSection.length > 0 && (
            <>
              <SectionTitle title="Todos los eventos" />

              <div className="no-scrollbar" style={styles.eventCardFullScroller}>
                {allEventsSection.map((e) => (
                  <EventCarouselCard
                    key={e.id}
                    event={e}
                    onOpen={() => openThisEvent(e)}
                    isFavorite={isFavorite}
                    toggleFavorite={toggleFavorite}
                    variant="full"
                  />
                ))}
              </div>
            </>
          )}
        </div>
    </Screen>
  );
}

function EventDetailScreen({
  event,
  onBack,
  toggleFavorite,
  isFavorite,
}: {
  event: EventItem;
  onBack: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  const featured = FEATURED_EVENTS[event.id];

  if (featured) {
    return (
      <div style={styles.stack22}>
        <button style={styles.backButton} onClick={onBack}>
          <ArrowLeftIcon /> Volver
        </button>

        <div
          style={{ marginLeft: -16, marginRight: -16, position: "relative" }}
        >
          <img
            src={featured.ficha}
            alt={`Ficha de ${event.title}`}
            style={{ width: "100%", display: "block" }}
          />
          <button
            style={styles.shopCardHeartButton}
            onClick={() =>
              toggleFavorite({
                id: event.id,
                name: event.title,
                kind: "event",
              })
            }
          >
            <HeartIcon active={isFavorite(event.id)} />
          </button>
        </div>

        <button
          style={{ ...styles.primaryButton, width: "100%" }}
          onClick={() => featured.onButtonClick(event)}
        >
          {featured.buttonLabel}
        </button>
      </div>
    );
  }

  const eventAddress = addressForPlace(event.place);

  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      <div style={styles.card}>
        <div style={styles.detailTitle}>{event.title}</div>
        {event.organizer && (
          <div style={{ ...styles.itemSub, marginTop: 6 }}>
            Organiza: {event.organizer}
          </div>
        )}
        <div style={styles.itemSub}>
          {event.place} · {event.city}
        </div>

        <div style={styles.grid2}>
          <InfoBox label="Horario" value={event.when} />
          <InfoBox label="Beneficio" value={event.benefit} />
        </div>

        <div style={styles.placeText}>
          Una experiencia única para descubrir los mejores vinos de Río Negro.
        </div>

        {eventAddress && (
          <button
            style={{ ...styles.primaryButton, width: "100%" }}
            onClick={() => openInMaps(eventAddress)}
          >
            Quiero ir →
          </button>
        )}
      </div>
    </div>
  );
}

function ProfileScreen({
  favorites,
  onOpenWine,
  onOpenWinery,
  onOpenShop,
  onOpenEvent,
  isFavorite,
  toggleFavorite,
}: {
  favorites: FavoriteItem[];
  onOpenWine: (id: string) => void;
  onOpenWinery: (id: string) => void;
  onOpenShop: (id: string) => void;
  onOpenEvent: (id: string) => void;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (item: FavoriteItem) => void;
}) {
  const favoriteWines = favorites
    .filter((f) => f.kind === "wine")
    .map((f) => WINES.find((w) => w.id === f.id))
    .filter((w): w is Wine => Boolean(w));

  const favoriteWineries = favorites
    .filter((f) => f.kind === "winery")
    .map((f) => WINERIES.find((w) => w.id === f.id))
    .filter((w): w is Winery => Boolean(w));

  const favoriteEvents = favorites
    .filter((f) => f.kind === "event")
    .map((f) => EVENTS.find((e) => e.id === f.id))
    .filter((e): e is EventItem => Boolean(e));

  const favoriteShops = favorites
    .filter((f) => f.kind === "shop")
    .map((f) => SHOPS.find((s) => s.id === f.id))
    .filter((s): s is Shop => Boolean(s));

  return (
    <div style={styles.stack22}>
      <Block title="Membresía activa">
        <div style={styles.profileHeroCard}>
          <img src="/logo-vinos-rn.png" alt="Vinos de Río Negro" style={styles.profileArtImage} />
          <div>
            <div style={styles.membershipTitle}>Tus beneficios</div>
            <div style={styles.membershipText}>
              Descuentos en vinotecas, eventos y bodegas adheridas.
            </div>
          </div>

          <div style={styles.savingsBigCard}>
            <div style={styles.savingsBigLabel}>Ahorraste este mes</div>
            <div style={styles.savingsBigValue}>$12.400</div>
            <div style={styles.savingsBigSub}>6 beneficios usados</div>
          </div>
        </div>
      </Block>

      {favoriteWines.length > 0 && (
        <Block title="Tus vinos">
          <div className="no-scrollbar" style={styles.horizontalScroller}>
            {favoriteWines.map((wine) => (
              <div
                key={wine.id}
                style={{ ...styles.horizontalCard, width: 245, flexShrink: 0 }}
              >
                <WineGridCard
                  color={wineColor(wine).bg}
              image={wine.image}
                  title={wine.name}
                  subtitle={varietalOrDefault(wine.varietal, "Vino")}
                  tag={wine.tag}
                  onClick={() => onOpenWine(wine.id)}
                />
              </div>
            ))}
          </div>
        </Block>
      )}

      {favoriteWineries.length > 0 && (
        <Block title="Tus bodegas">
          <div className="no-scrollbar" style={styles.horizontalScroller}>
            {favoriteWineries.map((winery) => (
              <div
                key={winery.id}
                style={{ ...styles.horizontalCard, width: 245, flexShrink: 0 }}
              >
                <WineGridCard
                  image={winery.image}
                  title={winery.name}
                  subtitle={`${winery.city} · ${REGION_META[winery.region].title}`}
                  onClick={() => onOpenWinery(winery.id)}
                />
              </div>
            ))}
          </div>
        </Block>
      )}

      {/* Tus Experiencias: todavía no existe mecanismo de favoritos para
          Experiencias en ningún lugar de la app, así que esta sección nunca
          tiene ítems — punto abierto, ver rediseno-perfil.txt. */}

      {favoriteEvents.length > 0 && (
        <Block title="Tus eventos">
          <div className="no-scrollbar" style={styles.horizontalScroller}>
            {favoriteEvents.map((event) => (
              <EventCarouselCard
                key={event.id}
                event={event}
                onOpen={() => onOpenEvent(event.id)}
                isFavorite={isFavorite}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </Block>
      )}

      {favoriteShops.length > 0 && (
        <Block title="Tus vinotecas">
          <div style={styles.stack12}>
            {favoriteShops.map((shop) => (
              <ResultRow
                key={shop.id}
                title={shop.name}
                subtitle={
                  isPlaceholderText(shop.benefit)
                    ? shop.city
                    : `${shop.city} · ${shop.benefit}`
                }
                onClick={() => onOpenShop(shop.id)}
              />
            ))}
          </div>
        </Block>
      )}

      <Block title="Beneficios disponibles">
        <div style={styles.stack12}>
          {[
            "10% OFF en Vinoteca Vinopolitan",
            "15% OFF en degustaciones en Bodega Miras",
            "Beneficios especiales en bodegas adheridas",
          ].map((b) => (
            <div key={b} style={styles.card}>
              <div style={styles.rowGap12}>
                <div style={styles.iconBadgeWine}>
                  <CheckIcon white />
                </div>
                <div style={styles.itemTitle}>{b}</div>
              </div>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}

// Ficha de un vino: el color de su uva, la botella grande y los datos reales
// (solo los que están cargados). La usan WineDetail y las Experiencias.
function WineFicha({
  wine,
  onBack,
  toggleFavorite,
  isFavorite,
  action,
}: {
  wine: Wine;
  onBack: () => void;
  toggleFavorite?: (item: FavoriteItem) => void;
  isFavorite?: (id: string) => boolean;
  action?: React.ReactNode;
}) {
  const color = wineColor(wine);
  const word = grapeWord(wine);
  const longestWord = Math.max(...wine.name.split(" ").map((w) => w.length));
  const winery = WINERIES.find((w) => w.name === wine.winery);
  const saved = isFavorite?.(wine.id) ?? false;
  const facts: Array<[string, string | undefined]> = [
    ["Uva", hasRealVarietal(wine.varietal) ? wine.varietal : undefined],
    ["Cosecha", wine.vintage],
    ["Servir a", wine.servingTemp],
    ["Crianza", wine.aging],
  ];
  const tasting: Array<[string, string | undefined]> = [
    ["Vista", wine.tastingVista],
    ["Nariz", wine.tastingNariz],
    ["Boca", wine.tastingBoca],
  ];
  const hasTasting = tasting.some(([, value]) => value);
  return (
    <div style={styles.ficha}>
      <div style={{ ...styles.fichaHero, background: color.bg, color: color.ink }}>
        <div
          aria-hidden="true"
          style={{ ...styles.fichaWord, color: color.word, fontSize: word.fontSize }}
        >
          {word.lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <img
          key={wine.id}
          className="ficha-bottle"
          src={wine.image}
          alt={`Botella de ${wine.name}`}
          style={styles.fichaBottle}
        />
        <div style={styles.fichaBar}>
          <button style={styles.fichaIconButton} onClick={onBack} aria-label="Volver">
            <ArrowLeftIcon />
          </button>
          {toggleFavorite && (
            <button
              style={styles.fichaIconButton}
              aria-label={saved ? "Quitar de guardados" : "Guardar"}
              aria-pressed={saved}
              onClick={() =>
                toggleFavorite({ id: wine.id, name: wine.name, kind: "wine" })
              }
            >
              <HeartIcon active={saved} />
            </button>
          )}
        </div>
        <div style={styles.fichaHeadline}>
          <h1 style={{ ...styles.fichaName, fontSize: longestWord > 12 ? 19 : wine.name.length > 24 ? 22 : 28 }}>
            {wine.name}
          </h1>
          <div style={styles.fichaWinery}>
            {wine.winery}
            {winery && (
              <>
                <br />
                {REGION_META[winery.region].title}
              </>
            )}
          </div>
        </div>
      </div>

      <div style={styles.fichaSheet}>
        {(wine.description || wine.note) && (
          <p style={styles.fichaText}>{wine.description || wine.note}</p>
        )}
        <dl style={styles.fichaFacts}>
          {facts.map(([label, value]) =>
            value ? (
              <div key={label}>
                <dt style={styles.fichaFactLabel}>{label}</dt>
                <dd style={styles.fichaFactValue}>{value}</dd>
              </div>
            ) : null
          )}
        </dl>
        {action}
        {hasTasting && (
          <div>
            <div style={styles.sectionTitle}>Cómo se siente</div>
            {tasting.map(([label, value]) =>
              value ? (
                <p key={label} style={styles.fichaTasting}>
                  <strong style={{ color: theme.text }}>{label}.</strong> {value}
                </p>
              ) : null
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function WineDetail({
  wine,
  onBack,
  onOpenShop,
  onOpenWinery,
  onOpenWine,
  toggleFavorite,
  isFavorite,
  fromShop,
  onAddToCart,
  userCoords,
}: {
  wine: Wine;
  onBack: () => void;
  onOpenShop: (id: string) => void;
  onOpenWinery: (name: string) => void;
  onOpenWine: (name: string) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  fromShop?: boolean;
  onAddToCart: (wine: Wine) => void;
  userCoords: Coords | null;
}) {
  const [justAdded, setJustAdded] = useState(false);

  const originWinery = WINERIES.find((w) => w.name === wine.winery);
  const availabilityRef = useRef<HTMLDivElement>(null);

  const handleAddToCart = () => {
    onAddToCart(wine);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1000);
  };

  const similar = similarWines(wine);


  return (
    <div style={styles.stack22}>
      <WineFicha
        wine={wine}
        onBack={onBack}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        action={
          fromShop ? (
            <button style={styles.fichaAction} onClick={handleAddToCart}>
              {justAdded ? "Agregado" : "Agregar al carrito"}
            </button>
          ) : (
            <button
              style={styles.fichaAction}
              onClick={() =>
                availabilityRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
            >
              Dónde conseguirlo
            </button>
          )
        }
      />

      <WineryOriginBlock winery={originWinery} onOpenWinery={onOpenWinery} />

      {!fromShop && (
        <div ref={availabilityRef}>
        <Block title="Disponible en">
          <WineAvailabilityList
            wine={wine}
            userCoords={userCoords}
            onOpenShop={onOpenShop}
            onOpenWinery={onOpenWinery}
          />
        </Block>
        </div>
      )}

      <Block title="También te pueden gustar">
        <div style={styles.wineCardGrid}>
          {similar.map((w) => (
            <WineGridCard
              key={w.id}
              color={wineColor(w).bg}
              image={w.image}
              title={w.name}
              subtitle={varietalOrDefault(w.varietal, "Vino")}
              tag={w.tag}
              onClick={() => onOpenWine(w.name)}
            />
          ))}
        </div>
      </Block>
    </div>
  );
}

// Bloque "Bodega de origen" reutilizable: título + chip con el nombre de la
// bodega real, que navega a su WineryDetail. Usado en la ficha de vino
// normal (WineDetail) y en la de los vinos de Experiencia
// (WineExperienceFichaScreen).
function WineryOriginBlock({
  winery,
  onOpenWinery,
}: {
  winery: Winery | undefined;
  onOpenWinery: (name: string) => void;
}) {
  if (!winery) return null;
  return (
    <Block title="Bodega de origen">
      <ResultRow
        title={winery.name}
        subtitle={`${winery.city} · ${REGION_META[winery.region].title}`}
        onClick={() => onOpenWinery(winery.name)}
      />
    </Block>
  );
}

function IconStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div style={styles.iconStat}>
      <div style={styles.iconStatIcon}>{icon}</div>
      <div style={styles.iconStatLabel}>{label}</div>
      <div style={styles.iconStatValue}>{value}</div>
    </div>
  );
}

function WineryDetail({
  winery,
  onOpenWine,
  onOpenShop,
  onBack,
  toggleFavorite,
  isFavorite,
  userCoords,
}: {
  winery: Winery;
  onOpenWine: (name: string) => void;
  onOpenShop: (name: string) => void;
  onBack: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  userCoords: Coords | null;
}) {
  // Sin coordenadas ni dirección: se busca la bodega por nombre y ciudad, sin
  // escribir ninguna coordenada.
  const directionsQuery = winery.addressCoordinates
    ? winery.addressCoordinates
    : winery.address
    ? `${winery.address}, ${winery.city}`
    : `${winery.name}, ${winery.city}, Río Negro`;

  const ficha = WINERY_FICHA_BY_ID[winery.id];

  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>

      {ficha && (
        <div
          style={{ marginLeft: -16, marginRight: -16, position: "relative" }}
        >
          <img
            src={ficha}
            alt={`Ficha de ${winery.name}`}
            style={{ width: "100%", display: "block" }}
          />
          <button
            style={styles.shopCardHeartButton}
            onClick={() =>
              toggleFavorite({
                id: winery.id,
                name: winery.name,
                city: winery.city,
                kind: "winery",
              })
            }
          >
            <HeartIcon active={isFavorite(winery.id)} />
          </button>
        </div>
      )}

      <button
        style={{ ...styles.primaryButton, width: "100%" }}
        onClick={() => openInMaps(directionsQuery)}
      >
        Cómo llegar
      </button>

      <div>
        <SectionTitle title="Sus vinos" />
        <div style={styles.wineCardGrid}>
          {winery.wines.map((w) => {
            const wineData = WINES.find((x) => x.name === w);
            return (
              <WineGridCard
                key={w}
                color={wineData ? wineColor(wineData).bg : undefined}
                image={wineData?.image || ""}
                title={w}
                subtitle={varietalOrDefault(wineData?.varietal, "Vino")}
                onClick={() => onOpenWine(w)}
              />
            );
          })}
        </div>
      </div>

      <Block title="Dónde conseguir sus vinos">
        {winery.shops.length > 0 ? (
          <div style={styles.stack12}>
            {sortByUserDistance(
              winery.shops.map((name) => ({
                name,
                shop: SHOPS.find((x) => x.name === name),
              })),
              (x) => x.shop?.coordinates,
              userCoords
            ).map(({ name, shop }) => {
              const distanceText = shop
                ? distanceLabelFromCoords(shop.coordinates, userCoords, "")
                : "";
              return (
                <ResultRow
                  key={name}
                  title={name}
                  subtitle={
                    shop
                      ? `${
                          isPlaceholderText(shop.address) ? "" : `${shop.address}, `
                        }${shop.city}${distanceText ? ` · ${distanceText}` : ""}`
                      : ""
                  }
                  onClick={() => onOpenShop(name)}
                />
              );
            })}
          </div>
        ) : (
          <div style={styles.placeText}>Sin distribución confirmada</div>
        )}
      </Block>
    </div>
  );
}

function ShopDetail({
  shop,
  onBack,
  onOpenWine,
  toggleFavorite,
  isFavorite,
  userCoords,
}: {
  shop: Shop;
  onBack: () => void;
  onOpenWine: (name: string) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  userCoords: Coords | null;
}) {
  // Los campos con texto de relleno ("a confirmar", "pendiente…") no se
  // muestran; el chip Abierta/Cerrada sale del horario real (null = no se sabe).
  const open = shopOpenNow(shop, new Date());
  const hasBenefit = !isPlaceholderText(shop.benefit);
  const description = isPlaceholderText(shop.description)
    ? SHOP_CARD_DESCRIPTIONS[shop.name] ?? ""
    : shop.description;
  const infoBoxes = [
    !isPlaceholderText(shop.hours) && { label: "Horario", value: shop.hours },
    hasBenefit && { label: "Beneficio", value: shop.benefit },
  ].filter((b): b is { label: string; value: string } => Boolean(b));
  const shopLogo = shopHeaderImage(shop.name);

  return (
    <div style={styles.stack22}>
      <div style={styles.rowBetweenCenter}>
        <button style={styles.backButton} onClick={onBack}>
          <ArrowLeftIcon /> Volver
        </button>
        <button
          style={{ ...styles.secondaryButton, marginTop: 0 }}
          onClick={() =>
            toggleFavorite({
              id: shop.id,
              name: shop.name,
              city: shop.city,
              kind: "shop",
            })
          }
        >
          <HeartIcon active={isFavorite(shop.id)} />{" "}
          {isFavorite(shop.id) ? "Guardado" : "Guardar"}
        </button>
      </div>

      <div style={styles.detailImageCard}>
        <div
          style={{
            ...styles.shopLogoPanel,
            ...(shopLogo ? { backgroundImage: `url('${shopLogo}')` } : {}),
          }}
        >
          {!shopLogo && <ShopNameMark name={shop.name} fontSize={36} />}
        </div>

        <div style={styles.imageCardBody}>
          <div style={styles.sectionTitle}>{shop.name}</div>
          <div style={styles.itemSub}>
            {(() => {
              const distanceText = distanceLabelFromCoords(shop.coordinates, userCoords, "");
              return distanceText ? `${shop.city} · ${distanceText}` : shop.city;
            })()}
          </div>

          {(open !== null || hasBenefit) && (
            <div style={{ ...styles.rowGap8, marginTop: 10 }}>
              {open !== null && (
                <Badge kind={open ? "open" : "closed"}>
                  {open ? "Abierta ahora" : "Cerrada ahora"}
                </Badge>
              )}
              {hasBenefit && <Badge kind="benefit">{shop.benefit}</Badge>}
            </div>
          )}

          {description && <div style={styles.placeText}>{description}</div>}

          {infoBoxes.length > 0 && (
            <div
              style={
                infoBoxes.length === 1
                  ? { ...styles.grid2, gridTemplateColumns: "1fr" }
                  : styles.grid2
              }
            >
              {infoBoxes.map((b) => (
                <InfoBox key={b.label} label={b.label} value={b.value} />
              ))}
            </div>
          )}

          <div style={styles.rowGap10Wrap}>
            <button
              style={{ ...styles.primaryButton, flex: 1 }}
              onClick={() =>
                openInMaps(
                  shop.coordinates
                    ? shop.coordinates
                    : `${shop.address}, ${shop.city}`
                )
              }
            >
              Cómo llegar
            </button>
            {hasBenefit && (
              <button style={{ ...styles.secondaryButton, flex: 1 }}>
                Usar beneficio
              </button>
            )}
          </div>
        </div>
      </div>

      <Block title="Vinos disponibles">
        <div style={styles.wineCardGrid}>
          {shop.wines.map((w) => {
            const wineData = WINES.find((x) => x.name === w);
            return (
              <WineGridCard
                key={w}
                color={wineData ? wineColor(wineData).bg : undefined}
                image={wineData?.image || ""}
                title={w}
                subtitle={wineData?.varietal || ""}
                onClick={() => onOpenWine(w)}
              />
            );
          })}
        </div>
      </Block>
    </div>
  );
}

function BottomNav({
  tab,
  setTab,
}: {
  tab: TabKey;
  setTab: (tab: TabKey) => void;
}) {
  const items: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
    { key: "home", label: "Inicio", icon: <HomeIcon /> },
    { key: "agenda", label: "Agenda", icon: <CalendarIcon /> },
    { key: "bodegas", label: "Ruta del Vino", icon: <WineIcon /> },
    { key: "shop", label: "Tienda", icon: <ShoppingBagIcon /> },
    { key: "profile", label: "Perfil", icon: <PersonIcon /> },
  ];

  return (
    <nav style={styles.bottomNavWrap} aria-label="Principal">
      <div style={styles.bottomNav}>
        {items.map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              style={active ? styles.navItemActive : styles.navItem}
              aria-current={active ? "page" : undefined}
              onClick={() => setTab(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span style={styles.navLabel} translate="no">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={styles.stack12}>
      <SectionTitle title={title} />
      {children}
    </div>
  );
}

function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div style={styles.rowBetweenCenter}>
      <div style={styles.sectionTitle}>{title}</div>
      {action ? (
        <button style={styles.sectionAction} onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  );
}

function ResultRow({
  title,
  subtitle,
  tag,
  onClick,
}: {
  title: string;
  subtitle: string;
  tag?: string;
  onClick?: () => void;
}) {
  return (
    <div style={styles.resultRow} {...pressable(onClick)}>
      <div style={{ flex: 1 }}>
        <div style={styles.itemTitle}>{title}</div>
        <div style={styles.itemSub}>{subtitle}</div>
        {tag ? (
          <div style={{ marginTop: 8 }}>
            <Badge kind="neutral">{tag}</Badge>
          </div>
        ) : null}
      </div>
      <ChevronRightIcon />
    </div>
  );
}

function Badge({
  children,
  kind,
  compact = false,
}: {
  children: React.ReactNode;
  kind: "neutral" | "open" | "closed" | "benefit";
  // Versión más chica (ej. sobre la foto de "Bodegas recomendadas").
  compact?: boolean;
}) {
  const style =
    kind === "open"
      ? styles.badgeOpen
      : kind === "closed"
      ? styles.badgeClosed
      : kind === "benefit"
      ? styles.badgeBenefit
      : styles.badgeNeutral;

  return (
    <span style={compact ? { ...style, ...styles.badgeCompact } : style}>
      {children}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.metricBox}>
      <div style={styles.metricLabel}>{label}</div>
      <div style={styles.metricValue}>{value}</div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.infoBox}>
      <div style={styles.infoLabel}>{label}</div>
      <div style={styles.infoValue}>{value}</div>
    </div>
  );
}

function svgBase(path: React.ReactNode, props?: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {path}
    </svg>
  );
}

function MenuIcon() {
  return svgBase(
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  );
}

function PersonIcon() {
  return svgBase(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  );
}

function HomeIcon() {
  return svgBase(
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </>
  );
}

function MapIcon() {
  return svgBase(
    <>
      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
      <path d="M9 4v14" />
      <path d="M15 6v14" />
    </>
  );
}

function SearchIcon() {
  return svgBase(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  );
}

function CalendarIcon({ white = false }: { white?: boolean }) {
  return (
    <span style={{ color: white ? "#fff" : "currentColor" }}>
      {svgBase(
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </>
      )}
    </span>
  );
}

function WineIcon({
  white = false,
  size,
}: {
  white?: boolean;
  size?: number;
}) {
  return (
    <span style={{ color: white ? "#fff" : "currentColor" }}>
      {svgBase(
        <>
          <path d="M7 3h10c0 5-2 8-5 8s-5-3-5-8z" />
          <path d="M12 11v8" />
          <path d="M8 21h8" />
        </>,
        size ? { width: size, height: size } : undefined
      )}
    </span>
  );
}

function SparklesIcon({ white = false }: { white?: boolean }) {
  return (
    <span style={{ color: white ? "#fff" : "currentColor" }}>
      {svgBase(
        <>
          <path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z" />
        </>
      )}
    </span>
  );
}

function CheckIcon({
  white = false,
  size,
}: {
  white?: boolean;
  size?: number;
}) {
  return (
    <span style={{ color: white ? "#fff" : "currentColor" }}>
      {svgBase(
        <>
          <path d="M5 12l4 4 10-10" />
        </>,
        size ? { width: size, height: size } : undefined
      )}
    </span>
  );
}

function TrashIcon() {
  return svgBase(
    <>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    </>
  );
}

function ArrowLeftIcon() {
  return svgBase(
    <>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </>
  );
}

function ChevronRightIcon() {
  return svgBase(
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  );
}

function HeartIcon({ active }: { active: boolean }) {
  return svgBase(
    <>
      <path
        fill={active ? theme.text : "transparent"}
        d="M12 20s-7-4.4-9-8.7C1.4 8 3.2 5 6.6 5c2 0 3.1 1 5.4 3.4C14.3 6 15.4 5 17.4 5 20.8 5 22.6 8 21 11.3 19 15.6 12 20 12 20z"
      />
      <path d="M12 20s-7-4.4-9-8.7C1.4 8 3.2 5 6.6 5c2 0 3.1 1 5.4 3.4C14.3 6 15.4 5 17.4 5 20.8 5 22.6 8 21 11.3 19 15.6 12 20 12 20z" />
    </>
  );
}

function FunnelIcon() {
  return svgBase(
    <>
      <path d="M4 5h16l-6 7.5V19l-4 2v-8.5z" />
    </>
  );
}

function PlusIcon() {
  return svgBase(
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>,
    { width: 16, height: 16 }
  );
}

function MapPinIcon({ color, size = 16 }: { color?: string; size?: number }) {
  return svgBase(
    <>
      <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>,
    { width: size, height: size, stroke: color || theme.river }
  );
}

function ShoppingBagIcon({ white = false }: { white?: boolean }) {
  return (
    <span style={{ color: white ? "#fff" : "currentColor" }}>
      {svgBase(
        <>
          <path d="M6 8h12l-1 12H7L6 8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
      )}
    </span>
  );
}

function AgingIcon() {
  return svgBase(
    <>
      <path d="M12 3c-3 2.5-4.5 5.7-4.5 9s1.5 6.5 4.5 9c3-2.5 4.5-5.7 4.5-9s-1.5-6.5-4.5-9z" />
      <path d="M7.5 9h9" />
      <path d="M7.5 15h9" />
    </>,
    { width: 26, height: 26 }
  );
}

function ServingTempIcon() {
  return svgBase(
    <>
      <path d="M12 3a2 2 0 0 0-2 2v9.5a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2z" />
      <path d="M12 14V7" />
    </>,
    { width: 26, height: 26 }
  );
}

function TastingEyeIcon() {
  return svgBase(
    <>
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </>,
    { width: 26, height: 26 }
  );
}

function TastingNoseIcon() {
  return svgBase(
    <>
      <path d="M12 3v10a3 3 0 0 0 3 3" />
      <path d="M7 16a5 5 0 0 0 10 0" />
    </>,
    { width: 26, height: 26 }
  );
}

function TastingMouthIcon() {
  return svgBase(
    <>
      <path d="M4 12c3-2 6-2.6 8-2.6s5 0.6 8 2.6" />
      <path d="M4 12c3 2 6 2.6 8 2.6s5-0.6 8-2.6" />
    </>,
    { width: 26, height: 26 }
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    padding: "24px 16px 0 16px",
    position: "relative",
    flexShrink: 0,
  },
  headerTopRow: {
    display: "flex",
    justifyContent: "flex-start",
    marginBottom: 10,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    border: `1px solid ${theme.line}`,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: theme.text,
    position: "relative",
    zIndex: 3,
  },
  menuButtonActive: {
    width: 44,
    height: 44,
    borderRadius: 14,
    border: `1px solid ${theme.text}`,
    background: theme.text,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#fff",
    position: "relative",
    zIndex: 3,
  },
  shopListCardImage: {
    height: 140,
    borderRadius: 16,
    backgroundSize: "cover",
    backgroundPosition: "center",
    marginBottom: 12,
  },
  menuDropdown: {
    position: "absolute",
    top: 78,
    left: 18,
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 22,
    boxShadow: "0 16px 34px rgba(61, 23, 35, 0.12)",
    padding: 10,
    display: "grid",
    gap: 6,
    zIndex: 10,
  },
  menuItem: {
    border: 0,
    background: "transparent",
    padding: "10px 12px",
    borderRadius: 12,
    textAlign: "left",
    cursor: "pointer",
    color: theme.text,
    fontWeight: 700,
  },
  headerTitleWrap: {
    position: "relative",
    marginBottom: 0,
    overflow: "visible",
  },
  headerBrandArt: {
    display: "none",
    position: "absolute",
    objectFit: "contain",
    pointerEvents: "none",
    transform: "rotate(4deg)",
    zIndex: 1,
  },
  headerTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    color: theme.text,
    letterSpacing: -0.6,
    position: "relative",
    zIndex: 2,
    textAlign: "left",
  },
  searchBar: {
    marginTop: -33 ,
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 16,
    borderRadius: 20,
    border: `1px solid ${theme.line}`,
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    cursor: "pointer",
    position: "relative",
    zIndex: 2,
  },
  searchBarIconButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: 0,
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    color: theme.text,
  },
  searchBarInput: {
    flex: 1,
    border: 0,
    outline: "none",
    background: "transparent",
    fontSize: 14,
    color: theme.text,
    minWidth: 0,
  },
  content: {
    flex: 1,
    overflowY: "auto",
    padding: "18px 16px 16px 16px",
  },
  stack22: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: 22,
  },
  stack12: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: 12,
  },
  horizontalScroller: {
    display: "flex",
    gap: 14,
    overflowX: "auto",
    marginLeft: -16,
    marginRight: -16,
    paddingLeft: 16,
    paddingRight: 16,
    scrollPaddingLeft: 16,
    paddingBottom: 10,
    scrollSnapType: "x mandatory",
  },
  horizontalCard: {
    minWidth: 245,
    scrollSnapAlign: "start",
  },
  horizontalImageCard: {
    minWidth: 285,
    scrollSnapAlign: "start",
  },
  // Carrusel a sangre para EventCarouselCard con variant="full" (carruseles
  // de Agenda) — mismo mecanismo que wineCardScroller/wineCardButton, pero
  // aparte para no afectar horizontalScroller/horizontalCard, que comparten
  // Bodegas recomendadas, Tienda y "Actividades destacadas" de Inicio.
  eventCardFullScroller: {
    display: "flex",
    gap: 12,
    overflowX: "auto",
    paddingBottom: 10,
    marginLeft: -16,
    marginRight: -16,
    paddingLeft: 16,
    paddingRight: 16,
    scrollPaddingLeft: 16,
    scrollSnapType: "x proximity",
  },
  eventCardFull: {
    flex: "0 0 100%",
    scrollSnapAlign: "start",
    position: "relative",
    cursor: "pointer",
  },
  shopWineGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  shopWineCard: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 20,
    padding: 12,
    cursor: "pointer",
  },
  shopWineThumb: {
    position: "relative",
    height: 110,
    borderRadius: 14,
    background: theme.cream,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  shopCardHeartButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: "50%",
    border: 0,
    background: "rgba(255,255,255,0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
  },
  shopWineName: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    fontSize: 15,
    color: theme.text,
    lineHeight: 1.2,
  },
  shopWineWinery: {
    marginTop: 4,
    fontSize: 13,
    color: theme.subtext,
  },
  shopWinePrice: {
    marginTop: 10,
    fontWeight: 800,
    fontSize: 14,
    color: theme.text,
  },
  addToCartButton: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    border: 0,
    background: theme.wine,
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    marginTop: 10,
  },
  cartBar: {
    margin: "0 14px 10px 14px",
    background: theme.text,
    borderRadius: 20,
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 14px 30px rgba(20,20,16,0.25)",
    position: "relative",
    zIndex: 6,
    cursor: "pointer",
  },
  cartBarLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  cartBarBadge: {
    background: theme.wine,
    color: "#fff",
    borderRadius: 999,
    minWidth: 20,
    height: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 800,
    padding: "0 6px",
  },
  cartBarLabel: {
    color: "#fff",
    fontWeight: 700,
    fontSize: 14,
  },
  cartBarTotal: {
    color: "#fff",
    fontWeight: 800,
    fontSize: 15,
  },
  cartItemRow: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 22,
    padding: 14,
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  cartQuantityRow: {
    marginTop: 8,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  cartQtyButton: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    border: `1px solid ${theme.line}`,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontWeight: 700,
    color: theme.text,
  },
  cartQtyValue: {
    fontWeight: 700,
    color: theme.text,
    minWidth: 18,
    textAlign: "center",
  },
  cartItemRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
  },
  cartRemoveButton: {
    border: 0,
    background: "transparent",
    cursor: "pointer",
    color: theme.subtext,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  inputField: {
    width: "100%",
    padding: 14,
    borderRadius: 16,
    border: `1px solid ${theme.line}`,
    background: "#fff",
    fontSize: 14,
    color: theme.text,
    outline: "none",
  },
  orderConfirmPage: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: 32,
    background: `linear-gradient(135deg, ${theme.text} 0%, ${theme.river} 100%)`,
  },
  orderConfirmIcon: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.16)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  orderConfirmTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    color: "#fff",
    fontSize: 28,
    fontWeight: 700,
  },
  orderConfirmText: {
    marginTop: 12,
    color: "rgba(255,255,255,0.85)",
    fontSize: 15,
    lineHeight: 1.5,
    maxWidth: 280,
  },
  orderConfirmButton: {
    marginTop: 24,
    background: "#fff",
    color: theme.text,
    border: 0,
    borderRadius: 999,
    padding: "14px 22px",
    fontWeight: 700,
    cursor: "pointer",
  },
  rowGap12: {
    display: "flex",
    gap: 12,
  },
  rowGap10: {
    display: "flex",
    gap: 10,
    alignItems: "center",
  },
  rowGap10Wrap: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
  },
  rowGap8: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  rowBetweenTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  rowBetweenCenter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  chipsRow: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    paddingBottom: 2,
  },
  chip: {
    borderRadius: 999,
    padding: "12px 16px",
    fontSize: 13,
    fontWeight: 700,
    border: `1px solid ${theme.line}`,
    background: theme.paper,
    color: theme.subtext,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  chipActive: {
    borderRadius: 999,
    padding: "12px 16px",
    fontSize: 13,
    fontWeight: 700,
    border: `1px solid ${theme.wine}`,
    background: theme.wine,
    color: "#fff",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  homePhoto: {
    position: "relative",
    width: "100%",
    flexShrink: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "18px 18px 34px 18px",
    zIndex: 1,
  },
  homePhotoTopRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
  },
  glassButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.35)",
    background: "rgba(255,255,255,0.22)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#fff",
  },
  glassLogoBadge: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    padding: 2,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
  },
  homePhotoTextWrap: {
    position: "relative",
    zIndex: 2,
    // Empuja el bloque de texto al fondo del header, sin depender de tener
    // otro hermano flex arriba (homePhotoTopRow ya no existe).
    marginTop: "auto",
  },
  homePhotoTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    color: "#fff",
    fontSize: 30,
    lineHeight: 1.05,
    fontWeight: 700,
    letterSpacing: -0.6,
    textShadow: "0 2px 10px rgba(0,0,0,0.35)",
  },
  homePhotoSubtitle: {
    marginTop: 8,
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    lineHeight: 1.5,
    maxWidth: 300,
    textShadow: "0 1px 6px rgba(0,0,0,0.3)",
  },
  sheetSurface: {
    flex: "1 0 auto",
    minWidth: 0,
    background: theme.cream,
    borderRadius: "24px 24px 0 0",
    marginTop: -20,
    padding: "22px 16px 24px 16px",
    position: "relative",
    zIndex: 5,
  },
  screenScroll: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    overflowX: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  gradientCard: {
    borderRadius: 16,
    padding: 20,
    color: "#fff",
    background: `linear-gradient(135deg, ${theme.text} 0%, #17303f 55%, ${theme.river} 100%)`,
    boxShadow: "0 20px 40px rgba(10, 20, 30, 0.18)",
  },
  locationStatusRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: theme.valley,
    flexShrink: 0,
  },
  locationEyebrow: {
    fontSize: 12,
    fontWeight: 600,
    color: "rgba(255,255,255,0.8)",
  },
  locationGreeting: {
    marginTop: 10,
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 23,
    fontWeight: 600,
  },
  locationBody: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 1.5,
    color: "rgba(255,255,255,0.85)",
    maxWidth: 280,
  },
  homeGreetingSubtitle: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 1.5,
    color: theme.subtext,
  },
  decorativeMapImage: {
    display: "block",
    width: "100%",
    height: 180,
    objectFit: "cover" as const,
    borderRadius: 16,
    overflow: "hidden",
    // Los controles de Leaflet usan z-index altos: que no tapen otra cosa.
    isolation: "isolate",
  },
  compactLocationBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 18,
    padding: "12px 16px",
  },
  mapPinRow: {
    marginTop: 8,
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  mapPinText: {
    fontSize: 13,
    color: theme.subtext,
  },
  primaryButton: {
    marginTop: 14,
    borderRadius: 999,
    padding: "12px 18px",
    border: `1px solid ${theme.wineDark}`,
    background: theme.wineDark,
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryButton: {
    marginTop: 14,
    borderRadius: 999,
    padding: "12px 18px",
    border: `1px solid ${theme.line}`,
    background: theme.paper,
    color: theme.text,
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },
  secondarySoftButton: {
    marginTop: 14,
    borderRadius: 999,
    padding: "12px 18px",
    border: "1px solid rgba(255,255,255,0.24)",
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  backButton: {
    borderRadius: 999,
    padding: "12px 18px",
    border: `1px solid ${theme.line}`,
    background: theme.paper,
    color: theme.text,
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    justifySelf: "start",
    alignItems: "center",
    gap: 8,
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10,
  },
  card: {
    background: `linear-gradient(135deg, ${theme.card}, #f9f3ee)`,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 21,
    lineHeight: 1.2,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: -0.4,
  },
  sectionAction: {
    border: 0,
    background: "transparent",
    color: theme.river,
    fontWeight: 600,
    fontSize: 14,
    whiteSpace: "nowrap",
    flexShrink: 0,
    minHeight: 44,
    margin: "-12px -6px -12px 0",
    cursor: "pointer",
  },
  wineryLinkButton: {
    border: 0,
    background: "transparent",
    padding: 0,
    margin: 0,
    color: theme.river,
    font: "inherit",
    fontWeight: 700,
    textDecoration: "underline",
    cursor: "pointer",
  },
  itemTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    color: theme.text,
    fontSize: 15,
  },
  itemSub: {
    marginTop: 4,
    color: theme.subtext,
    fontSize: 14,
  },
  itemMeta: {
    marginTop: 10,
    color: theme.text,
    fontSize: 14,
  },
  placeText: {
    marginTop: 12,
    color: theme.subtext,
    lineHeight: 1.6,
    fontSize: 14,
  },
  featureText: {
    color: theme.text,
    fontWeight: 700,
    fontSize: 13,
    marginTop: 14,
  },
  badgeNeutral: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 700,
    background: theme.cream,
    color: theme.subtext,
    border: `1px solid ${theme.line}`,
  },
  badgeOpen: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 700,
    background: "#EEF4EA",
    color: theme.valley,
    border: "1px solid #D7E7D9",
  },
  badgeCompact: {
    padding: "3px 8px",
    fontSize: 10.5,
  },
  badgeClosed: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 700,
    background: "#F1EEEA",
    color: theme.text,
    border: `1px solid ${theme.line}`,
  },
  badgeBenefit: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: 700,
    background: "#F5E9EC",
    color: theme.text,
    border: "1px solid #E6DED5",
  },
  imageCard: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    overflow: "hidden",
    cursor: "pointer",
  },
  imageCardTop: {
    height: 120,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: 16,
  },
  regionCardTop: {
    height: 196,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: 16,
    position: "relative",
    overflow: "hidden",
  },
  regionArtImage: {
    position: "absolute",
    top: 6,
    right: -6,
    width: 150,
    opacity: 0.16,
    pointerEvents: "none",
  },
  imageCardBody: {
    padding: 16,
  },
  imageCardTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 20,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: -0.5,
    lineHeight: 1.15,
  },
  imageCardSub: {
    marginTop: 4,
    color: theme.subtext,
    fontSize: 13,
  },
  iconGlassButton: {
    width: 42,
    height: 42,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.16)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#fff",
  },
  iconBadgeWine: {
    width: 42,
    height: 42,
    borderRadius: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: theme.wine,
    color: "#fff",
  },
  regionPill: {
    display: "inline-flex",
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: 999,
    padding: "7px 12px",
    fontSize: 12,
    fontWeight: 700,
    border: "1px solid rgba(255,255,255,0.18)",
    color: "#fff",
    backdropFilter: "blur(4px)",
  },
  searchHeroCard: {
    position: "relative",
  },
  searchHeroArt: {
    display: "none",
    position: "absolute",
    top: -8,
    right: -10,
    width: 170,
    opacity: 0.14,
    pointerEvents: "none",
  },
  searchInputWrapBig: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 20,
    border: `1px solid ${theme.line}`,
    background: "#fff",
    position: "relative",
    zIndex: 2,
  },
  inputBig: {
    border: 0,
    outline: "none",
    width: "100%",
    fontSize: 16,
    background: "transparent",
    color: theme.text,
  },
  metricBox: {
    background: "#FAF8F5",
    border: `1px solid ${theme.line}`,
    borderRadius: 18,
    padding: 12,
  },
  metricLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: theme.subtext,
    fontWeight: 700,
  },
  metricValue: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: 800,
    color: theme.text,
  },
  detailTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 31,
    lineHeight: 1.02,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: -0.9,
    marginTop: 10,
  },
  wineHeroCard: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    overflow: "hidden",
  },
  wineCartCard: {
    background: theme.wine,
    borderRadius: 16,
    padding: 20,
    textAlign: "center",
  },
  wineCartCardLabel: {
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    marginBottom: 14,
  },
  wineCartCardButton: {
    width: "100%",
    background: "#fff",
    color: theme.wine,
    border: 0,
    borderRadius: 999,
    padding: "14px 18px",
    fontWeight: 800,
    fontSize: 15,
    cursor: "pointer",
  },
  wineDetailImage: {
    width: "100%" ,
    height: 360,
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  },
  wineInfoArea: {
    padding: 18,
  },
  wineHeroTopRow: {
    display: "flex",
    alignItems: "stretch",
  },
  wineRegionLogoCol: {
    width: 96,
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "16px 8px",
  },
  wineRegionLogoImg: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    objectFit: "cover",
    border: `1px solid ${theme.line}`,
  },
  wineRegionLogoLabel: {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 0.4,
    color: theme.subtext,
    textAlign: "center",
  },
  wineDetailTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 38,
    lineHeight: 1.02,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: -0.9,
    marginTop: 18,
  },
  wineVarietalLabel: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: 0.6,
    color: theme.text,
  },
  wineVintageLabel: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: 700,
    color: theme.gold,
  },
  wineDividerRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    margin: "20px 0",
  },
  wineDividerLine: {
    flex: 1,
    height: 1,
    background: theme.line,
  },
  wineDividerDiamond: {
    width: 6,
    height: 6,
    background: theme.wine,
    transform: "rotate(45deg)",
    flexShrink: 0,
  },
  wineRegionRepeat: {
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: 0.6,
    color: theme.wine,
  },
  wineStatsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
    marginTop: 24,
  },
  wineTastingGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 14,
    marginTop: 12,
  },
  thinDivider: {
    height: 1,
    background: theme.line,
    margin: "24px 0",
  },
  iconStat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: 6,
  },
  iconStatIcon: {
    color: theme.wine,
  },
  iconStatLabel: {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 0.4,
    color: theme.subtext,
  },
  iconStatValue: {
    fontSize: 13,
    fontWeight: 700,
    color: theme.text,
    lineHeight: 1.3,
  },
  detailImageCard: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    overflow: "hidden",
  },
  detailImageTop: {
    height: 210,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: 18,
    display: "flex",
    alignItems: "end",
  },
  shopLogoPanel: {
    height: 140,
    background: theme.cream,
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    borderBottom: `1px solid ${theme.line}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  profileHeroCard: {
    background: `linear-gradient(135deg, ${theme.wineDark}, ${theme.wine})`,
    border: "1px solid rgba(108,21,39,0.35)",
    borderRadius: 16,
    padding: 14,
    color: "#fff",
    display: "grid",
    gap: 12,
    position: "relative",
    overflow: "hidden",
  },
  profileArtImage: {
    display: "none",
    position: "absolute",
    right: -6,
    top: 6,
    width: 170,
    opacity: 0.12,
    pointerEvents: "none",
  },
  membershipTitle: {
    marginTop: 0,
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 32,
    fontWeight: 700,
    letterSpacing: -0.8,
  },
  membershipText: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 1.55,
    color: "rgba(255,255,255,0.86)",
  },
  savingsBigCard: {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 18,
  },
  savingsBigLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.72)",
    fontWeight: 700,
  },
  savingsBigValue: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: 800,
    lineHeight: 1,
  },
  savingsBigSub: {
    marginTop: 8,
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
  infoBox: {
    background: "#FAF8F5",
    border: `1px solid ${theme.line}`,
    borderRadius: 18,
    padding: 14,
  },
  infoLabel: {
    fontSize: 12,
    color: theme.subtext,
    fontWeight: 700,
  },
  infoValue: {
    marginTop: 6,
    color: theme.text,
    fontWeight: 800,
    fontSize: 14,
  },
  resultRow: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    padding: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  wineThumbSmall: {
    width: 56,
    height: 56,
    borderRadius: 14,
    background: theme.cream,
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    flexShrink: 0,
  },
  wineCardGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
  },
  wineGridCard: {
    background: theme.paper,
    border: `1px solid ${theme.line}`,
    borderRadius: 16,
    overflow: "hidden",
    cursor: "pointer",
    // Columna: el body ocupa el alto sobrante y la etiqueta queda al pie,
    // alineada con la de la otra tarjeta de la fila.
    display: "flex",
    flexDirection: "column",
  },
  wineGridCardPhoto: {
    height: 136,
    background: theme.cream,
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
  },
  wineGridCardBody: {
    padding: 10,
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  // Sin límite de líneas: el nombre del vino se lee completo.
  wineGridCardTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    color: theme.text,
    fontSize: 13,
    lineHeight: 1.3,
  },
  wineGridCardSubtitle: {
    marginTop: 4,
    color: theme.subtext,
    fontSize: 11,
  },
  bottomNavWrap: {
    flexShrink: 0,
    borderTop: `1px solid ${theme.line}`,
    background: theme.paper,
    paddingBottom: "env(safe-area-inset-bottom)",
  },
  bottomNav: {
    display: "grid",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    padding: "4px 4px 6px",
  },
  navItem: {
    border: 0,
    minHeight: 54,
    padding: 0,
    background: "transparent",
    color: theme.subtext,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  navItemActive: {
    border: 0,
    minHeight: 54,
    padding: 0,
    background: "transparent",
    color: theme.wine,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: -0.2,
    whiteSpace: "nowrap",
  },
  homeBleed: { margin: "-18px -16px -16px" },
  hero: { overflow: "hidden", transition: "background-color 320ms ease, color 320ms ease" },
  heroTop: { padding: "calc(22px + env(safe-area-inset-top)) 16px 0" },
  heroTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    fontSize: 36,
    lineHeight: 1,
    letterSpacing: "-0.035em",
    margin: 0,
  },
  heroTrack: {
    display: "flex",
    overflowX: "auto",
    overflowY: "hidden",
    scrollSnapType: "x mandatory",
    marginTop: 18,
  },
  heroSlide: {
    position: "relative",
    flex: "0 0 100%",
    height: 440,
    overflow: "hidden",
    border: 0,
    padding: 0,
    background: "transparent",
    color: "inherit",
    textAlign: "left",
    cursor: "pointer",
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
  },
  heroBottle: {
    position: "absolute",
    left: "max(52%, 184px)",
    top: 8,
    height: 540,
    transform: "rotate(9deg)",
    filter: "drop-shadow(0 18px 16px rgba(0,0,0,0.28))",
  },
  heroCaption: { position: "absolute", left: 16, bottom: 64, width: "44%" },
  heroWineName: {
    display: "block",
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    fontSize: 23,
    lineHeight: 1.05,
    letterSpacing: "-0.025em",
  },
  heroDots: {
    position: "relative",
    display: "flex",
    width: "fit-content",
    marginTop: -50,
    marginBottom: 30,
    paddingLeft: 8,
  },
  heroDot: {
    width: 20,
    height: 32,
    border: 0,
    padding: 0,
    background: "transparent",
    color: "inherit",
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
  },
  heroDotMark: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: "currentColor",
    transition: "transform 200ms ease, opacity 200ms ease",
  },
  journey: { overflow: "hidden" },
  journeySky: {
    position: "relative",
    padding: "calc(20px + env(safe-area-inset-top)) 16px 150px",
    background: "linear-gradient(#f9d9c0, #f3b9a8)",
    color: "#241b35",
  },
  journeyTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    fontSize: 44,
    lineHeight: 0.95,
    letterSpacing: "-0.04em",
    margin: 0,
  },
  journeyIntro: { margin: "12px 0 0", maxWidth: 300, fontSize: 16, lineHeight: 1.4 },
  journeyPeaks: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "100%",
    height: 134,
    display: "block",
  },
  journeyStop: { position: "relative", padding: "14px 0 78px" },
  journeyHill: {
    position: "absolute",
    left: 0,
    top: -58,
    width: "100%",
    height: 60,
    display: "block",
  },
  journeyRiver: {
    position: "absolute",
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
    display: "block",
    overflow: "visible",
    zIndex: 1,
    pointerEvents: "none",
  },
  journeyStopHead: { position: "relative", zIndex: 2, padding: "0 16px", maxWidth: 250 },
  journeyStopTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    fontSize: 34,
    lineHeight: 1,
    letterSpacing: "-0.035em",
    margin: 0,
  },
  journeyStopLink: {
    border: 0,
    background: "transparent",
    color: "inherit",
    padding: 0,
    minHeight: 44,
    fontSize: 15,
    fontWeight: 600,
    textDecoration: "underline",
    textUnderlineOffset: 4,
    cursor: "pointer",
  },
  journeyStopNote: { margin: "10px 0 24px", maxWidth: 210, fontSize: 15, lineHeight: 1.4 },
  journeyBottles: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    gap: 14,
    overflowX: "auto",
    padding: "6px 16px 0",
    scrollSnapType: "x proximity",
    scrollPaddingLeft: 16,
  },
  journeyBottle: {
    flex: "0 0 98px",
    border: 0,
    background: "transparent",
    color: "inherit",
    padding: 0,
    textAlign: "center",
    cursor: "pointer",
    scrollSnapAlign: "start",
    display: "flex",
    flexDirection: "column",
  },
  journeyBottleImage: {
    width: "100%",
    height: 236,
    objectFit: "contain",
    objectPosition: "bottom",
    display: "block",
    filter: "drop-shadow(0 10px 8px rgba(0,0,0,0.28))",
  },
  journeyBottleName: { marginTop: 12, fontSize: 13, fontWeight: 600, lineHeight: 1.25 },
  grapeTile: {
    position: "relative",
    flex: "0 0 136px",
    height: 124,
    border: 0,
    borderRadius: 16,
    overflow: "hidden",
    padding: 12,
    display: "flex",
    alignItems: "flex-start",
    textAlign: "left",
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    fontSize: 17,
    lineHeight: 1.1,
    cursor: "pointer",
    scrollSnapAlign: "start",
  },
  grapeTileBottle: {
    position: "absolute",
    left: 72,
    top: 34,
    height: 230,
    transform: "rotate(9deg)",
  },
  ficha: { margin: "-18px -16px 0" },
  fichaHero: {
    position: "relative",
    height: 580,
    overflow: "hidden",
  },
  fichaWord: {
    position: "absolute",
    left: 14,
    top: 84,
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    letterSpacing: "-0.04em",
    lineHeight: 0.86,
  },
  fichaBottle: {
    position: "absolute",
    left: "max(52%, 184px)",
    top: 66,
    height: 590,
    transform: "rotate(9deg)",
    filter: "drop-shadow(0 18px 16px rgba(0,0,0,0.28))",
  },
  fichaBar: {
    position: "absolute",
    left: 8,
    right: 8,
    top: "calc(10px + env(safe-area-inset-top))",
    display: "flex",
    justifyContent: "space-between",
  },
  fichaIconButton: {
    width: 48,
    height: 48,
    border: 0,
    borderRadius: "50%",
    background: "transparent",
    color: "inherit",
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
  },
  fichaHeadline: { position: "absolute", left: 16, bottom: 52, width: "46%" },
  fichaName: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1.05,
    margin: 0,
    overflowWrap: "break-word",
  },
  fichaWinery: { marginTop: 10, fontSize: 15, lineHeight: 1.35 },
  fichaSheet: {
    position: "relative",
    marginTop: -28,
    borderRadius: "28px 28px 0 0",
    background: theme.paper,
    padding: "26px 16px 0",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: 24,
  },
  fichaText: { margin: 0, fontSize: 17, lineHeight: 1.5, color: theme.text },
  fichaFacts: {
    margin: 0,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "18px 20px",
  },
  fichaFactLabel: { fontSize: 14, color: theme.subtext },
  fichaFactValue: {
    margin: "2px 0 0",
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    fontSize: 18,
    lineHeight: 1.2,
    color: theme.text,
  },
  fichaTasting: { margin: "12px 0 0", fontSize: 16, lineHeight: 1.5, color: theme.subtext },
  fichaAction: {
    width: "100%",
    minHeight: 56,
    border: 0,
    borderRadius: 999,
    background: DARK_INK,
    color: "#fff",
    fontSize: 17,
    fontWeight: 600,
    cursor: "pointer",
  },
  splashPage: {
    height: "100vh",
    width: "100%",
    background: `radial-gradient(circle at 50% 45%, #ffffff 0%, ${theme.cream} 65%)`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  splashLogoEntranceWrap: {
    animation: "splashLogoEntrance 900ms cubic-bezier(0.23, 1, 0.32, 1) both",
    // El logo es un JPEG con fondo blanco: así se funde con el crema.
    mixBlendMode: "multiply",
  },
  splashLogoWrap: {
    position: "relative",
    width: "min(72vw, 300px)",
  },
  splashShimmerOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(115deg, transparent 42%, rgba(255,255,255,0.65) 50%, transparent 58%)",
    backgroundSize: "300% 100%",
    backgroundPosition: "-120% 0",
    backgroundRepeat: "no-repeat",
    animation: "splashShimmer 700ms ease-in-out 700ms 1",
    pointerEvents: "none",
  },
  splashLogo: {
    width: "100%",
    height: "auto",
    display: "block",
  },
  ageGatePage: {
    height: "100vh",
    width: "100%",
    background: `radial-gradient(circle at 50% 45%, #ffffff 0%, ${theme.cream} 65%)`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ageGateCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "min(84vw, 320px)",
    textAlign: "center",
  },
  ageGateLogo: {
    width: 200,
    height: "auto",
    marginBottom: 28,
    mixBlendMode: "multiply",
  },
  ageGateYes: {
    width: "100%",
    minHeight: 52,
    borderRadius: 999,
    border: 0,
    background: theme.wine,
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
  },
  ageGateNo: {
    width: "100%",
    minHeight: 52,
    marginTop: 10,
    borderRadius: 999,
    border: `1px solid ${theme.line}`,
    background: "transparent",
    color: theme.text,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
  },
  ageGateQuestion: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontSize: 24,
    fontWeight: 700,
    color: theme.text,
    margin: 0,
    marginBottom: 20,
  },
};
