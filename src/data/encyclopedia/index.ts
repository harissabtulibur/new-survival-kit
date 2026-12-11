import { buildBatch, CompactEntryInput } from './helpers';

import { FAUNA_MAMMALS_412_500_PART1 } from './faunaMammals';
import { FAUNA_MAMMALS_485_488 } from './faunaMammalsPart2';
import { FAUNA_MAMMALS_489_492 } from './faunaMammalsPart3';
import { FAUNA_MAMMALS_493_496 } from './faunaMammalsPart4';
import { FAUNA_MAMMALS_497_500_599 } from './faunaMammalsPart5';

import { FAUNA_BIRDS_416_419 } from './faunaBirdsPart1';
import { FAUNA_BIRDS_442_444_501 } from './faunaBirdsPart2';
import { FAUNA_BIRDS_502_505 } from './faunaBirdsPart3';
import { FAUNA_BIRDS_506_509 } from './faunaBirdsPart4';
import { FAUNA_BIRDS_510_513 } from './faunaBirdsPart5';
import { FAUNA_BIRDS_514_517 } from './faunaBirdsPart6';
import { FAUNA_BIRDS_600_601_609 } from './faunaBirdsPart7';

import { FAUNA_REPTILES_437_518_520 } from './faunaReptilesPart1';
import { FAUNA_REPTILES_521_523 } from './faunaReptilesPart2';
import { FAUNA_AMPHIBIANS_AND_INDO_HERPS_524_525_610 } from './faunaAmphibiansAndIndoHerps';

import { FAUNA_FISH_436_526_528 } from './faunaFishPart1';
import { FAUNA_FISH_PART2_ENTRIES } from './faunaFishPart2';
import { FAUNA_MARINE_AND_FISH_PART3 } from './faunaMarineAndFishPart3';
import { FAUNA_AQUACULTURE_AND_WALLACEA_591_593 } from './faunaAquacultureAndWallacea';

import { FAUNA_ARTHROPODS_PART1_537_538 } from './faunaArthropodsPart1';
import { FAUNA_ARTHROPODS_PART2_539_540 } from './faunaArthropodsPart2';
import { FAUNA_ARTHROPODS_PART3_541_543 } from './faunaArthropodsPart3';
import { FAUNA_ARTHROPODS_PART4_544_546 } from './faunaArthropodsPart4';
import { FAUNA_ARTHROPODS_PART5_598_606 } from './faunaArthropodsPart5';
import { FAUNA_LIVESTOCK_567 } from './faunaLivestock567';

import { FLORA_TREES_547_548_549 } from './floraTrees547_548_549';
import { FLORA_PALMS_CROPS_550_551_552 } from './floraPalmsCrops550_551_552';
import { FLORA_FRUITS_VEG_553_554_555 } from './floraFruitsVeg553_554_555';
import { FLORA_SPICES_MED_556_557_611 } from './floraSpicesMed556_557_611';
import { FLORA_PLANTATIONS_420_421_558 } from './floraPlantations420_421_558';
import { FLORA_SPECIALTY_559_560 } from './floraSpecialty559_560';
import { FLORA_CARNIVOROUS_TOXIC_561_562 } from './floraCarnivorousToxic561_562';
import { FLORA_CRYPTOGAMS_ORN_563_564 } from './floraCryptogamsOrn563_564';
import { FLORA_FORAGE_AQUATIC_594_595 } from './floraForageAquatic594_595';
import { FLORA_NUTS_TIMBER_596_597 } from './floraNutsTimber596_597';
import { FLORA_URBAN_AGRO_605 } from './floraUrbanAgro605';
import { FUNGI_ATLAS_565_566 } from './fungiAtlas565_566';

import { ELEMENTS_AND_CHEM_ENTRIES } from './elements118';
import { COUNTRIES_AND_GEO_ENTRIES } from './countriesAndGeo';

