/* ============================================================================
   PORTFOLIO CONTENT — 日本語 (Japanese) language pack.
   Same shape as content.js — used by the navbar language switcher.
   ========================================================================== */

export const profile = {
  name: 'Hsu Hnin Htet',
  shortName: 'Hsu',
  role: 'ウェブデベロッパー',
  location: 'ミャンマー・マンダレー',
  email: 'hsuhninhtet.main@gmail.com',
  availability: '海外案件を募集中 — フリーランス・正社員ともに可',
  linkedin: 'https://www.linkedin.com/in/hsu-hnin-htet-412612345/',
  github: 'https://github.com/hsuhninhtet-dev',
};

export const navLinks = [
  { id: 'about', label: '自己紹介' },
  { id: 'skills', label: 'スキル' },
  { id: 'experience', label: '経歴' },
  { id: 'education', label: '学歴・資格' },
  { id: 'projects', label: 'プロジェクト' },
  { id: 'contact', label: 'お問い合わせ' },
];

export const hero = {
  role: 'ウェブデベロッパー',
  meta: [
    { icon: 'briefcase', text: '実務経験 3年以上' },
    { icon: 'mapPin', text: 'ミャンマー・マンダレー' },
  ],
  lead: 'クリーンなコード、丁寧なデザイン、そして継続的な学習を通じて、アイデアを機能的なデジタル体験へと形にすることを楽しんでいるウェブデベロッパーです。ウェブアプリケーションやインタラクティブなユーザーインターフェースの構築において、3年以上の実務経験があります。',
  chips: ['React', 'JavaScript', 'Node.js', 'MobX', 'Material UI'],
  stats: [
    { value: '3+', label: '年の実務経験' },
    { value: '4', label: '主なプロジェクト' },
    { value: 'EN · 日本語', label: '言語' },
  ],
};

export const about = {
  paragraphs: [
    '**クリーンで使いやすいアプリケーション**を作ること、そして開発者として自分のスキルを磨き続けることに情熱を注いでいます。ここ3年間で、モダンなフレームワークを使用した**フロントエンド開発、フルスタックプロジェクト、状態管理**の実務経験を積み、複雑な問題を直感的なソリューションへと変換してきました。',
    '新しい技術の学習、効率的なコーディング手法の探求、そして実際にインパクトを与えるプロジェクトへの貢献が好きです。常に好奇心を持ち、**日本語の学習**をはじめとする自己研鑽を仕事と両立させながら、技術面と人間面の両方で成長することを目指しています。',
    '同じ志を持つ開発者や技術愛好家とつながり、知識を共有しながら、自分のスキルをさらに伸ばすチャレンジングなプロジェクトに取り組みたいと考えています。',
  ],
  facts: [
    { icon: 'briefcase', label: '職歴', value: '3年以上 · Web開発' },
    { icon: 'mapPin', label: '所在地', value: 'ミャンマー・マンダレー' },
    { icon: 'sparkles', label: '現在学習中', value: '日本語 · N3試験受験済 · N2学習中' },
  ],
  approach: [
    {
      icon: 'heart',
      tint: 'pink',
      title: '共感を込めたデザイン',
      text: 'プロダクトを使う人の状況、忍耐力、うまくいかない日々から考え、どのような場面でも優しくあり続けるフローをデザインします。',
    },
    {
      icon: 'code',
      tint: 'lavender',
      title: 'シンプルに構築する',
      text: '小さなコンポーネント、明確な命名、予測可能な状態。シンプルなコードは読みやすく、修正しやすく、長く生き続けます。',
    },
    {
      icon: 'layers',
      tint: 'cream',
      title: 'システムで考える',
      text: 'すべての画面はシステムの一部です。プロダクトが成長しても一貫性を保てるよう、再利用可能な部品を作ります。',
    },
    {
      icon: 'sparkles',
      tint: 'purple',
      title: '作って学ぶ',
      text: '初めてのものに直面したら、そのミニチュア版を作ってみます。わざと壊して試すことが、一番早い学び方だと考えています。',
    },
  ],
};

