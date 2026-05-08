import React, { useState, useEffect, useRef } from 'react';
import {
  Plane, MapPin, Clock, Coffee, Utensils, Moon, Sun, Car, Home,
  ChevronDown, ChevronUp, Train, Calculator, CalendarDays, ArrowRightLeft,
  ListTodo, CheckCircle2, Circle, Menu, X, CloudRain, CloudSun, Thermometer,
  Wind, Droplets, Cloud, Umbrella, Star, Navigation, Compass, AlertCircle,
  Package, FileText, Smartphone, ShoppingBag, Info, Anchor,
  Zap, Mountain, Waves, Camera
} from 'lucide-react';
import './App.css';

// ─── TRIP DATA ────────────────────────────────────────────────────────────────

const TRIP_DATA = [
  {
    day: 1, date: '6/26', weekday: '週五', label: '抵達 → Brighton Beach → 夜尋藍眼淚',
    weather: { high: 14, low: 8, rain: 40, desc: '多雲' },
    location: '墨爾本',
    items: [
      { time: '02:30', type: 'plane', title: 'TR058 從新加坡起飛', desc: '建議 00:00 前抵達樟宜機場辦理登機' },
      { time: '~11:30', type: 'plane', title: '抵達 Tullamarine 機場，取租車', desc: '入境取行李，前往租車櫃台', note: '提前確認' },
      { time: '12:30', type: 'sights', title: 'Brighton Bathing Boxes 彩色小屋', desc: '從機場南下約 45 分，80幾個色彩繽紛小屋，沿海灘漫步 30–45 分', note: '免費 24hr' },
      { time: '14:00', type: 'hotel', title: 'Check-in | 883–889 Collins Street, Docklands', desc: '梳洗休息，補充體力準備今晚藍眼淚之旅' },
      { time: '15:30', type: 'walk', title: 'Docklands 濱海步道散步', desc: 'NewQuay 港口一帶，感受墨爾本水岸生活' },
      { time: '18:00', type: 'car', title: '開車前往 St Kilda（約 15 分）', desc: '' },
      { time: '18:30', type: 'food', title: '晚餐 | St Kilda Acland St 或 Fitzroy St', desc: '餐廳密集，邊吃晚餐邊等天黑', note: '提前訂位' },
      { time: '20:30', type: 'aurora', title: '夜尋藍眼淚 | St Kilda Pier', desc: '沿 Pier 走到盡頭，日落後 2-3 小時最強。也可試 Elwood Beach', note: '查 FB 社團' },
      { time: '22:30', type: 'car', title: '開車返回 Docklands 公寓（約 15 分）', desc: '' },
    ]
  },
  {
    day: 2, date: '6/27', weekday: '週六', label: 'QVM 早市 + Puffing Billy 蒸汽小火車',
    weather: { high: 14, low: 8, rain: 40, desc: '多雲' },
    location: '墨爾本',
    items: [
      { time: '08:00', type: 'sights', title: 'Queen Victoria Market（早市）', desc: '週六 6am–4pm 開放，吃早餐 + 逛攤位', note: '免費' },
      { time: '10:00', type: 'car', title: '開車前往 Belgrave（約 45-50 分）', desc: 'Belgrave Station 旁有免費停車場' },
      { time: '10:50', type: 'walk', title: 'Belgrave 小鎮 + Sherbrooke Forest 散步', desc: '百年大樹步道，空氣清新，等候小火車出發的好去處' },
      { time: '11:30', type: 'food', title: '午餐 | Belgrave 咖啡廳', desc: '' },
      { time: '12:30', type: 'train', title: 'Puffing Billy 出發 | Belgrave → Lakeside', desc: '穿越 Dandenong Ranges 山林，腳掛車廂外是招牌體驗！約 50 分鐘單程', note: '提前購票 AU$64' },
      { time: '13:20', type: 'walk', title: '抵達 Lakeside | Emerald Lake Park 散步', desc: '湖邊散步、拍照，Railway Café 喝咖啡，悠閒約 2 小時' },
      { time: '15:20', type: 'train', title: '回程小火車 | Lakeside → Belgrave（約 50 分）', desc: '' },
      { time: '16:10', type: 'walk', title: '順路停 Sassafras 小鎮（可選）', desc: '可愛山區小鎮，咖啡廳和精品小店密集' },
      { time: '17:30', type: 'car', title: '開車返回 Docklands 公寓（約 45 分）', desc: '' },
      { time: '19:00', type: 'food', title: '晚餐 | Tipo 00', desc: '墨爾本最受推崇的義式麵食餐廳', note: '提前訂位' },
    ]
  },
  {
    day: 3, date: '6/28', weekday: '週日', label: '大洋路 + 小紅帽燈塔 + 十二門徒全日自駕',
    weather: { high: 14, low: 8, rain: 40, desc: '多雲' },
    location: '大洋路',
    items: [
      { time: '06:45', type: 'food', title: '早餐 | 公寓自備或附近咖啡廳', desc: '今天行程最長，早點吃飽出發' },
      { time: '07:00', type: 'car', title: '從公寓出發，沿 M1 往西接大洋路', desc: '導航先設 Aireys Inlet' },
      { time: '09:00', type: 'sights', title: 'Split Point Lighthouse | 小紅帽燈塔', desc: '1891年，白塔紅頂，聳立海崖，停留 30-45 分', note: '外觀免費' },
      { time: '10:00', type: 'walk', title: 'Lorne 小鎮', desc: '大洋路明星小鎮，喝咖啡看海崖' },
      { time: '11:30', type: 'food', title: '午餐 | Apollo Bay 漁港', desc: '在地生蠔和龍蝦' },
      { time: '13:30', type: 'sights', title: '十二門徒岩（Twelve Apostles）', desc: '冬天遊客少、浪更大、光線最戲劇化！現存 8 根石柱', note: '免費' },
      { time: '14:30', type: 'sights', title: 'Loch Ard Gorge + Gibson Steps', desc: '峽谷奇景，可走下沙灘，浪打岩壁超震撼' },
      { time: '16:00', type: 'car', title: '開車回程墨爾本（約 3 小時）', desc: '注意 Hook Turn！冬天日落早，注意野生動物' },
      { time: '19:30', type: 'food', title: '晚餐 | Docklands 或 Southbank 一帶', desc: '今天行程很滿，選附近輕鬆吃即可' },
      { time: '21:30', type: 'aurora', title: '若有預報 | Lorne 回程留意藍眼淚（可選）', desc: '2025年6月有目擊紀錄', note: '查 FB 社團' },
    ]
  },
  {
    day: 4, date: '6/29', weekday: '週一', label: '城市觀光 → 還車 → 飛霍巴特',
    weather: { high: 14, low: 8, rain: 40, desc: '多雲' },
    location: '墨爾本 → 霍巴特',
    items: [
      { time: '08:30', type: 'food', title: '早餐 | Collins Street 附近咖啡廳', desc: 'QVM 週一公休，享受 CBD 咖啡文化' },
      { time: '09:15', type: 'sights', title: 'Hosier Lane 塗鴉巷', desc: '墨爾本最著名街頭藝術，距 Flinders St 步行 3 分鐘', note: '免費' },
      { time: '09:45', type: 'walk', title: 'Flinders Lane + Fed Square + Flinders Street Station', desc: '文青小巷、城市廣場、百年火車站打卡' },
      { time: '10:30', type: 'walk', title: 'Southbank 河岸漫步', desc: '沿 Yarra River 欣賞墨爾本城市天際線' },
      { time: '11:30', type: 'hotel', title: '退房，收拾行李上車', desc: '' },
      { time: '12:00', type: 'car', title: '開車前往 Tullamarine 機場還車', desc: '從 Docklands 約 25-30 分，建議 12:30 前抵達' },
      { time: '14:40', type: 'plane', title: 'JQ707 起飛 | 墨爾本 → 霍巴特', desc: '約 1 小時 15 分，15:55 抵達霍巴特' },
      { time: '15:55', type: 'plane', title: '抵達霍巴特機場，取塔斯馬尼亞租車', desc: '全程自駕，機場取車最方便', note: '提前網路租車' },
      { time: '16:30', type: 'hotel', title: 'Check-in 霍巴特旅館（第一段）', desc: '3 Scott Street, Bellerive，住 2 晚（6/29–7/1）' },
      { time: '17:30', type: 'walk', title: 'Salamanca Place 港口散步', desc: '砂岩倉庫建築群，感受霍巴特氣氛' },
      { time: '18:30', type: 'walk', title: 'Battery Point 老城區散步', desc: "霍巴特最古老殖民住宅區，Arthur's Circus 圓形小廣場" },
      { time: '19:30', type: 'food', title: '晚餐 | Fish Frenzy', desc: '港口旁生猛海鮮，生蠔和龍蝦卷必試' },
      { time: '23:00', type: 'aurora', title: '若 KP≥3：South Arm Peninsula 追極光', desc: '開車 40 分，Goat Bluff / Clifton Beach', note: '看 App 決定' },
    ]
  },
  {
    day: 5, date: '6/30', weekday: '週二', label: '亞瑟港世界文化遺產一日遊',
    weather: { high: 13, low: 5, rain: 18, desc: '晴' },
    location: '霍巴特 → 亞瑟港',
    items: [
      { time: '08:00', type: 'car', title: '早餐後出發南下，沿 A9 往亞瑟港', desc: '從霍巴特約 1.5 小時車程' },
      { time: '09:30', type: 'sights', title: "Tasman Arch + Devil's Kitchen（順路可選）", desc: '海蝕拱門和峭壁奇景，停車 20 分鐘', note: '免費' },
      { time: '10:00', type: 'sights', title: 'Port Arthur Historic Site 抵達', desc: '9am 開放，世界文化遺產，評分 4.6', note: 'AU$45 建議預購' },
      { time: '10:15', type: 'walk', title: '免費專業導覽（約 45 分）', desc: '深入了解囚犯歷史和遺址故事，有解說員帶領' },
      { time: '11:00', type: 'sights', title: '港口船遊 | Isle of the Dead', desc: '繞行死亡之島，約 20 分鐘，含在門票內' },
      { time: '11:30', type: 'walk', title: '自由探索遺址', desc: '監獄主樓、教堂廢墟、分隔監獄、花園' },
      { time: '13:30', type: 'food', title: '午餐 | 遺址內咖啡廳', desc: '' },
      { time: '15:00', type: 'car', title: '開車返回霍巴特（約 1.5 小時）', desc: '' },
      { time: '17:00', type: 'sights', title: 'Lark Distillery 威士忌品飲', desc: '塔斯最知名威士忌品牌，可導覽試飲' },
      { time: '19:00', type: 'food', title: '晚餐 | Franklin Restaurant', desc: '木柴燒烤新派料理，霍巴特頂尖選擇', note: '提前訂位' },
      { time: '23:00', type: 'aurora', title: '極光機會 | Howden 或 South Arm', desc: '看 App 決定', note: '看 App 決定' },
    ]
  },
  {
    day: 6, date: '7/1', weekday: '週三', label: 'Richmond → 酒杯灣 → Lobster Shack → Launceston',
    weather: { high: 14, low: 10, rain: 20, desc: '晴' },
    location: '霍巴特 → 酒杯灣 → Launceston',
    items: [
      { time: '07:00', type: 'hotel', title: '退房，帶行李出發（今天不回霍巴特！）', desc: '行李帶著走，今晚住 Launceston' },
      { time: '07:25', type: 'sights', title: 'Richmond Bridge + 老街散步', desc: '澳洲最古老橋樑（1823年），清晨光線最美，St Johns 全澳最古老天主教堂，停留約 45 分', note: '免費' },
      { time: '08:15', type: 'car', title: '出發往東海岸 A3 公路北上', desc: '沿東海岸海景公路，約 2.5 小時抵達酒杯灣' },
      { time: '10:45', type: 'sights', title: '購買 Freycinet NP 國家公園通行證', desc: '在 Visitor Centre 購買，約 AU$28' },
      { time: '11:15', type: 'sights', title: '酒杯灣觀景台（Wineglass Bay Lookout）', desc: '只到觀景台不走沙灘，來回約 1.5 小時。粉紅花崗岩 + 白沙 + 藍寶石海水，震撼全場！', note: '世界最美海灘' },
      { time: '13:00', type: 'car', title: '下山，出發往 Bicheno（約 45 分）', desc: '' },
      { time: '13:45', type: 'food', title: '午餐 | Lobster Shack，Bicheno', desc: '老闆自己出海捕撈 Southern Rock Lobster，新鮮到極致！海景露台俯瞰漁港。必試：龍蝦卷、生蠔', note: '無需預訂' },
      { time: '15:00', type: 'car', title: '出發往 Launceston（約 1.5 小時）', desc: '' },
      { time: '16:30', type: 'hotel', title: 'Check-in Coach House Launceston', desc: 'CBD 步行 5 分鐘，俯瞰 Tamar River，免費停車' },
      { time: '17:30', type: 'walk', title: 'Cataract Gorge 峽谷散步', desc: '市區旁 4 分鐘車程，壯觀峽谷地形，有吊椅纜車可搭，傍晚光線很美', note: '免費入場' },
      { time: '19:30', type: 'food', title: '晚餐 | Launceston 市區', desc: '推薦 Black Cow Bistro（塔斯牛排）或 Me Wah（中式海鮮）', note: '建議訂位' },
      { time: '23:00', type: 'aurora', title: '極光機會 | Launceston 郊外', desc: '光害較少的郊區或河邊，KP≥3 時可試', note: '看 App 決定' },
    ]
  },
  {
    day: 7, date: '7/2', weekday: '週四', label: 'Launceston → Arboretum 鴨嘴獸 → Ross → 搖籃山',
    weather: { high: 13, low: 4, rain: 25, desc: '多雲' },
    location: 'Launceston → 搖籃山',
    items: [
      { time: '08:30', type: 'food', title: '早餐 | Launceston Bread + Butter', desc: '超人氣早餐咖啡廳，Launceston 必去' },
      { time: '09:30', type: 'hotel', title: '退房，出發往搖籃山方向', desc: '從 Launceston 出發約 2.5 小時車程' },
      { time: '10:30', type: 'sights', title: 'Ross 歷史小鎮（停 30-45 分）', desc: '1836 年囚犯古橋，Ross Village Bakery 的蟹肉派全島有名，必試！' },
      { time: '12:00', type: 'food', title: '午餐 | Sheffield 壁畫小鎮', desc: '街道牆上布滿塔斯馬尼亞歷史壁畫，邊走邊吃' },
      { time: '13:30', type: 'sights', title: 'Tasmanian Arboretum | 追鴨嘴獸', desc: '全澳最容易看到野生鴨嘴獸！Founders Lake 旁有專屬觀測台，任何時段都能看，冬天機率更高', note: '全澳第一！AU$5' },
      { time: '14:30', type: 'car', title: '出發往搖籃山（約 1 小時）', desc: '地址：46 Old Tramway Rd, Eugenana，9am–5pm' },
      { time: '15:30', type: 'hotel', title: 'Check-in Cradle Mountain Hotel', desc: '距遊客中心開車約 3 分鐘，餐廳評價高，AU$824.30 已付' },
      { time: '17:00', type: 'sights', title: 'Devils@Cradle 袋獾保育中心', desc: '可近距離看塔斯馬尼亞惡魔（袋獾）！距旅館步行可達' },
      { time: '18:30', type: 'food', title: '晚餐 | Cradle Mountain Hotel 餐廳', desc: '山上選擇有限，旅館餐廳評價最好' },
      { time: '22:00', type: 'aurora', title: '極光機會 | Dove Lake 湖邊', desc: '全程最佳追光地！無光害 + 南向開闊視野，開車 5 分即達', note: '全程最大機會！' },
    ]
  },
  {
    day: 8, date: '7/3', weekday: '週五', label: '搖籃山健行 → 自駕回霍巴特',
    weather: { high: 9, low: 2, rain: 60, desc: '可能積雪' },
    location: '搖籃山 → 霍巴特',
    items: [
      { time: '08:30', type: 'food', title: '早餐 | Cradle Mountain Hotel 或自備', desc: '' },
      { time: '09:00', type: 'sights', title: '搭接駁巴士入園前往 Dove Lake', desc: '冬季 9am–5pm 私車不可進入，Daily Pass 約 AU$27.95', note: '需購 Daily Pass' },
      { time: '10:00', type: 'walk', title: '鴿子湖環線（Dove Lake Loop Walk）', desc: '6km，約 1.5–2 小時。搖籃山倒映湖面絕美！冬天可能積雪，穿防滑鞋，帶熱水瓶' },
      { time: '12:00', type: 'food', title: '午餐 | 自備食物或遊客中心', desc: '山上設施有限，強烈建議自備食物和熱水' },
      { time: '13:00', type: 'car', title: '退房，開車回霍巴特（約 4 小時）', desc: '' },
      { time: '17:30', type: 'hotel', title: 'Check-in Kangaroo Bay Apartments, Bellerive', desc: '住 2 晚（7/3–7/5），免費停車，有完整廚房和私人陽台' },
      { time: '19:30', type: 'food', title: '晚餐 | Fico 或 Dier Makr', desc: 'Fico 義式精緻；Dier Makr 14 道全在地套餐', note: '提前訂位' },
      { time: '23:00', type: 'aurora', title: '極光機會 | South Arm 或 Howden', desc: '看 App 決定', note: '看 App 決定' },
    ]
  },
  {
    day: 9, date: '7/4', weekday: '週六', label: 'Salamanca Market → 威士忌啤酒 → 告別晚餐',
    weather: { high: 13, low: 5, rain: 18, desc: '晴' },
    location: '霍巴特',
    items: [
      { time: '08:00', type: 'sights', title: 'Salamanca Market 開門即到', desc: '週六 8:30am–3pm，超過 300 個攤位！在地農產品、威士忌、手工藝品、塔式美食。冬天人少氛圍好', note: '免費 8:30 開' },
      { time: '10:00', type: 'sights', title: 'Cascade Brewery 參觀', desc: '1824 年澳洲最古老啤酒廠，有導覽可試飲' },
      { time: '12:00', type: 'food', title: '午餐 | Salamanca Place 一帶', desc: '' },
      { time: '13:30', type: 'sights', title: '採購塔斯馬尼亞伴手禮', desc: 'Salamanca Place 和 Elizabeth St：威士忌、乳酪、橄欖油、果醬、手工藝品' },
      { time: '15:30', type: 'walk', title: 'Mount Wellington 開車上山（視路況）', desc: '冬天可能積雪，360 度俯瞰霍巴特全市，帶厚衣！' },
      { time: '19:00', type: 'food', title: '告別晚餐 | 最愛餐廳', desc: '旅程最後一頓正式晚餐，選最想去的好好享用', note: '提前訂位' },
      { time: '23:00', type: 'aurora', title: '最後極光機會', desc: '明天早上退房，今晚若有好預報就出發！', note: '看 App 決定' },
    ]
  },
  {
    day: 10, date: '7/5', weekday: '週日', label: '回程日',
    weather: { high: 13, low: 5, rain: 18, desc: '晴' },
    location: '霍巴特 → 新加坡',
    items: [
      { time: '08:00', type: 'food', title: '最後早餐 + 整理行李', desc: '' },
      { time: '10:00', type: 'hotel', title: '退房，還車，前往霍巴特機場', desc: '計程車約 20 分，建議 11:00 前抵達' },
      { time: '12:35', type: 'plane', title: 'SQ6577 起飛 | 霍巴特 → 墨爾本轉機回新加坡', desc: 'Virgin Australia 運營，13:50 抵墨爾本', note: '確認後段航班' },
    ]
  },
];

