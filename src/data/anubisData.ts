import {
  CollaboratorNote,
  CreditItem,
  MusicTrack,
  PortfolioProject,
  StatTile,
} from '../types/portfolio';

export const CREATOR_PROFILE = {
  fullName: 'Afwani',
  nickname: 'Anubis',
  handle: '@mikeafwani',
  email: 'anubis@afwani.studio',
  linktree: 'linktr.ee/mikeafwani',
  tagline: 'Director · AD · Editor · Producer',
  disciplinesLine: 'Film & Production · Gaming · Music',
  location: 'Nairobi / Global',
  bio: 'Director, Assistant Director, and Editor obsessed with cinema, interactive gaming worlds, and analog soundscapes. Building bold visual stories with rhythm and precision.',
  manifesto: 'Lets just vibe till whenever.',
  portraitCutoutUrl: '/assets/aistudio/mike_prttt_a796612a.png',
  wallpaperUrl: '/assets/aistudio/mike_walpaper2_fa965897.jpg',
};

export const HERO_STATS: StatTile[] = [
  { id: 'productions', value: '14+', label: 'projects' },
  { id: 'disciplines', value: '#1', label: 'vision' },
  { id: 'experience', value: '6 yr', label: 'on set' },
  { id: 'pillars', value: '03', label: 'crafts' },
];

