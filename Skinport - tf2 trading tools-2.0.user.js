// ==UserScript==
// @name         Skinport - tf2 trading tools
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  Adds direct links to backpack.tf profile, classifieds (with filters), and mannco.store on Skinport TF2 item drop-down menus
// @author       Maciejang
// @homepageURL  https://github.com/Maciejang/skinport-tamper-monkey-tf2-tools
// @match        https://skinport.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=skinport.com
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    const EFFECTS_LIST = {
  "3004": "'72",
  "91": "Abduction",
  "125": "Abyssal Aura",
  "3024": "Accursed",
  "59": "Aces High",
  "3017": "Acidic Bubbles of Envy",
  "306": "Acidic Climate",
  "178": "Aggradation",
  "3252": "Alluring Snow Festival",
  "82": "Amaranthine",
  "3168": "Amatory",
  "3238": "Amethyst Gale",
  "3073": "Amethyst Winds",
  "3178": "Amplifying Aura",
  "303": "Amygdala",
  "401": "Analog Fortress",
  "98": "Ancient Codex",
  "105": "Ancient Eldritch",
  "197": "Ancient Specter",
  "69": "Anti-Freeze",
  "3051": "Apotheosis",
  "305": "Arachne's Web",
  "3047": "Arachnid Assault",
  "73": "Arcana",
  "3039": "Arcane Assistance",
  "3033": "Arctic Aurora",
  "3141": "Arctic Delight",
  "221": "Ardent Antlers",
  "181": "Ardentum Saturnalis",
  "148": "Aromatica",
  "3052": "Ascension",
  "3038": "Astral Presence",
  "92": "Atomic",
  "254": "Audiophile",
  "3094": "Aurelian Seal",
  "3219": "Aurora Aura",
  "3071": "Aurora Australis",
  "3070": "Aurora Borealis",
  "3072": "Aurora Polaris",
  "369": "Aurora Skies",
  "418": "Autumn Breeze",
  "3126": "Autumn Leaves",
  "3190": "Award Winning",
  "330": "Baron's Cherished Chaplet",
  "3118": "Beaming Beacon",
  "151": "Bee Swarm",
  "3023": "Bewitched",
  "349": "Bewitching Bugs",
  "374": "Blades of Betrayal",
  "3091": "Blazed Brew",
  "3119": "Blazing Beacon",
  "233": "Blazing Fireworks",
  "439": "Blessed Snowflakes",
  "170": "Blighted Snowstorm",
  "413": "Blissful Butterflies",
  "30": "Blizzardy Storm",
  "3100": "Bloody Grip",
  "3117": "Blooming Beacon",
  "425": "Boil n' Toil",
  "81": "Bonzo the All-Gnawing",
  "3248": "Boreal Maelstrom",
  "3113": "Boundless Blizzard",
  "3165": "Bountiful Riches",
  "111": "Brain Drain",
  "290": "Bubble Breeze",
  "34": "Bubbling",
  "13": "Burning Flames",
  "3216": "Burning Sensation",
  "346": "Butterfly Season",
  "396": "Calm Snowfall",
  "385": "Candle Flame",
  "3153": "Carioca's Call",
  "39": "Cauldron Bubbles",
  "3061": "Cavalier de Carte",
  "429": "Celestial Aegis",
  "431": "Celestial Dial",
  "432": "Celestial Gyre",
  "286": "Celestial Starburst",
  "293": "Celestial Summit",
  "3105": "Charged Arcane",
  "3177": "Charging Catalyst",
  "3222": "Chilling Mist",
  "75": "Chiroptera Venenata",
  "393": "Chromatic Blaze",
  "149": "Chromatica",
  "19": "Circling Heart",
  "18": "Circling Peace Sign",
  "11": "Circling TF Logo",
  "3223": "Circuit Break",
  "121": "Clairvoyance",
  "58": "Cloud 9",
  "38": "Cloudy Moon",
  "243": "Cold Cosmos",
  "4": "Community Sparkle",
  "433": "Company Gift",
  "207": "Condescending Embrace",
  "3182": "Confetti Celebration",
  "250": "Contagious Eruption",
  "3107": "Convulsive Fiery",
  "703": "Cool",
  "274": "Cosmic Constellations",
  "3048": "Creepy Crawlies",
  "3130": "Cremation",
  "224": "Crustacean Sensation",
  "405": "Cryogenic",
  "365": "Crystal Crown",
  "336": "Cuban Smoke",
  "390": "Current Conductor",
  "3060": "Cursed Confinement",
  "264": "Cursed Forever!",
  "3134": "Dark Twilight",
  "79": "Darkblaze",
  "251": "Daydream Eruption",
  "276": "Dazzling Constellations",
  "232": "Dazzling Fireworks",
  "3127": "Dead Man's Party",
  "60": "Dead Presidents",
  "3104": "Death Grip",
  "90": "Death at Dusk",
  "100": "Death by Disco",
  "376": "Death's Daggers",
  "381": "Decimating Wind",
  "3229": "Deep Dive",
  "3124": "Deep-Sea Devourer",
  "3115": "Deepsea Rave",
  "139": "Defragmenting Reality",
  "359": "Delightful Doves",
  "3049": "Delightful Star",
  "80": "Demonflame",
  "299": "Demonic Impaler",
  "3163": "Desert Wind",
  "190": "Devilish Diablo",
  "62": "Disco Beat Down",
  "3137": "Distant Desire",
  "168": "Distant Dream",
  "342": "Distant Drift",
  "3151": "Distress Signal",
  "167": "Divine Desire",
  "253": "Divine Sunlight",
  "3145": "Dragonflies' Embrace",
  "3148": "Dragonflies' Lucent",
  "3147": "Dragonflies' Nature",
  "373": "Drunkard",
  "258": "Eerie Kraken",
  "3027": "Eerie Lightning",
  "40": "Eerie Orbiting Fire",
  "106": "Eldritch Flame",
  "3125": "Eldritch Horror",
  "3135": "Eldritch Rift",
  "94": "Electric Hat Protector",
  "3230": "Electric Impulse",
  "3149": "Electrocution",
  "67": "Electrostatic",
  "3170": "Electrum",
  "3157": "Elemental",
  "3041": "Emerald Allurement",
  "3025": "Enchanted",
  "204": "Energetic Haunter",
  "704": "Energy Orb",
  "103": "Ether Trail",
  "129": "Ethereal Essence",
  "199": "Eyes of Molten",
  "421": "Fable Feathers",
  "423": "Fable Quills",
  "324": "Fairy Lights",
  "321": "Festive Falling Star",
  "3081": "Festive Fever",
  "223": "Festive Lights",
  "3035": "Festive Spirit",
  "3108": "Festivized Formation",
  "3154": "Fiesta Royale",
  "122": "Fifth Dimension",
  "435": "Fimbulwinter",
  "291": "Fireflies",
  "37": "Flaming Lantern",
  "3018": "Flammable Bubbles of Attraction",
  "186": "Flavorsome Sunset",
  "3120": "Floppin' Frenzy",
  "416": "Flor de Muerto",
  "410": "Floral Growth",
  "231": "Flourishing Passion",
  "215": "Flurry Rush",
  "239": "Flying Lights",
  "263": "Forever and Forever!",
  "3209": "Fossil Fueled",
  "3005": "Fountain of Delight",
  "136": "Fragmented Gluons",
  "138": "Fragmented Photons",
  "137": "Fragmented Quarks",
  "141": "Fragmenting Reality",
  "182": "Fragrancium Elementalis",
  "354": "Frankencharged",
  "202": "Frantic Spooker",
  "203": "Frightened Poltergeist",
  "152": "Frisky Fireflies",
  "372": "Frisky Morning",
  "87": "Frostbite",
  "226": "Frosted Decadence",
  "3050": "Frosted Star",
  "394": "Frostfire",
  "315": "Frosty Flavours",
  "3084": "Frosty Silver",
  "164": "Frozen Fractals",
  "135": "Frozen Icefall",
  "377": "Fully Charged",
  "3218": "Galactic Cloud",
  "97": "Galactic Codex",
  "3132": "Galactic Connection",
  "3217": "Galactic Dust",
  "351": "Galactic Flame",
  "114": "Galactic Gateway",
  "3067": "Galvanic Defiance",
  "3239": "Gamma Rays",
  "3233": "Geiger Breaker",
  "28": "Genteel Smoke",
  "172": "Genus Plasmos",
  "3012": "Ghastly Ghosts",
  "85": "Ghastly Ghosts Jr",
  "127": "Ghastly Grove",
  "420": "Ghost Swirl",
  "368": "Ghosts of Smissmas Time",
  "437": "Gilded Snowflakes",
  "3085": "Glamorous Dazzle",
  "3138": "Glamorous Glance",
  "238": "Glimmering Fireworks",
  "210": "Glittering Juniper",
  "285": "Global Clusters",
  "237": "Glowing Fireworks",
  "3159": "Godlike",
  "3083": "Golden Glimmer",
  "3074": "Golden Gusts",
  "311": "Goldstruck",
  "3031": "Good-Hearted Goodies",
  "162": "Gourdian Angel",
  "3236": "Gradient Gale",
  "3156": "Grand Jubilee",
  "160": "Gravelly Ghoul",
  "71": "Green Black Hole",
  "6": "Green Confetti",
  "9": "Green Energy",
  "156": "Green Giggler",
  "424": "Grudge n' Drudge",
  "367": "Halcyon Halo",
  "279": "Hard Carry",
  "45": "Harvest Moon",
  "3129": "Haunted Cremation",
  "261": "Haunted Forever!",
  "8": "Haunted Ghosts",
  "257": "Haunted Kraken",
  "3205": "Haunted Mist",
  "3011": "Haunted Phantasm",
  "86": "Haunted Phantasm Jr",
  "267": "Haunted Wick",
  "356": "Haunting Haze",
  "3203": "Hazardous Gas",
  "113": "Head of Steam",
  "3183": "Heavy Rain",
  "78": "Hellfire",
  "3013": "Hellish Inferno",
  "297": "Hellspawned Horns",
  "3243": "Hexed Helix",
  "220": "Holiday Horns",
  "3063": "Hollow Flourish",
  "3003": "Holy Grail",
  "260": "Horsemann's Hack",
  "206": "Hospitable Festivity",
  "701": "Hot",
  "309": "Icestruck",
  "3196": "Iconic Outline",
  "340": "Ignited Crest",
  "3015": "Infernal Flames",
  "3103": "Infernal Grip",
  "3016": "Infernal Smoke",
  "195": "Infernal Wraith",
  "188": "Iridescence",
  "702": "Isotope",
  "101": "It's a Mystery to Everyone",
  "102": "It's a Puzzle to Me",
  "46": "It's a Secret to Everybody",
  "3029": "Jarate Shock",
  "281": "Jellyfish Field",
  "283": "Jellyfish Hunter",
  "284": "Jellyfish Jam",
  "155": "Kaleidoscope",
  "56": "Kill-a-Watt",
  "43": "Knifestorm",
  "329": "Knight's Prideful Spirit",
  "157": "Laugh-O-Lantern",
  "165": "Lavender Landfall",
  "3188": "Lavender Sensation",
  "3162": "Legacy Logo",
  "241": "Limelight",
  "3093": "Linguistic Deviation",
  "3200": "Lost Signal",
  "3181": "Lovable Confetti",
  "327": "Loyalist's Coronet",
  "179": "Lucidation",
  "3225": "Luminous Drift",
  "3227": "Luminous Shift",
  "322": "Lunar Lights",
  "331": "Lure of the Deep",
  "3167": "Luxurious Lover",
  "334": "Magenta Monstrum",
  "3064": "Magic Shuffle",
  "3036": "Magical Spirit",
  "95": "Magnetic Hat Protector",
  "3176": "Magnifying Momentum",
  "266": "Malevolent Monoculi",
  "3088": "Marigold Ritual",
  "12": "Massed Flies",
  "3010": "Mega Strike",
  "3241": "Meltdown",
  "337": "Melting Mohawk",
  "65": "Memory Leak",
  "124": "Menacing Miasma",
  "61": "Miami Nights",
  "403": "Midnight Frostfall",
  "3112": "Midnight Sparklers",
  "3008": "Midnight Whirlwind",
  "317": "Mint Frost",
  "3077": "Minty Cypress",
  "175": "Mirthful Mistletoe",
  "44": "Misty Skull",
  "88": "Molten Mallard",
  "3164": "Monsoon Season",
  "3211": "Morbidly Beast",
  "89": "Morning Glory",
  "265": "Moth Plague",
  "292": "Mountain Halo",
  "271": "Musical Maelstrom",
  "3092": "Mysterious Mixture",
  "3179": "Mystic Fusion",
  "3253": "Mystic Snow Festival",
  "128": "Mystical Medley",
  "325": "Natural Lights",
  "99": "Nebula",
  "104": "Nether Trail",
  "3030": "Nether Void",
  "3069": "Nether Wisps",
  "107": "Neutron Star",
  "308": "Nightmarish Storm",
  "318": "North Star",
  "3221": "Northern Nights",
  "31": "Nuts n' Bolts",
  "3180": "Obnoxious Confetti",
  "3199": "Ocean Reef",
  "382": "Ocean Swirl",
  "399": "Old Hire",
  "3022": "Ominous Night",
  "200": "Ominous Stare",
  "120": "Omniscient Orb",
  "112": "Open Mind",
  "3192": "Operatic Triumph",
  "33": "Orbiting Fire",
  "32": "Orbiting Planets",
  "3249": "Ornamental Orb",
  "307": "Otherworldly Weather",
  "379": "Overcharged",
  "66": "Overclocked",
  "345": "Overdrive",
  "171": "Pale Nimbus",
  "3121": "Pastel Trance",
  "185": "Perennial Petals",
  "3139": "Permafrost Essence",
  "3143": "Petal Prance",
  "3204": "Phantasmal Fog",
  "196": "Phantom Crown",
  "355": "Phantom Plague",
  "63": "Phosphorous",
  "380": "Piercing Headache",
  "371": "Playful Aurora",
  "158": "Plum Prankster",
  "76": "Poisoned Shadows",
  "3019": "Poisonous Bubbles of Regret",
  "218": "Polar Forecast",
  "408": "Polar Prism",
  "3128": "Potion Explosion",
  "3174": "Power Pressure",
  "68": "Power Surge",
  "320": "Prettiest Star",
  "3232": "Primordial Ooze",
  "3097": "Prismatic Haze",
  "211": "Prismatic Pine",
  "150": "Prismatica",
  "3078": "Pristine Pine",
  "348": "Psycho-Delic",
  "201": "Pumpkin Moon",
  "163": "Pumpkin Party",
  "3184": "Pumpkin Patch",
  "3090": "Pungent Poison",
  "7": "Purple Confetti",
  "10": "Purple Energy",
  "145": "Pyroland Daydream",
  "159": "Pyroland Nightmare",
  "3042": "Pyrophoric Personality",
  "314": "Radiant Legacy",
  "312": "Radiant Rivalry",
  "3242": "Radioactive",
  "335": "Rainbow Reverie",
  "341": "Rare Shine",
  "187": "Raspberry Bloom",
  "358": "Ravenous Ravens",
  "244": "Refracting Fractals",
  "142": "Refragmenting Reality",
  "3053": "Reindoonicorn Rancher",
  "177": "Resonation",
  "193": "Restless Wraiths",
  "300": "Revenant's Rack",
  "183": "Reverium Irregularis",
  "352": "Revived Recharge",
  "117": "Ring of Fire",
  "3098": "Rising Ritual",
  "3246": "Rivalry Surge",
  "3020": "Roaring Rockets",
  "72": "Roboactive",
  "3095": "Runic Imprisonment",
  "3171": "Sakura Blessings",
  "288": "Sakura Smoke Bomb",
  "392": "Sandy",
  "295": "Sapped",
  "339": "Scorched Scalp",
  "14": "Scorching Flames",
  "3215": "Scorching Sensation",
  "426": "Screaming Soul",
  "3006": "Screaming Tiger",
  "427": "Screeching Soul",
  "3194": "Seamine",
  "15": "Searing Plasma",
  "360": "Searing Stove",
  "3136": "Selfless Sensation",
  "173": "Serenus Lumen",
  "191": "Severed Serration",
  "3202": "Shark Attack",
  "234": "Shimmering Fireworks",
  "3056": "Shimmering Lights",
  "370": "Shining Bokeh",
  "219": "Shining Stag",
  "242": "Shining Star",
  "3001": "Showstopper",
  "3228": "Showtime Spotlights",
  "192": "Shrieking Shades",
  "428": "Shrieking Soul",
  "3235": "Shroud of Darkness",
  "3009": "Silver Cyclone",
  "273": "Silver Serenade",
  "301": "Sixth Sense",
  "364": "Sizzling",
  "387": "Sizzling Aroma",
  "3007": "Skill Gotten Gains",
  "3075": "Smissmas Swirls",
  "205": "Smissmas Tree",
  "35": "Smoking",
  "153": "Smoldering Spirits",
  "3213": "Snow Dome",
  "144": "Snowblinded",
  "3131": "Snowfall",
  "143": "Snowfallen",
  "3185": "Snowy Day",
  "3186": "Snowy Spirit",
  "3114": "Solar Scorched",
  "409": "Solar Singed",
  "77": "Something Burning This Way Comes",
  "259": "Soulful Slice",
  "255": "Soundwave",
  "216": "Spark of Smissmas",
  "236": "Sparkling Fireworks",
  "134": "Sparkling Lights",
  "209": "Sparkling Spruce",
  "3079": "Sparkly Spruce",
  "166": "Special Snowfall",
  "3037": "Spectral Escort",
  "350": "Spectral Fire",
  "3059": "Spectral Shackles",
  "3014": "Spectral Swirl",
  "270": "Spectral Wick",
  "395": "Spectrum Inferno",
  "74": "Spellbound",
  "3043": "Spellbound Aspect",
  "212": "Spiraling Lights",
  "419": "Spirit Swirl",
  "3250": "Splendent Snow Festival",
  "3206": "Split Malice",
  "3021": "Spooky Night",
  "228": "Sprinkled Delights",
  "3111": "Squash n' Twist",
  "249": "Stardust",
  "214": "Stardust Pathway",
  "83": "Stare from Beyond",
  "248": "Starfire",
  "278": "Starlight Haze",
  "247": "Starlush",
  "109": "Starstorm Insomnia",
  "110": "Starstorm Slumber",
  "245": "Startrance",
  "3026": "Static Mist",
  "3044": "Static Shock",
  "36": "Steaming",
  "294": "Stellar Ascent",
  "412": "Stellar Orbit",
  "47": "Stormy 13th Hour",
  "29": "Stormy Storm",
  "180": "Stunning",
  "93": "Subatomic",
  "3087": "Sublime Snowstorm",
  "3198": "Subtle Silhouette",
  "3234": "Sulfuric Acid",
  "64": "Sulphurous",
  "3201": "Summer Wave",
  "17": "Sunbeams",
  "287": "Sylicone Succiduous",
  "256": "Synesthesia",
  "277": "Tainted Frost",
  "3193": "Tangled Lights",
  "3210": "Tar Pit",
  "397": "Team Recognition",
  "3160": "Teamwork Valorance",
  "189": "Tempered Thorns",
  "229": "Terrestrial Favor",
  "3028": "Terrifying Thunder",
  "57": "Terror-Watt",
  "108": "Tesla Coil",
  "304": "The Bone Zone",
  "116": "The Dark Doorway",
  "115": "The Eldritch Opening",
  "84": "The Ooze",
  "3066": "Thundering Spirit",
  "3106": "Thunderous Rage",
  "70": "Time Warp",
  "389": "Toxic Aroma",
  "3102": "Toxic Grip",
  "384": "Toxic Swirl",
  "3046": "Toxic Terrors",
  "289": "Treasure Trove",
  "230": "Tropical Thrill",
  "404": "Twilight Snowfall",
  "235": "Twinkling Fireworks",
  "3055": "Twinkling Lights",
  "3110": "Twirling Spirits",
  "130": "Twisted Radiance",
  "213": "Twisting Lights",
  "3244": "Twisting Trance",
  "407": "Umbral Lights",
  "353": "Undead Electricity",
  "133": "Valiant Vortex",
  "3045": "Veno Shock",
  "174": "Ventum Maris",
  "3189": "Verdant Phenomenon",
  "272": "Verdant Virtuoso",
  "132": "Verdant Vortex",
  "147": "Verdatica",
  "161": "Vexed Volcanics",
  "118": "Vicious Circle",
  "357": "Vicious Vampires",
  "123": "Vicious Vortex",
  "3065": "Vigorous Pulse",
  "3173": "Violent Violets",
  "333": "Violent Viridian",
  "169": "Violent Wintertide",
  "131": "Violet Vortex",
  "198": "Viridescent Peeper",
  "16": "Vivid Plasma",
  "3208": "Void Crawlers",
  "252": "Volcanic Eruption",
  "96": "Voltaic Hat Protector",
  "154": "Wandering Wisps",
  "344": "Warp Drive",
  "3224": "Wheat Field",
  "119": "White Lightning",
  "3245": "Wicked Whirl",
  "269": "Wicked Wick",
  "126": "Wicked Wood",
  "3123": "Wildflower Meadows",
  "3142": "Winning Spirit",
  "3034": "Winter Spirit",
  "402": "Winter Whiteout",
  "3032": "Wintery Wisp",
  "415": "Wispful Wings",
  "3068": "Wispy Halos",
  "362": "Über Blaze"
};

    const WAR_PAINTS_LIST = [
    {
        "defindex": 82,
        "name": "Airwolf",
        "grade": "Mercenary",
        "itemDefindices": [
            15144,
            15154,
            15156
        ]
    },
    {
        "defindex": 232,
        "name": "Alien Tech",
        "grade": "Mercenary",
        "itemDefindices": [
            17232
        ]
    },
    {
        "defindex": 252,
        "name": "Alpine",
        "grade": "Mercenary",
        "itemDefindices": [
            17252
        ]
    },
    {
        "defindex": 28,
        "name": "American Pastoral",
        "grade": "Civilian",
        "itemDefindices": [
            15028
        ]
    },
    {
        "defindex": 305,
        "name": "Anodized Aloha",
        "grade": "Mercenary",
        "itemDefindices": [
            16305
        ]
    },
    {
        "defindex": 26,
        "name": "Antique Annihilator",
        "grade": "Civilian",
        "itemDefindices": [
            15026
        ]
    },
    {
        "defindex": 57,
        "name": "Aqua Marine",
        "grade": "Mercenary",
        "itemDefindices": [
            15057
        ]
    },
    {
        "defindex": 435,
        "name": "Army Guns",
        "grade": "Mercenary",
        "itemDefindices": [
            17435
        ]
    },
    {
        "defindex": 60,
        "name": "Autumn",
        "grade": "Civilian",
        "itemDefindices": [
            15066,
            15074,
            15077,
            15081,
            15082,
            15085
        ]
    },
    {
        "defindex": 160,
        "name": "Autumn Mk.II",
        "grade": "Freelance",
        "itemDefindices": [
            16160
        ]
    },
    {
        "defindex": 29,
        "name": "Backcountry Blaster",
        "grade": "Civilian",
        "itemDefindices": [
            15029
        ]
    },
    {
        "defindex": 12,
        "name": "Backwoods Boomstick",
        "grade": "Mercenary",
        "itemDefindices": [
            15003
        ]
    },
    {
        "defindex": 112,
        "name": "Backwoods Boomstick Mk.II",
        "grade": "Mercenary",
        "itemDefindices": [
            16112
        ]
    },
    {
        "defindex": 66,
        "name": "Balloonicorn",
        "grade": "Assassin",
        "itemDefindices": [
            15089,
            15111
        ]
    },
    {
        "defindex": 306,
        "name": "Bamboo Brushed",
        "grade": "Mercenary",
        "itemDefindices": [
            16306
        ]
    },
    {
        "defindex": 202,
        "name": "Bank Rolled",
        "grade": "Commando",
        "itemDefindices": [
            17202
        ]
    },
    {
        "defindex": 17,
        "name": "Barn Burner",
        "grade": "Mercenary",
        "itemDefindices": [
            15017
        ]
    },
    {
        "defindex": 434,
        "name": "Beachy Boy",
        "grade": "Mercenary",
        "itemDefindices": [
            17434
        ]
    },
    {
        "defindex": 46,
        "name": "Black Dahlia",
        "grade": "Commando",
        "itemDefindices": [
            15046
        ]
    },
    {
        "defindex": 431,
        "name": "Blackout",
        "grade": "Mercenary",
        "itemDefindices": [
            17431
        ]
    },
    {
        "defindex": 24,
        "name": "Blasted Bombardier",
        "grade": "Freelance",
        "itemDefindices": [
            15024
        ]
    },
    {
        "defindex": 81,
        "name": "Blitzkrieg",
        "grade": "Commando",
        "itemDefindices": [
            15143,
            15145,
            15148,
            15149,
            15153,
            15155
        ]
    },
    {
        "defindex": 200,
        "name": "Bloom Buffed",
        "grade": "Mercenary",
        "itemDefindices": [
            17200
        ]
    },
    {
        "defindex": 69,
        "name": "Blue Mew",
        "grade": "Mercenary",
        "itemDefindices": [
            15094,
            15100,
            15104,
            15106,
            15110
        ]
    },
    {
        "defindex": 33,
        "name": "Bogtrotter",
        "grade": "Mercenary",
        "itemDefindices": [
            15033
        ]
    },
    {
        "defindex": 414,
        "name": "Bomb Carrier",
        "grade": "Mercenary",
        "itemDefindices": [
            17414
        ]
    },
    {
        "defindex": 217,
        "name": "Bomber Soul",
        "grade": "Mercenary",
        "itemDefindices": [
            17217
        ]
    },
    {
        "defindex": 64,
        "name": "Boneyard",
        "grade": "Mercenary",
        "itemDefindices": [
            15062,
            15071,
            15075,
            15080
        ]
    },
    {
        "defindex": 207,
        "name": "Bonk Varnished",
        "grade": "Assassin",
        "itemDefindices": [
            17207
        ]
    },
    {
        "defindex": 405,
        "name": "Bonzo Gnawed",
        "grade": "Assassin",
        "itemDefindices": [
            17405
        ]
    },
    {
        "defindex": 30,
        "name": "Bovine Blazemaker",
        "grade": "Commando",
        "itemDefindices": [
            15030
        ]
    },
    {
        "defindex": 130,
        "name": "Bovine Blazemaker Mk.II",
        "grade": "Commando",
        "itemDefindices": [
            16130
        ]
    },
    {
        "defindex": 70,
        "name": "Brain Candy",
        "grade": "Mercenary",
        "itemDefindices": [
            15095,
            15098,
            15101,
            15105
        ]
    },
    {
        "defindex": 429,
        "name": "Brawler's Iron",
        "grade": "Mercenary",
        "itemDefindices": [
            17429
        ]
    },
    {
        "defindex": 55,
        "name": "Brick House",
        "grade": "Mercenary",
        "itemDefindices": [
            15055
        ]
    },
    {
        "defindex": 291,
        "name": "Broken Bones",
        "grade": "Assassin",
        "itemDefindices": [
            17291
        ]
    },
    {
        "defindex": 432,
        "name": "Broken Record",
        "grade": "Elite",
        "itemDefindices": [
            17432
        ]
    },
    {
        "defindex": 415,
        "name": "Business Class",
        "grade": "Assassin",
        "itemDefindices": [
            17415
        ]
    },
    {
        "defindex": 84,
        "name": "Butcher Bird",
        "grade": "Mercenary",
        "itemDefindices": [
            15147,
            15158
        ]
    },
    {
        "defindex": 220,
        "name": "Cabin Fevered",
        "grade": "Mercenary",
        "itemDefindices": [
            17220
        ]
    },
    {
        "defindex": 244,
        "name": "Calavera Canvas",
        "grade": "Commando",
        "itemDefindices": [
            17244
        ]
    },
    {
        "defindex": 258,
        "name": "Candy Coated",
        "grade": "Mercenary",
        "itemDefindices": [
            17258
        ]
    },
    {
        "defindex": 211,
        "name": "Cardboard Boxed",
        "grade": "Mercenary",
        "itemDefindices": [
            17211
        ]
    },
    {
        "defindex": 4,
        "name": "Carpet Bomber",
        "grade": "Commando",
        "itemDefindices": [
            15012
        ]
    },
    {
        "defindex": 104,
        "name": "Carpet Bomber Mk.II",
        "grade": "Commando",
        "itemDefindices": [
            16104
        ]
    },
    {
        "defindex": 410,
        "name": "Chilly Autumn",
        "grade": "Commando",
        "itemDefindices": [
            17410
        ]
    },
    {
        "defindex": 40,
        "name": "Citizen Pain",
        "grade": "Civilian",
        "itemDefindices": [
            15040
        ]
    },
    {
        "defindex": 44,
        "name": "Civic Duty",
        "grade": "Civilian",
        "itemDefindices": [
            15044
        ]
    },
    {
        "defindex": 144,
        "name": "Civic Duty Mk.II",
        "grade": "Civilian",
        "itemDefindices": [
            16144
        ]
    },
    {
        "defindex": 39,
        "name": "Civil Servant",
        "grade": "Civilian",
        "itemDefindices": [
            15039
        ]
    },
    {
        "defindex": 139,
        "name": "Civil Servant Mk.II",
        "grade": "Civilian",
        "itemDefindices": [
            16139
        ]
    },
    {
        "defindex": 209,
        "name": "Clover Camo'd",
        "grade": "Commando",
        "itemDefindices": [
            17209
        ]
    },
    {
        "defindex": 76,
        "name": "Coffin Nail",
        "grade": "Civilian",
        "itemDefindices": [
            15115,
            15116,
            15120,
            15123,
            15127,
            15129,
            15131,
            15132,
            15135,
            15137
        ]
    },
    {
        "defindex": 283,
        "name": "Cookie Fortress",
        "grade": "Commando",
        "itemDefindices": [
            17283
        ]
    },
    {
        "defindex": 83,
        "name": "Corsair",
        "grade": "Mercenary",
        "itemDefindices": [
            15146,
            15157
        ]
    },
    {
        "defindex": 225,
        "name": "Cosmic Calamity",
        "grade": "Commando",
        "itemDefindices": [
            17225
        ]
    },
    {
        "defindex": 21,
        "name": "Country Crusher",
        "grade": "Freelance",
        "itemDefindices": [
            15021
        ]
    },
    {
        "defindex": 261,
        "name": "Crawlspace Critters",
        "grade": "Commando",
        "itemDefindices": [
            17261
        ]
    },
    {
        "defindex": 401,
        "name": "Cream Corned",
        "grade": "Mercenary",
        "itemDefindices": [
            17401
        ]
    },
    {
        "defindex": 308,
        "name": "Croc Dusted",
        "grade": "Commando",
        "itemDefindices": [
            16308
        ]
    },
    {
        "defindex": 53,
        "name": "Current Event",
        "grade": "Assassin",
        "itemDefindices": [
            15053
        ]
    },
    {
        "defindex": 234,
        "name": "Damascus and Mahogany",
        "grade": "Mercenary",
        "itemDefindices": [
            17234
        ]
    },
    {
        "defindex": 51,
        "name": "Dead Reckoner",
        "grade": "Commando",
        "itemDefindices": [
            15051
        ]
    },
    {
        "defindex": 151,
        "name": "Dead Reckoner Mk.II",
        "grade": "Commando",
        "itemDefindices": [
            16151
        ]
    },
    {
        "defindex": 416,
        "name": "Deadly Dragon",
        "grade": "Assassin",
        "itemDefindices": [
            17416
        ]
    },
    {
        "defindex": 263,
        "name": "Death Deluxe",
        "grade": "Mercenary",
        "itemDefindices": [
            17263
        ]
    },
    {
        "defindex": 442,
        "name": "Die'n Dasher",
        "grade": "Commando",
        "itemDefindices": [
            17442
        ]
    },
    {
        "defindex": 224,
        "name": "Dovetailed",
        "grade": "Mercenary",
        "itemDefindices": [
            17224
        ]
    },
    {
        "defindex": 390,
        "name": "Dragon Slayer",
        "grade": "Elite",
        "itemDefindices": [
            16390
        ]
    },
    {
        "defindex": 212,
        "name": "Dream Piped",
        "grade": "Assassin",
        "itemDefindices": [
            17212
        ]
    },
    {
        "defindex": 78,
        "name": "Dressed to Kill",
        "grade": "Civilian",
        "itemDefindices": [
            15118,
            15121,
            15124,
            15126,
            15133,
            15136,
            15138,
            15139
        ]
    },
    {
        "defindex": 34,
        "name": "Earth, Sky and Fire",
        "grade": "Mercenary",
        "itemDefindices": [
            15034
        ]
    },
    {
        "defindex": 241,
        "name": "Electroshocked",
        "grade": "Elite",
        "itemDefindices": [
            17241
        ]
    },
    {
        "defindex": 272,
        "name": "Elfin Enamel",
        "grade": "Commando",
        "itemDefindices": [
            17272
        ]
    },
    {
        "defindex": 265,
        "name": "Eyestalker",
        "grade": "Mercenary",
        "itemDefindices": [
            17265
        ]
    },
    {
        "defindex": 205,
        "name": "Fire Glazed",
        "grade": "Elite",
        "itemDefindices": [
            17205
        ]
    },
    {
        "defindex": 49,
        "name": "Flash Fryer",
        "grade": "Commando",
        "itemDefindices": [
            15049
        ]
    },
    {
        "defindex": 72,
        "name": "Flower Power",
        "grade": "Mercenary",
        "itemDefindices": [
            15097,
            15103,
            15107,
            15109
        ]
    },
    {
        "defindex": 9,
        "name": "Forest Fire",
        "grade": "Mercenary",
        "itemDefindices": [
            15005
        ]
    },
    {
        "defindex": 109,
        "name": "Forest Fire Mk.II",
        "grade": "Mercenary",
        "itemDefindices": [
            16109
        ]
    },
    {
        "defindex": 210,
        "name": "Freedom Wrapped",
        "grade": "Assassin",
        "itemDefindices": [
            17210
        ]
    },
    {
        "defindex": 246,
        "name": "Frost Ornamented",
        "grade": "Commando",
        "itemDefindices": [
            17246
        ]
    },
    {
        "defindex": 281,
        "name": "Frosty Delivery",
        "grade": "Assassin",
        "itemDefindices": [
            17281
        ]
    },
    {
        "defindex": 279,
        "name": "Frozen Aurora",
        "grade": "Commando",
        "itemDefindices": [
            17279
        ]
    },
    {
        "defindex": 215,
        "name": "Geometrical Teams",
        "grade": "Mercenary",
        "itemDefindices": [
            17215
        ]
    },
    {
        "defindex": 242,
        "name": "Ghost Town",
        "grade": "Assassin",
        "itemDefindices": [
            17242
        ]
    },
    {
        "defindex": 400,
        "name": "Ghoul Blaster",
        "grade": "Assassin",
        "itemDefindices": [
            17400
        ]
    },
    {
        "defindex": 253,
        "name": "Gift Wrapped",
        "grade": "Mercenary",
        "itemDefindices": [
            17253
        ]
    },
    {
        "defindex": 276,
        "name": "Gifting Mann's Wrapping Paper",
        "grade": "Mercenary",
        "itemDefindices": [
            17276
        ]
    },
    {
        "defindex": 270,
        "name": "Gingerbread Winner",
        "grade": "Mercenary",
        "itemDefindices": [
            17270
        ]
    },
    {
        "defindex": 282,
        "name": "Glacial Glazed",
        "grade": "Mercenary",
        "itemDefindices": [
            17282
        ]
    },
    {
        "defindex": 423,
        "name": "Gobi Glazed",
        "grade": "Mercenary",
        "itemDefindices": [
            17423
        ]
    },
    {
        "defindex": 267,
        "name": "Gourdy Green",
        "grade": "Mercenary",
        "itemDefindices": [
            17267
        ]
    },
    {
        "defindex": 425,
        "name": "Graphite Gripped",
        "grade": "Commando",
        "itemDefindices": [
            17425
        ]
    },
    {
        "defindex": 223,
        "name": "Hana",
        "grade": "Commando",
        "itemDefindices": [
            17223
        ]
    },
    {
        "defindex": 236,
        "name": "Haunted Ghosts",
        "grade": "Mercenary",
        "itemDefindices": [
            17236
        ]
    },
    {
        "defindex": 226,
        "name": "Hazard Warning",
        "grade": "Mercenary",
        "itemDefindices": [
            17226
        ]
    },
    {
        "defindex": 406,
        "name": "Health and Hell",
        "grade": "Mercenary",
        "itemDefindices": [
            17406
        ]
    },
    {
        "defindex": 407,
        "name": "Health and Hell (Green)",
        "grade": "Mercenary",
        "itemDefindices": [
            17407
        ]
    },
    {
        "defindex": 255,
        "name": "Helldriver",
        "grade": "Assassin",
        "itemDefindices": [
            17255
        ]
    },
    {
        "defindex": 35,
        "name": "Hickory Hole-Puncher",
        "grade": "Freelance",
        "itemDefindices": [
            15035
        ]
    },
    {
        "defindex": 79,
        "name": "High Roller's",
        "grade": "Mercenary",
        "itemDefindices": [
            15122,
            15130,
            15134
        ]
    },
    {
        "defindex": 18,
        "name": "Homemade Heater",
        "grade": "Mercenary",
        "itemDefindices": [
            15018
        ]
    },
    {
        "defindex": 239,
        "name": "Horror Holiday",
        "grade": "Mercenary",
        "itemDefindices": [
            17239
        ]
    },
    {
        "defindex": 408,
        "name": "Hypergon",
        "grade": "Mercenary",
        "itemDefindices": [
            17408
        ]
    },
    {
        "defindex": 248,
        "name": "Igloo",
        "grade": "Mercenary",
        "itemDefindices": [
            17248
        ]
    },
    {
        "defindex": 20,
        "name": "Iron Wood",
        "grade": "Freelance",
        "itemDefindices": [
            15020
        ]
    },
    {
        "defindex": 120,
        "name": "Iron Wood Mk.II",
        "grade": "Freelance",
        "itemDefindices": [
            16120
        ]
    },
    {
        "defindex": 230,
        "name": "Jazzy",
        "grade": "Assassin",
        "itemDefindices": [
            17230
        ]
    },
    {
        "defindex": 204,
        "name": "Kill Covered",
        "grade": "Commando",
        "itemDefindices": [
            17204
        ]
    },
    {
        "defindex": 85,
        "name": "Killer Bee",
        "grade": "Elite",
        "itemDefindices": [
            15151
        ]
    },
    {
        "defindex": 296,
        "name": "Kiln and Conquer",
        "grade": "Mercenary",
        "itemDefindices": [
            17296
        ]
    },
    {
        "defindex": 10,
        "name": "King of the Jungle",
        "grade": "Mercenary",
        "itemDefindices": [
            15004
        ]
    },
    {
        "defindex": 438,
        "name": "Krak-coated",
        "grade": "Commando",
        "itemDefindices": [
            17438
        ]
    },
    {
        "defindex": 310,
        "name": "Leopard Printed",
        "grade": "Mercenary",
        "itemDefindices": [
            16310
        ]
    },
    {
        "defindex": 47,
        "name": "Lightning Rod",
        "grade": "Mercenary",
        "itemDefindices": [
            15047
        ]
    },
    {
        "defindex": 45,
        "name": "Liquid Asset",
        "grade": "Elite",
        "itemDefindices": [
            15045
        ]
    },
    {
        "defindex": 41,
        "name": "Local Hero",
        "grade": "Civilian",
        "itemDefindices": [
            15041
        ]
    },
    {
        "defindex": 58,
        "name": "Low Profile",
        "grade": "Mercenary",
        "itemDefindices": [
            15058
        ]
    },
    {
        "defindex": 19,
        "name": "Lumber From Down Under",
        "grade": "Commando",
        "itemDefindices": [
            15019
        ]
    },
    {
        "defindex": 63,
        "name": "Macabre Web",
        "grade": "Freelance",
        "itemDefindices": [
            15060,
            15064,
            15065,
            15079,
            15084,
            15086
        ]
    },
    {
        "defindex": 163,
        "name": "Macabre Web Mk.II",
        "grade": "Freelance",
        "itemDefindices": [
            16163
        ]
    },
    {
        "defindex": 303,
        "name": "Macaw Masked",
        "grade": "Commando",
        "itemDefindices": [
            16303
        ]
    },
    {
        "defindex": 302,
        "name": "Mannana Peeled",
        "grade": "Mercenary",
        "itemDefindices": [
            16302
        ]
    },
    {
        "defindex": 5,
        "name": "Masked Mender",
        "grade": "Mercenary",
        "itemDefindices": [
            15008
        ]
    },
    {
        "defindex": 105,
        "name": "Masked Mender Mk.II",
        "grade": "Mercenary",
        "itemDefindices": [
            16105
        ]
    },
    {
        "defindex": 42,
        "name": "Mayor",
        "grade": "Civilian",
        "itemDefindices": [
            15042
        ]
    },
    {
        "defindex": 420,
        "name": "Mechanized Monster",
        "grade": "Commando",
        "itemDefindices": [
            17420
        ]
    },
    {
        "defindex": 203,
        "name": "Merc Stained",
        "grade": "Mercenary",
        "itemDefindices": [
            17203
        ]
    },
    {
        "defindex": 404,
        "name": "Metalized Soul",
        "grade": "Commando",
        "itemDefindices": [
            17404
        ]
    },
    {
        "defindex": 213,
        "name": "Miami Element",
        "grade": "Elite",
        "itemDefindices": [
            17213
        ]
    },
    {
        "defindex": 287,
        "name": "Misfortunate",
        "grade": "Elite",
        "itemDefindices": [
            17287
        ]
    },
    {
        "defindex": 73,
        "name": "Mister Cuddles",
        "grade": "Commando",
        "itemDefindices": [
            15099
        ]
    },
    {
        "defindex": 228,
        "name": "Mosaic",
        "grade": "Assassin",
        "itemDefindices": [
            17228
        ]
    },
    {
        "defindex": 268,
        "name": "Mummified Mimic",
        "grade": "Assassin",
        "itemDefindices": [
            17268
        ]
    },
    {
        "defindex": 297,
        "name": "Necromanced",
        "grade": "Commando",
        "itemDefindices": [
            17297
        ]
    },
    {
        "defindex": 430,
        "name": "Necropolish",
        "grade": "Assassin",
        "itemDefindices": [
            17430
        ]
    },
    {
        "defindex": 214,
        "name": "Neo Tokyo",
        "grade": "Commando",
        "itemDefindices": [
            17214
        ]
    },
    {
        "defindex": 289,
        "name": "Neon-ween",
        "grade": "Commando",
        "itemDefindices": [
            17289
        ]
    },
    {
        "defindex": 14,
        "name": "Night Owl",
        "grade": "Mercenary",
        "itemDefindices": [
            15000
        ]
    },
    {
        "defindex": 114,
        "name": "Night Owl Mk.II",
        "grade": "Mercenary",
        "itemDefindices": [
            16114
        ]
    },
    {
        "defindex": 11,
        "name": "Night Terror",
        "grade": "Commando",
        "itemDefindices": [
            15002
        ]
    },
    {
        "defindex": 61,
        "name": "Nutcracker",
        "grade": "Civilian",
        "itemDefindices": [
            15061,
            15068,
            15069,
            15073,
            15088
        ]
    },
    {
        "defindex": 161,
        "name": "Nutcracker Mk.II",
        "grade": "Civilian",
        "itemDefindices": [
            16161
        ]
    },
    {
        "defindex": 437,
        "name": "Ocean Mapped",
        "grade": "Mercenary",
        "itemDefindices": [
            17437
        ]
    },
    {
        "defindex": 27,
        "name": "Old Country",
        "grade": "Civilian",
        "itemDefindices": [
            15027
        ]
    },
    {
        "defindex": 256,
        "name": "Organ-ically Hellraised",
        "grade": "Mercenary",
        "itemDefindices": [
            17256
        ]
    },
    {
        "defindex": 419,
        "name": "Pacific Peacemaker",
        "grade": "Mercenary",
        "itemDefindices": [
            17419
        ]
    },
    {
        "defindex": 301,
        "name": "Park Pigmented",
        "grade": "Elite",
        "itemDefindices": [
            16301
        ]
    },
    {
        "defindex": 294,
        "name": "Party Phantoms",
        "grade": "Assassin",
        "itemDefindices": [
            17294
        ]
    },
    {
        "defindex": 273,
        "name": "Peppermint Swirl",
        "grade": "Mercenary",
        "itemDefindices": [
            17273
        ]
    },
    {
        "defindex": 309,
        "name": "Piña Polished",
        "grade": "Commando",
        "itemDefindices": [
            16309
        ]
    },
    {
        "defindex": 48,
        "name": "Pink Elephant",
        "grade": "Assassin",
        "itemDefindices": [
            15048
        ]
    },
    {
        "defindex": 427,
        "name": "Piranha Mania",
        "grade": "Commando",
        "itemDefindices": [
            17427
        ]
    },
    {
        "defindex": 206,
        "name": "Pizza Polished",
        "grade": "Commando",
        "itemDefindices": [
            17206
        ]
    },
    {
        "defindex": 22,
        "name": "Plaid Potshotter",
        "grade": "Freelance",
        "itemDefindices": [
            15022
        ]
    },
    {
        "defindex": 122,
        "name": "Plaid Potshotter Mk.II",
        "grade": "Freelance",
        "itemDefindices": [
            16122
        ]
    },
    {
        "defindex": 221,
        "name": "Polar Surprise",
        "grade": "Mercenary",
        "itemDefindices": [
            17221
        ]
    },
    {
        "defindex": 295,
        "name": "Polter-Guised",
        "grade": "Commando",
        "itemDefindices": [
            17295
        ]
    },
    {
        "defindex": 262,
        "name": "Portal Plastered",
        "grade": "Mercenary",
        "itemDefindices": [
            17262
        ]
    },
    {
        "defindex": 292,
        "name": "Potent Poison",
        "grade": "Mercenary",
        "itemDefindices": [
            17292
        ]
    },
    {
        "defindex": 3,
        "name": "Psychedelic Slugger",
        "grade": "Assassin",
        "itemDefindices": [
            15011
        ]
    },
    {
        "defindex": 62,
        "name": "Pumpkin Patch",
        "grade": "Mercenary",
        "itemDefindices": [
            15067,
            15070,
            15083,
            15087
        ]
    },
    {
        "defindex": 259,
        "name": "Pumpkin Pied",
        "grade": "Assassin",
        "itemDefindices": [
            17259
        ]
    },
    {
        "defindex": 409,
        "name": "Pumpkin Plastered",
        "grade": "Commando",
        "itemDefindices": [
            17409
        ]
    },
    {
        "defindex": 7,
        "name": "Purple Range",
        "grade": "Assassin",
        "itemDefindices": [
            15007
        ]
    },
    {
        "defindex": 201,
        "name": "Quack Canvassed",
        "grade": "Mercenary",
        "itemDefindices": [
            17201
        ]
    },
    {
        "defindex": 67,
        "name": "Rainbow",
        "grade": "Elite",
        "itemDefindices": [
            15090,
            15091,
            15112
        ]
    },
    {
        "defindex": 264,
        "name": "Raving Dead",
        "grade": "Commando",
        "itemDefindices": [
            17264
        ]
    },
    {
        "defindex": 25,
        "name": "Reclaimed Reanimator",
        "grade": "Civilian",
        "itemDefindices": [
            15025
        ]
    },
    {
        "defindex": 86,
        "name": "Red Bear",
        "grade": "Assassin",
        "itemDefindices": [
            15152
        ]
    },
    {
        "defindex": 0,
        "name": "Red Rock Roscoe",
        "grade": "Elite",
        "itemDefindices": [
            15013
        ]
    },
    {
        "defindex": 38,
        "name": "Rooftop Wrangler",
        "grade": "Freelance",
        "itemDefindices": [
            15038
        ]
    },
    {
        "defindex": 16,
        "name": "Rustic Ruiner",
        "grade": "Mercenary",
        "itemDefindices": [
            15016
        ]
    },
    {
        "defindex": 271,
        "name": "Saccharine Striped",
        "grade": "Assassin",
        "itemDefindices": [
            17271
        ]
    },
    {
        "defindex": 403,
        "name": "Sacred Slayer",
        "grade": "Elite",
        "itemDefindices": [
            17403
        ]
    },
    {
        "defindex": 1,
        "name": "Sand Cannon",
        "grade": "Elite",
        "itemDefindices": [
            15014
        ]
    },
    {
        "defindex": 56,
        "name": "Sandstone Special",
        "grade": "Commando",
        "itemDefindices": [
            15056
        ]
    },
    {
        "defindex": 433,
        "name": "Sandwich Diner",
        "grade": "Commando",
        "itemDefindices": [
            17433
        ]
    },
    {
        "defindex": 284,
        "name": "Sarsaparilla Sprayed",
        "grade": "Mercenary",
        "itemDefindices": [
            17284
        ]
    },
    {
        "defindex": 304,
        "name": "Sax Waxed",
        "grade": "Assassin",
        "itemDefindices": [
            16304
        ]
    },
    {
        "defindex": 293,
        "name": "Searing Souls",
        "grade": "Mercenary",
        "itemDefindices": [
            17293
        ]
    },
    {
        "defindex": 412,
        "name": "Secretly Serviced",
        "grade": "Mercenary",
        "itemDefindices": [
            17412
        ]
    },
    {
        "defindex": 249,
        "name": "Seriously Snowed",
        "grade": "Mercenary",
        "itemDefindices": [
            17249
        ]
    },
    {
        "defindex": 52,
        "name": "Shell Shocker",
        "grade": "Assassin",
        "itemDefindices": [
            15052
        ]
    },
    {
        "defindex": 23,
        "name": "Shot in the Dark",
        "grade": "Freelance",
        "itemDefindices": [
            15023
        ]
    },
    {
        "defindex": 74,
        "name": "Shot to Hell",
        "grade": "Commando",
        "itemDefindices": [
            15102,
            15108
        ]
    },
    {
        "defindex": 440,
        "name": "Sideshow",
        "grade": "Mercenary",
        "itemDefindices": [
            17440
        ]
    },
    {
        "defindex": 290,
        "name": "Simple Spirits",
        "grade": "Mercenary",
        "itemDefindices": [
            17290
        ]
    },
    {
        "defindex": 286,
        "name": "Skull Cracked",
        "grade": "Mercenary",
        "itemDefindices": [
            17286
        ]
    },
    {
        "defindex": 235,
        "name": "Skull Study",
        "grade": "Commando",
        "itemDefindices": [
            17235
        ]
    },
    {
        "defindex": 413,
        "name": "Sky Stallion",
        "grade": "Elite",
        "itemDefindices": [
            17413
        ]
    },
    {
        "defindex": 424,
        "name": "Sleek Greek",
        "grade": "Mercenary",
        "itemDefindices": [
            17424
        ]
    },
    {
        "defindex": 251,
        "name": "Sleighin' Style",
        "grade": "Commando",
        "itemDefindices": [
            17251
        ]
    },
    {
        "defindex": 43,
        "name": "Smalltown Bringdown",
        "grade": "Civilian",
        "itemDefindices": [
            15043
        ]
    },
    {
        "defindex": 143,
        "name": "Smalltown Bringdown Mk.II",
        "grade": "Civilian",
        "itemDefindices": [
            16143
        ]
    },
    {
        "defindex": 250,
        "name": "Smissmas Camo",
        "grade": "Assassin",
        "itemDefindices": [
            17250
        ]
    },
    {
        "defindex": 278,
        "name": "Smissmas Spycrabs",
        "grade": "Commando",
        "itemDefindices": [
            17278
        ]
    },
    {
        "defindex": 391,
        "name": "Smissmas Sweater",
        "grade": "Commando",
        "itemDefindices": [
            16391
        ]
    },
    {
        "defindex": 247,
        "name": "Smissmas Village",
        "grade": "Assassin",
        "itemDefindices": [
            17247
        ]
    },
    {
        "defindex": 245,
        "name": "Snow Covered",
        "grade": "Commando",
        "itemDefindices": [
            17245
        ]
    },
    {
        "defindex": 275,
        "name": "Snow Globalization",
        "grade": "Mercenary",
        "itemDefindices": [
            17275
        ]
    },
    {
        "defindex": 277,
        "name": "Snowflake Swirled",
        "grade": "Mercenary",
        "itemDefindices": [
            17277
        ]
    },
    {
        "defindex": 50,
        "name": "Spark of Life",
        "grade": "Commando",
        "itemDefindices": [
            15050
        ]
    },
    {
        "defindex": 237,
        "name": "Spectral Shimmered",
        "grade": "Commando",
        "itemDefindices": [
            17237
        ]
    },
    {
        "defindex": 257,
        "name": "Spectrum Splattered",
        "grade": "Elite",
        "itemDefindices": [
            17257
        ]
    },
    {
        "defindex": 269,
        "name": "Spider Season",
        "grade": "Mercenary",
        "itemDefindices": [
            17269
        ]
    },
    {
        "defindex": 266,
        "name": "Spider's Cluster",
        "grade": "Commando",
        "itemDefindices": [
            17266
        ]
    },
    {
        "defindex": 238,
        "name": "Spirit of Halloween",
        "grade": "Mercenary",
        "itemDefindices": [
            17238
        ]
    },
    {
        "defindex": 36,
        "name": "Spruce Deuce",
        "grade": "Freelance",
        "itemDefindices": [
            15036
        ]
    },
    {
        "defindex": 71,
        "name": "Stabbed to Hell",
        "grade": "Mercenary",
        "itemDefindices": [
            15096
        ]
    },
    {
        "defindex": 208,
        "name": "Star Crossed",
        "grade": "Mercenary",
        "itemDefindices": [
            17208
        ]
    },
    {
        "defindex": 421,
        "name": "Stardust",
        "grade": "Assassin",
        "itemDefindices": [
            17421
        ]
    },
    {
        "defindex": 280,
        "name": "Starlight Serenity",
        "grade": "Elite",
        "itemDefindices": [
            17280
        ]
    },
    {
        "defindex": 426,
        "name": "Stealth Specialist",
        "grade": "Commando",
        "itemDefindices": [
            17426
        ]
    },
    {
        "defindex": 411,
        "name": "Steel Brushed",
        "grade": "Commando",
        "itemDefindices": [
            17411
        ]
    },
    {
        "defindex": 441,
        "name": "Storage War",
        "grade": "Assassin",
        "itemDefindices": [
            17441
        ]
    },
    {
        "defindex": 8,
        "name": "Sudden Flurry",
        "grade": "Assassin",
        "itemDefindices": [
            15009
        ]
    },
    {
        "defindex": 402,
        "name": "Sunriser",
        "grade": "Mercenary",
        "itemDefindices": [
            17402
        ]
    },
    {
        "defindex": 285,
        "name": "Swashbuckled",
        "grade": "Commando",
        "itemDefindices": [
            17285
        ]
    },
    {
        "defindex": 68,
        "name": "Sweet Dreams",
        "grade": "Assassin",
        "itemDefindices": [
            15092,
            15113
        ]
    },
    {
        "defindex": 260,
        "name": "Sweet Toothed",
        "grade": "Commando",
        "itemDefindices": [
            17260
        ]
    },
    {
        "defindex": 15,
        "name": "Tartan Torpedo",
        "grade": "Commando",
        "itemDefindices": [
            15015
        ]
    },
    {
        "defindex": 436,
        "name": "Taxi Cabbed",
        "grade": "Assassin",
        "itemDefindices": [
            17436
        ]
    },
    {
        "defindex": 428,
        "name": "Team Charged",
        "grade": "Mercenary",
        "itemDefindices": [
            17428
        ]
    },
    {
        "defindex": 422,
        "name": "Team Detail",
        "grade": "Mercenary",
        "itemDefindices": [
            17422
        ]
    },
    {
        "defindex": 417,
        "name": "Team Serviced",
        "grade": "Mercenary",
        "itemDefindices": [
            17417
        ]
    },
    {
        "defindex": 37,
        "name": "Team Sprayer",
        "grade": "Freelance",
        "itemDefindices": [
            15037
        ]
    },
    {
        "defindex": 439,
        "name": "Team Union",
        "grade": "Elite",
        "itemDefindices": [
            17439
        ]
    },
    {
        "defindex": 59,
        "name": "Thunderbolt",
        "grade": "Elite",
        "itemDefindices": [
            15059
        ]
    },
    {
        "defindex": 307,
        "name": "Tiger Buffed",
        "grade": "Mercenary",
        "itemDefindices": [
            16307
        ]
    },
    {
        "defindex": 77,
        "name": "Top Shelf",
        "grade": "Commando",
        "itemDefindices": [
            15117,
            15119,
            15125,
            15128,
            15140
        ]
    },
    {
        "defindex": 75,
        "name": "Torqued to Hell",
        "grade": "Commando",
        "itemDefindices": [
            15114
        ]
    },
    {
        "defindex": 240,
        "name": "Totally Boned",
        "grade": "Mercenary",
        "itemDefindices": [
            17240
        ]
    },
    {
        "defindex": 32,
        "name": "Treadplate Tormenter",
        "grade": "Mercenary",
        "itemDefindices": [
            15032
        ]
    },
    {
        "defindex": 243,
        "name": "Tumor Toasted",
        "grade": "Assassin",
        "itemDefindices": [
            17243
        ]
    },
    {
        "defindex": 54,
        "name": "Turbine Torcher",
        "grade": "Mercenary",
        "itemDefindices": [
            15054
        ]
    },
    {
        "defindex": 218,
        "name": "Uranium",
        "grade": "Commando",
        "itemDefindices": [
            17218
        ]
    },
    {
        "defindex": 31,
        "name": "War Room",
        "grade": "Commando",
        "itemDefindices": [
            15031
        ]
    },
    {
        "defindex": 418,
        "name": "Warborn",
        "grade": "Commando",
        "itemDefindices": [
            17418
        ]
    },
    {
        "defindex": 80,
        "name": "Warhawk",
        "grade": "Elite",
        "itemDefindices": [
            15141,
            15142,
            15150
        ]
    },
    {
        "defindex": 65,
        "name": "Wildwood",
        "grade": "Civilian",
        "itemDefindices": [
            15063,
            15072,
            15076,
            15078
        ]
    },
    {
        "defindex": 254,
        "name": "Winterland Wrapped",
        "grade": "Elite",
        "itemDefindices": [
            17254
        ]
    },
    {
        "defindex": 6,
        "name": "Woodland Warrior",
        "grade": "Commando",
        "itemDefindices": [
            15006
        ]
    },
    {
        "defindex": 106,
        "name": "Woodland Warrior Mk.II",
        "grade": "Commando",
        "itemDefindices": [
            16106
        ]
    },
    {
        "defindex": 13,
        "name": "Woodsy Widowmaker",
        "grade": "Mercenary",
        "itemDefindices": [
            15001
        ]
    },
    {
        "defindex": 113,
        "name": "Woodsy Widowmaker Mk.II",
        "grade": "Mercenary",
        "itemDefindices": [
            16113
        ]
    },
    {
        "defindex": 2,
        "name": "Wrapped Reviver",
        "grade": "Commando",
        "itemDefindices": [
            15010
        ]
    },
    {
        "defindex": 102,
        "name": "Wrapped Reviver Mk.II",
        "grade": "Commando",
        "itemDefindices": [
            16102
        ]
    },
    {
        "defindex": 300,
        "name": "Yeti Coated",
        "grade": "Assassin",
        "itemDefindices": [
            16300
        ]
    }
];


    function normalizeForMatch(str) {
        return String(str)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/['’!.,()]/g, '')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    // Build a length-sorted array so longer names match first (e.g. "Civic Duty Mk.II" before "Civic Duty")
    const WAR_PAINT_ENTRIES = WAR_PAINTS_LIST
        .filter(wp => wp && wp.name && wp.defindex !== undefined)
        .map(wp => ({
            id: String(wp.defindex),
            name: wp.name,
            norm: normalizeForMatch(wp.name)
        }))
        .sort((a, b) => b.norm.length - a.norm.length);

    // Detect if a normalized item name starts with (or equals) a War Paint name
    function detectWarPaint(itemName) {
        const normItem = normalizeForMatch(itemName);
        for (const wp of WAR_PAINT_ENTRIES) {
            if (normItem === wp.norm) {
                return { id: wp.id, name: wp.name, norm: wp.norm, isStandalone: true };
            }
            if (normItem.startsWith(wp.norm + ' ')) {
                return { id: wp.id, name: wp.name, norm: wp.norm, isStandalone: false };
            }
        }
        return null;
    }

    // Normalize the effects JSON into a lowercase name -> id lookup map
    function buildEffectMap(raw) {
        const map = {};
        if (Array.isArray(raw)) {
            raw.forEach(entry => {
                if (entry && entry.name && entry.id !== undefined) {
                    map[entry.name.toLowerCase().trim()] = String(entry.id);
                }
            });
        } else if (raw && typeof raw === 'object') {
            for (const [k, v] of Object.entries(raw)) {
                if (/^\d+$/.test(k)) {
                    // { "91": "Rainbow" }
                    map[String(v).toLowerCase().trim()] = k;
                } else {
                    // { "Rainbow": 91 }
                    map[k.toLowerCase().trim()] = String(v);
                }
            }
        }
        return map;
    }

    const EFFECT_MAP = buildEffectMap(EFFECTS_LIST);

    // TF2 Quality IDs used by backpack.tf
    const QUALITY_IDS = {
        normal: '0',
        genuine: '1',
        vintage: '3',
        unusual: '5',
        unique: '6',
        community: '7',
        valve: '8',
        'self-made': '9',
        strange: '11',
        haunted: '13',
        "collector's": '14',
        collectors: '14',
        decorated: '15'
    };

    // Wear tier IDs used by backpack.tf
    const WEAR_TIERS = {
        'factory new': '1',
        'minimal wear': '2',
        'field-tested': '3',
        'well-worn': '4',
        'battle scarred': '5'
    };

    // Common TF2 spell names for matching
    const SPELL_NAMES = [
        'voices from below', 'pumpkin bombs', 'halloween fire', 'exorcism',
        'die job', 'chromatic corruption', 'putrescent pigmentation',
        'spectral spectrum', 'sinister staining', 'team spirit footprints',
        'gangreen footprints', 'corpse gray footprints', 'violent violet footprints',
        'rotten orange footprints', 'bruised purple footprints', 'headless horseshoes'
    ];

    // Title-case helper for item/target names
    function toTitleCase(str) {
        return str
            .trim()
            .replace(/\s+/g, ' ')
            .replace(/\b\w/g, c => c.toUpperCase());
    }

    // Convert Skinport slug format to Mann Co. Store slug format
    // e.g. "unusual-cookie-fortress-shotgun-field-tested+cool" -> "cool-unusual-cookie-fortress-shotgun-field-tested"
    function formatMannCoSlug(skinportSlug) {
        const decoded = decodeURIComponent(skinportSlug);
        if (decoded.includes('+')) {
            const parts = decoded.split('+');
            const effect = parts.pop();
            const itemName = parts.join('+');
            return `${effect}-${itemName}`;
        }
        return decoded;
    }

    // Extract text from the surrounding item card/page to help detect spells/details
    function getItemContextText(element) {
        let current = element.parentElement;
        while (current && current !== document.body) {
            if (current.querySelector('a[href*="/tf2/item/"]')) {
                return current.innerText || '';
            }
            current = current.parentElement;
        }
        return document.body.innerText || '';
    }

        // Try to grab the exact displayed item name (preserves :, ', -, etc.)
    function getExactItemName(element, effectNameRaw) {
        let rawTitle = null;

        // 1. Check for a title element inside the item card (market grid)
        let current = element.parentElement;
        while (current && current !== document.body) {
            const cardTitle = current.querySelector('.ItemPreview-itemName, .ItemPreview-itemText, h1');
            if (cardTitle && cardTitle.textContent.trim()) {
                rawTitle = cardTitle.textContent.trim();
                break;
            }
            current = current.parentElement;
        }

        // 2. Fallback to the main <h1> on an item detail page
        if (!rawTitle) {
            const h1 = document.querySelector('h1');
            if (h1 && h1.textContent.trim()) {
                rawTitle = h1.textContent.trim();
            }
        }

        if (!rawTitle) return null;

        let name = rawTitle;

        // Strip unusual effect prefix if present (e.g., "Holy Grail Taunt: Runner's Rhythm")
        if (effectNameRaw) {
            const escapedEffect = effectNameRaw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            name = name.replace(new RegExp(`^${escapedEffect}\\s+`, 'i'), '');
        }

        // Strip wear tier in parentheses at the end, e.g. "(Field-Tested)"
        name = name.replace(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)\s*$/i, '');

        // Strip killstreak prefixes
        name = name.replace(/\b(Professional Killstreak|Specialized Killstreak|Killstreak)\s+/i, '');

        // Strip quality prefixes (e.g. "Unusual ", "Strange ")
        const qualities = ['Normal', 'Genuine', 'Vintage', 'Unusual', 'Unique', 'Community', 'Valve', 'Self-Made', 'Strange', 'Haunted', "Collector's", 'Decorated'];
        const qRegex = new RegExp(`^(${qualities.join('|')})\\s+`, 'i');
        // Run twice in case of "Strange Unusual ..."
        name = name.replace(qRegex, '').replace(qRegex, '');

        name = name.replace(/\bfestivized\s+/i, '');

        return name.trim();
    }


    // Build next.backpack.tf/classifieds URL with extracted filters
    function buildClassifiedsUrl(skinportSlug, contextText, anchorElement) {
        const decoded = decodeURIComponent(skinportSlug).toLowerCase();
        const params = new URLSearchParams();

        // 1. Split Unusual Effect from slug ("item-name+effect-name")
        let baseSlug = decoded;
        let effectSlug = null;
        if (decoded.includes('+')) {
            const parts = decoded.split('+');
            effectSlug = parts.pop().replace(/-/g, ' ').trim();
            baseSlug = parts.join(' ');
        }

        // Always convert hyphens to spaces and trim for baseSlug
        baseSlug = baseSlug.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

        // Always convert hyphens to spaces and trim for baseSlug
        baseSlug = baseSlug.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

        // Strip "Festivized" so it isn't passed to backpack.tf filters
        baseSlug = baseSlug.replace(/\bfestivized\b/g, '').replace(/\s+/g, ' ').trim();

        // Fallback: detect effect from EFFECT_MAP inside context text if no "+" in slug
        if (effectSlug && EFFECT_MAP[effectSlug]) {
            params.set('particle', EFFECT_MAP[effectSlug]);
        } else if (effectSlug) {
            // Keep normalized name if JSON isn't populated yet
            const matchedKey = Object.keys(EFFECT_MAP).find(k => k === effectSlug);
            if (matchedKey) params.set('particle', EFFECT_MAP[matchedKey]);
        }

        // 2. Wear tier (for War Paints / Decorated weapons)
        for (const [wearName, wearId] of Object.entries(WEAR_TIERS)) {
            const wearClean = wearName.replace(/-/g, ' ');
            if (baseSlug.includes(wearClean)) {
                params.set('wearTier', wearId);
                baseSlug = baseSlug.replace(wearClean, '').trim();
                break;
            }
        }

        // 3. Killstreak tier
        let killstreakTier = null;
        if (baseSlug.includes('professional killstreak')) {
            killstreakTier = '3';
            baseSlug = baseSlug.replace('professional killstreak', '').trim();
        } else if (baseSlug.includes('specialized killstreak')) {
            killstreakTier = '2';
            baseSlug = baseSlug.replace('specialized killstreak', '').trim();
        } else if (baseSlug.includes('killstreak')) {
            killstreakTier = '1';
            baseSlug = baseSlug.replace('killstreak', '').trim();
        }
        if (killstreakTier) {
            params.set('killstreakTier', killstreakTier);
        }

        // 4. Quality & Elevated Quality
        let qualityId = null;
        let isStrange = false;

        if (/\bstrange\b/.test(baseSlug)) {
            isStrange = true;
            baseSlug = baseSlug.replace(/\bstrange\b/g, '').trim();
        }

        for (const [qName, qId] of Object.entries(QUALITY_IDS)) {
            if (qName === 'strange') continue;
            const regex = new RegExp(`\\b${qName}\\b`);
            if (regex.test(baseSlug)) {
                qualityId = qId;
                baseSlug = baseSlug.replace(regex, '').trim();
                break;
            }
        }

        if (qualityId) {
            params.set('quality', qualityId);
            if (isStrange) {
                params.set('elevated', '11'); // Strange elevated quality
            }
        } else if (isStrange) {
            params.set('quality', '11');
        }

        // 5. Detect Spell from context text
        const lowerContext = contextText.toLowerCase();
        for (const spell of SPELL_NAMES) {
            if (lowerContext.includes(spell)) {
                params.set('spell', toTitleCase(spell));
                break;
            }
        }

        // 6. Check if item is a Fabricator, Unusualifier, Strangifier, or Kit
        const targetPatterns = [
            { regex: /\b(.+?)\s+kit\s+fabricator\b/, useTargetParam: true },
            { regex: /\b(.+?)\s+unusualifier\b/, useTargetParam: true },
            { regex: /\b(.+?)\s+strangifier\b/, useTargetParam: true },
            { regex: /\b(.+?)\s+kit\b/, useTargetParam: false }
        ];

        let targetItem = null;
        let useTargetParam = false;
        for (const { regex, useTargetParam: isTarget } of targetPatterns) {
            const match = baseSlug.match(regex);
            if (match && match[1]) {
                targetItem = match[1].replace(/\s+/g, ' ').trim();
                useTargetParam = isTarget;
                break;
            }
        }


        // Set item / target item filter
        const cleanName = baseSlug.replace(/^[\s-]+|[\s-]+$/g, '').replace(/\s+/g, ' ');
        if (targetItem) {
            const formattedTarget = toTitleCase(targetItem.replace(/^[\s-]+|[\s-]+$/g, ''));
            if (useTargetParam) {
                params.set('targetItem', formattedTarget);
            } else {
                params.set('itemName', formattedTarget);
            }
        }

        const exactEffectName = effectSlug ? toTitleCase(effectSlug) : null;
        const exactName = anchorElement ? getExactItemName(anchorElement, exactEffectName) : null;

        // Fallback cleanup on the slug if the DOM title isn't found
        let fallbackName = toTitleCase(baseSlug.replace(/^[\s-]+|[\s-]+$/g, '').replace(/\s+/g, ' '));
        fallbackName = fallbackName
            .replace(/^Taunt\s+/i, 'Taunt: ')
            .replace(/\bS\b/g, "'s")
            .replace(/\s+'s/g, "'s");

        let finalName = targetItem
            ? toTitleCase(targetItem.replace(/^[\s-]+|[\s-]+$/g, ''))
            : (exactName || fallbackName);

        // Detect War Paint (both standalone "X War Paint" and applied "X Scattergun")
        const warPaintMatch = detectWarPaint(finalName);
        if (warPaintMatch) {
            params.set('texture', warPaintMatch.id);

            // Strip the War Paint name out of the weapon name
            const normFinal = normalizeForMatch(finalName);
            const remaining = normFinal.slice(warPaintMatch.norm.length).trim();

            if (!remaining || remaining === 'war paint') {
                finalName = 'War Paint';
            } else {
                // Re-strip from the original finalName (preserves capitalization & punctuation like "Huntsman", "Shotgun", etc.)
                const wpWords = warPaintMatch.norm.split(' ');
                const stripped = finalName
                    .replace(new RegExp(`^\\s*(?:${wpWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[\\s\\-\'’.,()]*')})[\\s\\-]*`, 'i'), '')
                    .trim();
                finalName = stripped || toTitleCase(remaining);
            }
        }
        finalName = finalName.replace(/\bfestivized\s+/i, '').trim();

        if (finalName && !useTargetParam) {
            params.set('itemName', finalName);
        }

        return `https://next.backpack.tf/classifieds?${params.toString()}`;
    }

    // Helper to extract the TF2 item slug from either the card or the current URL
    function getTf2ItemSlug(element) {
        const slugRegex = /\/tf2\/item\/([^/?#]+)/;

        let current = element.parentElement;
        while (current && current !== document.body) {
            const itemLink = current.querySelector('a[href*="/tf2/item/"]');
            if (itemLink) {
                const match = itemLink.getAttribute('href').match(slugRegex);
                if (match && match[1]) {
                    return match[1];
                }
            }
            current = current.parentElement;
        }

        const urlMatch = window.location.pathname.match(slugRegex);
        if (urlMatch && urlMatch[1]) {
            return urlMatch[1];
        }

        return null;
    }

    // Helper to clone the Steam link and customize it
    function createDropdownButton(templateLink, url, label) {
        const btn = templateLink.cloneNode(true);
        btn.setAttribute('href', url);
        btn.setAttribute('target', '_blank');
        btn.removeAttribute('data-backpack-checked');

        const icon = btn.querySelector('svg, img, i');
        if (icon) {
            icon.remove();
        }

        const textContainer = btn.querySelector('.ActionLink-title, span') || btn;
        textContainer.textContent = label;

        return btn;
    }

    // Process the DOM and inject the buttons
    function injectButtons() {
        const steamLinks = document.querySelectorAll('a[href*="steamcommunity.com/profiles/"]:not([data-backpack-checked])');

        steamLinks.forEach(steamLink => {
            steamLink.setAttribute('data-backpack-checked', 'true');

            const href = steamLink.getAttribute('href');
            const profileRegex = /\/profiles\/(\d{17})/;
            const match = href.match(profileRegex);

            let insertAfter = steamLink;

            /*if (match && match[1]) {
                const steamId = match[1];
                const backpackUrl = `https://next.backpack.tf/profiles/${steamId}`;
                const backpackBtn = createDropdownButton(steamLink, backpackUrl, 'See Backpack');

                steamLink.parentNode.insertBefore(backpackBtn, insertAfter.nextSibling);
                insertAfter = backpackBtn;
            }*/

            const itemSlug = getTf2ItemSlug(steamLink);
            if (itemSlug) {
                // "See Classifieds" button
                const contextText = getItemContextText(steamLink);
                const classifiedsUrl = buildClassifiedsUrl(itemSlug, contextText, steamLink);
                const classifiedsBtn = createDropdownButton(steamLink, classifiedsUrl, 'See Classifieds');

                steamLink.parentNode.insertBefore(classifiedsBtn, insertAfter.nextSibling);
                insertAfter = classifiedsBtn;

                // "View on Mann Co. Store" button
                const mannCoSlug = formatMannCoSlug(itemSlug);
                const mannCoUrl = `https://mannco.store/item/440-${mannCoSlug}`;
                const mannCoBtn = createDropdownButton(steamLink, mannCoUrl, 'View on Mann Co. Store');

                steamLink.parentNode.insertBefore(mannCoBtn, insertAfter.nextSibling);
            }
        });
    }

    // Use MutationObserver since Skinport popovers/dropdowns render dynamically
    const observer = new MutationObserver(() => {
        injectButtons();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