export const skills = [
  {
    title: 'フロントエンド開発',
    icon: 'code',
    tint: 'lavender',
    blurb: 'インタラクティブでレスポンシブなUI',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS', 'Next.js', 'TypeScript'],
  },
  {
    title: 'UIライブラリ',
    icon: 'layout',
    tint: 'pink',
    blurb: '洗練されたUIを素早く',
    items: ['Bootstrap', 'Material UI', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    title: '状態管理 & API',
    icon: 'layers',
    tint: 'purple',
    blurb: '予測可能な状態と連携されたデータ',
    items: ['MobX', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'バックエンド開発',
    icon: 'server',
    tint: 'cream',
    blurb: 'APIとデータ駆動の機能',
    items: ['Node.js', 'Express.js', 'MongoDB', 'Prisma ORM', 'SQLite'],
  },
  {
    title: 'Web品質',
    icon: 'globe',
    tint: 'blue',
    blurb: 'Webを良くする細部へのこだわり',
    items: ['Responsive Web Design', 'Semantic HTML', 'Web Accessibility (WCAG)', 'SEO', 'Web Standards'],
  },
  {
    title: 'ツール',
    icon: 'tool',
    tint: 'pink',
    blurb: '日々の相棒たち',
    items: ['Git', 'GitHub', 'GitLab', 'Azure DevOps', 'npm', 'pnpm'],
  },
  {
    title: 'AI支援開発',
    icon: 'sparkles',
    tint: 'blue',
    blurb: 'AIペアプログラマーで賢く作業',
    items: ['Cline', 'Claude Code', 'Codex'],
    wide: true,
  },
  {
    title: 'テスト & ドキュメント',
    icon: 'check',
    tint: 'purple',
    blurb: '丁寧なテストと明確なドキュメントによる品質',
    items: ['Unit Testing', 'Test Cases', 'Manual Testing', 'User Manuals', 'Documentation'],
    wide: true,
  },
  {
    title: 'コース & 探究',
    icon: 'bookOpen',
    tint: 'lavender',
    blurb: 'Professional Web Developerコースより',
    items: ['React Router', 'React Query', 'React Native', 'PHP', 'MySQL', 'Laravel'],
    learning: true,
    wide: true,
  },
  {
    title: '現在学習中',
    icon: 'lightbulb',
    tint: 'pink',
    iconTint: 'blue',
    blurb: '日々成長中 — 新しい言語とスキル',
    items: ['Java', 'Networking', 'Backend APIs', 'ITPEC IP', 'ITPEC FE'],
    learning: true,
    wide: true,
  },
];

export const experience = [
  {
    period: 'Jan 2026 — Present',
    role: 'ウェブデベロッパー',
    company: 'Kumo Solutions',
    location: 'ミャンマー・マンダレー',
    current: true,
    points: [
      '主力プロジェクト: NxStart — ESG・カーボン管理プラットフォーム。現在はフロントエンドとバックエンドの両方を担当。',
      '組織機能とユーザー管理機能の開発。',
      '一括アップロード機能の構築と保守。',
      '全社プロジェクト(NxMap、NxStart、NxPlan、Blue Onion)のバグ修正。',
    ],
    stack: ['React.js', 'JavaScript', 'Node.js'],
  },
  {
    period: 'Oct 2023 — Dec 2025',
    role: 'ジュニアウェブデベロッパー',
    company: 'Kumo Solutions',
    location: 'ミャンマー・マンダレー',
    current: false,
    points: [
      '主力プロジェクト: NxMap — 排出量マッピング・統合プラットフォーム。UI機能とバグ修正を担当するフロントエンド開発者として従事。',
      'Excel機能を担当: アップロード/インポート、ダウンロード/エクスポート、テンプレート生成、データバリデーションとマッピング、独自処理、一括アップロード、レポート生成。',
      'ユーザー管理機能の開発と保守。',
      '小規模プロジェクト: NxPlan — テストとバグ修正 · Blue Onion — UI機能。',
      'フロントエンド業務と並行して、バックエンド業務にも段階的に携わりました。',
    ],
    stack: ['React.js', 'JavaScript', 'Node.js'],
  },
  {
    period: 'Jul 2023 — Oct 2023',
    role: 'Web開発インターン',
    company: 'Kumo Solutions',
    location: 'ミャンマー・マンダレー',
    current: false,
    points: [
      'Kumo SolutionsにWeb開発インターンとして入社。',
      '初日からチームは英語でコミュニケーションを取り、海外パートナーと緊密に連携してきました。',
      'ソフトウェアテスターとしても従事 — テストケースの作成、ユニットテスト、ユーザーマニュアルとドキュメントの準備。',
      '3ヶ月後にジュニアウェブデベロッパーへ昇進。',
    ],
    stack: [],
  },
];

const projectsA = [
  {
    id: 'nxmap',
    name: 'NxMap',
    number: '01',
    category: '排出量マッピング & 統合',
    role: 'フロントエンド開発者',
    period: 'Jul 2023 — Jul 2025',
    description:
      '組織が温室効果ガスの排出データを可視化・監視・管理できるよう設計された、企業向け排出量マッピングプラットフォームです。排出情報の分析、環境パフォーマンスの追跡、外部エンタープライズシステムとのデータ統合のためのツールを提供し、より効果的なサステナビリティ管理を支援します。GHGプロトコル手法(ISO 14064-1/-2)に準拠し、Bureau Veritasによる保証を得ています。',
    contributions: [
      'Excelアップロード・インポート機能の開発と保守。',
      'Excelダウンロード・エクスポート機能の実装。',
      'Excelテンプレート生成への取り組み。',
      'Excelデータバリデーションとマッピングの実装。',
      'カスタムExcel処理の担当。',
      '一括アップロード機能への取り組み。',
      'Excelレポート生成への貢献。',
      'ユーザー管理機能の開発と保守。',
      'アプリケーションのバグ修正とUI改善。',
    ],
    detailed: true,
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
    highlights: [
      'GHGプロトコル手法',
      'ISO 14064-1/-2',
      'Bureau Veritas保証',
      'GHG排出量トラッキング',
      '環境データ開示',
      '外部システム連携',
      '企業の脱炭素化',
    ],
    screenshot: '/projects/nxmap.png',
    links: { live: null, github: null },
    visual: 'map',
    tint: 'lavender',
    url: 'nxmap',
  },
  {
    id: 'nxstart',
    name: 'NxStart',
    number: '02',
    category: 'ESG & カーボン管理',
    role: 'ウェブデベロッパー',
    period: null,
    description:
      '組織が環境データを収集・整理・監視・分析できるよう設計された、エンタープライズ向けESG・カーボン管理プラットフォームです。企業の温室効果ガス排出量の追跡、サステナビリティデータ管理、ESG報告を支援し、環境への影響とサステナビリティのパフォーマンスについて、より良い洞察を提供します。',
    contributions: [
      'プラットフォームのフロントエンド・バックエンド開発。',
      '組織機能とユーザー管理機能の開発。',
      '一括アップロード機能の構築と保守。',
      'プラットフォーム全体のバグ修正。',
    ],
    detailed: true,
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
    highlights: [
      'ESG & カーボン管理',
      'GHG排出量トラッキング',
      'サステナビリティ報告',
      'パスキーログイン',
    ],
    screenshot: '/projects/nxstart.png',
    links: { live: null, github: null },
    visual: 'start',
    tint: 'pink',
    url: 'nxstart',
  },
];

const projectsB = [
  {
    id: 'blue-onion',
    name: 'Blue Onion',
    number: '03',
    category: 'Webコラボレーションプラットフォーム',
    role: 'ジュニアウェブデベロッパー',
    period: 'Jul 2024 — Sep 2025',
    description:
      '統合されたWebアプリケーションに便利にアクセスできるよう設計された、Webベースのコラボレーションプラットフォームです。専用ボタンから接続先プラットフォームへスムーズにアクセスできるナビゲーションを提供しながら、独自のビジュアルアイデンティティとUIを維持しています。',
    contributions: [
      'ユーザーインターフェースコンポーネントの開発と改善。',
      '使いやすさと一貫性を高めるUIの改善。',
      'アプリケーションのバグの発見と修正。',
      '既存のフロントエンド機能の保守と改善。',
    ],
    detailed: false,
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
    highlights: [
      'Webコラボレーションプラットフォーム',
      '統合Webアプリケーション',
      'スムーズなナビゲーション',
    ],
    screenshot: '/projects/blueonion.png',
    links: { live: null, github: null },
    visual: 'onion',
    tint: 'blue',
    url: 'blue-onion',
  },
  {
    id: 'nxplan',
    name: 'NxPlan',
    number: '04',
    category: '脱炭素計画',
    role: 'ジュニアウェブデベロッパー',
    period: 'Sep 2024 — Dec 2024',
    description:
      '組織がカーボン排出量削減の戦略を策定・評価できるよう支援する脱炭素計画プラットフォームです。排出削減シナリオの探索、結果のシミュレーション、排出データとサステナビリティ目標に基づいた構造化された脱炭素計画の作成を可能にします。',
    contributions: [
      'プラットフォームとその機能のテスト。',
      'アプリケーションのバグの発見と修正。',
      '修正の検証と継続的な改善の支援。',
    ],
    detailed: false,
    stack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Bootstrap', 'Material UI (MUI)', 'Tailwind CSS'],
    highlights: [
      'ネットゼロ計画',
      '排出削減シナリオ',
      '透明性のある報告',
    ],
    screenshot: '/projects/nxplan.png',
    links: { live: null, github: null },
    visual: 'plan',
    tint: 'cream',
    url: 'nxplan',
  },
];

export const projects = [...projectsA, ...projectsB];

export const education = {
  major: '英語',
  level: '3年次',
  status: '4年次(最終学年)待ち',
  location: 'ミャンマー・マンダレー',
  details: [
    { label: '所在地', value: 'ミャンマー・マンダレー' },
    { label: '専攻', value: '英語専攻' },
    { label: '学年', value: '3年次 · 最終学年待ち' },
  ],
  jlpt: ['N5', 'N4', 'N3', 'N2', 'N1'],
  jlptExam: 'N3',
  jlptStudying: 'N2',
  itpec: ['IP', 'FE', 'AP'],
  itpecPreparing: ['IP', 'FE'],
  institution: 'ヤダナボン大学',
  languages: [
    {
      name: '英語',
      note: '中級レベル(Level 6)— 認定済み。',
      tag: 'Level 6 · 認定',
    },
    {
      name: '日本語',
      note: 'JLPT N3試験完了 — 結果待ち。',
      tag: 'N3 · N2学習中',
    },
  ],
};

export const certifications = [
  {
    title: 'Professional Web Developer Course',
    issuer: 'FairWay Technology',
    year: 'Mar 2026',
    credential: 'PWD-2-O-3-854',
    image: '/certificates/fairway-pwd2-certificate-thumb.png',
    link: 'https://fairway-main-v5kqlh.laravel.cloud/profile/certificate/1396',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: 'Jan 2026',
    credential: 'hsuhninhtet-rwdv9',
    image: null,
    link: 'https://www.freecodecamp.org/certification/hsuhninhtet/responsive-web-design-v9',
  },
  {
    title: 'Professional Web Developer Course',
    issuer: 'FairWay Technology',
    year: 'Oct 2025',
    credential: 'PWD-1-O-2-854',
    image: '/certificates/fairway-pwd1-certificate-thumb.png',
    link: 'https://fairway-main-v5kqlh.laravel.cloud/profile/certificate/670',
  },
  {
    title: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    year: 'Jan 2026',
    credential: 'hsuhninhtet-rwd',
    image: null,
    link: 'https://www.freecodecamp.org/certification/hsuhninhtet/responsive-web-design',
  },
  {
    title: 'ITPEC IP & FE Examinations',
    issuer: 'ITPEC — Information Technology Professionals Examination',
    year: '準備中',
    image: null,
    link: null,
  },
];

export const contact = {
  intro: 'プロジェクトのアイデアや機会についてお話ししませんか?ご連絡をお待ちしています。',
  note: 'このフォームはすべて入力済みの状態でメールアプリを開きます。内容は保存されず、ご本人の操作でのみ送信されます。',
  status: '現在、新しい案件を受け付けています。',
};

export const ui = {
  heroHi: 'こんにちは、',
  viewProjects: 'プロジェクトを見る',
  contactMe: 'お問い合わせ',
  downloadCv: 'CVをダウンロード',
  downloadCvPdf: 'CVをダウンロード (PDF)',
  downloadPortfolioPdf: 'ポートフォリオをダウンロード (PDF)',
  sayHello: 'ご挨拶',
  send: 'メッセージを送信',
  form: {
    name: 'お名前',
    email: 'メールアドレス',
    subject: '件名',
    message: 'メッセージ',
    phName: '山田太郎',
    phEmail: 'you@example.com',
    phSubject: 'どのようなご用件ですか?',
    phMessage: 'チームやプロジェクトのこと、あるいはご挨拶だけでも大丈夫です…',
    errName: 'お名前を教えてください。',
    errEmail: '返信のためにメールアドレスが必要です。',
    errEmailBad: 'メールアドレスの形式が正しくないようです。',
    errSubject: '短い件名があると早く返信できます。',
    errMessage: 'あと少し書いていただけると助かります — 10文字以上お願いします。',
    sentThanks: 'ありがとうございます',
    sentBody: 'メッセージが入力された状態でメールアプリが開きます。開かない場合は、こちらまで直接ご連絡ください —',
  },
  workLabel: '担当した作業',
  platformHighlights: 'プラットフォームの特長',
  projectWord: 'プロジェクト',
  liveDemo: 'ライブデモを見る',
  credentialHint: 'クレデンシャルIDを表示中 — 証明書リンクや画像は src/data/content.js に追加できます。',
  footerText: '♥ と React で作られました。',
};

export const headings = {
  about: { eyebrow: '自己紹介', title: '静かなコードで、心を込めたデザインを。' },
  skills: {
    eyebrow: 'スキル',
    title: '私のツールボックス',
    lead: '日常的に使っている技術を、用途ごとにまとめました。現在追加中のものもご紹介します。',
  },
  experience: {
    eyebrow: '経歴',
    title: '私が成長してきた場所',
    lead: '2023年7月にマンダレーのKumo SolutionsへWeb開発インターンとして入社し、3ヶ月後にジュニアウェブデベロッパーへ昇進、2026年1月からはウェブデベロッパーとして活躍しています。',
  },
  education: {
    eyebrow: '学歴 & 資格',
    title: '基礎と資格',
    lead: '大学での学び、専門資格、そして仕事と成長に役立てている言語について。',
  },
  projects: {
    eyebrow: 'プロジェクト',
    title: '自信を持ってお見せする作品',
    lead: '排出量マッピングやExcelデータワークフローから、コラボレーション・計画ツールまで、携わったプラットフォームを実際の画面とともにご紹介します。',
  },
  contact: { eyebrow: 'お問い合わせ', title: '素敵なものを一緒に作りましょう。' },
};