import { HUM_WORLD_FIGURES_371_423 } from './humWorldFigures371_423';
import { HUM_INDO_FIGURES_372_424 } from './humIndoFigures372_424';
import { HUM_WORLD_HISTORY_375_460 } from './humWorldHistory375_460';
import { HUM_INDO_HISTORY_376_433 } from './humIndoHistory376_433';
import { HUM_ARCHAEOLOGY_377_461 } from './humArchaeology377_461';
import { HUM_SOCIETY_378_462 } from './humSociety378_462';
import { HUM_POLITICS_379_463 } from './humPolitics379_463';
import { HUM_ECONOMICS_380_464 } from './humEconomics380_464';
import { HUM_LAW_381_465 } from './humLaw381_465';
import { HUM_RELIGION_MYTH_382_466 } from './humReligionMyth382_466';
import { HUM_PHILOSOPHY_383_467 } from './humPhilosophy383_467';
import { HUM_LANGUAGE_384_468 } from './humLanguage384_468';
import { HUM_LITERATURE_385_469 } from './humLiterature385_469';
import { HUM_ART_ARCH_386_470 } from './humArtArch386_470';
import { HUM_CRAFTS_MUSIC_613_387 } from './humCraftsMusic613_387';
import { HUM_PERF_FILM_434_388 } from './humPerfFilm434_388';
import { HUM_INTANGIBLE_SPORT_586_389 } from './humIntangibleSport586_389';
import { HUM_SPORT_GAMES_471_390 } from './humSportGames471_390';
import { HUM_CULINARY_409_431 } from './humCulinary409_431';
import { HUM_CULINARY_PROV_483_603 } from './humCulinaryProv483_603';
import { HUM_STAPLES_PARKS_612_410 } from './humStaplesParks612_410';
import { HUM_PARKS_UNESCO_432_440 } from './humParksUnesco432_440';
import { HUM_WORLD_FIGURES_459_570 } from './humWorldFigures459_570';
import { HUM_EMPIRES_573 } from './humEmpires573';
import { HUM_MARITIME_RECENT_574_575 } from './humMaritimeRecent574_575';
import { HUM_MONUMENTS_MUSEUMS_587_588 } from './humMonumentsMuseums587_588';
import { HUM_CIVICS_ADAT_619_585 } from './humCivicsAdat619_585';

import { SCI_PEDAGOGY_PSYCH_391_392 } from './sciPedagogyPsych391_392';
import { SCI_PSYCH_MED_472_393 } from './sciPsychMed472_393';
import { SCI_MED_429_473 } from './sciMed429_473';
import { SCI_PHARM_394_474 } from './sciPharm394_474';
import { SCI_BIO_GEN_395_475 } from './sciBioGen395_475';
import { SCI_MICRO_476 } from './sciMicro476';
import { SCI_ZOO_MICRO_396_397 } from './sciZooMicro396_397';
import { SCI_PHYS_398 } from './sciPhys398';
import { SCI_PHYS_438 } from './sciPhys438';
import { SCI_PHYS_477 } from './sciPhys477';
import { SCI_MATH_400 } from './sciMath400';
import { SCI_MATH_439 } from './sciMath439';
import { SCI_MATH_478 } from './sciMath478';
import { SCI_ASTRONOMY_401 } from './sciAstronomy401';
import { SCI_ASTRONOMY_427 } from './sciAstronomy427';
import { SCI_ASTRONOMY_479 } from './sciAstronomy479';
import { SCI_ASTRONOMY_614 } from './sciAstronomy614';
import { SCI_GEOLOGY_402 } from './sciGeology402';
import { SCI_PALEO_602 } from './sciPaleo602';
import { SCI_CS_403 } from './sciCS403';
import { SCI_CS_430 } from './sciCS430';
import { SCI_CS_480 } from './sciCS480';
import { SCI_AI_582 } from './sciAI582';
import { SCI_NET_404 } from './sciNet404';
import { SCI_NET_481 } from './sciNet481';
import { SCI_ENG_405 } from './sciEng405';
import { SCI_ENG_482 } from './sciEng482';
import { SCI_MATERIALS_579 } from './sciMaterials579';
import { SCI_OPTICS_580 } from './sciOptics580';
import { SCI_ELEC_581 } from './sciElec581';
import { SCI_TRANSPORT_406 } from './sciTransport406';
import { SCI_AERO_576 } from './sciAero576';
import { SCI_MARITIME_577 } from './sciMaritime577';
import { SCI_ENERGY_407 } from './sciEnergy407';
import { SCI_ENERGY_435 } from './sciEnergy435';
import { SCI_ENERGY_578 } from './sciEnergy578';
import { SCI_AGRI_408 } from './sciAgri408';
import { SCI_WASH_607 } from './sciWash607';
import { SCI_AGROENG_608 } from './sciAgroEng608';
import { SCI_BIOMES_568 } from './sciBiomes568';
import { SCI_CONSERVATION_569 } from './sciConservation569';
import { SCI_METROLOGY_589 } from './sciMetrology589';
import { SCI_CALENDAR_590 } from './sciCalendar590';
import { SCI_DISASTERS_604 } from './sciDisasters604';
import { SCI_INVENTIONS_571 } from './sciInventions571';
import { SCI_HIST_SCIENCE_572 } from './sciHistScience572';
import { SCI_PUBLIC_HEALTH_583 } from './sciPublicHealth583';
import { SCI_MATERNAL_HEALTH_584 } from './sciMaternalHealth584';
import { SCI_GLOSSARY_GEO_615 } from './sciGlossaryGeo615';
import { SCI_GLOSSARY_BIO_616 } from './sciGlossaryBio616';
import { SCI_GLOSSARY_PHYS_617 } from './sciGlossaryPhys617';
import { SCI_GLOSSARY_MED_618 } from './sciGlossaryMed618';
import { SCI_GLOSSARY_IT_620 } from './sciGlossaryIT620';
import { GLOSSARY_TERMS_621_623 } from './glossaryTerms621_623';