const PACKING_CATEGORIES = [
  {
    id: 'clothes', label: '衣物保暖', icon: '🧥',
    items: ['冬季保暖外套', '防水防風外層', '毛帽+手套+圍巾', '羊毛保暖層', '登山健行鞋', '防滑鞋底/microspikes', '一般休閒服', '睡衣']
  },
  {
    id: 'docs', label: '證件文件', icon: '📋',
    items: ['護照', '簽證確認信', '機票確認', '住宿確認', '駕照+國際駕照', '信用卡/現金 AUD', '旅遊保險']
  },
  {
    id: 'electronics', label: '電子設備', icon: '📱',
    items: ['手機+充電線', '相機', '行動電源', '澳洲插頭轉換器（Type I）', '耳機']
  },
  {
    id: 'outdoor', label: '戶外 & 極光', icon: '🔦',
    items: ['手電筒/頭燈', '熱水瓶', '自備食物（搖籃山用）', '三腳架（拍極光）']
  },
  {
    id: 'apps', label: 'App 下載', icon: '📲',
    items: ['My Aurora Forecast App', 'Google Maps 離線地圖下載', 'Aurora Tasmania Alert 社團（Facebook）']
  },
];

const AURORA_SPOTS = [
  { name: 'Dove Lake, Cradle Mountain', rating: 5, desc: '全程最佳！海拔高、無光害、南向視野完全開闊。KP≥3 + 晴天出發，旅館開車 5 分即達。', note: '全程最佳追光地' },
  { name: 'South Arm Peninsula, Hobart', rating: 4, desc: '霍巴特最佳追光點，Goat Bluff / Clifton Beach。開車約 40 分。', note: '開車 40 分' },
  { name: 'Howden, Hobart 近郊', rating: 4, desc: '霍巴特近郊，光害較少，開車約 30 分。', note: '開車 30 分' },
  { name: 'Launceston 郊外', rating: 3, desc: '市區光害稍多，往郊區或河邊，KP≥3 時可試。', note: '' },
];

