// =============================================
//  キーワードグループ定義
// =============================================
const KEYWORD_GROUPS = {
  'ほにゅうるい':  { categories:['ほにゅうるい'], bonus:10 },
  'さかな':        { categories:['さかな'],        bonus:10 },
  'かいそく':      { categories:['かいそく'],      bonus:10 },
  'なんたい':      { categories:['なんたい'],      bonus:10 },
  'はちゅうるい':  { categories:['はちゅうるい'], bonus:10 },
  'とり':          { categories:['とり'],           bonus:10 },
  'あおい':        { colors:['あお','ぎんいろ'],   bonus:5 },
  'あか':          { colors:['あか','オレンジ'],   bonus:5 },
  'きいろ':        { colors:['きいろ'],            bonus:5 },
  'くろ':          { colors:['くろ'],              bonus:5 },
  'しろ':          { colors:['しろ'],              bonus:5 },
  'みどり':        { colors:['みどり'],            bonus:5 },
  'カラフル':      { colors:['カラフル'],          features:['カラフル'], bonus:4 },
  'しましま':      { colors:['しましま'],          bonus:5 },
  'ぶち':          { colors:['ぶち'],              bonus:5 },
  'とうめい':      { colors:['とうめい'],          bonus:5 },
  'とてもおおきい':{ sizes:['とてもおおきい'],     bonus:6 },
  'おおきい':      { sizes:['おおきい','とてもおおきい'], bonus:4 },
  'ちいさい':      { sizes:['ちいさい','とてもちいさい'], bonus:4 },
  'とてもちいさい':{ sizes:['とてもちいさい'],    bonus:6 },
  'あしがいっぱい':{ features:['あしがいっぱい'], bonus:6 },
  'こわい':        { features:['こわい'],          bonus:4 },
  'かわいい':      { features:['かわいい'],        bonus:4 },
  'ひかる':        { features:['ひかる'],          colors:['ひかる'], bonus:5 },
  'はやい':        { features:['はやい'],          bonus:5 },
  'おそい':        { features:['おそい'],          bonus:5 },
  'ふわふわ':      { features:['ふわふわ'],        bonus:5 },
  'ながい':        { features:['ながい'],          bonus:5 },
  'まるい':        { features:['まるい'],          bonus:5 },
  'しんかい':      { features:['しんかい'],        bonus:5 },
  'さんご':        { features:['さんご'],          bonus:4 },
  'どく':          { features:['どく'],            bonus:5 },
  'かしこい':      { features:['かしこい'],        bonus:4 },
  'おおきいは':    { features:['おおきいは'],      bonus:5 },
  'むれる':        { features:['むれる'],          bonus:4 },
  'つよい':        { features:['つよい'],          bonus:4 },
  'おだやか':      { features:['おだやか'],        bonus:4 },
  'ひらたい':      { features:['ひらたい'],        bonus:5 },
  'とげとげ':      { features:['とげとげ'],        bonus:5 },
};

