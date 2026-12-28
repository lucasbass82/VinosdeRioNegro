
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, ZoomControl, useMap } from "react-leaflet";
import { BrandLogo, LOGO_ANIMATION_MS, LOGO_FROM_ICON_MS } from "./BrandLogo";
import oliviasYSaboresPhoto from "./assets/fichas-eventos/olivas-y-sabores.png";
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
import storePhoto from "./assets/otros/tienda-carrito.webp";
import agendaPhoto from "./assets/otros/agenda-brindis-copas.webp";
import bodegaMirasPhoto from "./assets/bodega-fotos/bodega-miras.png";
import bodegaAnielloPhoto from "./assets/bodega-fotos/bodega-aniello.png";
import bodegaHumbertoCanalePhoto from "./assets/bodega-fotos/bodega-humberto-canale.png";
import bodegaVideladDornaPhoto from "./assets/bodega-fotos/bodega-videla-dorna.png";
import bodegaWapisaPhoto from "./assets/bodega-fotos/bodega-wapisa.png";
import fincaFraschettiPhoto from "./assets/bodega-fotos/finca-fraschetti.png";
// Renombrado en disco desde boton-finca-fraschetti-pinot-noir.png: ese nombre
// ya lo usaba el botón de Inicio (v7, sin borde) — este es la versión limpia
// nueva, solo para esta Experiencia (ver nueva-experiencia-cordillera-estepa.txt).

// Tarjetas "botón" + fichas de los 16 vinos destacados de Inicio
// ("Vinos Cerca Tuyo" y "Vinos recomendados"). Ver HOME_NEARBY_CARDS /
// HOME_RECOMMENDED_CARDS más abajo.


import bodegaVinasDeLuciaPhoto from "./assets/bodega-fotos/bodega-vinas-de-lucia.jpg";
import bodegaFamiliaHerreroPhoto from "./assets/bodega-fotos/bodega-familia-herrero.jpg";
import bodegaDonAmaroPhoto from "./assets/bodega-fotos/bodega-don-amaro.jpg";
import bodegaEnclaveSurPhoto from "./assets/bodega-fotos/bodega-enclave-sur.jpg";
import bodegaTrinaPhoto from "./assets/bodega-fotos/bodega-trina.jpg";
import bodegaFamiliaDeBernardiPhoto from "./assets/bodega-fotos/bodega-familia-de-bernardi.jpg";
import bodegaRiberaDelCuarzoPhoto from "./assets/bodega-fotos/bodega-ribera-del-cuarzo.jpg";
import bodegaRivusPhoto from "./assets/bodega-fotos/bodega-rivus.png";
import bodegaUnRefugioPhoto from "./assets/bodega-fotos/bodega-un-refugio.png";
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
  // Solo en Agenda, no en "Eventos destacados" de Inicio.
  onlyAgenda?: boolean;
  // Evento inventado para mostrar la app: se avisa en la tarjeta y en la ficha.
  example?: boolean;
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

// Todo lo que se vende: un vino suelto, una caja o un curso.
type ShopProduct = {
  id: string;
  kind: "wine" | "box" | "course";
  name: string;
  detail: string;
  color: WineColor;
  images: string[];
};

type CartItem = {
  product: ShopProduct;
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
  card: "#f2e8da",
  text: "#141410",
  subtext: "#6b635b",
  line: "#E6DED5",
  wine: "#a83248",
  wineDark: "#a83248",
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
  // EJEMPLOS para mostrar la app: al confirmar uno, sacarle "example". Tienen fecha real, así que desaparecen solos cuando pasan.
  {
    id: "e4",
    title: "Sauvignon Blanc frente al río",
    place: "Vinoteca Piquillín",
    when: "Viernes 8 de enero · 20:00",
    city: "Viedma",
    benefit: "1 copa de regalo",
    timeframe: "finde",
    startDate: "2027-01-08",
    endDate: "2027-01-08",
    example: true,
  },
  {
    id: "e5",
    title: "Atardecer de rosados",
    place: "Rústica Vinoteca",
    when: "Sábado 16 de enero · 19:30",
    city: "Las Grutas",
    benefit: "2x1 en la primera copa",
    timeframe: "finde",
    startDate: "2027-01-16",
    endDate: "2027-01-16",
    example: true,
  },
  {
    id: "e6",
    title: "Noche de Cabernet Franc",
    place: "Tinto Vinería",
    when: "Viernes 22 de enero · 20:30",
    city: "San Carlos de Bariloche",
    benefit: "10% OFF socios",
    timeframe: "finde",
    startDate: "2027-01-22",
    endDate: "2027-01-22",
    example: true,
  },
  {
    id: "e7",
    title: "Merlot y picada",
    place: "Vinoteca Río Tinto",
    when: "Sábado 26 de diciembre · 20:00",
    city: "Viedma",
    benefit: "Picada incluida",
    timeframe: "finde",
    startDate: "2026-12-26",
    endDate: "2026-12-26",
    example: true,
    onlyAgenda: true,
  },
  {
    id: "e8",
    title: "Chardonnay, quesos y olivas",
    place: "Vinoteca Olivas y Sabores",
    when: "Jueves 14 de enero · 19:30",
    city: "Viedma",
    benefit: "10% OFF socios",
    timeframe: "finde",
    startDate: "2027-01-14",
    endDate: "2027-01-14",
    example: true,
    onlyAgenda: true,
  },
  {
    id: "e9",
    title: "Trousseau, la uva rara",
    place: "Vinoteca Vinopolitan",
    when: "Sábado 30 de enero · 20:30",
    city: "Viedma",
    benefit: "1 copa de regalo",
    timeframe: "finde",
    startDate: "2027-01-30",
    endDate: "2027-01-30",
    example: true,
    onlyAgenda: true,
  },
];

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
  tagline: string;
  date?: string;
  place: string;
  type: string;
  about: string[];
  // Vinos que se prueban, por id: dan las botellas y el color del evento.
  wines: string[];
  buttonLabel: string;
  onButtonClick: (event: EventItem) => void;
};

function goToEventPlace(event: EventItem) {
  const address = addressForPlace(event.place);
  if (address) openInMaps(address);
}