const WEATHER_CITIES = [
  { name: '墨爾本', lat: -37.8136, lon: 144.9631, emoji: '🏙️' },
  { name: '霍巴特', lat: -42.8821, lon: 147.3272, emoji: '⚓' },
  { name: 'Launceston', lat: -41.4332, lon: 147.1441, emoji: '🌉' },
  { name: '搖籃山', lat: -41.6833, lon: 145.9333, emoji: '⛰️' },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function ItemIcon({ type }) {
  const base = 'w-5 h-5 flex-shrink-0';
  const map = {
    plane: <Plane className={`${base} text-blue-400`} />,
    hotel: <Home className={`${base} text-amber-400`} />,
    food: <Utensils className={`${base} text-orange-400`} />,
    walk: <MapPin className={`${base} text-emerald-400`} />,
    sights: <Camera className={`${base} text-sky-400`} />,
    train: <Train className={`${base} text-purple-400`} />,
    car: <Car className={`${base} text-slate-400`} />,
    aurora: <Star className={`${base} text-green-400`} />,
    coffee: <Coffee className={`${base} text-yellow-400`} />,
  };
  return map[type] || <MapPin className={`${base} text-slate-400`} />;
}

function weatherDesc(code) {
  if (code === 0) return { label: '晴', icon: '☀️' };
  if (code <= 2) return { label: '少雲', icon: '⛅' };
  if (code <= 3) return { label: '多雲', icon: '☁️' };
  if (code <= 48) return { label: '霧', icon: '🌫️' };
  if (code <= 57) return { label: '毛毛雨', icon: '🌦️' };
  if (code <= 67) return { label: '雨', icon: '🌧️' };
  if (code <= 77) return { label: '雪', icon: '❄️' };
  if (code <= 82) return { label: '陣雨', icon: '🌦️' };
  if (code <= 86) return { label: '雪陣', icon: '🌨️' };
  return { label: '雷雨', icon: '⛈️' };
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function PageHeader() {
  return (
    <div className="relative w-full overflow-hidden" style={{ minHeight: 280 }}>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
      <div className="absolute inset-0 opacity-20" style={{
        background: 'radial-gradient(ellipse at 30% 60%, rgba(52,211,153,0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(96,165,250,0.3) 0%, transparent 50%)'
      }} />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-12">
        <div className="text-5xl mb-3">🦘</div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
          澳洲 10 天旅遊書
        </h1>
        <p className="text-blue-200 text-lg md:text-xl mb-3">
          墨爾本 · 大洋路 · 塔斯馬尼亞
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm border border-white/20">
            📅 2026/6/26（五）— 7/5（日）
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm border border-white/20">
            🚗 全程自駕
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm border border-emerald-500/30">
            ✨ 追極光
          </span>
        </div>
      </div>
    </div>
  );
}

function DaySelector({ activeDay, setActiveDay }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    const el = scrollRef.current?.querySelector(`[data-day="${activeDay}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeDay]);

  return (
    <div className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-700/50">
      <div ref={scrollRef} className="flex overflow-x-auto scrollbar-hide px-2 py-2 gap-1">
        {TRIP_DATA.map(d => (
          <button key={d.day} data-day={d.day} onClick={() => setActiveDay(d.day)}
            className={`flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              activeDay === d.day ? 'bg-amber-500 text-slate-900' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}>
            <span className="font-bold">D{d.day}</span>
            <span className="opacity-75">{d.date}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TimelineItem({ item, isLast }) {
  const [open, setOpen] = useState(false);
  const hasDesc = Boolean(item.desc);
  return (
    <div className="flex gap-3 relative">
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/30 to-transparent pointer-events-none" />
      )}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center z-10 mt-0.5">
        <ItemIcon type={item.type} />
      </div>
      <div className="flex-1 pb-4">
        <button onClick={() => hasDesc && setOpen(o => !o)}
          className={`w-full text-left ${hasDesc ? 'cursor-pointer' : 'cursor-default'}`}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-amber-400 font-mono font-medium">{item.time}</span>
                {item.note && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    item.note.includes('免費') ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50' :
                    item.note.includes('全程最大') || item.note.includes('最佳') ? 'bg-green-900/50 text-green-300 border border-green-700/50' :
                    item.note.includes('訂位') || item.note.includes('預購') ? 'bg-red-900/50 text-red-300 border border-red-700/50' :
                    'bg-slate-700/50 text-slate-300 border border-slate-600/50'
                  }`}>
                    {item.note}
                  </span>
                )}
              </div>
              <p className={`text-sm font-medium mt-0.5 ${item.type === 'aurora' ? 'text-green-300' : 'text-white'}`}>
                {item.title}
              </p>
            </div>
            {hasDesc && (
              <ChevronDown className={`flex-shrink-0 w-4 h-4 text-slate-500 mt-1 transition-transform ${open ? 'rotate-180' : ''}`} />
            )}
          </div>
        </button>
        {open && hasDesc && (
          <div className="mt-2 animate-fadeIn">
            <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ItineraryView({ activeDay, setActiveDay }) {
  const dayData = TRIP_DATA.find(d => d.day === activeDay);
  if (!dayData) return null;
  return (
    <div>
      <DaySelector activeDay={activeDay} setActiveDay={setActiveDay} />
      <div className="px-4 py-4 animate-fadeIn">
        <div className="mb-4 p-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-amber-400">Day {dayData.day}</span>
                <span className="text-slate-400 text-sm">{dayData.date} {dayData.weekday}</span>
              </div>
              <p className="text-white font-medium mt-0.5">{dayData.label}</p>
              <p className="text-slate-400 text-sm mt-0.5">📍 {dayData.location}</p>
            </div>
            <div className="text-right">
              <div className="text-white font-medium">🌡️ {dayData.weather.high}° / {dayData.weather.low}°C</div>
              <div className="text-slate-400 text-sm">🌧️ 降雨 {dayData.weather.rain}%</div>
              <div className="text-slate-400 text-sm">{dayData.weather.desc}</div>
            </div>
          </div>
        </div>
        <div>
          {dayData.items.map((item, idx) => (
            <TimelineItem key={idx} item={item} isLast={idx === dayData.items.length - 1} />
          ))}
        </div>
        <div className="flex gap-3 mt-4">
          {activeDay > 1 && (
            <button onClick={() => setActiveDay(activeDay - 1)}
              className="flex-1 py-2 rounded-lg bg-slate-700/50 text-slate-300 text-sm hover:bg-slate-700 transition-colors">
              ← Day {activeDay - 1}
            </button>
          )}
          {activeDay < 10 && (
            <button onClick={() => setActiveDay(activeDay + 1)}
              className="flex-1 py-2 rounded-lg bg-amber-500/20 text-amber-300 text-sm hover:bg-amber-500/30 transition-colors border border-amber-500/30">
              Day {activeDay + 1} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CurrencyConverter() {
  const [amount, setAmount] = useState(() => {
    try { return localStorage.getItem('aud_amount') || '100'; } catch { return '100'; }
  });
  const [direction, setDirection] = useState('aud_to_twd');
  const RATE = 22.50;

  useEffect(() => {
    try { localStorage.setItem('aud_amount', amount); } catch {}
  }, [amount]);

  const swap = () => setDirection(d => d === 'aud_to_twd' ? 'twd_to_aud' : 'aud_to_twd');
  const fromLabel = direction === 'aud_to_twd' ? 'AUD 澳幣' : 'TWD 台幣';
  const toLabel = direction === 'aud_to_twd' ? 'TWD 台幣' : 'AUD 澳幣';
  const toSymbol = direction === 'aud_to_twd' ? 'NT$' : 'A$';
  const fromSymbol = direction === 'aud_to_twd' ? 'A$' : 'NT$';
  const result = direction === 'aud_to_twd'
    ? (parseFloat(amount || 0) * RATE).toFixed(0)
    : (parseFloat(amount || 0) / RATE).toFixed(2);

  return (
    <div className="px-4 py-4 animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-amber-400" /> 匯率換算
      </h2>
      <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 mb-4">
        <p className="text-slate-400 text-sm mb-4">
          匯率基準（2026/4/26）：<span className="text-amber-300 font-medium">1 AUD = 22.50 TWD</span>
        </p>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1">
            <label className="block text-xs text-slate-400 mb-1">{fromLabel}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">{fromSymbol}</span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                className="w-full bg-slate-700 text-white rounded-lg pl-10 pr-4 py-3 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 border border-slate-600"
                placeholder="輸入金額" />
            </div>
          </div>
          <button onClick={swap}
            className="mt-5 p-3 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-colors">
            <ArrowRightLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <label className="block text-xs text-slate-400 mb-1">{toLabel}</label>
            <div className="bg-slate-700/50 rounded-lg px-4 py-3 border border-slate-600 min-h-[52px] flex items-center">
              <span className="text-slate-400 font-medium mr-1">{toSymbol}</span>
              <span className="text-2xl font-bold text-amber-300">
                {isNaN(parseFloat(amount)) ? '–' : Number(result).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-2">快速換算 (AUD)</p>
          <div className="flex flex-wrap gap-2">
            {[50, 100, 200, 500, 1000].map(v => (
              <button key={v} onClick={() => { setAmount(String(v)); setDirection('aud_to_twd'); }}
                className="px-3 py-1.5 rounded-lg bg-slate-700 text-slate-300 text-sm hover:bg-slate-600 transition-colors border border-slate-600">
                A${v}
              </button>
            ))}
          </div>
        </div>
      </div>
      <h3 className="text-base font-semibold text-white mb-3">常見費用參考</h3>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Puffing Billy 票', aud: 64 },
          { label: '亞瑟港門票', aud: 45 },
          { label: '搖籃山 Daily Pass', aud: 27.95 },
          { label: 'Freycinet NP Pass', aud: 28 },
          { label: '鴨嘴獸公園入場', aud: 5 },
          { label: '搖籃山住宿', aud: 824.30 },
        ].map(item => (
          <div key={item.label} className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <p className="text-xs text-slate-400 mb-1">{item.label}</p>
            <p className="text-white font-medium">A${item.aud}</p>
            <p className="text-amber-300 text-sm">≈ NT${Math.round(item.aud * RATE).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackingList() {
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('packing_checked') || '{}'); } catch { return {}; }
  });
  const [expanded, setExpanded] = useState({ clothes: true });

  const toggle = (id) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    try { localStorage.setItem('packing_checked', JSON.stringify(next)); } catch {}
  };

  const totalItems = PACKING_CATEGORIES.reduce((a, c) => a + c.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((checkedCount / totalItems) * 100);

  return (
    <div className="px-4 py-4 animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ListTodo className="w-5 h-5 text-amber-400" /> 行前清單
        </h2>
        <button onClick={() => { setChecked({}); try { localStorage.removeItem('packing_checked'); } catch {} }}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors">重置</button>
      </div>
      <div className="mb-4 p-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-400">備齊進度</span>
          <span className={`font-bold ${pct === 100 ? 'text-emerald-400' : 'text-amber-300'}`}>
            {checkedCount} / {totalItems}（{pct}%）
          </span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }} />
        </div>
        {pct === 100 && <p className="text-emerald-400 text-sm mt-2 text-center animate-fadeIn">✅ 全部準備完畢！出發！</p>}
      </div>
      <div className="space-y-3">
        {PACKING_CATEGORIES.map(cat => {
          const catChecked = cat.items.filter(item => checked[`${cat.id}_${item}`]).length;
          const isOpen = expanded[cat.id];
          return (
            <div key={cat.id} className="rounded-xl bg-slate-800/60 border border-slate-700/50 overflow-hidden">
              <button onClick={() => setExpanded(e => ({ ...e, [cat.id]: !e[cat.id] }))}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-700/30 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="text-white font-medium">{cat.label}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    catChecked === cat.items.length ? 'bg-emerald-900/50 text-emerald-300' : 'bg-slate-700 text-slate-400'
                  }`}>{catChecked}/{cat.items.length}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-4 pb-3 space-y-2 animate-fadeIn">
                  {cat.items.map(item => {
                    const key = `${cat.id}_${item}`;
                    return (
                      <button key={key} onClick={() => toggle(key)}
                        className="w-full flex items-center gap-3 py-1.5 text-left hover:opacity-80 transition-opacity">
                        {checked[key]
                          ? <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                          : <Circle className="w-5 h-5 text-slate-600 flex-shrink-0" />}
                        <span className={`text-sm ${checked[key] ? 'line-through text-slate-500' : 'text-slate-200'}`}>{item}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LiveWeather() {
  const [weatherData, setWeatherData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await Promise.all(
          WEATHER_CITIES.map(city =>
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&timezone=Australia%2FHobart&forecast_days=7`)
              .then(r => r.json())
              .then(data => ({ city: city.name, data }))
          )
        );
        const map = {};
        results.forEach(r => { map[r.city] = r.data; });
        setWeatherData(map);
      } catch {
        setError('無法取得天氣資料，請確認網路連線。');
      }
      setLoading(false);
    };
    fetchAll();
  }, []);

  const today = new Date();
  const dayLabels = [...Array(7)].map((_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return i === 0 ? '今天' : i === 1 ? '明天' : `${d.getMonth() + 1}/${d.getDate()}`;
  });

  return (
    <div className="px-4 py-4 animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <CloudSun className="w-5 h-5 text-amber-400" /> 即時天氣
      </h2>
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-3" />
          <p>載入天氣資料...</p>
        </div>
      )}
      {error && (
        <div className="p-4 rounded-xl bg-red-900/30 border border-red-700/50 text-red-300 text-sm flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}
        </div>
      )}
      {!loading && !error && WEATHER_CITIES.map(city => {
        const data = weatherData[city.name];
        if (!data?.daily) return null;
        const { temperature_2m_max, temperature_2m_min, precipitation_probability_max, weathercode } = data.daily;
        return (
          <div key={city.name} className="mb-4 rounded-xl bg-slate-800/60 border border-slate-700/50 overflow-hidden">
            <div className="px-4 py-3 bg-slate-700/40 flex items-center gap-2">
              <span className="text-xl">{city.emoji}</span>
              <span className="text-white font-semibold">{city.name}</span>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-2 px-3 py-3" style={{ minWidth: 'max-content' }}>
                {dayLabels.map((label, i) => {
                  const wc = weatherDesc(weathercode[i]);
                  return (
                    <div key={i} className={`flex flex-col items-center px-3 py-2 rounded-lg min-w-[72px] ${
                      i === 0 ? 'bg-amber-500/20 border border-amber-500/30' : 'bg-slate-700/50'
                    }`}>
                      <span className="text-xs text-slate-400 mb-1">{label}</span>
                      <span className="text-2xl mb-1">{wc.icon}</span>
                      <span className="text-white text-xs font-medium">{Math.round(temperature_2m_max[i])}°</span>
                      <span className="text-slate-400 text-xs">{Math.round(temperature_2m_min[i])}°</span>
                      <div className="flex items-center gap-0.5 mt-1">
                        <Droplets className="w-3 h-3 text-blue-400" />
                        <span className="text-xs text-blue-300">{precipitation_probability_max[i]}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AuroraGuide() {
  return (
    <div className="px-4 py-4 animate-fadeIn">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Star className="w-5 h-5 text-green-400" /> 極光追蹤指南
      </h2>
      <div className="mb-4 p-4 rounded-xl bg-green-950/40 border border-green-700/40">
        <h3 className="text-green-300 font-semibold mb-3">追光策略</h3>
        <div className="space-y-2 text-sm">
          {[
            ['📱', 'App：', 'My Aurora Forecast · Facebook：Aurora Tasmania Alert 社團'],
            ['⚡', '出發條件：', 'KP ≥ 3 + 晴天無雲'],
            ['🌙', '最佳時段：', '晚上 11pm – 凌晨 3am'],
            ['🧊', '裝備：', '手電筒、厚外套、熱水瓶、三腳架'],
          ].map(([emoji, label, val]) => (
            <div key={label} className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">{emoji}</span>
              <div>
                <span className="text-white font-medium">{label}</span>
                <span className="text-slate-300">{val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-4 p-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
        <h3 className="text-white font-semibold mb-3">KP 指數參考</h3>
        <div className="space-y-2">
          {[
            { kp: '≥ 5', label: '強烈活動', color: 'text-red-300', bg: 'bg-red-900/30 border-red-700/40', note: '幸運！肉眼清楚可見' },
            { kp: '3–4', label: '中等活動', color: 'text-amber-300', bg: 'bg-amber-900/30 border-amber-700/40', note: '出發！黑暗地點可見' },
            { kp: '1–2', label: '弱活動', color: 'text-slate-300', bg: 'bg-slate-700/30 border-slate-600/40', note: '僅相機長曝可捕捉' },
          ].map(item => (
            <div key={item.kp} className={`flex items-center justify-between p-3 rounded-lg border ${item.bg}`}>
              <div className="flex items-center gap-3">
                <span className={`text-lg font-bold ${item.color}`}>KP {item.kp}</span>
                <span className={`text-sm font-medium ${item.color}`}>{item.label}</span>
              </div>
              <span className="text-slate-400 text-xs">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
      <h3 className="text-white font-semibold mb-3">最佳觀測地點</h3>
      <div className="space-y-3">
        {AURORA_SPOTS.map((spot, i) => (
          <div key={i} className={`p-4 rounded-xl border ${
            spot.rating === 5 ? 'bg-green-950/40 border-green-700/40' : 'bg-slate-800/60 border-slate-700/50'
          }`}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className={`font-medium ${spot.rating === 5 ? 'text-green-300' : 'text-white'}`}>{spot.name}</span>
                {spot.note && (
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-900/50 text-green-300 border border-green-700/50">{spot.note}</span>
                )}
              </div>
              <div className="flex gap-0.5 flex-shrink-0">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-3.5 h-3.5 ${j < spot.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                ))}
              </div>
            </div>
            <p className="text-slate-400 text-sm">{spot.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── FAB MENU ─────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'itinerary', label: '每日行程', Icon: CalendarDays, color: 'text-amber-400' },
  { id: 'calculator', label: '匯率換算', Icon: Calculator, color: 'text-blue-400' },
  { id: 'packing', label: '打包清單', Icon: ListTodo, color: 'text-emerald-400' },
  { id: 'weather', label: '天氣預報', Icon: CloudSun, color: 'text-sky-400' },
  { id: 'aurora', label: '極光指南', Icon: Star, color: 'text-green-400' },
];

function FabMenu({ view, setView }) {
  const [open, setOpen] = useState(false);
  const current = NAV_ITEMS.find(n => n.id === view);
  const ActiveIcon = current?.Icon || Menu;

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col gap-2 mb-1">
          {NAV_ITEMS.map(({ id, label, Icon, color }) => (
            <button key={id} onClick={() => { setView(id); setOpen(false); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg text-sm font-medium transition-all ${
                view === id ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-200 border border-slate-600 hover:bg-slate-700'
              }`}>
              <Icon className={`w-4 h-4 ${view === id ? 'text-slate-900' : color}`} />
              {label}
            </button>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(o => !o)}
        className="w-14 h-14 rounded-full bg-amber-500 text-slate-900 shadow-xl flex items-center justify-center hover:bg-amber-400 transition-colors active:scale-95">
        {open ? <X className="w-6 h-6" /> : <ActiveIcon className="w-6 h-6" />}
      </button>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState('itinerary');
  const [activeDay, setActiveDay] = useState(1);

  const renderContent = () => {
    switch (view) {
      case 'itinerary': return <ItineraryView activeDay={activeDay} setActiveDay={setActiveDay} />;
      case 'calculator': return <CurrencyConverter />;
      case 'packing': return <PackingList />;
      case 'weather': return <LiveWeather />;
      case 'aurora': return <AuroraGuide />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pb-28">
      <PageHeader />
      <div className="max-w-lg mx-auto">
        {renderContent()}
      </div>
      <FabMenu view={view} setView={setView} />
    </div>
  );
}
