
    // ==========================================
    // 1. SAFE STORAGE (Works in sandboxed iframes)
    // ==========================================
    const memStore = {};
    const safeStore = {
      get(k) {
        try { return window.localStorage.getItem(k); }
        catch (e) { return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null; }
      },
      set(k, v) {
        try { window.localStorage.setItem(k, v); }
        catch (e) { memStore[k] = String(v); }
      }
    };

    // ==========================================
    // 2. COMPLETE 8-DAY TRIP DATA
    // ==========================================
    const tripData = [
      {
        day: 1, date: "12/05", wk: "SAT", color: "#b84a27",
        title: "抵達福岡 → 放棄秋月，直入博多休息",
        meta: "輕鬆安頓 · 車程約 25 分",
        stay: "住 博多 (1/3)",
        stops: [
          { time: "13:00", name: "福岡機場 FUK 抵達（HB2386）", lat: 33.5859, lng: 130.4507, mapcode: "13 295 369*63", desc: "國際線入境及取行李，預留約 45–50 分鐘。" },
          { time: "14:00", name: "Budget 福岡機場出發航站樓店取車", lat: 33.5916, lng: 130.4408, mapcode: "13 295 628*22", desc: "國際線 1F Counter 報到 → 接駁車 5 分鐘到店（榎田 2-7-3）。", note: "✅ 預約號 #140821738｜Serena 8人車｜¥100,730（含免責＋ETC卡，無雪胎）。", booked: true },
          { time: "15:10", name: "タイムズ白金2丁目泊車 / Rakuten STAY 福岡薬院", lat: 33.5785, lng: 130.4060, mapcode: "13 288 455*11", desc: "泊隔壁 Times（¥900/24h，限高 2.1m，38位），15:00 後自助 Check-in 休息。", note: "放棄秋月 だんごあん，長者落機後可直接喺房小睡充電。" },
          { time: "18:00", name: "博多もつ鍋 ＋ 博多駅「光之街」燈飾", lat: 33.5902, lng: 130.4207, mapcode: "13 320 403*44", desc: "食暖笠笠嘅博多牛腸鍋，順便睇博多站前聖誕燈飾。" }
        ]
      },
      {
        day: 2, date: "12/06", wk: "SUN", color: "#216869",
        title: "呼子朝市 · 糸島海岸 · 伊都菜彩",
        meta: "趁日照先睇海 · 伊都菜彩調至尾站",
        stay: "住 博多 (2/3)",
        stops: [
          { time: "08:30", name: "薬院出發往呼子", lat: 33.5785, lng: 130.4060, desc: "福岡都市高速 → 西九州道 → 唐津（車程約 1 小時 15 分），提早出發避開假日排隊。" },
          { time: "09:45", name: "呼子朝市 ＋ 河太郎/いか本家活魷魚午餐", lat: 33.5414, lng: 129.8922, mapcode: "521 638 063*82", desc: "先抽活魷魚整理券，再行全平路呼子朝市。活魷魚店建議要求一樓平層座位。" },
          { time: "13:50", name: "桜井二見ヶ浦（夫婦岩白色鳥居）", lat: 33.6406, lng: 130.1932, mapcode: "224 762 496*55", desc: "停車場行 2 分鐘即達，全程平坦，趁陽光正好影海景。" },
          { time: "14:40", name: "櫻井神社", lat: 33.6197, lng: 130.2038, mapcode: "224 673 744*22", desc: "車程 10 分鐘，境內平坦有樹蔭同長椅。" },
          { time: "15:25", name: "UOVO 糸島", lat: 33.6352, lng: 130.1815, mapcode: "224 731 582*11", desc: "趁 17:10 日落前坐 Terrace 睇海，食天上卵布甸、軟雪糕配咖啡。" },
          { time: "16:40", name: "JA糸島產直市場 伊都菜彩", lat: 33.5625, lng: 130.2233, mapcode: "224 527 408*33", desc: "營業至 18:00。尾站買糸島士多啤梨、明太子及特產，買完直接返酒店入雪櫃！" }
        ]
      },
      {
        day: 3, date: "12/07", wk: "MON", color: "#5c6b73",
        title: "福岡市內紅葉 · 天神慢遊",
        meta: "市內唔揸車搭的士 · 最輕鬆",
        stay: "住 博多 (3/3)",
        stops: [
          { time: "09:30", name: "舞鶴公園・大濠公園（紅葉）", lat: 33.5861, lng: 130.3764, mapcode: "13 316 534*14", desc: "將車泊喺薬院唔郁，4 人搭的士過來。全平路、長椅多、有洗手間；行攰可入大濠公園日本庭園或湖邊咖啡店坐低。" },
          { time: "12:00", name: "Full Full 明太子麵包 ＋ 天神／中洲午餐", lat: 33.5900, lng: 130.4017, desc: "順路買 Full Full 明太子法國麵包；午餐建議博多水炊雞或鰻魚飯，長者好啱食。" },
          { time: "14:00", name: "櫛田神社 ＋ 川端通商店街", lat: 33.5931, lng: 130.4107, desc: "全平路、有瓦遮頭唔怕凍，老福岡味道；商店街多長椅同茶室，行攰隨時坐。" },
          { time: "16:00", name: "二選一：天神地下街／大丸 或 LaLaport 福岡（1:1 高達）", lat: 33.5915, lng: 130.3989, mapcode: "13 318 677*00", desc: "輕鬆行街版：天神地下街／大丸買手信；影相版：搭的士去 LaLaport 睇 1:1 實物大高達（全室內暖氣＋大型超市）。" },
          { time: "18:30", name: "薬院／天神晚餐", lat: 33.5817, lng: 130.4028, desc: "燒肉、壽司或鍋物，食完行返酒店休息。" }
        ]
      },
      {
        day: 4, date: "12/08", wk: "TUE", color: "#7b4b94",
        title: "博多 → 太宰府 → 日田豆田町 → 由布院",
        meta: "移動日 · 順路慢遊",
        stay: "住 由布院 (1/2)",
        stops: [
          { time: "09:00", name: "薬院退房 → 09:30 太宰府天満宮", lat: 33.5215, lng: 130.5349, mapcode: "55 364 114*55", desc: "境內平坦、免費借輪椅、無障礙參拜路線，必食熱辣辣梅枝餅。" },
          { time: "11:45", name: "日田豆田町老街 ＋ 午餐", lat: 33.3292, lng: 130.9355, mapcode: "202 889 452*66", desc: "九州小京都平坦老街，中途休息食日田炒麵或鰻魚飯。" },
          { time: "15:15", name: "金鱗湖温泉宿 響（一棟貸・素泊）", lat: 33.2665, lng: 131.3695, mapcode: "269 359 551*44", desc: "免費 1 車位、私人源泉風呂。如大分道有冬胎規制，由日田改行國道 210 號入由布院。" }
        ]
      },
      {
        day: 5, date: "12/09", wk: "WED", color: "#d17a22",
        title: "金鱗湖晨霧 · 別府海地獄 · 啓修庵",
        meta: "由布院慢活 · 已訂晚餐",
        stay: "住 由布院 (2/2)",
        stops: [
          { time: "07:30", name: "金鱗湖晨霧", lat: 33.2666, lng: 131.3696, mapcode: "269 359 582*12", desc: "民宿行 1 分鐘即達湖邊，睇完冬季晨霧返屋企食早餐、再浸晨湯。" },
          { time: "09:30", name: "九州自然動物園 African Safari", lat: 33.3540, lng: 131.4114, desc: "由布院揸車約 30–35 分鐘。坐園內 Jungle Bus 或直接揸 8 人車入野生動物區，全程坐喺車入面，長者唔使行路。玩約 2.5 小時。", note: "⚠️ 動物園喺安心院一帶海拔較高：12/9 朝早若落雪或路面結冰就果斷跳過，改留別府市區＋由布院慢遊。" },
          { time: "12:45", name: "別府市區午餐", lat: 33.2795, lng: 131.4910, desc: "地獄蒸料理或迴轉壽司，坐低食、唔趕。" },
          { time: "14:15", name: "別府地獄（海地獄＋灶地獄）", lat: 33.3156, lng: 131.4694, mapcode: "46 521 486*17", desc: "精選海地獄＋灶地獄兩個平坦園區，輕鬆行逛。氣溫低時避開狹霧台山路。" },
          { time: "16:30", name: "湯之坪街道 或 返「響」浸溫泉", lat: 33.2665, lng: 131.3695, desc: "返由布院行湯之坪街道買手信，或者早啲返民宿浸私人源泉風呂抖抖，19:00 先出去食飯。" },
          { time: "19:00", name: "晚餐：七輪炭火焼 啓修庵", lat: 33.2669, lng: 131.3676, mapcode: "269 359 428*74", desc: "由「響」步行幾分鐘即達！主打大分冠地雞、豐後牛七輪炭火燒。", note: "✅ 已預約 #SE8880144｜4名禁煙桌椅席｜0977-76-8533｜大分県由布市湯布院町川上1542-1", booked: true }
        ]
      },
      {
        day: 6, date: "12/10", wk: "THU", color: "#2d6a4f",
        title: "由布院 → 小倉城 · 皿倉山夜景",
        meta: "東九州道北上 · 約 1 小時 45 分",
        stay: "住 小倉 (1/2)",
        stops: [
          { time: "09:00", name: "由布院出發往小倉", lat: 33.2665, lng: 131.3695, desc: "經東九州道北上（若受天氣影響，改行國道 210 號落大分市再北上）。" },
          { time: "11:30", name: "小倉城・小倉城庭園・旦過市場", lat: 33.88458, lng: 130.87505, mapcode: "16 502 682*33", desc: "市區平路為主。小倉城庭園好平坦，有日式茶室可以坐低飲抹茶睇景；旦過市場輕鬆午餐。" },
        { time: "16:00", name: "Check-in：Kitakyushu 旅居（黄金 1-3-14）", lat: 33.87112, lng: 130.87924, mapcode: "16 472 520*44", desc: "Airbnb（Host Ushamy），4 名成人。放低行李、抖一抖再出動。", note: "✅ 已訂：12/10 16:00 入住 → 12/12 10:00 退房｜MapCode 16 472 520*44", booked: true },
          { time: "17:15", name: "皿倉山纜車夜景", lat: 33.8548, lng: 130.8065, mapcode: "16 439 455*11", desc: "Check-in 放好行李後出發。搭登山纜車＋斜坡車直上山頂，免行樓梯睇新日本三大夜景。" }
        ]
      },
      {
        day: 7, date: "12/11", wk: "FRI", color: "#1d4e89",
        title: "下關唐戶市場（週五限定）· 門司港",
        meta: "關門海峽一日遊",
        stay: "住 小倉 (2/2)",
        stops: [
          { time: "09:15", name: "小倉出發往關門海峽", lat: 33.8867, lng: 130.8825, desc: "經關門隧道或關門橋過海至山口縣下關（車程約 35 分鐘）。" },
          { time: "10:00", name: "下關唐戶市場（週五限定屋台）", lat: 33.9562, lng: 130.9464, mapcode: "16 717 175*55", desc: "活きいき馬関街 10:00 開市！即買即食河豚刺身、大拖羅壽司、海膽丼，全平路。" },
          { time: "11:15", name: "赤間神宮", lat: 33.9597, lng: 130.9487, desc: "唐戶市場隔離，行過去就到。平坦境內，睇紅白神宮建築同關門海峽景。" },
        { time: "12:00", name: "關門海峽海底人行隧道（本州 → 九州）", lat: 33.9653, lng: 130.9567, desc: "搭電梯落去、全平路行約 15 分鐘，可以由本州行返九州，長者通常覺得好新奇。", note: "免費；隧道內較涼，記得著夠衫。" },
        { time: "14:30", name: "門司港懷舊區", lat: 33.9461, lng: 130.9628, mapcode: "16 687 694*22", desc: "平坦海濱步道影復古建築、藍翼門司吊橋，坐低食燒咖哩飲下午茶。" }
        ]
      },
      {
        day: 8, date: "12/12", wk: "SAT", color: "#6d597a",
        title: "小倉 → 福岡機場還車 → 返香港",
        meta: "提早 45 分鐘出發 · 輕鬆唔趕機",
        stay: "回程返家",
        stops: [
          { time: "09:00", name: "小倉旅居退房出發往福岡機場", lat: 33.87112, lng: 130.87924, mapcode: "16 472 520*44", desc: "09:00 退房上車（旅居 10:00 前退房，早少少走冇問題）。九州自動車道南下約 75–80 km，預留充裕緩衝應對週六車流。", note: "✅ 退房 12/12 10:00 前｜貴重物品、充電線、ETC 卡記得齊" },
          { time: "10:15", name: "機場附近入滿油 → 10:30 Budget 還車", lat: 33.5916, lng: 130.4408, mapcode: "13 295 628*22", desc: "加滿 Regular 保留收據，交回車輛及 ETC 卡，搭免費接駁車去國際線。" },
          { time: "11:00", name: "福岡機場報到（13:45 HB309 返香港）", lat: 33.5859, lng: 130.4507, mapcode: "13 295 369*63", desc: "提早超過 2.5 小時到場，從容托運行李買手信，16:50 抵達香港。" }
        ]
      }
    ];

    // ==========================================
    // 3. SVG MAP PROJECTION, ZOOM, PAN & RENDER
    // ==========================================
    const LON_MIN = 129.75, LON_MAX = 131.65;
    const LAT_MIN = 33.15, LAT_MAX = 34.05;
    const SVG_W = 1000, SVG_H = 560;

    function project(lat, lng) {
      const x = ((lng - LON_MIN) / (LON_MAX - LON_MIN)) * SVG_W;
      const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * SVG_H;
      return { x, y };
    }

    const svgEl = document.getElementById('kyushu-svg');
    let vb = { x: 0, y: 0, w: SVG_W, h: SVG_H };
    let animFrame = null;

    function applyViewBox() {
      svgEl.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    }

    function animateViewBox(target, duration = 360) {
      if (animFrame) cancelAnimationFrame(animFrame);
      const start = { ...vb };
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / duration);
        const ease = 1 - Math.pow(1 - p, 3);
        vb.x = start.x + (target.x - start.x) * ease;
        vb.y = start.y + (target.y - start.y) * ease;
        vb.w = start.w + (target.w - start.w) * ease;
        vb.h = start.h + (target.h - start.h) * ease;
        applyViewBox();
        if (p < 1) animFrame = requestAnimationFrame(step);
      }
      animFrame = requestAnimationFrame(step);
    }

    window.zoomMap = function(factor) {
      const newW = Math.max(160, Math.min(SVG_W, vb.w * factor));
      const newH = newW * (SVG_H / SVG_W);
      const cx = vb.x + vb.w / 2;
      const cy = vb.y + vb.h / 2;
      animateViewBox({
        x: Math.max(-100, Math.min(SVG_W - newW + 100, cx - newW / 2)),
        y: Math.max(-80, Math.min(SVG_H - newH + 80, cy - newH / 2)),
        w: newW,
        h: newH
      }, 220);
    };

    window.resetMapView = function() {
      animateViewBox({ x: 0, y: 0, w: SVG_W, h: SVG_H }, 320);
    };

    function fitPoints(points) {
      if (!points.length) { resetMapView(); return; }
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      points.forEach(p => {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      });
      const pad = 75;
      let bw = Math.max(240, (maxX - minX) + pad * 2);
      let bh = Math.max(135, (maxY - minY) + pad * 2);
      const ratio = SVG_W / SVG_H;
      if (bw / bh > ratio) bh = bw / ratio;
      else bw = bh * ratio;
      if (bw > SVG_W) { bw = SVG_W; bh = SVG_H; }
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      animateViewBox({
        x: Math.max(-40, Math.min(SVG_W - bw + 40, cx - bw / 2)),
        y: Math.max(-30, Math.min(SVG_H - bh + 30, cy - bh / 2)),
        w: bw,
        h: bh
      });
    }

    // Drag Panning (Mouse & Touch)
    let isDragging = false, dragStart = null, vbStart = null;
    svgEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.map-pin')) return;
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
      vbStart = { ...vb };
      svgEl.setPointerCapture(e.pointerId);
    });
    svgEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const rect = svgEl.getBoundingClientRect();
      const dx = (e.clientX - dragStart.x) * (vbStart.w / rect.width);
      const dy = (e.clientY - dragStart.y) * (vbStart.h / rect.height);
      vb.x = Math.max(-150, Math.min(SVG_W - vb.w + 150, vbStart.x - dx));
      vb.y = Math.max(-100, Math.min(SVG_H - vb.h + 100, vbStart.y - dy));
      applyViewBox();
    });
    svgEl.addEventListener('pointerup', () => { isDragging = false; });
    svgEl.addEventListener('pointercancel', () => { isDragging = false; });

    let activeDay = 'all';

    function renderSvgMap() {
      const routesG = document.getElementById('svg-routes');
      const pinsG = document.getElementById('svg-pins');
      const days = activeDay === 'all' ? tripData : tripData.filter(d => d.day === activeDay);

      let routesHtml = '';
      let pinsHtml = '';
      const allPts = [];

      days.forEach(d => {
        const pts = d.stops.map(s => project(s.lat, s.lng));
        pts.forEach(p => allPts.push(p));

        if (pts.length > 1) {
          const ptsStr = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          routesHtml += `<polyline class="route-line" points="${ptsStr}" stroke="${d.color}" stroke-width="3.2" opacity="0.88" />`;
        }

        d.stops.forEach((s, idx) => {
          const p = pts[idx];
          // Slight offset if multiple pins share identical coords
          const jitterX = (d.day % 3 - 1) * (activeDay === 'all' ? 4 : 0);
          const jitterY = (idx % 2 === 0 ? -2 : 2) * (activeDay === 'all' ? 1.5 : 0);
          const px = p.x + jitterX;
          const py = p.y + jitterY;
          pinsHtml += `
            <g class="map-pin" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})" onclick="openStopInfo(${d.day}, ${idx})">
              <circle class="pin-bg" r="12" fill="${d.color}" stroke="#ffffff" stroke-width="2.5" filter="url(#pinShadow)" />
              <text y="3.8" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" pointer-events="none">D${d.day}</text>
            </g>
          `;
        });
      });

      routesG.innerHTML = routesHtml;
      pinsG.innerHTML = pinsHtml;

      if (activeDay === 'all') resetMapView();
      else fitPoints(allPts);
    }

    window.openStopInfo = function(dayNum, stopIdx) {
      const d = tripData.find(x => x.day === dayNum);
      if (!d || !d.stops[stopIdx]) return;
      const s = d.stops[stopIdx];
      const card = document.getElementById('map-info-card');
      const badge = document.getElementById('mic-badge');
      badge.textContent = `Day ${d.day} (${d.date}) · ${s.time}`;
      badge.style.background = d.color;
      document.getElementById('mic-title').textContent = s.name;
      document.getElementById('mic-desc').textContent = s.desc;

      const gmapUrl = `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`;
      let btns = `<a class="btn-sm btn-teal" href="${gmapUrl}" target="_blank" rel="noopener noreferrer">🗺️ Google Maps 導航</a>`;
      if (s.mapcode) {
        btns += `<button class="btn-sm btn-mono" onclick="copyText('${s.mapcode}')">📋 ${s.mapcode}</button>`;
      }
      document.getElementById('mic-actions').innerHTML = btns;
      card.classList.add('open');
    };

    window.closeMapInfo = function() {
      document.getElementById('map-info-card').classList.remove('open');
    };

    window.focusStop = function(dayNum, stopIdx) {
      const d = tripData.find(x => x.day === dayNum);
      if (!d || !d.stops[stopIdx]) return;
      const s = d.stops[stopIdx];
      if (activeDay !== 'all' && activeDay !== dayNum) {
        selectDay(dayNum);
      }
      document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
      const p = project(s.lat, s.lng);
      const w = 320, h = w * (SVG_H / SVG_W);
      animateViewBox({
        x: Math.max(-40, Math.min(SVG_W - w + 40, p.x - w / 2)),
        y: Math.max(-30, Math.min(SVG_H - h + 30, p.y - h / 2)),
        w, h
      }, 360);
      openStopInfo(dayNum, stopIdx);
    };

    // ==========================================
    // 4. HELPERS (Toast, Clipboard, Google Maps)
    // ==========================================
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }

    window.copyText = function(text) {
      const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast(`✅ 已複製 MapCode：${text}`); }
        catch (e) { showToast(`MapCode：${text}`); }
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(`✅ 已複製 MapCode：${text}`)).catch(fallback);
      } else {
        fallback();
      }
    };

    function dayRouteUrl(stops) {
      if (stops.length === 1) return `https://www.google.com/maps/search/?api=1&query=${stops[0].lat},${stops[0].lng}`;
      const origin = `${stops[0].lat},${stops[0].lng}`;
      const dest = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
      const wp = stops.slice(1, -1).map(s => `${s.lat},${s.lng}`).join('|');
      let u = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=driving`;
      if (wp) u += `&waypoints=${encodeURIComponent(wp)}`;
      return u;
    }

    // ==========================================
    // 5. RENDER FILTERS, ITINERARY & MAPCODES
    // ==========================================
    function renderFilters() {
      const bar = document.getElementById('filter-bar');
      bar.innerHTML = `<button class="pill-btn ${activeDay === 'all' ? 'active' : ''}" onclick="selectDay('all')">全部 8 日環線</button>` +
        tripData.map(d => `
          <button class="pill-btn ${activeDay === d.day ? 'active' : ''}" onclick="selectDay(${d.day})">
            <span class="dot" style="background:${d.color}"></span>Day ${d.day} (${d.date})
          </button>
        `).join('');
    }

    function renderItinerary() {
      const list = document.getElementById('itinerary-list');
      const days = activeDay === 'all' ? tripData : tripData.filter(d => d.day === activeDay);
      const dsel = tripData.find(d => d.day === activeDay);
      const stateBar = activeDay === 'all' ? '' :
        `<div class="filter-state">👀 而家只顯示 Day ${dsel.day}（${dsel.date}）<button onclick="selectDay('all')">顯示全部 8 日</button></div>`;
      list.innerHTML = stateBar + days.map(d => `
        <article class="day-card">
          <div class="day-side" style="border-top:5px solid ${d.color}">
            <div>
              <div class="d-num">DAY ${d.day}</div>
              <div class="d-date">${d.date}</div>
              <div class="d-wk">${d.wk}</div>
            </div>
            <div class="d-stay">${d.stay}</div>
          </div>
          <div class="day-body">
            <div class="day-top">
              <div>
                <h3>${d.title}</h3>
                <span class="day-meta">${d.meta}</span>
              </div>
              <a class="btn-sm btn-teal no-print" href="${dayRouteUrl(d.stops)}" target="_blank" rel="noopener noreferrer">🗺️ 開啟當日 Google Maps 駕駛路線</a>
            </div>
            <ul class="timeline">
              ${d.stops.map((s, idx) => `
                <li class="stop-row">
                  <div class="stop-time">${s.time}</div>
                  <div>
                    <div class="stop-name">${s.name}</div>
                    <p class="stop-desc">${s.desc}</p>
                    ${s.note ? `<div class="stop-note ${s.booked ? 'booked' : ''}">${s.note}</div>` : ''}
                    <div class="btn-row no-print">
                      <button class="btn-sm btn-teal-soft" onclick="focusStop(${d.day}, ${idx})">📍 地圖定位</button>
                      <a class="btn-sm btn-accent-soft" href="https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}" target="_blank" rel="noopener noreferrer">🧭 Google Maps</a>
                      ${s.mapcode ? `<button class="btn-sm btn-mono" onclick="copyText('${s.mapcode}')">📋 複製 MapCode: ${s.mapcode}</button>` : ''}
                    </div>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>
        </article>
      `).join('');
    }

    function renderMapCodeTable() {
      const tbody = document.getElementById('mapcode-tbody');
      const rows = [];
      tripData.forEach(d => {
        d.stops.forEach(s => {
          if (s.mapcode) {
            rows.push(`
              <tr>
                <td><span class="mic-badge" style="background:${d.color};margin:0;">Day ${d.day}</span></td>
                <td><strong>${s.name}</strong></td>
                <td class="mc-code">${s.mapcode}</td>
                <td class="no-print" style="text-align:right;">
                  <button class="btn-sm btn-mono" onclick="copyText('${s.mapcode}')">📋 複製</button>
                </td>
              </tr>
            `);
          }
        });
      });
      tbody.innerHTML = rows.join('');
    }

    window.selectDay = function(day) {
      activeDay = day;
      closeMapInfo();
      renderFilters();
      renderItinerary();
      renderSvgMap();
    };

    // ==========================================
    // 6. POINT-AND-SHOW JAPANESE CARDS
    // ==========================================
    const jpCards = [
      { cat: "自駕加油", jp: "レギュラー、満タンでお願いします。返却用のレシートをください。", zh: "唔該幫我加滿 Regular（普通汽油），並俾張還車用收據我。" },
      { cat: "啓修庵預約", jp: "19時に予約している『kan chon in』です。4名です。予約番号：SE8880144", zh: "我係預約咗 19:00 嘅 kan chon in，4 位，預約編號 SE8880144。" },
      { cat: "長者座位", jp: "高齢者がおりますので、1階のテーブル席はありますか？", zh: "同行有長者，請問有一樓嘅一般桌椅座位嗎？" },
      { cat: "路況查詢", jp: "ノーマルタイヤですが、由布院への道は雪や凍結はありませんか？", zh: "我哋係普通胎（冇雪胎），請問去由布院條路有冇積雪或結冰？" },
      { cat: "泊車限高", jp: "車の高さは1.88mあります。駐車できますか？", zh: "架車高 1.88 米，請問泊唔泊到入去？" },
      { cat: "免稅與洗手間", jp: "免税（タックスフリー）はできますか？／お手洗いはどこですか？", zh: "請問有冇得辦理免稅？／請問洗手間喺邊度？" }
    ];

    function renderJpCards() {
      document.getElementById('jp-grid').innerHTML = jpCards.map((c, i) => `
        <button class="jp-card" onclick="openJpModal(${i})">
          <div>
            <span class="jp-cat">${c.cat}</span>
            <div class="jp-main">${c.jp}</div>
          </div>
          <div class="jp-sub">${c.zh}</div>
        </button>
      `).join('');
    }

    window.openJpModal = function(i) {
      const c = jpCards[i];
      document.getElementById('modal-cat').textContent = c.cat;
      document.getElementById('modal-jp').textContent = c.jp;
      document.getElementById('modal-zh').textContent = c.zh;
      document.getElementById('jp-modal').classList.add('open');
    };
    window.closeJpModal = function() {
      document.getElementById('jp-modal').classList.remove('open');
    };

    // ==========================================
    // 7. OFFLINE MEMO & SOUVENIR LIST
    // ==========================================
    const MEMO_KEY = 'fukuoka_trip_2612_memos_svg_v1';
    const defaultMemos = [
      { id: 1, cat: '餐廳', text: '訂 Day 4（12/8）由布院晚餐（由布まぶし 心 或 超市買和牛自煮）', done: false },
      { id: 2, cat: '泊車', text: '確認小倉酒店停車場限高（Serena 車高約 1.88m）', done: false },
      { id: 3, cat: '手信', text: '伊都菜彩買糸島士多啤梨＋明太子返酒店入雪櫃', done: false }
    ];
    let memos = [];
    let memoFilter = '全部';

    function initMemos() {
      try {
        const raw = safeStore.get(MEMO_KEY);
        memos = raw ? JSON.parse(raw) : [...defaultMemos];
      } catch (e) {
        memos = [...defaultMemos];
      }
      renderMemoFilters();
      renderMemos();
    }

    function saveMemos() {
      try { safeStore.set(MEMO_KEY, JSON.stringify(memos)); } catch (e) {}
    }

    function renderMemoFilters() {
      const cats = ['全部', '手信', '泊車', '餐廳', '其他'];
      document.getElementById('memo-filters').innerHTML = cats.map(c => `
        <button class="pill-btn ${memoFilter === c ? 'active' : ''}" onclick="setMemoFilter('${c}')">${c}</button>
      `).join('');
    }

    function renderMemos() {
      const list = document.getElementById('memo-list');
      const items = memoFilter === '全部' ? memos : memos.filter(m => m.cat === memoFilter);
      if (!items.length) {
        list.innerHTML = `<li style="text-align:center;color:var(--muted);padding:16px;font-size:13.5px;">暫時未有呢類記錄，喺上面輸入新增啦！</li>`;
        return;
      }
      list.innerHTML = items.map(m => `
        <li class="memo-item ${m.done ? 'done' : ''}">
          <label class="memo-label">
            <input type="checkbox" ${m.done ? 'checked' : ''} onchange="toggleMemo(${m.id})" />
            <span class="memo-tag">${m.cat}</span>
            <span class="memo-text">${m.text}</span>
          </label>
          <button class="memo-del" onclick="deleteMemo(${m.id})" title="刪除">🗑️</button>
        </li>
      `).join('');
    }

    window.addMemo = function() {
      const input = document.getElementById('memo-input');
      const cat = document.getElementById('memo-cat').value;
      const text = input.value.trim();
      if (!text) return;
      memos.unshift({ id: Date.now(), cat, text, done: false });
      input.value = '';
      saveMemos();
      renderMemos();
      showToast('✅ 已新增至備忘錄');
    };
    window.toggleMemo = function(id) {
      const m = memos.find(x => x.id === id);
      if (m) { m.done = !m.done; saveMemos(); renderMemos(); }
    };
    window.deleteMemo = function(id) {
      memos = memos.filter(x => x.id !== id);
      saveMemos();
      renderMemos();
    };
    window.setMemoFilter = function(cat) {
      memoFilter = cat;
      renderMemoFilters();
      renderMemos();
    };

    // ==========================================
    // 8. BOOTSTRAP
    // ==========================================
    renderFilters();
    renderItinerary();
    renderMapCodeTable();
    renderSvgMap();
    renderJpCards();
    initMemos();
  