const FEATURED_EVENTS: Record<string, FeaturedEventConfig> = {
  e1: {
    tagline: "Gastronomía, vinos y experiencias en la Patagonia",
    date: "Del 5 al 12 de octubre de 2026",
    place: "San Carlos de Bariloche",
    type: "Festival gastronómico, para todo público",
    about: [
      "Bariloche a la Carta es un encuentro único que celebra la gastronomía patagónica, reuniendo a los mejores chefs, productores, bodegas y cervecerías de la región. Durante una semana, Bariloche se convierte en el escenario de sabores, experiencias y cultura gastronómica, con menús especiales, ferias, clases, catas y mucho más.",
    ],
    wines: [],
    buttonLabel: "Quiero más info",
    onButtonClick: () =>
      window.open("https://barilochealacarta.com/", "_blank", "noopener"),
  },
  e2: {
    tagline: "Seis regiones, un mismo varietal, infinitas sensaciones",
    date: "Sábado 24 de octubre · 20:30",
    place: "Olivas y Sabores, Viedma",
    type: "Cata y gastronomía, público general",
    about: [
      "Un viaje por Río Negro a través de seis Pinot Noir. Una selección que recorre nuestra Ruta del Vino, desde la Cordillera hasta el Mar, atravesando cinco regiones vitivinícolas únicas.",
      "Cada paisaje imprime su identidad: distintos climas, suelos y terroirs dan origen a vinos con personalidad propia. En esta edición, la experiencia se completa con una propuesta gastronómica especialmente diseñada para realzar cada copa, con sabores regionales y productos locales.",
    ],
    wines: ["v39", "v175", "v16", "v5", "v44", "v6"],
    buttonLabel: "¡Quiero ir!",
    onButtonClick: (event) => {
      const address = addressForPlace(event.place);
      if (address) openInMaps(address);
    },
  },
  e3: {
    tagline: "Una noche para descubrir la esencia del Alto Valle",
    place: "Vinopolitan, Viedma",
    type: "Cata y gastronomía, público general",
    about: [
      "Te invitamos a una cata única donde el Malbec es protagonista, expresando toda la identidad del Alto Valle de Río Negro. Etiquetas seleccionadas que reflejan la diversidad de suelos, climas y estilos de una región que se consolida como uno de los grandes terruños del país.",
      "Guiados por especialistas, recorreremos aromas, texturas y matices que hacen del Malbec patagónico una experiencia inigualable, acompañados por una propuesta gastronómica especialmente diseñada para realzar cada copa.",
    ],
    wines: ["v18", "v204", "v135", "v115", "v190"],
    buttonLabel: "Cómo llegar",
    onButtonClick: () =>
      window.open(
        "https://www.google.com/maps/search/?api=1&query=-40.8191635,-62.9852614",
        "_blank",
        "noopener"
      ),
  },
  e4: {
    tagline: "Cinco blancos frescos para arrancar el verano",
    place: "Piquillín, Viedma",
    type: "Cata, público general",
    about: ["Una cata para conocer el Sauvignon Blanc rionegrino: cítrico, fresco y distinto según nazca en el valle o cerca del mar.", "Probamos cinco etiquetas, de la brisa atlántica de San Javier al Alto Valle, con algo rico para acompañar."],
    wines: ["v54", "v8", "v83", "v103", "v188"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
  },
  e5: {
    tagline: "Rosados bien fríos, cerca del mar",
    place: "Rústica Vinoteca, Las Grutas",
    type: "Cata, público general",
    about: ["Cinco rosados de Río Negro para tomar bien fríos mientras cae el sol en Las Grutas.", "De Malbec, de Merlot y de Pinot Noir: el mismo color, historias distintas."],
    wines: ["v43", "v10", "v71", "v48", "v202"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
  },
  e6: {
    tagline: "La otra gran tinta de la Patagonia",
    place: "Tinto Vinería, Bariloche",
    type: "Cata, público general",
    about: ["El Cabernet Franc encontró en Río Negro un lugar ideal. En esta noche recorremos cinco versiones, del Valle Medio al Alto Valle.", "Una cata guiada, para quienes ya aman el Malbec y quieren dar un paso más."],
    wines: ["v33", "v78", "v138", "v164", "v182"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
  },
  e7: {
    tagline: "Cinco Merlot del Alto Valle y una picada para compartir",
    place: "Río Tinto, Viedma",
    type: "Cata, público general",
    about: ["El Merlot es uno de los clásicos de la provincia: suave, frutado y fácil de querer.", "Cinco etiquetas del Alto Valle y una picada en el medio de la mesa. Ideal para venir en grupo."],
    wines: ["v2", "v64", "v15", "v81", "v181"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
  },
  e8: {
    tagline: "Un blanco, muchas maneras de acompañarlo",
    place: "Olivas y Sabores, Viedma",
    type: "Cata, público general",
    about: ["Cinco Chardonnay rionegrinos con quesos, olivas y productos de la región.", "Para descubrir qué cambia en la copa cuando cambia lo que hay en el plato."],
    wines: ["v9", "v28", "v56", "v67", "v187"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
  },
  e9: {
    tagline: "Cuatro botellas de una uva que casi nadie probó",
    place: "Vinopolitan, Viedma",
    type: "Cata, público general",
    about: ["El Trousseau es una uva poco común en el mundo, y en Río Negro hay bodegas que la cuidan hace décadas.", "Probamos cuatro, todos del Alto Valle: livianos, perfumados y muy distintos a un tinto clásico."],
    wines: ["v62", "v73", "v121", "v173"],
    buttonLabel: "Cómo llegar",
    onButtonClick: goToEventPlace,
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

// App instalada: antes de la nuestra, el celular muestra su propia pantalla con el ícono.
const OPENED_FROM_ICON = window.matchMedia("(display-mode: standalone)").matches;

type UserLocationState =
  | { status: "idle" }
  | { status: "unavailable" }
  | { status: "denied" }
  | { status: "granted"; coords: Coords };

// Nunca bloquea: sin soporte, sin permiso o mientras no responde, el estado
// se queda en algo distinto de "granted" y todo lo que dependa de esto usa
// su fallback normal (ver distanceLabelFromCoords / sortWineriesByDistance).
function useUserLocation(enabled: boolean): UserLocationState {
  const [state, setState] = useState<UserLocationState>({ status: "idle" });

  useEffect(() => {
    if (!enabled) return;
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
  }, [enabled]);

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
// Vinos elegidos a mano, en orden: salen en Inicio (HOME_HERO_WINES) y encabezan el recorrido de su región; después
// va un vino por bodega y al final todos los demás (ver JOURNEY).
const HOME_PICKS = [
  "v16", "v9", "v2", "v1", "v39", "v28", "v6", "v44",
  "v11", "v10", "v75", "v3", "v7", "v5", "v19", "v43",
];

// Etiquetas modernas: abren Inicio y la Tienda. Antigua va primera (regla de
// negocio); las demás rotan día a día para que no salgan siempre las mismas.
const FRESH_LABELS = [
  "v10", "v74", "v37", "v108", "v110", "v148", "v169", "v193", "v181", "v36",
  "v173", "v99", "v125", "v200", "v192", "v116",
];
// Etiquetas clásicas, con la misma regla.
const CLASSIC_LABELS = [
  "v12", "v39", "v2", "v6", "v75", "v44", "v7", "v3", "v175", "v19", "v28", "v43",
];

function rotateDaily(ids: string[]): Wine[] {
  const [first, ...rest] = ids;
  const day = Math.floor(Date.now() / 86400000);
  // De a cuatro: cada día aparece otro grupo adelante.
  const from = (day * 4) % rest.length;
  return winesById([first, ...rest.slice(from), ...rest.slice(0, from)]);
}

type JourneyStop = {
  region: RegionKey;
  title: string;
  color: string;
  ink: string;
  wines: Wine[];
  wineCount: number;
  wineryCount: number;
};

const JOURNEY: JourneyStop[] = (
  [
    { region: "cordillera", color: "#705675", ink: "#fff" },
    { region: "alto-valle", color: "#52694a", ink: "#fff" },
    { region: "valle-medio", color: "#a9b57f", ink: "#1f2a0c" },
    { region: "linea-sur", color: "#dab273", ink: "#2e1c02" },
    { region: "mar", color: "#3d6b80", ink: "#fff" },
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
      if (chosen.includes(w)) return;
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
  Malbec: { bg: "#a83c47", word: "#e3a9a9", ink: "#fff" },
  "Pinot Noir": { bg: "#a3c3cd", word: "#dbe9ec", ink: DARK_INK },
  Merlot: { bg: "#6f5682", word: "#bfa9cf", ink: "#fff" },
  "Cabernet Sauvignon": { bg: "#3f6857", word: "#a3c4b4", ink: "#fff" },
  "Cabernet Franc": { bg: "#dc9a73", word: "#f3d2bb", ink: DARK_INK },
  Syrah: { bg: "#50578a", word: "#b6bbdc", ink: "#fff" },
  Trousseau: { bg: "#dcabb1", word: "#f2d9dc", ink: DARK_INK },
  "Petit Verdot": { bg: "#48667f", word: "#aec4d6", ink: "#fff" },
  Blend: { bg: "#d1a868", word: "#efd9b0", ink: DARK_INK },
  Rosé: { bg: "#eccbbe", word: "#d99a88", ink: DARK_INK },
  Naranjo: { bg: "#e2ae7b", word: "#f5dcbf", ink: DARK_INK },
  Chardonnay: { bg: "#e8d08a", word: "#f7eac3", ink: DARK_INK },
  "Sauvignon Blanc": { bg: "#bcc890", word: "#e2e9c8", ink: DARK_INK },
  "Sauvignon Gris": { bg: "#b0c1b2", word: "#dbe5da", ink: DARK_INK },
  Torrontés: { bg: "#e3c380", word: "#f5e4bf", ink: DARK_INK },
  Semillón: { bg: "#abcdbf", word: "#daebe3", ink: DARK_INK },
  Riesling: { bg: "#acc9cd", word: "#dceaec", ink: DARK_INK },
  Gewürztraminer: { bg: "#cbaece", word: "#eadcec", ink: DARK_INK },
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

// ---- Color de cada lugar y sección ----
// La misma paleta en toda la app: las bodegas llevan el color de su región
// (el del recorrido de Ruta del Vino), los vinos el de su uva.
const BRAND_FONT = '"Bricolage Grotesque", "Inter", sans-serif';
const VIOLET: WineColor = { bg: "#4a3853", word: "#c5b1d0", ink: "#fff" };
const YELLOW: WineColor = GRAPE_COLORS.Chardonnay;
const PEACH: WineColor = { bg: "#f1dcc4", word: "#f9ecdd", ink: DARK_INK };

const REGION_COLOR = Object.fromEntries(
  JOURNEY.map((stop) => [stop.region, { bg: stop.color, word: stop.ink, ink: stop.ink }])
) as Record<RegionKey, WineColor>;

// Vinotecas: no tienen color propio, van alternando.
const SHOP_COLORS: WineColor[] = [
  GRAPE_COLORS["Pinot Noir"],
  GRAPE_COLORS.Chardonnay,
  GRAPE_COLORS.Trousseau,
  GRAPE_COLORS["Sauvignon Blanc"],
];
function shopColor(shop: Shop): WineColor {
  return SHOP_COLORS[SHOPS.indexOf(shop) % SHOP_COLORS.length] ?? YELLOW;
}

function winesById(ids: string[]): Wine[] {
  return ids
    .map((id) => WINES.find((w) => w.id === id))
    .filter((w): w is Wine => Boolean(w));
}

// Lámina de color de una sección, con blanco alrededor.
function Band({ color, children }: { color: WineColor; children: React.ReactNode }) {
  return (
    <section style={{ ...styles.band, background: color.bg, color: color.ink }}>{children}</section>
  );
}

// Lámina de color con las botellas asomando al pie: eventos, cajas y cursos.
function PosterCard({
  color,
  eyebrow,
  title,
  text,
  pill,
  wines,
  onClick,
  favorite,
  footer,
}: {
  color: WineColor;
  footer?: React.ReactNode;
  eyebrow?: string;
  title: string;
  text?: string;
  pill?: string;
  wines: Wine[];
  onClick?: () => void;
  favorite?: { active: boolean; onToggle: () => void };
}) {
  return (
    <div
      style={{
        ...styles.poster,
        background: color.bg,
        color: color.ink,
        paddingBottom: wines.length > 0 && !footer ? 0 : 20,
        cursor: onClick ? "pointer" : undefined,
      }}
      {...pressable(onClick)}
    >
      {eyebrow && <div style={styles.posterEyebrow}>{eyebrow}</div>}
      <div style={styles.posterTitle}>{title}</div>
      {text && <div style={styles.posterText}>{text}</div>}
      {pill && <div style={{ ...styles.posterPill, background: color.ink, color: color.bg }}>{pill}</div>}
      {wines.length > 0 && (
        <div aria-hidden="true" style={styles.posterBottles}>
          {wines.slice(0, 6).map((w) => (
            <img key={w.id} src={w.image} alt="" loading="lazy" style={styles.posterBottle} />
          ))}
        </div>
      )}
      {footer}
      {favorite && (
        <button
          style={{ ...styles.fichaIconButton, position: "absolute", top: 6, right: 6 }}
          aria-label={favorite.active ? "Quitar de guardados" : "Guardar"}
          onClick={(e) => {
            e.stopPropagation();
            favorite.onToggle();
          }}
        >
          <HeartIcon active={favorite.active} />
        </button>
      )}
    </div>
  );
}

// Renglón de color de las listas de bodegas, vinotecas y vinos de una caja.
function ColorRow({
  color,
  image,
  fit = "cover",
  mark,
  title,
  subtitle,
  text,
  onClick,
}: {
  color: WineColor;
  image: string | null;
  // "logo": entero sobre blanco. "bottle": botella recortada sobre el color.
  fit?: "cover" | "logo" | "bottle";
  mark?: React.ReactNode;
  title: string;
  subtitle: string;
  text?: string;
  onClick: () => void;
}) {
  return (
    <div
      style={{ ...styles.colorRow, background: color.bg, color: color.ink }}
      {...pressable(onClick)}
    >
      <div
        style={{
          ...styles.colorRowImage,
          backgroundColor: fit === "logo" ? "#fff" : "transparent",
          backgroundSize: fit === "cover" ? "cover" : "contain",
          backgroundOrigin: "content-box",
          padding: fit === "logo" ? 8 : 0,
          ...(image ? { backgroundImage: `url('${image}')` } : {}),
        }}
      >
        {!image && mark}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={styles.colorRowTitle}>{title}</div>
        <div style={{ marginTop: 4, fontSize: 14, lineHeight: 1.35 }}>{subtitle}</div>
        {text && <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.4 }}>{text}</div>}
      </div>
      <ChevronRightIcon />
    </div>
  );
}

// Arriba de las fichas de bodega, vinoteca y evento: volver, guardar y el
// nombre en grande sobre su color.
function PlaceHero({
  color,
  title,
  subtitle,
  onBack,
  favorite,
  children,
}: {
  color: WineColor;
  title: string;
  subtitle: React.ReactNode;
  onBack: () => void;
  favorite: { active: boolean; onToggle: () => void };
  children?: React.ReactNode;
}) {
  const longestWord = Math.max(...title.split(" ").map((w) => w.length));
  return (
    <div style={{ ...styles.placeHero, background: color.bg, color: color.ink }}>
      <div style={{ display: "flex", justifyContent: "space-between", margin: "0 -8px" }}>
        <button style={styles.fichaIconButton} onClick={onBack} aria-label="Volver">
          <ArrowLeftIcon />
        </button>
        <button
          style={styles.fichaIconButton}
          aria-label={favorite.active ? "Quitar de guardados" : "Guardar"}
          aria-pressed={favorite.active}
          onClick={favorite.onToggle}
        >
          <HeartIcon active={favorite.active} />
        </button>
      </div>
      <h1
        style={{
          ...styles.placeTitle,
          fontSize: longestWord > 11 ? 36 : title.length > 26 ? 38 : 46,
        }}
      >
        {title}
      </h1>
      <div style={{ marginTop: 10, fontSize: 16, lineHeight: 1.4 }}>{subtitle}</div>
      {children}
    </div>
  );
}

function Facts({ items }: { items: Array<[string, string | undefined | false]> }) {
  return (
    <dl style={styles.fichaFacts}>
      {items.map(([label, value]) =>
        value ? (
          <div key={label} style={label === "Dirección" ? { gridColumn: "1 / -1" } : undefined}>
            <dt style={styles.fichaFactLabel}>{label}</dt>
            <dd style={styles.fichaFactValue}>{value}</dd>
          </div>
        ) : null
      )}
    </dl>
  );
}

// Descripción larga de cada bodega (antes estaba escrita dentro de una imagen).
const WINERY_ABOUT: Record<string, string[]> = {
  "w1": [
    "Bodega patagónica enfocada en Pinot Noir, con visitas, degustaciones y una propuesta que refleja la identidad del Alto Valle. Un proyecto familiar que combina respeto por el terruño, trabajo artesanal y la búsqueda constante de vinos auténticos y de gran expresión."
  ],
  "w2": [
    "Proyecto del Alto Valle con una fuerte identidad patagónica, donde la naturaleza, la familia y el trabajo en el viñedo se expresan en cada vino. Bodega Aniello elabora etiquetas auténticas y de gran carácter, que reflejan el terroir único de Mainqué y la esencia de Río Negro."
  ],
  "w2a": [
    "Proyecto del Alto Valle con una amplia línea de vinos que combina tradición e innovación, desde la línea UN hasta Bellaco Malcriado. En Cervantes, Antigua Bodega Patagónica elabora vinos que expresan la identidad del territorio rionegrino, con uvas propias y un fuerte compromiso con la calidad."
  ],
  "w3": [
    "Bodega histórica de Río Negro, pionera en la vitivinicultura patagónica desde 1909. Humberto Canale combina tradición, innovación y un profundo respeto por el terruño, elaborando vinos de gran expresión que reflejan la identidad del Alto Valle y la esencia de la Patagonia."
  ],
  "w4": [
    "Bodega familiar del Valle Medio con fuerte raíz territorial, donde la tradición y el trabajo en el viñedo se reflejan en vinos de perfil rionegrino. Videla Dorna combina experiencia, dedicación y respeto por la tierra para elaborar etiquetas auténticas que expresan la identidad de la región."
  ],
  "w5": [
    "Bodega con impronta atlántica, donde la brisa del mar y el carácter patagónico se expresan en vinos frescos y de gran identidad. Wapisa propone una mirada singular, vinculada al mar, que se refleja en cada una de sus etiquetas."
  ],
  "w6": [
    "Bodega pionera en la Comarca de Los Andes, con viñedos a los pies del cerro Piltriquitrón. Elabora vinos de alta gama, 100% naturales, con prácticas orgánicas y trabajo artesanal, que reflejan la pureza y el carácter único de la región."
  ],
  "w7": [
    "Emprendimiento familiar desde 2004, marca Savu, uno de los pocos proyectos del Valle Inferior de Río Negro, con influencia marítima atlántica."
  ],
  "w8": [
    "Mini emprendimiento familiar en Guardia Mitre, sobre la costa del Río Negro. Producción a pequeña escala, sin visitas turísticas confirmadas."
  ],
  "w9": [
    "Bodega y olivar de la familia Mañana en San Antonio Oeste, primer vino elaborado en la región, parte del circuito Caminos del Vino."
  ],
  "w10": [
    "Proyecto del Grupo Trafen, con chacras en Choele Choel, Darwin, Luis Beltrán y Paso Piedra, en el Valle Medio. Venta directa y entrega a domicilio."
  ],
  "w11": [
    "Proyecto familiar que revitalizó viñedos antiguos del Valle de Río Colorado desde 2021, con un blend de Malbec insignia de tres suelos distintos."
  ],
  "w12": [
    "La bodega más austral de Río Negro (2011), con prácticas orgánicas y biodinámicas. Su Pinot Noir 2020 obtuvo 95 puntos del crítico Tim Atkin."
  ],
  "w13": [
    "Viñedo único en Valle Azul, con suelos de ceniza y cuarzo de origen volcánico. Marca Araucana, boutique orientada a exportación, liderada por Felipe Menéndez desde 2018."
  ],
  "w14": [
    "Vinos de autor. Viticultura de precisión, producción limitada y biológica. Proyecto familiar que busca expresar la identidad del Alto Valle en cada copa."
  ],
  "w15": [
    "Pequeño emprendimiento familiar, impulsado por la pasión por el vino. Desde hace más de 15 años elaboran vinos en bodegas amigas de la región y hoy continúan el proyecto con sus propias uvas, dando origen a Primo Bacio, el primer vino de su viñedo."
  ],
  "w16": [
    "Bodega familiar del Alto Valle, con producción en tres chacras propias y venta directa de sus vinos. Un proyecto que combina tradición, trabajo en familia y el carácter único de la región."
  ],
  "w17": [
    "Bodega boutique familiar ubicada en Cervantes, sobre la barda del Alto Valle. Desde 2003 elaboran vinos de autor con uvas de su propio viñedo orgánico, donde el viento y la amplitud térmica dan origen a vinos de carácter patagónico y partidas limitadas."
  ],
  "w18": [
    "Negocio familiar de Fernández Oro fundado en 1957, dedicado a la elaboración de vinos y frutos secos. Una tradición que combina experiencia, calidad y el carácter único del Alto Valle de Río Negro."
  ],
  "w19": [
    "Bodega familiar de Fernández Oro (familia Rastrilla), con su línea Pincén, en el circuito Caminos del Vino. Elabora vinos que expresan el carácter del Alto Valle de Río Negro, combinando tradición, trabajo en el viñedo y una producción cuidada."
  ],
  "w20": [
    "Bodega de General Roca especializada en espumantes elaborados por método champenoise y Pinot Noir. Una propuesta de producción cuidada que combina vinos de identidad patagónica con visitas y almuerzos con reserva previa."
  ],
  "w21": [
    "Viñedos patagónicos donde los vientos constantes favorecen un entorno naturalmente saludable, reduciendo la necesidad de fumigaciones. El riego con aguas provenientes del río Neuquén acompaña el desarrollo de uvas de alta calidad."
  ],
  "w22": [
    "Bodega de General Roca, en el Alto Valle de Río Negro. Elaboran vinos de calidad que reflejan el carácter de la región, en un entorno de tradición y trabajo constante en el viñedo."
  ],
  "w23": [
    "Bodega con sede en General Roca, con viñedos propios en Allen. Elaboran vinos que expresan el carácter patagónico, combinando experiencia, innovación y un profundo respeto por el terroir del Alto Valle."
  ],
  "w24": [
    "Viñedo ubicado a metros del Lago Pellegrini, en Contralmirante Cordero. Una propuesta enoturística que combina vinos, visitas guiadas, degustaciones y alojamiento tipo hostel, en un entorno natural único del Alto Valle."
  ],
  "w25": [
    "Proyecto artesanal de vinificación y venta directa, ubicado cerca del Lago Pellegrini, a cargo del enólogo Nicolás Ginóbili. Vinos con identidad patagónica, elaborados en pequeña escala y con respeto por el terruño."
  ],
  "w26": [
    "Descubrí una bodega familiar con impronta italiana, ubicada en Ingeniero Huergo, que elabora vinos de viñedo único y embotellados en origen.",
    "Sus viñedos, de 6 hectáreas en la barda norte del Alto Valle, cuentan con certificación del INTA y fueron implantados en el año 2000. La propuesta incluye recorridos con almuerzo y la tradicional Fiesta del Vino Patero, una experiencia que combina vino, historia y tradición patagónica."
  ],
  "w27": [
    "Reconocida internacionalmente por sus Pinot Noir y Chardonnay biodinámicos, Bodega Chacra es un proyecto pionero del Alto Valle, fundado en 2004 por Piero Incisa della Rocchetta.",
    "Sus viñedos se ubican en Mainqué, en una zona única de suelos y clima, donde se expresan vinos de gran pureza, identidad y elegancia."
  ],
  "w28": [
    "Desde el comienzo, la filosofía de Bodega Noemía fue tratar de trasladar el viñedo a la botella de la manera más sincera.",
    "La bodega realiza cosecha manual, utiliza desgrane y racimos enteros, y emplea métodos tradicionales de extracción como el pigeage. Fermenta con levaduras espontáneas en cubas de roble abiertas, vasijas de cemento y tanques de acero inoxidable. La crianza se realiza en barricas de roble de 600 litros y 43 mm de espesor, de segundo uso, incorporando cada año un 15% de barricas nuevas."
  ],
  "w29": [
    "Bodega familiar con más de 70 años de trayectoria, cuyos vinos expresan distintos terruños de Villa Regina y General Enrique Godoy.",
    "Sus viñedos combinan suelos arenosos cercanos al Río Negro y suelos arcillosos próximos a la barda, en un clima de gran amplitud térmica, con más de 300 días de sol al año, escasas lluvias y vientos constantes que favorecen una viticultura natural y la concentración de aromas, sabores y color en las uvas."
  ],
  "w30": [
    "Marca histórica cipoleña, nacida hace más de 70 años en la Cooperativa de Viñateros Unidos, que acompañó durante décadas las celebraciones y reuniones de la región.",
    "Décadas después, la familia Fernández recupera su legado y elabora nuevamente Flor del Prado en su terruño familiar, a metros de la confluencia de los ríos Limay y Neuquén, donde tradición, naturaleza y tecnología se unen para dar vida a vinos con identidad propia.",
    "Sus viñas en las chacras El Puente y La Morena se manejan con conducción de alta densidad y riego por goteo."
  ],
  "w31": [
    "Cada botella encapsula un ecosistema. Bonomi y Bernal propone una interpretación del Malbec donde el paisaje, el viñedo y el trabajo en bodega se integran para expresar la identidad de su origen."
  ],
  "w32": [
    "Elaboramos pequeñas producciones de vinos de alta calidad con uvas seleccionadas de nuestros viñedos del Alto Valle de Río Negro.",
    "Cada vino busca expresar el carácter y la identidad de un territorio único, donde la naturaleza, el viñedo y el trabajo artesanal se unen en equilibrio."
  ],
  "w33": [
    "Pequeño proyecto familiar de vinos de baja escala en la Patagonia, liderado por el enólogo Agustín Lombroni. Elaboramos vinos con una mirada artesanal y un fuerte respeto por la tierra, a partir de uvas de viñedos antiguos plantados en 1946 en Mainqué (Alto Valle de Río Negro) y San Patricio del Chañar (Neuquén).",
    "Apostamos por una viticultura orgánica y un trabajo cuidadoso en bodega, buscando vinos auténticos que reflejen el carácter de nuestro territorio patagónico."
  ],
  "w34": [
    "Bodega con orígenes en Fernández Oro, hoy con producción en General Roca y Allen, y el histórico espacio recuperado “La Falda” en Cipolletti."
  ],
  "w35": [
    "Proyecto dedicado a la producción de vinos orgánicos en Darwin, sobre la Ruta Nacional 22.",
    "Sus viñedos, conducidos a cordón unilateral, favorecen una maduración más pareja de los racimos y una mayor homogeneidad en la fruta. La selección comienza en la cosecha y continúa manualmente en bodega, cuidando cada racimo para elaborar vinos de alta calidad, auténticos del terruño de Río Negro."
  ],
  "w36": [
    "El proyecto de Pablo Rodriguez en General Conesa se desarrolla a partir de un emprendimiento familiar que decidió implantar en el año 2012 un viñedo de aproximadamente una hectárea y media de Malbec con el fin de elaborar, en principio, un “vino artesanal” que represente las características del terruño."
  ]
};

// Bodegas con visitas con reserva y horario de lunes a sábados confirmados.
const WINERIES_WITH_RESERVATION = ["w1", "w2", "w2a", "w3", "w4", "w5", "w6"];

// Donde `activity` no habla de visitas (o es un texto suelto), lo que decía la
// ficha de la bodega. null: sin datos.
const WINERY_VISITS: Record<string, string | null> = {
  w7: "Con reserva. Degustaciones y recorridos",
  w8: "Sin visitas públicas confirmadas",
  w13: "Con reserva previa",
  w14: "Con reserva previa",
  w15: "Con reserva previa",
  w16: "Venta directa. Visitas con reserva previa",
  w18: "Local de venta. Visitas con reserva previa",
  w22: null,
  w25: "Venta directa, con reserva",
  w27: "Sin sala de degustación pública",
  w31: "Sin sala de degustación pública",
  w33: "Sin visitas públicas por ahora",
};

function wineryVisits(winery: Winery): string | undefined {
  if (WINERIES_WITH_RESERVATION.includes(winery.id)) {
    return "Con reserva. Degustaciones y recorridos";
  }
  const visits = WINERY_VISITS[winery.id];
  return visits === null ? undefined : visits ?? (winery.activity || undefined);
}

function wineryHours(winery: Winery): string | undefined {
  if (isPlaceholderText(winery.hours)) return undefined;
  return WINERIES_WITH_RESERVATION.includes(winery.id)
    ? `${winery.hours}, lunes a sábados`
    : winery.hours;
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
        color: ${theme.text};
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

      .journey-wave { animation: waveDrift 12s linear infinite; }
      .journey-range { animation: rangeDrift 42s linear infinite; }
      @keyframes rangeDrift { to { transform: translateX(260px); } }
      @keyframes waveDrift { to { transform: translateX(130px); } }

      @media (prefers-reduced-motion: reduce) {
        .journey-wave, .journey-range { animation: none !important; }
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
      /* Mapa de Inicio, con los colores de la app. */
      .mapa .leaflet-tile-pane { filter: url(#mapa-color); }
      .mapa .leaflet-container { font-family: "Inter", sans-serif; }
      .mapa .leaflet-bar { border: 0; border-radius: 14px; overflow: hidden; }
      .mapa .leaflet-bar a { width: 44px; height: 44px; line-height: 44px; font-size: 22px; background: #fff; color: ${theme.text}; border: 0; }
      .mapa .leaflet-control-attribution { background: rgba(255,255,255,0.75); font-size: 10px; }
      .map-pin { cursor: pointer; }
      @keyframes cardUp { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
      .map-card { animation: cardUp 220ms cubic-bezier(0.23, 1, 0.32, 1); }

      .ficha-bottle { animation: bottleIn 520ms cubic-bezier(0.23, 1, 0.32, 1) both; }

      /* Tienda */
      form input:focus-visible, form select:focus-visible { outline-color: ${theme.text}; }
      form [aria-invalid="true"]:focus-visible { outline-color: #a3142c; }
      select { appearance: none; -webkit-appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='%231d1012' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") !important; background-repeat: no-repeat !important; background-position: right 16px center !important; }
      .truck { animation: truckIn 900ms cubic-bezier(0.23, 1, 0.32, 1) 200ms both; }
      @keyframes truckIn { from { transform: translateX(-110%); } to { transform: none; } }
      .cart-bar { animation: cardUp 260ms cubic-bezier(0.23, 1, 0.32, 1); }
      .cart-count { display: inline-grid; animation: countPop 320ms cubic-bezier(0.34, 1.6, 0.64, 1); }
      @keyframes countPop { from { transform: scale(0.5); } to { transform: none; } }
      .cart-shade { animation: shadeIn 200ms ease both; }
      @keyframes shadeIn { from { opacity: 0; } to { opacity: 1; } }
      .cart-sheet { animation: sheetUp 320ms cubic-bezier(0.23, 1, 0.32, 1) both; }
      @keyframes sheetUp { from { transform: translateY(100%); } to { transform: none; } }

      /* El logo se arma al abrir la app: colores, copa y nombre (BrandLogo). */
      .logo-color, .logo-glass, .logo-name { transform-box: fill-box; }
      .logo-icon { transform-box: fill-box; transform-origin: 50% 50%; animation: logoIcon 520ms cubic-bezier(0.45, 0, 0.2, 1) both; }
      @keyframes logoIcon { from { opacity: 1; transform: translateY(16%) scale(0.62); } to { opacity: 0.14; transform: none; } }
      .logo-color { transform-origin: 50% 100%; animation: logoColor 480ms cubic-bezier(0.34, 1.4, 0.64, 1) both; }
      .logo-glass { transform-origin: 50% 100%; animation: logoGlass 560ms cubic-bezier(0.34, 1.5, 0.64, 1) both; }
      .logo-name { animation: logoName 420ms cubic-bezier(0.23, 1, 0.32, 1) both; }
      @keyframes logoColor { from { opacity: 0; transform: translateY(24%) scale(0.7); } 45% { opacity: 1; } to { opacity: 1; transform: none; } }
      @keyframes logoGlass { from { opacity: 0; transform: translateY(-22%) rotate(-10deg); } 40% { opacity: 1; } to { opacity: 1; transform: none; } }
      @keyframes logoName { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }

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
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  // La ubicación se pide recién al entrar, después de la pregunta de edad.
  const userLocation = useUserLocation(!showSplash && ageGate === "ok");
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
    // Sin animaciones (preferencia del celular) no hace falta esperar tanto.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = still ? 1200 : LOGO_ANIMATION_MS + (OPENED_FROM_ICON ? LOGO_FROM_ICON_MS : 0) + 500;
    const fadeTimer = setTimeout(() => setSplashFading(true), wait);
    const hideTimer = setTimeout(() => setShowSplash(false), wait + 300);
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

  // El carrito queda guardado en el celular (solo qué productos y cuántos).
  useEffect(() => saveCart(cart), [cart]);

  // Cantidad 0 = sacarlo del carrito.
  const setCartQuantity = (product: ShopProduct, quantity: number) =>
    setCart((prev) => {
      if (quantity <= 0) return prev.filter((i) => i.product.id !== product.id);
      return prev.some((i) => i.product.id === product.id)
        ? prev.map((i) => (i.product.id === product.id ? { ...i, quantity } : i))
        : [...prev, { product, quantity }];
    });
  const addToCart = (wine: Wine) => {
    const product = wineProduct(wine);
    setCartQuantity(product, cartQuantity(cart, product.id) + 1);
  };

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
            transition: "opacity 0.3s ease",
          }}
          // Un toque saltea la animación.
          onClick={() => setShowSplash(false)}
        >
          <BrandLogo animated fromIcon={OPENED_FROM_ICON} style={styles.splashLogo} />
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
              <BrandLogo style={styles.ageGateLogo} />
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
         showBackToHome={cameFromHomeShortcut}
         onBackToHome={backToHome}
         favorites={favorites}
         toggleFavorite={toggleFavorite}
         userCoords={userCoords}
         onOpenWinery={openWinery}
         onOpenShop={openShop}
         onSetTab={goToTab}
       />
     ) : tab === "shop" ? (
       <ShopScreen
         onOpenWine={(id) => openWine(id, true)}
         onOpenWinery={(name) => {
           const found = WINERIES.find((w) => w.name === name);
           if (found) openWinery(found.id);
         }}
         cart={cart}
         setQuantity={setCartQuantity}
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
const SHOP_TABS = ["Cajas", "Vinos", "Cursos"] as const;
type ShopTab = (typeof SHOP_TABS)[number];

type ExperienceWine = {
  id: string;
  name: string;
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
    winery: "Familia De Bernardi",
    wineId: "v39",
  },
  {
    id: "altovalle-chacrabarda",
    name: "Chacra Barda",
    winery: "Bodega Chacra",
    wineId: "v175",
  },
  {
    id: "altovalle-bellacomalcriado",
    name: "Bellaco Malcriado",
    winery: "Antigua Bodega Patagónica",
    wineId: "v16",
  },
  {
    id: "vallemedio-calfulen",
    name: "Calfulén",
    winery: "Bodega Videla Dorna",
    wineId: "v5",
  },
  {
    id: "estepa-araucana",
    name: "Araucana",
    winery: "Ribera del Cuarzo",
    wineId: "v44",
  },
  {
    id: "mar-wapisa",
    name: "Wapisa",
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
    winery: "Bodega Agrestis",
    wineId: "v135",
  },
  {
    id: "altovalle-verziere",
    name: "Verziere Malbec",
    winery: "Bodega Bonomi y Bernal",
    wineId: "v193",
  },
  {
    id: "vallemedio-enclavesur",
    name: "Enclave Sur Malbec",
    winery: "Enclave Sur",
    wineId: "v29",
  },
  {
    id: "vallemedio-trina",
    name: "Trina Reserva Malbec",
    winery: "Bodega Trina",
    wineId: "v38",
  },
  {
    id: "mar-donamaro",
    name: "Don Amaro Malbec",
    winery: "Bodega Don Amaro",
    wineId: "v25",
  },
  {
    id: "estepa-riberadelcuarzo",
    name: "Clásico Malbec",
    winery: "Ribera del Cuarzo",
    wineId: "v50",
  },
];

// A diferencia de Pinot y Malbec (armadas por varietal, 5 regiones), esta va
// por REGIÓN: 3 de Cordillera + 3 de Alto Valle, varietales mixtos.
const CORDILLERA_ALTO_VALLE_EXPERIENCE_WINES: ExperienceWine[] = [
  {
    id: "cordillera-debernardigewurztraminer",
    name: "De Bernardi Gewürztraminer",
    winery: "Familia De Bernardi",
    wineId: "v40",
  },
  {
    id: "cordillera-debernardimerlot",
    name: "De Bernardi Merlot",
    winery: "Familia De Bernardi",
    wineId: "v41",
  },
  {
    id: "cordillera-fincafraschetti",
    name: "Finca Fraschetti Pinot Noir",
    winery: "Finca Fraschetti",
    wineId: "v7",
  },
  {
    id: "estepa-araucanaazul",
    name: "Araucana Azul",
    winery: "Ribera del Cuarzo",
    wineId: "v46",
  },
  {
    id: "estepa-araucanariodelosciervosmalbec",
    name: "Araucana Río de los Ciervos Malbec",
    winery: "Ribera del Cuarzo",
    wineId: "v45",
  },
  {
    id: "estepa-clasicomerlotrose",
    name: "Clásico Merlot Rosé",
    winery: "Ribera del Cuarzo",
    wineId: "v48",
  },
];

type ExperienceBox = {
  name: string;
  description: string;
  about: string[];
  wines: ExperienceWine[];
};

const EXPERIENCE_BOXES: ExperienceBox[] = [
  {
    name: "Experiencia Ruta del Vino Pinot Noir",
    description: "6 Pinot Noir de toda la provincia, de la cordillera al mar.",
    about: [
  "Un viaje por Río Negro a través de seis Pinot Noir. Una selección que recorre nuestra Ruta del Vino, desde la Cordillera hasta el Mar, atravesando cuatro regiones vitivinícolas únicas.",
  "Cada paisaje imprime su identidad: distintos climas, suelos y terroirs dan origen a vinos con personalidad propia. Seis vinos, cuatro regiones y una misma provincia, para descubrir la diversidad del Pinot Noir rionegrino en una sola experiencia."
],
    wines: PINOT_EXPERIENCE_WINES,
  },
  {
    name: "Experiencia Ruta del Vino Malbec",
    description: "6 Malbec rionegrinos para descubrir el carácter patagónico.",
    about: [
  "El Malbec rionegrino nace en paisajes únicos, donde el río, la estepa, la montaña y el mar se encuentran. Esta diversidad de climas y suelos moldea una cepa con identidad propia, que expresa la esencia de la Patagonia en cada copa.",
  "De intenso color violeta, con aromas a frutas negras, especias y sutiles notas florales, el Malbec rionegrino combina frescura, taninos sedosos y gran elegancia. Un vino que sorprende, nacido del equilibrio entre naturaleza, carácter y horizonte."
],
    wines: MALBEC_EXPERIENCE_WINES,
  },
  {
    name: "Experiencia Ruta del Vino Cordillera y Alto Valle",
    description: "3 vinos de Cordillera y 3 del Alto Valle, la montaña y el valle en una sola caja.",
    about: [
  "Un recorrido por dos paisajes únicos de Río Negro, la Cordillera y el Alto Valle, a través de seis vinos que expresan la diversidad de nuestra provincia.",
  "Merlot, Malbec, Pinot Noir, Blend, Merlot Rosé y Gewürztraminer muestran cómo el clima, los suelos y la identidad de cada región dan origen a vinos diferentes, auténticos y llenos de carácter."
],
    wines: CORDILLERA_ALTO_VALLE_EXPERIENCE_WINES,
  },
];

function boxWines(box: ExperienceBox): Wine[] {
  return winesById(box.wines.map((w) => w.wineId));
}
function boxColor(box: ExperienceBox): WineColor {
  const colors = boxWines(box).map(wineColor);
  const main = colors.find((c) => colors.filter((x) => x === c).length > colors.length / 2);
  return main ?? REGION_COLOR.cordillera;
}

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

// ---- Tienda: productos y carrito ----

// Todavía no hay precios cargados: se muestra así en toda la Tienda.
const PRICE_PENDING = "$ ...";
const CART_KEY = "vrn_cart";

function wineProduct(wine: Wine): ShopProduct {
  return {
    id: wine.id,
    kind: "wine",
    name: wine.name,
    detail: wine.winery,
    color: wineColor(wine),
    images: [wine.image],
  };
}

function boxProduct(box: ExperienceBox): ShopProduct {
  return {
    id: `caja:${box.name}`,
    kind: "box",
    name: `Caja ${boxTitle(box)}`,
    detail: `${box.wines.length} botellas`,
    color: boxColor(box),
    images: boxWines(box).slice(0, 3).map((w) => w.image),
  };
}

function courseProduct(index: number): ShopProduct {
  const course = WINE_COURSES[index];
  return {
    id: `curso:${course.name}`,
    kind: "course",
    name: course.name,
    detail: "Curso",
    color: courseColor(index),
    images: [],
  };
}

function boxTitle(box: ExperienceBox): string {
  return box.name.replace("Experiencia Ruta del Vino ", "");
}

function courseColor(index: number): WineColor {
  return [VIOLET, GRAPE_COLORS["Sauvignon Blanc"], GRAPE_COLORS.Malbec][index % 3];
}

function findProduct(id: string): ShopProduct | null {
  const wine = WINES.find((w) => w.id === id);
  if (wine) return wineProduct(wine);
  const box = EXPERIENCE_BOXES.find((b) => `caja:${b.name}` === id);
  if (box) return boxProduct(box);
  const course = WINE_COURSES.findIndex((c) => `curso:${c.name}` === id);
  return course >= 0 ? courseProduct(course) : null;
}

function cartQuantity(cart: CartItem[], id: string): number {
  return cart.find((i) => i.product.id === id)?.quantity ?? 0;
}

function loadCart(): CartItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.flatMap(([id, quantity]: [string, number]) => {
      const product = findProduct(id);
      return product && Number.isInteger(quantity) && quantity > 0 ? [{ product, quantity }] : [];
    });
  } catch {
    return [];
  }
}

function saveCart(cart: CartItem[]) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart.map((i) => [i.product.id, i.quantity])));
  } catch {
    // Sin almacenamiento disponible: el carrito dura mientras la app esté abierta.
  }
}

type SetQuantity = (product: ShopProduct, quantity: number) => void;

function TruckIcon() {
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path fill="currentColor" d="M1.5 1h14v12h-14zM17 4h4.6L25 8.4V13h-8z" />
      <circle cx="7" cy="14.2" r="3" fill="currentColor" stroke={theme.cream} strokeWidth="1.4" />
      <circle cx="20" cy="14.2" r="3" fill="currentColor" stroke={theme.cream} strokeWidth="1.4" />
    </svg>
  );
}

// Lo primero que se ve en la Tienda: el envío gratis, con el camión llegando.
function ShippingBanner() {
  return (
    <div style={styles.shipBanner}>
      <div style={styles.shipTitle}>Envío gratis</div>
      <div style={styles.shipText}>a todo el país</div>
      <div style={styles.shipRoad} />
      <svg className="truck" viewBox="0 0 158 84" aria-hidden="true" style={styles.shipTruck}>
        <rect x="2" y="8" width="104" height="58" rx="8" fill="#705675" />
        <path fill="#94799a" d="M2 48 34 22l18 15 14-9 40 28v10H10a8 8 0 0 1-8-8z" />
        <path fill="#fff" d="M34 22 23 31l7-2 5 5 5-5 4 1z" />
        <path fill="#a83c47" d="M110 24h22c4 0 7 2 9 5l12 18c1 2 2 4 2 6v13h-45z" />
        <path fill="#fff6ea" d="M118 31h13c2 0 3 1 4 2l8 13h-25z" />
        <g fill="#1d1012" stroke="#fff6ea" strokeWidth="5">
          <circle cx="32" cy="67" r="12" />
          <circle cx="126" cy="67" r="12" />
        </g>
      </svg>
    </div>
  );
}

function BuyButton({
  color,
  quantity = 0,
  onBuy,
}: {
  color: { bg: string; ink: string };
  quantity?: number;
  onBuy: () => void;
}) {
  return (
    <button
      type="button"
      style={{ ...styles.buyButton, background: color.bg, color: color.ink }}
      onClick={(e) => {
        e.stopPropagation();
        onBuy();
      }}
    >
      <span>{PRICE_PENDING}</span>
      <span style={{ ...styles.buyButtonAction, background: color.ink, color: color.bg }}>
        {quantity > 0 ? "En tu pedido" : "Comprar"}
      </span>
    </button>
  );
}

// El "+" de cada vino; cuando ya está en el pedido, pasa a ser − cantidad +.
function QuantityControl({
  product,
  quantity,
  setQuantity,
  color,
}: {
  product: ShopProduct;
  quantity: number;
  setQuantity: SetQuantity;
  color: { bg: string; ink: string };
}) {
  const paint = { background: color.bg, color: color.ink };
  const change = (e: React.MouseEvent, next: number) => {
    e.stopPropagation();
    setQuantity(product, next);
  };
  if (quantity === 0) {
    return (
      <button
        type="button"
        style={{ ...styles.quickAdd, ...paint }}
        aria-label={`Agregar ${product.name}`}
        onClick={(e) => change(e, 1)}
      >
        <PlusIcon />
      </button>
    );
  }
  return (
    <span style={{ ...styles.stepper, ...paint }}>
      <button
        type="button"
        style={styles.stepperButton}
        aria-label={quantity === 1 ? `Sacar ${product.name}` : `Uno menos de ${product.name}`}
        onClick={(e) => change(e, quantity - 1)}
      >
        {quantity === 1 ? <TrashIcon /> : "−"}
      </button>
      <span key={quantity} className="cart-count" style={styles.stepperValue}>
        {quantity}
      </span>
      <button
        type="button"
        style={styles.stepperButton}
        aria-label={`Uno más de ${product.name}`}
        onClick={(e) => change(e, quantity + 1)}
      >
        +
      </button>
    </span>
  );
}

function ShopScreen({
  onOpenWine,
  onOpenWinery,
  cart,
  setQuantity,
  toggleFavorite,
  isFavorite,
}: {
  onOpenWine: (id: string) => void;
  onOpenWinery: (name: string) => void;
  cart: CartItem[];
  setQuantity: SetQuantity;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  const [tab, setTab] = useState<ShopTab>("Cajas");
  const [openBox, setOpenBox] = useState<ExperienceBox | null>(null);
  const [openBoxWine, setOpenBoxWine] = useState<ExperienceWine | null>(null);
  const [search, setSearch] = useState("");
  const [varietal, setVarietal] = useState("Todos");
  const [region, setRegion] = useState<RegionKey | "todas">("todas");
  const [cartOpen, setCartOpen] = useState(false);
  const [step, setStep] = useState<"shop" | "checkout" | "done">("shop");

  // Cada pantalla de la Tienda recuerda por dónde iba.
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrolls = useRef<Record<string, number>>({});
  const view = step !== "shop" ? step : openBoxWine ? "vino" : openBox ? "caja" : "tienda";
  const go = (change: () => void) => {
    scrolls.current[view] = scrollRef.current?.scrollTop ?? 0;
    change();
  };
  const forward = (next: string, change: () => void) => {
    scrolls.current[next] = 0;
    go(() => {
      scrolls.current[next] = 0;
      change();
    });
  };
  useLayoutEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrolls.current[view] ?? 0;
  }, [view]);

  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  // "Comprar": lo suma si no estaba y abre el pedido.
  const buy = (product: ShopProduct) => {
    if (cartQuantity(cart, product.id) === 0) setQuantity(product, 1);
    setCartOpen(true);
  };

  if (step === "done") {
    return <OrderDoneScreen cart={cart} onBack={() => forward("tienda", () => setStep("shop"))} />;
  }
  if (step === "checkout") {
    return (
      <CheckoutScreen
        cart={cart}
        onExit={() => {
          setStep("shop");
          setCartOpen(true);
        }}
        onConfirm={() => {
          setOpenBox(null);
          setOpenBoxWine(null);
          setStep("done");
        }}
      />
    );
  }

  let body: React.ReactNode;
  if (openBox && openBoxWine) {
    body = (
      <Screen ref={scrollRef}>
        <WineExperienceFichaScreen
          wine={openBoxWine}
          onBack={() => go(() => setOpenBoxWine(null))}
          onOpenWinery={onOpenWinery}
        />
      </Screen>
    );
  } else if (openBox) {
    const product = boxProduct(openBox);
    body = (
      <Screen
        ref={scrollRef}
        header={
          <PhotoHeader
            color={boxColor(openBox)}
            wines={boxWines(openBox).slice(0, 2).map((w) => w.id)}
            title={boxTitle(openBox)}
            subtitle="6 botellas, con envío gratis a todo el país."
          />
        }
      >
        <WineExperienceListScreen
          box={openBox}
          onSelectWine={(w) => forward("vino", () => setOpenBoxWine(w))}
          onBack={() => go(() => setOpenBox(null))}
          quantity={cartQuantity(cart, product.id)}
          onBuy={() => buy(product)}
        />
      </Screen>
    );
  } else {
    body = (
      <Screen
        ref={scrollRef}
        header={
          <div style={{ ...styles.agendaHeader, backgroundImage: `url('${storePhoto}')`, backgroundSize: "max(100%, 370px) auto", backgroundPosition: "50% 0", backgroundRepeat: "no-repeat", color: DARK_INK }}>
            <div style={styles.storeShade} />
            <h1 style={styles.agendaTitle}>Tienda</h1>
            <p style={styles.agendaSubtitle}>El vino de Río Negro, de la bodega a tu casa.</p>
          </div>
        }
      >
        <ShippingBanner />
        <div style={{ ...styles.shopTabs, marginTop: 10 }} role="tablist" aria-label="Qué querés comprar">
          {SHOP_TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              style={tab === t ? { ...styles.shopTab, background: DARK_INK, color: "#fff" } : styles.shopTab}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div style={{ ...styles.stack22, marginTop: 10 }}>
          {tab === "Cajas" && (
            <ShopBoxes
              cart={cart}
              onOpen={(box) => forward("caja", () => setOpenBox(box))}
              onBuy={buy}
              setQuantity={setQuantity}
              onOpenWine={onOpenWine}
              onAllWines={() => setTab("Vinos")}
            />
          )}
          {tab === "Vinos" && (
            <ShopWines
              cart={cart}
              setQuantity={setQuantity}
              onOpenWine={onOpenWine}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
              search={search}
              setSearch={setSearch}
              varietal={varietal}
              setVarietal={setVarietal}
              region={region}
              setRegion={setRegion}
            />
          )}
          {tab === "Cursos" && (
            <div style={styles.stack12}>
              {WINE_COURSES.map((course, i) => {
                const product = courseProduct(i);
                return (
                  <PosterCard
                    key={course.name}
                    color={product.color}
                    title={course.name}
                    text={course.description}
                    wines={[]}
                    footer={
                      <BuyButton
                        color={{ bg: product.color.ink, ink: product.color.bg }}
                        quantity={cartQuantity(cart, product.id)}
                        onBuy={() => buy(product)}
                      />
                    }
                  />
                );
              })}
            </div>
          )}
        </div>
      </Screen>
    );
  }

  return (
    <>
      {body}
      {count > 0 && (
        <button type="button" className="cart-bar" style={styles.cartBar} onClick={() => setCartOpen(true)}>
          <span key={count} className="cart-count" style={styles.cartBarCount}>
            {count}
          </span>
          <span style={{ flex: 1, textAlign: "left" }}>Ver mi pedido</span>
          <span>{PRICE_PENDING}</span>
        </button>
      )}
      {cartOpen && (
        <CartSheet
          cart={cart}
          setQuantity={setQuantity}
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            scrolls.current[view] = scrollRef.current?.scrollTop ?? 0;
            setCartOpen(false);
            setStep("checkout");
          }}
        />
      )}
    </>
  );
}

function ShopBoxes({
  cart,
  onOpen,
  onBuy,
  setQuantity,
  onOpenWine,
  onAllWines,
}: {
  cart: CartItem[];
  onOpen: (box: ExperienceBox) => void;
  onBuy: (product: ShopProduct) => void;
  setQuantity: SetQuantity;
  onOpenWine: (id: string) => void;
  onAllWines: () => void;
}) {
  return (
    <>
      <SectionTitle title="Etiquetas con onda" action="Ver todos" onAction={onAllWines} />
      <SuggestedWines wines={rotateDaily(FRESH_LABELS)} cart={cart} setQuantity={setQuantity} onOpenWine={onOpenWine} />
      <SectionTitle title="Cajas Experiencia" />
      <div style={styles.stack12}>
        {EXPERIENCE_BOXES.map((box) => {
          const product = boxProduct(box);
          return (
            <PosterCard
              key={box.name}
              color={product.color}
              eyebrow={product.detail}
              title={boxTitle(box)}
              text={box.description}
              wines={boxWines(box)}
              onClick={() => onOpen(box)}
              footer={
                <BuyButton
                  color={{ bg: product.color.ink, ink: product.color.bg }}
                  quantity={cartQuantity(cart, product.id)}
                  onBuy={() => onBuy(product)}
                />
              }
            />
          );
        })}
      </div>
      <SectionTitle title="Los clásicos de siempre" action="Ver todos" onAction={onAllWines} />
      <SuggestedWines wines={rotateDaily(CLASSIC_LABELS)} cart={cart} setQuantity={setQuantity} onOpenWine={onOpenWine} />
    </>
  );
}

// La botella de los hombros para abajo: la etiqueta se lee y se sigue viendo que
// es una botella. `height` es lo que se ve; el cuello queda cortado arriba.
function BottleShot({ src, height }: { src: string; height: number }) {
  return (
    <div aria-hidden="true" style={{ ...styles.bottleShot, height }}>
      <img src={src} alt="" loading="lazy" style={{ ...styles.bottleShotImage, height: height * 1.42 }} />
    </div>
  );
}

// Botellas en fila; en la Tienda, para sumar con un toque.
function WineShelf({
  wines,
  onOpenWine,
  footer,
}: {
  wines: Wine[];
  onOpenWine?: (id: string) => void;
  footer?: (wine: Wine) => React.ReactNode;
}) {
  return (
    <div className="no-scrollbar" style={styles.horizontalScroller}>
      {wines.map((wine) => {
        const color = wineColor(wine);
        return (
          <div
            key={wine.id}
            style={{ ...styles.suggestCard, background: color.bg, color: color.ink }}
            {...pressable(onOpenWine && (() => onOpenWine(wine.id)))}
          >
            <BottleShot src={wine.image} height={186} />
            <div style={{ ...styles.shopWineName, marginTop: 12 }}>{wine.name}</div>
            <div style={styles.shopWineWinery}>{wine.winery}</div>
            {footer?.(wine)}
          </div>
        );
      })}
    </div>
  );
}

function SuggestedWines({
  wines,
  cart,
  setQuantity,
  onOpenWine,
}: {
  wines: Wine[];
  cart: CartItem[];
  setQuantity: SetQuantity;
  onOpenWine?: (id: string) => void;
}) {
  return (
    <WineShelf
      wines={wines}
      onOpenWine={onOpenWine}
      footer={(wine) => {
        const color = wineColor(wine);
        return (
          <div style={{ ...styles.rowBetweenCenter, marginTop: 10 }}>
            <span style={styles.shopPrice}>{PRICE_PENDING}</span>
            <QuantityControl
              product={wineProduct(wine)}
              quantity={cartQuantity(cart, wine.id)}
              setQuantity={setQuantity}
              color={{ bg: color.ink, ink: color.bg }}
            />
          </div>
        );
      }}
    />
  );
}

const SHOP_PAGE_SIZE = 20;

// Uvas para filtrar, de la que más vinos tiene a la que menos.
const SHOP_VARIETALS = Object.entries(
  WINES.reduce<Record<string, number>>((acc, w) => {
    acc[w.varietal] = (acc[w.varietal] ?? 0) + 1;
    return acc;
  }, {})
)
  .filter(([, n]) => n >= 4)
  .sort((a, b) => b[1] - a[1])
  .map(([name]) => name);

function ShopWines({
  cart,
  setQuantity,
  onOpenWine,
  toggleFavorite,
  isFavorite,
  search,
  setSearch,
  varietal,
  setVarietal,
  region,
  setRegion,
}: {
  cart: CartItem[];
  setQuantity: SetQuantity;
  onOpenWine: (id: string) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  search: string;
  setSearch: (value: string) => void;
  varietal: string;
  setVarietal: (value: string) => void;
  region: RegionKey | "todas";
  setRegion: (value: RegionKey | "todas") => void;
}) {
  const [limit, setLimit] = useState(SHOP_PAGE_SIZE);
  const q = normalizeText(search);
  const found = WINES.filter(
    (w) =>
      (varietal === "Todos" || w.varietal === varietal) &&
      (region === "todas" || WINERIES.find((x) => x.name === w.winery)?.region === region) &&
      (!q || normalizeText([w.name, w.winery, w.varietal].join(" ")).includes(q))
  );
  const regions = JOURNEY.filter((stop) => stop.wineryCount > 0);
  const change = (apply: () => void) => {
    setLimit(SHOP_PAGE_SIZE);
    apply();
  };

  return (
    <>
      <div style={{ ...styles.searchBar, marginTop: 0 }}>
        <SearchIcon />
        <input
          value={search}
          onChange={(e) => change(() => setSearch(e.target.value))}
          style={styles.inputBig}
          aria-label="Buscá tu vino o bodega"
          placeholder="Buscá tu vino o bodega"
        />
      </div>
      <div className="no-scrollbar" style={styles.chipsRow}>
        {["Todos", ...SHOP_VARIETALS].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={varietal === v}
            style={varietal === v ? styles.chipActive : styles.chip}
            onClick={() => change(() => setVarietal(v))}
          >
            {v}
          </button>
        ))}
      </div>
      <div style={{ ...styles.rowBetweenCenter, gap: 14 }}>
        <span style={styles.filterCount} aria-live="polite">
          {found.length === 1 ? "1 vino" : `${found.length} vinos`}
        </span>
        <select
          aria-label="Región"
          value={region}
          style={{ ...styles.selectField, width: 200 }}
          onChange={(e) => change(() => setRegion(e.target.value as RegionKey | "todas"))}
        >
          <option value="todas">Todas las regiones</option>
          {regions.map((stop) => (
            <option key={stop.region} value={stop.region}>
              {stop.title}
            </option>
          ))}
        </select>
      </div>

      {found.length === 0 ? (
        <div style={styles.card}>
          <div style={styles.itemTitle}>No encontramos ese vino</div>
          <button
            type="button"
            style={{ ...styles.textButton, padding: 0 }}
            onClick={() =>
              change(() => {
                setSearch("");
                setVarietal("Todos");
                setRegion("todas");
              })
            }
          >
            Ver todos los vinos
          </button>
        </div>
      ) : (
        <div style={styles.shopWineGrid}>
          {found.slice(0, limit).map((wine) => (
            <ShopWineCard
              key={wine.id}
              wine={wine}
              quantity={cartQuantity(cart, wine.id)}
              setQuantity={setQuantity}
              onClick={() => onOpenWine(wine.id)}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          ))}
        </div>
      )}
      {found.length > limit && (
        <button
          type="button"
          style={{ ...styles.primaryButton, marginTop: 0, background: theme.card, color: theme.text }}
          onClick={() => setLimit(limit + SHOP_PAGE_SIZE)}
        >
          Ver más vinos
        </button>
      )}
    </>
  );
}

function ShopWineCard({
  wine,
  quantity,
  setQuantity,
  onClick,
  toggleFavorite,
  isFavorite,
}: {
  wine: Wine;
  quantity: number;
  setQuantity: SetQuantity;
  onClick: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}) {
  const color = wineColor(wine);
  return (
    <div style={{ ...styles.shopWineCard, background: color.bg, color: color.ink }} {...pressable(onClick)}>
      <div style={{ position: "relative", margin: "-14px -14px 0" }}>
        <BottleShot src={wine.image} height={214} />
        <button
          type="button"
          style={{ ...styles.fichaIconButton, position: "absolute", top: 2, right: 0 }}
          aria-label={isFavorite(wine.id) ? "Quitar de guardados" : "Guardar"}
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
      <div style={{ ...styles.rowBetweenCenter, marginTop: 12 }}>
        <span style={styles.shopPrice}>{PRICE_PENDING}</span>
        <QuantityControl
          product={wineProduct(wine)}
          quantity={quantity}
          setQuantity={setQuantity}
          color={{ bg: color.ink, ink: color.bg }}
        />
      </div>
    </div>
  );
}

function WineExperienceListScreen({
  box,
  onSelectWine,
  onBack,
  quantity,
  onBuy,
}: {
  box: ExperienceBox;
  onSelectWine: (wine: ExperienceWine) => void;
  onBack: () => void;
  quantity: number;
  onBuy: () => void;
}) {
  const color = boxColor(box);
  return (
    <div style={styles.stack22}>
      <button style={styles.backButton} onClick={onBack}>
        <ArrowLeftIcon /> Volver
      </button>
      <div style={styles.stack12}>
        {box.about.map((p) => (
          <p key={p} style={styles.fichaText}>
            {p}
          </p>
        ))}
      </div>
      <Block title="Lo que trae la caja">
        <div style={styles.stack12}>
          {box.wines.map((item) => {
            const wine = WINES.find((w) => w.id === item.wineId);
            return wine ? (
              <ExperienceWineRow key={item.id} wine={wine} onClick={() => onSelectWine(item)} />
            ) : null;
          })}
        </div>
      </Block>
      <div style={{ ...styles.buyBlock, background: color.bg, color: color.ink }}>
        <div style={styles.buyBlockTitle}>Los {box.wines.length} vinos, en tu casa</div>
        <div style={{ ...styles.shipNote, marginTop: 12 }}>
          <TruckIcon /> Envío gratis a todo el país
        </div>
        <BuyButton color={{ bg: color.ink, ink: color.bg }} quantity={quantity} onBuy={onBuy} />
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

// ---- Pedido ----

function ProductThumb({ product }: { product: ShopProduct }) {
  return (
    <div style={{ ...styles.lineThumb, background: product.color.bg, color: product.color.ink }}>
      {product.images.length > 0 ? (
        product.images.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            style={{ height: 80, width: product.images.length > 1 ? 22 : 56, objectFit: "contain" }}
          />
        ))
      ) : (
        <span style={{ alignSelf: "center" }}>Curso</span>
      )}
    </div>
  );
}

function OrderTotals({ cart }: { cart: CartItem[] }) {
  return (
    <>
      {cart.some((i) => i.product.kind !== "course") && (
        <div style={styles.totalRow}>
          <span>Envío</span>
          <strong>Gratis</strong>
        </div>
      )}
      <div style={styles.totalRow}>
        <span style={styles.totalStrong}>Total</span>
        <span style={styles.totalStrong}>{PRICE_PENDING}</span>
      </div>
    </>
  );
}

// El pedido sube desde abajo, sin sacarte de donde estabas.
function CartSheet({
  cart,
  setQuantity,
  onClose,
  onCheckout,
}: {
  cart: CartItem[];
  setQuantity: SetQuantity;
  onClose: () => void;
  onCheckout: () => void;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [suggested] = useState(() =>
    rotateDaily(FRESH_LABELS)
      .filter((w) => cartQuantity(cart, w.id) === 0)
      .slice(0, 8)
  );
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    sheetRef.current?.focus();
    return () => before?.focus?.({ preventScroll: true });
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <div className="cart-shade" style={styles.cartShade} onClick={onClose} />
      <div
        ref={sheetRef}
        className="cart-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido"
        tabIndex={-1}
        style={{ ...styles.cartSheet, outline: "none" }}
      >
        <div style={styles.cartHead}>
          <h2 style={styles.cartTitle}>Tu pedido{count > 0 ? ` (${count})` : ""}</h2>
          <button type="button" style={styles.cartClose} aria-label="Cerrar" onClick={onClose}>
            ×
          </button>
        </div>
        <div style={styles.cartBody}>
          {cart.length === 0 ? (
            <p style={{ ...styles.fichaText, margin: "4px 4px 20px" }}>
              Todavía no agregaste nada. Elegí una caja o sumá una botella de acá abajo.
            </p>
          ) : (
            <>
              <div style={{ ...styles.shipNote, ...styles.cartShip }}>
                <TruckIcon /> Tenés envío gratis a todo el país
              </div>
              {cart.map(({ product, quantity }) => (
                <div key={product.id} style={styles.lineRow}>
                  <ProductThumb product={product} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.lineName}>{product.name}</div>
                    <div style={styles.lineDetail}>{product.detail}</div>
                    <div style={{ ...styles.rowBetweenCenter, marginTop: 8 }}>
                      <span style={styles.shopPrice}>{PRICE_PENDING}</span>
                      <QuantityControl
                        product={product}
                        quantity={quantity}
                        setQuantity={setQuantity}
                        color={{ bg: theme.card, ink: theme.text }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
          <div style={{ marginTop: 22 }}>
            <SectionTitle title="Sumale una botella" />
          </div>
          <div style={{ marginTop: 12 }}>
            <SuggestedWines wines={suggested} cart={cart} setQuantity={setQuantity} />
          </div>
        </div>
        {cart.length > 0 && (
          <div style={styles.cartFoot}>
            <OrderTotals cart={cart} />
            <button
              type="button"
              style={{ ...styles.primaryButton, width: "100%", minHeight: 56, marginTop: 10, fontSize: 18 }}
              onClick={onCheckout}
            >
              Continuar
            </button>
          </div>
        )}
      </div>
    </>
  );
}

const PROVINCES = [
  "Buenos Aires", "CABA", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes", "Entre Ríos",
  "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquén", "Río Negro",
  "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero",
  "Tierra del Fuego", "Tucumán",
];

type CheckoutData = {
  name: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  province: string;
  zip: string;
};

function checkoutErrors(data: CheckoutData, step: string): Partial<Record<keyof CheckoutData, string>> {
  const errors: Partial<Record<keyof CheckoutData, string>> = {};
  if (step === "Tus datos") {
    if (data.name.trim().length < 3) errors.name = "Escribí tu nombre y apellido.";
    if (data.phone.replace(/\D/g, "").length < 8) errors.phone = "Escribí tu teléfono con el código de área.";
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = "Revisá el email: tiene que ser como nombre@correo.com.";
  }
  if (step === "Envío") {
    if (data.street.trim().length < 4) errors.street = "Escribí la calle y el número.";
    if (data.city.trim().length < 2) errors.city = "Escribí tu localidad.";
    if (!data.province) errors.province = "Elegí tu provincia.";
    if (!/^[A-Za-z]?\d{4}[A-Za-z]{0,3}$/.test(data.zip.trim())) errors.zip = "Son 4 números, por ejemplo 8500.";
  }
  return errors;
}

function CheckoutField({
  label,
  value,
  onChange,
  error,
  ...input
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "inputMode">) {
  return (
    <label style={styles.field}>
      {label}
      <input
        {...input}
        value={value}
        aria-invalid={Boolean(error)}
        style={{ ...styles.fieldInput, ...(error && { borderColor: "#a3142c" }) }}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <span style={styles.fieldError}>{error}</span>}
    </label>
  );
}

// La compra en pasos cortos. Los datos no se guardan ni se mandan a ningún lado.
function CheckoutScreen({
  cart,
  onExit,
  onConfirm,
}: {
  cart: CartItem[];
  onExit: () => void;
  onConfirm: () => void;
}) {
  // Si el pedido son solo cursos, no hay nada que enviar.
  const steps = cart.some((i) => i.product.kind !== "course")
    ? ["Tus datos", "Envío", "Revisar"]
    : ["Tus datos", "Revisar"];
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState(false);
  const [data, setData] = useState<CheckoutData>({
    name: "", phone: "", email: "", street: "", city: "", province: "", zip: "",
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const step = steps[index];
  const errors = checkoutErrors(data, step);
  const shown = tried ? errors : {};
  const set = (key: keyof CheckoutData) => (value: string) => setData((d) => ({ ...d, [key]: value }));
  const goTo = (i: number) => {
    setTried(false);
    setIndex(i);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };
  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      setTried(true);
      requestAnimationFrame(() =>
        scrollRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      );
      return;
    }
    if (index === steps.length - 1) onConfirm();
    else goTo(index + 1);
  };

  return (
    <form onSubmit={next} noValidate style={{ display: "contents" }}>
      <Screen ref={scrollRef}>
        <div style={styles.stack22}>
          <button type="button" style={styles.backButton} onClick={() => (index === 0 ? onExit() : goTo(index - 1))}>
            <ArrowLeftIcon /> Volver
          </button>
          <ol style={styles.stepsRow}>
            {steps.map((name, i) => (
              <li
                key={name}
                aria-current={i === index ? "step" : undefined}
                style={{
                  ...styles.stepItem,
                  borderColor: i <= index ? theme.wine : theme.line,
                  color: i <= index ? theme.text : theme.subtext,
                }}
              >
                {name}
              </li>
            ))}
          </ol>

          {step === "Tus datos" && (
            <>
              <h1 style={styles.cartTitle}>¿Para quién es?</h1>
              <CheckoutField label="Nombre y apellido" autoComplete="name" value={data.name} onChange={set("name")} error={shown.name} />
              <CheckoutField label="Teléfono" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={set("phone")} error={shown.phone} />
              <CheckoutField label="Email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={set("email")} error={shown.email} />
            </>
          )}

          {step === "Envío" && (
            <>
              <h1 style={styles.cartTitle}>¿A dónde lo mandamos?</h1>
              <div style={{ ...styles.shipNote, ...styles.cartShip }}>
                <TruckIcon /> Gratis a todo el país
              </div>
              <CheckoutField label="Calle y número" autoComplete="street-address" value={data.street} onChange={set("street")} error={shown.street} />
              <CheckoutField label="Localidad" autoComplete="address-level2" value={data.city} onChange={set("city")} error={shown.city} />
              <label style={styles.field}>
                Provincia
                <select
                  value={data.province}
                  autoComplete="address-level1"
                  aria-invalid={Boolean(shown.province)}
                  style={{ ...styles.fieldInput, ...(shown.province && { borderColor: "#a3142c" }) }}
                  onChange={(e) => set("province")(e.target.value)}
                >
                  <option value="">Elegí tu provincia</option>
                  {PROVINCES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
                {shown.province && <span style={styles.fieldError}>{shown.province}</span>}
              </label>
              <CheckoutField label="Código postal" autoComplete="postal-code" value={data.zip} onChange={set("zip")} error={shown.zip} />
            </>
          )}

          {step === "Revisar" && (
            <>
              <h1 style={styles.cartTitle}>¿Está todo bien?</h1>
              <div>
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} style={styles.lineRow}>
                    <ProductThumb product={product} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={styles.lineName}>{product.name}</div>
                      <div style={styles.lineDetail}>
                        {product.kind === "wine" ? `${product.detail}, ` : ""}
                        {quantity === 1 ? "1 unidad" : `${quantity} unidades`}
                      </div>
                    </div>
                    <span style={styles.shopPrice}>{PRICE_PENDING}</span>
                  </div>
                ))}
              </div>
              <ReviewCard title="Tus datos" lines={[data.name, data.phone, data.email]} onChange={() => goTo(0)} />
              {steps.includes("Envío") && (
                <ReviewCard
                  title="Envío"
                  lines={[data.street, `${data.city}, ${data.province}`, `CP ${data.zip}`]}
                  onChange={() => goTo(1)}
                />
              )}
            </>
          )}
        </div>
      </Screen>
      <div style={{ ...styles.cartFoot, position: "relative", zIndex: 6 }}>
        {step === "Revisar" && <OrderTotals cart={cart} />}
        <button
          type="submit"
          style={{ ...styles.primaryButton, width: "100%", minHeight: 56, marginTop: step === "Revisar" ? 10 : 0, fontSize: 18 }}
        >
          {step === "Revisar" ? "Confirmar pedido" : "Continuar"}
        </button>
      </div>
    </form>
  );
}

function ReviewCard({ title, lines, onChange }: { title: string; lines: string[]; onChange: () => void }) {
  return (
    <div style={styles.reviewCard}>
      <div style={styles.rowBetweenCenter}>
        <span style={styles.lineName}>{title}</span>
        <button type="button" style={styles.textButton} onClick={onChange}>
          Cambiar
        </button>
      </div>
      {lines.map((line) => (
        <div key={line} style={{ fontSize: 15, lineHeight: 1.5, overflowWrap: "anywhere" }}>
          {line}
        </div>
      ))}
    </div>
  );
}

// Final de la compra. Mientras no haya precios ni a dónde mandar el pedido, se
// dice la verdad: el pedido queda armado en el celular, pero no se cobra ni sale.
function OrderDoneScreen({ cart, onBack }: { cart: CartItem[]; onBack: () => void }) {
  const images = Array.from(new Set(cart.flatMap((i) => i.product.images))).slice(0, 5);
  return (
    <div style={styles.donePage} role="status">
      <h1 style={{ ...styles.agendaTitle, fontSize: 52 }}>Tu pedido está armado</h1>
      <p style={{ margin: "18px 0 0", fontSize: 18, lineHeight: 1.45 }}>
        Estamos terminando de cargar los precios. Todavía no se cobra ni se envía nada: tu pedido queda
        guardado en este celular para cuando abramos las ventas.
      </p>
      <button
        type="button"
        style={{ ...styles.primaryButton, marginTop: 26, minHeight: 56, background: YELLOW.bg, color: YELLOW.ink, fontSize: 18 }}
        onClick={onBack}
      >
        Volver a la tienda
      </button>
      <div aria-hidden="true" style={{ ...styles.posterBottles, height: 230 }}>
        {images.map((src) => (
          <img key={src} src={src} alt="" style={styles.posterBottle} />
        ))}
      </div>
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
      </div>
    </div>
  );
  }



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

// Encabezado de color de cada pantalla, con un par de botellas asomando.
function PhotoHeader({
  title,
  subtitle,
  color,
  wines = [],
}: {
  title: string;
  subtitle: string;
  color: WineColor;
  wines?: string[];
}) {
  return (
    <div style={{ ...styles.colorHeader, background: color.bg, color: color.ink }}>
      <div aria-hidden="true" style={styles.colorHeaderBottles}>
        {winesById(wines).map((w, i) => (
          <img
            key={w.id}
            src={w.image}
            alt=""
            style={{
              ...styles.colorHeaderBottle,
              right: i === 0 ? 70 : -6,
              top: i === 0 ? 34 : 62,
              transform: `rotate(${i === 0 ? 8 : 15}deg)`,
            }}
          />
        ))}
      </div>
      <h1 style={styles.colorHeaderTitle} translate="no">
        {title}
      </h1>
      <p style={styles.colorHeaderSubtitle}>{subtitle}</p>
    </div>
  );
}


// "agenda" y "shop" NO están acá: esas pantallas tienen sub-navegación propia
// (EventDetailScreen / tabs de Tienda + ProductDetailScreen) y necesitan un
// PhotoHeader distinto según su estado interno, así que cada una renderiza
// el suyo (ver AgendaScreen y ShopScreen).
const PHOTO_HEADER_CONFIG: Record<
  "map" | "winelist" | "nearby" | "vinotecas" | "profile",
  {
    title: string;
    subtitle: string;
    color: WineColor;
    wines: string[];
  }
> = {
  map: {
    color: PEACH,
    wines: ["v6"],
    title: "Mapa",
    subtitle: "Encontrá vinos, bodegas y experiencias cerca tuyo.",
  },
  winelist: {
    color: GRAPE_COLORS.Malbec,
    wines: ["v9", "v16"],
    title: "Buscá tu vino",
    subtitle: "Todos los vinos rionegrinos, en un solo lugar.",
  },
  nearby: {
    color: GRAPE_COLORS["Cabernet Franc"],
    wines: ["v6", "v43"],
    title: "Vinos cerca tuyo",
    subtitle: "Los vinos que tenemos cerca tuyo, en un solo lugar.",
  },
  vinotecas: {
    color: YELLOW,
    wines: ["v11", "v3"],
    title: "Vinotecas",
    subtitle: "Dónde encontrar vinos rionegrinos.",
  },
  profile: {
    color: VIOLET,
    wines: ["v39", "v28"],
    title: "Tu perfil",
    subtitle: "Tus beneficios y todo lo que guardaste.",
  },
};

// Lámina de un evento (Inicio, Agenda y guardados del Perfil).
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
  // "Finalizado" solo llega acá desde los guardados del Perfil.
  const finished = isEventOver(event, new Date());
  const extra = FEATURED_EVENTS[event.id];
  return (
    <div style={variant === "full" ? styles.eventCardFull : styles.eventCardCompact}>
      <PosterCard
        color={eventColor(event)}
        eyebrow={finished ? "Finalizado" : extra?.date ?? event.when}
        title={event.title}
        text={`${event.place}, ${event.city}${event.example ? ". Evento de ejemplo." : ""}`}
        pill={isPlaceholderText(event.benefit) ? undefined : event.benefit}
        wines={winesById(extra?.wines ?? [])}
        onClick={onOpen}
        favorite={{
          active: isFavorite(event.id),
          onToggle: () => toggleFavorite({ id: event.id, name: event.title, kind: "event" }),
        }}
      />
    </div>
  );
}

// El color de un evento sale de los vinos que se sirven.
function eventColor(event: EventItem): WineColor {
  const first = winesById(FEATURED_EVENTS[event.id]?.wines ?? [])[0];
  return first ? wineColor(first) : GRAPE_COLORS["Cabernet Franc"];
}

// Pines dibujados a mano (los PNG de Leaflet fallan con CRA): gota del color de
// la región para bodegas, círculo para vinotecas, punto azul para el usuario.
function wineryPin(color: string, active: boolean) {
  const w = active ? 40 : 24;
  const h = Math.round(w * 1.3);
  return L.divIcon({
    className: "map-pin",
    html: `<svg width="${w}" height="${h}" viewBox="0 0 30 39"><path d="M15 38C15 38 28 24 28 14.5A13 13 0 0 0 2 14.5C2 24 15 38 15 38Z" fill="${color}" stroke="#fff" stroke-width="2.5"/><circle cx="15" cy="14.5" r="4.5" fill="#fff"/></svg>`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
  });
}
function dotPin(color: string, size: number) {
  return L.divIcon({
    className: "map-pin",
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:3px solid #fff"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}
const shopPin = (active: boolean) => dotPin(theme.wine, active ? 30 : 18);
const USER_PIN_ICON = dotPin("#1a6dff", 20);

// Ajusta el zoom/centro inicial para que entren todos los pines (Cambio 1).
function FitMapBounds({
  bounds,
  focus,
}: {
  bounds: L.LatLngBoundsExpression;
  // Pin elegido: se corre el mapa lo justo para que la tarjeta no lo tape.
  focus?: Coords;
}) {
  const map = useMap();
  const focusRef = useRef(focus);
  focusRef.current = focus;

  const showFocus = useCallback(() => {
    if (!focusRef.current) return;
    map.panInside(focusRef.current, {
      paddingTopLeft: [40, 90],
      paddingBottomRight: [40, 200],
      animate: false,
    });
  }, [map]);

  useEffect(() => {
    const fit = () => {
      map.invalidateSize();
      map.fitBounds(bounds, {
        paddingTopLeft: [30, 56],
        paddingBottomRight: [30, 30],
        maxZoom: 13,
        animate: false,
      });
      showFocus();
    };
    fit();
    // Si el mapa se armó con Inicio oculto (detrás de una ficha) mide cero:
    // se encuadra de nuevo cuando vuelve a verse.
    const el = map.getContainer();
    let hidden = el.clientWidth === 0;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === 0) hidden = true;
      else if (hidden) {
        hidden = false;
        fit();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [map, bounds, showFocus]);

  useEffect(showFocus, [showFocus, focus]);
  return null;
}

// Pinta el mapa con la paleta de la app: tierra durazno, agua azul. Convierte
// cada color de OpenStreetMap según qué tan azul es (ver .mapa en GlobalStyles).
function MapPaint() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="mapa-color" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="2.75 0.62 -2.3 0 0
                  0.55 0.56 -0.2 0 0
                  -0.8 0.44 1.16 0 0
                  0 0 0 1 0"
        />
      </filter>
    </svg>
  );
}

type MapFilter = "todo" | "vinotecas" | RegionKey;

// El mapa de Inicio: pines del color de cada región, filtro por zona, y al
// tocar un pin aparece la bodega o vinoteca. Se puede abrir a pantalla completa.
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
  const [filter, setFilter] = useState<MapFilter>("todo");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [full, setFull] = useState(false);

  const wineryPins = useMemo(
    () =>
      wineries
        .map((w) => ({ winery: w, coords: parseCoords(w.addressCoordinates) }))
        .filter((p): p is { winery: Winery; coords: Coords } => p.coords !== null)
        .filter((p) => filter === "todo" || filter === p.winery.region),
    [wineries, filter]
  );
  const shopPins = useMemo(
    () =>
      shops
        .map((s) => ({ shop: s, coords: parseCoords(s.coordinates) }))
        .filter((p): p is { shop: Shop; coords: Coords } => p.coords !== null)
        .filter(() => filter === "todo" || filter === "vinotecas"),
    [shops, filter]
  );
  const bounds = useMemo(
    () =>
      L.latLngBounds([
        ...wineryPins.map((p) => p.coords),
        ...shopPins.map((p) => p.coords),
        ...(filter === "todo" && userCoords ? [userCoords] : []),
      ]),
    [wineryPins, shopPins, filter, userCoords]
  );

  const winery = wineryPins.find((p) => p.winery.id === selectedId)?.winery;
  const shop = shopPins.find((p) => p.shop.id === selectedId)?.shop;
  const focus =
    wineryPins.find((p) => p.winery.id === selectedId)?.coords ??
    shopPins.find((p) => p.shop.id === selectedId)?.coords;
  const pick = (next: MapFilter) => {
    setFilter(next);
    setSelectedId(null);
  };

  const filters: Array<{ key: MapFilter; label: string; color: WineColor }> = [
    { key: "todo", label: "Todo", color: { bg: DARK_INK, word: "#fff", ink: "#fff" } },
    ...JOURNEY.filter((stop) =>
      wineries.some((w) => w.region === stop.region && parseCoords(w.addressCoordinates))
    ).map((stop) => ({
      key: stop.region as MapFilter,
      label: stop.title,
      color: REGION_COLOR[stop.region],
    })),
    { key: "vinotecas", label: "Vinotecas", color: { bg: theme.wine, word: "#fff", ink: "#fff" } },
  ];

  const chips = (
    <div className="no-scrollbar" style={styles.mapChips}>
      {filters.map((f) => {
        const active = filter === f.key;
        return (
          <button
            key={f.key}
            aria-pressed={active}
            style={{
              ...styles.mapChip,
              ...(active ? { background: f.color.bg, color: f.color.ink } : {}),
            }}
            onClick={() => pick(f.key)}
          >
            {f.key !== "todo" && (
              <span
                aria-hidden="true"
                style={{ ...styles.mapChipDot, background: active ? f.color.ink : f.color.bg }}
              />
            )}
            {f.label}
          </button>
        );
      })}
    </div>
  );

  const canvas = (
    <div className="mapa" style={full ? styles.mapFullCanvas : styles.mapCanvas}>
      <MapPaint />
      {bounds.isValid() && (
        <MapContainer
          bounds={bounds}
          style={{ width: "100%", height: "100%", background: PEACH.bg }}
          scrollWheelZoom={false}
          zoomControl={false}
          zoomSnap={0.25}
          // Dentro de Inicio, un dedo tiene que seguir bajando la pantalla: el
          // mapa se mueve con dos dedos o a pantalla completa.
          dragging={full || !L.Browser.mobile}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="topright" zoomInTitle="Acercar" zoomOutTitle="Alejar" />
          <FitMapBounds bounds={bounds} focus={focus} />
          {shopPins.map(({ shop: s, coords }) => (
            <Marker
              key={s.id}
              position={coords}
              icon={shopPin(s.id === selectedId)}
              title={s.name}
              alt={s.name}
              zIndexOffset={s.id === selectedId ? 2000 : 0}
              eventHandlers={{ click: () => setSelectedId(s.id) }}
            />
          ))}
          {wineryPins.map(({ winery: w, coords }) => (
            <Marker
              key={w.id}
              position={coords}
              icon={wineryPin(REGION_COLOR[w.region].bg, w.id === selectedId)}
              title={w.name}
              alt={w.name}
              zIndexOffset={w.id === selectedId ? 2000 : 500}
              eventHandlers={{ click: () => setSelectedId(w.id) }}
            />
          ))}
          {userCoords && (
            <Marker position={userCoords} icon={USER_PIN_ICON} title="Estás acá" alt="Estás acá" />
          )}
        </MapContainer>
      )}
      {!full && (
        <button style={styles.mapExpand} onClick={() => setFull(true)}>
          Agrandar mapa
        </button>
      )}
      {winery && (
        <MapCard
          key={winery.id}
          color={REGION_COLOR[winery.region]}
          image={winery.image}
          title={winery.name}
          subtitle={`${winery.city}, ${REGION_META[winery.region].title}`}
          action="Ver bodega"
          onOpen={() => {
            setFull(false);
            onOpenWinery(winery.id);
          }}
          onDirections={() => openInMaps(winery.addressCoordinates ?? winery.name)}
          onClose={() => setSelectedId(null)}
        />
      )}
      {shop && (
        <MapCard
          key={shop.id}
          color={{ bg: theme.wine, word: "#fff", ink: "#fff" }}
          image={shopHeaderImage(shop.name)}
          logo
          title={shop.name}
          subtitle={shop.city}
          action="Ver vinoteca"
          onOpen={() => {
            setFull(false);
            onOpenShop(shop.id);
          }}
          onDirections={() => openInMaps(shop.coordinates ?? `${shop.address}, ${shop.city}`)}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );

  const frame = document.querySelector(".app-frame");
  if (full && frame) {
    return (
      <>
        {chips}
        <div style={styles.mapCanvas} />
        {createPortal(
          <div role="dialog" aria-label="Mapa del vino" style={styles.mapFull}>
            <div style={styles.mapFullBar}>
              <div style={styles.mapFullTitle}>El mapa del vino</div>
              <button style={styles.mapClose} onClick={() => setFull(false)}>
                Cerrar
              </button>
            </div>
            <div style={{ padding: "0 16px 14px" }}>{chips}</div>
            {canvas}
          </div>,
          frame
        )}
      </>
    );
  }
  return (
    <>
      {chips}
      {canvas}
    </>
  );
}

function MapCard({
  color,
  image,
  logo = false,
  title,
  subtitle,
  action,
  onOpen,
  onDirections,
  onClose,
}: {
  color: WineColor;
  image: string | null;
  logo?: boolean;
  title: string;
  subtitle: string;
  action: string;
  onOpen: () => void;
  onDirections: () => void;
  onClose: () => void;
}) {
  return (
    <div className="map-card" style={{ ...styles.mapCard, background: color.bg, color: color.ink }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {image && (
          <div
            style={{
              ...styles.mapCardImage,
              backgroundImage: `url('${image}')`,
              backgroundSize: logo ? "contain" : "cover",
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={styles.colorRowTitle}>{title}</div>
          <div style={{ marginTop: 3, fontSize: 14 }}>{subtitle}</div>
        </div>
        <button
          style={{ ...styles.fichaIconButton, margin: "-10px -8px 0 0", alignSelf: "flex-start", fontSize: 24 }}
          aria-label="Cerrar"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          style={{ ...styles.mapCardButton, background: color.ink, color: color.bg }}
          onClick={onOpen}
        >
          {action}
        </button>
        <button
          style={{ ...styles.mapCardButton, background: "transparent", color: color.ink, boxShadow: "inset 0 0 0 2px currentColor" }}
          onClick={onDirections}
        >
          Cómo llegar
        </button>
      </div>
    </div>
  );
}

// Vinos de la portada de Inicio: uno por uva, para que cada paso cambie de
// color. Empieza por Antigua (regla de negocio "Antigua siempre primera").
const HOME_HERO_WINES: Wine[] = [
  "v10", "v74", "v108", "v37", "v169", "v16", "v173", "v181", "v194", "v99",
  ...HOME_PICKS,
].reduce<Wine[]>((acc, id) => {
  const wine = WINES.find((w) => w.id === id);
  if (wine && !acc.some((w) => wineColor(w).bg === wineColor(wine).bg)) acc.push(wine);
  return acc;
}, []);

// Portada de Inicio sobre blanco: título, buscador y una lámina de color por
// vino, que se deslizan de costado.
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
  return (
    <div>
      <div style={styles.heroTop}>
        <div style={styles.heroBrand}>
          <img src="/logo-marca.svg" alt="" style={styles.heroLogo} />
          <h1 style={styles.heroTitle}>
            Todo el vino de Río Negro
            <br />
            en un solo lugar
          </h1>
        </div>
        <div style={{ ...styles.searchBar, marginTop: 18, padding: "13px 16px", border: 0, boxShadow: "none", background: theme.card }}>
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
        <h2 style={styles.heroQuestion}>¿Qué abrimos hoy?</h2>
      </div>

      <div className="no-scrollbar" style={styles.heroTrack}>
        {HOME_HERO_WINES.map((wine, i) => {
          const word = grapeWord(wine);
          const winery = WINERIES.find((w) => w.name === wine.winery);
          return (
            <button
              key={wine.id}
              style={{ ...styles.heroSlide, background: wineColor(wine).bg, color: wineColor(wine).ink }}
              onClick={() => onOpenWine(wine.id)}
            >
              <span
                aria-hidden="true"
                style={{
                  ...styles.fichaWord,
                  top: 20,
                                color: wineColor(wine).word,
                  fontSize: Math.round(word.fontSize * 0.86),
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
    </div>
  );
}

// Una ola que rompe, de 130 de ancho; se repite para cubrir el tramo.
const WAVE_CREST = "c42 0 62 -46 98 -46c26 0 36 24 21 34c-1 -14 -17 -17 -24 -5c-6 11 10 17 35 17";
const WAVES = [
  { y: 58, shift: -190, color: "#78a7b4", duration: 16 },
  { y: 92, shift: -130, color: "#4f8598", duration: 12 },
  { y: 126, shift: -170, color: "#274f60", duration: 9 },
];

// Un tramo de cordillera de 260 de ancho; se repite para cubrir el paisaje.
const PEAKS = "l58 -52l34 28l52 -64l46 48l30 -22l40 62";
const PEAKS_SNOW = "m58 -52l-19 17l15 -4l10 8l10 -7zm86 -36l-23 28l15 -5l12 11l11 -11l14 4z";
const RANGES = [
  { y: 92, shift: -330, color: "#d3b0b0", duration: 60 },
  { y: 122, shift: -430, color: "#ab8fa6", duration: 42 },
];

// El principio del recorrido: la cordillera pasa despacio, como desde la ruta.
function JourneyMountains() {
  return (
    <svg viewBox="0 0 390 150" preserveAspectRatio="none" aria-hidden="true" style={styles.journeyPeaks}>
      {RANGES.map((m) => {
        const ridge = `M${m.shift} ${m.y}${PEAKS.repeat(4)}`;
        return (
          <g key={m.y} className="journey-range" style={{ animationDuration: `${m.duration}s` }}>
            <path fill={m.color} d={`${ridge}V160H${m.shift}z`} />
            {[0, 1, 2, 3].map((n) => (
              <path key={n} fill="#fff" d={`M${m.shift + n * 260} ${m.y}${PEAKS_SNOW}`} />
            ))}
            <path fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={4} strokeLinejoin="round" d={ridge} />
          </g>
        );
      })}
    </svg>
  );
}

// El final del recorrido: las olas del mar, como las montañas del principio.
function JourneyWaves() {
  return (
    <svg viewBox="0 0 390 160" preserveAspectRatio="none" aria-hidden="true" style={styles.journeyWaves}>
      {WAVES.map((w) => {
        const crest = `M${w.shift} ${w.y}${WAVE_CREST.repeat(5)}`;
        return (
          <g key={w.y} className="journey-wave" style={{ animationDuration: `${w.duration}s` }}>
            <path fill={w.color} d={`${crest}V170H${w.shift}z`} />
            <path fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={4} strokeLinejoin="round" d={crest} />
          </g>
        );
      })}
    </svg>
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
        <JourneyMountains />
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
          stroke="#4f8598"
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
          {stop.region === "mar" && <JourneyWaves />}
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
  const homeEvents = upcomingEvents(new Date()).filter((e) => !e.onlyAgenda);

  return (
    <div style={styles.homeBleed}>
      <HomeHero
        search={search}
        setSearch={setSearch}
        onSearch={() => onSetTab("search")}
        onOpenWine={onOpenWine}
      />

      <div style={{ ...styles.sheetSurface, ...styles.stack22 }}>
      <SectionTitle title="Etiquetas con onda" />
      <WineShelf wines={rotateDaily(FRESH_LABELS)} onOpenWine={onOpenWine} />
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

      </div>

      <Band color={PEACH}>
        <SectionTitle
          title="El mapa del vino"
          action="Vinos cerca tuyo"
          onAction={() => onSetTabFromHome("nearby")}
        />
        <p style={styles.bandText}>
          {homeGreeting(userCoords)} Tocá un pin y mirá quién está ahí.
        </p>
        <HomeMap
          wineries={WINERIES}
          shops={SHOPS}
          userCoords={userCoords}
          onOpenWinery={onOpenWinery}
          onOpenShop={onOpenShop}
        />
      </Band>

      {/* Solo eventos vigentes; sin ninguno, la franja no se muestra. */}
      {homeEvents.length > 0 && (
        <Band color={VIOLET}>
          <SectionTitle
            title="Eventos destacados"
            action="Ver todos"
            onAction={() => onSetTabFromHome("agenda")}
          />
          <div className="no-scrollbar" style={{ ...styles.horizontalScroller, marginTop: 18 }}>
            {homeEvents.map((e) => (
              <EventCarouselCard
                key={e.id}
                event={e}
                onOpen={() => onOpenEvent(e.id)}
                isFavorite={(id) => favorites.some((f) => f.id === id)}
                toggleFavorite={toggleFavorite}
                variant={homeEvents.length === 1 ? "full" : "compact"}
              />
            ))}
          </div>
        </Band>
      )}

      <Band color={{ bg: theme.paper, word: theme.line, ink: theme.text }}>
        <SectionTitle
          title="Bodegas recomendadas"
          action="Ver todas"
          onAction={() => onSetTabFromHome("bodegas")}
        />
        <WineryCarousel
          wineries={sortWineriesByDistance(HOME_RECOMMENDED_WINERIES, userCoords)}
          userCoords={userCoords}
          onOpenWinery={onOpenWinery}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      </Band>

      <Band color={GRAPE_COLORS["Cabernet Sauvignon"]}>
        <SectionTitle
          title="Vinotecas recomendadas"
          action="Ver todas"
          onAction={() => onSetTabFromHome("vinotecas")}
        />
        <ShopCarousel
          shops={homeRecommendedShops(userCoords)}
          userCoords={userCoords}
          onOpenShop={onOpenShop}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      </Band>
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
            color={wineColor(wine)}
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
                    color={wineColor(wine)}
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
                    color={REGION_COLOR[item.region]}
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
  color,
  title,
  subtitle,
  description,
  status,
  image,
  logo = false,
  imageMark,
  onFavorite,
  favoriteActive,
  onClick,
}: {
  color: WineColor;
  title: string;
  subtitle: string;
  description: string;
  status: string | null;
  image: string | null;
  // Logo entero sobre blanco (vinotecas) en vez de foto a sangre.
  logo?: boolean;
  // Sin imagen: se muestra centrado en el recuadro (p. ej. ShopNameMark).
  imageMark?: React.ReactNode;
  onFavorite: () => void;
  favoriteActive: boolean;
  onClick: () => void;
}) {
  return (
    <div
      style={{ ...styles.imageCard, background: color.bg, color: color.ink }}
      {...pressable(onClick)}
    >
      <div
        style={{
          ...styles.imageCardTop,
          backgroundColor: "#fff",
          backgroundSize: logo ? "contain" : "cover",
          backgroundOrigin: logo ? "content-box" : "padding-box",
          ...(image ? { backgroundImage: `url('${image}')` } : {}),
        }}
      >
        {!image && imageMark}
      </div>
      <div style={styles.imageCardBody}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
          <div style={{ ...styles.imageCardTitle, flex: 1 }}>{title}</div>
          <button
            style={{ ...styles.fichaIconButton, margin: "-12px -12px -8px 0", flexShrink: 0 }}
            aria-label={favoriteActive ? "Quitar de guardados" : "Guardar"}
            onClick={(e) => {
              e.stopPropagation();
              onFavorite();
            }}
          >
            <HeartIcon active={favoriteActive} />
          </button>
        </div>
        <div style={{ marginTop: 6, fontSize: 14 }}>{subtitle}</div>
        <div style={{ marginTop: 10, fontSize: 15, lineHeight: 1.45 }}>{description}</div>
        {status && <div style={{ marginTop: "auto", paddingTop: 14, fontSize: 14, fontWeight: 700 }}>{status}</div>}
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

  // La región elegida, siempre a la vista en la fila de botones.
  const chipsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && chip) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2;
  }, [activeRegion]);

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

      <div ref={chipsRef} className="no-scrollbar" style={{ ...styles.chipsRow, position: "relative", margin: "0 -16px", padding: "0 16px" }}>
        <button
          aria-pressed={activeRegion === "todas"}
          style={activeRegion === "todas" ? styles.chipActive : styles.chip}
          onClick={() => setActiveRegion("todas")}
        >
          Todas
        </button>
        {JOURNEY.map((stop) => (
          <button
            key={stop.region}
            aria-pressed={activeRegion === stop.region}
            style={
              activeRegion === stop.region
                ? {
                    ...styles.chipActive,
                    background: stop.color,
                    color: stop.ink,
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
          <ColorRow
            key={w.id}
            color={REGION_COLOR[w.region]}
            image={w.image}
            title={w.name}
            subtitle={`${w.city}, ${REGION_META[w.region].title}`}
            onClick={() => onOpenWinery(w.id)}
          />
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
  photo = false,
  onClick,
}: {
  image: string;
  color?: WineColor;
  title: string;
  subtitle: string;
  tag?: string;
  // Foto a sangre (bodegas guardadas) en vez de botella recortada.
  photo?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      style={{
        ...styles.wineGridCard,
        ...(color ? { background: color.bg, color: color.ink } : {}),
      }}
      {...pressable(onClick)}
    >
      {photo ? (
        <div style={{ ...styles.wineGridCardPhoto, backgroundImage: `url('${image}')` }} />
      ) : (
        <BottleShot src={image} height={206} />
      )}
      <div style={styles.wineGridCardBody}>
        <div style={styles.wineGridCardTitle}>{title}</div>
        <div style={styles.wineGridCardSubtitle}>{[subtitle, tag].filter(Boolean).join(" · ")}</div>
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
        {shops.map((s) => (
          <ColorRow
            key={s.id}
            color={shopColor(s)}
            image={shopHeaderImage(s.name)}
            fit="logo"
            mark={<ShopNameMark name={s.name} fontSize={19} />}
            title={s.name}
            subtitle={shopCitySubtitle(s, userCoords)}
            onClick={() => onOpenShop(s.id)}
          />
        ))}
      </div>
    </div>
  );
}


// Tarjetas de bodegas y de vinotecas en fila (Inicio y Agenda).
function WineryCarousel({
  wineries,
  userCoords,
  onOpenWinery,
  favorites,
  toggleFavorite,
}: {
  wineries: Winery[];
  userCoords: Coords | null;
  onOpenWinery: (id: string) => void;
  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
}) {
  return (
    <div className="no-scrollbar" style={{ ...styles.horizontalScroller, marginTop: 18 }}>
      {wineries.map((w) => {
        const open = wineryOpenNow(w, new Date());
        return (
          <ImageCard
            key={w.id}
            color={REGION_COLOR[w.region]}
            title={w.name}
            subtitle={[
              `${w.city}, ${REGION_META[w.region].title}`,
              distanceLabelFromCoords(w.addressCoordinates, userCoords, ""),
            ]
              .filter(Boolean)
              .join(" · ")}
            description={w.shortDescription}
            status={open === null ? null : open ? "Abierta ahora" : "Cerrada ahora"}
            image={w.image}
            onFavorite={() =>
              toggleFavorite({ id: w.id, name: w.name, city: w.city, kind: "winery" })
            }
            favoriteActive={favorites.some((f) => f.id === w.id)}
            onClick={() => onOpenWinery(w.id)}
          />
        );
      })}
    </div>
  );
}

function ShopCarousel({
  shops,
  userCoords,
  onOpenShop,
  favorites,
  toggleFavorite,
}: {
  shops: Shop[];
  userCoords: Coords | null;
  onOpenShop: (id: string) => void;
  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
}) {
  return (
    <div className="no-scrollbar" style={{ ...styles.horizontalScroller, marginTop: 18 }}>
      {shops.map((s) => {
        const open = shopOpenNow(s, new Date());
        return (
          <ImageCard
            key={s.id}
            color={shopColor(s)}
            title={s.name}
            subtitle={shopCitySubtitle(s, userCoords)}
            description={SHOP_CARD_DESCRIPTIONS[s.name] ?? ""}
            status={open === null ? null : open ? "Abierta ahora" : "Cerrada ahora"}
            image={shopHeaderImage(s.name)}
            logo
            imageMark={<ShopNameMark name={s.name} fontSize={30} />}
            onFavorite={() =>
              toggleFavorite({ id: s.id, name: s.name, city: s.city, kind: "shop" })
            }
            favoriteActive={favorites.some((f) => f.id === s.id)}
            onClick={() => onOpenShop(s.id)}
          />
        );
      })}
    </div>
  );
}

const NEARBY_COUNT = 6;

// Las bodegas más cercanas de verdad (sin la regla de "Antigua primera", que
// acá daría una distancia falsa).
function nearestWineries(origin: Coords): Winery[] {
  return WINERIES.map((w) => {
    const c = parseCoords(w.addressCoordinates);
    return { w, dist: c ? haversineDistanceKm(origin, c) : Infinity };
  })
    .sort((a, b) => a.dist - b.dist)
    .slice(0, NEARBY_COUNT)
    .map((x) => x.w);
}

// A cuántos km queda un evento: por la vinoteca, o si no por su ciudad.
function eventDistanceKm(event: EventItem, origin: Coords): number {
  const at =
    parseCoords(SHOPS.find((s) => s.name === event.place)?.coordinates) ??
    KNOWN_CITIES.find((c) => c.name === event.city)?.coords;
  return at ? haversineDistanceKm(origin, at) : Infinity;
}

type AgendaFilter = "todos" | "hoy" | "finde";
const AGENDA_FILTERS: Array<{ key: AgendaFilter; label: string }> = [
  { key: "todos", label: "Todos" },
  { key: "hoy", label: "Hoy" },
  { key: "finde", label: "Este finde" },
];

function AgendaScreen({
  showBackToHome,
  onBackToHome,
  favorites,
  toggleFavorite,
  userCoords,
  onOpenWinery,
  onOpenShop,
  onSetTab,
}: {
  showBackToHome?: boolean;
  onBackToHome?: () => void;
  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  userCoords: Coords | null;
  onOpenWinery: (id: string) => void;
  onOpenShop: (id: string) => void;
  onSetTab: (tab: TabKey) => void;
}) {
  const [filter, setFilter] = useState<AgendaFilter>("todos");
  const [openEvent, setOpenEvent] = useState<EventItem | null>(null);
  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const now = new Date();
  const origin = userCoords ?? VINOTECAS_DEFAULT_COORDS;
  const day = (e: EventItem) => e.startDate ?? e.endDate ?? "";
  const events = upcomingEvents(now)
    .filter((e) => filter === "todos" || eventTimeframe(e, now) === filter)
    .sort((a, b) => day(a).localeCompare(day(b)));
  const near = events.filter(
    (e) => eventDistanceKm(e, origin) <= MAX_GREETING_CITY_DISTANCE_KM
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

  // Al abrir una bodega o vinoteca la Agenda se oculta y el navegador olvida
  // por dónde iba: se guarda al salir y se repone cuando vuelve a verse.
  const leaveScrollPos = useRef<number | null>(null);
  const leave = (open: () => void) => {
    leaveScrollPos.current = agendaScrollRef.current?.scrollTop ?? 0;
    open();
  };
  useLayoutEffect(() => {
    const el = agendaScrollRef.current;
    if (el && el.clientHeight > 0 && leaveScrollPos.current !== null) {
      el.scrollTop = leaveScrollPos.current;
      leaveScrollPos.current = null;
    }
  });

  if (openEvent) {
    return (
      <Screen ref={agendaScrollRef}>
        <EventDetailScreen
          event={openEvent}
          onBack={() => setOpenEvent(null)}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      </Screen>
    );
  }

  const row = (list: EventItem[]) => (
    <div className="no-scrollbar" style={styles.horizontalScroller}>
      {list.map((e) => (
        <EventCarouselCard
          key={e.id}
          event={e}
          onOpen={() => openThisEvent(e)}
          isFavorite={isFavorite}
          toggleFavorite={toggleFavorite}
          variant={list.length === 1 ? "full" : "compact"}
        />
      ))}
    </div>
  );

  return (
    <Screen
      ref={agendaScrollRef}
      header={
        <div style={{ ...styles.agendaHeader, backgroundImage: `url('${agendaPhoto}')` }}>
          <div style={styles.agendaShade} />
          <h1 style={styles.agendaTitle}>Agenda</h1>
          <p style={styles.agendaSubtitle}>Catas y encuentros para brindar cerca tuyo.</p>
        </div>
      }
    >
      <div style={{ ...styles.stack22, paddingBottom: 24 }}>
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
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {near.length > 0 ? (
          row(near)
        ) : (
          <div style={styles.card}>
            <div style={styles.itemTitle}>No hay eventos cerca tuyo</div>
            <div style={styles.placeText}>
              {filter === "todos"
                ? "Cuando haya uno en tu zona, va a aparecer acá."
                : "Probá con Todos para ver los próximos."}
            </div>
          </div>
        )}
      </div>

      <div style={{ margin: "0 -16px -14px" }}>
        <Band color={PEACH}>
          <SectionTitle
            title="Bodegas cerca tuyo"
            action="Ver todas"
            onAction={() => onSetTab("bodegas")}
          />
          <WineryCarousel
            wineries={nearestWineries(origin)}
            userCoords={userCoords}
            onOpenWinery={(id) => leave(() => onOpenWinery(id))}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </Band>
        <Band color={GRAPE_COLORS["Cabernet Sauvignon"]}>
          <SectionTitle
            title="Vinotecas cerca tuyo"
            action="Ver todas"
            onAction={() => onSetTab("vinotecas")}
          />
          <ShopCarousel
            shops={shopsByDistance(origin).slice(0, NEARBY_COUNT)}
            userCoords={userCoords}
            onOpenShop={(id) => leave(() => onOpenShop(id))}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </Band>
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
  const extra = FEATURED_EVENTS[event.id];
  const wines = winesById(extra?.wines ?? []);
  const address = addressForPlace(event.place);
  const action =
    extra ??
    (address ? { buttonLabel: "Cómo llegar", onButtonClick: () => openInMaps(address) } : null);

  return (
    <div style={styles.ficha}>
      <PlaceHero
        color={eventColor(event)}
        title={event.title}
        subtitle={extra?.tagline ?? `${event.place}, ${event.city}`}
        onBack={onBack}
        favorite={{
          active: isFavorite(event.id),
          onToggle: () => toggleFavorite({ id: event.id, name: event.title, kind: "event" }),
        }}
      >
        {wines.length > 0 && (
          <div aria-hidden="true" style={{ ...styles.posterBottles, height: 230 }}>
            {wines.map((w) => (
              <img key={w.id} src={w.image} alt="" style={styles.posterBottle} />
            ))}
          </div>
        )}
      </PlaceHero>

      <div style={{ ...styles.fichaSheet, gap: 28 }}>
        <Facts
          items={[
            ["Fecha", extra?.date ?? event.when],
            ["Lugar", extra?.place ?? `${event.place}, ${event.city}`],
            ["Tipo de evento", extra?.type],
            ["Beneficio", !isPlaceholderText(event.benefit) && event.benefit],
            ["Organiza", event.organizer],
          ]}
        />
        {event.example && (
          <p style={{ ...styles.fichaText, fontWeight: 700 }}>
            Este es un evento de ejemplo: la fecha y el beneficio no son reales.
          </p>
        )}
        {action && (
          <button style={{ ...styles.primaryButton, width: "100%", marginTop: 0 }} onClick={() => action.onButtonClick(event)}>
            {action.buttonLabel}
          </button>
        )}
        {extra && (
          <div style={styles.stack12}>
            {extra.about.map((p) => (
              <p key={p} style={styles.fichaText}>
                {p}
              </p>
            ))}
          </div>
        )}
        {wines.length > 0 && (
          <Block title="Qué vas a probar">
            <div style={styles.stack12}>
              {wines.map((w) => (
                <ExperienceWineRow key={w.id} wine={w} />
              ))}
            </div>
          </Block>
        )}
      </div>
    </div>
  );
}

// Un vino dentro de una caja o un evento, con el color de su región.
function ExperienceWineRow({ wine, onClick }: { wine: Wine; onClick?: () => void }) {
  const winery = WINERIES.find((w) => w.name === wine.winery);
  const region = winery ? REGION_META[winery.region].title : "";
  const color = winery ? REGION_COLOR[winery.region] : wineColor(wine);
  if (!onClick) {
    return (
      <div style={{ ...styles.colorRow, cursor: "default", background: color.bg, color: color.ink }}>
        <img src={wine.image} alt="" loading="lazy" style={styles.rowBottle} />
        <div>
          <div style={styles.colorRowTitle}>{wine.name}</div>
          <div style={{ marginTop: 4, fontSize: 14 }}>{[wine.winery, region].filter(Boolean).join(", ")}</div>
        </div>
      </div>
    );
  }
  return (
    <ColorRow
      color={color}
      image={wine.image}
      fit="bottle"
      title={wine.name}
      subtitle={[wine.winery, region].filter(Boolean).join(", ")}
      onClick={onClick}
    />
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
                  color={wineColor(wine)}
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
                  photo
                  color={REGION_COLOR[winery.region]}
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
              color={wineColor(w)}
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
  const about = WINERY_ABOUT[winery.id] ?? [winery.description];
  const grapes = Array.from(
    new Set(
      winery.wines
        .map((name) => WINES.find((w) => w.name === name))
        .map((w) => (w ? varietalChip(w) : null))
        .filter((g): g is string => g !== null)
    )
  );
  const visits = wineryVisits(winery);
  const hours = wineryHours(winery);

  return (
    <div style={styles.ficha}>
      <PlaceHero
        color={REGION_COLOR[winery.region]}
        title={winery.name}
        subtitle={`${winery.city}, ${REGION_META[winery.region].title}`}
        onBack={onBack}
        favorite={{
          active: isFavorite(winery.id),
          onToggle: () =>
            toggleFavorite({ id: winery.id, name: winery.name, city: winery.city, kind: "winery" }),
        }}
      >
        <div style={{ ...styles.placePhoto, backgroundImage: `url('${winery.image}')` }} />
      </PlaceHero>

      <div style={{ ...styles.fichaSheet, gap: 28 }}>
        <div style={styles.stack12}>
          {about.map((p) => (
            <p key={p} style={styles.fichaText}>
              {p}
            </p>
          ))}
        </div>
        <Facts
          items={[
            ["Visitas", visits],
            ["Horario", hours !== visits && hours],
            ["Uvas", grapes.length > 5 ? `${grapes.slice(0, 5).join(", ")} y más` : grapes.join(", ")],
            ["Dirección", winery.address ?? `${winery.city}, Río Negro`],
          ]}
        />
        <button style={{ ...styles.primaryButton, width: "100%", marginTop: 0 }} onClick={() => openInMaps(directionsQuery)}>
          Cómo llegar
        </button>

        {winery.wines.length > 0 && (
          <div style={styles.stack12}>
            <SectionTitle title="Sus vinos" />
            <div style={styles.wineCardGrid}>
              {winery.wines.map((w) => {
                const wineData = WINES.find((x) => x.name === w);
                return (
                  <WineGridCard
                    key={w}
                    color={wineData ? wineColor(wineData) : undefined}
                    image={wineData?.image || ""}
                    title={w}
                    subtitle={varietalOrDefault(wineData?.varietal, "Vino")}
                    onClick={() => onOpenWine(w)}
                  />
                );
              })}
            </div>
          </div>
        )}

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
  // muestran; Abierta/Cerrada sale del horario real (null = no se sabe).
  const open = shopOpenNow(shop, new Date());
  const description = isPlaceholderText(shop.description)
    ? SHOP_CARD_DESCRIPTIONS[shop.name] ?? ""
    : shop.description;
  const logo = shopHeaderImage(shop.name);
  const distanceText = distanceLabelFromCoords(shop.coordinates, userCoords, "");

  return (
    <div style={styles.ficha}>
      <PlaceHero
        color={shopColor(shop)}
        title={shop.name}
        subtitle={distanceText ? `${shop.city} · ${distanceText}` : shop.city}
        onBack={onBack}
        favorite={{
          active: isFavorite(shop.id),
          onToggle: () =>
            toggleFavorite({ id: shop.id, name: shop.name, city: shop.city, kind: "shop" }),
        }}
      >
        {logo && (
          <div style={{ ...styles.placePhoto, ...styles.placeLogo, backgroundImage: `url('${logo}')` }} />
        )}
      </PlaceHero>

      <div style={{ ...styles.fichaSheet, gap: 28 }}>
        {description && <p style={styles.fichaText}>{description}</p>}
        <Facts
          items={[
            ["Ahora", open !== null && (open ? "Abierta" : "Cerrada")],
            ["Horario", !isPlaceholderText(shop.hours) && shop.hours],
            ["Dirección", !isPlaceholderText(shop.address) && shop.address],
            ["Beneficio", !isPlaceholderText(shop.benefit) && shop.benefit],
          ]}
        />
        <button
          style={{ ...styles.primaryButton, width: "100%", marginTop: 0 }}
          onClick={() =>
            openInMaps(shop.coordinates ? shop.coordinates : `${shop.address}, ${shop.city}`)
          }
        >
          Cómo llegar
        </button>

        <Block title="Vinos disponibles">
          <div style={styles.wineCardGrid}>
            {shop.wines.map((w) => {
              const wineData = WINES.find((x) => x.name === w);
              return (
                <WineGridCard
                  key={w}
                  color={wineData ? wineColor(wineData) : undefined}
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
  color,
  onClick,
}: {
  title: string;
  subtitle: string;
  color?: WineColor;
  onClick?: () => void;
}) {
  return (
    <div
      style={{ ...styles.resultRow, ...(color ? { background: color.bg, color: color.ink } : {}) }}
      {...pressable(onClick)}
    >
      <div style={{ flex: 1 }}>
        <div style={{ ...styles.itemTitle, color: "inherit" }}>{title}</div>
        <div style={{ marginTop: 4, fontSize: 14 }}>{subtitle}</div>
      </div>
      <ChevronRightIcon />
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






const styles: Record<string, React.CSSProperties> = {
  shipBanner: { position: "relative", overflow: "hidden", borderRadius: 24, padding: "20px 20px 76px", background: YELLOW.bg, color: YELLOW.ink },
  shipTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 44, lineHeight: 0.92, letterSpacing: "-0.045em" },
  shipText: { marginTop: 8, fontSize: 17, fontWeight: 600 },
  shipTruck: { position: "absolute", right: 14, bottom: 11, width: "min(158px, 40%)", height: "auto" },
  shipRoad: { position: "absolute", left: 0, right: 0, bottom: 0, height: 16, background: DARK_INK },
  shopTabs: { position: "sticky", top: 0, zIndex: 8, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, margin: "0 -16px", padding: "10px 16px", background: theme.cream },
  shopTab: { minHeight: 48, borderRadius: 999, border: 0, background: theme.card, color: theme.text, fontSize: 15, fontWeight: 700, cursor: "pointer" },
  buyButton: { width: "100%", minHeight: 58, marginTop: 18, borderRadius: 999, border: 0, padding: "0 8px 0 22px", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: BRAND_FONT, fontSize: 20, fontWeight: 800, letterSpacing: "-0.01em", cursor: "pointer", flexShrink: 0 },
  buyButtonAction: { borderRadius: 999, minHeight: 42, padding: "0 22px", display: "inline-flex", alignItems: "center", fontSize: 17 },
  buyBlock: { borderRadius: 24, padding: 20 },
  buyBlockTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 26, lineHeight: 1.02, letterSpacing: "-0.03em" },
  shipNote: { display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 600 },
  shopPrice: { whiteSpace: "nowrap", fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 18 },
  quickAdd: { width: 44, height: 44, borderRadius: "50%", border: 0, display: "grid", placeItems: "center", cursor: "pointer", flexShrink: 0 },
  stepper: { display: "inline-flex", alignItems: "center", borderRadius: 999, height: 44, flexShrink: 0 },
  stepperButton: { width: "clamp(30px, 9.6vw, 38px)", height: 44, border: 0, background: "transparent", color: "inherit", display: "grid", placeItems: "center", fontSize: 22, fontWeight: 700, lineHeight: 1, cursor: "pointer", padding: 0 },
  stepperValue: { minWidth: 16, textAlign: "center", fontWeight: 800, fontSize: 16 },
  filterCount: { fontSize: 15, color: theme.subtext },
  selectField: { width: "100%", minHeight: 52, borderRadius: 16, border: 0, background: theme.card, color: theme.text, padding: "0 14px", fontFamily: "inherit", fontSize: 16, fontWeight: 600 },
  cartBar: { position: "relative", zIndex: 6, margin: "0 10px 10px", minHeight: 60, border: 0, borderRadius: 999, padding: "0 22px 0 10px", background: DARK_INK, color: "#fff", display: "flex", alignItems: "center", gap: 12, fontFamily: BRAND_FONT, fontSize: 18, fontWeight: 700, cursor: "pointer", flexShrink: 0 },
  cartBarCount: { minWidth: 40, height: 40, borderRadius: 999, background: YELLOW.bg, color: YELLOW.ink, placeItems: "center", fontWeight: 800 },
  cartShade: { position: "absolute", inset: 0, zIndex: 60, background: "rgba(29,16,18,0.55)" },
  cartSheet: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 61, maxHeight: "92%", borderRadius: "28px 28px 0 0", background: theme.cream, color: theme.text, display: "flex", flexDirection: "column", overflow: "hidden" },
  cartHead: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 10px 12px 20px" },
  cartTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 30, letterSpacing: "-0.035em", lineHeight: 1, margin: 0 },
  cartClose: { width: 48, height: 48, border: 0, background: "transparent", color: "inherit", fontSize: 30, lineHeight: 1, cursor: "pointer" },
  cartBody: { flex: 1, minHeight: 0, overflowY: "auto", padding: "0 16px 20px" },
  cartFoot: { padding: "14px 16px calc(14px + env(safe-area-inset-bottom))", borderTop: `1px solid ${theme.line}`, background: theme.cream },
  cartShip: { borderRadius: 18, padding: "14px 16px", background: YELLOW.bg, color: YELLOW.ink },
  lineRow: { display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: `1px solid ${theme.line}` },
  lineThumb: { width: 72, height: 88, borderRadius: 16, flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 13, textAlign: "center" },
  lineName: { fontFamily: BRAND_FONT, fontWeight: 700, fontSize: 17, lineHeight: 1.12, letterSpacing: "-0.01em" },
  lineDetail: { marginTop: 3, fontSize: 14, color: theme.subtext },
  totalRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 16, padding: "3px 0" },
  totalStrong: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em" },
  suggestCard: { flex: "0 0 152px", borderRadius: 20, overflow: "hidden", padding: "0 12px 12px", scrollSnapAlign: "start", display: "flex", flexDirection: "column" },
  bottleShot: { position: "relative", overflow: "hidden" },
  bottleShotImage: { position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", maxWidth: "none", filter: "drop-shadow(0 6px 6px rgba(0,0,0,0.22))" },
  stepsRow: { display: "grid", gridAutoFlow: "column", gridAutoColumns: "1fr", gap: 8, listStyle: "none", margin: 0, padding: 0 },
  stepItem: { borderTop: "5px solid", paddingTop: 8, fontSize: 14, fontWeight: 700 },
  field: { display: "grid", gap: 6, fontSize: 15, fontWeight: 600 },
  fieldInput: { width: "100%", minHeight: 54, borderRadius: 16, border: `1.5px solid ${theme.line}`, background: "#fff", color: theme.text, padding: "0 16px", fontFamily: "inherit", fontSize: 16, fontWeight: 500 },
  fieldError: { fontSize: 14, fontWeight: 600, color: "#a3142c" },
  reviewCard: { borderRadius: 20, background: theme.card, padding: 16 },
  textButton: { border: 0, background: "transparent", color: "inherit", padding: "0 4px", minHeight: 44, fontSize: 15, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer" },
  donePage: { flex: 1, minHeight: 0, overflowY: "auto", margin: 10, borderRadius: 28, background: GRAPE_COLORS["Cabernet Sauvignon"].bg, color: GRAPE_COLORS["Cabernet Sauvignon"].ink, display: "flex", flexDirection: "column", padding: "40px 22px 0" },
  agendaHeader: { position: "relative", flexShrink: 0, margin: "calc(10px + env(safe-area-inset-top)) 10px 0", borderRadius: 28, overflow: "hidden", height: 330, backgroundSize: "cover", backgroundPosition: "32% 50%", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 16px 22px" },
  agendaShade: { position: "absolute", inset: 0, background: `linear-gradient(to bottom, rgba(74,56,83,0) 42%, ${VIOLET.bg} 88%)` },
  storeShade: { position: "absolute", inset: 0, background: `linear-gradient(to bottom, rgba(220,154,115,0) 48%, ${GRAPE_COLORS["Cabernet Franc"].bg} 76%)` },
  agendaTitle: { position: "relative", fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 72, lineHeight: 0.9, letterSpacing: "-0.05em", margin: 0 },
  agendaSubtitle: { textWrap: "balance", position: "relative", margin: "10px 0 0", fontSize: 17, lineHeight: 1.35 },
  heroQuestion: { fontFamily: BRAND_FONT, fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "24px 0 0" },
  band: { margin: "10px 10px 0", borderRadius: 28, overflow: "hidden", position: "relative", padding: "24px 16px 24px" },
  bandText: { textWrap: "balance", margin: "8px 0 18px", fontSize: 16, lineHeight: 1.4 },
  poster: { position: "relative", overflow: "hidden", borderRadius: 24, padding: "20px 20px 0", minHeight: 170, display: "flex", flexDirection: "column", alignItems: "flex-start" },
  posterEyebrow: { fontSize: 15, fontWeight: 600, paddingRight: 44 },
  posterTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 32, lineHeight: 1, letterSpacing: "-0.035em", marginTop: 8, paddingRight: 32 },
  posterText: { marginTop: 10, fontSize: 15, lineHeight: 1.45, maxWidth: 300 },
  posterPill: { marginTop: 14, borderRadius: 999, padding: "8px 14px", fontSize: 14, fontWeight: 700 },
  posterBottles: { alignSelf: "stretch", display: "flex", justifyContent: "center", gap: 6, height: 196, marginTop: "auto", paddingTop: 20, overflow: "hidden" },
  posterBottle: { height: 250, flex: "0 1 auto", minWidth: 0, objectFit: "contain", objectPosition: "top", filter: "drop-shadow(0 10px 8px rgba(0,0,0,0.25))" },
  eventCardCompact: { flex: "0 0 300px", scrollSnapAlign: "start", display: "grid" },
  colorRow: { borderRadius: 22, padding: 12, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" },
  colorRowImage: { width: 104, height: 96, borderRadius: 14, flexShrink: 0, backgroundPosition: "center", backgroundRepeat: "no-repeat", display: "grid", placeItems: "center" },
  colorRowTitle: { fontFamily: BRAND_FONT, fontWeight: 700, fontSize: 20, lineHeight: 1.08, letterSpacing: "-0.02em" },
  rowBottle: { width: 60, height: 104, objectFit: "contain", flexShrink: 0 },
  placeHero: { margin: "calc(10px + env(safe-area-inset-top)) 10px 0", borderRadius: 28, overflow: "hidden", position: "relative", padding: "4px 16px 24px" },
  placeTitle: { fontFamily: BRAND_FONT, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 0.98, margin: "10px 0 0", overflowWrap: "break-word", textWrap: "balance" },
  placePhoto: { marginTop: 22, aspectRatio: "2 / 1", borderRadius: 20, backgroundSize: "cover", backgroundPosition: "center", backgroundColor: "#fff" },
  placeLogo: { backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundOrigin: "content-box", padding: 20 },
  colorHeader: { margin: "calc(10px + env(safe-area-inset-top)) 10px 0", borderRadius: 28, overflow: "hidden", position: "relative", flexShrink: 0, minHeight: 190, padding: "22px 16px 28px" },
  colorHeaderTitle: { position: "relative", fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 42, lineHeight: 0.98, letterSpacing: "-0.04em", margin: 0, maxWidth: "62%" },
  colorHeaderSubtitle: { position: "relative", margin: "12px 0 0", fontSize: 16, lineHeight: 1.4, maxWidth: "56%" },
  colorHeaderBottles: { position: "absolute", inset: 0 },
  colorHeaderBottle: { position: "absolute", height: 330, filter: "drop-shadow(0 14px 12px rgba(0,0,0,0.28))" },
  mapChips: { display: "flex", gap: 8, overflowX: "auto", margin: "0 -16px 14px", padding: "0 16px" },
  mapChip: { flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 8, height: 44, borderRadius: 999, border: 0, padding: "0 16px", background: "#fff", color: theme.text, fontSize: 15, fontWeight: 600, cursor: "pointer" },
  mapChipDot: { width: 12, height: 12, borderRadius: "50%" },
  mapCanvas: { position: "relative", height: 400, borderRadius: 24, overflow: "hidden", isolation: "isolate", background: PEACH.bg },
  mapFull: { position: "absolute", inset: 0, zIndex: 50, background: PEACH.bg, color: PEACH.ink, display: "flex", flexDirection: "column" },
  mapFullBar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "calc(14px + env(safe-area-inset-top)) 16px 14px" },
  mapFullTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 26, letterSpacing: "-0.03em" },
  mapFullCanvas: { position: "relative", flex: 1, minHeight: 0, overflow: "hidden", isolation: "isolate" },
  mapClose: { height: 44, borderRadius: 999, border: 0, padding: "0 18px", background: DARK_INK, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  mapExpand: { position: "absolute", top: 10, left: 10, zIndex: 1000, height: 44, borderRadius: 999, border: 0, padding: "0 16px", background: DARK_INK, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  mapCard: { position: "absolute", left: 10, right: 10, bottom: 24, zIndex: 1000, borderRadius: 20, padding: 12 },
  mapCardImage: { width: 76, height: 76, borderRadius: 14, flexShrink: 0, backgroundColor: "#fff", backgroundPosition: "center", backgroundRepeat: "no-repeat" },
  mapCardButton: { flex: 1, height: 48, border: 0, borderRadius: 999, fontSize: 15, fontWeight: 700, cursor: "pointer" },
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
    border: 0,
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
  eventCardFull: { flex: "0 0 100%", scrollSnapAlign: "start", display: "grid" },
  shopWineGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 12,
  },
  shopWineCard: { borderRadius: 20, padding: 14, cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "space-between" },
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
  shopWineName: { fontFamily: BRAND_FONT, fontWeight: 700, fontSize: 16, lineHeight: 1.15, marginTop: 6 },
  shopWineWinery: { marginTop: 4, fontSize: 13, marginBottom: "auto" },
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
  chipsRow: { display: "flex", gap: 8, overflowX: "auto", margin: "0 -16px", padding: "0 16px 2px" },
  chip: { borderRadius: 999, padding: "13px 17px", fontSize: 14, fontWeight: 700, border: 0, background: theme.card, color: theme.text, cursor: "pointer", whiteSpace: "nowrap" },
  chipActive: { borderRadius: 999, padding: "13px 17px", fontSize: 14, fontWeight: 700, border: 0, background: theme.wine, color: "#fff", cursor: "pointer", whiteSpace: "nowrap" },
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
  gradientCard: { borderRadius: 24, padding: 22, color: "#fff", background: VIOLET.bg },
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
  primaryButton: { marginTop: 14, borderRadius: 999, padding: "16px 20px", border: 0, background: DARK_INK, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" },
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
  backButton: { borderRadius: 999, padding: "13px 18px", border: 0, background: theme.card, color: theme.text, fontWeight: 700, cursor: "pointer", display: "inline-flex", justifySelf: "start", alignItems: "center", gap: 8 },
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
  card: { background: theme.card, borderRadius: 20, padding: 18 },
  sectionTitle: { fontFamily: BRAND_FONT, fontSize: 26, lineHeight: 1.1, fontWeight: 800, letterSpacing: "-0.03em" },
  sectionAction: { border: 0, background: "transparent", color: "inherit", fontWeight: 600, fontSize: 15, textDecoration: "underline", textUnderlineOffset: 4, whiteSpace: "nowrap", flexShrink: 0, minHeight: 44, margin: "-12px -6px -12px 0", cursor: "pointer" },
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
  imageCard: { flex: "0 0 280px", borderRadius: 24, overflow: "hidden", cursor: "pointer", scrollSnapAlign: "start", display: "flex", flexDirection: "column" },
  imageCardTop: { height: 150, flexShrink: 0, backgroundPosition: "center", backgroundRepeat: "no-repeat", display: "grid", placeItems: "center", padding: 16 },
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
    right: -6,
    width: 150,
    opacity: 0.16,
    pointerEvents: "none",
  },
  imageCardBody: { padding: 18, flex: 1, display: "flex", flexDirection: "column" },
  imageCardTitle: { fontFamily: BRAND_FONT, fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 },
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
  profileHeroCard: { background: GRAPE_COLORS.Malbec.bg, borderRadius: 24, padding: 20, color: "#fff", display: "grid", gap: 16, position: "relative", overflow: "hidden" },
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
  savingsBigCard: { background: "#fff", color: DARK_INK, borderRadius: 18, padding: 18 },
  savingsBigLabel: { fontSize: 14, fontWeight: 600 },
  savingsBigValue: { marginTop: 6, fontFamily: BRAND_FONT, fontSize: 44, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em" },
  savingsBigSub: { marginTop: 8, fontSize: 14 },
  infoBox: { background: theme.card, borderRadius: 18, padding: 14 },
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
  resultRow: { background: theme.card, color: theme.text, borderRadius: 18, padding: "16px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 },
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
  wineGridCard: { background: theme.card, borderRadius: 20, overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" },
  wineGridCardPhoto: { height: 190, backgroundSize: "cover", backgroundPosition: "center" },
  wineGridCardBody: { padding: "8px 14px 16px" },
  // Sin límite de líneas: el nombre del vino se lee completo.
  wineGridCardTitle: { fontFamily: BRAND_FONT, fontWeight: 700, fontSize: 16, lineHeight: 1.15, letterSpacing: "-0.01em" },
  wineGridCardSubtitle: { marginTop: 5, fontSize: 13 },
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
  homeBleed: { margin: "-18px -16px -6px" },
  heroTop: { padding: "calc(22px + env(safe-area-inset-top)) 16px 0" },
  heroBrand: { display: "flex", alignItems: "center", gap: 12 },
  heroLogo: { width: 64, height: 64, flexShrink: 0 },
  heroTitle: { fontFamily: BRAND_FONT, fontWeight: 800, fontSize: 21, lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0 },
  heroTrack: { display: "flex", gap: 10, overflowX: "auto", overflowY: "hidden", scrollSnapType: "x mandatory", padding: "0 16px", scrollPadding: "0 16px", marginTop: 14 },
  heroSlide: {
    position: "relative",
    flex: "0 0 calc(100% - 28px)",
    height: 420, borderRadius: 28,
    overflow: "hidden",
    border: 0,
    padding: 0,
    textAlign: "left",
    cursor: "pointer",
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
  },
  heroBottle: {
    position: "absolute",
    left: "max(50%, 166px)",
    top: 8,
    height: 540,
    transform: "rotate(9deg)",
    filter: "drop-shadow(0 18px 16px rgba(0,0,0,0.28))",
  },
  heroCaption: { position: "absolute", left: 16, bottom: 22, width: "44%" },
  heroWineName: {
    display: "block",
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 700,
    fontSize: 23,
    lineHeight: 1.05,
    letterSpacing: "-0.025em",
  },
  journey: { margin: "calc(10px + env(safe-area-inset-top)) 10px 0", borderRadius: 28, overflow: "hidden",},
  journeySky: { position: "relative", padding: "20px 16px 176px", background: "linear-gradient(#f3e0ce, #e6c3b4)", color: "#241b35" },
  journeyTitle: {
    fontFamily: '"Bricolage Grotesque", "Inter", sans-serif',
    fontWeight: 800,
    fontSize: 44,
    lineHeight: 0.95,
    letterSpacing: "-0.04em",
    margin: 0,
  },
  journeyIntro: { margin: "12px 0 0", maxWidth: 300, fontSize: 16, lineHeight: 1.4 },
  journeyWaves: { display: "block", width: "100%", height: 170, marginTop: 34, marginBottom: -78 },
  journeyPeaks: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "100%",
    height: 154,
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
  fichaHero: { margin: "calc(10px + env(safe-area-inset-top)) 10px 0", borderRadius: 28, overflow: "hidden", position: "relative", height: 540 },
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
  fichaHeadline: { position: "absolute", left: 16, bottom: 22, width: "46%" },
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
    marginTop: 0,
    borderRadius: 0,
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
  splashLogo: { width: "min(78vw, 330px)", height: "auto", display: "block", overflow: "visible" },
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
  ageGateLogo: { width: 220, height: "auto", display: "block", marginBottom: 28 },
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
