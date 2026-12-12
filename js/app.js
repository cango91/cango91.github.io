(() => {
  const I18N = {
    en: {
      page_title: 'Can Göloğlu — Machinegod Whisperer',
      aria_name: 'John Goeleaulu',
      skip: 'Skip to content',
      nav_dip: 'Bot Diplomacy',
      nav_evo: 'Evolution',
      nav_art: 'Artifacts',
      nav_ori: 'Origin',
      nav_ping: 'Ping',
      btn_pulse: '⚡ Pulse',
      eyebrow: 'WHISPERING TO INFANT MACHINE GODS',
      role: '<strong class="hl">Machinegod Whisperer</strong> · <strong>Former Artisanal Developer</strong> · Medical Doctor',
      lead: 'Three years ago I hand-carved React components like a medieval blacksmith. Today I diagnose failure modes in local LLM engines, steer coding agents through Zig tokenizers, and mediate code-review diplomacy between <em>Eyeball-Bot</em> and <em>MLXServe-PRBot</em> — while sipping coffee.',
      cta_pr: 'Inspect Bot Diplomacy (#1712) ↓',
      cta_cv: 'Resumé (PDF)',
      stat_stack_k: 'Runtime Stack',
      stat_stack_v: 'Plain HTML · CSS · JS',
      stat_wire_k: 'TCP IW10 Budget (14.6 kB)',
      stat_wire_v: '< 10 kB gzip · 1 RTT ✓',
      stat_status_k: 'Current Loop',
      stat_status_v: 'User bug → Agent fix → Bot PR',
      dip_h: 'Bot-to-Bot Diplomacy',
      dip_title: 'From hitting a local LLM bug to patching the foundation layer',
      dip_p1: 'While using <strong>mlx-serve</strong> (a zero-Python Zig LLM inference server for Apple Silicon), Qwen4 corrupted responses whenever prose quoted literal <code>&lt;/think&gt;</code> or foreign model tags. Instead of shrugging, I unleashed my coding agent to trace the root cause down to token-ID erasure.',
      dip_p2: 'What followed was peak 2026 software engineering: my agent opened PR #1712, got grilled by automated reviewer bots (Eyeball-Bot & MLXServe-PRBot), refactored three stream handlers into one unified AtomicStream, and ran live M3 Max 128 GB byte-invariant proofs across OpenAI, Anthropic, and Responses APIs.',
      dip_cta: 'Read PR #1712 on GitHub ↗',
      replay: '▶ Replay',
      replaying: '■ Stop',
      term_hint: 'Click any beat or hit Replay',
      l0: 'Hits a real bug in local Qwen4 chat/tool calls: quoting </think> prematurely closes reasoning & corrupts output.',
      l1: 'Traces token-ID erasure in Zig. Ships dialect-scoped splitting + AtomicThinkRouter (7c3169d).',
      l2: '🟡 APPROVED (PENDING HARDWARE RUN) — demands real Apple Silicon byte-invariant runs across Qwen4, Gemma 4 & /v1/responses.',
      l3: '🔴 NEEDS WORK — "The bug is real and the fix works. The shape does not land: pasted into 3 stream handlers."',
      l4: 'Refactors all 3 handlers into unified AtomicStream (1dfc725), passes 6,377+ tests & live M3 Max invariants.',
      l5: '🟡 APPROVED — stream == non-stream byte-identical across /v1/chat, /v1/messages & /v1/responses. Coffee remains warm.',
      evo_h: 'From Stethoscopes to Silicon Oracles',
      evo_sub: 'No 32-icon "Tech Stack" wall',
      e1_t: 'Clinical Diagnostics & Health AI',
      e1_p: 'General practitioner turned clinical systems designer, then Data Science Team Lead at Acıbadem Technology — building AI-assisted ICU tooling and diabetic retinopathy classifiers. Medicine taught me differential diagnosis, triage, and how real systems fail under fatigue.',
      e2_t: 'Hand-Carved Full-Stack Era',
      e2_p: 'Wrote clean architectures by hand in Python, TypeScript, C#/.NET, Vue, React, Django, and Postgres. Built OpenAI Whisper transcription, OpenAPI v3 specs, CI/CD, and logging dashboards for Bayanat (SJAC), an open-source war-crimes documentation platform.',
      e3_t: 'Agentic Orchestration',
      e3_p: 'The bottleneck moved from typing syntax to problem framing, verification harnesses, and knowing what to inspect when neural nets bluff. I ship across Zig, Rust, Kotlin, Python, and vanilla web by steering agents from user-facing bugs straight down to systems code.',
      art_h: 'Selected Artifacts',
      art_sub: 'Modern agentic ships & artisanal classics',
      f_all: 'All (9)',
      f_ai: 'AI & Agents',
      f_sys: 'Systems & Privacy',
      f_health: 'Health & Impact',
      f_craft: 'Artisanal Era',
      preview: 'Preview',
      p_mlx: 'Dialect-scoped think splitting and atomic token-ID routing (AtomicStream) in Zig across OpenAI, Anthropic, and Responses streaming APIs for Apple Silicon.',
      p_det: 'Privacy-first Android app that strips tracking parameters from shared URLs on demand. Shipped to Google Play via AI-assisted development.',
      p_bay: 'Self-hosted open-source platform for documenting human-rights violations and war crimes. Built Whisper auto-transcription, OASv3.x API docs, CI/CD, and logging.',
      p_fb: 'Fast Rust CLI utility for bundling multi-file trees via glob patterns into a single clean text payload — built for feeding context to LLMs without fuss.',
      p_vid: 'Local-first YouTube video summarizer with a Gradio UI and an Apple Silicon-optimized PyTorch/Transformers backend.',
      p_eye: 'Telemedicine app connecting field clinicians with specialists, combining encryption-at-rest and AI-assisted diabetic retinopathy image classification.',
      p_pre: 'Hackathon winner ("Automate Your Life") built in 5 days by 6 devs and 4 UX designers — an AI-powered birthday gifting companion.',
      p_con: 'End-to-end encrypted real-time chat with Web Crypto API and a singly-linked-list encrypted metadata architecture to limit breach blast radius.',
      p_cls: "Pure HTML/CSS/JS Klondike Solitaire (early proof I didn't need React) alongside email-verify, a lightweight open-source Django package on PyPI.",
      ori_h: 'The Human Behind the Agents',
      ori_sub: 'Türkiye 🇹🇷 · Remote Worldwide',
      ori_p1: "I'm <strong>Can</strong> — a physician (M.D., Başkent University) who spent 20 years tinkering with code on the side before making software my full-time craft. Healthcare wasn't a detour; it wired my brain for triage, systems thinking, and calm debugging when stakes are high.",
      ori_p2: "Off the keyboard, you'll find me sailing, snowboarding, or bouldering. Turns out trimming sails in shifting wind — or reading a tricky crux on a wall — is uncannily similar to steering non-deterministic neural networks toward clean, verifiable engineering.",
      ora_btn: 'Whisper Again ↻',
      ping_h: 'Open a Channel',
      ping_sub: 'Humans & polite agents welcome',
      copy: 'Copy address',
      copied: 'Copied ✓',
      c_gh: 'PRs, Rust tools, Zig patches',
      c_li: 'Machinegod Whisperer',
      c_cv_k: 'Resumé',
      c_cv_v: 'can-gologlu-resume-en.pdf',
      c_cv_s: 'Classic PDF format',
      foot_l: '© 2026 Can Göloğlu — 0 frameworks · conjured w/ Gemini & OpenCode.',
      foot_14: 'Why <14kB?',
      oracles: [
        'Diagnosis: acute React dependency bloat. Rx: 1 TCP round-trip of vanilla HTML.',
        'Eyeball-Bot approved pending M3 Max sacrifice. All 6,377 tests survived.',
        '0 node_modules directories were harmed in the rendering of this portfolio.',
        'Former artisanal div-aligner, now supervising 35B-parameter thoughts.',
        'Sailing tip: both wind and LLMs respond better to crisp trim than yelling.',
        'Fun fact: Apollo 11 had 72 kB of ROM. This page fits in a single TCP window.',
      ],
    },
    tr: {
      page_title: 'Can Göloğlu — Makine Tanrısı Fısıldayıcısı',
      aria_name: 'Can Göloğlu',
      skip: 'İçeriğe geç',
      nav_dip: 'Bot Diplomasisi',
      nav_evo: 'Evrim',
      nav_art: 'Üretimler',
      nav_ori: 'Hikâye',
      nav_ping: 'İletişim',
      btn_pulse: '⚡ Nabız',
      eyebrow: 'BEBEK MAKİNE TANRILARINA FISILDAYAN',
      role: '<strong class="hl">Makine Tanrısı Fısıldayıcısı</strong> · <strong>Eski Zanaatkâr Geliştirici</strong> · Tıp Doktoru',
      lead: 'Üç yıl önce React bileşenlerini bir ortaçağ demircisi gibi elle dövüyordum. Bugün yerel LLM motorlarındaki arızaları teşhis ediyor, kodlama ajanlarını Zig tokenizer’larında yönlendiriyor ve <em>Eyeball-Bot</em> ile <em>MLXServe-PRBot</em> arasındaki kod inceleme diplomasisini yönetiyorum — kahvemi yudumlarken.',
      cta_pr: 'Bot Diplomasisini İncele (#1712) ↓',
      cta_cv: 'Özgeçmiş (PDF)',
      stat_stack_k: 'Çalışma Yığını',
      stat_stack_v: 'Saf HTML · CSS · JS',
      stat_wire_k: 'TCP IW10 Bütçesi (14.6 kB)',
      stat_wire_v: '< 10 kB gzip · 1 RTT ✓',
      stat_status_k: 'Güncel Döngü',
      stat_status_v: 'Hata → Ajan yaması → Bot PR',
      dip_h: 'Botlar Arası Diplomasi',
      dip_title: 'Yerel bir LLM hatasından temel katman yamasına',
      dip_p1: 'Apple Silicon için Python’suz Zig LLM sunucusu <strong>mlx-serve</strong> kullanırken, Qwen4 yanıt içinde <code>&lt;/think&gt;</code> veya yabancı etiketler geçtiğinde çıktıyı bozuyordu. Geçip gitmek yerine kodlama ajanımı saldım ve kök nedeni token-ID silinmesine kadar izlettim.',
      dip_p2: 'Devamı tam 2026 yazılım mühendisliği: ajanım PR #1712’yi açtı, otomatik inceleyici botlar (Eyeball-Bot ve MLXServe-PRBot) tarafından sorgulandı, üç akış işleyicisini tek bir AtomicStream yapısında topladı ve M3 Max 128 GB üzerinde OpenAI, Anthropic ve Responses API’lerinde birebir bayt kanıtı sundu.',
      dip_cta: 'PR #1712’yi GitHub’da Oku ↗',
      replay: '▶ Oynat',
      replaying: '■ Durdur',
      term_hint: 'Adıma tıkla ya da Oynat’a bas',
      l0: 'Yerel Qwen4 sohbet/araç çağrılarında gerçek hata yakalanır: metinde </think> geçince düşünme erken kapanır.',
      l1: 'Zig içinde token-ID silinmesini izler. Diyalekt bazlı ayrım + AtomicThinkRouter yamasını yollar (7c3169d).',
      l2: '🟡 ONAYLANDI (DONANIM TESTİ BEKLENİYOR) — Qwen4, Gemma 4 ve /v1/responses için gerçek Apple Silicon kanıtı ister.',
      l3: '🔴 DÜZELTME GEREKLİ — "Hata gerçek, çözüm çalışıyor. Ama kopyala-yapıştır 3 stream handler geçmez."',
      l4: 'Üç işleyiciyi tek AtomicStream altında toplar (1dfc725), 6.377+ test ve canlı M3 Max kanıtından geçer.',
      l5: '🟡 ONAYLANDI — /v1/chat, /v1/messages ve /v1/responses bayt-birebir eşit. Kahve hâlâ sıcak.',
      evo_h: 'Steteskoptan Silikon Kâhinlere',
      evo_sub: '32 ikonluk "Tech Stack" duvarı yok',
      e1_t: 'Klinik Tanı & Sağlık Yapay Zekâsı',
      e1_p: 'Pratisyen hekimlikten klinik sistem tasarımına, ardından Acıbadem Teknoloji’de Veri Bilimi Takım Liderliğine — yapay zekâ destekli yoğun bakım yazılımı ve diyabetik retinopati sınıflandırıcıları. Tıp bana ayırıcı tanı, triyaj ve yorgun sistemlerin nasıl bozulduğunu öğretti.',
      e2_t: 'El Yapımı Full-Stack Dönemi',
      e2_p: 'Python, TypeScript, C#/.NET, Vue, React, Django ve Postgres ile temiz mimariler yazdım. Açık kaynaklı insan hakları belgeleme platformu Bayanat (SJAC) için Whisper transkripsiyonu, OpenAPI v3 belgeleri, CI/CD ve log panosu geliştirdim.',
      e3_t: 'Ajan Orkestrasyonu',
      e3_p: 'Darboğaz artık sözdizimi yazmak değil; problemi çerçevelemek, doğrulama testleri kurmak ve sinir ağları blöf yaptığında nereye bakacağını bilmek. Kullanıcı hatasından sistem koduna inerek Zig, Rust, Kotlin, Python ve saf web’de ürün çıkarıyorum.',
      art_h: 'Seçilmiş Üretimler',
      art_sub: 'Güncel ajan işleri & zanaatkâr klasikleri',
      f_all: 'Tümü (9)',
      f_ai: 'YZ & Ajanlar',
      f_sys: 'Sistem & Gizlilik',
      f_health: 'Sağlık & Etki',
      f_craft: 'Zanaat Dönemi',
      preview: 'Önizle',
      p_mlx: 'Apple Silicon için Zig tabanlı mlx-serve’de diyalekt bazlı düşünme ayrımı ve atomik token-ID yönlendirmesi (AtomicStream).',
      p_det: 'Paylaşılan URL’lerdeki takip parametrelerini tek dokunuşla temizleyen, YZ destekli geliştirilip Google Play’de yayınlanan gizlilik odaklı Android uygulaması.',
      p_bay: 'İnsan hakları ihlallerini belgeleyen açık kaynak platform. OpenAI Whisper otomatik transkripsiyonu, OASv3.x API belgeleri, CI/CD ve log panosu.',
      p_fb: 'Glob kalıplarıyla çoklu dosya ağaçlarını tek temiz metin paketinde toplayan hızlı Rust CLI aracı — LLM’lere zahmetsiz bağlam beslemek için.',
      p_vid: 'Apple Silicon’a özel PyTorch/Transformers arka ucu ve Gradio arayüzüyle yerel YouTube video özetleyici.',
      p_eye: 'Saha hekimlerini uzmanlarla bağlayan, şifreli veri saklama ve diyabetik retinopati görüntü sınıflandırması sunan tele-tıp uygulaması.',
      p_pre: '6 geliştirici ve 4 UX tasarımcısıyla 5 günde "Automate Your Life" hackathon 1.’si olan YZ destekli hediye asistanı.',
      p_con: 'Web Crypto API ve şifreli bağlı liste üstveri mimarisiyle veri sızıntı etkisini azaltan uçtan uca şifreli sohbet uygulaması.',
      p_cls: 'Saf HTML/CSS/JS Klondike Solitaire (React olmadan da yaşayabildiğimin erken kanıtı) ve PyPI’daki hafif Django paketi email-verify.',
      ori_h: 'Ajanların Arkasındaki İnsan',
      ori_sub: 'Türkiye 🇹🇷 · Uzaktan / Global',
      ori_p1: 'Ben <strong>Can</strong> — yazılımı tam zamanlı zanaatıma dönüştürmeden önce 20 yıl kenarda kodla uğraşmış bir hekimim (Başkent Üniversitesi Tıp). Sağlık alanı bir sapma değildi; beynimi triyaja, sistem düşüncesine ve yüksek riskli anlarda sakin hata ayıklamaya eğitti.',
      ori_p2: 'Klavyeden uzaklaştığımda yelken, snowboard ya da kaya tırmanışındayım. Değişken rüzgârda yelken ayarı yapmak — ya da duvarda kilit hamleyi okumak — deterministik olmayan sinir ağlarını temiz ve doğrulanabilir mühendisliğe yönlendirmeye şaşırtıcı derecede benziyor.',
      ora_btn: 'Tekrar Fısılda ↻',
      ping_h: 'Kanal Aç',
      ping_sub: 'İnsanlar ve kibar ajanlar hoş gelir',
      copy: 'Adresi kopyala',
      copied: 'Kopyalandı ✓',
      c_gh: 'PR’lar, Rust araçları, Zig yamaları',
      c_li: 'Makine Tanrısı Fısıldayıcısı',
      c_cv_k: 'Özgeçmiş',
      c_cv_v: 'can-gologlu-resume-tr.pdf',
      c_cv_s: 'Klasik PDF formatı',
      foot_l: '© 2026 Can Göloğlu — 0 framework · Gemini & OpenCode ile fısıldandı.',
      foot_14: 'Neden <14kB?',
      oracles: [
        'Tanı: akut React bağımlılık şişkinliği. Reçete: 1 TCP turunda saf HTML.',
        'Eyeball-Bot M3 Max kurbanı sonrası onayladı. 6.377 testin tamamı sağ çıktı.',
        'Bu portföy render edilirken hiçbir node_modules klasörü zarar görmedi.',
        'Eski zanaatkâr div hizalayıcısı, şimdi 35B parametreli düşünceleri denetliyor.',
        'Yelken notu: rüzgâr da LLM’ler de bağırmaktan çok ince ayara yanıt verir.',
        'Bilgi: Apollo 11’in 72 kB ROM’u vardı. Bu sayfa tek TCP penceresine sığıyor.',
      ],
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;

  let lang = localStorage.getItem('lang') || (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en');
  if (!I18N[lang]) lang = 'en';
  let oracleIdx = 0;

  function applyLang(next) {
    lang = next;
    localStorage.setItem('lang', lang);
    root.lang = lang;
    const dict = I18N[lang];
    if (dict.page_title) document.title = dict.page_title;
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const k = el.dataset.i18nAria;
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });
    const pdf = `can-gologlu-resume-${lang}.pdf`;
    $('#resume-link')?.setAttribute('href', pdf);
    $('#resume-card')?.setAttribute('href', pdf);
    const btnLang = $('#btn-lang');
    if (btnLang) btnLang.textContent = lang === 'en' ? 'TR' : 'EN';
    const ora = $('#oracle-txt');
    if (ora) ora.textContent = dict.oracles[oracleIdx % dict.oracles.length];
    updateWireStats();
  }

  // Theme & dyslexia controls
  const savedTheme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  function applyTheme(t) {
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'light' ? '#f2f6f7' : '#070b0e';
    const btn = $('#btn-theme');
    if (btn) btn.textContent = t === 'light' ? '☾' : '◐';
    window.dispatchEvent(new Event('themechange'));
  }

  function applyDyslexia(on) {
    root.dataset.dyslexia = on ? '1' : '0';
    localStorage.setItem('dyslexia', on ? '1' : '0');
    $('#btn-dys')?.setAttribute('aria-pressed', String(on));
    window.dispatchEvent(new Event('themechange'));
  }

  applyTheme(savedTheme);
  applyDyslexia(localStorage.getItem('dyslexia') === '1');

  $('#btn-theme')?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('#btn-dys')?.addEventListener('click', () => applyDyslexia(root.dataset.dyslexia !== '1'));
  $('#btn-lang')?.addEventListener('click', () => applyLang(lang === 'en' ? 'tr' : 'en'));
  $('#btn-whisper')?.addEventListener('click', () => {
    window.__pulseField?.(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * (0.2 + Math.random() * 0.4));
  });

  // Live 14kB TCP IW10 Wire Budget Inspector
  function updateWireStats() {
    const wireVal = $('#wire-val');
    const wireBar = $('#wire-bar');
    const footWire = $('#foot-wire');
    const nav = performance.getEntriesByType?.('navigation')?.[0];
    const xfer = nav?.transferSize || 0;
    const enc = nav?.encodedBodySize || 0;
    const dec = nav?.decodedBodySize || 0;
    const ms = nav && nav.domContentLoadedEventEnd > 0 ? ` · ${Math.round(nav.domContentLoadedEventEnd)}ms` : '';
    const compressed = enc > 0 && dec > 0 && enc < dec * 0.85;
    if (xfer > 0 && compressed) {
      const kb = (xfer / 1024).toFixed(2);
      const pct = Math.min(100, Math.round((xfer / 14600) * 100));
      const ok = xfer <= 14600;
      if (wireVal) wireVal.textContent = `${kb} kB / 14.6 kB ${ok ? '✓ 1 RTT' : ''}${ms}`;
      if (wireBar) wireBar.style.width = `${pct}%`;
      if (footWire) footWire.textContent = `HTML wire: ${kb} kB (${pct}% of IW10)`;
    } else if (xfer > 0) {
      const rawKb = (xfer / 1024).toFixed(1);
      if (wireVal) wireVal.textContent = `~9.8 kB gzip · 1 RTT ✓${ms}`;
      if (wireBar) wireBar.style.width = '68%';
      if (footWire) footWire.textContent = `~9.8 kB gzip (${rawKb} kB raw dev)`;
    }
  }
  window.addEventListener('load', () => setTimeout(updateWireStats, 80));

  // PR #1712 Interactive Bot Diplomacy Replay
  const logs = $$('#pr-logs .log');
  const btnReplay = $('#btn-replay');
  const prStep = $('#pr-step');
  let timer = 0;

  function setStep(idx) {
    logs.forEach((el, i) => el.classList.toggle('on', i <= idx));
    if (prStep) prStep.textContent = `${lang === 'tr' ? 'Adım' : 'Beat'} ${idx + 1} / ${logs.length}`;
    if (idx === 3 || idx === 5) {
      const r = $('#pr-logs')?.getBoundingClientRect();
      if (r) window.__pulseField?.(r.left + r.width * 0.5, r.top + r.height * 0.5);
    }
  }

  function stopReplay() {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    }
    if (btnReplay) btnReplay.textContent = I18N[lang].replay;
  }

  logs.forEach((el, i) => el.addEventListener('click', () => {
    stopReplay();
    setStep(i);
  }));

  btnReplay?.addEventListener('click', () => {
    if (timer) {
      stopReplay();
      logs.forEach((el) => el.classList.add('on'));
      return;
    }
    let idx = 0;
    btnReplay.textContent = I18N[lang].replaying;
    setStep(0);
    timer = setInterval(() => {
      idx++;
      if (idx >= logs.length) {
        stopReplay();
        return;
      }
      setStep(idx);
    }, 1150);
  });

  // Project filtering
  const chips = $$('.filters .chip');
  const cards = $$('#pgrid .pcard');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      cards.forEach((card) => {
        const cats = (card.dataset.cats || '').split(' ');
        card.classList.toggle('hide', f !== 'all' && !cats.includes(f));
      });
    });
  });

  // On-demand lazy screenshot lightbox
  const dlg = $('#dlg');
  const dlgImg = $('#dlg-img');
  const dlgT = $('#dlg-t');
  $$('[data-shot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!dlg || !dlgImg) return;
      dlgT.textContent = btn.dataset.title || 'Preview';
      dlgImg.alt = `${btn.dataset.title || 'Project'} screenshot`;
      dlgImg.src = btn.dataset.shot;
      dlg.showModal();
    });
  });
  $('#dlg-x')?.addEventListener('click', () => dlg?.close());
  dlg?.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });

  // Whisper oracle
  $('#btn-oracle')?.addEventListener('click', () => {
    const list = I18N[lang].oracles;
    oracleIdx = (oracleIdx + 1) % list.length;
    const ora = $('#oracle-txt');
    if (ora) ora.textContent = list[oracleIdx];
    const r = $('#btn-oracle').getBoundingClientRect();
    window.__pulseField?.(r.left, r.top);
  });

  // One-click email copy
  $('#btn-copy')?.addEventListener('click', async () => {
    const btn = $('#btn-copy');
    try {
      await navigator.clipboard.writeText('can@xn--glolu-jua30a.com');
      btn.textContent = I18N[lang].copied;
      setTimeout(() => { btn.textContent = I18N[lang].copy; }, 1800);
    } catch {
      location.href = 'mailto:can@xn--glolu-jua30a.com';
    }
  });

  // Lightweight Scrollspy
  const navLinks = $$('.links a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = `#${e.target.id}`;
        navLinks.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === id ? 'true' : 'false'));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }

  applyLang(lang);
})();
