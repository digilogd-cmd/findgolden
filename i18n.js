(function () {
  const supported = ["ko", "en", "ja", "zh", "es"];
  const normalize = (value) => {
    const lang = String(value || "").toLowerCase();
    if (lang.startsWith("ja")) return "ja";
    if (lang.startsWith("zh")) return "zh";
    if (lang.startsWith("es")) return "es";
    if (lang.startsWith("en")) return "en";
    return "ko";
  };

  const messages = {
    ko: {
      title: "골디를 찾아라!", subtitle: "빽빽하고 유머러스한 세상 속에 숨겨진|우리 집 골디를 찾아보세요!",
      start: "게임 시작하기 🐾", how: "🎮 게임 방법", howEn: "How to Play",
      help1: "화면을 드래그해 그림을 구석구석 살펴보세요.", help2: "힌트와 확대/축소 버튼을 활용하세요.",
      help3: "잘못 누르면 하트가 줄어드니 신중하게 찾아보세요.", help4: "단계가 높아질수록 골디가 더 작아집니다!",
      map: "🐾 모험의 지도 (40단계)", menu: "메인 메뉴", time: "남은 시간:", lives: "기회:", hint: "힌트", noHint: "힌트 없음",
      found: "찾았다! 멍멍!", foundBody: "우리 집 골디를 멋지게 찾아냈어요!", elapsed: "소요 시간:", record: "✨ 새로운 최고 기록을 달성했습니다! ✨",
      next: "다음 스테이지 도전! ➡️", mapGo: "메인 맵으로 가기 🗺️", missed: "놓쳐버렸어요...", timeout: "시간이 다 되었어요!",
      missedBody: "골디가 다른 친구들 뒤로 더 깊숙이 숨어버린 것 같아요.", retry: "다시 도전하기 🔄", home: "메인 메뉴로 돌아가기 🏠",
      best: "최고", seconds: "초", heartsLeft: "남은 하트", musicOff: "배경음악 끄기", musicOn: "배경음악 켜기",
      timeoutAll: "시간 초과! 하트를 모두 소진했습니다! 💔", timeoutOne: "시간 초과! ⏱️ (하트 1개 감소)", heartsGone: "하트를 모두 소진했습니다! 💔",
      adWait: "광고 종료까지 {n}초...", adReady: "광고를 닫을 수 있습니다.", adClose: "광고 닫기 [X]"
    },
    en: {
      title: "Find Goldie!", subtitle: "Goldie is hiding in a busy, playful world.|Can you find our golden retriever?",
      start: "Start Game 🐾", how: "🎮 How to Play", howEn: "",
      help1: "Drag the picture to explore every corner.", help2: "Use hints and zoom controls when needed.",
      help3: "A wrong tap costs one heart, so choose carefully.", help4: "Goldie gets smaller as the stages progress!",
      map: "🐾 Adventure Map (40 Stages)", menu: "Main Menu", time: "Time:", lives: "Lives:", hint: "Hint", noHint: "No Hints",
      found: "Found you! Woof!", foundBody: "You found Goldie!", elapsed: "Time:", record: "✨ New best record! ✨",
      next: "Next Stage ➡️", mapGo: "Back to Map 🗺️", missed: "Goldie got away...", timeout: "Time is up!",
      missedBody: "Goldie seems to be hiding even deeper among the others.", retry: "Try Again 🔄", home: "Back to Main Menu 🏠",
      best: "Best", seconds: "s", heartsLeft: "Lives left", musicOff: "Turn music off", musicOn: "Turn music on",
      timeoutAll: "Time up! No hearts left! 💔", timeoutOne: "Time up! ⏱️ (Lost 1 heart)", heartsGone: "No hearts left! 💔",
      adWait: "Ad closes in {n}s...", adReady: "You can close the ad.", adClose: "Close Ad [X]"
    },
    ja: {
      title: "ゴールディを探せ！", subtitle: "にぎやかで楽しい世界に隠れた|ゴールディを見つけよう！",
      start: "ゲームスタート 🐾", how: "🎮 遊び方", howEn: "",
      help1: "画像をドラッグして隅々まで探しましょう。", help2: "ヒントとズームボタンを使えます。",
      help3: "間違えるとハートが減るので慎重に。", help4: "ステージが進むほどゴールディは小さくなります！",
      map: "🐾 冒険マップ（40ステージ）", menu: "メインメニュー", time: "残り時間:", lives: "チャンス:", hint: "ヒント", noHint: "ヒントなし",
      found: "見つけた！ワンワン！", foundBody: "ゴールディを見つけました！", elapsed: "タイム:", record: "✨ ベスト記録更新！ ✨",
      next: "次のステージへ ➡️", mapGo: "マップへ戻る 🗺️", missed: "逃げられました…", timeout: "時間切れです！",
      missedBody: "ゴールディはもっと奥に隠れたようです。", retry: "もう一度 🔄", home: "メインメニューへ 🏠",
      best: "ベスト", seconds: "秒", heartsLeft: "残りハート", musicOff: "音楽をオフ", musicOn: "音楽をオン",
      timeoutAll: "時間切れ！ハートがありません！💔", timeoutOne: "時間切れ！⏱️（ハート-1）", heartsGone: "ハートがありません！💔",
      adWait: "広告終了まで{n}秒…", adReady: "広告を閉じられます。", adClose: "広告を閉じる [X]"
    },
    zh: {
      title: "寻找高迪！", subtitle: "高迪藏在热闹又有趣的世界里，|快来找到它吧！",
      start: "开始游戏 🐾", how: "🎮 游戏方法", howEn: "",
      help1: "拖动画面，仔细查看每个角落。", help2: "需要时可使用提示和缩放按钮。",
      help3: "点错会失去一颗爱心，请谨慎选择。", help4: "关卡越高，高迪就会越小！",
      map: "🐾 冒险地图（40关）", menu: "主菜单", time: "剩余时间:", lives: "机会:", hint: "提示", noHint: "无提示",
      found: "找到了！汪汪！", foundBody: "你成功找到了高迪！", elapsed: "用时:", record: "✨ 创下新纪录！✨",
      next: "挑战下一关 ➡️", mapGo: "返回地图 🗺️", missed: "让它跑掉了…", timeout: "时间到！",
      missedBody: "高迪似乎藏得更深了。", retry: "再试一次 🔄", home: "返回主菜单 🏠",
      best: "最佳", seconds: "秒", heartsLeft: "剩余爱心", musicOff: "关闭音乐", musicOn: "开启音乐",
      timeoutAll: "时间到！爱心已用完！💔", timeoutOne: "时间到！⏱️（失去1颗爱心）", heartsGone: "爱心已用完！💔",
      adWait: "广告将在{n}秒后结束…", adReady: "现在可以关闭广告。", adClose: "关闭广告 [X]"
    },
    es: {
      title: "¡Encuentra a Goldie!", subtitle: "Goldie se esconde en un mundo lleno de detalles.|¡Encuentra a nuestro golden retriever!",
      start: "Empezar 🐾", how: "🎮 Cómo jugar", howEn: "",
      help1: "Arrastra la imagen para explorar cada rincón.", help2: "Usa las pistas y el zoom cuando lo necesites.",
      help3: "Un toque incorrecto cuesta un corazón.", help4: "¡Goldie se hace más pequeño al avanzar!",
      map: "🐾 Mapa de aventura (40 niveles)", menu: "Menú principal", time: "Tiempo:", lives: "Vidas:", hint: "Pista", noHint: "Sin pistas",
      found: "¡Encontrado! ¡Guau!", foundBody: "¡Has encontrado a Goldie!", elapsed: "Tiempo:", record: "✨ ¡Nuevo récord! ✨",
      next: "Siguiente nivel ➡️", mapGo: "Volver al mapa 🗺️", missed: "Goldie escapó...", timeout: "¡Se acabó el tiempo!",
      missedBody: "Parece que Goldie se ha escondido aún más.", retry: "Reintentar 🔄", home: "Volver al menú 🏠",
      best: "Récord", seconds: "s", heartsLeft: "Vidas restantes", musicOff: "Desactivar música", musicOn: "Activar música",
      timeoutAll: "¡Tiempo agotado! ¡Sin corazones! 💔", timeoutOne: "¡Tiempo agotado! ⏱️ (Pierdes 1 corazón)", heartsGone: "¡Sin corazones! 💔",
      adWait: "El anuncio termina en {n}s...", adReady: "Ya puedes cerrar el anuncio.", adClose: "Cerrar anuncio [X]"
    }
  };

  const stageNames = {
    en: ["Dog Playground 🐾","Myeongdong, Seoul 🇰🇷","Spaceship Cockpit 🚀","Jeju Canola Field 🌼","Fantasy Castle 🏰","Underwater Atlantis 🧜‍♂️","Korean National Assembly 🏛️","Steampunk Sky City ⚙️","Halloween Parade 🎃","Cyberpunk Seoul 2099 🌌","Ancient Pyramid 🐪","Arctic Penguin Village ❄️","Toy Factory 🧸","Jurassic Jungle 🦖","Magic School Library 📚","Goblin Night Market 🏮","Pirate Treasure Hold 🏴‍☠️","Candy Village 🍭","Sky Racetrack 🏎️","Alien Space Party 👽","Cyber Ninja Dojo 🥷","Deep-Sea Submarine 🌊","Giant Treehouse Jungle 🌳","Chocolate Falls Factory 🍫","Castle in the Clouds ☁️","Giant Robot Junkyard 🤖","Haunted House 👻","Volcano Secret Base 🌋","Microscopic Germ World 🦠","Steampunk Locomotive 🚂","Giant Ant Colony 🐜","Glowing Crystal Cave 💎","Alchemy Lab 🧪","Neon Cyber City 🏙️","Desert Oasis Village 🐪","Inside the Giant Clocktower ⚙️","Space Station Garden 🪐","Desktop Miniature World ✏️","Sleeping Dragon's Nest 🐉","Parallel Universe Core 🌌"],
    ja: ["わんこの遊び場 🐾","ソウル・明洞 🇰🇷","宇宙船の操縦室 🚀","済州の菜の花畑 🌼","幻想の中世城 🏰","海底アトランティス 🧜‍♂️","韓国国会議事堂 🏛️","空中スチームパンク都市 ⚙️","ハロウィンパレード 🎃","サイバーパンク・ソウル2099 🌌","古代ピラミッド 🐪","北極ペンギン村 ❄️","おもちゃ工場 🧸","ジュラシックジャングル 🦖","魔法学校の図書館 📚","鬼の夜市 🏮","海賊船の宝物庫 🏴‍☠️","お菓子の村 🍭","空飛ぶレース場 🏎️","宇宙人パーティー 👽","サイバー忍者道場 🥷","深海潜水艦 🌊","巨大ツリーハウス 🌳","チョコ滝工場 🍫","雲の上の城 ☁️","巨大ロボット廃品場 🤖","お化け屋敷 👻","火山秘密基地 🌋","ミクロの細菌世界 🦠","蒸気機関車 🚂","巨大アリの巣 🐜","光る水晶洞窟 💎","錬金術研究室 🧪","ネオンサイバーシティ 🏙️","砂漠のオアシス村 🐪","巨大時計塔の内部 ⚙️","宇宙ステーション植物園 🪐","机の上のミニ世界 ✏️","眠るドラゴンの巣 🐉","平行宇宙コア 🌌"],
    zh: ["狗狗游乐场 🐾","首尔明洞街 🇰🇷","宇宙飞船驾驶舱 🚀","济州油菜花田 🌼","奇幻中世纪城堡 🏰","海底亚特兰蒂斯 🧜‍♂️","韩国国会议事堂 🏛️","蒸汽朋克天空城 ⚙️","万圣节游行 🎃","赛博朋克首尔2099 🌌","古代金字塔 🐪","北极企鹅村 ❄️","玩具工厂 🧸","侏罗纪丛林 🦖","魔法学校图书馆 📚","鬼怪夜市 🏮","海盗船宝库 🏴‍☠️","甜蜜糖果村 🍭","空中赛道 🏎️","外星太空派对 👽","赛博忍者道场 🥷","深海潜艇 🌊","巨型树屋丛林 🌳","巧克力瀑布工厂 🍫","云端城堡 ☁️","巨型机器人废品场 🤖","幽灵屋 👻","火山秘密基地 🌋","微观细菌世界 🦠","蒸汽朋克火车 🚂","巨型蚁穴 🐜","闪耀水晶洞穴 💎","炼金实验室 🧪","霓虹赛博城市 🏙️","沙漠绿洲村 🐪","巨型钟楼内部 ⚙️","空间站植物园 🪐","桌面微缩世界 ✏️","沉睡巨龙之巢 🐉","平行宇宙核心 🌌"],
    es: ["Parque canino 🐾","Myeongdong, Seúl 🇰🇷","Cabina espacial 🚀","Campo de flores de Jeju 🌼","Castillo fantástico 🏰","Atlántida submarina 🧜‍♂️","Asamblea Nacional de Corea 🏛️","Ciudad aérea steampunk ⚙️","Desfile de Halloween 🎃","Seúl cyberpunk 2099 🌌","Pirámide antigua 🐪","Aldea de pingüinos ❄️","Fábrica de juguetes 🧸","Selva jurásica 🦖","Biblioteca mágica 📚","Mercado nocturno de duendes 🏮","Tesoro pirata 🏴‍☠️","Aldea de caramelos 🍭","Pista en el cielo 🏎️","Fiesta alienígena 👽","Dojo ninja cibernético 🥷","Submarino abisal 🌊","Casa árbol gigante 🌳","Fábrica de chocolate 🍫","Castillo entre nubes ☁️","Desguace de robots 🤖","Casa encantada 👻","Base secreta volcánica 🌋","Mundo microscópico 🦠","Locomotora steampunk 🚂","Hormiguero gigante 🐜","Cueva de cristal 💎","Laboratorio de alquimia 🧪","Ciudad cibernética de neón 🏙️","Aldea oasis 🐪","Torre del reloj gigante ⚙️","Jardín de estación espacial 🪐","Mundo en miniatura ✏️","Nido del dragón dormido 🐉","Núcleo del universo paralelo 🌌"]
  };

  const requested = new URLSearchParams(location.search).get("lang") || localStorage.getItem("goldie-language") || navigator.language;
  let language = normalize(requested);
  const t = (key, params = {}) => {
    let value = messages[language]?.[key] ?? messages.ko[key] ?? key;
    Object.entries(params).forEach(([name, replacement]) => { value = value.replaceAll(`{${name}}`, replacement); });
    return value;
  };

  function apply() {
    document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
    const subtitle = document.querySelector(".sub-title");
    if (subtitle) subtitle.innerHTML = t("subtitle").split("|").map((line) => `<span>${line}</span>`).join("");
    const selector = document.getElementById("language-select");
    if (selector) selector.value = language;
  }

  window.GoldieI18n = {
    t,
    stageName(id, fallback) { return stageNames[language]?.[id - 1] || fallback; },
    get language() { return language; },
    setLanguage(next) {
      language = supported.includes(next) ? next : "ko";
      localStorage.setItem("goldie-language", language);
      apply();
      window.dispatchEvent(new CustomEvent("goldie-language-changed"));
    },
    apply
  };
  document.addEventListener("DOMContentLoaded", apply);
})();
