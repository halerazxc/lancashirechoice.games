import { Game } from '@/types';

function shuffleGames<T>(arr: T[], seed = 7293): T[] {
  const out = [...arr];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const gamesList: Game[] = [
  {
    slug: 'book-of-dead',
    title: 'Book of Dead',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Embark on an ancient Egyptian adventure with Rich Wilde in this legendary slot. Uncover hidden treasures within the mystical Book of Dead, triggering expanding symbols and free spins that can lead to monumental wins in the demo.',
    howToPlay: ['Set your preferred stake level using the controls at the bottom', 'Press the spin button or activate autoplay for continuous rounds', 'Land three or more Book of Dead scatter symbols to unlock free spins', 'During free spins, a special expanding symbol is randomly chosen'],
    tips: ['The Book symbol acts as both wild and scatter', 'Free spins can be retriggered during the bonus round', 'Higher volatility means less frequent but potentially larger payouts', 'Try different bet levels to find your comfort zone'],
    features: ['Expanding Symbols', 'Free Spins', 'Gamble Feature', 'High Volatility'],
    rating: 4.8,
    popularity: 98,
    thumbnailAlt: 'Book of Dead slot game thumbnail showing Rich Wilde explorer character with ancient Egyptian pyramids and golden Book of Dead symbol, dramatic desert lighting',
    screenshots: [
      { src: '/images/placeholder/games-book-of-dead-screen1.webp', alt: 'Book of Dead main gameplay screen with Egyptian-themed reels showing scarab, pharaoh and explorer symbols' },
      { src: '/images/placeholder/games-book-of-dead-screen2.webp', alt: 'Book of Dead free spins bonus round with expanding golden symbols on dark pyramid background' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=bookofdead&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'Is Book of Dead free to play?', answer: 'Yes, our demo version is entirely free. No real money is wagered or won — it is purely for entertainment and practice.' },
      { question: 'What is the RTP of Book of Dead?', answer: 'The theoretical Return to Player (RTP) is 96.21%, which is above average for online slots.' },
      { question: 'Can I play on mobile?', answer: 'Absolutely. The game is fully optimised for smartphones and tablets with responsive HTML5 technology.' },
    ],
    relatedSlugs: ['gates-of-olympus', 'golden-ticket', 'mystery-joker'],
    isFeatured: true,
    isTrending: true,
    dateAdded: '2025-06-15',
  },
  {
    slug: 'fire-joker',
    title: 'Fire Joker',
    provider: "Play'n GO",
    category: 'slots',
    description: 'A classic 3-reel slot with a fiery twist. Fire Joker blends retro charm with modern features, including a Respin of Fire and a Wheel of Multipliers that can ignite your entertainment to new heights.',
    howToPlay: ['Choose your wager and press spin', 'Match three identical symbols across any payline', 'Fill two reels with matching symbols to trigger the Respin of Fire', 'Fill all reels for the Wheel of Multipliers bonus'],
    tips: ['The Joker symbol is the highest-paying icon', 'Respin of Fire gives you a second chance when two reels match', 'The Wheel of Multipliers can multiply winnings up to 10x', 'Simple mechanics make this ideal for newcomers'],
    features: ['Respin of Fire', 'Wheel of Multipliers', '3-Reel Classic', 'Medium Volatility'],
    rating: 4.5,
    popularity: 88,
    thumbnailAlt: 'Fire Joker slot thumbnail with flaming jester character, classic 3-reel layout and fiery orange-red colour scheme',
    screenshots: [
      { src: '/images/placeholder/games-fire-joker-screen1.webp', alt: 'Fire Joker classic 3-reel gameplay with fruit symbols and flaming background effects' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=firejoker&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'How does the Respin of Fire work?', answer: 'When two reels display the same symbol, the third reel respins automatically, giving you another chance to complete a winning combination.' },
      { question: 'Is this a good slot for beginners?', answer: 'Yes, the straightforward 3-reel format and clear mechanics make Fire Joker an excellent starting point.' },
    ],
    relatedSlugs: ['book-of-dead', 'starburst', 'sweet-bonanza'],
    isTrending: true,
    dateAdded: '2025-07-01',
  },
  {
    slug: 'moon-princess',
    title: 'Moon Princess',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Inspired by magical girl anime, Moon Princess features three powerful princesses — Love, Star, and Storm — each wielding unique abilities. Clear the entire grid to trigger the Free Round and watch as cascading wins multiply your excitement.',
    howToPlay: ['Symbols cascade from above to fill the 5x5 grid', 'Match three or more identical symbols in a row or column', 'Each princess has a unique power that activates randomly', 'Clear all symbols from the grid to enter the Free Round'],
    tips: ['Storm is the most powerful princess, clearing rows and columns', 'Cascading wins build multipliers during a single spin', 'Aim for full grid clears to access the free round bonus', 'Combining princess powers can create chain reactions'],
    features: ['Cascading Wins', 'Princess Powers', 'Grid Clear Bonus', 'High Volatility'],
    rating: 4.7,
    popularity: 91,
    thumbnailAlt: 'Moon Princess slot thumbnail with three anime-style princess characters in front of a magical crescent moon with sparkles and stars',
    screenshots: [
      { src: '/images/placeholder/games-moon-princess-screen1.webp', alt: 'Moon Princess 5x5 grid gameplay with colorful anime symbols and princess character on the side' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=moonprincess&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'What are the princess powers?', answer: 'Love transforms one symbol type into another, Star adds wild symbols, and Storm destroys two symbol types from the grid.' },
    ],
    relatedSlugs: ['reactoonz', 'fire-joker', 'starburst'],
    dateAdded: '2025-07-10',
  },
  {
    slug: 'reactoonz',
    title: 'Reactoonz',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Enter the quirky alien laboratory where fuzzy one-eyed creatures populate a 7x7 grid. Reactoonz delivers cluster-pay mechanics with cascading wins and an array of quantum-powered bonus features.',
    howToPlay: ['Clusters of 5+ matching symbols anywhere on the grid create wins', 'Wins cascade — matched symbols vanish and new ones fall in', 'Charge the Quantum Leap metre by landing winning combinations', 'Quantum features include Implosion, Incision, Demolition, and Alteration'],
    tips: ['Focus on building the Quantum Leap charge for powerful bonuses', 'Gargantoon (the big alien) can turn the entire grid wild', 'Cascading wins can chain into massive combo sequences', 'The Fluctuation feature randomly adds wilds between rounds'],
    features: ['7x7 Grid', 'Cluster Pays', 'Quantum Features', 'Cascading Wins'],
    rating: 4.6,
    popularity: 89,
    thumbnailAlt: 'Reactoonz slot thumbnail with colourful one-eyed alien creatures on a 7x7 grid in a purple sci-fi laboratory setting',
    screenshots: [
      { src: '/images/placeholder/games-reactoonz-screen1.webp', alt: 'Reactoonz 7x7 grid filled with quirky alien creatures and quantum charge meter on the side' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=reactoonz&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'What is the Gargantoon?', answer: 'The Gargantoon is a massive 3x3 wild symbol that appears when you fully charge the Quantum Leap metre. It splits into smaller wilds over subsequent cascades.' },
    ],
    relatedSlugs: ['moon-princess', 'sweet-bonanza', 'gates-of-olympus'],
    dateAdded: '2025-06-20',
  },
  {
    slug: 'honey-rush',
    title: 'Honey Rush',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Enter a vibrant beehive where hexagonal clusters and cascading wins create a sweet experience. Honey Rush features a unique grid layout, Colony feature with random wilds, and the Queen Bee symbol that can transform the entire grid.',
    howToPlay: ['Spin the hexagonal grid and match clusters of 4+ identical symbols', 'Winning symbols disappear and new ones cascade down', 'Charge the Colony metre to unlock random wild features', 'Land the Queen Bee for a chance at a full-grid transformation'],
    tips: ['The hexagonal layout offers more cluster opportunities than traditional reels', 'Colony features add wilds at random — build the metre for bigger potential', 'Cascading wins can chain for impressive multipliers', 'Medium-high volatility suits players who enjoy anticipation'],
    features: ['Hexagonal Grid', 'Cluster Pays', 'Colony Feature', 'Cascading Wins'],
    rating: 4.5,
    popularity: 86,
    thumbnailAlt: 'Honey Rush slot thumbnail with golden honeycomb grid, bees and honey symbols on warm amber background',
    screenshots: [
      { src: '/images/placeholder/games-honey-rush-screen1.webp', alt: 'Honey Rush hexagonal grid gameplay with bee symbols and honey cascade' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=honeyrush&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'What is the Colony feature?', answer: 'The Colony metre fills as you land winning clusters. When charged, it triggers one of several random wild features that add wild symbols to the grid.' },
    ],
    relatedSlugs: ['reactoonz', 'moon-princess', 'sweet-bonanza'],
    isTrending: true,
    dateAdded: '2025-09-15',
  },
  {
    slug: 'rise-of-olympus',
    title: 'Rise of Olympus',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Join Zeus, Hades and Poseidon in this divine Greek mythology slot. Rise of Olympus features a 5x5 grid with Hand of God features — each god can transform symbols, add wilds or destroy symbols for cascading wins.',
    howToPlay: ['Match 3+ symbols in clusters anywhere on the 5x5 grid', 'Wins cascade and new symbols fall into place', 'Charge the Hand of God metre to trigger divine powers', 'Zeus, Hades and Poseidon each offer unique abilities'],
    tips: ['Hades transforms all of one symbol into another', 'Poseidon adds wild symbols to the grid', 'Zeus destroys two symbol types for more cascades', 'Combining god powers can create massive chain reactions'],
    features: ['5x5 Grid', 'Hand of God', 'Three God Powers', 'Cascading Wins'],
    rating: 4.6,
    popularity: 89,
    thumbnailAlt: 'Rise of Olympus slot thumbnail with Zeus, Hades and Poseidon, Greek temple and lightning on dramatic sky',
    screenshots: [
      { src: '/images/placeholder/games-rise-of-olympus-screen1.webp', alt: 'Rise of Olympus 5x5 grid with Greek god symbols and Hand of God feature' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=riseofolympus&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'Is this the same as Gates of Olympus?', answer: 'No. Rise of Olympus is from Play\'n GO with a 5x5 grid and Hand of God features. Gates of Olympus is from Pragmatic Play with a different layout and mechanics.' },
    ],
    relatedSlugs: ['gates-of-olympus', 'moon-princess', 'reactoonz'],
    isFeatured: true,
    dateAdded: '2025-09-25',
  },
  {
    slug: 'starburst',
    title: 'Starburst',
    provider: 'NetEnt',
    category: 'slots',
    description: 'The quintessential slot experience. Starburst dazzles with jewel-toned gems, cosmic visuals, and the iconic expanding Starburst Wild that triggers re-spins. Simple, elegant, and endlessly entertaining.',
    howToPlay: ['Set your bet level and coin value', 'Spin the 5x3 reel grid', 'Match symbols from left-to-right or right-to-left', 'Land Starburst Wilds on reels 2, 3, or 4 for expanding wilds and re-spins'],
    tips: ['Wins pay both ways, doubling your chances', 'Starburst Wilds expand to cover the entire reel', 'Up to three re-spins can trigger consecutively', 'Low volatility means frequent smaller wins'],
    features: ['Both-Way Pays', 'Expanding Wilds', 'Re-Spins', 'Low Volatility'],
    rating: 4.4,
    popularity: 95,
    thumbnailAlt: 'Starburst slot thumbnail with dazzling jewel gems in purple, green, yellow and blue against a cosmic starfield background',
    screenshots: [
      { src: '/images/placeholder/games-starburst-screen1.webp', alt: 'Starburst main gameplay with colourful gem symbols and expanding wild on the middle reel' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demo.evolution.com/demos/412/play?domain=30&expires=1771414911&signature=90e459871e758139528bff0916099bd365dc0e58cce7c71f9e4be1bb78cda652',
    faq: [
      { question: 'Why is Starburst so popular?', answer: 'Its combination of simplicity, both-way pays, frequent wins, and mesmerising visuals has made it one of the most-played demo slots worldwide.' },
    ],
    relatedSlugs: ['fire-joker', 'gonzos-quest', 'sweet-bonanza'],
    isFeatured: true,
    dateAdded: '2025-05-01',
  },
  {
    slug: 'gonzos-quest',
    title: "Gonzo's Quest",
    provider: 'NetEnt',
    category: 'slots',
    description: "Journey alongside the Spanish conquistador Gonzo through the jungles of South America in search of the lost city of gold, Eldorado. Avalanche reels replace traditional spinning with cascading stone blocks and rising multipliers.",
    howToPlay: ['Symbols fall into place on a 5x3 grid (Avalanche feature)', 'Winning combinations explode, allowing new symbols to cascade down', 'Each consecutive Avalanche increases the multiplier (up to 5x)', 'Three Free Fall symbols unlock the bonus round with multipliers up to 15x'],
    tips: ['Consecutive Avalanches can chain into substantial payouts', 'The Free Fall bonus offers dramatically higher multipliers', 'Watch for the golden Free Fall scatter symbols on reels 1, 2, and 3', 'Medium-high volatility rewards patient play'],
    features: ['Avalanche Reels', 'Increasing Multipliers', 'Free Fall Bonus', 'Medium-High Volatility'],
    rating: 4.6,
    popularity: 90,
    thumbnailAlt: "Gonzo's Quest slot thumbnail with conquistador character Gonzo standing before ancient Mayan stone temple ruins in lush jungle",
    screenshots: [
      { src: '/images/placeholder/games-gonzos-quest-screen1.webp', alt: "Gonzo's Quest gameplay showing stone block symbols cascading on the Avalanche reels with jungle backdrop" },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demo.evolution.com/demos/413/play?domain=30&expires=1771414958&signature=26f0c9d5233280bff3fe31ee24a9db07d12ae4b763ae76b91a479460e7ed1ad9',
    faq: [
      { question: 'What are Avalanche reels?', answer: 'Instead of spinning, symbols fall from above. Winning symbols explode and new ones cascade in, allowing multiple wins from a single round.' },
    ],
    relatedSlugs: ['starburst', 'book-of-dead', 'wolf-gold'],
    dateAdded: '2025-05-15',
  },
  {
    slug: 'sweet-bonanza',
    title: 'Sweet Bonanza',
    provider: 'Pragmatic Play',
    category: 'slots',
    description: 'A sugary wonderland where candies and fruits tumble across a 6x5 grid. Sweet Bonanza uses scatter-pay mechanics — land 8 or more matching symbols anywhere for a win, with tumble features and multiplier bombs in free spins.',
    howToPlay: ['Symbols appear on a 6x5 grid using scatter-pay mechanics', 'Land 8+ identical symbols anywhere on the grid to win', 'Winning symbols vanish and new ones tumble in from above', 'Four or more lollipop scatters trigger the Free Spins bonus'],
    tips: ['Multiplier bomb symbols in free spins can boost wins dramatically', 'The Ante Bet feature doubles your chance of free spins at 25% extra cost', 'Tumble wins chain together for combo potential', 'High volatility suits players who enjoy variance'],
    features: ['Scatter Pays', 'Tumble Feature', 'Multiplier Bombs', 'High Volatility'],
    rating: 4.7,
    popularity: 94,
    thumbnailAlt: 'Sweet Bonanza slot thumbnail with colourful candies, lollipops and fruit on a pastel candy-land backdrop with sugar crystals',
    screenshots: [
      { src: '/images/placeholder/games-sweet-bonanza-screen1.webp', alt: 'Sweet Bonanza 6x5 grid showing candy and fruit symbols with tumble animation and candy backdrop' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs20fruitsw&websiteUrl=https%3A%2F%2Fdemogamesfree.pragmaticplay.net&jurisdiction=99&lobby_url=https%3A%2F%2Fwww.pragmaticplay.com%2Fen%2F&lang=en&cur=USD',
    faq: [
      { question: 'What is the Ante Bet?', answer: 'The Ante Bet increases your wager by 25% but doubles the probability of triggering the Free Spins bonus round.' },
    ],
    relatedSlugs: ['gates-of-olympus', 'big-bass-bonanza', 'wolf-gold'],
    isFeatured: true,
    isTrending: true,
    dateAdded: '2025-06-01',
  },
  {
    slug: 'wolf-gold',
    title: 'Wolf Gold',
    provider: 'Pragmatic Play',
    category: 'slots',
    description: 'Roam the vast American prairies alongside majestic wolves, eagles, and wild horses. Wolf Gold combines stacked wilds, blazing re-spins, and three progressive jackpot tiers in a stunning frontier setting.',
    howToPlay: ['Spin the 5x3 reel grid across 25 paylines', 'Wolf symbols stack on all reels as wilds', 'Land 6+ moon symbols to trigger the Money Respin feature', 'Collect moon symbols during re-spins to fill the grid or win a jackpot'],
    tips: ['The Money Respin is where the biggest potential lies', 'Filling all 15 positions awards the Mega Jackpot', 'Free spins feature giant 3x3 symbols for massive coverage', 'Medium volatility provides balanced gameplay'],
    features: ['Stacked Wilds', 'Money Respin', 'Progressive Jackpots', 'Medium Volatility'],
    rating: 4.5,
    popularity: 87,
    thumbnailAlt: 'Wolf Gold slot thumbnail with majestic wolf howling at the moon over American canyon landscape at sunset',
    screenshots: [
      { src: '/images/placeholder/games-wolf-gold-screen1.webp', alt: 'Wolf Gold gameplay showing stacked wolf wilds and desert canyon scenery with warm sunset tones' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs25wolfgold&websiteUrl=https%3A%2F%2Fdemogamesfree.pragmaticplay.net&jurisdiction=99&lobby_url=https%3A%2F%2Fwww.pragmaticplay.com%2Fen%2F&lang=en&cur=USD',
    faq: [
      { question: 'Are the jackpots real money?', answer: 'No. In our free demo version, all jackpots are virtual. No real money is involved — the experience is purely for entertainment.' },
    ],
    relatedSlugs: ['sweet-bonanza', 'big-bass-bonanza', 'gonzos-quest'],
    dateAdded: '2025-07-05',
  },
  {
    slug: 'big-bass-bonanza',
    title: 'Big Bass Bonanza',
    provider: 'Pragmatic Play',
    category: 'slots',
    description: 'Cast your line into crystal waters for an angling adventure like no other. Big Bass Bonanza rewards patient fishermen with a lucrative free spins round where the fisherman wild collects money symbols for impressive hauls.',
    howToPlay: ['Spin the 5x3 grid across 10 paylines', 'Land three or more scatter symbols for free spins', 'During free spins, the fisherman symbol collects money fish values', 'Additional scatters during free spins award extra rounds'],
    tips: ['The fisherman wild is the key to big free spin payouts', 'Money symbols display their values — the fisherman collects them all', 'Retriggering free spins extends the bonus significantly', 'The fishing theme makes for relaxing casual play'],
    features: ['Collecting Wilds', 'Money Symbols', 'Free Spins', 'Medium Volatility'],
    rating: 4.4,
    popularity: 85,
    thumbnailAlt: 'Big Bass Bonanza slot thumbnail with cartoon fisherman reeling in a golden bass fish from sparkling blue lake',
    screenshots: [
      { src: '/images/placeholder/games-big-bass-screen1.webp', alt: 'Big Bass Bonanza gameplay with fishing-themed symbols and serene lake background' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs10bbbonanza&websiteUrl=https%3A%2F%2Fdemogamesfree.pragmaticplay.net&jurisdiction=99&lobby_url=https%3A%2F%2Fwww.pragmaticplay.com%2Fen%2F&lang=en&cur=USD',
    faq: [
      { question: 'How does the fisherman symbol work?', answer: 'In free spins, the fisherman wild lands on the reels and collects the values from all visible money fish symbols, adding them to your total.' },
    ],
    relatedSlugs: ['wolf-gold', 'sweet-bonanza', 'gates-of-olympus'],
    dateAdded: '2025-07-15',
  },
  {
    slug: 'gates-of-olympus',
    title: 'Gates of Olympus',
    provider: 'Pragmatic Play',
    category: 'slots',
    description: 'Ascend to Mount Olympus where Zeus himself presides over a 6x5 grid of divine symbols. Gates of Olympus uses scatter-pay mechanics with cascading tumbles and random multiplier orbs that can stack to extraordinary heights.',
    howToPlay: ['Symbols land on a 6x5 grid with scatter-pay mechanics', 'Land 8+ matching symbols anywhere for a win', 'Tumble feature removes winning symbols and drops new ones', 'Zeus may randomly drop multiplier orbs (2x to 500x) during tumbles'],
    tips: ['Multiplier orbs stack — multiple orbs in one sequence add together', 'The Ante Bet doubles scatter frequency at 25% cost increase', 'Buy Feature lets you skip straight to free spins', 'Extremely high volatility — big wins are rare but spectacular'],
    features: ['Scatter Pays', 'Multiplier Orbs', 'Tumble Feature', 'Very High Volatility'],
    rating: 4.8,
    popularity: 96,
    thumbnailAlt: 'Gates of Olympus slot thumbnail with mighty Zeus on clouds throwing lightning bolts with golden Greek temple columns',
    screenshots: [
      { src: '/images/placeholder/games-gates-of-olympus-screen1.webp', alt: 'Gates of Olympus 6x5 grid with jewel symbols and Zeus character raining multiplier orbs from above' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=vs20olympgate&websiteUrl=https%3A%2F%2Fdemogamesfree.pragmaticplay.net&jurisdiction=99&lobby_url=https%3A%2F%2Fwww.pragmaticplay.com%2Fen%2F&lang=en&cur=USD',
    faq: [
      { question: 'What are multiplier orbs?', answer: 'During tumbles, Zeus randomly drops multiplier symbols (2x–500x) onto the grid. All multiplier values within a single tumble sequence are added together and applied to your total win.' },
    ],
    relatedSlugs: ['sweet-bonanza', 'reactoonz', 'book-of-dead'],
    isFeatured: true,
    isTrending: true,
    dateAdded: '2025-06-10',
  },
  {
    slug: 'mystery-joker',
    title: 'Mystery Joker',
    provider: "Play'n GO",
    category: 'slots',
    description: 'A classic 3-reel mystery awaits with the enigmatic Joker at its centre. Mystery Joker combines nostalgic fruit machine aesthetics with modern bonus mechanics, including a Mystery Win feature and a Wheel of Fortune that delivers multipliers up to 10x.',
    howToPlay: ['Set your stake and spin the classic 3-reel grid', 'Match three identical symbols across 5 paylines', 'Fill two reels with matching symbols to trigger the Mystery Win', 'The Wheel of Fortune bonus awards multipliers on your total win'],
    tips: ['The Joker hat symbol is the highest-paying icon on the paytable', 'Mystery Win triggers when two reels match — the third respins automatically', 'The Wheel of Fortune can multiply winnings significantly', 'Low-medium volatility makes it ideal for longer play sessions'],
    features: ['Mystery Win', 'Wheel of Fortune', '3-Reel Classic', 'Low-Medium Volatility'],
    rating: 4.3,
    popularity: 79,
    thumbnailAlt: 'Mystery Joker slot thumbnail with classic joker hat symbol, 3-reel layout and mysterious purple lighting effects',
    screenshots: [
      { src: '/images/placeholder/games-mystery-joker-screen1.webp', alt: 'Mystery Joker classic 3-reel gameplay with fruit symbols and mystery bonus wheel' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=mysteryjoker&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'How does the Mystery Win work?', answer: 'When two of the three reels display matching symbols after a spin, the third reel automatically respins, giving you a second chance at a winning combination.' },
    ],
    relatedSlugs: ['fire-joker', 'book-of-dead', 'golden-ticket'],
    dateAdded: '2025-10-05',
  },
  {
    slug: 'gemix',
    title: 'Gemix',
    provider: "Play'n GO",
    category: 'slots',
    description: 'A dazzling gem-matching puzzle slot set across magical worlds. Gemix features a 7x7 grid where clusters of five or more identical gems create wins. Complete patterns to advance through enchanted realms, each with unique Crystal Charge bonuses.',
    howToPlay: ['Spin to fill the 7x7 grid with colourful gem symbols', 'Clusters of 5+ matching gems anywhere on the grid create wins', 'Winning gems vanish and new ones cascade from above', 'Complete the pattern overlay to progress to the next world'],
    tips: ['Each magical world has a different pattern to complete for world advancement', 'Crystal Charge bonuses become more powerful as you progress through worlds', 'Chain reactions from cascading gems can create massive combo sequences', 'The Nova Blast Crystal Charge clears all gems of one type from the grid'],
    features: ['7x7 Grid', 'Cluster Pays', 'World Progression', 'Crystal Charge Bonuses'],
    rating: 4.4,
    popularity: 82,
    thumbnailAlt: 'Gemix slot thumbnail with sparkling colourful gems on a 7x7 grid against a magical fantasy world backdrop',
    screenshots: [
      { src: '/images/placeholder/games-gemix-screen1.webp', alt: 'Gemix 7x7 grid gameplay with cascading gem clusters and magical world background' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=gemix&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'What are the Crystal Charge bonuses?', answer: 'Crystal Charge bonuses activate when you collect enough winning gems. They include Nova Blast (removes all of one gem type), Crystal Warp (transforms gems), and Chain Lightning (adds wild symbols).' },
    ],
    relatedSlugs: ['reactoonz', 'moon-princess', 'honey-rush'],
    dateAdded: '2025-10-15',
  },
  {
    slug: 'golden-ticket',
    title: 'Golden Ticket',
    provider: "Play'n GO",
    category: 'slots',
    description: 'Step right up to the greatest show on earth! Golden Ticket transforms the slot experience into a circus spectacle with a 5x5 grid where symbols cascade from above. Clear an entire column to trigger free spins, where multipliers rise with every cleared column.',
    howToPlay: ['Symbols fall into a 5x5 grid from above', 'Match 3+ identical symbols in a horizontal or vertical line', 'Winning symbols disappear and new ones cascade down', 'Clear an entire column of symbols to trigger the bonus free spins round'],
    tips: ['Clearing columns during free spins increases the multiplier for that column', 'Multiple column clears in one spin stack multipliers dramatically', 'The circus ringmaster wild symbol substitutes for all regular symbols', 'Medium volatility provides a balanced experience of wins and anticipation'],
    features: ['5x5 Grid', 'Cascading Wins', 'Column Multipliers', 'Medium Volatility'],
    rating: 4.5,
    popularity: 84,
    thumbnailAlt: 'Golden Ticket slot thumbnail with circus tent, ringmaster character and golden ticket stub against a starlit big-top backdrop',
    screenshots: [
      { src: '/images/placeholder/games-golden-ticket-screen1.webp', alt: 'Golden Ticket 5x5 grid gameplay with circus-themed symbols cascading and column clear animation' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=goldenticket&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'How do I trigger free spins?', answer: 'Clear all 5 symbols from any single column during base gameplay. This awards 5 free spins, plus additional free spins for each extra column cleared on the triggering spin.' },
    ],
    relatedSlugs: ['gemix', 'fire-joker', 'mystery-joker'],
    isTrending: true,
    dateAdded: '2025-10-20',
  },
  // CARD GAMES
  {
    slug: 'classic-blackjack',
    title: 'American Blackjack',
    provider: 'Pragmatic Play',
    category: 'card-games',
    description: 'The timeless card game of twenty-one, presented in a polished Pragmatic Play rendition. Test your strategic thinking against the dealer, making hit, stand, double-down, and split decisions to get as close to 21 without going bust.',
    howToPlay: ['Place your virtual bet using the chip selector', 'You receive two cards face-up; the dealer gets one face-up and one face-down', 'Choose to Hit (draw another card), Stand (keep your hand), Double Down, or Split pairs', 'Beat the dealer by getting closer to 21 without exceeding it'],
    tips: ['Always stand on 17 or higher', 'Double down on 11 when the dealer shows 2–10', 'Never split tens or fives', 'Always split aces and eights'],
    features: ['6-Deck Shoe', 'Split & Double Down', 'Insurance', 'Dealer Stands on 17'],
    rating: 4.7,
    popularity: 93,
    thumbnailAlt: 'Classic Blackjack game thumbnail with green felt table, two face-up cards showing ace of spades and king of hearts, casino chips stacked beside',
    screenshots: [
      { src: '/images/placeholder/games-classic-blackjack-screen1.webp', alt: 'Classic Blackjack gameplay showing cards dealt on green felt with action buttons below' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?cur=USD&gameSymbol=bjmb&lang=en',
    faq: [
      { question: 'Is this real-money blackjack?', answer: 'No. This is a free social game using virtual chips. No real money is wagered, won, or lost.' },
      { question: 'What rules does this version follow?', answer: 'Standard American rules: 6-deck shoe, dealer stands on soft 17, blackjack pays 3:2, insurance available.' },
    ],
    relatedSlugs: ['vegas-blackjack', 'texas-holdem-poker', 'baccarat'],
    isFeatured: true,
    isTrending: true,
    dateAdded: '2025-05-20',
  },
  {
    slug: 'vegas-blackjack',
    title: 'Multihand Blackjack',
    provider: 'Pragmatic Play',
    category: 'card-games',
    description: 'Take on the dealer across multiple hands simultaneously in this premium Pragmatic Play blackjack variant. Multihand Blackjack offers sleek animations, realistic card dealing, and the strategic depth of managing several positions at once.',
    howToPlay: ['Select chip denominations to place bets on up to three hands', 'Cards are dealt with smooth animation to each active position', 'Make your move for each hand: Hit, Stand, Double, or Split', 'The dealer reveals and plays according to house rules once all hands are complete'],
    tips: ['Use basic strategy independently for each hand', 'Start with two hands and add the third once comfortable', 'Manage your virtual bankroll across sessions and positions', 'Perfect for practising multi-table decision-making'],
    features: ['Up to 3 Hands', 'Realistic Animations', 'Multiple Chip Denominations', 'Touch Optimised'],
    rating: 4.5,
    popularity: 84,
    thumbnailAlt: 'Multihand Blackjack game thumbnail with luxurious red velvet table, scattered playing cards and golden casino chips under neon lights',
    screenshots: [
      { src: '/images/placeholder/games-vegas-blackjack-screen1.webp', alt: 'Multihand Blackjack gameplay with animated card dealing and chip stacks on dark table' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?cur=USD&gameSymbol=bjma&lang=en',
    faq: [
      { question: 'How is Multihand Blackjack different from single-hand?', answer: 'You can play up to three hands at once against the same dealer, adding a layer of strategic complexity and faster-paced action.' },
    ],
    relatedSlugs: ['classic-blackjack', 'baccarat', 'texas-holdem-poker'],
    dateAdded: '2025-06-25',
  },
  {
    slug: 'texas-holdem-poker',
    title: "Texas Hold'em Poker",
    provider: 'iDev Games',
    category: 'card-games',
    description: "The world's most popular poker variant, brought to life in polished HTML5. Play this social version of Texas Hold'em, featuring pre-flop, flop, turn, and river betting rounds with strategic depth and competitive gameplay.",
    howToPlay: ["Receive two hole cards dealt face-down", 'Place bets during pre-flop, flop, turn, and river rounds', 'Use community cards combined with your hole cards to make the best five-card hand', 'The strongest hand at showdown wins the pot'],
    tips: ['Position is crucial — late position gives you more information', "Don't play every hand; patience is a winning strategy", 'Learn to read betting patterns of opponents', 'Start with premium hands like pocket aces, kings, and queens'],
    features: ['Full Betting Rounds', 'Community Cards', 'Hand Rankings', 'Strategic Gameplay'],
    rating: 4.6,
    popularity: 91,
    thumbnailAlt: "Texas Hold'em Poker game thumbnail with green poker table, community cards spread in the centre, poker chips and two hole cards",
    screenshots: [
      { src: '/images/placeholder/games-texas-holdem-screen1.webp', alt: "Texas Hold'em gameplay showing community cards, player cards and betting interface" },
    ],
    demoType: 'iframe',
    demoUrl: 'https://idev.games/embed/poker-web',
    faq: [
      { question: 'Can I play against other people?', answer: 'The demo provides AI-driven opponents for practice. Social features and multiplayer modes may be available depending on the platform.' },
      { question: 'Is real money involved?', answer: 'Absolutely not. All chips are virtual. This is purely an entertainment and learning tool.' },
    ],
    relatedSlugs: ['classic-blackjack', 'baccarat', 'vegas-blackjack'],
    isFeatured: true,
    dateAdded: '2025-05-25',
  },
  {
    slug: 'baccarat',
    title: 'Mini Baccarat',
    provider: "Play'n GO",
    category: 'card-games',
    description: "The sophisticated card game favoured by James Bond himself, presented in Play'n GO's streamlined Mini Baccarat format. Bet on the Player, Banker, or Tie in this elegant 6-deck game where the hand closest to nine wins.",
    howToPlay: ['Choose your bet: Player, Banker, or Tie', 'Two cards are dealt to both Player and Banker', 'A third card may be drawn according to fixed rules', 'The hand closest to 9 wins; face cards and tens count as zero'],
    tips: ['Banker bet has the lowest house edge (approximately 1.06%)', 'Avoid the Tie bet — it has a high house advantage', 'Card counting is less effective in Baccarat than Blackjack', 'Tie pays 8:1 but occurs less than 10% of the time'],
    features: ['Player/Banker/Tie Bets', '6-Deck Shoe', 'Score History', '8:1 Tie Payout'],
    rating: 4.3,
    popularity: 77,
    thumbnailAlt: 'Mini Baccarat game thumbnail with elegant dark green table, two hands of cards, and gold-trimmed card shoe',
    screenshots: [
      { src: '/images/placeholder/games-baccarat-screen1.webp', alt: 'Mini Baccarat gameplay showing Player and Banker hands on elegant table with bet areas' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=minibaccarat&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'How do card values work in Baccarat?', answer: 'Aces count as 1, cards 2–9 are face value, and tens/face cards count as 0. If the total exceeds 9, only the second digit counts (e.g., 15 becomes 5).' },
    ],
    relatedSlugs: ['classic-blackjack', 'texas-holdem-poker', 'vegas-blackjack'],
    dateAdded: '2025-08-15',
  },
  // BINGO
  {
    slug: 'viking-runecraft-bingo',
    title: 'Viking Runecraft Bingo',
    provider: "Play'n GO",
    category: 'bingo',
    description: 'Set sail to the realm of Norse mythology in this thrilling video bingo adventure from Play\'n GO. Thirty balls are drawn from a pool of 90, and you can play up to four cards simultaneously. Trigger divine bonus rounds linked to Thor, Odin, Freya, and Heimdall for legendary rewards.',
    howToPlay: ['Purchase up to 4 bingo cards with virtual currency', 'Watch as 30 balls are drawn from a pool of 90 numbers', 'Numbers are automatically marked (auto-daubed) on your cards', 'Complete patterns to win — line, two lines, or full house'],
    tips: ['Playing with more cards increases your chances of winning', 'Each Norse god bonus has different reward mechanics', 'The Extra Ball feature lets you purchase up to 13 additional draws', 'Perimeter patterns on your cards trigger special bonus rounds'],
    features: ['90-Ball Video Bingo', '4 God Bonus Games', 'Extra Ball Feature', 'Up to 4 Cards'],
    rating: 4.4,
    popularity: 80,
    thumbnailAlt: 'Viking Runecraft Bingo thumbnail with Norse Viking warrior characters, runestone symbols and bingo cards set against a dramatic Scandinavian fjord landscape',
    screenshots: [
      { src: '/images/placeholder/games-viking-bingo-screen1.webp', alt: 'Viking Runecraft Bingo gameplay with Norse-themed bingo cards and drawn ball numbers' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=vikingrunecraftbingo&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'How many cards can I play at once?', answer: 'You can play up to four bingo cards simultaneously. More cards increase your chances but require a larger virtual bet.' },
      { question: 'What are the Norse god bonuses?', answer: 'Four divine bonus rounds — Thor (God of Thunder), Odin (God of Wisdom), Freya (Goddess of Beauty), and Heimdall (God of Vigilance) — each with unique reward mechanics.' },
    ],
    relatedSlugs: ['super-wheel', 'classic-blackjack', 'gemix'],
    isTrending: true,
    dateAdded: '2025-06-05',
  },
  // CASUAL
  {
    slug: 'super-wheel',
    title: 'Super Wheel',
    provider: "Play'n GO",
    category: 'casual',
    description: "Give the grand wheel a spin in Play'n GO's classic table game. Super Wheel features seven betting positions — predict which number the wheel lands on and collect your payout. Simple to learn, thrilling to play, with payouts of up to 45:1.",
    howToPlay: ['Place your virtual chips on one or more of the seven betting positions', 'Press Spin to set the wheel in motion', 'The wheel gradually slows and the pointer selects the winning segment', 'Matching bets pay out according to the paytable (1:1 up to 45:1)'],
    tips: ['Lower-number bets (1, 2, 5) win more often but pay less', 'Higher-number bets (10, 20, 40) are rarer but offer larger multipliers', 'The Joker segment (45:1) is the most elusive', 'Spread your bets for steadier returns or focus for high-risk thrills'],
    features: ['7 Betting Positions', 'Up to 45:1 Payout', 'Physics-Based Spin', 'Instant Results'],
    rating: 4.5,
    popularity: 83,
    thumbnailAlt: 'Super Wheel game thumbnail with large colourful spinning wheel divided into numbered segments with a golden pointer and luxurious casino backdrop',
    screenshots: [
      { src: '/images/placeholder/games-super-wheel-screen1.webp', alt: 'Super Wheel spinning wheel with numbered segments and casino-style betting layout' },
    ],
    demoType: 'iframe',
    demoUrl: 'https://asccw.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=superwheel&lang=en_GB&practice=1&channel=desktop&demo=2',
    faq: [
      { question: 'Is the wheel outcome random?', answer: 'Yes. The outcome is determined by a certified random number generator (RNG). The spinning animation is purely visual.' },
    ],
    relatedSlugs: ['viking-runecraft-bingo', 'classic-blackjack', 'golden-ticket'],
    isTrending: true,
    dateAdded: '2025-06-30',
  },
];

export const games = shuffleGames(gamesList);

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getFeaturedGames(): Game[] {
  return games.filter((g) => g.isFeatured);
}

export function getTrendingGames(): Game[] {
  return games.filter((g) => g.isTrending);
}

export function getGamesByCategory(category: Game['category']): Game[] {
  return games.filter((g) => g.category === category);
}

export function getRelatedGames(slugs: string[]): Game[] {
  return games.filter((g) => slugs.includes(g.slug));
}

export function searchGames(query: string): Game[] {
  const q = query.toLowerCase();
  return games.filter(
    (g) =>
      g.title.toLowerCase().includes(q) ||
      g.provider.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q)
  );
}