// PENTING: FAUNA_MAMMALS_412_500_PART1 ditempatkan paling pertama agar ID induk primata (13666..13674) tetap persis sinkron.
const ALL_ENCYCLOPEDIA_ENTRIES: CompactEntryInput[] = [
  ...FAUNA_MAMMALS_412_500_PART1,
  ...FAUNA_MAMMALS_485_488,
  ...FAUNA_MAMMALS_489_492,
  ...FAUNA_MAMMALS_493_496,
  ...FAUNA_MAMMALS_497_500_599,

  ...FAUNA_BIRDS_416_419,
  ...FAUNA_BIRDS_442_444_501,
  ...FAUNA_BIRDS_502_505,
  ...FAUNA_BIRDS_506_509,
  ...FAUNA_BIRDS_510_513,
  ...FAUNA_BIRDS_514_517,
  ...FAUNA_BIRDS_600_601_609,

  ...FAUNA_REPTILES_437_518_520,
  ...FAUNA_REPTILES_521_523,
  ...FAUNA_AMPHIBIANS_AND_INDO_HERPS_524_525_610,

  ...FAUNA_FISH_436_526_528,
  ...FAUNA_FISH_PART2_ENTRIES,
  ...FAUNA_MARINE_AND_FISH_PART3,
  ...FAUNA_AQUACULTURE_AND_WALLACEA_591_593,

  ...FAUNA_ARTHROPODS_PART1_537_538,
  ...FAUNA_ARTHROPODS_PART2_539_540,
  ...FAUNA_ARTHROPODS_PART3_541_543,
  ...FAUNA_ARTHROPODS_PART4_544_546,
  ...FAUNA_ARTHROPODS_PART5_598_606,
  ...FAUNA_LIVESTOCK_567,

  ...FLORA_TREES_547_548_549,
  ...FLORA_PALMS_CROPS_550_551_552,
  ...FLORA_FRUITS_VEG_553_554_555,
  ...FLORA_SPICES_MED_556_557_611,
  ...FLORA_PLANTATIONS_420_421_558,
  ...FLORA_SPECIALTY_559_560,
  ...FLORA_CARNIVOROUS_TOXIC_561_562,
  ...FLORA_CRYPTOGAMS_ORN_563_564,
  ...FLORA_FORAGE_AQUATIC_594_595,
  ...FLORA_NUTS_TIMBER_596_597,
  ...FLORA_URBAN_AGRO_605,
  ...FUNGI_ATLAS_565_566,

  ...ELEMENTS_AND_CHEM_ENTRIES,
  ...COUNTRIES_AND_GEO_ENTRIES,

  ...HUM_WORLD_FIGURES_371_423,
  ...HUM_INDO_FIGURES_372_424,
  ...HUM_WORLD_HISTORY_375_460,
  ...HUM_INDO_HISTORY_376_433,
  ...HUM_ARCHAEOLOGY_377_461,
  ...HUM_SOCIETY_378_462,
  ...HUM_POLITICS_379_463,
  ...HUM_ECONOMICS_380_464,
  ...HUM_LAW_381_465,
  ...HUM_RELIGION_MYTH_382_466,
  ...HUM_PHILOSOPHY_383_467,
  ...HUM_LANGUAGE_384_468,
  ...HUM_LITERATURE_385_469,
  ...HUM_ART_ARCH_386_470,
  ...HUM_CRAFTS_MUSIC_613_387,
  ...HUM_PERF_FILM_434_388,
  ...HUM_INTANGIBLE_SPORT_586_389,
  ...HUM_SPORT_GAMES_471_390,
  ...HUM_CULINARY_409_431,
  ...HUM_CULINARY_PROV_483_603,
  ...HUM_STAPLES_PARKS_612_410,
  ...HUM_PARKS_UNESCO_432_440,
  ...HUM_WORLD_FIGURES_459_570,
  ...HUM_EMPIRES_573,
  ...HUM_MARITIME_RECENT_574_575,
  ...HUM_MONUMENTS_MUSEUMS_587_588,
  ...HUM_CIVICS_ADAT_619_585,

  ...SCI_PEDAGOGY_PSYCH_391_392,
  ...SCI_PSYCH_MED_472_393,
  ...SCI_MED_429_473,
  ...SCI_PHARM_394_474,
  ...SCI_BIO_GEN_395_475,
  ...SCI_MICRO_476,
  ...SCI_ZOO_MICRO_396_397,
  ...SCI_PHYS_398,
  ...SCI_PHYS_438,
  ...SCI_PHYS_477,
  ...SCI_MATH_400,
  ...SCI_MATH_439,
  ...SCI_MATH_478,
  ...SCI_ASTRONOMY_401,
  ...SCI_ASTRONOMY_427,
  ...SCI_ASTRONOMY_479,
  ...SCI_ASTRONOMY_614,
  ...SCI_GEOLOGY_402,
  ...SCI_PALEO_602,
  ...SCI_CS_403,
  ...SCI_CS_430,
  ...SCI_CS_480,
  ...SCI_AI_582,
  ...SCI_NET_404,
  ...SCI_NET_481,
  ...SCI_ENG_405,
  ...SCI_ENG_482,
  ...SCI_MATERIALS_579,
  ...SCI_OPTICS_580,
  ...SCI_ELEC_581,
  ...SCI_TRANSPORT_406,
  ...SCI_AERO_576,
  ...SCI_MARITIME_577,
  ...SCI_ENERGY_407,
  ...SCI_ENERGY_435,
  ...SCI_ENERGY_578,
  ...SCI_AGRI_408,
  ...SCI_WASH_607,
  ...SCI_AGROENG_608,
  ...SCI_BIOMES_568,
  ...SCI_CONSERVATION_569,
  ...SCI_METROLOGY_589,
  ...SCI_CALENDAR_590,
  ...SCI_DISASTERS_604,
  ...SCI_INVENTIONS_571,
  ...SCI_HIST_SCIENCE_572,
  ...SCI_PUBLIC_HEALTH_583,
  ...SCI_MATERNAL_HEALTH_584,
  ...SCI_GLOSSARY_GEO_615,
  ...SCI_GLOSSARY_BIO_616,
  ...SCI_GLOSSARY_PHYS_617,
  ...SCI_GLOSSARY_MED_618,
  ...SCI_GLOSSARY_IT_620,
  ...GLOSSARY_TERMS_621_623,
];

const BUILT = buildBatch(ALL_ENCYCLOPEDIA_ENTRIES, 13666);

export const ENCYCLOPEDIA_TUPLES = BUILT.tuples;
export const ENCYCLOPEDIA_EXTRAS = BUILT.extras;
export const ENCYCLOPEDIA_NEXT_ID = BUILT.nextId;
