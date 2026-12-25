(() => {
  const editions = {"tf1":{"pages":["characters/index.html","enemies/index.html","gallery/index.html","items/index.html","missions/index.html","skills/index.html","story/mission-1/index.html","story/mission-2/index.html","story/mission-3/index.html","story/mission-4/index.html","story/mission-5/index.html","story/mission-6/index.html","walkthrough/mission-1/index.html","walkthrough/mission-2/index.html","walkthrough/mission-3/index.html","walkthrough/mission-4/index.html","walkthrough/mission-5/index.html","walkthrough/mission-6/index.html"],"skills":{"耐疲勞度Ⅲ":3,"飛行":4,"恢復步行":5,"生體發火":6,"絕對零度":7,"馬哈波鋒":8,"十向脈衝":9,"銀石擲擊":10,"能量之劍":11,"烈光投槍":12,"凶靈惡魂":13,"闇力念殺":14,"煉獄之鑰":15,"攻擊增強":16,"曳光彈":17,"精確射擊":20,"托打":21,"增程彈":22,"燃燒彈":23,"穿甲彈":24,"高爆彈":25,"化學彈":26,"微型導彈":27,"瞬凝高壓迫砲":28,"全回復Ⅰ":32,"全回復Ⅱ":33,"全治療Ⅰ":34,"全治療Ⅱ":35,"聽音":36,"激光束":37,"流霞":38,"伏鏡":39,"闇蓮":40,"落雲":41,"碎櫻":42,"超激能旋燁":43,"阻擋":47,"攻擊 2倍":48,"攻擊 4倍":49,"攻擊16倍":50,"攻擊64倍":51,"崩拳":52,"旋英鐵騎":53,"虎撐掌":54,"羅漢雙衝":55,"創龍趹":56,"蒼龍震":57,"勇者無敵":58,"恢復實體":64,"複眼變化":65,"淬毒刃":66,"寄生":67,"再生":68,"狙擊":70,"腐菌侵絲":71,"淬毒虐殺":72,"爆蝕蠱":73,"魔藤血蔓":74,"加速":79,"鎮魂舞":80,"浮碎月破":81,"無雙斬破":82,"聖光斬破":83,"闇影斬破":84,"虛空斬破":85,"技量向上":86,"攫靈滅":89,"強攻":91,"戰舞":92,"再裝填":93,"要害指定":94,"追打":95,"閃光":96,"緊急處理":97,"中毒":98,"麻痺":99,"暗默":100,"昏迷":101,"鎖定":102,"自我修復":103,"轉輪陣":104,"狂氣":105,"怒濤連打":106,"鬼火":107,"惡靈":108,"天罰":109,"性力":110,"雪切":111,"空行斬":112,"羯磨斷":113,"半圓界射擊":114,"激光放射":116,"氣爆放射":117,"凍素投射":118,"火焰放射":119,"榴彈投射":120,"神行":122,"透化":123,"鏡化":124,"纖化":125,"衝擊波":126,"粉塵":127,"輻射":128,"七段慧星":129,"大亂鬥":131}},"tf2":{"pages":["characters/index.html","enemies/index.html","gallery/index.html","items/index.html","missions/index.html","skills/index.html","story/mission-1/index.html","story/mission-2/index.html","story/mission-3/index.html","story/mission-4/index.html","story/mission-5/index.html","walkthrough/mission-1/index.html","walkthrough/mission-2/index.html","walkthrough/mission-3/index.html","walkthrough/mission-4/index.html","walkthrough/mission-5/index.html"],"skills":{"耐疲勞度Ⅲ":3,"生體發火":4,"絕對零度":5,"十向脈衝":7,"銀石擲擊":8,"能量之劍":9,"烈光投槍":10,"闇力念殺":12,"攻擊增強":15,"曳光彈":16,"精確射擊":19,"增程彈":20,"燃燒彈":21,"穿甲彈":22,"帶電射擊":23,"化學彈":24,"微型導彈":25,"全回復Ⅰ":29,"全回復Ⅱ":30,"全治療Ⅰ":31,"全治療Ⅱ":32,"聽音":33,"流霞":35,"伏鏡":36,"闇蓮":37,"落雲":38,"碎櫻":39,"阻擋":43,"攻擊 2倍":44,"攻擊 4倍":45,"攻擊16倍":46,"攻擊64倍":47,"崩拳":48,"旋英鐵騎":49,"虎撐掌":50,"羅漢雙衝":51,"創龍趹":52,"隱形":58,"恢復實體":59,"複眼變化":60,"淬毒刃":61,"寄生":62,"再生":63,"狙擊":65,"淬毒虐殺":67,"鎮魂舞":74,"浮碎月破":75,"無雙斬破":76,"技量向上":80,"殘月":87,"弧月":88,"無月":89,"S.Slash":90,"Hell Roar":91,"L.Kick":92,"弧星落":97,"日環光塵":98,"四象墜":99,"七段慧星":100,"十星連誅":101,"回復裝置":104,"生體放電":105,"疾鞭劍走":106,"諸神之怒":107,"終極浩劫":108,"化屍蝕骨":109,"蛛氦沼氣":110,"噬塵":111,"神蹟降臨":112,"爆蝕烈焰":113,"冰塵虐殺":114,"召喚":115,"斧爆衝":116,"冰炎轟雷":117,"自我修復":118,"地舞雷動":119,"真空殲風衝":120,"奔雷武影":121,"金剛搗捶":122,"穿雲腿":123,"疾刃裂空":124,"霸刀連舞斬":125,"雷爆擊":126,"自爆":130,"爆蝕烈焰S":131,"冰塵虐殺S":132,"R.Y.G":134,"L.Y.G":135,"億萬電流網":136,"操控":137,"生體放電T":138,"帶電攻擊":147,"攻擊十六倍":149,"全回復二":163}}};
  const root = new URL("../", document.currentScript.src);

  document.querySelector(".mast")?.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest(".nav a, .brand");
    if (!link || (link.target && link.target !== "_self")) return;
    const current = new URL(location.href);
    if (current.pathname.endsWith("/")) current.pathname += "index.html";
    if (link.href === current.href) event.preventDefault();
  });

  const sharedSections = {
    "index.html": /^#home-(?:missions|party)$/,
    "gallery/index.html": /^#(?:portraits|wallpapers)$/,
    "items/index.html": /^#(?:statuses|affinities|consumables|consumable-(?:[1-9]|10)|weapons)$/
  };

  function destination(route, current, target) {
    const hash = location.hash;
    const hasPage = page => target.pages.includes(page);
    const missionList = "missions/index.html";
    const section = route.split("/")[0] + "/index.html";
    const chapter = /^(?:walkthrough|story)\/mission-(\d+)\/index\.html$/.exec(route);
    if (chapter) return hasPage(route) ? route : missionList;

    // Identical stage or enemy numbers can refer to unrelated content in the two games.
    const stage = /^(maps|story)\/stg(\d{2})-\d{2}[a-z]?\/index\.html$/.exec(route);
    if (stage) {
      const number = Number(stage[2]);
      const story = `story/mission-${number}/index.html`;
      if (stage[1] === "story" && hasPage(story)) return story;
      return hasPage(`walkthrough/mission-${number}/index.html`) ? `${missionList}#maps-${number}` : missionList;
    }
    if (route !== "index.html" && !hasPage(route)) return hasPage(section) ? section : "index.html";

    if (route === missionList) {
      const chapter = /^#(?:mission|maps)-(\d+)$/.exec(hash);
      if (chapter && hasPage(`walkthrough/mission-${chapter[1]}/index.html`)) return route + hash;
    }
    if (route === "characters/index.html") {
      const visible = document.querySelector("[data-member]:not([hidden])");
      const member = /^#unit-\d+$/.test(hash) ? hash : hash === "#top" && visible ? "#" + visible.id : "";
      if (member && !/^#unit-[1-6]$/.test(member)) return route;
      const tab = visible?.querySelector('[data-member-view][aria-selected="true"]')?.dataset.memberView;
      return route + (["skills", "gallery"].includes(tab) ? "?tab=" + tab : "") + member;
    }
    if (route === "skills/index.html") {
      const skill = /^#skill-(\d+)$/.exec(hash);
      const name = skill && document.getElementById(skill[0].slice(1))?.querySelector("[data-skill]")?.textContent;
      if (name && current.skills[name] === Number(skill[1]) && Object.hasOwn(target.skills, name)) {
        return route + "#skill-" + target.skills[name];
      }
    }
    return sharedSections[route]?.test(hash) ? route + hash : route;
  }

  for (const nav of document.querySelectorAll("[data-edition]")) {
    const current = nav.dataset.edition;
    const directory = new URL(current + "/", root);
    let route = location.pathname.slice(directory.pathname.length);
    if (!route || route.endsWith("/")) route += "index.html";
    nav.replaceChildren();
    for (const [key, target] of Object.entries(editions)) {
      if (key === current) continue;
      const link = document.createElement("a");
      function updateDestination() {
        link.href = new URL(key + "/" + destination(route, editions[current], target), root);
      }
      updateDestination();
      window.addEventListener("hashchange", updateDestination);
      if (route === "characters/index.html") {
        document.addEventListener("DOMContentLoaded", updateDestination, {once: true});
        document.addEventListener("click", event => {
          if (event.target.closest("[data-member-view]")) updateDestination();
        });
      }
      link.dataset.targetEdition = key;
      link.textContent = key === "tf1" ? "切換一代" : "切換二代";
      link.setAttribute("aria-label", link.textContent + (key === "tf1" ? "《致命武力》" : "《致命武力2：重生》"));
      nav.hidden = false;
      nav.append(link);
    }
  }
})();