export const WORK_CREDITS: CreditItem[] = [
  {
    id: 'credit-shuga',
    title: 'Assistant Director & Set Ops',
    organization: 'MTV Shuga Mashariki',
    period: '2024 – Present',
    role: 'Director / AD',
    category: 'film',
    year: '2025',
    summary:
      'Directed multi-camera unit coordination, call sheets, talent blocking, and fast-turnaround dramatic scenes across high-energy youth television production.',
    deliverables: ['1st/2nd AD Unit Calling', 'Scene Blocking', 'Post-Production Handoff'],
    image: '/src/assets/images/work_film_production_1796945352572.jpg',
  },
  {
    id: 'credit-sura',
    title: 'Lead Film Editor & Producer',
    organization: 'Sura Ya Pili · Most Wanted',
    period: '2022 – 2024',
    role: 'Editor & Producer',
    category: 'film',
    year: '2024',
    summary:
      'Cut narrative rhythm, trailer pacing, sound design synchronization, and color-ready assemblies for independent East African cinema and episodic drops.',
    deliverables: ['Narrative Assembly', 'Rhythmic Trailer Cuts', 'Sound Sync'],
    image: '/src/assets/images/work_film_production_1796945352572.jpg',
  },
  {
    id: 'credit-musika',
    title: 'Sonic Director & Worldbuilder',
    organization: 'Musika · Shincity Sessions',
    period: '2021 – Present',
    role: 'Music & Gaming',
    category: 'music',
    year: '2025',
    summary:
      'Composes atmospheric electronic-afro instrumentals and builds interactive game moodboards blending obsidian mythology with late-night studio textures.',
    deliverables: ['Beat Architecture', 'Synth Soundtracks', 'Game Lore Direction'],
    image: '/src/assets/images/work_music_studio_1796945351571.jpg',
  },
  {
    id: 'credit-mike-afwani',
    title: 'Systems & Creative Engineer',
    organization: 'Mike Afwani · Engineering',
    period: 'Partner · Tech & Builds',
    role: 'Software & Audio-Visual Engineer',
    category: 'gaming',
    year: '2025',
    summary:
      'Collaborating engineer Mike Afwani brings full-stack systems architecture, interactive web pipelines, and real-time media tooling to Afwani’s film, gaming, and music drops.',
    deliverables: ['Interactive Web Systems', 'Low-Latency Media Tooling', 'Creative Tech'],
    image: '/src/assets/images/work_gaming_world_1796945350479.jpg',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-shuga-mashariki',
    title: 'MTV Shuga Mashariki — Unit Direction',
    category: 'film',
    role: 'Director & Assistant Director',
    year: '2025',
    durationOrFormat: 'Episodic Series · Multi-Cam',
    summary:
      'On-set creative direction and floor scheduling for high-stakes dramatic sequences, keeping camera movement kinetic and performances grounded.',
    highlights: [
      'Coordinated 35+ cast and crew on tight location windows',
      'Designed dynamic Steadicam transitions for club and street scenes',
      'Cut behind-the-scenes promo reels with crisp pacing',
    ],
    image: '/src/assets/images/work_film_production_1796945352572.jpg',
    accentLabel: 'Film & Production',
  },
  {
    id: 'proj-sura-ya-pili',
    title: 'Sura Ya Pili — Narrative Cut',
    category: 'film',
    role: 'Lead Editor',
    year: '2024',
    durationOrFormat: 'Short Feature · 24 min',
    summary:
      'A nocturnal psychological thriller edited around percussive J-cuts, warm tungsten shadows, and tension-first sound design.',
    highlights: [
      'Paced 420+ raw camera takes into a taut 24-minute arc',
      'Built custom foley stems and low-end sub transitions',
      'Screened to festival programmers and peer collectives',
    ],
    image: '/src/assets/images/work_film_production_1796945352572.jpg',
    accentLabel: 'Editorial & Sound',
  },
  {
    id: 'proj-anubis-obsidian',
    title: 'Anubis: Obsidian Gate',
    category: 'gaming',
    role: 'World Director & Systems Designer',
    year: '2025',
    durationOrFormat: 'Interactive Lore & Concept',
    summary:
      'An atmospheric third-person exploration concept set in a sun-scorched monolith canyon where audio cues unlock ancient traversal gates.',
    highlights: [
      'Cinematic camera framing modeled after 35mm anamorphic lenses',
      'Dynamic lighting passes tuned around amber & charcoal contrast',
      'Playable moodboard & encounter pacing bible',
    ],
    image: '/src/assets/images/work_gaming_world_1796945350479.jpg',
    accentLabel: 'Gaming & Worlds',
  },
  {
    id: 'proj-mike-afwani-eng',
    title: 'Mike Afwani — Engineering & Interactive Tech',
    category: 'gaming',
    role: 'Collaborating Engineer',
    year: '2025',
    durationOrFormat: 'Systems & Web Architecture',
    summary:
      'Engineering partnership with Mike Afwani powering interactive desktop interfaces, real-time audio synthesis, and 120fps capture workflows.',
    highlights: [
      'Built modular TypeScript architecture and Web Audio studio tools',
      'Optimized low-latency capture and interactive showreel playback',
      'Bridges software engineering precision with creative direction',
    ],
    image: '/src/assets/images/work_gaming_world_1796945350479.jpg',
    accentLabel: 'Engineering & Tech',
  },
  {
    id: 'proj-most-wanted-lan',
    title: 'Most Wanted — Competitive Playbook',
    category: 'gaming',
    role: 'Tech & Gaming Curator',
    year: '2024',
    durationOrFormat: 'Esports & Modding Collective',
    summary:
      'Community tournament framing, highlight montage editing, and hardware tuning notes for tactical shooters and story-driven RPGs.',
    highlights: [
      'Low-latency capture pipeline at 120fps for crisp montages',
      'Custom HUD overlay typography and match replay graphics',
      'Weekly deep-dives on narrative design in indie & AAA titles',
    ],
    image: '/src/assets/images/work_gaming_world_1796945350479.jpg',
    accentLabel: 'Tech & Gaming',
  },
  {
    id: 'proj-musika-sessions',
    title: 'Musika — Late Night Analog Tape',
    category: 'music',
    role: 'Producer & Sound Architect',
    year: '2025',
    durationOrFormat: 'EP · 4 Instrumental Cuts',
    summary:
      'Warm drum machine pockets layered with detuned analog synth pads, built for midnight drives and cinematic scene transitions.',
    highlights: [
      'Tracked through warm preamps with subtle tape saturation',
      'Modular stems ready for film scoring and game menus',
      'Live playable synth previews right inside this studio deck',
    ],
    image: '/src/assets/images/work_music_studio_1796945351571.jpg',
    accentLabel: 'Music Production',
  },
  {
    id: 'proj-shincity-score',
    title: 'Shincity — Original Theme & Foley',
    category: 'music',
    role: 'Composer & Mix Engineer',
    year: '2024',
    durationOrFormat: 'Score · 118 BPM',
    summary:
      'Sync-ready percussive cue pairing crisp rimshots, sub-bass swells, and hypnotic minor seventh arpeggios.',
    highlights: [
      'Scored directly to picture timecode for zero-drift edits',
      'Balanced stereo field for cinema & headphone playback',
      'Includes ambient stems for dialogue-heavy sequences',
    ],
    image: '/src/assets/images/work_music_studio_1796945351571.jpg',
    accentLabel: 'Film Scoring',
  },
];

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'track-anubis-dawn',
    title: 'Anubis at Golden Hour',
    subtitle: 'Analog Synth · Warm Sub',
    bpm: 94,
    musicalKey: 'D Minor',
    durationSec: 164,
    mood: 'Cinematic Chill',
    rootHz: 146.83,
    scaleIntervals: [0, 3, 7, 10, 12],
  },
  {
    id: 'track-shincity-pulse',
    title: 'Shincity Night Drive',
    subtitle: '808 Pocket · Rimshot Groove',
    bpm: 112,
    musicalKey: 'F Minor',
    durationSec: 198,
    mood: 'Late-Night Film Cue',
    rootHz: 174.61,
    scaleIntervals: [0, 3, 7, 8, 12],
  },
  {
    id: 'track-obsidian-lobby',
    title: 'Obsidian Gate (Menu Theme)',
    subtitle: 'Arp Plucks · Deep Pad',
    bpm: 86,
    musicalKey: 'A Minor',
    durationSec: 142,
    mood: 'Game Soundtrack',
    rootHz: 110.0,
    scaleIntervals: [0, 2, 3, 7, 10],
  },
  {
    id: 'track-musika-vibe',
    title: 'Vibe Till Whenever',
    subtitle: 'Rhodes Chords · Tape Dust',
    bpm: 98,
    musicalKey: 'C Minor',
    durationSec: 176,
    mood: 'Lo-Fi Studio',
    rootHz: 130.81,
    scaleIntervals: [0, 3, 5, 7, 10],
  },
];

export const COLLABORATOR_NOTES: CollaboratorNote[] = [
  {
    id: 'note-film',
    author: 'Film & Production',
    role: 'Director · AD · Editor',
    rating: '4.9',
    quote:
      'From call sheets on MTV Shuga Mashariki to razor-sharp narrative cuts on Sura Ya Pili, every frame carries deliberate pacing.',
    targetSection: 'film',
  },
  {
    id: 'note-gaming',
    author: 'Gaming & Engineering',
    role: 'ft. Mike Afwani · Engineer',
    rating: '4.9',
    quote:
      'Combines Afwani’s moody worldbuilding with engineer Mike Afwani’s interactive systems and 120fps creative tooling.',
    targetSection: 'gaming',
  },
  {
    id: 'note-music',
    author: 'Music & Sound',
    role: 'Musika · Beat Architect',
    rating: '4.8',
    quote:
      'Crafts warm analog drum pockets, film cues, and textured midnight synths that anchor scenes before dialogue lands.',
    targetSection: 'music',
  },
];

export const CREATIVE_MOMENTUM_POINTS = [24, 52, 40, 68, 56, 84, 72, 92];