// =============================================
//  キーワード抽出（完全一致＋長い順処理）
// =============================================
const KEYWORD_VARIANTS = {
  'ほにゅうるい': ['ほにゅうるい','哺乳類','ほ乳類','ほ乳るい'],
  'さかな':       ['さかな','魚','魚類','フィッシュ'],
  'かいそく':     ['かいそく','甲殻類','こうかくるい'],
  'なんたい':     ['なんたい','軟体動物','なんたいどうぶつ','軟体'],
  'はちゅうるい': ['はちゅうるい','爬虫類','は虫類'],
  'とり':         ['とり','鳥','うみどり','海鳥','かいちょう'],
  'あおい':       ['あおい','青い','あお','青','ブルー','blue'],
  'あか':         ['あかい','赤い','あか','赤','レッド','red','オレンジ','橙','だいだい'],
  'きいろ':       ['きいろ','黄色','きいろい','黄色い','イエロー'],
  'くろ':         ['くろ','黒','くろい','黒い','ブラック'],
  'しろ':         ['しろ','白','しろい','白い','ホワイト'],
  'みどり':       ['みどり','緑','みどりいろ','グリーン'],
  'カラフル':     ['カラフル','colorful','いろとりどり','いろいろ','はでな'],
  'しましま':     ['しましま','縞模様','しま','縞'],
  'ぶち':         ['ぶち','斑点','まだら','スポット'],
  'とうめい':     ['とうめい','透明','すきとおる','とうめいな'],
  'とてもおおきい':['とてもおおきい','すごく大きい','巨大','きょだい','でかい','ものすごく大きい'],
  'おおきい':     ['おおきい','大きい','おおき','デカい','でかい','おおきな'],
  'ちいさい':     ['ちいさい','小さい','ちいさ','小さな','こさい'],
  'とてもちいさい':['とてもちいさい','すごく小さい','極小','ごく小','ちっちゃい'],
  'あしがいっぱい':['あしがいっぱい','足がたくさん','あしがたくさん','足がいっぱい','たこあし','足がたくさんある'],
  'こわい':       ['こわい','怖い','こわ','危険','きけん','おそろしい'],
  'かわいい':     ['かわいい','可愛い','かわい','キュート'],
  'ひかる':       ['ひかる','光る','ぴかぴか','発光','はっこう','きらきら','ひかって'],
  'はやい':       ['はやい','速い','はや','高速','すばやい','スピード','じょそく'],
  'おそい':       ['おそい','遅い','のんびり','ゆっくり'],
  'ふわふわ':     ['ふわふわ','ふわ','漂う','ただよう'],
  'ながい':       ['ながい','長い','なが','ロング'],
  'まるい':       ['まるい','丸い','まる','球形','ぽっちゃり'],
  'しんかい':     ['しんかい','深海','ふかい海','深い海','しんかいぎょ'],
  'さんご':       ['さんご','珊瑚','さんごしょう','珊瑚礁','リーフ'],
  'どく':         ['どく','毒','どくをもつ','有毒','ゆうどく','どくがある'],
  'かしこい':     ['かしこい','賢い','頭がいい','知的','りこう','頭いい'],
  'おおきいは':   ['おおきいは','大きい歯','鋭い歯','するどい歯','牙','きば','は'],
  'むれる':       ['むれ','群れ','むれる','むれでおよぐ'],
  'つよい':       ['つよい','強い','つよ','パワフル'],
  'おだやか':     ['おだやか','穏やか','おとなしい','やさしい'],
  'ひらたい':     ['ひらたい','平たい','ひら','ペタンコ'],
  'とげとげ':     ['とげとげ','とげ','棘','とげがある'],
};

function extractKeywords(text) {
  const found = [];
  const sortedKeys = Object.keys(KEYWORD_GROUPS).sort((a, b) => b.length - a.length);
  let remaining = text;
  for (const kw of sortedKeys) {
    const variants = KEYWORD_VARIANTS[kw] || [kw];
    const matched = variants.find(v => remaining.includes(v));
    if (matched) {
      found.push(kw);
      remaining = remaining.split(matched).join('★'); // マッチ済みを除去
    }
  }
  return found;
}

// =============================================
//  スコアリング
// =============================================
function scoreCreature(creature, keywords, rawQuery) {
  // ① カテゴリフィルタ：カテゴリ指定があれば他カテゴリは0点
  const categoryKws = keywords.filter(kw => KEYWORD_GROUPS[kw] && KEYWORD_GROUPS[kw].categories);
  if (categoryKws.length > 0) {
    const allowed = categoryKws.flatMap(kw => KEYWORD_GROUPS[kw].categories);
    if (!allowed.includes(creature.category)) return 0;
  }

  let total = 0;

  // ② 名前・aliasesによる直接マッチ（最高点）
  const q = rawQuery.toLowerCase().replace(/\s/g, '');
  const nameJpNorm = creature.name_jp.toLowerCase().replace(/\s/g, '');
  if (nameJpNorm === q) total += 20;                         // 完全一致
  else if (nameJpNorm.includes(q) || q.includes(nameJpNorm)) total += 12; // 部分一致
  for (const alias of (creature.aliases || [])) {
    const aliasNorm = alias.toLowerCase().replace(/\s/g, '');
    if (aliasNorm === q) { total += 20; break; }
    else if (aliasNorm.includes(q) || q.includes(aliasNorm)) { total += 10; break; }
  }

  // ③ キーワードマッチ
  for (const kw of keywords) {
    const group = KEYWORD_GROUPS[kw];
    if (!group) continue;
    if (group.categories && group.categories.includes(creature.category)) total += group.bonus;
    if (group.colors) for (const c of group.colors) if (creature.colors.includes(c)) { total += group.bonus; break; }
    if (group.sizes && group.sizes.includes(creature.size)) total += group.bonus;
    if (group.features) for (const f of group.features) if (creature.features.includes(f)) { total += group.bonus; break; }
  }

  // カテゴリのみ指定で他スコアが0のとき最低1点保証
  if (categoryKws.length > 0 && total === 0) total = 1;

  return total;
}

// =============================================
//  チップ状態
// =============================================
let activeChips = new Set();

function toggleChip(el) {
  const kw = el.dataset.kw;
  if (activeChips.has(kw)) {
    activeChips.delete(kw);
    el.classList.remove('active');
  } else {
    activeChips.add(kw);
    el.classList.add('active');
  }
  runSearch();
}

