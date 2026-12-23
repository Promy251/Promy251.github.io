export const profile = {
  name: 'Tasnia Haque Promy',
  title: 'ML Researcher & Software Developer',
  tagline:
  'I work on machine learning across natural language processing, computer vision, and large language models, and I build web and mobile applications.',
  location: 'Sylhet, Bangladesh',
  photo: '/profile.png',
  email: 'tasniahaque456@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tasnia-promy-2295b2418',
  github: 'https://github.com/Promy251',
}

export const about = [
  'I am a Computer Science and Engineering graduate from Leading University, Sylhet, Bangladesh. My research interests lie in machine learning, natural language processing, computer vision, and the evaluation of large language models.',
  'I enjoy turning research ideas into working systems, from building datasets and training models to designing careful experiments. Alongside research, I develop web and mobile applications, and I am always eager to learn new tools and take on challenging problems.',
]

export const papers = [
  {
    title:
      'BanglaIEHS: A Novel Dataset and Multi-Task Contrastive Framework for Target-Aware Bengali Hate Speech Classification',
    authors: 'Tasnia Haque Promy, S.M. Minhaj Chowdhury, Kulsuma Tuj Johura Toma, Soumik Paul Jisun, Md Arifuzzaman',
    venue: 'IEEE COMPAS 2026',
    tags: ['Bangla NLP', 'Hate speech', 'Dataset', 'BanglaBERT'],
    summary:
      'We built a dataset of 14,003 Bangla social media comments, each labelled for how intense the hate is and who it targets. Our multi-task model, based on BanglaBERT, reached 85% accuracy on hate intensity and beat every baseline we tested.',
    status: 'Published',
    link: 'https://ieeexplore.ieee.org/document/11834097',
  },
  {
    title:
      'Evaluating LLM-Generated Synthetic Tabular Data for Classification: A Train-on-Synthetic, Test-on-Real Benchmark of ChatGPT, Gemini, and Copilot',
    authors: 'Pulock Deb Roy, Zabin Tasmin, Badar Hossain, Tasnia Haque Promy, Umashanker Gupta Chowdhury, Angshu Dey, Md. Jalal Uddin Chowdhury',
    venue: 'IEEE COMPAS 2026',
    tags: ['LLM evaluation', 'Synthetic data', 'Classification'],
    summary:
      'We asked ChatGPT, Gemini and Copilot to generate synthetic student performance data, trained ten classifiers on it, and tested them on real records. ChatGPT data worked nearly as well as real data, Copilot was inconsistent, and Gemini carried little useful signal.',
    status: 'Published',
    link: 'https://ieeexplore.ieee.org/document/11834095',
  },
]

export const projects = [
  {
    name: 'Pomodoro Garden',
    description:
      'A focus timer that grows a virtual garden: each completed session plants a flower. Features custom session lengths, generated chime sounds, and saved progress.',
    tags: ['React', 'JavaScript', 'CSS animations', 'Web Audio API'],
    live: 'https://promy251.github.io/pomodoro-garden/',
    code: 'https://github.com/Promy251/pomodoro-garden',
  },
  {
    name: 'Todo App',
    description:
      'A task manager with filtering, inline editing, and saved tasks, built with reusable React components.',
    tags: ['React', 'JavaScript', 'localStorage'],
    live: 'https://promy251.github.io/Todo-App/',
    code: 'https://github.com/Promy251/Todo-App',
  },
  {
    name: 'Event Ease',
    description:
      'An Android app for managing events, with secure user sign-in and event data stored and synced in the cloud. Built as a third-year university project.',
    tags: ['Android', 'Java', 'Firebase Auth', 'Firebase Realtime Database'],
    live: null,
    code: 'https://github.com/Promy251/Event-Ease',
  },
  {
    name: 'IronTrack',
    description:
      'A gym tracker Android app for logging workouts set by set (exercise, weight, reps, and warm- up sets) and tracking body-weight progress toward a goal. Users sign up with email and password, and each user\'s data is stored securely in the cloud.',
    tags: ['Android', 'Firebase Auth', 'Cloud Firestore'],
    live: null,
    code: 'https://github.com/Promy251/IronTrack',
  },
  {
    name: 'Friends Trivia Battle',
    description:
      'A two-player quiz game for fans of the TV show Friends. Players take turns answering trivia questions and compete for the higher score.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://promy251.github.io/friends-trivia-battle/',
    code: 'https://github.com/Promy251/friends-trivia-battle',
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'JavaScript'] },
  { group: 'Machine Learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'pandas'] },
  { group: 'Web & Mobile', items: ['React', 'Android', 'Firebase', 'HTML & CSS', 'Git & GitHub'] },
]

export const education = [
  {
    icon: '🎓',
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Leading University, Sylhet, Bangladesh',
    year: '2026',
    result: 'CGPA 3.73 / 4.00',
  },
  {
    icon: '📘',
    degree: 'Higher Secondary Certificate (HSC), Science',      // 
    school: 'Scholarshome, Sylhet',                               
    year: '2021',                                                
    result: 'GPA 5.00 / 5.00',                                   
  },
  {
    icon: '📗',
    degree: 'Secondary School Certificate (SSC), Science',      // 
    school: 'Scholarshome, Sylhet',                                
    year: '2019',                                                
    result: 'GPA 5.00 / 5.00',                                   
  },
]
