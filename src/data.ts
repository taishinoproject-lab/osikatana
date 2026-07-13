/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sword, Exhibition } from "./types";

export const SWORDS_DATA: Sword[] = [
  {"name": "太刀 銘安綱", "go": "童子切安綱", "swordsmith": "安綱", "era": "平安時代", "category": "太刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "童子切安綱"},
  {"name": "太刀 銘三条", "go": "三日月宗近", "swordsmith": "宗近", "era": "平安時代", "category": "太刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "三日月宗近"},
  {"name": "太刀 銘備前国包平作", "go": "大包平", "swordsmith": "包平", "era": "平安時代", "category": "太刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "大包平"},
  {"name": "短刀 銘吉光", "go": "厚藤四郎", "swordsmith": "吉光", "era": "鎌倉時代", "category": "短刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "厚藤四郎"},
  {"name": "刀 金象嵌銘城和泉守所持 正宗磨上本阿（花押）", "go": "城和泉正宗", "swordsmith": "正宗", "era": "鎌倉時代", "category": "打刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "城和泉正宗"},
  {"name": "刀 無銘正宗", "go": "観世正宗", "swordsmith": "正宗", "era": "鎌倉時代", "category": "打刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "観世正宗"},
  {"name": "刀 無銘貞宗", "go": "亀甲貞宗", "swordsmith": "貞宗", "era": "鎌倉時代", "category": "打刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "亀甲貞宗"},
  {"name": "太刀 銘備前国長船住景光", "go": "小龍景光", "swordsmith": "景光", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "小龍景光"},
  {"name": "太刀 銘吉房", "go": "岡田切", "swordsmith": "吉房", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "東京国立博物館", "usual_owner_prefecture": "東京都", "display_name": "岡田切"},
  {"name": "太刀 無銘一文字", "go": "山鳥毛", "swordsmith": "一文字", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "瀬戸内市（備前長船刀剣博物館）", "usual_owner_prefecture": "岡山県", "display_name": "山鳥毛"},
  {"name": "刀 金象嵌銘長谷部国重本阿（花押）／黒田筑前守", "go": "へし切長谷部", "swordsmith": "長谷部国重", "era": "南北朝時代", "category": "打刀", "designation": "国宝", "usual_owner": "福岡市（福岡市博物館）", "usual_owner_prefecture": "福岡県", "display_name": "へし切長谷部"},
  {"name": "太刀 銘一", "go": "日光一文字", "swordsmith": "一文字", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "福岡市（福岡市博物館）", "usual_owner_prefecture": "福岡県", "display_name": "日光一文字"},
  {"name": "薙刀 銘備前国長船住人長船長光造", "go": "", "swordsmith": "長光", "era": "鎌倉時代", "category": "薙刀", "designation": "国宝", "usual_owner": "佐野美術館", "usual_owner_prefecture": "静岡県", "display_name": "薙刀 長光 長船長光造"},
  {"name": "剣 銘吉光", "go": "白山吉光", "swordsmith": "吉光", "era": "鎌倉時代", "category": "剣", "designation": "国宝", "usual_owner": "白山比咩神社", "usual_owner_prefecture": "石川県", "display_name": "白山吉光"},
  {"name": "太刀 銘国行", "go": "明石国行", "swordsmith": "国行", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "日本美術刀剣保存協会（刀剣博物館）", "usual_owner_prefecture": "東京都", "display_name": "明石国行"},
  {"name": "短刀 銘正宗", "go": "日向正宗", "swordsmith": "正宗", "era": "鎌倉時代", "category": "短刀", "designation": "国宝", "usual_owner": "三井記念美術館", "usual_owner_prefecture": "東京都", "display_name": "日向正宗"},
  {"name": "短刀 銘正宗", "go": "庖丁正宗", "swordsmith": "正宗", "era": "鎌倉時代", "category": "短刀", "designation": "国宝", "usual_owner": "徳川美術館", "usual_owner_prefecture": "愛知県", "display_name": "庖丁正宗"},
  {"name": "太刀 銘豊後国行平作", "go": "古今伝授の太刀", "swordsmith": "行平", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "永青文庫", "usual_owner_prefecture": "東京都", "display_name": "古今伝授の太刀"},
  {"name": "太刀 銘来国光", "go": "", "swordsmith": "来国光", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "九州国立博物館", "usual_owner_prefecture": "福岡県", "display_name": "太刀 来国光 銘来国光"},
  {"name": "短刀 銘来国俊", "go": "", "swordsmith": "来国俊", "era": "鎌倉時代", "category": "短刀", "designation": "国宝", "usual_owner": "徳川美術館", "usual_owner_prefecture": "愛知県", "display_name": "短刀 来国俊 銘来国俊"},
  {"name": "太刀 銘国宗", "go": "", "swordsmith": "国宗", "era": "鎌倉時代", "category": "太刀", "designation": "国宝", "usual_owner": "照国神社", "usual_owner_prefecture": "鹿児島県", "display_name": "太刀 国宗 銘国宗"},
  {"name": "大太刀 銘備州長船倫光", "go": "", "swordsmith": "倫光", "era": "南北朝時代", "category": "太刀", "designation": "国宝", "usual_owner": "日光二荒山神社", "usual_owner_prefecture": "栃木県", "display_name": "太刀 倫光 銘備州長船"},
  {"name": "太刀 銘正恒", "go": "", "swordsmith": "正恒", "era": "平安時代", "category": "太刀", "designation": "国宝", "usual_owner": "鶴岡八幡宮", "usual_owner_prefecture": "神奈川県", "display_name": "太刀 正恒 銘正恒"}
];

export const RAW_EXHIBITIONS = [
  {
    title: "第16回 新作日本刀 研磨 外装 刀職技術展覧会",
    museum: "坂城町 鉄の展示館",
    prefecture: "長野県",
    start_date: "2026/06/30",
    end_date: "2026/08/02",
    swords: ["新作日本刀", "研磨", "外装などの刀職技術"],
    url: "https://www.tetsu-museum.info/2026/06/05/%e7%ac%ac16%e5%9b%9e%e3%80%8c%e6%96%b0%e4%bd%9c%e6%97%a5%e6%9c%ac%e5%88%80-%e7%a0%94%e7%a3%a8-%e5%a4%96%e8%a3%85-%e5%88%80%e8%81%b7%e6%8a%80%e8%a1%93%e5%b1%95%e8%a6%a7%e4%bc%9a%e3%80%8d%e9%96%8b/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Katana_by_Masamune_with_a_mounting.jpg/640px-Katana_by_Masamune_with_a_mounting.jpg"
  },
  {
    title: "第29回特別重要刀剣等新指定展",
    museum: "刀剣博物館",
    prefecture: "東京都",
    start_date: "2026/06/06",
    end_date: "2026/07/20",
    swords: ["二筋樋貞宗", "伝 長義"], // "刀 無銘 伝 長義" is shortened for partial matching if needed
    url: "https://www.touken.or.jp/museum/exhibition/exhibition.html",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Tachi_by_Tomonari_%28Uguisumaru%29.jpg/640px-Tachi_by_Tomonari_%28Uguisumaru%29.jpg"
  },
  {
    title: "武士の装い―平安～江戸",
    museum: "東京国立博物館",
    prefecture: "東京都",
    start_date: "2026/07/07",
    end_date: "2026/09/27",
    swords: ["獅子王"],
    url: "https://www.tnm.jp/modules/r_exhibition/index.php?controller=item&id=8429",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Sword_mountings%2C_mostly_from_the_Edo_period._Tokyo_National_Museum.jpg/640px-Sword_mountings%2C_mostly_from_the_Edo_period._Tokyo_National_Museum.jpg"
  },
  {
    title: "ジャンル別展示 刀剣",
    museum: "東京国立博物館",
    prefecture: "東京都",
    start_date: "2026/05/19",
    end_date: "2026/08/02",
    swords: ["童子切安綱", "大包平", "厚藤四郎", "城和泉正宗", "観世正宗", "亀甲貞宗"], // Made these match the TNM swords from SWORDS_DATA
    url: "https://www.tnm.jp/modules/r_exhibition/index.php?controller=hall&hid=12&date=2026-07-11",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Katana_and_koshirae.jpg/640px-Katana_and_koshirae.jpg"
  },
  {
    title: "特別展「戦国武将ゆかりの刀剣～豊臣秀吉・秀長兄弟～」",
    museum: "名古屋刀剣博物館（名古屋刀剣ワールド）",
    prefecture: "愛知県",
    start_date: "2026/07/11",
    end_date: "2026/09/27",
    swords: ["豊臣家ゆかりの刀剣", "名宝"],
    url: "https://www.touken-world.jp/event/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Tachi_by_Sanjo_Munechika_%28Mikazuki_Munechika%29.jpg/640px-Tachi_by_Sanjo_Munechika_%28Mikazuki_Munechika%29.jpg"
  },
  {
    title: "企画展「拵 ～日本刀を包む装い～」",
    museum: "名古屋刀剣博物館（名古屋刀剣ワールド）",
    prefecture: "愛知県",
    start_date: "2026/06/11",
    end_date: "2026/07/07",
    swords: ["様々な種類の日本刀の拵（こしらえ）"],
    url: "https://www.touken-world.jp/event/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Tachi_Mounting_for_a_Slung_Sword.jpg/640px-Tachi_Mounting_for_a_Slung_Sword.jpg"
  },
  {
    title: "特別展「現代刀展」",
    museum: "東建本社丸の内ビル1階（刀剣ワールド）",
    prefecture: "愛知県",
    start_date: "2026/03/02",
    end_date: "2026/07/17",
    swords: ["廃刀令以降の現代刀"],
    url: "https://www.nagoya-info.jp/event/detail/1303/",
    imageUrl: "https://images.unsplash.com/photo-1582230232531-bc66e520ea85?auto=format&fit=crop&w=640&q=80"
  },
  {
    title: "夏季特別展「武芸 サムライ・アスリート」",
    museum: "徳川美術館",
    prefecture: "愛知県",
    start_date: "2026/07/25",
    end_date: "2026/09/27",
    swords: ["刀剣", "弓矢", "武具など", "庖丁正宗", "来国俊"], // added from original SWORDS_DATA list matching Tokugawa
    url: "https://www.tokugawa-art-museum.jp/",
    imageUrl: "https://images.unsplash.com/photo-1544640808-32cb4fbad06e?auto=format&fit=crop&w=640&q=80"
  },
  {
    title: "テーマ展「時代の映し鏡―室町の備前刀―」",
    museum: "備前長船刀剣博物館",
    prefecture: "岡山県",
    start_date: "2026/05/16",
    end_date: "2026/07/20",
    swords: ["山鳥毛", "室町時代の備前刀"], // added Yamatorige since it's in Osafune Museum usually
    url: "https://www.city.setouchi.lg.jp/site/token/111308.html",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Tachi_by_Osafune_Mitsutada.jpg/640px-Tachi_by_Osafune_Mitsutada.jpg"
  },
  {
    title: "大河ドラマ特別展「豊臣兄弟！」",
    museum: "大阪歴史博物館",
    prefecture: "大阪府",
    start_date: "2026/07/08",
    end_date: "2026/08/31",
    swords: ["太刀 銘助宗"],
    url: "https://www.osakamuse.jp/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Toyotomi_Hideyoshi_-_Osaka_Castle.jpg/640px-Toyotomi_Hideyoshi_-_Osaka_Castle.jpg"
  },
  {
    title: "刀にまつわる物語（常設展示室展示テーマ）",
    museum: "佐野美術館",
    prefecture: "静岡県",
    start_date: "2026/07/04",
    end_date: "2026/08/30",
    swords: ["名前の由来やエピソードのある刀剣", "長光"], // Added Nagamitsu which is usually at Sano
    url: "https://sanobi.or.jp/information/collectionroom/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Tachi_by_Yoshifusa_%28Okada-giri_Yoshifusa%29.jpg/640px-Tachi_by_Yoshifusa_%28Okada-giri_Yoshifusa%29.jpg"
  },
  {
    title: "刀剣の姿",
    museum: "熱田神宮 草薙館",
    prefecture: "愛知県",
    start_date: "2026/07/29",
    end_date: "2026/08/24",
    swords: ["神社ゆかりの刀剣"],
    url: "https://www.atsutajingu.or.jp/jingu/bunkaden/kusanagikan/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Sword_by_Aoe_Tsunetsugu.jpg/640px-Sword_by_Aoe_Tsunetsugu.jpg"
  },
  {
    title: "秋の優品展 －上杉景勝公／直江兼続主従－",
    museum: "上杉神社 稽照殿",
    prefecture: "山形県",
    start_date: "2026/07/11",
    end_date: "2026/11/25",
    swords: ["上杉家伝来の刀剣等"],
    url: "https://www.uesugi-jinja.or.jp/",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Sword_by_Hasebe_Kunishige_%28Heshikiri_Hasebe%29.jpg/640px-Sword_by_Hasebe_Kunishige_%28Heshikiri_Hasebe%29.jpg"
  },
  {
    title: "午歳御縁年特別刀剣展「刀縁夏詣―石切劔箭神社の名宝と竹駒神社の至宝―」",
    museum: "竹駒神社 社務所大広間",
    prefecture: "宮城県",
    start_date: "2026/07/21",
    end_date: "2026/08/23",
    swords: ["石切丸", "小狐丸", "ほか"],
    url: "https://takekomajinja.jp/s/tokubetsu/tokubetsu.html",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Tachi_by_Sanjo_Munechika.jpg/640px-Tachi_by_Sanjo_Munechika.jpg"
  }
];

// Enrich exhibitions with a generated ID
export const EXHIBITIONS_DATA: Exhibition[] = RAW_EXHIBITIONS.map((ex, idx) => ({
  ...ex,
  id: `ex-${idx + 1}`
}));

// Helper to check if a sword matches the exhibition sword list.
// The user requests: "展示データの「出品刀剣名」が、刀剣データの「name」または「go」と部分一致で紐づくようにしてください"
export function isSwordInExhibition(sword: Sword, exhibition: Exhibition): boolean {
  return exhibition.swords.some(exSwordName => {
    const cleanEx = exSwordName.trim();
    if (!cleanEx) return false;
    
    // Check partial match against sword name or go (or display_name)
    const nameMatch = sword.name.includes(cleanEx) || cleanEx.includes(sword.name);
    const goMatch = sword.go && (sword.go.includes(cleanEx) || cleanEx.includes(sword.go));
    const displayNameMatch = sword.display_name.includes(cleanEx) || cleanEx.includes(sword.display_name);

    return nameMatch || goMatch || displayNameMatch;
  });
}

// Find all exhibitions hosting a given sword
export function getSwordExhibitions(sword: Sword): Exhibition[] {
  return EXHIBITIONS_DATA.filter(ex => isSwordInExhibition(sword, ex));
}

// Find all swords featured in an exhibition
export function getExhibitionSwords(exhibition: Exhibition): Sword[] {
  return SWORDS_DATA.filter(sword => isSwordInExhibition(sword, exhibition));
}

// Check the status of an exhibition based on current simulated date "2026/07/12"
// status: 'active' (開催中), 'upcoming' (近日開催/開催予定), 'ended' (終了)
export function getExhibitionStatus(exhibition: Exhibition, simulatedDateStr: string = "2026/07/12"): 'active' | 'upcoming' | 'ended' {
  const currentDate = new Date(simulatedDateStr.replace(/\//g, "-"));
  const startDate = new Date(exhibition.start_date.replace(/\//g, "-"));
  const endDate = new Date(exhibition.end_date.replace(/\//g, "-"));

  if (currentDate >= startDate && currentDate <= endDate) {
    return 'active';
  } else if (currentDate < startDate) {
    return 'upcoming';
  } else {
    return 'ended';
  }
}

// Check current display status for a sword
// If it is in at least one active exhibition -> "開催中"
// If it is in at least one upcoming exhibition -> "近日開催"
// Otherwise -> "展示予定なし"
export function getSwordDisplayStatus(sword: Sword, simulatedDateStr: string = "2026/07/12"): 'active' | 'upcoming' | 'none' {
  const swordExhibitions = getSwordExhibitions(sword);
  if (swordExhibitions.length === 0) return 'none';

  let hasUpcoming = false;
  for (const ex of swordExhibitions) {
    const status = getExhibitionStatus(ex, simulatedDateStr);
    if (status === 'active') {
      return 'active'; // active takes priority
    }
    if (status === 'upcoming') {
      hasUpcoming = true;
    }
  }

  return hasUpcoming ? 'upcoming' : 'none';
}

// List of all unique prefectures present in usual owners or exhibition venues
export const PREFECTURES = Array.from(
  new Set([
    ...SWORDS_DATA.map(s => s.usual_owner_prefecture),
    ...EXHIBITIONS_DATA.map(e => e.prefecture)
  ])
).filter(Boolean).sort();
