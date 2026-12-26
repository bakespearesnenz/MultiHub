import heroRetroImg from '../assets/images/hero_retro_adventure_1798320973174.jpg';
import pokemonTileImg from '../assets/images/tile_handheld_emulator_1798320973699.jpg';
import partyquizTileImg from '../assets/images/tile_partyquiz_night_1798320973865.jpg';
import { FALLBACK_GRADIENTS, HubApp } from '../types/hub';

export const HUB_HERO_BACKDROP = heroRetroImg;

export const DEFAULT_APPS: HubApp[] = [
  {
    id: 'pokemon-emulator',
    name: 'Pokémon Emulator Web-App',
    subtitle: 'Retro-Gaming im Browser',
    description:
      'Klassische Handheld-Abenteuer direkt in MultiHub starten. Diese Web-App befindet sich aktuell in Phase 1 aktiv in Vorbereitung und lässt sich hier später mit einer direkten Ziel-URL verknüpfen.',
    phase: 'Phase 1',
    status: 'in_preparation',
    category: 'Retro-Gaming',
    url: '',
    image: pokemonTileImg,
    fallbackGradient: FALLBACK_GRADIENTS[0].value,
    isFavorite: true,
    isBuiltIn: true,
  },
  {
    id: 'partyquiz-web',
    name: 'PartyquizWeb',
    subtitle: 'Quizrunden für den Spieleabend',
    description:
      'Gemeinsames Rätseln und Moderieren auf dem großen Bildschirm. PartyquizWeb ist als zweite Integration in Phase 2 eingeplant und folgt, sobald die Entwicklung abgeschlossen ist.',
    phase: 'Phase 2',
    status: 'planned',
    category: 'Gesellschaftsspiel',
    url: '',
    image: partyquizTileImg,
    fallbackGradient: FALLBACK_GRADIENTS[1].value,
    isFavorite: false,
    isBuiltIn: true,
  },
];
