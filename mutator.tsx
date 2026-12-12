import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Lock, 
  Unlock, 
  Shuffle, 
  Copy, 
  Check, 
  Sparkles, 
  ChevronDown, 
  Sliders, 
  Eye, 
  Terminal,
  Sun,
  Moon,
  RotateCcw
} from 'lucide-react';

// ============================================================================
// 1. GLUESTACK UI PRIMITIVE LAYER (Self-Contained Swiss Brutalist Edition)
// ============================================================================
// Implemented to strictly mirror Gluestack UI's composable component API 
// (Box, VStack, HStack, Heading, Text, Input, Select, Button, Textarea, Toast)
// while guaranteeing zero-dependency single-file compilation.

interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}
const Box: React.FC<BoxProps> = ({ className = '', children, ...props }) => (
  <div className={className} {...props}>{children}</div>
);

interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  space?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none';
  className?: string;
  children?: React.ReactNode;
}
const spaceMap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

const VStack: React.FC<StackProps> = ({ space = 'md', className = '', children, ...props }) => (
  <div className={`flex flex-col ${spaceMap[space]} ${className}`} {...props}>{children}</div>
);

const HStack: React.FC<StackProps> = ({ space = 'md', className = '', children, ...props }) => (
  <div className={`flex flex-row items-center ${spaceMap[space]} ${className}`} {...props}>{children}</div>
);

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  className?: string;
  children?: React.ReactNode;
}
const headingSizes = {
  xs: 'text-xs font-bold tracking-wider uppercase',
  sm: 'text-sm font-bold tracking-wider uppercase',
  md: 'text-base font-extrabold tracking-tight uppercase',
  lg: 'text-lg md:text-xl font-black tracking-tight uppercase',
  xl: 'text-xl md:text-2xl font-black tracking-tighter uppercase',
  '2xl': 'text-2xl md:text-3xl font-black tracking-tighter uppercase leading-none',
  '3xl': 'text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none',
  '4xl': 'text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none',
};
const Heading: React.FC<HeadingProps> = ({ size = 'lg', className = '', children, ...props }) => (
  <h2 className={`${headingSizes[size]} ${className}`} {...props}>{children}</h2>
);

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  mono?: boolean;
  className?: string;
  children?: React.ReactNode;
}
const Text: React.FC<TextProps> = ({ size = 'sm', mono = false, className = '', children, ...props }) => {
  const sizeClasses = {
    xs: 'text-[11px] leading-tight',
    sm: 'text-xs leading-snug',
    md: 'text-sm leading-normal',
    lg: 'text-base leading-relaxed',
  };
  return (
    <p className={`${sizeClasses[size]} ${mono ? 'font-mono' : 'font-sans'} ${className}`} {...props}>
      {children}
    </p>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'parchment' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  children?: React.ReactNode;
}
const Button: React.FC<ButtonProps> = ({ 
  variant = 'solid', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const variants = {
    solid: 'bg-[#0A0A0A] text-white hover:bg-[#222222] active:translate-y-[1px] border-2 border-[#0A0A0A]',
    outline: 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8] border-2 border-[#0A0A0A] active:translate-y-[1px]',
    parchment: 'bg-[#F4ECD8] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F4ECD8] border-2 border-[#0A0A0A] active:translate-y-[1px]',
    ghost: 'bg-transparent text-[#0A0A0A] hover:bg-[#F4ECD8] border border-transparent hover:border-[#0A0A0A]',
  };
  const sizes = {
    sm: 'px-2.5 py-1 text-xs font-mono uppercase tracking-wider',
    md: 'px-4 py-2.5 text-xs font-bold uppercase tracking-wider',
    lg: 'px-6 py-4 text-sm font-black uppercase tracking-widest',
    xl: 'px-8 py-5 text-base md:text-lg font-black uppercase tracking-widest',
  };
  return (
    <button
      className={`transition-colors duration-100 flex items-center justify-center gap-2 select-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}
const Input: React.FC<InputProps> = ({ className = '', ...props }) => (
  <input
    className={`w-full bg-white text-[#0A0A0A] border-2 border-[#0A0A0A] px-3.5 py-2.5 text-sm font-mono placeholder:text-neutral-400 focus:outline-none focus:bg-[#F4ECD8] transition-colors ${className}`}
    {...props}
  />
);

interface SelectOption {
  label: string;
  value: string;
  index?: number;
  badge?: string;
}
interface SelectProps {
  value: string;
  onValueChange: (val: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}
const Select: React.FC<SelectProps> = ({ 
  value, 
  onValueChange, 
  options, 
  placeholder = 'SELECT OPTION', 
  className = '',
  disabled = false
}) => (
  <div className={`relative w-full ${className}`}>
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onValueChange(e.target.value)}
      className="w-full appearance-none bg-white text-[#0A0A0A] border-2 border-[#0A0A0A] px-3.5 py-2.5 pr-10 text-sm font-mono font-medium focus:outline-none focus:bg-[#F4ECD8] transition-colors cursor-pointer disabled:opacity-50 disabled:bg-neutral-100"
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-white text-[#0A0A0A] font-mono py-1">
          {opt.index !== undefined
            ? `${String(opt.index).padStart(2, '0')} ${opt.badge ? `[${opt.badge}] ` : ''}— ${opt.label}`
            : opt.label}
        </option>
      ))}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 border-l-2 border-[#0A0A0A] bg-[#F4ECD8] text-[#0A0A0A]">
      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
    </div>
  </div>
);

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}
const Textarea: React.FC<TextareaProps> = ({ className = '', ...props }) => (
  <textarea
    className={`w-full bg-[#F4ECD8] text-[#0A0A0A] border-2 border-[#0A0A0A] p-4 md:p-6 font-mono text-sm md:text-base leading-relaxed focus:outline-none resize-none selection:bg-[#0A0A0A] selection:text-[#F4ECD8] ${className}`}
    {...props}
  />
);

// ============================================================================
// 2. COMPLETE DATABASE OF ALL 24 SURREAL THEMES & GROTESQUE ARCHIVES
// ============================================================================

export interface ThemeArchive {
  id: string;
  index: number;
  name: string;
  code: string;
  kingdom?: 'ANTHRO' | 'ZOOTOMY';
  objects: string[];
  anatomy: string[];
}

export const DEFAULT_CLI_PARAMS = '--chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd';

export interface CharacterMoodOption {
  id: string;
  label: string;
  promptPhrase: string;
}

export const CHARACTER_MOOD_OPTIONS: CharacterMoodOption[] = [
  { id: 'none', label: 'NONE', promptPhrase: '' },
  { id: 'sad', label: 'SAD', promptPhrase: 'with a melancholic, sorrowful expression and drooping eyes' },
  { id: 'happy', label: 'HAPPY', promptPhrase: 'with a joyful, beaming ecstatic expression' },
  { id: 'cute', label: 'CUTE', promptPhrase: 'with a charming, sweet innocent expression' },
  { id: 'adorable', label: 'ADORABLE', promptPhrase: 'with an endearing, cherubic wide-eyed expression' },
  { id: 'manic', label: 'MANIC', promptPhrase: 'with a frantic, wild-eyed manic grin' },
  { id: 'stoic', label: 'STOIC', promptPhrase: 'with a solemn, deadpan expression' },
];

export type MidjourneyVersion = '--v 8.2' | '--v 8.1' | '--v 7';

export const MJ_VERSION_OPTIONS: { value: MidjourneyVersion; label: string; note?: string }[] = [
  { value: '--v 8.2', label: '--v 8.2' },
  { value: '--v 8.1', label: '--v 8.1' },
  { value: '--v 7', label: '--v 7' },
];

export const CLI_PRESET_CHIPS: { label: string; value: string }[] = [
  { label: 'DEFAULT MASTER PRESET', value: DEFAULT_CLI_PARAMS },
  { label: 'PROFILE A ONLY (a96bwng)', value: '--chaos 99 --raw --profile a96bwng --stylize 999 --hd' },
  { label: 'PROFILE B ONLY (22wydg9)', value: '--chaos 99 --raw --profile 22wydg9 --stylize 999 --hd' },
  { label: 'CONTROLLED CHAOS (35)', value: '--chaos 35 --raw --profile a96bwng 22wydg9 --stylize 750 --hd' },
  { label: 'VERTICAL PRINT (--ar 3:4)', value: '--chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd --ar 3:4' },
];

export const THEME_DATABASE: ThemeArchive[] = [
  {
    id: 'las-vegas-60s',
    index: 1,
    name: 'Las Vegas 60s Arcade & Casino',
    code: 'ARC-60',
    objects: [
      'A chrome-trimmed 1962 one-armed bandit slot machine',
      'A coin-operated electromechanical fortune teller booth',
      'An ornate mahogany roulette wheel with tarnished brass frets',
      'A vintage mechanical pinball cabinet with painted carnival bumpers',
      'A heavy cast-iron casino token dispenser'
    ],
    anatomy: [
      'fleshy human tongues licking spinning reels',
      'a cluster of wide bloodshot gambler eyeballs on optic stalks',
      'pudgy manicured hands shuffling bone-carved playing cards',
      'a pair of severed cherub cheeks blowing lucky dice',
      'veined human ears listening to internal coin chimes'
    ]
  },
  {
    id: 'vintage-audio',
    index: 2,
    name: 'Vintage Audio & Cassettes',
    code: 'AUD-74',
    objects: [
      'A brushed-aluminum reel-to-reel magnetic tape recorder',
      'An exposed compact cassette shell with tangled ferric tape',
      'A heavy bakelite rotary field telephone with twin bells',
      'A wooden cathedral-style vacuum tube radio receiver',
      'An antique wax cylinder phonograph with a hammered brass horn'
    ],
    anatomy: [
      'a human larynx and vocal cords vibrating between tape spools',
      'an oversized fleshy inner-ear cochlea spiraling out of the speaker cone',
      'articulated finger bones pressing down on clunky mechanical piano keys',
      'a moist human mouth whispering into a magnetic ribbon',
      'barbed goat ears twitching toward high-frequency static'
    ]
  },
  {
    id: 'early-aviation',
    index: 3,
    name: 'Early 1900s Aviation & Aerostats',
    code: 'AER-09',
    objects: [
      'A ribbed canvas and wicker hot-air observation gondola',
      'A stitched pigskin leather Zeppelin gasbag with rigging ropes',
      'A laminated mahogany twin-blade biplane propeller hub',
      'A brass barometric altimeter encased in cracked glass',
      'A harness of Daedalian canvas-and-bamboo glider wings'
    ],
    anatomy: [
      'plucked goose wings with exposed pink feather follicles',
      'a distended human ribcage acting as a rigid dirigible frame',
      'puffing cherubic cheeks exhaling warm lifting gas',
      'webbed bat membranes stretched across wooden spars',
      'an oversized hawk head wearing leather aviator goggles'
    ]
  },
  {
    id: 'seances-occultism',
    index: 4,
    name: 'Séances, Occultism & Mediums',
    code: 'OCC-13',
    objects: [
      'A mahogany spirit-rapping parlour table with turned legs',
      'An inlaid pyrography Ouija planchette on brass casters',
      'A Victorian spirit trumpet made of tarnished Tinplate',
      'A velvet-lined ectoplasm containment cabinet with padlocks',
      'An engraved obsidian scrying mirror in a serpent frame'
    ],
    anatomy: [
      'translucent ectoplasmic hands oozing from a third eye socket',
      'three severed mystic tongues chanting in unison',
      'a crowned goat skull sprouting weeping human tear ducts',
      'pale medium forearms bound in knotted linen cords',
      'a levitating anatomical heart pierced by silver divining rods'
    ]
  },
  {
    id: 'early-electricity',
    index: 5,
    name: 'Early Electricity & Radio Labs (Tesla/Marconi)',
    code: 'ELC-99',
    objects: [
      'A copper-wound toroidal Tesla coil tower on porcelain insulators',
      'A bank of glass Leyden jars filled with crinkled gold leaf',
      'A hand-cranked Wimshurst electrostatic influence machine',
      'A Marconi rotary spark-gap transmitter with brass electrodes',
      'A blown-glass Crookes vacuum discharge tube'
    ],
    anatomy: [
      'exposed human nervous system ganglia crackling with static',
      'galvanized frog legs twitching in perpetual reflex',
      'a human brain hemisphere wired directly to copper busbars',
      'bristling porcupine quills acting as lightning arresters',
      'an electric eel tail coiling around glass condensers'
    ]
  },
  {
    id: 'orient-express',
    index: 6,
    name: 'Orient Express & Steam Locomotives',
    code: 'LOC-83',
    objects: [
      'A riveted cast-iron locomotive boiler firebox with open grate',
      'A plush tufted velvet Pullman sleeping-car berth',
      'A polished brass Westinghouse steam pressure manifold',
      'An ornate marquetry dining-car samovar and crystal decanter',
      'A heavy cowcatcher iron grille stained with soot'
    ],
    anatomy: [
      'soot-stained human lungs pumping rhythmically like bellows',
      'muscular horse hindquarters driving steel piston connecting rods',
      'a mustachioed conductor mouth blowing a brass whistle',
      'Sweating burly human shoulders shoveling coal into a gullet',
      'an articulated centipede spine forming the railroad tie undercarriage'
    ]
  },
  {
    id: 'penny-farthings',
    index: 7,
    name: 'Penny-farthings & Early Automobiles',
    code: 'AUT-88',
    objects: [
      'A towering wire-spoked Penny-farthing high wheeler frame',
      'A tufted leather horse-drawn coach chassis with leaf springs',
      'A pleated rubber-bulb brass Klaxon motorcar horn',
      'A hand-cranked single-cylinder Daimler benzine engine block',
      'An acetylene brass carriage headlamp with a convex lens'
    ],
    anatomy: [
      'spindly bare human calves tangled in bicycle chainrings',
      'an ostrich neck and beak honking through a brass trumpet',
      'a stitched pigskin stomach inflating like a pneumatic tire',
      'veined greyhound legs pedaling furiously in mid-air',
      'a human spinal column curving into a swan-neck steering tiller'
    ]
  },
  {
    id: 'acoustic-labs',
    index: 8,
    name: 'Acoustic Labs & 1920s Radio Rooms',
    code: 'ACO-24',
    objects: [
      'A colossal twin-coned exponential acoustic aircraft listening horn',
      'A Helmholtz brass resonator sphere with dual earpieces',
      'A spring-suspended carbon-granule broadcasting microphone ring',
      'A quilted horsehair-padded anechoic chamber wall panel',
      'A mechanical tuning-fork frequency standard on a spruce box'
    ],
    anatomy: [
      'a bouquet of giant veined human auricles tilted toward the sky',
      'exposed middle-ear hammer, anvil, and stirrup bones striking brass',
      'a howling hound snout emerging from a pleated paper speaker',
      'a vibrating fleshy uvula suspended inside a wire cage',
      'cicada tymbal membranes stretched across wooden soundboards'
    ]
  },
  {
    id: 'blacksmithing',
    index: 9,
    name: 'Blacksmithing & Iron Foundries',
    code: 'FRG-15',
    objects: [
      'A scarred double-horned wrought-iron London pattern anvil',
      'A giant double-chambered pleated cowhide forge bellows',
      'A refractory clay crucible brimming with molten slag',
      'A heavy iron swage block perforated with geometric holes',
      'A water-quench oak barrel bound in rusted iron hoops'
    ],
    anatomy: [
      'calloused blacksmith forearms wielding iron tongs from the ribs',
      'a fire-breathing salamander gullet glowing inside the hearth',
      'heaving bull nostrils snorting sparks and coal dust',
      'an armored armadillo carapace forged with hot iron rivets',
      'a beating muscular heart hammered flat upon an anvil horn'
    ]
  },
  {
    id: 'belle-epoque',
    index: 10,
    name: 'Belle Époque Coffeehouses & Absinthe Bars',
    code: 'ABS-90',
    objects: [
      'A four-spigot glass and silver absinthe fountain with ice dome',
      'A towering hammered-copper Parisian espresso steam urn',
      'A bentwood Thonet café chair with woven cane webbing',
      'A marble-topped zinc bistro counter with slotted absinthe spoons',
      'A zinc-lined wooden seltzer siphon wrapped in wire mesh'
    ],
    anatomy: [
      'a drooping green-tinged human liver weeping milky louche drops',
      'delicate Victorian fingers holding a sugar cube over a gaping eye',
      'a curly-mustachioed mouth sipping through a hollow bone straw',
      'fluttering moth wings emerging from an open cranium',
      'a coiled chameleon tongue catching sugar drips in mid-air'
    ]
  },
  {
    id: 'vintage-laundries',
    index: 11,
    name: 'Vintage Laundries & Shoeshine Equipment',
    code: 'LND-31',
    objects: [
      'A hand-cranked wooden roller mangle clothes wringer',
      'A corrugated zinc-and-oak scrub washboard',
      'A charcoal-heated cast-iron tailor box sadiron with chimney',
      'A carved walnut pedestal shoeshine footrest stand with brass brushes',
      'A copper-tubbed manual agitator dolly washing vat'
    ],
    anatomy: [
      'a long pink human tongue flattened between two wooden wringer rollers',
      'wrinkled washerwoman hands scrubbing an anatomical ribcage',
      'bristly wild boar snouts buffing leather with black wax',
      'a pair of contorted human torsos twisted like wet linen towels',
      'soapy anatomical lungs frothing lather through bronchial tubes'
    ]
  },
  {
    id: 'armories-duels',
    index: 12,
    name: 'Armories, Duels & Antique Artillery',
    code: 'ARM-16',
    objects: [
      'A fluted Maximilian Gothic steel breastplate and gorget',
      'A bronze siege mortar cannon mounted on an oak garrison carriage',
      'A pair of silver-inlaid flintlock dueling pistols in a velvet case',
      'A spiked medieval iron morningstar flail and windlass crossbow',
      'A rusted iron siege petard packed with coarse black powder'
    ],
    anatomy: [
      'a fleshy human face peering out from behind a pierced steel visor',
      'a bearded cannon-mouth vomiting smoke and anatomically carved teeth',
      'sinewy duelist arms locked in an eternal thumb-war',
      'a wild boar head armored in overlapping lobster-tail steel plates',
      'an exposed abdominal cavity serving as a cannonball magazine'
    ]
  },
  {
    id: 'arctic-expeditions',
    index: 13,
    name: 'Arctic Expeditions & Mountaineering Gear',
    code: 'ARC-11',
    objects: [
      'An ash-wood and rawhide snowshoe lashed to a Nansen Cargo Sled',
      'A brass double-burnered Primus expedition paraffin stove',
      'A canvas-and-reindeer-fur high-altitude bivouac tent sack',
      'A forged steel glacier ice-axe and ten-point crampon harness',
      'A slatted cedar-wood Inuit snow-goggle mask with narrow slits'
    ],
    anatomy: [
      'frostbitten pale toes protruding through torn sealskin Mukluks',
      'a shaggy muskox hump merging with a bearded explorer face',
      'shivering chattering human jaws encased in icicle stalactites',
      'a walrus tusk upper jaw anchoring directly into an icy crag',
      'an exposed anatomical heart warmed by a tiny brass lantern'
    ]
  },
  {
    id: 'luthier-workshops',
    index: 14,
    name: 'Luthier Workshops & Pianos',
    code: 'LUT-17',
    objects: [
      'A carved maple violoncello body with open f-holes and clamps',
      'A cast-iron overstrung grand piano harp frame with taut wire',
      'A gilded Baroque concert harp pillar carved with acanthus leaves',
      'A luthier’s wooden bending-iron and hide-glue double boiler pot',
      'A mechanical felt-covered piano hammer action assembly'
    ],
    anatomy: [
      'human sinews and tendons stretched tightly across a wooden bridge',
      'an anatomical vertebral column forming a fretted lute neck',
      'a choir of tiny open mouths singing from inside violin f-holes',
      'long spider-like virtuoso fingers sprouting directly from the soundboard',
      'a weeping human eye embedded inside the scroll of a contrabass'
    ]
  },
  {
    id: 'antique-bakeries',
    index: 15,
    name: 'Antique Bakeries & Stone Mills',
    code: 'BAK-04',
    objects: [
      'A pair of grooved French burr-stone flour grinding millstones',
      'A brick-vaulted wood-fired communal beehive bread oven',
      'A hand-cranked cast-iron spiral dough kneading trough',
      'A long-handled wooden baker’s peel and wicker proofing banneton',
      'A towering timber-framed wind-driven grain hopper'
    ],
    anatomy: [
      'a bloated doughy human belly rising and fermenting like sourdough',
      'giant molar teeth embedded into rotating stone mill wheels',
      'flour-dusted pudgy hands braiding ropes of living muscle',
      'a gaping baker’s mouth exhaling scorching oven heat',
      'an udder of yeast-swollen breasts dripping warm milk into a trough'
    ]
  },
  {
    id: 'automaton-shops',
    index: 16,
    name: 'Automaton & Hurdy-Gurdy Shops',
    code: 'AUT-18',
    objects: [
      'A lute-backed wooden hurdy-gurdy with a rosined wooden wheel',
      'A clockwork brass-geared Turk chess-playing automaton torso',
      'A perforated paper-roll street organ on a two-wheeled cart',
      'A whistling carved wooden Black Forest cuckoo clock mechanism',
      'A pinned brass cylinder music box with a tuned steel comb'
    ],
    anatomy: [
      'a porcelain-skinned bisque face splitting open to reveal fleshy gears',
      'a live capuchin monkey tail cranking a brass handle out of its spine',
      'articulated wooden marionette limbs grafting onto real human muscles',
      'a mechanical songbird throat stitched onto a human windpipe',
      'clockwork brass springs coiling out of a severed anatomical neck'
    ]
  },
  {
    id: 'ophthalmology',
    index: 17,
    name: '19th Century Ophthalmology & Optics',
    code: 'OPT-89',
    objects: [
      'A multi-lens brass phoropter refractor test frame',
      'A velvet-lined mahogany case of biconvex trial spectacle lenses',
      'A cast-iron chin-rest keratometer and Helmholtz ophthalmoscope',
      'An accordion-bellows wet-plate collodion studio camera',
      'A brass magic lantern slide projector with a chimney flue'
    ],
    anatomy: [
      'a cluster of giant veined eyeballs held open by wire speculums',
      'optic nerve bundles braided like telegraph cables into a brass lens',
      'an anatomical tear gland overflowing into a glass graduated beaker',
      'eyelids fringed with long lashes blinking inside a camera shutter',
      'a cyclopean forehead dominating the upper brass assembly'
    ]
  },
  {
    id: 'vintage-kitchen',
    index: 18,
    name: 'Vintage Kitchen & Cast Iron Cookware',
    code: 'KIT-52',
    objects: [
      'A table-clamped tinned cast-iron Enterprise hand meat grinder',
      'A heavy lidded copper stockpot and goose-neck tea kettle',
      'A rotary gear-driven cast-iron mechanical apple peeler',
      'A spring-driven brass clockwork hearth spit-roasting jack',
      'A perforated tin-punch pie safe cabinet and butter churn'
    ],
    anatomy: [
      'raw anatomical muscle strips extruding through a grinder plate',
      'a pig snout and floppy ears emerging from a whistling kettle lid',
      'a coiled human small intestine looping out of a sausage stuffer',
      'a plucked roasting fowl torso sprouting human arms with basting spoons',
      'a tasting human tongue curling out of a cast-iron gravy boat'
    ]
  },
  {
    id: 'antique-office',
    index: 19,
    name: 'Antique Office, Accounting & Bookkeeping',
    code: 'OFC-02',
    objects: [
      'An upstrike Remington cast-iron typewriter with circular keybars',
      'An embossed brass National crank-operated shop cash register',
      'An oak tambour-door roll-top clerk desk cubbyhole unit',
      'A heavy cast-iron screw-arch letter copying press',
      'A brass spike bill-file spindle and double-well inkstand'
    ],
    anatomy: [
      'twenty manic human fingers hammering simultaneously on steel typebars',
      'a bloodshot clerk eye peering through a green celluloid eyeshade',
      'a long parchment-dry tongue licking postage stamps in a continuous loop',
      'a human cranium compressed flat between cast-iron copying plates',
      'an octopus tentacle dipping five goose-quill pens into sepia inkwells'
    ]
  },
  {
    id: 'maritime-diving',
    index: 20,
    name: 'Maritime Navigation & Deep-Sea Diving',
    code: 'MAR-20',
    objects: [
      'A twelve-bolt spun-copper Siebe Gorman deep-sea diving helmet',
      'A gimbaled brass binnacle ship compass with iron quadrant spheres',
      'A brass double-handle crank air-pump chest in a teak box',
      'An ebony-and-brass navigational octant and marine chronometer',
      'A Barnacle-encrusted cast-iron stockless ship anchor'
    ],
    anatomy: [
      'a writhing nest of suckered octopus tentacles spilling from the neck-ring',
      'flapping fish gills slit directly into pale human rib-flesh',
      'a bloated drowned sailor face pressed against a barred brass viewport',
      'crustacean lobster claws replacing the forearms and hands',
      'a bioluminescent anglerfish lure dangling from a human forehead'
    ]
  },
  {
    id: 'zander-mechanotherapy',
    index: 21,
    name: 'Zander Mechanotherapy & Orthopedics',
    code: 'ZAN-78',
    objects: [
      'A Gustav Zander flywheel-driven cast-iron torso-twisting apparatus',
      'A leather-padded orthopedic scoliosis spinal traction rack',
      'A steam-powered vibrating percussive massage saddle horse',
      'A counterweighted iron-pulley ribcage expansion frame',
      'An articulated leather-and-steel prosthetic limb brace'
    ],
    anatomy: [
      'a contorted human spine buckled into brass turnbuckles and corsets',
      'exposed anatomical knee joints lubricated by brass drip-oilers',
      'pudgy Victorian gentleman limbs strapped to oscillating iron pendulums',
      'a hyper-extended human neck stretched by a velvet chin-halter',
      'flabby anatomical buttocks being kneaded by wooden mechanical rollers'
    ]
  },
  {
    id: 'apocalyptic-bestiary',
    index: 22,
    name: 'Apocalyptic Biblical Bestiary',
    code: 'BST-66',
    objects: [
      'A seven-sealed parchment scroll bound in tarnished chains',
      'A brazen altar of burnt offering with four horned corners',
      'A gilded Ark reliquary chest carried on acacia wood poles',
      'A hollowed spiral shofar ram’s horn trumpet mounted in silver',
      'An iron apocalyptic hourglass filled with bone ash'
    ],
    anatomy: [
      'a seven-headed beast neck cluster wearing miniature tarnished crowns',
      'six seraphim wings covered entirely in blinking human eyes',
      'a composite lion-eagle-ox chimera head roaring in three directions',
      'a crowned locust abdomen armored in overlapping brass scales',
      'a lamb torso with seven horns and seven weeping eyes'
    ]
  },
  {
    id: 'monastic-scriptoriums',
    index: 23,
    name: 'Monastic Scriptoriums & Illuminated Texts',
    code: 'SCR-14',
    objects: [
      'A steeply sloped oak monastic lectern with lead page-weights',
      'An elephant-folio vellum codex bound in pigskin and brass bosses',
      'A revolving octagonal book-wheel lectern with wooden gears',
      'A cow-horn inkpot and pumice vellum-scraping knife rack',
      'A gilded gothic architectural tabernacle niche'
    ],
    anatomy: [
      'a tonsured monk head whose scalp unfurls like a parchment scroll',
      'a marginalia grotesque hybrid snail-knight crawling out of an ear',
      'an elongated index finger whose fingernail has mutated into a split nib',
      'a demon imp tongue licking gold leaf onto a human collarbone',
      'two intertwined serpent necks biting their own tails around a throat'
    ]
  },
  {
    id: 'pilgrim-relics',
    index: 24,
    name: 'Pilgrim Relics & Holy Vestments',
    code: 'REL-12',
    objects: [
      'A jewel-encrusted gold arm-reliquary with a crystal viewing window',
      'A gothic architectural silver ostensorium monstrance sunburst',
      'A heavy gold-brocade ecclesiastical cope fastened with a morse clasp',
      'A swinging perforated silver thurible censer on four chains',
      'A pilgrim’s wooden staff hung with leaden scallop shells and gourds'
    ],
    anatomy: [
      'a mummified saint’s hand raised in blessing from a crystal cylinder',
      'a weeping anatomical heart crowned with braided briar thorns',
      'a severed martyr’s head carrying its own mitre between its teeth',
      'bare calloused pilgrim feet pierced with blooming wild roses',
      'a rib-bone reliquary window revealing a tiny beating bird inside'
    ]
  },
  // ==========================================================================
  // NEW PROFILES 25-32: ANIMAL KINGDOM / BESTIARY & ZOOTOMY MUTATIONS (1-8)
  // ==========================================================================
  {
    id: 'arthropods-carapaces',
    index: 25,
    name: 'Arthropods & Chitinous Carapaces',
    code: 'CRU-25',
    kingdom: 'ZOOTOMY',
    objects: [
      'An embossed brass National crank-operated shop cash register',
      'An upstrike Remington cast-iron typewriter with circular keybars',
      'A riveted cast-iron banker’s strongbox safe with twin combination dials',
      'A clockwork brass-geared counting house tabulator and coin sorter',
      'A heavy cast-iron screw-arch letter copying press and inkstand'
    ],
    anatomy: [
      'segmented iridescent lobster carapaces and snapping king crab pincers',
      'swiveling praying mantis compound eyes and serrated stag beetle mandibles',
      'an armored scorpion tail with a venomous stinger poised over the keys',
      'articulated chitinous centipede legs scuttling out from beneath the cash drawer',
      'horned Hercules beetle thoraxes and vibrating feathery moth antennae'
    ]
  },
  {
    id: 'abyssal-cephalopods',
    index: 26,
    name: 'Abyssal Cephalopods & Leviathans',
    code: 'CEP-26',
    kingdom: 'ZOOTOMY',
    objects: [
      'A twelve-bolt spun-copper Siebe Gorman deep-sea diving helmet',
      'An antique wax cylinder phonograph with a hammered brass horn',
      'A copper-tubbed manual agitator dolly washing vat with wooden wringer',
      'A brass barometric altimeter and marine mercury barometer column',
      'A gimbaled brass binnacle ship compass with iron quadrant spheres'
    ],
    anatomy: [
      'coiling giant squid tentacles lined with toothed chitinous suction cups',
      'a pulsating spotted octopus mantle and chambered nautilus spiral shell',
      'flapping abyssal shark gill slits and a bioluminescent anglerfish lure',
      'a snapping chitinous kraken beak emerging from the interior brass horn',
      'writhing cuttlefish fins and ink-dripping siphons wrapped around the copper bolts'
    ]
  },
  {
    id: 'proboscidea-pachyderms',
    index: 27,
    name: 'Proboscidea & Pachyderm Trunks',
    code: 'PRO-27',
    kingdom: 'ZOOTOMY',
    objects: [
      'A riveted cast-iron locomotive boiler firebox and smokestack',
      'A giant double-chambered pleated cowhide forge bellows',
      'A towering hammered-copper Parisian espresso steam urn and alembic',
      'A colossal twin-coned exponential acoustic aircraft listening horn',
      'A pleated rubber-bulb brass Klaxon motorcar horn'
    ],
    anatomy: [
      'a wrinkled prehensile elephant trunk and flaring tapir proboscis',
      'thick armor-plated Indian rhinoceros skin folds and curved ivory walrus tusks',
      'a bristly rooting wild boar snout andgiant flapping pachyderm ears',
      'a long tubular anteater snout probing through brass steam valves',
      'twin curved mammoth tusks and a leathery hippopotamus jaw yawning open'
    ]
  },
  {
    id: 'squamata-amphibians',
    index: 28,
    name: 'Squamata, Chameleons & Amphibians',
    code: 'REP-28',
    kingdom: 'ZOOTOMY',
    objects: [
      'A multi-lens brass phoropter refractor test frame and ophthalmoscope',
      'A lute-backed wooden hurdy-gurdy with a rosined wooden wheel',
      'A brass apothecary balance scale with suspended copper weighing pans',
      'An accordion-bellows wet-plate collodion studio camera on a tripod',
      'A four-spigot glass and silver absinthe fountain with slotted spoons'
    ],
    anatomy: [
      'independently swiveling scaly chameleon eye turrets and a coiled sticky tongue',
      'an inflated translucent bullfrog vocal sac and warty toad parotoid glands',
      'a serrated green iguana dorsal crest and flared frilled-dragon neck membrane',
      'adhesive padded gecko toes and a curling prehensile emerald tree boa tail',
      'a forked monitor lizard tongue flicking through brass optical lenses'
    ]
  },
  {
    id: 'avian-raptors',
    index: 29,
    name: 'Avian Raptors & Talons',
    code: 'AVI-29',
    kingdom: 'ZOOTOMY',
    objects: [
      'A ribbed canvas and wicker hot-air observation gondola',
      'A whistling carved wooden Black Forest cuckoo clock mechanism',
      'A pair of silver-inlaid flintlock dueling pistols and brass tailor shears',
      'A gilded Baroque concert harp pillar and metronome pyramid',
      'A wire-spoked Penny-farthing high wheeler frame with leather saddle'
    ],
    anatomy: [
      'scaly golden eagle legs armed with curved black talons and rooster spurs',
      'a hooked Andean condor beak and a distended fleshy pelican gular pouch',
      'a 270-degree swiveling barn owl neck and a fan of iridescent peacock tail eyespots',
      'wattled turkey throat caruncles and a bony cassowary cranial casque',
      ' powerful secretary-bird kicking legs and ruffled vulture neck feathers'
    ]
  },
  {
    id: 'cervoid-ungulates',
    index: 30,
    name: 'Cervoid Horns & Cloven Ungulates',
    code: 'UNG-30',
    kingdom: 'ZOOTOMY',
    objects: [
      'A scarred double-horned wrought-iron London pattern blacksmith anvil',
      'A pair of grooved French burr-stone flour grinding millstones',
      'A fluted Maximilian Gothic steel breastplate and oak beer cask',
      'A heavy cast-iron parlor coal stove with mica viewing windows',
      'A carved maple violoncello body and wooden wine press screw'
    ],
    anatomy: [
      'branching velvet-covered stag antlers and sweeping spiraled Alpine ibex horns',
      'cloven Hooves of a mountain goat and heavy coiled mouflon ram horns',
      'a distended four-teated bovine udder and tuftedbraided highland bull horns',
      'muscular equine hocks with fetlock hair and flaring warthog tusks',
      'gnarled water buffalo horn bosses fused directly into the cast iron'
    ]
  },
  {
    id: 'pangolins-armadillos',
    index: 31,
    name: 'Pangolins, Armadillos & Quills',
    code: 'ARM-31',
    kingdom: 'ZOOTOMY',
    objects: [
      'A charcoal-heated cast-iron tailor box sadiron with chimney',
      'A carved walnut pedestal shoeshine footrest stand with brass brushes',
      'A spiked medieval iron morningstar flail and windlass crossbow',
      'A hinged cast-iron stove-top waffle iron and hand meat grinder',
      'A hand-cranked wooden roller mangle clothes wringer'
    ],
    anatomy: [
      'overlapping sharp keratin pangolin scales and a coiled armored tail',
      'articulated nine-banded armadillo carapace rings and curved digging claws',
      'a rattling crest of hollow black-and-white crested porcupine quills',
      'three-toed sloth hook claws and calcified sea-urchin spine clusters',
      'spiny echidna snout quills and a heavily plated glyptodon tail club'
    ]
  },
  {
    id: 'chiroptera-nocturnal',
    index: 32,
    name: 'Chiroptera & Nocturnal Membranes',
    code: 'CHI-32',
    kingdom: 'ZOOTOMY',
    objects: [
      'A copper-wound toroidal Tesla coil tower on porcelain insulators',
      'A mahogany spirit-rapping parlour séance table with turned legs',
      'A Helmholtz brass resonator sphere and 1920s ribbon broadcasting microphone',
      'A pair of mother-of-pearl and brass collapsible theatre opera glasses',
      'A wooden cathedral-style vacuum tube radio receiver'
    ],
    anatomy: [
      'translucent veined leathery bat wing membranes with hooked thumb claws',
      'colossal ribbed plecotus echolocation ears and a convoluted horseshoe noseleaf',
      'tendon-locked chiropteran hind claws hanging inverted from brass coils',
      'a fanged vampire bat snout and folded flying-fox patagium wings',
      'velvety nocturnal ear tragus spikes twitching to electromagnetic static'
    ]
  }
];

export const ACTION_OPTIONS: string[] = [
  'marching pompously in a solemn procession',
  'tiptoeing furtively with exaggerated stealth',
  'crouching low over a splintered wooden crate',
  'waddling awkwardly under its own grotesque weight',
  'sitting cross-legged on an upturned oak barrel',
  'balancing precariously on a single wooden stilt',
  'genuflecting in theatrical mock-devotion',
  'striding forward while ringing a tiny brass handbell',
  'lounging decadent and melancholic upon a velvet cushion',
  'capering in a manic medieval danse macabre jig',
  'leaning heavily upon a gnarled wooden crutch',
  'pirouetting stiffly like a wound-up clockwork toy'
];

export const LEGWEAR_OPTIONS: string[] = [
  'wearing mismatched vertical striped stockings and buckled shoes',
  'clad in voluminous polka-dot Renaissance pantaloons',
  'sporting faded crimson wool stockings sagging at the ankles',
  'dressed in ruffled white linen pantaloons tied with twine',
  'wearing patched harlequin diamond-patterned hose',
  'clad in buttoned mustard-ochre gaiters over bare dirty feet',
  'sporting frayed indigo knitted stockings with holes at the toes',
  'dressed in puffed slashed trunk-hose and pointy medieval poulaines',
  'wearing tight-laced leather orthopedic leg-braces over linen drawers',
  'clad in sagging sepia-toned long-johns with missing mother-of-pearl buttons'
];

export const MASTER_STYLE_PREFIX = 
  "Surreal vintage hand drawn illustration on aged warm toned parchment. Classical engraving and stippling style with fine ink cross hatching, delicate watercolor washes, and anatomical meets inanimate surrealism reminiscent of Renaissance Grotesque and Hieronymus Bosch. Muted earthy palette: sepia, warm ochre, aged brass, dusty rose, faded indigo. High micro detail with stippling, cross hatching, woodgrain and metallic textures. Soft diffused vignette shading, ample textured beige ochre negative space. No neon, harsh black blocks, modern elements, photorealism, or flat digital lines. Scene: ";

export const ANTHRO_ANATOMY_SUFFIX =
  "Fleshy pudgy anatomical limbs, pale skin with subtle blush. Cohesive fine line quality and detail throughout.";

export const ZOOTOMY_ANATOMY_SUFFIX =
  "Organic zoological chitin, scales, and weathered beast hides seamlessly grafted onto antique brass and iron. Cohesive fine line quality and detail throughout.";

// Custom Bespoke Vector Wordmark matching attached geometric brutalist "mutator" logo
const MutatorWordmarkSVG: React.FC<{ className?: string }> = ({ className = 'w-full max-w-[270px] h-auto' }) => (
  <svg
    viewBox="0 0 640 132"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="MUTATOR"
    className={className}
  >
    {/* 'm' with rounded arches and top-right geometric spur */}
    <path d="M8 124V66C8 31 32 10 64 10C79 10 92 15 101 23C113 15 123 7 132 0L148 16C136 28 123 36 109 41C114 48 117 57 117 68V124H94V68C94 49 83 34 65 34C47 34 32 49 32 68V124H8ZM51 124V66C51 57 57 51 65 51C73 51 79 57 79 66V124H51Z" />
    {/* tilted geometric 'u' */}
    <path d="M161 14H186L164 81C159 95 166 104 179 104C191 104 202 95 208 80L231 14H256L229 88C219 114 198 128 173 128C145 128 131 110 140 81L161 14Z" />
    {/* blocky geometric 't' */}
    <path d="M235 14H315V37H287V124H263V37H235V14Z" />
    {/* bulbous rounded 'a' */}
    <path d="M359 10C392 10 412 28 412 58V124H390L387 109C377 121 362 128 344 128C318 128 300 112 300 88C300 63 320 49 354 49H388V47C388 35 377 28 360 28C344 28 332 34 325 45L307 31C318 17 336 10 359 10ZM388 68H355C335 68 324 75 324 88C324 100 334 108 350 108C371 108 388 94 388 74V68Z" />
    {/* blocky geometric 't' */}
    <path d="M404 14H484V37H456V124H432V37H404V14Z" />
    {/* thick circular 'o' */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M521 10C556 10 582 35 582 69C582 103 556 128 521 128C486 128 460 103 460 69C460 35 486 10 521 10ZM521 33C499 33 484 48 484 69C484 90 499 105 521 105C543 105 558 90 558 69C558 48 543 33 521 33Z"
    />
    {/* geometric open 'r' with curved diagonal leg */}
    <path d="M585 69C585 33 608 10 638 10V34C620 34 609 47 609 68V124H585V69ZM607 79L622 62L640 84L626 98L640 114L624 128L597 96L607 79Z" />
  </svg>
);

// Build final CLI suffix applying version rules (--v 7 removes --hd; --v 8.2 / --v 8.1 preserves --hd)
export function buildEffectiveCliFlags(
  rawCliFlags: string,
  mjVersion: MidjourneyVersion
): string {
  let cleaned = rawCliFlags
    .replace(/[\r\n]+/g, ' ')
    // Strip any existing --v X.X flags so the dedicated selector always controls the version cleanly
    .replace(/(?:^|\s)--v\s*\d+(?:\.\d+)?(?=\s|$)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (mjVersion === '--v 7') {
    // Remove --hd flag when --v 7 is selected
    cleaned = cleaned
      .replace(/(?:^|\s)--hd(?=\s|$)/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  return [cleaned, mjVersion].filter(Boolean).join(' ').trim();
}

// Pure synchronous helper that ALWAYS constructs the complete, single-line prompt
export function assembleFullPrompt(
  objectStr: string,
  anatomyStr: string,
  moodPhraseStr: string,
  actionStr: string,
  stockingsStr: string,
  isBestiary: boolean,
  cliFlagsStr: string,
  mjVersion: MidjourneyVersion = '--v 8.2'
): string {
  const cleanText = (str: string) =>
    str.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\.$/, '');

  const rawObj = cleanText(objectStr || THEME_DATABASE[0].objects[0]);
  const capitalizedObj = rawObj.charAt(0).toUpperCase() + rawObj.slice(1);
  const cleanAnat = cleanText(anatomyStr || THEME_DATABASE[0].anatomy[0]);
  const cleanMood = cleanText(moodPhraseStr || '');
  const cleanAct = cleanText(actionStr || ACTION_OPTIONS[0]);
  const cleanStockings = cleanText(stockingsStr || LEGWEAR_OPTIONS[0]);
  const effectiveCli = buildEffectiveCliFlags(cliFlagsStr, mjVersion);

  const moodClause = cleanMood ? `, ${cleanMood},` : '';
  const dynamicScene = `${capitalizedObj} serves as a torso/body, with ${cleanAnat}${moodClause} merging into it ${cleanAct}, ${cleanStockings}.`;
  const anatomicalFinisher = isBestiary
    ? ` ${ZOOTOMY_ANATOMY_SUFFIX}`
    : ` ${ANTHRO_ANATOMY_SUFFIX}`;
  const cliSuffix = effectiveCli.length > 0 ? ` ${effectiveCli}` : '';

  // Single continuous line so Discord / Midjourney / Nano Banana never truncates on newline
  return `${MASTER_STYLE_PREFIX}${dynamicScene}${anatomicalFinisher}${cliSuffix}`
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Dark Mode / Light Mode state (Toggle above MUTATOR logo)
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Selected Theme State (32 Themes: 01-24 Classic + 25-32 Bestiary)
  const [selectedThemeId, setSelectedThemeId] = useState<string>(THEME_DATABASE[0].id);
  const [domainFilter, setDomainFilter] = useState<'ALL' | 'ANTHRO' | 'ZOOTOMY'>('ALL');

  // Character Mood / Expression State (Blue zone in top header)
  const [selectedMoodId, setSelectedMoodId] = useState<string>('none');
  const [lockMood, setLockMood] = useState<boolean>(false);

  // Midjourney Version Selector (Green zone in top header: --v 8.2 default, --v 8.1, --v 7 removes --hd)
  const [mjVersion, setMjVersion] = useState<MidjourneyVersion>('--v 8.2');

  // User Optional Inputs (Can be typed directly or populated by mutation/suggestions)
  const [customObject, setCustomObject] = useState<string>(THEME_DATABASE[0].objects[0]);
  const [customAnatomy, setCustomAnatomy] = useState<string>(THEME_DATABASE[0].anatomy[0]);
  const [selectedAction, setSelectedAction] = useState<string>(ACTION_OPTIONS[0]);
  const [selectedLegwear, setSelectedLegwear] = useState<string>(LEGWEAR_OPTIONS[0]);

  // 06 // Prompt Variables / CLI Flags State (Default: --chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd)
  const [cliParams, setCliParams] = useState<string>(DEFAULT_CLI_PARAMS);
  const [lockCliParams, setLockCliParams] = useState<boolean>(true);

  // Anatomy Suffix Mode: AUTO (switches automatically for themes #25-#32), ANTHRO, or ZOOTOMY
  const [limbMode, setLimbMode] = useState<'AUTO' | 'ANTHRO' | 'ZOOTOMY'>('AUTO');

  // Parameter Locks so Creative Director can freeze individual slots during mutation
  const [lockTheme, setLockTheme] = useState<boolean>(true);
  const [lockObject, setLockObject] = useState<boolean>(false);
  const [lockAnatomy, setLockAnatomy] = useState<boolean>(false);
  const [lockAction, setLockAction] = useState<boolean>(false);
  const [lockLegwear, setLockLegwear] = useState<boolean>(false);

  // Active Assembled Tokens (Used for the final prompt output)
  const [activeTokens, setActiveTokens] = useState({
    object: THEME_DATABASE[0].objects[0],
    anatomy: THEME_DATABASE[0].anatomy[0],
    mood: CHARACTER_MOOD_OPTIONS[0],
    action: ACTION_OPTIONS[0],
    legwear: LEGWEAR_OPTIONS[0],
  });

  // Toast & UI Feedback State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [mutationCount, setMutationCount] = useState<number>(1);
  const [viewHighlightMode, setViewHighlightMode] = useState<boolean>(false);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const currentTheme = THEME_DATABASE.find((t) => t.id === selectedThemeId) || THEME_DATABASE[0];
  const currentMood =
    CHARACTER_MOOD_OPTIONS.find((m) => m.id === selectedMoodId) || CHARACTER_MOOD_OPTIONS[0];

  // Trigger Gluestack-style Swiss Toast
  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  // Helper to pick random item different from current if possible
  const pickRandom = <T,>(arr: T[], current?: T): T => {
    if (arr.length <= 1) return arr[0];
    const filtered = arr.filter((item) => item !== current);
    const pool = filtered.length > 0 ? filtered : arr;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  // Resolve whether to use Bestiary/Zootomy finisher or Human Anthro finisher
  const resolveIsBestiary = useCallback(
    (themeObj: ThemeArchive): boolean => {
      if (limbMode === 'ZOOTOMY') return true;
      if (limbMode === 'ANTHRO') return false;
      return themeObj.kingdom === 'ZOOTOMY' || themeObj.index >= 25;
    },
    [limbMode]
  );

  // Resolve active anatomical finisher text for UI badges & X-Ray view
  const resolveAnatomyTail = useCallback(
    (themeObj: ThemeArchive) => {
      return resolveIsBestiary(themeObj) ? ZOOTOMY_ANATOMY_SUFFIX : ANTHRO_ANATOMY_SUFFIX;
    },
    [resolveIsBestiary]
  );

  // Sync live changes when user edits inputs directly
  useEffect(() => {
    const resolvedObj = customObject.trim() !== '' ? customObject : currentTheme.objects[0];
    const resolvedAnat = customAnatomy.trim() !== '' ? customAnatomy : currentTheme.anatomy[0];
    setActiveTokens({
      object: resolvedObj,
      anatomy: resolvedAnat,
      mood: currentMood,
      action: selectedAction,
      legwear: selectedLegwear,
    });
  }, [customObject, customAnatomy, currentMood, selectedAction, selectedLegwear, currentTheme]);

  // Handle Theme Change from Dropdown
  const handleThemeSelect = (newThemeId: string) => {
    setSelectedThemeId(newThemeId);
    const nextTheme = THEME_DATABASE.find((t) => t.id === newThemeId) || THEME_DATABASE[0];

    const nextObj = lockObject ? customObject : pickRandom(nextTheme.objects);
    const nextAnat = lockAnatomy ? customAnatomy : pickRandom(nextTheme.anatomy);

    if (!lockObject) setCustomObject(nextObj);
    if (!lockAnatomy) setCustomAnatomy(nextAnat);
  };

  // Handle Version Selection (--v 8.2 default, --v 8.1, --v 7 removes --hd)
  const handleVersionChange = (nextVersion: MidjourneyVersion) => {
    setMjVersion(nextVersion);
    if (nextVersion === '--v 7') {
      // Also strip --hd visually from the CLI input field so user sees it removed
      setCliParams((prev) =>
        prev
          .replace(/(?:^|\s)--hd(?=\s|$)/gi, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      );
      showToast('VERSION --v 7 SELECTED · --hd REMOVED');
    } else {
      // Restore --hd if the user hasn't explicitly stripped it and it matches default structure
      setCliParams((prev) => {
        const cleaned = prev.replace(/\s+/g, ' ').trim();
        if (!/(?:^|\s)--hd(?=\s|$)/i.test(cleaned)) {
          return `${cleaned} --hd`.trim();
        }
        return cleaned;
      });
      showToast(`VERSION ${nextVersion} SELECTED`);
    }
  };

  // Reliable dual-method clipboard copy (execCommand + Clipboard API) with full single-line sanitation
  const copyTextToClipboard = async (textToCopy: string): Promise<boolean> => {
    const normalizedFullText = textToCopy.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!normalizedFullText) return false;

    let copied = false;

    try {
      const tempArea = document.createElement('textarea');
      tempArea.value = normalizedFullText;
      tempArea.setAttribute('readonly', '');
      tempArea.style.position = 'fixed';
      tempArea.style.top = '0';
      tempArea.style.left = '-9999px';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.focus();
      tempArea.select();
      tempArea.setSelectionRange(0, normalizedFullText.length);
      copied = document.execCommand('copy');
      document.body.removeChild(tempArea);
    } catch {
      copied = false;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(normalizedFullText);
        copied = true;
      }
    } catch {
      // Fallback handled above
    }

    return copied;
  };

  // Filtered Theme Pool when user filters by All (32), Anthropomorphic (24), or Bestiary (8)
  const getFilteredThemePool = (): ThemeArchive[] => {
    if (domainFilter === 'ANTHRO') return THEME_DATABASE.filter((t) => t.index <= 24);
    if (domainFilter === 'ZOOTOMY') return THEME_DATABASE.filter((t) => t.index >= 25);
    return THEME_DATABASE;
  };

  // Core "MUTATE" Action (with optional autoCopy when triggered from CHAOS button)
  const handleMutate = async (forceAllRandom = false, autoCopy = false) => {
    setIsMutating(true);
    setTimeout(() => setIsMutating(false), 180);

    // 1. Determine Theme
    let targetTheme = currentTheme;
    if (!lockTheme || forceAllRandom) {
      const pool = getFilteredThemePool();
      targetTheme = pickRandom(pool, currentTheme);
      setSelectedThemeId(targetTheme.id);
    }

    // 2. Determine Object
    let nextObj = customObject.trim();
    if (!lockObject || nextObj === '' || forceAllRandom) {
      nextObj = pickRandom(targetTheme.objects, customObject);
      setCustomObject(nextObj);
    }

    // 3. Determine Anatomy
    let nextAnat = customAnatomy.trim();
    if (!lockAnatomy || nextAnat === '' || forceAllRandom) {
      nextAnat = pickRandom(targetTheme.anatomy, customAnatomy);
      setCustomAnatomy(nextAnat);
    }

    // 4. Determine Character Mood / Expression
    let nextMood = currentMood;
    if (!lockMood || forceAllRandom) {
      nextMood = pickRandom(CHARACTER_MOOD_OPTIONS, currentMood);
      setSelectedMoodId(nextMood.id);
    }

    // 5. Determine Action/Pose
    let nextAct = selectedAction;
    if (!lockAction || forceAllRandom) {
      nextAct = pickRandom(ACTION_OPTIONS, selectedAction);
      setSelectedAction(nextAct);
    }

    // 6. Determine Legwear/Stockings
    let nextLeg = selectedLegwear;
    if (!lockLegwear || forceAllRandom) {
      nextLeg = pickRandom(LEGWEAR_OPTIONS, selectedLegwear);
      setSelectedLegwear(nextLeg);
    }

    // 7. Determine CLI Parameters (Preserved if lockCliParams is true)
    let nextCli = cliParams;
    if (!lockCliParams && forceAllRandom) {
      const pickedPreset = pickRandom(CLI_PRESET_CHIPS);
      nextCli = pickedPreset.value;
      setCliParams(nextCli);
    }

    const isBestiaryTarget = resolveIsBestiary(targetTheme);
    const assembledPrompt = assembleFullPrompt(
      nextObj,
      nextAnat,
      nextMood.promptPhrase,
      nextAct,
      nextLeg,
      isBestiaryTarget,
      nextCli,
      mjVersion
    );

    setActiveTokens({
      object: nextObj,
      anatomy: nextAnat,
      mood: nextMood,
      action: nextAct,
      legwear: nextLeg,
    });

    const newCount = mutationCount + 1;
    setMutationCount(newCount);

    if (autoCopy) {
      const copiedOk = await copyTextToClipboard(assembledPrompt);
      setIsCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2000);

      if (copiedOk) {
        showToast(
          `CHAOS #${String(newCount).padStart(3, '0')} [${targetTheme.code}] — FULL PROMPT COPIED!`
        );
      } else {
        showToast(`CHAOS #${String(newCount).padStart(3, '0')} SYNTHESIZED [${targetTheme.code}]`);
      }
    } else {
      showToast(`MUTATION #${String(newCount).padStart(3, '0')} SYNTHESIZED [${targetTheme.code}]`);
    }
  };

  const effectiveCliDisplay = buildEffectiveCliFlags(cliParams, mjVersion);

  const fullPrompt = assembleFullPrompt(
    activeTokens.object,
    activeTokens.anatomy,
    activeTokens.mood.promptPhrase,
    activeTokens.action,
    activeTokens.legwear,
    resolveIsBestiary(currentTheme),
    cliParams,
    mjVersion
  );

  // Copy to Clipboard Handler ("COPY")
  const handleCopyPrompt = async (textToCopy = fullPrompt) => {
    const ok = await copyTextToClipboard(textToCopy);
    if (ok) {
      setIsCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2000);
      showToast(`COPIED FULL PROMPT (${textToCopy.length} CHARS)`);
    } else {
      showToast('CLIPBOARD ACCESS FAILED — CLICK TEXTAREA TO COPY');
    }
  };

  const visibleThemes = getFilteredThemePool();

  return (
    <Box
      className={`min-h-screen font-sans antialiased selection:bg-[#0A0A0A] selection:text-[#F4ECD8] flex flex-col justify-between transition-colors duration-200 ${
        darkMode ? 'theme-obsidian bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A]'
      }`}
    >
      {/* ====================================================================
          SWISS BRUTALIST DARK MODE ("OBSIDIAN") GLOBAL PALETTE OVERRIDES
      ==================================================================== */}
      {darkMode && (
        <style>{`
          .theme-obsidian {
            background-color: #0D0D0D !important;
            color: #F4ECD8 !important;
          }
          .theme-obsidian .bg-white {
            background-color: #121212 !important;
            color: #F4ECD8 !important;
          }
          .theme-obsidian .bg-\\[\\#F4ECD8\\] {
            background-color: #1F1B16 !important;
            color: #F4ECD8 !important;
          }
          .theme-obsidian .bg-\\[\\#F4ECD8\\]\\/40,
          .theme-obsidian .bg-\\[\\#F4ECD8\\]\\/50,
          .theme-obsidian .bg-\\[\\#F4ECD8\\]\\/60,
          .theme-obsidian .bg-\\[\\#F4ECD8\\]\\/70 {
            background-color: #1A1713 !important;
            color: #F4ECD8 !important;
          }
          .theme-obsidian .text-\\[\\#0A0A0A\\] {
            color: #F4ECD8 !important;
          }
          .theme-obsidian .text-neutral-500,
          .theme-obsidian .text-neutral-600,
          .theme-obsidian .text-neutral-700,
          .theme-obsidian .text-neutral-800 {
            color: #A89F91 !important;
          }
          .theme-obsidian .border-\\[\\#0A0A0A\\],
          .theme-obsidian .divide-\\[\\#0A0A0A\\] > :not([hidden]) ~ :not([hidden]) {
            border-color: #F4ECD8 !important;
          }
          .theme-obsidian input,
          .theme-obsidian select,
          .theme-obsidian textarea {
            background-color: #161412 !important;
            color: #F4ECD8 !important;
            border-color: #F4ECD8 !important;
          }
          .theme-obsidian option {
            background-color: #161412 !important;
            color: #F4ECD8 !important;
          }
          .theme-obsidian .shadow-\\[6px_6px_0px_0px_\\#0A0A0A\\] {
            box-shadow: 6px 6px 0px 0px #F4ECD8 !important;
          }
          .theme-obsidian .shadow-\\[8px_8px_0px_0px_\\#0A0A0A\\] {
            box-shadow: 8px 8px 0px 0px #F4ECD8 !important;
          }
        `}</style>
      )}

      {/* ====================================================================
          GLUESTACK-STYLE SWISS BRUTALIST TOAST NOTIFICATION
      ==================================================================== */}
      {toastMessage && (
        <Box className="fixed bottom-6 right-6 z-50 max-w-md animate-bounce">
          <HStack
            space="md"
            className="bg-[#0A0A0A] text-[#F4ECD8] border-2 border-[#0A0A0A] shadow-[6px_6px_0px_0px_#F4ECD8,8px_8px_0px_0px_#0A0A0A] px-5 py-4"
          >
            <Box className="bg-[#F4ECD8] text-[#0A0A0A] p-1">
              <Check className="w-4 h-4 stroke-[3]" />
            </Box>
            <VStack space="none">
              <Text mono size="xs" className="uppercase tracking-widest text-neutral-400">
                SYSTEM_DISPATCH // OK
              </Text>
              <Text mono size="sm" className="font-bold tracking-wide text-[#F4ECD8]">
                {toastMessage}
              </Text>
            </VStack>
          </HStack>
        </Box>
      )}

      {/* ====================================================================
          TOP SWISS MASTHEAD (CLEANED PER RED MARKUP + NEW LOGO + MOOD + VERSIONS)
      ==================================================================== */}
      <header className="border-b-2 border-[#0A0A0A] bg-white sticky top-0 z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT HEADER CELL: DARK/LIGHT TOGGLE + BESPOKE GEOMETRIC SVG LOGO */}
          <Box className="lg:col-span-3 p-4 md:p-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0A] flex flex-col justify-between bg-white">
            <HStack className="justify-between items-center mb-3">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`flex items-center gap-2 px-3 py-1 font-mono text-[11px] font-black uppercase tracking-widest border-2 border-[#0A0A0A] cursor-pointer transition-all shadow-[3px_3px_0px_0px_#0A0A0A] active:translate-y-[1px] ${
                  darkMode
                    ? 'bg-[#F4ECD8] text-[#0A0A0A]'
                    : 'bg-[#0A0A0A] text-[#F4ECD8] hover:bg-neutral-800'
                }`}
              >
                {darkMode ? (
                  <>
                    <Sun className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>[ ☀ LIGHT // PARCHMENT ]</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>[ ☾ DARK // OBSIDIAN ]</span>
                  </>
                )}
              </button>
            </HStack>

            <Box className="py-1">
              <MutatorWordmarkSVG className="w-full max-w-[260px] h-auto" />
            </Box>
          </Box>

          {/* CENTER-LEFT HEADER CELL (BLUE + GREEN ZONES): CHARACTER STATES & MIDJOURNEY VERSIONS */}
          <Box className="lg:col-span-4 border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0A] flex flex-col divide-y-2 divide-[#0A0A0A] bg-white">
            {/* BLUE ZONE: CHARACTER MOOD / EXPRESSION SELECTOR */}
            <Box className="p-3.5 md:p-4 flex-1 flex flex-col justify-between bg-white">
              <HStack className="justify-between items-center mb-2">
                <HStack space="xs">
                  <span className="font-mono text-[10px] font-black bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5 uppercase">
                    MOOD
                  </span>
                  <Text mono size="xs" className="font-bold uppercase tracking-wider">
                    CHARACTER STATE
                  </Text>
                </HStack>

                <button
                  type="button"
                  onClick={() => setLockMood(!lockMood)}
                  className={`flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold border border-[#0A0A0A] cursor-pointer ${
                    lockMood
                      ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                      : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                  }`}
                >
                  {lockMood ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
                  {lockMood ? 'LOCKED' : 'OPEN'}
                </button>
              </HStack>

              <div className="flex flex-wrap gap-1.5">
                {CHARACTER_MOOD_OPTIONS.map((mood) => {
                  const isActive = selectedMoodId === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setSelectedMoodId(mood.id)}
                      className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border border-[#0A0A0A] cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                          : 'bg-[#F4ECD8]/60 text-[#0A0A0A] hover:bg-[#F4ECD8]'
                      }`}
                    >
                      {mood.label}
                    </button>
                  );
                })}
              </div>
            </Box>

            {/* GREEN ZONE: MIDJOURNEY VERSION SELECTOR (--v 8.2 DEFAULT, --v 8.1, --v 7 REMOVES --hd) */}
            <Box className="p-3.5 md:p-4 bg-[#F4ECD8]/50 flex flex-col justify-between">
              <HStack className="justify-between items-center mb-2">
                <HStack space="xs">
                  <span className="font-mono text-[10px] font-black bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5 uppercase">
                    VER
                  </span>
                  <Text mono size="xs" className="font-bold uppercase tracking-wider">
                    MODEL VERSION
                  </Text>
                </HStack>
                <Text mono size="xs" className="text-[10px] font-bold uppercase text-neutral-600">
                  {mjVersion === '--v 7' ? '--hd STRIPPED' : '--hd ACTIVE'}
                </Text>
              </HStack>

              <div className="grid grid-cols-3 border-2 border-[#0A0A0A] font-mono text-xs font-black">
                {MJ_VERSION_OPTIONS.map((ver, idx) => {
                  const active = mjVersion === ver.value;
                  return (
                    <button
                      key={ver.value}
                      type="button"
                      onClick={() => handleVersionChange(ver.value)}
                      className={`py-1.5 px-2 uppercase cursor-pointer transition-colors ${
                        idx < MJ_VERSION_OPTIONS.length - 1 ? 'border-r border-[#0A0A0A]' : ''
                      } ${
                        active
                          ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                          : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                      }`}
                    >
                      {ver.label}
                    </button>
                  );
                })}
              </div>
            </Box>
          </Box>

          {/* RIGHT HEADER CELL: CHAOS BUTTON (3/4) + MUTATION COUNTER (1/4) */}
          <Box className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-4 bg-[#F4ECD8]">
            <Box className="sm:col-span-3 p-4 md:p-5 border-b-2 sm:border-b-0 sm:border-r-2 border-[#0A0A0A] flex flex-col justify-between bg-[#F4ECD8]">
              <HStack className="justify-between items-center flex-wrap gap-2">
                <HStack space="sm">
                  <span className="bg-[#0A0A0A] text-[#F4ECD8] font-mono text-xs font-black px-2 py-0.5 uppercase">
                    ACTIVE DOMAIN // {currentTheme.code}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#0A0A0A] truncate max-w-[190px]">
                    {currentTheme.name}
                  </span>
                </HStack>
                <span className="font-mono text-xs font-bold bg-white border-2 border-[#0A0A0A] px-2 py-0.5">
                  #{String(currentTheme.index).padStart(2, '0')} / 32
                </span>
              </HStack>

              <Button
                variant="solid"
                size="xl"
                onClick={() => handleMutate(true, true)}
                className="w-full mt-3 py-5 px-5 bg-[#0A0A0A] text-[#F4ECD8] hover:bg-neutral-800 shadow-[6px_6px_0px_0px_#FFFFFF,8px_8px_0px_0px_#0A0A0A] active:translate-y-[2px] transition-all"
                title="Randomize theme and all parameters + automatically copy prompt to clipboard"
              >
                <Sparkles className={`w-5 h-5 shrink-0 ${isMutating ? 'animate-spin' : ''}`} />
                <span className="font-mono text-xs md:text-base font-black tracking-widest leading-none">
                  CHAOS // RANDOMIZE ALL + AUTO-COPY
                </span>
                <Copy className="w-4 h-4 shrink-0 ml-1 opacity-80" />
              </Button>
            </Box>

            <Box className="sm:col-span-1 p-4 md:p-5 flex flex-col justify-between bg-white">
              <Text mono size="xs" className="uppercase text-neutral-600">
                MUTATION COUNTER
              </Text>
              <Heading size="2xl" className="font-mono mt-1">
                {String(mutationCount).padStart(4, '0')}
              </Heading>
              <div className="h-2" />
            </Box>
          </Box>
        </div>
      </header>

      {/* ====================================================================
          MAIN 12-COLUMN SWISS MODULAR WORKSPACE GRID
      ==================================================================== */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#0A0A0A]">
        {/* ==================================================================
            LEFT COLUMN (5 COLS): PARAMETER CONTROLS & MUTATION MATRIX
        ================================================================== */}
        <section className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0A] flex flex-col justify-between bg-white">
          <div className="divide-y-2 divide-[#0A0A0A]">
            {/* SECTION HEADER (CLEANED — REMOVED RIGHT-SIDE CODE BADGE) */}
            <Box className="px-5 py-3 bg-[#0A0A0A] text-white flex items-center">
              <HStack space="sm">
                <Sliders className="w-4 h-4" />
                <Text mono size="xs" className="font-bold uppercase tracking-widest">
                  CONTROL MATRIX // VARIABLES 01—05
                </Text>
              </HStack>
            </Box>

            {/* 01 / THEME SELECTOR (32 THEMES + KINGDOM FILTER) */}
            <Box className="p-5 transition-colors hover:bg-neutral-50/60">
              <VStack space="sm">
                <HStack className="justify-between flex-wrap gap-1">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-white px-1.5 py-0.5">
                      01
                    </span>
                    <Heading size="xs">CURATED THEME ARCHIVE (32)</Heading>
                  </HStack>
                  <button
                    type="button"
                    onClick={() => setLockTheme(!lockTheme)}
                    className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] cursor-pointer ${
                      lockTheme ? 'bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    {lockTheme ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {lockTheme ? 'THEME LOCKED' : 'MUTATE THEME'}
                  </button>
                </HStack>

                {/* Kingdom Filter Tabs: ALL (32) | HUMAN GROTESQUE (01-24) | ANIMAL BESTIARY (25-32) */}
                <div className="grid grid-cols-3 border-2 border-[#0A0A0A] font-mono text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setDomainFilter('ALL')}
                    className={`py-1.5 px-2 uppercase cursor-pointer border-r border-[#0A0A0A] transition-colors ${
                      domainFilter === 'ALL'
                        ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                        : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    ALL (32)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDomainFilter('ANTHRO');
                      if (currentTheme.index >= 25) handleThemeSelect(THEME_DATABASE[0].id);
                    }}
                    className={`py-1.5 px-2 uppercase cursor-pointer border-r border-[#0A0A0A] transition-colors ${
                      domainFilter === 'ANTHRO'
                        ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                        : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    👤 HUMAN (01-24)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDomainFilter('ZOOTOMY');
                      if (currentTheme.index <= 24) handleThemeSelect(THEME_DATABASE[24].id);
                    }}
                    className={`py-1.5 px-2 uppercase cursor-pointer transition-colors ${
                      domainFilter === 'ZOOTOMY'
                        ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                        : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    🐾 BESTIARY (25-32)
                  </button>
                </div>

                <Select
                  value={selectedThemeId}
                  onValueChange={handleThemeSelect}
                  options={visibleThemes.map((t) => ({
                    index: t.index,
                    badge: t.index >= 25 ? 'BESTIARY' : 'ANTHRO',
                    label: t.name,
                    value: t.id,
                  }))}
                />

                <HStack className="justify-between pt-1">
                  <Text mono size="xs" className="text-neutral-500">
                    {currentTheme.index >= 25
                      ? '🐾 ANIMAL KINGDOM: CARAPACES, TRUNKS, TALONS & TENTACLES'
                      : '👤 CLASSIC GROTESQUE: ANATOMICAL ORGANS & LIMBS'}
                  </Text>
                  <button
                    type="button"
                    onClick={() => {
                      const randomTheme = pickRandom(visibleThemes, currentTheme);
                      handleThemeSelect(randomTheme.id);
                    }}
                    className="font-mono text-[11px] font-bold underline hover:bg-[#F4ECD8] px-1 cursor-pointer shrink-0"
                  >
                    RANDOM THEME ↻
                  </button>
                </HStack>
              </VStack>
            </Box>

            {/* 02 / ANTIQUE OBJECT INPUT */}
            <Box className="p-5 transition-colors hover:bg-neutral-50/60">
              <VStack space="sm">
                <HStack className="justify-between">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-white px-1.5 py-0.5">
                      02
                    </span>
                    <Heading size="xs">[ANTIQUE OBJECT] TORSO / BODY</Heading>
                  </HStack>
                  <HStack space="xs">
                    <button
                      type="button"
                      onClick={() => setCustomObject('')}
                      className="px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] bg-white hover:bg-[#F4ECD8] cursor-pointer"
                      title="Clear input to auto-randomize on Mutate"
                    >
                      CLEAR
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockObject(!lockObject)}
                      className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] cursor-pointer ${
                        lockObject ? 'bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                      }`}
                    >
                      {lockObject ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                      {lockObject ? 'LOCKED' : 'OPEN'}
                    </button>
                  </HStack>
                </HStack>

                <Input
                  value={customObject}
                  onChange={(e) => setCustomObject(e.target.value)}
                  placeholder={`Optional: e.g. "Meat grinder" (Empty = random ${currentTheme.code} object)`}
                />

                {/* Theme-specific Curated Quick Chips */}
                <Box className="pt-1">
                  <Text mono size="xs" className="text-neutral-500 mb-1.5 uppercase">
                    {currentTheme.code} CURATED OBJECT SPECIMENS (CLICK TO INJECT):
                  </Text>
                  <div className="flex flex-wrap gap-1.5">
                    {currentTheme.objects.map((obj, idx) => {
                      const isSelected = customObject === obj;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCustomObject(obj)}
                          className={`text-left text-[11px] font-mono px-2 py-1 border border-[#0A0A0A] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A0A0A] text-[#F4ECD8] font-bold'
                              : 'bg-[#F4ECD8]/60 text-[#0A0A0A] hover:bg-[#F4ECD8]'
                          }`}
                        >
                          {obj}
                        </button>
                      );
                    })}
                  </div>
                </Box>
              </VStack>
            </Box>

            {/* 03 / ANATOMICAL PART / ANIMAL FEATURE INPUT */}
            <Box className="p-5 transition-colors hover:bg-neutral-50/60">
              <VStack space="sm">
                <HStack className="justify-between">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-white px-1.5 py-0.5">
                      03
                    </span>
                    <Heading size="xs">
                      {currentTheme.index >= 25 ? '[BESTIARY / ZOOTOMY FEATURE]' : '[ANATOMY / ANIMAL FEATURE]'}
                    </Heading>
                  </HStack>
                  <HStack space="xs">
                    <button
                      type="button"
                      onClick={() => setCustomAnatomy('')}
                      className="px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] bg-white hover:bg-[#F4ECD8] cursor-pointer"
                      title="Clear input to auto-randomize on Mutate"
                    >
                      CLEAR
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockAnatomy(!lockAnatomy)}
                      className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] cursor-pointer ${
                        lockAnatomy ? 'bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                      }`}
                    >
                      {lockAnatomy ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                      {lockAnatomy ? 'LOCKED' : 'OPEN'}
                    </button>
                  </HStack>
                </HStack>

                <Input
                  value={customAnatomy}
                  onChange={(e) => setCustomAnatomy(e.target.value)}
                  placeholder={`Optional: e.g. "Lobster carapace" or "Elephant trunk" (Empty = random)`}
                />

                {/* Theme-specific Curated Anatomy Chips */}
                <Box className="pt-1">
                  <Text mono size="xs" className="text-neutral-500 mb-1.5 uppercase">
                    {currentTheme.code} {currentTheme.index >= 25 ? 'ANIMAL KINGDOM SPECIMENS:' : 'GROTESQUE ANATOMY SPECIMENS:'}
                  </Text>
                  <div className="flex flex-wrap gap-1.5">
                    {currentTheme.anatomy.map((anat, idx) => {
                      const isSelected = customAnatomy === anat;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCustomAnatomy(anat)}
                          className={`text-left text-[11px] font-mono px-2 py-1 border border-[#0A0A0A] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A0A0A] text-[#F4ECD8] font-bold'
                              : 'bg-[#F4ECD8]/60 text-[#0A0A0A] hover:bg-[#F4ECD8]'
                          }`}
                        >
                          {anat}
                        </button>
                      );
                    })}
                  </div>
                </Box>
              </VStack>
            </Box>

            {/* 04 / ACTION OR POSE SELECTOR */}
            <Box className="p-5 transition-colors hover:bg-neutral-50/60">
              <VStack space="sm">
                <HStack className="justify-between">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-white px-1.5 py-0.5">
                      04
                    </span>
                    <Heading size="xs">[SPECIFIC ACTION / POSE]</Heading>
                  </HStack>
                  <button
                    type="button"
                    onClick={() => setLockAction(!lockAction)}
                    className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] cursor-pointer ${
                      lockAction ? 'bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    {lockAction ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {lockAction ? 'LOCKED' : 'OPEN'}
                  </button>
                </HStack>

                <Select
                  value={selectedAction}
                  onValueChange={setSelectedAction}
                  options={ACTION_OPTIONS.map((act, i) => ({
                    index: i + 1,
                    label: act,
                    value: act,
                  }))}
                />
              </VStack>
            </Box>

            {/* 05 / STOCKINGS & LEGWEAR SELECTOR */}
            <Box className="p-5 transition-colors hover:bg-neutral-50/60">
              <VStack space="sm">
                <HStack className="justify-between">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-white px-1.5 py-0.5">
                      05
                    </span>
                    <Heading size="xs">[STOCKINGS / LEGWEAR / MOVEMENT]</Heading>
                  </HStack>
                  <button
                    type="button"
                    onClick={() => setLockLegwear(!lockLegwear)}
                    className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#0A0A0A] cursor-pointer ${
                      lockLegwear ? 'bg-[#0A0A0A] text-[#F4ECD8]' : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    {lockLegwear ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {lockLegwear ? 'LOCKED' : 'OPEN'}
                  </button>
                </HStack>

                <Select
                  value={selectedLegwear}
                  onValueChange={setSelectedLegwear}
                  options={LEGWEAR_OPTIONS.map((leg, i) => ({
                    index: i + 1,
                    label: leg,
                    value: leg,
                  }))}
                />
              </VStack>
            </Box>
          </div>

          {/* MASSIVE BRUTALIST "MUTATE" TRIGGER (CLEANED — REMOVED SUB-FOOTER BAR) */}
          <Box className="p-5 bg-[#F4ECD8] border-t-2 border-[#0A0A0A]">
            <Button
              variant="solid"
              size="xl"
              onClick={() => handleMutate(false)}
              className={`w-full py-6 shadow-[6px_6px_0px_0px_#0A0A0A] hover:shadow-[3px_3px_0px_0px_#0A0A0A] transition-all ${
                isMutating ? 'scale-[0.99] bg-neutral-800' : ''
              }`}
            >
              <Shuffle className={`w-6 h-6 stroke-[2.5] ${isMutating ? 'animate-spin' : ''}`} />
              <span>MUTATE SPECIMEN</span>
            </Button>
          </Box>
        </section>

        {/* ==================================================================
            RIGHT COLUMN (7 COLS): CLI FLAGS, PROMPT OUTPUT, COPY & MOVED SUMMARY
        ================================================================== */}
        <section className="lg:col-span-7 flex flex-col justify-between bg-white divide-y-2 divide-[#0A0A0A]">
          {/* ================================================================
              06 // PROMPT VARIABLES & CLI FLAGS BOX
          ================================================================ */}
          <Box className="p-5 bg-[#F4ECD8]/60">
            <VStack space="sm">
              <HStack className="justify-between flex-wrap gap-2">
                <HStack space="sm">
                  <span className="font-mono text-xs font-bold bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5">
                    06
                  </span>
                  <Terminal className="w-4 h-4" />
                  <Heading size="xs">PROMPT VARIABLES & CLI FLAGS (APPENDED TO END)</Heading>
                </HStack>

                <HStack space="xs" className="flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setCliParams(DEFAULT_CLI_PARAMS);
                      setMjVersion('--v 8.2');
                      showToast('RESTORED DEFAULT CLI PARAMETERS (--v 8.2)');
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border border-[#0A0A0A] bg-white text-[#0A0A0A] hover:bg-[#F4ECD8] cursor-pointer"
                    title="Reset to --chaos 99 --raw --profile a96bwng 22wydg9 --stylize 999 --hd --v 8.2"
                  >
                    <RotateCcw className="w-3 h-3" />
                    RESET DEFAULT
                  </button>

                  <button
                    type="button"
                    onClick={() => setLockCliParams(!lockCliParams)}
                    className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold border border-[#0A0A0A] cursor-pointer ${
                      lockCliParams
                        ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                        : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    {lockCliParams ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {lockCliParams ? 'LOCK PARAMETERS' : 'PARAMETERS UNLOCKED'}
                  </button>
                </HStack>
              </HStack>

              <Input
                value={cliParams}
                onChange={(e) => setCliParams(e.target.value)}
                placeholder={DEFAULT_CLI_PARAMS}
                className="font-bold tracking-wide"
              />

              {/* Quick Moodboard / Parameter Switcher Chips + Anatomy Tail Mode */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {CLI_PRESET_CHIPS.map((preset, idx) => {
                    const normalizedPreset =
                      mjVersion === '--v 7'
                        ? preset.value.replace(/(?:^|\s)--hd(?=\s|$)/gi, ' ').replace(/\s+/g, ' ').trim()
                        : preset.value;
                    const active = cliParams.trim() === normalizedPreset;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCliParams(normalizedPreset)}
                        className={`text-[10px] font-mono px-2 py-0.5 border border-[#0A0A0A] cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#0A0A0A] text-[#F4ECD8] font-bold'
                            : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Smart Suffix Mode Toggle */}
                <button
                  type="button"
                  onClick={() =>
                    setLimbMode((prev) =>
                      prev === 'AUTO' ? 'ZOOTOMY' : prev === 'ZOOTOMY' ? 'ANTHRO' : 'AUTO'
                    )
                  }
                  className="text-[10px] font-mono font-bold px-2 py-0.5 border border-[#0A0A0A] bg-white text-[#0A0A0A] cursor-pointer"
                  title="Controls whether the prompt closes with Fleshy Human Limbs or Animal Chitin/Scales/Hide"
                >
                  LIMB SUFFIX: {limbMode} ({resolveIsBestiary(currentTheme) ? '🐾 ZOOTOMY' : '👤 FLESHY'})
                </button>
              </div>
            </VStack>
          </Box>

          {/* CENTER WORKSPACE: MASTER PROMPT OUTPUT & MASSIVE COPY ACTION (CLEANED STRIPS) */}
          <Box className="p-5 md:p-8 flex-1 flex flex-col justify-between bg-white">
            <VStack space="md" className="flex-1 flex flex-col">
              <HStack className="justify-between flex-wrap gap-2">
                <HStack space="sm">
                  <span className="bg-[#0A0A0A] text-[#F4ECD8] font-mono text-xs font-bold px-2 py-0.5">
                    OUTPUT // TERMINAL
                  </span>
                  <Heading size="md">GENERATED SURREALIST PROMPT</Heading>
                </HStack>

                <HStack space="sm">
                  <button
                    type="button"
                    onClick={() => setViewHighlightMode(!viewHighlightMode)}
                    className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono border-2 border-[#0A0A0A] cursor-pointer transition-colors ${
                      viewHighlightMode
                        ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                        : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {viewHighlightMode ? 'VIEW: RAW TEXTAREA' : 'VIEW: TOKEN X-RAY'}
                  </button>
                </HStack>
              </HStack>

              {/* Toggleable Read-Only Gluestack Textarea OR Color-Coded Token X-Ray */}
              {!viewHighlightMode ? (
                <Box className="relative flex-1 flex flex-col">
                  <Textarea
                    readOnly
                    value={fullPrompt}
                    rows={11}
                    className="flex-1 min-h-[290px] shadow-[6px_6px_0px_0px_#0A0A0A]"
                    onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                  />
                </Box>
              ) : (
                <Box className="flex-1 min-h-[290px] bg-[#F4ECD8] border-2 border-[#0A0A0A] p-5 md:p-6 font-mono text-sm md:text-base leading-relaxed shadow-[6px_6px_0px_0px_#0A0A0A]">
                  <span className="text-neutral-600">{MASTER_STYLE_PREFIX}</span>
                  <span className="bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5 font-bold">
                    {activeTokens.object.charAt(0).toUpperCase() + activeTokens.object.slice(1)}
                  </span>
                  <span className="text-[#0A0A0A] font-semibold"> serves as a torso/body, with </span>
                  <span className="bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5 font-bold">
                    {activeTokens.anatomy}
                  </span>
                  {activeTokens.mood.promptPhrase && (
                    <>
                      <span className="text-[#0A0A0A] font-semibold">, </span>
                      <span className="bg-white border border-[#0A0A0A] px-1.5 py-0.5 font-bold text-[#0A0A0A]">
                        {activeTokens.mood.promptPhrase}
                      </span>
                      <span className="text-[#0A0A0A] font-semibold">, </span>
                    </>
                  )}
                  <span className="text-[#0A0A0A] font-semibold"> merging into it </span>
                  <span className="underline decoration-2 bg-white px-1 font-bold text-[#0A0A0A]">
                    {activeTokens.action}
                  </span>
                  <span className="text-[#0A0A0A] font-semibold">, </span>
                  <span className="underline decoration-2 bg-white px-1 font-bold text-[#0A0A0A]">
                    {activeTokens.legwear}
                  </span>
                  <span className="text-neutral-600">
                    . {resolveAnatomyTail(currentTheme)}{' '}
                  </span>
                  {effectiveCliDisplay && (
                    <span className="bg-[#0A0A0A] text-[#F4ECD8] px-1.5 py-0.5 font-bold">
                      {effectiveCliDisplay}
                    </span>
                  )}
                </Box>
              )}

              {/* MASSIVE "COPY" ACTION BUTTON */}
              <Box className="pt-2">
                <Button
                  variant="parchment"
                  size="xl"
                  onClick={() => handleCopyPrompt(fullPrompt)}
                  className="w-full py-6 text-lg md:text-2xl font-black tracking-tight border-2 border-[#0A0A0A] shadow-[8px_8px_0px_0px_#0A0A0A] hover:shadow-[4px_4px_0px_0px_#0A0A0A] transition-all"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-6 h-6 stroke-[3]" />
                      <span>COPIED FULL PROMPT ({fullPrompt.length} CHARS)</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-6 h-6 stroke-[2.5]" />
                      <span>COPY</span>
                    </>
                  )}
                </Button>
              </Box>
            </VStack>
          </Box>

          {/* RELOCATED YELLOW SECTION: ACTIVE VARIABLE SUMMARY STRIP AT BOTTOM OF RIGHT COLUMN */}
          <Box className="bg-[#F4ECD8]/40">
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#0A0A0A] border-b border-[#0A0A0A]">
              <Box className="p-3.5">
                <HStack className="justify-between mb-1">
                  <Text mono size="xs" className="font-bold uppercase text-neutral-500">
                    [02] TORSO OBJECT
                  </Text>
                  {lockObject && <Lock className="w-3 h-3 text-[#0A0A0A]" />}
                </HStack>
                <Text mono size="xs" className="font-bold text-[#0A0A0A] line-clamp-2">
                  {activeTokens.object}
                </Text>
              </Box>
              <Box className="p-3.5">
                <HStack className="justify-between mb-1">
                  <Text mono size="xs" className="font-bold uppercase text-neutral-500">
                    [03] MERGING ANATOMY
                  </Text>
                  {lockAnatomy && <Lock className="w-3 h-3 text-[#0A0A0A]" />}
                </HStack>
                <Text mono size="xs" className="font-bold text-[#0A0A0A] line-clamp-2">
                  {activeTokens.anatomy}
                </Text>
              </Box>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#0A0A0A]">
              <Box className="p-3.5">
                <HStack className="justify-between mb-1">
                  <Text mono size="xs" className="font-bold uppercase text-neutral-500">
                    [MOOD] CHARACTER STATE
                  </Text>
                  {lockMood && <Lock className="w-3 h-3 text-[#0A0A0A]" />}
                </HStack>
                <Text mono size="xs" className="font-bold text-[#0A0A0A] line-clamp-2">
                  {activeTokens.mood.label}
                  {activeTokens.mood.promptPhrase ? ` — ${activeTokens.mood.promptPhrase}` : ' (NEUTRAL)'}
                </Text>
              </Box>
              <Box className="p-3.5">
                <HStack className="justify-between mb-1">
                  <Text mono size="xs" className="font-bold uppercase text-neutral-500">
                    [04] POSE / ACTION
                  </Text>
                  {lockAction && <Lock className="w-3 h-3 text-[#0A0A0A]" />}
                </HStack>
                <Text mono size="xs" className="font-bold text-[#0A0A0A] line-clamp-2">
                  {activeTokens.action}
                </Text>
              </Box>
              <Box className="p-3.5">
                <HStack className="justify-between mb-1">
                  <Text mono size="xs" className="font-bold uppercase text-neutral-500">
                    [05] LEGWEAR SPEC
                  </Text>
                  {lockLegwear && <Lock className="w-3 h-3 text-[#0A0A0A]" />}
                </HStack>
                <Text mono size="xs" className="font-bold text-[#0A0A0A] line-clamp-2">
                  {activeTokens.legwear}
                </Text>
              </Box>
            </div>
          </Box>
        </section>
      </main>

      {/* ====================================================================
          FOOTER: 32-DOMAIN DIRECTORY QUICK-INDEX MATRIX (HEADER REMOVED PER RED MARKUP)
      ==================================================================== */}
      <footer className="bg-[#F4ECD8] border-b-2 border-[#0A0A0A]">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 divide-x divide-y divide-[#0A0A0A]">
          {THEME_DATABASE.map((theme) => {
            const active = theme.id === selectedThemeId;
            const isZootomy = theme.index >= 25;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => handleThemeSelect(theme.id)}
                className={`p-3 text-left transition-colors cursor-pointer flex flex-col justify-between h-24 ${
                  active
                    ? 'bg-[#0A0A0A] text-[#F4ECD8]'
                    : isZootomy
                    ? 'bg-[#F4ECD8]/70 text-[#0A0A0A] hover:bg-[#F4ECD8]'
                    : 'bg-white text-[#0A0A0A] hover:bg-[#F4ECD8]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[10px] font-bold opacity-80">
                    {String(theme.index).padStart(2, '0')} // {theme.code}
                  </span>
                  <span className="font-mono text-[9px] px-1 border border-current">
                    {isZootomy ? '🐾 ZOO' : '👤 ANT'}
                  </span>
                </div>
                <p className="font-sans text-xs font-bold leading-tight line-clamp-2 mt-1">
                  {theme.name}
                </p>
              </button>
            );
          })}
        </div>
      </footer>
    </Box>
  );
}