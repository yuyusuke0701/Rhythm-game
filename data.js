(function(global){
"use strict";

var ICONS = [];
for(var i = 1; i <= 40; i++){
  var numStr = String(i).padStart(2, '0');
  ICONS.push("icon/char" + numStr + ".png");
}

var MUSIC_DATABASE = [
  { composer: "エリック・サティ", title: "ジムノペディ", file: "Sound/Music/サティ_ジムノペディ.mp3" },
  { composer: "エリック・サティ", title: "ジュ・トゥ・ヴ", file: "Sound/Music/サティ_ジュ・トゥ・ヴ.mp3" },
  { composer: "ロベルト・シューマン", title: "クライスレリアーナ", file: "Sound/Music/シューマン_クライスレリアーナ.mp3" },
  { composer: "ロベルト・シューマン", title: "トロイメライ(『子供の情景』より)", file: "Sound/Music/シューマン_トロイメライ.mp3" },
  { composer: "ロベルト・シューマン", title: "見知らぬ国と人々(『子供の情景』より)", file: "Sound/Music/シューマン_見知らぬ国.mp3" },
  { composer: "ロベルト・シューマン", title: "謝肉祭「前口上」", file: "Sound/Music/シューマン_謝肉祭「前口上」.mp3" },
  { composer: "フレデリック・ショパン", title: "ノクターン第2番 変ホ長調 作品9-2", file: "Sound/Music/ショパン_ノクターン.mp3" },
  { composer: "フレデリック・ショパン", title: "前奏曲(プレリュード集 作品28より)", file: "Sound/Music/ショパン_プレリュード.mp3" },
  { composer: "フレデリック・ショパン", title: "幻想即興曲 嬰ハ短調", file: "Sound/Music/ショパン_幻想即興曲.mp3" },
  { composer: "フレデリック・ショパン", title: "別れの曲", file: "Sound/Music/ショパン_別れの曲.mp3" },
  { composer: "アントニン・ドヴォルザーク", title: "ユーモレスク 第7番", file: "Sound/Music/ドヴォルザーグ_ユーモレスク.mp3" },
  { composer: "クロード・ドビュッシー", title: "アラベスク第1番", file: "Sound/Music/ドビュッシー_アラベスク.mp3" },
  { composer: "クロード・ドビュッシー", title: "月の光(『ベルガマスク組曲』より)", file: "Sound/Music/ドビュッシー_月の光.mp3" },
  { composer: "テクラ・バダチェフスカ", title: "乙女の祈り", file: "Sound/Music/バダジェフスカ_乙女の祈り.mp3" },
  { composer: "ヨハネス・ブラームス", title: "ハンガリー舞曲 第5番", file: "Sound/Music/ブラームス_ハンガリー舞曲.mp3" },
  { composer: "ルートヴィヒ・ヴァン・ベートーヴェン", title: "エリーゼのために", file: "Sound/Music/ベートーヴェン_エリーゼのために.mp3" },
  { composer: "ルートヴィヒ・ヴァン・ベートーヴェン", title: "ピアノソナタ第8番 ハ短調 作品13「悲愴」", file: "Sound/Music/ベートーヴェン_悲愴ソナタ.mp3" },
  { composer: "モデスト・ムソルグスキー", title: "組曲「展覧会の絵」", file: "Sound/Music/ムソルグスキー_展覧会の絵.mp3" },
  { composer: "フェリックス・メンデルスゾーン", title: "ロンド・カプリチオーソ 作品14", file: "Sound/Music/メンデルスゾーン ロンド_カプリチオーソ.mp3" },
  { composer: "フェリックス・メンデルスゾーン", title: "春の歌(『無言歌集』より)", file: "Sound/Music/メンデルスゾーン_春の歌.mp3" },
  { composer: "ヴォルフガング・アマデウス・モーツァルト", title: "きらきら星変奏曲", file: "Sound/Music/モーツァルトきらきら_星変奏曲.mp3" },
  { composer: "ヴォルフガング・アマデウス・モーツァルト", title: "幻想曲 ニ短調 K.397", file: "Sound/Music/モーツァルト_幻想曲二短調.mp3" },
  { composer: "フランツ・リスト", title: "コンソレーション (慰め) 第3番", file: "Sound/Music/リスト_コンソレーション (慰め).mp3" },
  { composer: "フランツ・リスト", title: "超絶技巧練習曲 第4番「マゼッパ」", file: "Sound/Music/リスト_マゼッパ.mp3" },
  { composer: "フランツ・リスト", title: "ラ・カンパネラ", file: "Sound/Music/リストラ・カンパネラ.mp3" },
  { composer: "フランツ・リスト", title: "リゴレット・パラフレーズ", file: "Sound/Music/リスト_リゴレット・パラフレーズ.mp3" },
  { composer: "フランツ・リスト", title: "愛の夢", file: "Sound/Music/リスト_愛の夢.mp3" },
  { composer: "フランツ・シューベルト", title: "幻想曲「さすらい人幻想曲」", file: "Sound/Music/シューベルト_幻想曲「さすらい人幻想曲」.mp3" },
  { composer: "フランツ・シューベルト", title: "楽興の時", file: "Sound/Music/シューベルト_楽興の時.mp3" }
];

var COMPOSER_ICON_MAP = {
  "エリック・サティ": "picture/01_サティ.png",
  "ヴォルフガング・アマデウス・モーツァルト": "picture/02_モーツァルト.png",
  "アントニン・ドヴォルザーク": "picture/03_ドヴォルザーク.png",
  "ルートヴィヒ・ヴァン・ベートーヴェン": "picture/04_ベートーヴェン.png",
  "モデスト・ムソルグスキー": "picture/05_ムソルグスキー.png",
  "ロベルト・シューマン": "picture/06_シューマン.png",
  "クロード・ドビュッシー": "picture/07_ドビュッシー.png",
  "テクラ・バダチェフスカ": "picture/08_バダジェフスカ.png",
  "フレデリック・ショパン": "picture/09_ショパン.png",
  "フランツ・リスト": "picture/10_リスト.png",
  "フランツ・シューベルト": "picture/11_シューベルト.png",
  "フェリックス・メンデルスゾーン": "picture/12_メンデルスゾーン.png",
  "ヨハネス・ブラームス": "picture/13_ブラームス.png"
};

var COMPOSER_META_MAP = {
  "エリック・サティ": {
    years: "1866年 – 1925年",
    prompt: "「ちょっとふしぎで、おちつくわしの曲、どれだかわかるかな？」",
    correctMsg: "ふふっ、よく耳をすませたね！サティの世界へようこそ。",
    wrongMsg: "おっと、ちがう曲みたいだね。家具のようにゆらゆら聴いてみて！"
  },
  "ヴォルフガング・アマデウス・モーツァルト": {
    years: "1756年 – 1791年",
    prompt: "「きらきら光るような、たのしいぼくの曲を当ててみてね！」",
    correctMsg: "やったね！ぼくのメロディがキミにとどいたよ！",
    wrongMsg: "うーん、おしいな！もういちどよく聴いてみよう！"
  },
  "アントニン・ドヴォルザーク": {
    years: "1841年 – 1904年",
    prompt: "「ふるさとを思うあたたかいメロディ、聴きわけられるかな？」",
    correctMsg: "すばらしい！心の奥までひびいたようだね。",
    wrongMsg: "ちょっぴりちがうよ。風や森のけしきを思い浮かべてみて！"
  },
  "ルートヴィヒ・ヴァン・ベートーヴェン": {
    years: "1770年 – 1827年",
    prompt: "「魂をゆさぶるわしの曲、しっかりと聴きわけてみよ！」",
    correctMsg: "見事だ！その集中力、本物だな！",
    wrongMsg: "まだだ！もっと音を研ぎ澄ませて聴き直すがよい！"
  },
  "モデスト・ムソルグスキー": {
    years: "1839年 – 1881年",
    prompt: "「絵のなかを歩くようなわしの曲、どれか見つけられるかな？」",
    correctMsg: "お見事！絵の情景が目の前に浮かんだようだね！",
    wrongMsg: "むむ、別の絵の曲のようだぞ。もう一度よく聴いてみよう！"
  },
  "ロベルト・シューマン": {
    years: "1810年 – 1856年",
    prompt: "「ゆめうつつや物語のようなぼくの曲、わかるかな？」",
    correctMsg: "すごいよ！ぼくの物語をちゃんと受けとめてくれたね！",
    wrongMsg: "あれれ、ちがうページをめくっちゃったかな？もういちど！"
  },
  "クロード・ドビュッシー": {
    years: "1862年 – 1918年",
    prompt: "「光や水のゆらめきのようなわしの曲、感じとれるかな？」",
    correctMsg: "とても繊細だね。光のしずくまで聴こえていたよ。",
    wrongMsg: "すこしちがう色のようだね。もういちど静かに聴いてみよう。"
  },
  "テクラ・バダチェフスカ": {
    years: "1834年 – 1861年",
    prompt: "「やさしい祈りをこめたわたしの曲、どれだかわかるかしら？」",
    correctMsg: "すてきです！やさしい気持ちがしっかり伝わりましたね。",
    wrongMsg: "あら、ちがう曲のようですわ。もう一度よく聴いてみてね。"
  },
  "フレデリック・ショパン": {
    years: "1810年 – 1849年",
    prompt: "「ピアノが歌うようなぼくの曲、どれか当てられるかな？」",
    correctMsg: "ブラボー！ピアノの歌声がキミにちゃんと聴こえたんだね！",
    wrongMsg: "うーん、ちがう旋律だね。もう一度よく耳を傾けてみて！"
  },
  "フランツ・リスト": {
    years: "1811年 – 1886年",
    prompt: "「あざやかでドラマチックなわしの曲、聴きわけられるか？」",
    correctMsg: "素晴らしい！華やかな響きをしっかりつかまえたな！",
    wrongMsg: "ほう、そこを間違えるとはな！もう一度よく聴いてみろ！"
  },
  "フランツ・シューベルト": {
    years: "1797年 – 1828年",
    prompt: "「うたうように流れるぼくの曲、どれだかわかるかな？」",
    correctMsg: "うれしいな！メロディがキミの心にすっと入ったね！",
    wrongMsg: "おっと、ちがう曲みたいだ。もう一度ゆっくり聴いてみよう！"
  },
  "フェリックス・メンデルスゾーン": {
    years: "1809年 – 1847年",
    prompt: "「さわやかでかろやかなぼくの曲、当てられるかな？」",
    correctMsg: "やったね！春風のようにさわやかな正解だよ！",
    wrongMsg: "ちょっとちがうみたいだ。もういちど軽やかに聴いてみよう！"
  },
  "ヨハネス・ブラームス": {
    years: "1833年 – 1897年",
    prompt: "「深みと情熱のあるわしの曲、しっかり聴きわけてみよ。」",
    correctMsg: "よくやった！音の重みまでしっかり受けとめたな。",
    wrongMsg: "ちがうぞ。焦らず、もう一度よく聴いてみるんだ。"
  }
};

function getComposerIcon(name){
  var raw = COMPOSER_ICON_MAP[name] || "icon/char01.png";
  return encodeURI(raw);
}

var composersMap = {};
MUSIC_DATABASE.forEach(function(item){
  if(!composersMap[item.composer]){
    composersMap[item.composer] = {
      name: item.composer,
      icon: getComposerIcon(item.composer),
      tracks: []
    };
  }
  composersMap[item.composer].tracks.push(item);
});

var STORY_CHAPTERS = Object.keys(composersMap).map(function(compName, idx){
  var meta = COMPOSER_META_MAP[compName] || {
    years: "",
    prompt: "「わし（" + compName + "）の曲を当ててみたまえ！」",
    correctMsg: "正解！よく聴いているね！",
    wrongMsg: "不正解…！もう一度よく聴いてみよう！"
  };
  return {
    id: idx,
    chapNum: "第" + (idx + 1) + "章",
    composer: compName,
    years: meta.years,
    prompt: meta.prompt,
    correctMsg: meta.correctMsg,
    wrongMsg: meta.wrongMsg,
    title: "第" + (idx + 1) + "章 〜" + compName + "〜",
    icon: composersMap[compName].icon,
    tracks: composersMap[compName].tracks
  };
});

var levels = [
  {name:"4分音符まで", pats:[
    [["q","q","q","q"],["q","q","q","q"]],
    [["q","Rq","q","q"],["q","q","Rq","q"]],
    [["q","q","q","q~"],["q","q","q","q"]],
    [["q","s","s","q"],["q","Rq","q","q"]],
    [["q","q~","q","Rq"],["q","q","q~","q"]],
    [["h","q","q"],["h","h"]],
    [["D","q"],["q","q","h"]],
    [["w"],["h","q","q"]],
    [["q","q","h"],["h","Rq","q"]],
    [["q","q","s","s"],["h~","h"]],
    [["Rq","q","h"],["s","q","s","q"]],
    [["h","q","q"],["q","q","q","Rq"]],
    [["q","q","q","q"],["s","s","q","q"]],
    [["Rq","q~","q","q"],["q","q","q","q"]],
    [["q","h","q"],["s","s","q","q"]],
    [["Rq","q","h"],["h","Rq","q"]],
    [["q","q","q","q"],["s","q~","s","q"]],
    [["q","Rq","q","q"],["s","s","q","q"]],
    [["q","Rq","q~","q"],["q","q","Rq","q"]],
    [["q","Rq","h"],["q","q","q","q"]],
    [["q","q","h"],["q","Rq","q","q"]],
    [["s","s","q","q"],["q","Rq","h"]],
    [["q","Rq","h~"],["D","q"]],
    [["q","q","q","Rq"],["q","q","Rq","q"]],
    [["h","h"],["q","Rq","q","q"]],
    [["q","Rq","q","q"],["q~","D"]],
    [["q","q","s","s"],["w"]]]},
  {name:"8分音符まで", pats:[
    [["e","e","e","e","e","e","e","e"],["e","e","e","e","e","e","e","e"]],
    [["q","e","e","q","q"],["e","e","q","e","e","q"]],
    [["q","e","e","q","Re","e"],["Re","e","e","e","q","q"]],
    [["q","e","e","q","q~"],["q","e","e","e","e","q"]],
    [["e","e~","e","e","q","q"],["q","Rq","e","e","q"]],
    [["e","Re","q","q","e","e"],["q~","e","e","e","e","Rq"]],
    [["e","e","q","e","e","q"],["q","e","e","e","e","Rq"]],
    [["e","e","e","e","e","Re","q"],["q","e","e","e","e","e","e"]],
    [["q","e","Re","e","e","e","e"],["e","e","e","e","e","Re","e","e"]],
    [["e","e","q","Re","e","q"],["q","e","e","e","e","e","e"]],
    [["e","e","Re","e","q","e","e~"],["q","Re","e","q","e","e"]],
    [["e","e","e","e","e","e","Re","e"],["e","e","q","e","e","q"]],
    [["e","e","q","e","Re","e","e"],["q","e","e","q","e","e"]],
    [["e","e","q","q","e","e"],["e","e","e","Re","e","e","e","e"]],
    [["e","e","q","q","q"],["Re","e","e","e~","e","e","q"]]]},
  {name:"16分音符まで", pats:[
    [["x","x","x","x","q","q","q"],["x","x","x","x","q","q","q"]],
    [["q","x","x","e","q","q"],["e","x","x","q","x","x","e","q"]],
    [["x","x","e","q","x","x","e","q"],["q","q","x","x","x","x","q"]],
    [["q","Rq","x","x","x","x","q"],["e","x","x","e","e","q","q"]],
    [["x","x","x","x","e","e","q","q~"],["q","e","x","x","q","q"]],
    [["d","x","d","x","q","q"],["q","d","x","e","e","q"]],
    [["q","d","x","q","Rq"],["d","x","d","x","q","q"]],
    [["d","x","e","e","q","q"],["x","d","d","x","q","q"]],
    [["e","e","x","x","e","e","x","x","e","Re"],["Rq","d","x","x","d","d","x"]],
    [["q","d","x","x","x","e","d","x"],["e","x","x","x","d","x","x","e","e~","e"]],
    [["x","d","d","x","e","x","x","d","x"],["e","x","x","e","Re","d","x","e","x","x"]],
    [["x","d","e","x","x","d","x","x","d"],["Rq","x","x","e","x","x","e","x","d"]],
    [["x","x","e","Rq","q","e","x","x"],["x","x","e","x","x","x","x","x","x","e~","q"]],
    [["e","e~","d","x","q","d","x"],["d","x","x","x","x","x","e","Re","q"]],
    [["x","x","x","x","q","e","x","x","e","Re"],["d","x","d","x","Rq","d","x"]],
    [["d","x","Rq","x","x","e","x","x","e~"],["x","d","x","d","q","x","x","e"]],
    [["e","e","e","e~","x","x","x","x","q"],["d","x","d","x","x","x","x","x","x","x","x","x"]],
    [["x","x","x","x","q~","x","x","e","q"],["x","x","x","x","x","x","x","x","x","d","x","x","x","x"]],
    [["x","x","x","x","x","x","e~","e","e","d","x"],["x","x","x","x","e","Re","d","x","x","d"]],
    [["d","x","q","e","x","x","q"],["x","x","x","x","d","x","e~","x","x","x","x","x","x"]],
    [["q","x","x","e","q","q~"],["x","x","e","q","e","Re","d","x"]],
    [["x","x","e","d","x","Rq","q"],["d","x","x","x","x","x","x","x","e","x","d"]],
    [["e","Re","x","d","x","d","d","x"],["q","q","e","x","x","x","x","x","x"]],
    [["e","Re","x","d","x","x","e","q"],["d","x","q","d","x","e~","e"]]]},
  {name:"あたらしいリズム", pats:[
    {title:"サティ・3拍子①", meter:[3,4], bpm:72, bars:[["h","q"],["q","h"]]},
    {title:"サティ・3拍子②", meter:[3,4], bpm:76, bars:[["q","Rq","q"],["q","q","Rq"]]},
    {title:"サティ・3拍子③", meter:[3,4], bpm:80, bars:[["q","q","q~"],["h","q"]]},
    {title:"シューベルト・付点①", meter:[4,4], bpm:88, bars:[["q.","e","q","q"],["q.","e","h"]]},
    {title:"シューベルト・付点②", meter:[4,4], bpm:96, bars:[["e","q.","e","q","e"],["q","q.","e","q"]]},
    {title:"ドヴォルザーク・スキップ", meter:[4,4], bpm:84, bars:[["d","x","D"],["q","d","x","h"]]},
    {title:"ベートーヴェン・アウフタクト①", meter:[4,4], bpm:92, pickup:1, bars:[["q"],["q","q","q","q"],["h","h"]]},
    {title:"ベートーヴェン・アウフタクト②", meter:[4,4], bpm:100, pickup:1, bars:[["e","e"],["q","Rq","q","q"],["e","e","q","h"]]},
    {title:"ベートーヴェン・アウフタクト③", meter:[4,4], bpm:108, pickup:1, bars:[["x","x","e"],["q","q","e","e","q"],["d","x","q","h"]]},
    {title:"ドビュッシー・6/8", meter:[6,8], bpm:72, bars:[["q.","q."],["q.","e","e","e"]]},
    {title:"ドビュッシー・三連符", meter:[4,4], bpm:88, bars:[["t","t","t","q","q","q"],["q","t","t","t","h"]]},
    {title:"ドビュッシー・6/8とタイ", meter:[6,8], bpm:84, bars:[["e","e","e~","e","e","e"],["q.~","e","e","e"]]},
    {title:"ムソルグスキー・5拍子①", meter:[5,4], bpm:92, bars:[["q","q","q","q","q"],["q","q","h","q"]]},
    {title:"ムソルグスキー・5拍子②", meter:[5,4], bpm:100, bars:[["q","Rq","q","q","q"],["h","Rq","q","q"]]},
    {title:"ムソルグスキー・5拍子と6拍子", meter:[5,4], bpm:104, bars:[["q","q","q","q","q"],["q","q","q","q","h"]]}]}
];


// ストーリーモードの章コンセプト。易しい順に章を並べ替え、
// 各章3ステージにコンセプトに合った問題（既存24問＋新15問）を割り当てる。
function existPat(levelIdx, patIdx, bpm){
  return {bars: levels[levelIdx].pats[patIdx], meter:[4,4], bpm:bpm};
}
function newPat(patIdx){ return levels[3].pats[patIdx]; }
var CHAPTER_PLAN = [
  {composer:"ヴォルフガング・アマデウス・モーツァルト", concept:"4拍子をそろえよう",
   subtitle:"きらきら星の4拍子をそろえよ",
   stages:[existPat(0,0,84), existPat(1,6,92), existPat(1,13,100)]},
  {composer:"エリック・サティ", concept:"3拍子を覚えよう",
   subtitle:"ジムノペディの3拍子にゆられよ",
   stages:[newPat(0), newPat(1), newPat(2)]},
  {composer:"テクラ・バダチェフスカ", concept:"休符を待とう",
   subtitle:"乙女の祈りの休符を待て",
   stages:[existPat(0,1,84), existPat(1,2,92), existPat(1,8,100)]},
  {composer:"フランツ・シューベルト", concept:"付点リズムに慣れよう",
   subtitle:"楽興の時の付点リズムを跳ねよ",
   stages:[newPat(3), newPat(4), existPat(2,5,104)]},
  {composer:"ロベルト・シューマン", concept:"タイでつなごう",
   subtitle:"トロイメライのタイで歌え",
   stages:[existPat(0,2,80), existPat(1,3,88), existPat(2,13,96)]},
  {composer:"アントニン・ドヴォルザーク", concept:"スキップするリズム",
   subtitle:"ユーモレスクのスキップを刻め",
   stages:[newPat(5), existPat(2,6,92), existPat(2,7,100)]},
  {composer:"フェリックス・メンデルスゾーン", concept:"8分音符を流そう",
   subtitle:"春の歌の8分音符を流せ",
   stages:[existPat(1,1,96), existPat(1,7,104), existPat(1,0,112)]},
  {composer:"ルートヴィヒ・ヴァン・ベートーヴェン", concept:"アウフタクトから入ろう",
   subtitle:"エリーゼのアウフタクトを極めよ",
   stages:[newPat(6), newPat(7), newPat(8)]},
  {composer:"クロード・ドビュッシー", concept:"3つに分けるリズム",
   subtitle:"月の光の6/8と三連符に漂え",
   stages:[newPat(9), newPat(10), newPat(11)]},
  {composer:"ヨハネス・ブラームス", concept:"シンコペーション",
   subtitle:"ハンガリー舞曲のシンコペーションを鳴らせ",
   stages:[existPat(1,10,100), existPat(1,14,108), existPat(2,12,116)]},
  {composer:"モデスト・ムソルグスキー", concept:"5拍子に挑戦",
   subtitle:"展覧会の絵の5拍子を歩め",
   stages:[newPat(12), newPat(13), newPat(14)]},
  {composer:"フレデリック・ショパン", concept:"16分音符の波",
   subtitle:"幻想即興曲の16分音符を駆けよ",
   stages:[existPat(2,0,96), existPat(2,2,104), existPat(2,17,112)]},
  {composer:"フランツ・リスト", concept:"速いテンポとくり返し",
   subtitle:"ラ・カンパネラの高速くり返しを制せ",
   stages:[existPat(0,3,104), existPat(1,11,116), existPat(2,16,124)]}
];
STORY_CHAPTERS = CHAPTER_PLAN.map(function(plan, idx){
  var meta = COMPOSER_META_MAP[plan.composer] || {};
  return {
    id: idx,
    chapNum: "第" + (idx + 1) + "章",
    composer: plan.composer,
    concept: plan.concept,
    subtitle: plan.subtitle,
    stages: plan.stages,
    years: meta.years || "",
    prompt: meta.prompt || ("「わし（" + plan.composer + "）の曲を当ててみたまえ！」"),
    correctMsg: meta.correctMsg || "正解！よく聴いているね！",
    wrongMsg: meta.wrongMsg || "不正解…！もう一度よく聴いてみよう！",
    title: "第" + (idx + 1) + "章 〜" + plan.composer + "〜",
    icon: composersMap[plan.composer].icon,
    tracks: composersMap[plan.composer].tracks
  };
});

var LEN = {q:1, e:0.5, x:0.25, s:1, d:0.75, h:2, D:3, w:4, "q.":1.5, t:1/3};
var SOUND_LEN = {q:0.9, e:0.45, x:0.22, s:0.15, d:0.68, h:1.9, D:2.9, w:3.9, "q.":1.4, t:0.3};
var COUNT_WORDS = ["１","２","３","４","５","６"];

// 問題データの正規化。既存問題（小節の配列）は4/4・2小節として扱う。
// 新問題は {title, meter:[分子,分母], bpm, pickup:アウフタクトの拍数, bars} の形。
function tokenType(tok){
  var t = tok.slice(-1) === "~" ? tok.slice(0,-1) : tok;
  return t.charAt(0) === "R" ? t.slice(1) : t;
}
function getPatternInfo(pat){
  var isObj = pat && !Array.isArray(pat);
  var bars = isObj ? pat.bars : pat;
  var meter = isObj && pat.meter ? pat.meter : [4,4];
  var pickup = isObj && pat.pickup ? pat.pickup : 0;
  var barBeats = bars.map(function(bar){
    return bar.reduce(function(sum, tok){ return sum + LEN[tokenType(tok)]; }, 0);
  });
  var barStarts = [], acc = 0;
  barBeats.forEach(function(b){ barStarts.push(acc); acc += b; });
  var accents = [];
  barStarts.forEach(function(st, i){
    if(!(i === 0 && pickup > 0)) accents.push(st);
    if(meter[0] === 6 && meter[1] === 8) accents.push(st + 1.5);
  });
  var countUnit = (meter[0] === 6 && meter[1] === 8) ? 1.5 : 1;
  var countBeats = (meter[0] === 6 && meter[1] === 8) ? 2 : meter[0];
  return {
    bars: bars, meter: meter, pickup: pickup,
    bpm: isObj ? (pat.bpm || null) : null,
    title: isObj ? (pat.title || "") : "",
    barBeats: barBeats, barStarts: barStarts, total: acc,
    accents: accents, countUnit: countUnit, countBeats: countBeats
  };
}

global.ICONS = ICONS;
global.MUSIC_DATABASE = MUSIC_DATABASE;
global.STORY_CHAPTERS = STORY_CHAPTERS;
global.levels = levels;
global.LEN = LEN;
global.SOUND_LEN = SOUND_LEN;
global.COUNT_WORDS = COUNT_WORDS;
global.getPatternInfo = getPatternInfo;
})(window);
