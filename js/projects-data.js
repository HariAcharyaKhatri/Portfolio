// A live URL launches a working app. Documentation is deliberately separate.
// Keep the exact GitHub repository slug, including its case, in "repo".
const PROJECTS_DATA = [
  {
    repo: 'Chess-Review',
    title: 'Chess Review',
    category: 'web',
    image: 'chess-review',
    live: 'https://hariacharyakhatri.github.io/Chess-Review/',
    description: 'Import a chess game and replay it move by move to see where the advantage changed hands.',
    tech: ['React', 'TypeScript', 'Stockfish WASM'],
    keywords: 'PGN analytics web workers chess.com'
  },
  {
    repo: 'BranchVerse',
    title: 'BranchVerse',
    category: 'web',
    image: 'branchverse',
    live: 'https://branch-verse.vercel.app/',
    description: 'Create a character and choose how their story unfolds in an interactive fantasy world.',
    tech: ['React', 'TypeScript', 'Firebase'],
    keywords: 'AI visual novel storytelling Vite Tailwind CSS'
  },
  {
    repo: 'Silicon-Dynasty',
    title: 'Silicon Dynasty',
    category: 'games',
    image: 'silicon-dynasty',
    live: 'https://hariacharyakhatri.github.io/Silicon-Dynasty/',
    description: 'Start a computer company in 1952 and decide which technologies to research, build, and sell.',
    tech: ['React', 'TypeScript', 'Vite'],
    keywords: 'PC tycoon hardware simulation'
  },
  {
    repo: 'Coin-Crown',
    title: 'Crown & Coin',
    category: 'games',
    image: 'crown-coin',
    // The original Pages site serves raw TSX. This is the production build from f315ac8.
    live: './demos/crown/',
    description: 'Turn a small estate into a kingdom by managing workers, supply chains, and trade routes.',
    tech: ['TypeScript', 'PixiJS', 'Zustand'],
    keywords: 'React Dexie IndexedDB medieval simulation tycoon'
  },
  {
    repo: 'Caligo',
    title: 'Caligo',
    category: 'games',
    image: 'caligo',
    live: 'https://hariacharyakhatri.github.io/Caligo/',
    description: 'Explore a cyberpunk city, take on jobs, and trade goods in a text-based browser RPG.',
    tech: ['JavaScript', 'Web Audio', 'LocalStorage'],
    keywords: 'vertical city HTML CSS'
  },
  {
    repo: 'TypeX',
    title: 'TypeX',
    category: 'tools',
    image: 'typex',
    platform: 'Desktop',
    description: 'Practice typing offline with guided lessons and arcade games. Track speed and accuracy as you go.',
    tech: ['Java', 'Swing', 'Maven'],
    keywords: 'JDK 17 typing tutor keyboard WPM desktop'
  },
  {
    repo: 'TIGER-GAMBIT',
    title: 'Tiger’s Gambit',
    category: 'games',
    image: 'tiger-gambit',
    live: 'https://hariacharyakhatri.github.io/TIGER-GAMBIT/',
    description: 'Play Bagh-Chal, a Nepali strategy game where four tigers hunt and twenty goats try to trap them.',
    tech: ['JavaScript', 'SVG', 'CSS'],
    keywords: 'Nepal board game tigers gambit puzzles bagh chal'
  },
  {
    repo: 'AncientChess',
    title: 'Ancient Chess',
    category: 'games',
    image: 'ancient-chess',
    live: 'https://hariacharyakhatri.github.io/AncientChess/',
    description: 'Play classic chess or switch to Chaturanga and learn how the ancient Indian pieces move.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    keywords: 'board game chess engine'
  },
  {
    repo: 'LuminaryIDE',
    title: 'Luminary IDE',
    category: 'tools',
    image: 'luminary',
    platform: 'Desktop',
    docs: 'https://hariacharyakhatri.github.io/LuminaryIDE/',
    description: 'A desktop code editor I built for college, with syntax highlighting and automatic crash recovery.',
    tech: ['Java', 'Swing', 'AWT'],
    keywords: 'text editor documentation college project'
  },
  {
    repo: 'DimensionDetector',
    title: 'Dimension Detector',
    category: 'tools',
    image: 'dimension-detector',
    platform: 'Android',
    description: 'An Android prototype exploring how camera images and depth data can estimate object dimensions.',
    tech: ['Kotlin', 'Jetpack Compose', 'ARCore'],
    keywords: 'Android SDK mobile measurement 3D'
  },
  {
    repo: 'Morph',
    title: 'Morph',
    category: 'tools',
    image: 'morph',
    platform: 'CLI',
    description: 'A command-line tool for reading website styles and turning them into a Next.js project structure.',
    tech: ['TypeScript', 'Node.js', 'Next.js'],
    keywords: 'CLI Tailwind CSS design tokens'
  },
  {
    repo: 'Portfolio',
    title: 'Personal Portfolio',
    category: 'web',
    image: 'portfolio',
    live: 'https://hariacharyakhatri.github.io/Portfolio/',
    description: 'The site you’re browsing, with a searchable project library, keyboard navigation, and a dark theme.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    keywords: 'website GitHub Pages'
  }
];