// =============================================
//  検索実行
// =============================================
function runSearch() {
  const rawQuery = document.getElementById('searchInput').value.trim();
  const inputKws = extractKeywords(rawQuery);
  const allKws   = [...new Set([...inputKws, ...activeChips])];

  const resultsEl = document.getElementById('results');
  const noResult  = document.getElementById('noResult');
  const countEl   = document.getElementById('resultCount');
  resultsEl.innerHTML = '';
  noResult.style.display = 'none';
  countEl.style.display  = 'none';

  // クエリもチップも空なら終了
  if (rawQuery === '' && activeChips.size === 0) return;

  const scored = CREATURES
    .map(c => ({ c, s: scoreCreature(c, allKws, rawQuery) }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 5);

  if (scored.length === 0) {
    noResult.style.display = 'block';
    return;
  }

  const label = rawQuery ? `「${rawQuery}」` : 'チップ';
  countEl.textContent   = `${label} で ${scored.length}ひきみつかったよ！🎉`;
  countEl.style.display = 'block';
  scored.forEach(x => resultsEl.appendChild(buildCard(x.c)));
}

// =============================================
//  カード生成
// =============================================
function buildCard(c) {
  const card = document.createElement('div');
  card.className = 'creature-card';

  // ---- 画像エリア ----
  const imgWrap = document.createElement('div');
  imgWrap.className = 'creature-img-wrap';

  const loader = document.createElement('div');
  loader.className = 'img-loading';
  loader.textContent = c.emoji;
  imgWrap.appendChild(loader);

  function showPhoto(src, creditText) {
    const img = document.createElement('img');
    img.className = 'creature-img';
    img.alt = c.name_jp;
    img.onload = () => {
      loader.style.display = 'none';
      imgWrap.insertBefore(img, imgWrap.firstChild);
      const credit = document.createElement('div');
      credit.className = 'img-credit';
      credit.textContent = creditText;
      imgWrap.appendChild(credit);
    };
    img.onerror = () => {};
    img.src = src;
  }

  function tryINaturalist() {
    fetch(`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(c.name_en)}&per_page=1&rank=species`)
      .then(r => r.json())
      .then(data => {
        const photo = data.results && data.results[0] && data.results[0].default_photo;
        if (photo && photo.medium_url) showPhoto(photo.medium_url, '📷 iNaturalist');
      }).catch(() => {});
  }

  fetch(`https://en.wikipedia.org/w/index.php?action=query&titles=${encodeURIComponent(c.name_en)}&prop=pageimages&format=json&pithumbsize=600&origin=*`)
    .then(r => r.json())
    .then(data => {
      const pages = data.query.pages;
      const page  = pages[Object.keys(pages)[0]];
      if (page && page.thumbnail) {
        showPhoto(page.thumbnail.source, '📷 Wikipedia');
      } else {
        tryINaturalist();
      }
    }).catch(() => { tryINaturalist(); });

  const catEmoji = { ほにゅうるい:'🐬', さかな:'🐟', かいそく:'🦀', なんたい:'🐙', はちゅうるい:'🐢', とり:'🐦', その他:'🌊' };
  const badge = document.createElement('div');
  badge.className = 'category-badge';
  badge.textContent = (catEmoji[c.category] || '🌊') + ' ' + c.category;
  imgWrap.appendChild(badge);

  // ---- 情報エリア ----
  const info = document.createElement('div');
  info.className = 'creature-info';

  const nameJp = document.createElement('div');
  nameJp.className = 'creature-name';
  nameJp.textContent = c.emoji + ' ' + c.name_jp;

  const nameEn = document.createElement('div');
  nameEn.className = 'creature-name-en';
  nameEn.textContent = c.name_en;

  const desc = document.createElement('div');
  desc.className = 'creature-desc';
  desc.textContent = c.desc;

  const tagsDiv = document.createElement('div');
  tagsDiv.className = 'creature-tags';
  c.tags.forEach(t => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = t;
    tagsDiv.appendChild(span);
  });

  info.appendChild(nameJp);
  info.appendChild(nameEn);
  info.appendChild(desc);
  info.appendChild(tagsDiv);
  card.appendChild(imgWrap);
  card.appendChild(info);
  return card;
}

// =============================================
//  イベント登録 & 泡アニメ
// =============================================
document.getElementById('searchBtn').addEventListener('click', runSearch);
document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(); });
document.querySelectorAll('.chip').forEach(el => {
  el.addEventListener('click', () => toggleChip(el));
});

(function createBubbles() {
  const container = document.getElementById('bubbles');
  for (let i = 0; i < 16; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 8 + Math.random() * 45;
    b.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${7+Math.random()*12}s;animation-delay:${Math.random()*10}s;`;
    container.appendChild(b);
  }
})();
