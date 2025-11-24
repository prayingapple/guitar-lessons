import React, { useState } from 'react';
import { Guitar, Music, Zap, Star, Play, Info } from 'lucide-react';

// --- データ定義 ---

const LESSON_DATA = [
  {
    id: 1,
    category: 'finger',
    title: 'クロマチック・ウォームアップ',
    level: 1,
    description: 'まずは人差し指から小指までを順番に使う基本練習です。指をバタつかせないように注意しましょう。',
    tab: `
e|-------------------------|
B|-------------------------|
G|-------------------------|
D|-------------------------|
A|-------------1-2-3-4-----|
E|-1-2-3-4-----------------|
   1 2 3 4     1 2 3 4 (指番号)
    `
  },
  {
    id: 2,
    category: 'finger',
    title: 'ストリング・スキッピング',
    level: 2,
    description: '弦を飛び越える移動（スキッピング）です。ピッキングの正確性が求められます。',
    tab: `
e|-------------------------|
B|-------1-2---------------|
G|-------------------------|
D|---1-2-------------------|
A|-------------------------|
E|-1-2-------1-2-----------|
    `
  },
  {
    id: 3,
    category: 'finger',
    title: 'スパイダー・ウォーク',
    level: 3,
    description: '指を独立させて動かす高難易度の運指です。音が途切れないように意識してください。',
    tab: `
e|-------------------------|
B|-----2-4-------1-3-------|
G|-------------------------|
D|---1-----3---2-----4-----|
A|-------------------------|
E|-1---------2-------------|
    `
  },
  {
    id: 4,
    category: 'rhythm',
    title: '8ビート・ダウンストローク',
    level: 1,
    description: 'すべての音をダウンピッキングで弾きます。一定のリズムをキープしましょう。',
    tab: `
   Count: 1 & 2 & 3 & 4 &
   Str:   D D D D D D D D
e|--------x-x-x-x-x-x-x-x--|
B|--------x-x-x-x-x-x-x-x--|
G|--------x-x-x-x-x-x-x-x--|
   (ミュート状態で練習)
    `
  },
  {
    id: 5,
    category: 'rhythm',
    title: 'オルタネイト・ピッキング',
    level: 2,
    description: 'ダウン(D)とアップ(U)を交互に行います。手首を柔らかく使いましょう。',
    tab: `
   Count: 1 & 2 & 3 & 4 &
   Str:   D U D U D U D U
e|--------x-x-x-x-x-x-x-x--|
B|--------x-x-x-x-x-x-x-x--|
    `
  },
  {
    id: 6,
    category: 'rhythm',
    title: '16ビート・シンコペーション',
    level: 3,
    description: '空ピッキング（空振り）を含んだ複雑なリズムです。グルーヴを感じてください。',
    tab: `
   Count: 1 e & a 2 e & a
   Str:   D   D U   U D
e|--------x---x-x---x-x----|
B|--------x---x-x---x-x----|
    `
  },
  {
    id: 7,
    category: 'phrase',
    title: 'ロックの王道リフ',
    level: 1,
    description: '指一本で弾ける有名なリフのパターンです。パワーコードの基礎になります。',
    tab: `
e|-------------------------|
B|-------------------------|
G|---0--3--5----0--3--6-5--|
D|---0--3--5----0--3--6-5--|
A|-------------------------|
E|-------------------------|
    `
  },
  {
    id: 8,
    category: 'phrase',
    title: 'ペンタトニック・リック',
    level: 2,
    description: 'ブルースやロックでよく使われる「ペンタトニックスケール」を使ったフレーズです。',
    tab: `
e|-------5-----------------|
B|-----5---8-5-------------|
G|-7b9---------7-5---------|
D|-----------------7-------|
A|-------------------------|
E|-------------------------|
    `
  },
  {
    id: 9,
    category: 'phrase',
    title: 'メロディアス・ベンド',
    level: 3,
    description: 'チョーキング（ベンド）とビブラートを組み合わせた、泣きのギターフレーズです。',
    tab: `
e|-------------------------|
B|--15b17--15b17~~~--------|
G|------------------14-12--|
D|-------------------------|
A|-------------------------|
E|-------------------------|
    `
  }
];

// --- コンポーネント ---

const TabDisplay = ({ tab }) => (
  <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 overflow-x-auto shadow-inner">
    <pre className="font-mono text-green-400 text-sm leading-tight whitespace-pre">
      {tab.trim()}
    </pre>
  </div>
);

const DifficultyStars = ({ level }) => (
  <div className="flex space-x-1">
    {[1, 2, 3].map((star) => (
      <Star
        key={star}
        size={16}
        className={star <= level ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}
      />
    ))}
  </div>
);

const LessonCard = ({ lesson }) => (
  <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-700 hover:border-indigo-500 group">
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider 
          ${lesson.category === 'finger' ? 'bg-blue-900 text-blue-200' : 
            lesson.category === 'rhythm' ? 'bg-purple-900 text-purple-200' : 
            'bg-orange-900 text-orange-200'}`}>
          {lesson.category === 'finger' ? '運指 (Finger)' : lesson.category === 'rhythm' ? 'リズム (Rhythm)' : 'フレーズ (Phrase)'}
        </span>
        <DifficultyStars level={lesson.level} />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
        {lesson.title}
      </h3>
      <p className="text-slate-400 text-sm mb-6 h-10 line-clamp-2">
        {lesson.description}
      </p>

      <div className="mb-4">
        <p className="text-xs text-slate-500 mb-2 font-mono">TABLATURE</p>
        <TabDisplay tab={lesson.tab} />
      </div>

      <button className="w-full mt-2 py-2 bg-slate-700 hover:bg-indigo-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium">
        <Play size={16} />
        練習を開始する
      </button>
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredLessons = activeTab === 'all' 
    ? LESSON_DATA 
    : LESSON_DATA.filter(lesson => lesson.category === activeTab);

  const categories = [
    { id: 'all', label: 'すべて', icon: <Music size={18} /> },
    { id: 'finger', label: '運指練習', icon: <Zap size={18} /> },
    { id: 'rhythm', label: 'リズム', icon: <Guitar size={18} /> },
    { id: 'phrase', label: 'フレーズ', icon: <Star size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Guitar size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Guitar<span className="text-indigo-400">Start</span>
            </h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">ホーム</a>
            <a href="#" className="hover:text-white transition-colors">コード表</a>
            <a href="#" className="hover:text-white transition-colors">チューナー</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-indigo-900/20 to-slate-950 py-16 px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          初心者のための<br className="md:hidden" />ギター道場
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
          1日10分から始められる、シンプルで実践的な練習メニュー。<br />
          運指、リズム、フレーズをバランスよく鍛えましょう。
        </p>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200
                ${activeTab === cat.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'}
              `}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>

        {/* Empty State */}
        {filteredLessons.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <Info className="mx-auto mb-2" size={32} />
            <p>表示できるレッスンがありません。</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-20 py-8 text-center text-slate-500 text-sm">
        <p>&copy; 2024 GuitarStart. Let's Rock.</p>
      </footer>
    </div>
  );
};

export default App;
