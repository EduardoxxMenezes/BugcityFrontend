// BugCity · Interface e regras locais
const React = window.CidadeLib.React;
const elemento = React.createElement;
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // Tela ou módulo · topics.js
  function validTopic({ kind = 0, topic, measurement: v, c }) {
    if (!topic && kind === 0) return true;
    if (!Number.isInteger(kind) || !options[kind]?.some(([name, category]) => topic === name && c === category))
      return false;
    if (kind !== 2) return true;
    return topic === "Temperatura" ? /^-?\d+(\.\d)?$/.test(String(v)) && Number(v) >= -90 && Number(v) <= 65 : choices[topic].includes(v);
  }
  function reading(r) {
    if (r.kind === 1) return "Coisa boa";
    if (r.kind !== 2) return "";
    return r.topic === "Temperatura" ? Number(r.measurement).toLocaleString("pt-BR") + " °C" : r.measurement;
  }
  var kinds, options, choices;
  var init_topics = __esm({
    "src/topics.js"() {
      kinds = ["Problema", "Coisa boa", "Medição"];
      options = [
        [
          ["Buraco na via", 0],
          ["Poste apagado", 1],
          ["Descarte irregular", 2],
          ["Árvore caída", 3],
          ["Alagamento", 4],
          ["Praça sem manutenção", 5],
          ["Obra na pista", 6],
          ["Vazamento de água", 7],
          ["Ciclovia bloqueada", 8],
          ["Trânsito intenso", 0],
          ["Lixo em bueiro", 2],
          ["Terreno abandonado", 2],
          ["Água parada", 4],
          ["Esgoto a céu aberto", 7],
          ["Pragas urbanas", 2],
          ["Rua sem sombra", 3],
          ["Ponto de ônibus sem cobertura", 0],
          ["Sala sem ventilação", 6],
          ["Exposição ao calor", 5],
          ["Córrego com lixo ou sedimentos", 2],
          ["Erosão após chuva", 0],
          ["Boca de lobo danificada", 0],
          ["Trinca em construção", 6],
          ["Encosta desprotegida", 3],
          ["Água na encosta", 7],
          ["Árvore ou poste em risco de queda", 3],
          ["Falta de água", 7],
          ["Nascente secando", 7],
          ["Vegetação seca", 3],
          ["Queimada ou fumaça", 3],
          ["Queima de lixo", 2],
          ["Poeira excessiva", 6],
          ["Corte de árvore", 3],
          ["Fio ou poste caído", 1],
          ["Falta de energia", 1],
          ["Destelhamento", 6]
        ],
        [
          ["Plantio de árvore", 3],
          ["Bebedouro funcionando", 7],
          ["Abrigo do calor", 5],
          ["Jardim de chuva", 5],
          ["Horta comunitária", 3],
          ["Mutirão de limpeza", 2]
        ],
        [
          ["Temperatura", 5],
          ["Nível da água na rua", 4],
          ["Intensidade da chuva", 4]
        ]
      ];
      choices = {
        "Nível da água na rua": [
          "Até o tornozelo",
          "Até o joelho",
          "Até a cintura ou mais"
        ],
        "Intensidade da chuva": [
          "Garoa",
          "Moderada",
          "Forte",
          "Muito forte com vento"
        ]
      };
    }
  });

  // Tela ou módulo · social.js
  function normalizeHandle(value) {
    return String(value ?? "").trim().replace(/^@/, "").toLowerCase();
  }
  function suggest(value) {
    return normalizeHandle(value).normalize("NFD").replace(/[^a-z0-9_]/g, "").slice(0, 20);
  }
  function handleFor(u) {
    return u.handle || (typeof u.id === "number" ? suggest(u.name) : "bc_" + u.id.slice(0, 8));
  }
  function handleError(raw) {
    const value = normalizeHandle(raw);
    if (!/^[a-z0-9_]{3,20}$/.test(value) || !/[a-z]/.test(value))
      return "Use de 3 a 20 caracteres, com pelo menos uma letra. Aceitamos a–z, números e _.";
    if (["bugcity", "bugie", "equipe6", "admin", "suporte"].includes(value) || /^bc_/.test(value))
      return "Este @ é reservado. Escolha outro.";
    return "";
  }
  var covers, follows, fieldsFor, labels;
  var init_social = __esm({
    "src/social.js"() {
      covers = [
        "parque",
        "paulista",
        "ibirapuera",
        "cover",
        "city",
        "b4"
      ];
      follows = (a, id) => a.following?.includes(id) ?? false;
      fieldsFor = (v) => ({
        name: v.name.trim(),
        bio: v.bio.trim(),
        pic: v.pic,
        cover: v.cover,
        handle: normalizeHandle(v.handle),
        city: (v.city || "").trim(),
        badge: v.badge ?? -1
      });
      labels = [
        "Bugie",
        "Brilho",
        "Bom humor",
        "Energia",
        "Pódio",
        "Presente",
        "Planeta",
        "Coração",
        "Natureza"
      ];
    }
  });

  // Tela ou módulo · geo.js
  function meters(a, b) {
    if (!validPoint(a) || !validPoint(b)) return Infinity;
    const rad = Math.PI / 180;
    const q = Math.sin((a[0] - b[0]) * rad / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((a[1] - b[1]) * rad / 2) ** 2;
    return Math.round(12742e3 * Math.asin(Math.min(1, Math.sqrt(q))));
  }
  function distance(m) {
    return m < 1e3 ? m + " m" : (m / 1e3).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km";
  }
  function locate() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation || !window.isSecureContext)
        return reject(
          Error(
            "A localização requer HTTPS ou localhost. Selecione o ponto no mapa."
          )
        );
      navigator.geolocation.getCurrentPosition(
        ({ coords: c }) => {
          const p = [c.latitude, c.longitude];
          if (!validPoint(p))
            return reject(
              Error("Localização fora da cobertura. Escolha o local no mapa.")
            );
          resolve({ p, accuracy: Math.round(c.accuracy) });
        },
        (err) => reject(
          Error(
            err.code === 1 ? "Localização bloqueada. Permita o acesso nas configurações ou marque o ponto no mapa." : "Sem sinal de localização. Tente novamente ou escolha um ponto no mapa."
          )
        ),
        { enableHighAccuracy: true, timeout: 12e3, maximumAge: 3e4 }
      );
    });
  }
  var center, spots, coords, validPoint, pointText;
  var init_geo = __esm({
    "src/geo.js"() {
      center = [-23.5856, -46.6601];
      spots = [
        "Av. Pedro Álvares Cabral",
        "Rua Bento de Andrade",
        "Rua Joinville",
        "Rua Lourenço Castanho",
        "Rua Prof. Filadelfo Azevedo",
        "Av. Quarto Centenário",
        "Túnel Takeharu Akagawa",
        "Av. 23 de Maio",
        "Parque Ibirapuera",
        "Rua França Pinto",
        "Rua Abílio Soares",
        "Praça Ayrton Senna"
      ];
      coords = [
        [-23.58219, -46.6574],
        [-23.58211, -46.6647],
        [-23.58201, -46.65039],
        [-23.58845, -46.66481],
        [-23.58758, -46.67155],
        [-23.59148, -46.65335],
        [-23.58302, -46.67026],
        [-23.58651, -46.65325],
        [-23.5897, -46.6574],
        [-23.58722, -46.64345],
        [-23.5773, -46.65179],
        [-23.58724, -46.66775]
      ];
      validPoint = (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) && Math.abs(p[0]) <= 85.0511 && Math.abs(p[1]) <= 180;
      pointText = (p) => p.map((n) => n.toFixed(5)).join(", ");
    }
  });

  // Tela ou módulo · model.js
  function initial(t) {
    const data = [
      ["Buraco na via", 0, 0, 12, 0, 2],
      ["Poste apagado", 1, 1, 34, 1, 1],
      ["Descarte irregular", 2, 2, 52, 2, 1],
      ["Árvore caída", 3, 3, 121, 3, 2],
      ["Rua alagada", 4, 4, 126, 4, 2],
      ["Banco danificado", 5, 0, 165, 5, 0],
      ["Obras na pista", 6, 5, 200, 7, 1],
      ["Hidrante vazando", 7, 6, 240, 8, 1],
      ["Ciclovia bloqueada", 8, 7, 280, 6, 1],
      ["Lixo no bueiro", 2, 0, 320, 2, 1],
      ["Lâmpada queimada", 1, 8, 390, 1, 0],
      ["Ipê plantado", 3, 11, 1600, 4, 0],
      ["Rampa reparada", 5, 9, 1700, 5, 0],
      ["Desvio temporário", 6, 10, 2600, 2, 1]
    ];
    return {
      t,
      users: names.map((name, id) => ({
        id,
        name,
        pic: "a" + id,
        handle: suggest(name),
        cover: ["parque", "paulista", "cover", "ibirapuera"][id % 4],
        badge: [2, 1, 3, 8, 0, 7, 6, 4, 5][id],
        city: "São Paulo, SP",
        joined: t - (id + 1) * 31 * day,
        following: [(id + 1) % 9, (id + 2) % 9, (id + 4) % 9],
        bio: id ? "Participante de São Paulo" : "Pequenas ações, grandes mudanças.",
        xp: [480, 320, 420, 180, 270, 580, 170, 210, 450][id],
        total: 860 - id * 22,
        points: [
          [35, 145, 490],
          [15, 105, 375],
          [50, 215, 420],
          [20, 85, 260],
          [60, 190, 730],
          [40, 260, 690],
          [25, 135, 330],
          [55, 160, 280],
          [10, 70, 225]
        ][id],
        events: [],
        likes: [],
        saved: [],
        alerts: [
          {
            text: "A missão Praças para todos já está disponível.",
            time: t - 36e5
          },
          { text: "Novas recompensas em São Paulo.", time: t - 72e5 }
        ]
      })),
      reports: data.map(([title, c, p, min, author, sev], i) => ({
        id: 1041 + i,
        title,
        c,
        p,
        author,
        sev,
        time: t - min * 6e4,
        demoPhoto: [0, 2, 3, 4, 5, 9, 11, 12].includes(i),
        photo: i === 9 ? "b3" : i === 11 ? "b5" : i === 12 ? "b4" : "r" + c,
        desc: [
          "Um buraco ocupa parte da faixa junto à entrada do parque.",
          "A luz do poste não acende ao anoitecer.",
          "Sacos de lixo estão bloqueando a passagem.",
          "Uma árvore bloqueia parte do caminho.",
          "Água acumulada na esquina após a chuva.",
          "As tábuas do banco estão soltas.",
          "A pista está parcialmente interditada.",
          "Há água correndo para a rua.",
          "Parte da ciclovia está bloqueada.",
          "Folhas e embalagens cobrem a grade junto à entrada do parque.",
          "O trecho está sem iluminação.",
          "Novo ipê na entrada da praça.",
          "A passagem voltou a ficar acessível.",
          "O desvio terminou."
        ][i],
        status: i === 11 ? "Permanente" : i === 12 ? "Resolvida" : i === 13 ? "Expirada" : "Confirmada",
        votes: [1, 2, 4, 5, 6, 7, 8].filter((x) => x !== author).slice(0, [5, 3, 2, 4, 3, 1, 3][i % 7]),
        log: []
      })),
      offers: [
        ["Café do Ipê", "10% de desconto", 100, 20, 0],
        ["Livraria Aurora", "15% de desconto", 300, 10, 1],
        ["Mercado Vizinhança", "R$ 5 de desconto", 200, 14, 2],
        ["Feira de Domingo", "12% de desconto", 120, 24, 3]
      ].map(([shop, title, cost, stock, pic], id) => ({
        shop,
        title,
        cost,
        stock,
        pic,
        id,
        until: t + 30 * day,
        terms: [
          "Em qualquer bebida preparada no balcão.",
          "Em livros nacionais selecionados.",
          "Em compras acima de R$ 40.",
          "Nas bancas participantes aos domingos."
        ][id]
      })),
      coupons: [],
      tickets: [],
      missions: [],
      reviews: []
    };
  }
  function similar(s, r, t) {
    return s.reports.find(
      (a) => isActive(a, t) && a.id !== r.id && meters(pos(a), pos(r)) <= 30 && (a.kind || 0) === (r.kind || 0) && (r.kind !== 2 || a.measurement === r.measurement) && a.c === r.c && normal(r.title) === normal(a.title)
    );
  }
  function start(t, k) {
    const offset = 3 * 36e5;
    const d = new Date(t - offset);
    d.setUTCHours(0, 0, 0, 0);
    if (k === 1) d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
    if (k === 2) d.setUTCDate(1);
    return +d + offset;
  }
  function score(s, u, k, t = Date.now()) {
    const st = start(t, k);
    return (s.t >= st ? u.points[k] : 0) + u.events.filter((a) => a.time >= st && a.xp > 0).reduce((n, a) => n + a.xp, 0);
  }
  function assess(s, id, t) {
    const times = s.reports.filter((r) => r.author === id && !r.seed && r.created).map((r) => r.time);
    const burst = times.filter((a) => t - a < 6e5).sort((a, b) => a - b);
    const today = times.filter((a) => a >= start(t, 0));
    const hist = Array.from(
      { length: 7 },
      (_, i) => times.filter(
        (a) => a < start(t, 0) - i * day && a >= start(t, 0) - (i + 1) * day
      ).length
    );
    const mean = hist.reduce((a, b) => a + b, 0) / 7;
    const sd = Math.sqrt(hist.reduce((a, b) => a + (b - mean) ** 2, 0) / 7);
    const anomaly = hist.some(Boolean) && today.length >= 3 && today.length > mean + 2 * Math.max(sd, 1);
    return {
      until: today.length >= 5 ? start(t, 0) + day : burst.length >= 3 ? burst[burst.length - 3] + 6e5 : 0,
      anomaly
    };
  }
  function apply(state, e) {
    const s = structuredClone(state), { type, id, user, time: t, data: v } = e, u = s.users.find((a) => a.id === user), r = s.reports.find((a) => a.id === v.id);
    const require2 = (c, m) => {
      if (!c) throw Error(m);
    };
    function alert(a, text) {
      a.alerts.unshift({ text, time: t });
    }
    function points(a, xp, why, token = id) {
      if (a.events.some((x) => x.token === token)) return;
      a.xp += xp;
      a.total += Math.max(0, xp);
      a.events.unshift({ time: t, xp, why, token });
      alert(a, why + " · " + (xp > 0 ? "+" : "") + xp + " XP");
    }
    const owner = r && s.users.find((a) => a.id === r.author);
    const log = (text) => r.log.unshift({ time: t, text });
    const review = (text, subject = user) => {
      s.reviews.unshift({ subject, id, text, time: t });
      alert(
        s.users.find((x) => x.id === subject),
        "Bugie · " + text
      );
    };
    if (type === "newUser") {
      require2(!s.users.some((a) => a.id === v.uid) && v.name.trim().length >= 2, "Confira os dados da conta.");
      s.users.push({
        ...initial(t).users[0],
        id: v.uid,
        name: v.name,
        xp: 0,
        total: 0,
        points: [0, 0, 0],
        bio: v.bio || "",
        cover: v.cover || "parque",
        badge: v.badge ?? -1,
        city: v.city || "",
        handle: v.handle,
        following: [],
        joined: t,
        pic: v.pic,
        business: v.business || null,
        private: !!v.business,
        alerts: []
      });
      return s;
    }
    require2(u, "Perfil não disponível.");
    switch (type) {
      case "publish":
      case "edit": {
        const edit = type === "edit";
        if (edit)
          require2(r && owner === u && isActive(r, t), "Apenas o autor pode editar um relato ativo.");
        else
          require2(!assess(s, user, t).until, "Aguarde o fim da pausa para publicar.");
        require2(v.title.trim().length >= 4 && normal(v.title).length >= 3 && v.desc.trim().length >= 5 && pics[v.c] && v.chosen !== false && validPoint(pos(v)) && (!v.geo || v.place?.trim()), "Revise o título, a descrição e o local.");
        require2(validTopic(v), "Confira a categoria e o valor da medição.");
        require2(!similar(
          s,
          v,
          t
        ), "Este relato já existe no mesmo local. Confirme o registro existente.");
        const {
          title,
          desc,
          c,
          p,
          sev,
          hours,
          photo,
          place,
          geo,
          fixed,
          kind,
          topic,
          measurement
        } = v;
        require2([0, 1, 2, 24, 168, void 0].includes(hours) && (!fixed || !hours), "Revise a validade.");
        const o = {
          title,
          desc,
          c,
          p,
          sev,
          hours,
          photo,
          place,
          geo,
          fixed,
          kind,
          topic,
          measurement,
          expire: v.hours ? t + v.hours * 36e5 : null
        };
        if (edit) {
          if (r.c !== v.c || key(r) !== key(v) || r.topic !== v.topic || r.measurement !== v.measurement || r.title !== v.title || r.desc !== v.desc) {
            r.votes = [];
            r.missing = [];
            delete r.lastVote;
            r.status = "Em análise";
            delete r.resolver;
          }
          delete r.geo;
          delete r.place;
          Object.assign(r, o);
          if (typeof r.author === "number") r.demoPhoto = !!v.demoPhoto;
          log("Relato atualizado pelo autor");
        } else {
          s.reports.unshift({
            ...o,
            id: Math.max(1e3, ...s.reports.map((a) => a.id)) + 1,
            time: t,
            author: user,
            created: true,
            status: v.fixed ? "Permanente" : "Em análise",
            votes: [],
            log: []
          });
          let risk = assess(s, user, t);
          if (risk.until || risk.anomaly)
            review(
              "Volume incomum de publicações. " + (risk.until ? "Pausa até " + new Date(risk.until).toLocaleString("pt-BR", {
                timeZone: "America/Sao_Paulo"
              }) + ". " : "") + "Você pode pedir revisão."
            );
        }
        break;
      }
      case "withdraw":
        require2(owner === u && isActive(r, t), "Ação indisponível");
        r.status = "Retirada";
        break;
      case "missing":
        require2(r && isActive(r, t) && owner !== u && !r.missing?.includes(user), "Observação indisponível.");
        r.votes = r.votes.filter((x) => x !== user);
        if (!r.votes.length) delete r.lastVote;
        (r.missing ??= []).push(user);
        if (r.resolver == null) r.status = "Em revisão";
        log("Não encontrado no local");
        alert(
          owner,
          "Uma pessoa não encontrou o registro " + r.title + ". Revise o local."
        );
        break;
      case "vote":
        require2(r && isActive(r, t) && owner !== u && !r.votes.includes(
          user
        ), "Só é possível confirmar uma vez e em relatos de outras pessoas.");
        r.votes.push(user);
        r.lastVote = t;
        r.missing = (r.missing || []).filter((x) => x !== user);
        log("Confirmação independente");
        points(u, 5, "Confirmação útil", "vote" + r.id);
        if (r.status === "Em análise" || r.status === "Em revisão" && r.missing.length === 0) {
          r.status = "Confirmada";
          const repeat = s.reports.some(
            (a) => a.id !== r.id && a.author === owner.id && a.c === r.c && (a.kind || 0) === (r.kind || 0) && a.topic === r.topic && meters(pos(a), pos(r)) <= 30 && isActive(a, t) && owner.events.some((e2) => e2.token === "ok" + a.id)
          );
          if (!repeat) points(owner, 20, "Relato aprovado", "ok" + r.id);
          else log("Sem XP extra por repetição em até 30 m");
        }
        break;
      case "resolve":
        require2(r && isActive(r, t) && r.resolver !== user, "Outra pessoa precisa validar a resolução.");
        if (r.resolver == null) {
          r.resolver = user;
          r.status = "Em verificação";
          log("Resolução sinalizada");
          alert(owner, "Resolução sinalizada em " + r.title);
        } else {
          r.status = "Resolvida";
          log("Resolução confirmada");
          points(
            s.users.find((a) => a.id === r.resolver),
            10,
            "Resolução validada",
            "resolved" + r.id
          );
          alert(owner, "Resolvida · " + r.title);
        }
        break;
      case "dispute":
        require2(r && r.resolver != null && r.resolver !== user && isActive(r, t), "Revisão indisponível");
        delete r.resolver;
        r.status = "Em revisão";
        log("Resolução contestada");
        review("Resolução contestada no relato #" + r.id, r.author);
        break;
      case "like":
      case "save": {
        const list = type === "like" ? u.likes : u.saved;
        if (list.includes(v.id)) list.splice(list.indexOf(v.id), 1);
        else {
          list.push(v.id);
          if (type === "like") points(u, 3, "Primeira curtida", "like");
        }
        break;
      }
      case "checkin":
        points(u, 2, "Check-in diário", "day" + start(t, 0));
        break;
      case "mission":
        require2(!s.missions.some(
          (x) => x.user === user || x.access === v.access
        ) && s.missions.length < 4, "Contribuição já recebida ou missão encerrada.");
        s.missions.push({ ...v, user });
        alert(u, "Participação registrada em Praças para todos.");
        break;
      case "redeem": {
        const a = s.offers.find((o) => o.id === v.id);
        require2(a && a.owner !== user && a.stock > 0 && a.until > t, "Oferta indisponível.");
        require2(u.xp >= a.cost && !s.coupons.some(
          (c) => c.user === user && c.offer === a.id
        ), "Saldo insuficiente ou cupom já resgatado.");
        a.stock--;
        points(u, -a.cost, a.shop);
        s.coupons.unshift({
          offer: a.id,
          user,
          code: id.slice(0, 8).toUpperCase(),
          time: t
        });
        break;
      }
      case "use": {
        const c = s.coupons.find((a) => a.code === v.code);
        require2(c && !c.used && s.offers.some(
          (a) => a.id === c.offer && a.until > t && a.pic === v.shop && (u.business ? a.owner === user : typeof user === "number" && a.owner == null)
        ), "Código inválido, expirado, de outra loja ou já utilizado.");
        c.used = t;
        alert(
          s.users.find((a) => a.id === c.user),
          "Cupom " + c.code + " utilizado."
        );
        break;
      }
      case "offer":
        require2(u.business ? v.owner === user && v.shop === u.business.shop && v.pic === u.business.category : typeof user === "number" && v.owner == null, "Selecione o comércio responsável.");
        require2(v.cost > 0 && v.stock > 0 && v.until > t && Number.isInteger(v.stock) && Number.isInteger(v.cost) && v.title.trim(), "Revise o custo, o estoque e a validade.");
        s.offers.unshift({ ...v, id });
        break;
      case "ticket":
        s.tickets.unshift({ ...v, user, time: t, id });
        alert(u, "Protocolo recebido · " + id.slice(0, 6));
        break;
      case "reply": {
        require2(typeof user === "number", "Apenas na revisão de demonstração.");
        const a = [...s.tickets, ...s.reviews].find((a2) => a2.id === v.id);
        require2(a && !a.reply && v.reply.trim(), "Caso indisponível.");
        a.reply = v.reply;
        alert(
          s.users.find((x) => x.id === (a.user ?? a.subject)),
          "Equipe · " + v.reply
        );
        break;
      }
      case "read":
        u.read = t;
        break;
      case "follow": {
        const other = s.users.find((a) => a.id === v.id);
        require2(other && other !== u, "Perfil indisponível.");
        const list = u.following ??= [];
        if (list.includes(other.id)) list.splice(list.indexOf(other.id), 1);
        else {
          list.push(other.id);
          other.alerts.unshift({
            time: t,
            from: u.id,
            text: "@" + handleFor(u) + " começou a seguir você."
          });
        }
        break;
      }
      case "bookmark":
      case "heart":
      case "favorite": {
        const deal = type === "favorite";
        require2(deal ? s.offers.some((o) => o.id === v.id) : r && r.status !== "Retirada", "Item indisponível.");
        let list;
        if (deal) list = u.favorites ??= [];
        else if (type === "bookmark") list = u.bookmarks ??= [];
        else list = r.hearts ??= [];
        const value = type === "heart" ? user : v.id;
        if (list.includes(value)) list.splice(list.indexOf(value), 1);
        else list.unshift(value);
        break;
      }
      case "comment": {
        require2(r && r.status !== "Retirada", "Relato indisponível.");
        const text = String(v.text || "").trim();
        require2(text.length >= 2 && text.length <= 280, "O comentário precisa ter entre 2 e 280 caracteres.");
        const thread = r.comments ??= [];
        require2(!thread.some(
          (a) => a.user === user && a.text === text && t - a.time < 6e4
        ), "Você já publicou este comentário.");
        thread.push({ user, id, text, time: t });
        if (owner !== u)
          owner.alerts.unshift({
            time: t,
            text: "@" + handleFor(u) + " comentou em " + r.title,
            report: r.id
          });
        break;
      }
      case "uncomment": {
        require2(r && r.comments?.some(
          (a) => a.id === v.comment && a.user === user
        ), "Comentário indisponível.");
        r.comments = r.comments.filter((a) => a.id !== v.comment);
        break;
      }
      case "profile":
        if (v.handle !== void 0) {
          const h = normalizeHandle(v.handle);
          require2(!handleError(h) || h === handleFor(u), handleError(h));
          require2(!s.users.some(
            (x) => x !== u && handleFor(x) === h
          ), "Este @ já está em uso.");
          v.handle = h;
        }
        require2((v.name ?? u.name).trim().length >= 2, "Informe um nome.");
        Object.assign(u, v);
        break;
      default:
        throw Error("Ação desconhecida");
    }
    return s;
  }
  var pics, articles, img, day, names, isActive, status, spot, pos, key, levels, priority, normal;
  var init_model = __esm({
    "src/model.js"() {
      init_social();
      init_topics();
      init_geo();
      pics = [
        "Rua",
        "Iluminação",
        "Limpeza",
        "Árvores",
        "Alagamento",
        "Praças",
        "Obras",
        "Vazamento",
        "Ciclovias"
      ];
      articles = [
        [
          "Praças mais acessíveis para todos",
          "Comunidade",
          "b4",
          "A nova rampa da Praça Central conecta a rua à área de descanso. A associação de moradores convida o bairro a observar a sinalização e o piso tátil dos acessos. Envie uma observação pela missão Praças para todos."
        ],
        [
          "Feira de domingo chega à Praça da Fonte",
          "Comércio",
          "r8",
          "A feira de pequenos produtores vai reunir frutas, flores e pães artesanais das 8h às 13h. Leve uma sacola reutilizável e conheça os comerciantes da região."
        ],
        [
          "Ciclovia ganha nova sinalização",
          "Mobilidade",
          "r7",
          "A rota da Avenida dos Ipês recebeu pintura e sinalização em três cruzamentos. Quem usa o trecho pode indicar pontos de melhoria no mapa."
        ],
        [
          "Moradores plantam ipês na praça",
          "Meio ambiente",
          "r6",
          "O mutirão deste mês reuniu famílias e voluntários para ampliar a sombra nos caminhos do bairro. As novas árvores podem ser acompanhadas no histórico de melhorias."
        ]
      ];
      img = (s) => s?.startsWith("data:image/") || s?.startsWith("/api/image/") ? s : "./img/" + s + ".webp";
      day = 864e5;
      names = [
        "Lia Verde",
        "Helena Costa",
        "Nico Santos",
        "Bia Ramos",
        "João Luz",
        "Maya Sol",
        "Caio Lima",
        "Ana Rocha",
        "Rui Silva"
      ];
      isActive = (r, t = Date.now()) => !["Retirada", "Expirada", "Resolvida", "Permanente"].includes(r.status) && (!r.expire || r.expire > t);
      status = (r, t = Date.now()) => r.expire && r.expire <= t && !["Resolvida", "Retirada"].includes(r.status) ? "Expirada" : r.status;
      spot = (r) => r.place || spots[r.p];
      pos = (r) => r.geo || coords[r.p];
      key = (r) => pos(r).join(":");
      levels = ["Baixa", "Média", "Alta"];
      priority = (rs) => Math.max(
        rs.length >= 4 ? 2 : rs.length >= 2 ? 1 : 0,
        ...rs.map((r) => r.sev)
      );
      normal = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
    }
  });

  // Tela ou módulo · snaps.js
  function isAttachment(photo) {
    return typeof photo === "string" && (photo.startsWith("data:image/jpeg;base64,") || photo.startsWith("/api/image/"));
  }
  function hasSnap(r) {
    if (!r || r.status === "Retirada" || !r.photo) return false;
    if (isAttachment(r.photo)) return true;
    return !r.created && typeof r.author === "number" && (r.demoPhoto ?? [1041, 1043, 1044, 1045, 1046, 1050, 1052, 1053].includes(r.id));
  }
  function photosIn(reports, startId) {
    const all = reports.filter(hasSnap);
    const idx = all.findIndex((r) => r.id === startId);
    if (idx < 1) return all;
    return [...all.slice(idx), ...all.slice(0, idx)];
  }
  function arrangeMarkers(groups, project, showPhotos, zoom) {
    const pins = [];
    const width = zoom < 15 ? 46 : zoom >= 16 ? 70 : 59;
    const height = Math.round(width * 1.26);
    const offset = Math.round(height * 0.56);
    const points = groups.map((reports, i) => {
      const photo = showPhotos && reports.find(hasSnap);
      const report = photo || reports[0];
      const point = project(report);
      const size = photo ? width : 44;
      return {
        i,
        report,
        photo,
        point,
        w: size,
        h: photo ? height : 44,
        center: point.y - (photo ? offset : 0),
        entries: [i]
      };
    }).sort((a, b) => Number(!!b.photo) - Number(!!a.photo));
    for (const a of points) {
      const near = pins.find(
        (b) => Math.abs(a.point.x - b.point.x) < (a.w + b.w) / 2 + 7 && (Math.abs(a.center - b.center) < (a.h + b.h) / 2 + 9 || Math.abs(a.point.y - b.point.y) < 23)
      );
      if (near) near.entries.push(a.i);
      else pins.push(a);
    }
    return pins;
  }
  var init_snaps = __esm({
    "src/snaps.js"() {
    }
  });

  // Tela ou módulo · CityMap.jsx
  var CityMap_exports = {};
  __export(CityMap_exports, {
    CityMap: () => CityMap
  });
  function markerNode(r, user, count, active, show) {
    const el = document.createElement("span");
    const cls = active ? " marked" : "";
    const photo = show && hasSnap(r);
    function image(name, cl) {
      const node = document.createElement("img");
      node.alt = "";
      node.className = cl;
      node.decoding = "async";
      node.draggable = false;
      node.src = img(name);
      return node;
    }
    function normal2() {
      el.className = "sticker" + cls;
      el.replaceChildren(image("p" + Number(r.c), ""));
      if (count > 1) {
        const b = document.createElement("b");
        b.textContent = count;
        el.append(b);
      }
    }
    if (photo) {
      el.className = "snapMarker" + cls;
      const snap = image(r.photo, "pinPhoto");
      snap.onerror = normal2;
      el.append(snap);
      if (user?.pic) {
        const avatar = image(user.pic, "pinAvatar");
        avatar.onerror = () => avatar.remove();
        el.append(avatar);
      }
      if (count > 1) {
        const b = document.createElement("b");
        b.textContent = count;
        el.append(b);
      }
    } else normal2();
    return el;
  }
  function paint(canvas, data, dark, labels2, factor, x, y) {
    canvas.width = canvas.height = 1024;
    const c = canvas.getContext("2d");
    c.scale(2 * factor, 2 * factor);
    c.translate(-x * 512 / factor, -y * 512 / factor);
    const color = (a, b) => dark ? b : a;
    c.fillStyle = color("#efefeb", "#272f39");
    c.fillRect(0, 0, 512, 512);
    c.lineJoin = "round";
    c.lineCap = "round";
    function path(p) {
      c.beginPath();
      for (let i = 0; i < p.length; i += 2) c.lineTo(p[i] / 8, p[i + 1] / 8);
    }
    for (const layer of ["landuse", "park", "landcover", "water"]) {
      for (let [kind, p] of data[layer]) {
        c.fillStyle = layer === "water" ? color("#a1d7fc", "#154461") : kind === "hospital" ? color("#ffe3e1", "#51383c") : ["school", "university", "college"].includes(kind) ? color("#f6eada", "#494038") : kind === "pitch" ? color("#acdca7", "#21533f") : color("#c4e9af", "#254b3d");
        path(p);
        c.fill();
      }
    }
    const widths = {
      path: 1.65,
      minor: 4.6,
      tertiary: 6.3,
      secondary: 7,
      primary: 8.4,
      trunk: 8,
      motorway: 9
    };
    const streets = data.transportation.filter(([s]) => widths[s]).sort(([a], [b]) => widths[a] - widths[b]);
    for (let outline of [true, false])
      for (let [s, p] of streets) {
        c.lineWidth = (widths[s] + (outline ? 1.45 : 0)) / Math.sqrt(factor);
        c.strokeStyle = outline ? color("#d9d8d4", "#19232e") : s === "path" ? color("#faf8e9", "#48584d") : widths[s] >= 7 ? color("#fff9e6", "#67717a") : color("#ffffff", "#46505d");
        if (s === "path" && outline) continue;
        path(p);
        c.stroke();
      }
    if (!labels2) return;
    let marks = [];
    function label(name, x2, y2, angle, area = false) {
      if (x2 < 32 || x2 > 480 || y2 < 14 || y2 > 498 || marks.some(([a, b]) => Math.hypot((a - x2) * 0.53, b - y2) < 42))
        return;
      marks.push([x2, y2]);
      c.save();
      c.translate(x2, y2);
      c.rotate(angle);
      c.textBaseline = "middle";
      c.textAlign = "center";
      c.font = (area ? "bold " : "500 ") + (area ? 13 : 11) / Math.sqrt(factor) + "px system-ui";
      c.lineWidth = 3 / Math.sqrt(factor);
      c.strokeStyle = color("#ffffffd9", "#252d38");
      c.strokeText(name, 0, 0);
      c.fillStyle = color("#646b72", "#bdc7db");
      c.fillText(name, 0, 0);
      c.restore();
    }
    for (let [, p, n] of data.place)
      label(n.toUpperCase(), p[0] / 8, p[1] / 8, 0, true);
    let used = new Set();
    for (let [s, p, n] of data.transportation_name.sort(
      (a, b) => Math.hypot(b[1][0] - b[1].at(-2), b[1][1] - b[1].at(-1)) - Math.hypot(a[1][0] - a[1].at(-2), a[1][1] - a[1].at(-1))
    )) {
      if (!n || used.has(n) || s === "path" || n.length > 35) continue;
      let dx = p.at(-2) - p[0], dy = p.at(-1) - p[1], i = 2 * Math.floor((p.length - 2) / 4);
      if (Math.hypot(dx, dy) < 850) continue;
      label(
        n.replace("Avenida ", "Av. ").replace("Rua ", "R. "),
        p.length === 4 ? (p[0] + p[2]) / 16 : p[i] / 8,
        p.length === 4 ? (p[1] + p[3]) / 16 : p[i + 1] / 8,
        Math.atan(dy / (dx || 1))
      );
      used.add(n);
    }
  }
  function mapButton(i, title, fn, active = false) {
    const Icon = i;
    return elemento(
      "button",
      {
        type: "button",
        className: "ctrl",
        "aria-label": title,
        title,
        onClick: fn,
        "data-active": active
      },
      elemento(Icon, null)
    );
  }
  function CityMap({
    hasSelection = true,
    onRegion,
    groups = [],
    users = [],
    onSnap,
    onGroup,
    pick,
    onPick,
    go,
    prefs,
    dark,
    heat,
    location: location2,
    setLocation,
    notify,
    focus,
    expanded,
    expand,
    newAt,
    selected
  }) {
    const ref = useRef2(), instance = useRef2(), latest = useRef2(), [busy, Busy] = useState2(false), [error, ErrorMsg] = useState2(false), [zoom, Z] = useState2(15), [pin, Pin] = useState2(null);
    latest.current = { onSnap, onGroup, onPick, pick, groups };
    const isPicker = !!onPick;
    useEffect2(() => {
      const m = L.map(ref.current, {
        zoomControl: false,
        attributionControl: false,
        maxBounds: [
          [-85, -180],
          [85, 180]
        ],
        maxBoundsViscosity: 1,
        scrollWheelZoom: isPicker || expanded,
        zoomSnap: 0.25,
        zoomDelta: 1,
        zoomAnimation: false,
        markerZoomAnimation: false,
        fadeAnimation: false,
        minZoom: 3,
        maxZoom: 19,
        keyboard: true,
        dragging: !L.Browser.mobile || isPicker || expanded
      }).setView(pick || focus?.point || center, pick ? 16 : focus?.zoom || 15);
      instance.current = m;
      L.control.attribution({ prefix: false, position: "bottomright" }).addTo(m).addAttribution(credit);
      const select = (e) => {
        let p = [e.latlng.lat, e.latlng.wrap().lng].map((n) => +n.toFixed(5));
        if (!validPoint(p)) return;
        if (isPicker) latest.current.onPick(p);
        else Pin(p);
      };
      m.on("click", select);
      m.on("zoomend", () => {
        Z(m.getZoom());
        ErrorMsg(false);
      });
      const observer = new ResizeObserver(() => m.invalidateSize({ pan: false }));
      observer.observe(ref.current);
      return () => {
        observer.disconnect();
        m.remove();
        instance.current = null;
      };
    }, []);
    useEffect2(() => {
      const m = instance.current;
      if (expanded || isPicker || !L.Browser.mobile) m.dragging.enable();
      else m.dragging.disable();
      if (expanded || isPicker) m.scrollWheelZoom.enable();
      else m.scrollWheelZoom.disable();
      m.invalidateSize();
    }, [expanded]);
    useEffect2(() => {
      const m = instance.current;
      ErrorMsg(false);
      const layer = new cityLayer({
        tileSize: 512,
        dark,
        names: !prefs.noLabels,
        maxNativeZoom: 19,
        keepBuffer: 1,
        noWrap: true
      });
      layer.on("tileerror", () => ErrorMsg(true));
      layer.on("tileload", () => ErrorMsg(false));
      layer.addTo(m);
      return () => layer.remove();
    }, [dark, prefs.noLabels]);
    useEffect2(() => {
      if (focus && !isPicker) {
        Pin(null);
        instance.current.setView(focus.point, focus.zoom || 15, {
          animate: false
        });
      }
    }, [focus]);
    useEffect2(() => {
      if (isPicker && pick) instance.current.panTo(pick, { animate: false });
    }, [pick?.[0], pick?.[1]]);
    const signature = groups.map(
      (g) => g.map(
        (r) => [
          key(r),
          r.id,
          r.c,
          r.sev,
          r.photo,
          r.title,
          spot(r),
          hasSnap(r) ? users.find((a) => a.id === r.author)?.pic : null
        ].join("~")
      ).join("/")
    ).join("|");
    useEffect2(() => {
      const m = instance.current, layer = L.layerGroup().addTo(m);
      const pinAt = (p, html, size, title, fn, height = size, snap = false) => {
        const icon = L.divIcon({
          className: "geo-pin",
          html,
          iconSize: [size, height],
          iconAnchor: [size / 2, snap ? height + 5 : height / 2]
        });
        const marker = L.marker(p, {
          icon,
          keyboard: !!fn,
          title,
          interactive: !!fn,
          riseOnHover: true
        }).addTo(layer);
        marker.getElement()?.setAttribute("aria-label", title);
        if (fn) marker.on("click", fn);
      };
      if (location2 && !isPicker) {
        L.circle(location2.p, {
          radius: Math.max(10, Math.min(500, location2.accuracy)),
          stroke: false,
          fillColor: "#137fff",
          fillOpacity: 0.14
        }).addTo(layer);
        pinAt(location2.p, '<i class="where"></i>', 28, "Sua localização");
      }
      if (hasSelection && pick || pin)
        pinAt(pick || pin, '<i class="dropmark"></i>', 28, "Ponto escolhido");
      const sets = arrangeMarkers(
        groups,
        (r) => m.latLngToLayerPoint(pos(r)),
        !prefs.noSnaps,
        zoom
      );
      for (const { entries, report: r, photo, w, h } of sets) {
        const p = pos(r);
        const count = entries.reduce((n2, i) => n2 + groups[i].length, 0);
        const n = priority(entries.flatMap((i) => groups[i]));
        if (heat)
          L.circleMarker(p, {
            radius: 22 + count * 6,
            weight: 0,
            fillOpacity: 0.38,
            fillColor: ["#43c887", "#ff9a26", "#ff3946"][n]
          }).addTo(layer);
        const label = (photo ? "Foto de ocorrência · " : "") + r.title + " · " + spot(r) + " · " + count + (count === 1 ? " registro" : " registros");
        pinAt(
          p,
          markerNode(
            r,
            users.find((x) => x.id === r.author),
            count,
            selected === key(r),
            !!photo
          ),
          w,
          label,
          () => {
            Pin(null);
            if (entries.length > 1 && m.getZoom() < 19) {
              m.setView(p, m.getZoom() + 1);
              return;
            }
            if (photo && entries.length === 1 && latest.current.onSnap) {
              latest.current.onSnap(r.id);
              return;
            }
            latest.current.onGroup(
              entries.map((i) => latest.current.groups[i]?.[0]).filter(Boolean)
            );
          },
          h,
          !!photo
        );
      }
      return () => layer.remove();
    }, [
      hasSelection,
      signature,
      prefs.noSnaps,
      zoom,
      pick?.[0],
      pick?.[1],
      heat,
      location2,
      selected,
      pin
    ]);
    async function gps() {
      if (busy) return;
      Busy(true);
      try {
        const loc = await locate();
        setLocation(loc);
        onRegion?.("Minha localização", loc.p, 16);
        Pin(null);
        instance.current?.setView(loc.p, 16);
        if (isPicker) onPick(loc.p.map((n) => +n.toFixed(5)));
        notify("Localização obtida · precisão de " + loc.accuracy + " m");
      } catch (e) {
        notify(e.message);
      } finally {
        Busy(false);
      }
    }
    return elemento("div", { className: "citymap " + (isPicker ? "picking" : "") }, elemento("div", { ref, className: "surface", "aria-label": "Mapa interativo de ruas" }), !isPicker && elemento("div", { className: "mapTop frosty" }, mapButton(Layers, "Camadas", () => go("Camadas"), heat), mapButton(
      expanded ? Minimize2 : Maximize2,
      expanded ? "Recolher mapa" : "Expandir mapa",
      expand
    )), elemento("div", { className: "mapSide frosty" }, mapButton(
      busy ? LoaderCircle : Navigation,
      busy ? "Localizando" : "Usar minha localização",
      gps,
      !!location2
    ), !isPicker && mapButton(LocateFixed, "Voltar ao Ibirapuera", () => {
      instance.current.setView(center, 15);
      onRegion?.("Ibirapuera, SP", center, 15);
      Pin(null);
      ErrorMsg(false);
    })), elemento("div", { className: "mapZoom frosty" }, mapButton(Plus, "Aproximar", () => instance.current.zoomIn()), mapButton(Minus, "Afastar", () => instance.current.zoomOut())), isPicker && elemento(
      "button",
      {
        type: "button",
        className: "frosty here",
        onClick: () => {
          let p = instance.current.getCenter().wrap();
          onPick([+p.lat.toFixed(5), +p.lng.toFixed(5)]);
        }
      },
      "Usar centro do mapa"
    ), pin && !isPicker && elemento("div", { className: "mapAsk frosty" }, elemento(
      "button",
      {
        onClick: () => {
          newAt(pin);
          Pin(null);
        }
      },
      elemento(MapPin2, null),
      "Registrar aqui"
    ), elemento("button", { "aria-label": "Cancelar seleção", onClick: () => Pin(null) }, "×")), error && elemento("small", { className: "mapError", role: "status" }, "Mapa incompleto. Verifique a rede."));
  }
  var useEffect2, useRef2, useState2, L, Plus, Minus, Navigation, Layers, Maximize2, Minimize2, LocateFixed, MapPin2, ArrowLeft, LoaderCircle, cartography, openMap, credit, cityLayer;
  var init_CityMap = __esm({
    "src/CityMap.jsx"() {
      init_snaps();
      init_geo();
      init_model();
      ({ useEffect: useEffect2, useRef: useRef2, useState: useState2 } = window.CidadeLib.React);
      L = window.CidadeLib.L;
      ({
        Plus,
        Minus,
        Navigation,
        Layers,
        Maximize2,
        Minimize2,
        LocateFixed,
        MapPin: MapPin2,
        ArrowLeft,
        LoaderCircle
      } = window.CidadeLib.icons);
      cartography = window.MapaLocal;
      openMap = '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>';
      credit = '<a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">© OpenMapTiles</a> · ' + openMap;
      cityLayer = L.GridLayer.extend({
        createTile(c, done) {
          const factor = 2 ** (c.z - 15), cx = Math.floor(c.x / factor), cy = Math.floor(c.y / factor);
          const data = cartography["./atlas/" + cx + "-" + cy + ".json"];
          if (data && c.z >= 15 && c.z <= 17) {
            const el = document.createElement("canvas");
            paint(
              el,
              data,
              this.options.dark,
              this.options.names,
              factor,
              c.x % factor,
              c.y % factor
            );
            requestAnimationFrame(() => done(null, el));
            return el;
          }
          const image = document.createElement("img");
          image.alt = "";
          image.onload = () => done(null, image);
          image.onerror = () => done(Error("tile"), image);
          image.src = "https://tile.openstreetmap.org/" + (c.z - 1) + "/" + c.x + "/" + c.y + ".png";
          image.className = this.options.dark ? "nighttile" : "daytile";
          return image;
        }
      });
    }
  });

  // Tela ou módulo · main.jsx
  init_topics();

  // Tela ou módulo · store.js
  init_model();

  // Validação dos dados da conta
  init_social();
  init_model();
  var enc = new TextEncoder();
  var uuid = () => crypto.randomUUID();
  var hex = (bytes) => Array.from(
    new Uint8Array(bytes),
    (x) => x.toString(16).padStart(2, "0")
  ).join("");
  var digest = async (str) => hex(await crypto.subtle.digest("SHA-256", enc.encode(str)));
  async function proof(password2, salt) {
    const key2 = await crypto.subtle.importKey(
      "raw",
      enc.encode(password2),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    return hex(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: enc.encode(salt),
          iterations: 1e5,
          hash: "SHA-256"
        },
        key2,
        256
      )
    );
  }
  function same(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
  var Problem = class extends Error {
    constructor(message, status2 = 400) {
      super(message);
      this.status = status2;
    }
  };
  function check(condition, message = "Confira os dados enviados.", status2 = 400) {
    if (!condition) throw new Problem(message, status2);
  }
  function field(val, min, max, label = "campo") {
    check(
      typeof val === "string" && val.trim().length >= min && val.length <= max,
      "Confira o " + label + "."
    );
    return val.trim();
  }
  function password(value) {
    check(
      typeof value === "string" && value.trim().length >= 12 && value.length <= 128,
      "Use de 12 a 128 caracteres na senha."
    );
    return value;
  }
  function social(input, u) {
    const out = {};
    if (input.handle !== void 0) {
      check(typeof input.handle === "string");
      const h = normalizeHandle(input.handle);
      if (!u || handleFor(u) !== h) check(!handleError(h), handleError(h));
      out.handle = h;
    }
    if (input.bio !== void 0) out.bio = field(input.bio, 0, 160, "texto");
    if (input.city !== void 0) out.city = field(input.city, 0, 48, "local");
    if (input.badge !== void 0) {
      check(
        Number.isInteger(input.badge) && input.badge >= -1 && input.badge <= 8
      );
      out.badge = input.badge;
    }
    for (const key2 of ["pic", "cover"])
      if (input[key2] !== void 0) {
        const val = input[key2];
        check(
          typeof val === "string" && (val === u?.[key2] || (key2 === "pic" ? /^a[0-8]$/.test(val) : covers.includes(val)) || val.startsWith("data:image/jpeg;base64,")),
          "Confira a foto ou a capa."
        );
        out[key2] = val;
      }
    return out;
  }
  function cleanProfile(input) {
    const name = field(input.name, 2, 32, "nome");
    const account = {
      name,
      pic: /^a[0-8]$/.test(input.pic) ? input.pic : "a0",
      business: null,
      ...social(input)
    };
    if (input.business) {
      const { shop, address, category } = input.business;
      check([0, 1, 2, 3].includes(category));
      account.business = {
        shop: field(shop, 2, 50, "estabelecimento"),
        address: field(address, 4, 90, "endereço"),
        category
      };
    }
    return account;
  }
  function scoped(state, person) {
    const id = person.id, owned = new Set(
      state.offers.filter((x) => x.owner === id).map((x) => x.id)
    );
    return {
      ...state,
      me: id,
      email: person.email,
      users: state.users.map(
        (u) => u.id === id ? u : {
          id: u.id,
          name: u.name,
          pic: u.pic,
          handle: handleFor(u),
          city: u.city,
          cover: u.cover,
          joined: u.joined,
          following: u.following || [],
          badge: u.badge,
          bio: u.bio,
          private: u.private,
          total: u.private ? 0 : u.total,
          points: u.private ? [0, 0, 0] : u.points,
          events: u.private ? [] : u.events.filter((e) => e.xp > 0).map(({ xp, time: time2 }) => ({ xp, time: time2 }))
        }
      ),
      tickets: state.tickets.filter((a) => a.user === id),
      reviews: state.reviews.filter((a) => a.subject === id),
      reports: state.reports.filter((r) => r.status !== "Retirada"),
      coupons: state.coupons.filter((c) => c.user === id || owned.has(c.offer)).map(
        (c) => c.user === id ? c : { offer: c.offer, code: c.code, used: c.used }
      )
    };
  }
  function eventData(type, data, u, state) {
    const v = data || {};
    switch (type) {
      case "publish":
      case "edit": {
        const {
          id,
          title,
          desc,
          c,
          kind = 0,
          topic,
          sev,
          p,
          geo,
          place,
          hours,
          fixed = false,
          measurement,
          photo,
          chosen
        } = v;
        check(
          chosen === true && Number.isInteger(c) && [0, 1, 2].includes(sev) && (!fixed || kind === 1) && typeof fixed === "boolean"
        );
        check(!geo || Array.isArray(geo));
        check(Number.isInteger(p) && p >= 0 && p < 12);
        check(
          typeof photo === "string" && (/^(r[0-8]|b5|paulista)$/.test(photo) || photo.startsWith("data:image/jpeg;base64,") || type === "edit" && state.reports.find((a) => a.id === id)?.photo === photo),
          "Confira a foto."
        );
        check(
          typeof topic === "string" && topic.length > 0 && (!measurement || typeof measurement === "string" && measurement.length <= 45)
        );
        return {
          id: type === "edit" ? id : void 0,
          title: field(title, 4, 65, "título"),
          desc: field(desc, 5, 600, "texto"),
          c,
          kind,
          topic,
          sev,
          p,
          geo,
          place: geo ? field(place, 1, 50, "local") : "",
          hours,
          fixed,
          measurement,
          photo,
          chosen
        };
      }
      case "vote":
      case "missing":
      case "withdraw":
      case "resolve":
      case "dispute":
        check(Number.isInteger(v.id));
        return { id: v.id };
      case "redeem":
        check(typeof v.id === "string");
        return { id: v.id };
      case "like":
      case "save":
        check(Number.isInteger(v.id) && articles[v.id]);
        return { id: v.id };
      case "read":
      case "checkin":
        return {};
      case "follow":
      case "favorite":
        check(typeof v.id === "string");
        return { id: v.id };
      case "bookmark":
      case "heart":
        check(Number.isInteger(v.id));
        return { id: v.id };
      case "comment":
        check(Number.isInteger(v.id));
        return { id: v.id, text: field(v.text, 2, 280, "comentário") };
      case "uncomment":
        check(Number.isInteger(v.id) && typeof v.comment === "string");
        return { id: v.id, comment: v.comment };
      case "profile": {
        const out = social(v, u);
        if (v.name !== void 0) out.name = field(v.name, 2, 32, "nome");
        if (typeof v.private === "boolean") out.private = v.private;
        return out;
      }
      case "ticket":
        return {
          text: field(v.text, 4, 650, "pedido"),
          subject: field(v.subject, 1, 140, "assunto")
        };
      case "mission":
        check(
          Number.isInteger(v.access) && v.access >= 0 && v.access <= 3 && Number.isInteger(v.check) && v.check >= 0 && v.check < 16
        );
        return { access: v.access, check: v.check };
      case "use":
        check(u.business, "Use uma conta de comércio.", 403);
        return { code: field(v.code, 8, 8, "código"), shop: u.business.category };
      case "offer": {
        check(u.business, "Use uma conta de comércio.", 403);
        check(
          v.stock <= 1e4 && v.cost <= 1e4 && Number.isInteger(v.until) && v.until < Date.now() + 10001 * day
        );
        return {
          shop: u.business.shop,
          address: u.business.address,
          owner: u.id,
          pic: u.business.category,
          title: field(v.title, 2, 45, "benefício"),
          terms: field(v.terms, 1, 160, "regulamento"),
          stock: v.stock,
          cost: v.cost,
          until: v.until
        };
      }
      default:
        throw new Problem("Ação indisponível para esta conta.", 403);
    }
  }

  // Tela ou módulo · store.js
  init_social();
  var db;
  function local(mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction("city", mode), os = tx.objectStore("city");
      let out, err;
      tx.oncomplete = () => resolve(out);
      tx.onabort = () => reject(err || tx.error);
      os.get(1).onsuccess = (e) => {
        try {
          let cur = e.target.result;
          out = fn(cur);
          if (out !== cur) os.put(out, 1);
        } catch (ex) {
          err = ex;
          tx.abort();
        }
      };
    });
  }
  var slot = "bc-v5-local-session";
  var emptyWorld = () => ({ t: Date.now(), users: [], reports: [], offers: [], coupons: [], tickets: [], missions: [], reviews: [], rev: 0 });
  var storage;
  async function transaction(write, fn) {
    if (!storage) storage = await new Promise((resolve, reject) => {
      const opening = indexedDB.open("bugcity-contas-locais-v5", 1);
      opening.onupgradeneeded = () => opening.result.createObjectStore("app");
      opening.onsuccess = () => resolve(opening.result);
      opening.onerror = () => reject(Error("Para usar contas locais, abra no servidor Java com o armazenamento do navegador habilitado."));
    });
    return new Promise((resolve, reject) => {
      const tx = storage.transaction("app", write ? "readwrite" : "readonly"), db2 = tx.objectStore("app"), get = db2.get(1);
      let result, error;
      get.onsuccess = () => {
        try {
          const data = get.result || { accounts: [], world: emptyWorld() };
          result = fn(data);
          if (write) db2.put(data, 1);
        } catch (e) {
          error = e;
          tx.abort();
        }
      };
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(error || Error("Não foi possível salvar no navegador. Confira o espaço disponível."));
    });
  }
  async function request(path, body = {}) {
    const session = sessionStorage.getItem(slot);
    const lookup = (data) => data.accounts.find((x) => x.session === session);
    const requireLogin = (data) => {
      const who = lookup(data);
      if (!who) {
        window.dispatchEvent(new Event("session-ended"));
        throw Error("Entre novamente.");
      }
      return who;
    };
    if (path === "session") return transaction(false, (data) => ({ active: !!lookup(data) }));
    if (path === "logout") {
      sessionStorage.removeItem(slot);
      return { ok: true };
    }
    if (path === "available") {
      const h = normalizeHandle(body.handle);
      return transaction(false, (data) => ({ available: !handleError(h) && !data.world.users.some((u) => u.handle === h && u.id !== lookup(data)?.id) }));
    }
    if (path === "state") return transaction(false, (data) => scoped(data.world, requireLogin(data)));
    if (path === "event") return transaction(true, (data) => {
      const account = requireLogin(data), world = data.world;
      check(account.id === body.me && world.rev === body.rev, "Atualize os dados e tente novamente.");
      const current = world.users.find((u) => u.id === account.id);
      const payload = eventData(body.type, body.data, current, world);
      data.world = apply(world, { type: body.type, user: account.id, time: Date.now(), id: uuid(), data: payload });
      data.world.rev++;
      return scoped(data.world, account);
    });
    check(["signup", "signin", "recover", "password"].includes(path));
    const edit = path === "password", signup = path === "signup", login = path === "signin";
    const email = (body.email || "").trim().toLowerCase();
    const old = await transaction(false, (data) => edit ? requireLogin(data) : data.accounts.find((a) => a.email === email));
    let info;
    if (signup) {
      check(!old, "E-mail já cadastrado.");
      check(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email), "Confira o e-mail.");
      info = cleanProfile(body);
      check(info.handle, "Preencha o @.");
    } else {
      check(old, "Confira os dados da conta.");
      const ok = path === "recover" ? same(await digest(body.key.replace(/[-\s]/g, "").toLowerCase()), old.recovery) : same(await proof(edit ? body.current : body.password, old.salt), old.proof);
      check(ok, path === "recover" ? "E-mail ou chave inválida." : "Confira o e-mail e a senha.");
    }
    const salt = uuid(), key2 = uuid().replaceAll("-", ""), token = uuid(), id = old?.id || uuid();
    const credentials = login ? {} : { salt, proof: await proof(password(body.password), salt), recovery: await digest(key2) };
    await transaction(true, (data) => {
      let account = data.accounts.find((x) => x.id === id);
      if (signup) {
        check(!data.accounts.some((a) => a.email === email), "E-mail já cadastrado.");
        check(!data.world.users.some((u) => u.handle === info.handle), "Este @ já está em uso.");
        account = { id, email };
        data.accounts.push(account);
        data.world = apply(data.world, { type: "newUser", time: Date.now(), id: uuid(), user: id, data: { ...info, uid: id } });
        data.world.users.at(-1).alerts.push({ time: Date.now(), text: "Boas-vindas ao BugCity! Conheça a sua região." });
        data.world.rev++;
      } else check(account?.proof === old.proof, "Entre de novo e tente novamente.");
      Object.assign(account, credentials, { session: token });
    });
    sessionStorage.setItem(slot, token);
    return login ? { success: true } : { success: true, key: key2.match(/.{4}/g).join("-") };
  }
  async function boot() {
    if (!db)
      db = await new Promise((resolve, reject) => {
        const r = indexedDB.open("bugcity-ultimate-demo", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("city");
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(
          Error(
            "Permita salvar dados no navegador para testar a demonstração."
          )
        );
      });
    return local("readwrite", (s) => s || { ...initial(Date.now()), rev: 1 });
  }
  async function read(me) {
    if (!me) return local("readonly", (s) => s);
    const data = await request("state");
    if (data.me !== me) {
      window.dispatchEvent(new Event("session-ended"));
      throw Error("Sessão alterada. Entre novamente.");
    }
    return data;
  }
  function commit(s, e) {
    if (s.me)
      return request("event", {
        me: s.me,
        rev: s.rev,
        type: e.type,
        data: e.data
      });
    return local("readwrite", (current) => ({
      ...apply(current, e),
      rev: current.rev + 1
    }));
  }

  // Tela ou módulo · Identity.jsx
  init_social();
  init_model();
  var { useState, useRef, useEffect } = window.CidadeLib.React;
  var {
    Camera,
    ImagePlus,
    RotateCw,
    Check,
    Trash2,
    X,
    ZoomIn,
    ChevronDown,
    AtSign
  } = window.CidadeLib.icons;
  function Sticker({ n, cl = "" }) {
    if (!Number.isInteger(n) || !labels[n]) return null;
    return elemento(
      "img",
      {
        draggable: false,
        className: "vinyl " + cl,
        src: img("s" + n),
        alt: ""
      }
    );
  }
  function Crop({ image, cover, cancel, accept }) {
    const ref = useRef(), canvas = useRef(), drag = useRef();
    const [x, Xpos] = useState(0), [y, Y] = useState(0), [zoom, Z] = useState(1), [rot, R] = useState(0), [error, E] = useState("");
    const W = cover ? 1350 : 540, H = cover ? 450 : 540;
    const w = rot % 2 ? image.height : image.width, h = rot % 2 ? image.width : image.height;
    const scale = Math.max(W / w, H / h) * zoom, dx = (w * scale - W) / 2, dy = (h * scale - H) / 2;
    useEffect(() => {
      let dialog = ref.current;
      dialog.showModal();
      return () => dialog.close();
    }, []);
    useEffect(() => {
      let ctx = canvas.current.getContext("2d");
      ctx.fillStyle = "#eff7f7";
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2 + dx * x, H / 2 + dy * y);
      ctx.rotate(rot * Math.PI / 2);
      ctx.drawImage(
        image,
        -image.width * scale / 2,
        -image.height * scale / 2,
        image.width * scale,
        image.height * scale
      );
      ctx.restore();
    }, [x, y, zoom, rot, image]);
    const reset = () => {
      Xpos(0);
      Y(0);
      Z(1);
    };
    const limit = (n) => Math.max(-1, Math.min(1, n));
    function finish() {
      let val;
      for (const quality of [0.91, 0.82, 0.72, 0.62, 0.5, 0.39]) {
        val = canvas.current.toDataURL("image/jpeg", quality);
        if (val.length < (cover ? 65e4 : 31e4)) {
          accept(val);
          return;
        }
      }
      E("Escolha uma imagem menor para continuar.");
    }
    return elemento(
      "dialog",
      {
        className: "cropper " + (cover ? "wideCrop" : ""),
        ref,
        onCancel: (e) => {
          e.preventDefault();
          cancel();
        },
        "aria-label": cover ? "Ajustar foto de capa" : "Ajustar foto de perfil",
        onKeyDown: (e) => {
          if (e.key === "Enter" && e.target.type === "range") {
            e.preventDefault();
            finish();
          }
        }
      },
      elemento("div", { className: "cropInner" }, elemento("div", { className: "line" }, elemento("h2", null, "Ajustar ", cover ? "capa" : "foto"), elemento("button", { type: "button", "aria-label": "Cancelar recorte", onClick: cancel }, elemento(X, null))), elemento("p", null, "Arraste para enquadrar ou use os controles abaixo."), elemento("div", { className: "cropStage" }, elemento(
        "canvas",
        {
          ref: canvas,
          width: W,
          height: H,
          "aria-label": "Área de recorte",
          onPointerDown: (e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [e.clientX, e.clientY, x, y];
          },
          onPointerUp: () => drag.current = null,
          onPointerCancel: () => drag.current = null,
          onPointerMove: (e) => {
            if (!drag.current) return;
            const [px, py, a, b] = drag.current, k = W / e.currentTarget.clientWidth;
            if (dx > 0) Xpos(limit(a + (e.clientX - px) * k / dx));
            if (dy > 0) Y(limit(b + (e.clientY - py) * k / dy));
          }
        }
      )), elemento("label", null, elemento(ZoomIn, { size: 17 }), "Zoom", elemento(
        "input",
        {
          "aria-label": "Zoom da imagem",
          type: "range",
          min: "1",
          max: "4",
          step: ".01",
          value: zoom,
          onChange: (e) => Z(+e.target.value)
        }
      )), [
        [dx, "Horizontal", x, Xpos],
        [dy, "Vertical", y, Y]
      ].map(
        ([range, label, value, change]) => range > 1 && elemento("label", { key: label }, label, elemento(
          "input",
          {
            type: "range",
            min: "-1",
            max: "1",
            step: ".01",
            value,
            onChange: (e) => change(+e.target.value)
          }
        ))
      ), elemento("div", { className: "line" }, elemento(
        "button",
        {
          type: "button",
          onClick: () => {
            reset();
            R(rot + 1);
          }
        },
        elemento(RotateCw, { size: 18 }),
        "Girar"
      ), elemento(
        "button",
        {
          type: "button",
          onClick: () => {
            reset();
            R(0);
          }
        },
        "Restaurar"
      )), error && elemento("p", { role: "alert" }, error), elemento("button", { type: "button", className: "primary", onClick: finish }, elemento(Check, null), "Aplicar recorte"))
    );
  }
  function Identity({
    v,
    patch,
    session,
    demo,
    users = [],
    onValid,
    signup = false
  }) {
    const [crop, show] = useState(null), [loading, L2] = useState(false), [error, E] = useState(""), [status2, S] = useState(""), [open, O] = useState(false), [retry, again] = useState(0);
    const picFile = useRef(), bannerFile = useRef();
    const value = normalizeHandle(v.handle), unchanged = session && handleFor(session) === value;
    const validation = unchanged ? "" : handleError(value);
    const ready = !!(unchanged || !validation && status2 === "Livre");
    useEffect(() => {
      onValid(!!ready && !crop && !loading);
    }, [ready, crop, loading]);
    useEffect(() => {
      let alive = true;
      if (unchanged || validation) {
        S("");
        return;
      }
      if (demo) {
        S(
          users.some((a) => a.id !== session.id && handleFor(a) === value) ? "Em uso" : "Livre"
        );
        return;
      }
      S("Verificando…");
      const timer = setTimeout(
        () => request("available", { handle: value }).then((r) => {
          if (alive) S(r.available ? "Livre" : "Em uso");
        }).catch(() => {
          if (alive) S("Tente novamente");
        }),
        280
      );
      return () => {
        clearTimeout(timer);
        alive = false;
      };
    }, [value, unchanged, validation, retry]);
    useEffect(() => () => crop?.image?.close?.(), [crop]);
    async function upload(e, cover) {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.size > 15e6) {
        E("Use uma foto JPG, PNG ou WebP de até 15 MB.");
        return;
      }
      L2(true);
      E("");
      try {
        let image;
        if (window.createImageBitmap) image = await createImageBitmap(file);
        else {
          image = new Image();
          const url = URL.createObjectURL(file);
          image.src = url;
          try {
            await image.decode();
          } finally {
            URL.revokeObjectURL(url);
          }
        }
        if (!image.width || !image.height) throw Error();
        show({ image, cover });
      } catch {
        E("Não consegui abrir a foto. Tente um arquivo JPG, PNG ou WebP.");
      } finally {
        L2(false);
      }
    }
    return elemento("section", { className: "identityFields" }, elemento("div", { className: "photoWorkspace" }, elemento(
      "button",
      {
        type: "button",
        className: "personalCover",
        "aria-label": "Enviar foto de capa",
        disabled: loading,
        onClick: () => bannerFile.current.click()
      },
      elemento("img", { src: img(v.cover || "parque"), alt: "" }),
      elemento("span", null, elemento(ImagePlus, { size: 18 }), "Alterar capa")
    ), elemento("div", { className: "personalAvatar" }, elemento(
      "button",
      {
        type: "button",
        "aria-label": "Enviar foto de perfil",
        disabled: loading,
        onClick: () => picFile.current.click()
      },
      elemento("img", { src: img(v.pic), alt: "" }),
      elemento("span", null, elemento(Camera, { size: 17 }))
    ), elemento(Sticker, { n: v.badge })), elemento(
      "button",
      {
        type: "button",
        className: "photoOptions",
        "aria-expanded": open,
        onClick: () => O(!open)
      },
      "Personalizar ",
      elemento(ChevronDown, { size: 16 })
    )), elemento(
      "input",
      {
        hidden: true,
        className: "fileSource",
        type: "file",
        ref: picFile,
        accept: "image/jpeg,image/webp,image/png",
        "aria-label": "Arquivo do avatar",
        onChange: (e) => upload(e, false)
      }
    ), elemento(
      "input",
      {
        hidden: true,
        className: "fileSource",
        type: "file",
        ref: bannerFile,
        accept: "image/jpeg,image/webp,image/png",
        "aria-label": "Arquivo da capa",
        onChange: (e) => upload(e, true)
      }
    ), crop && elemento(
      Crop,
      {
        ...crop,
        cancel: () => show(null),
        accept: (data) => {
          patch({ [crop.cover ? "cover" : "pic"]: data });
          show(null);
        }
      }
    ), error && elemento("p", { role: "alert", className: "badField" }, error), loading && elemento("small", { role: "status" }, "Preparando a imagem…"), open && elemento("div", { className: "photoChoices" }, elemento("b", null, "Capas"), elemento("div", null, covers.map((c, i) => elemento(
      "button",
      {
        type: "button",
        key: c,
        "aria-label": "Capa " + (i + 1),
        "aria-pressed": v.cover === c,
        onClick: () => patch({ cover: c })
      },
      elemento("img", { src: img(c), alt: "" })
    ))), elemento("b", null, "Avatares"), elemento("div", { className: "pickFaces" }, Array.from({ length: 9 }, (_, i) => elemento(
      "button",
      {
        type: "button",
        key: i,
        "aria-label": "Avatar " + (i + 1),
        "aria-pressed": "a" + i === v.pic,
        onClick: () => patch({ pic: "a" + i })
      },
      elemento("img", { src: img("a" + i), alt: "" })
    ))), elemento("b", null, "Adesivo do perfil"), elemento("div", { className: "pickFaces" }, labels.map((l, i) => elemento(
      "button",
      {
        type: "button",
        key: l,
        "aria-label": l,
        "aria-pressed": i === v.badge,
        onClick: () => patch({ badge: v.badge === i ? -1 : i })
      },
      elemento(Sticker, { n: i })
    ))), elemento("div", { className: "removeMedia" }, [
      ["pic", "Foto", "a0"],
      ["cover", "Capa", "parque"],
      ["badge", "Adesivo", -1]
    ].map(
      ([k, t, d]) => (k === "badge" ? v[k] >= 0 : v[k]?.includes("/")) && elemento(
        "button",
        {
          type: "button",
          onClick: () => patch({ [k]: d }),
          key: k
        },
        elemento(Trash2, { size: 14 }),
        "Remover ",
        t.toLowerCase()
      )
    ))), !signup && elemento("label", null, "Nome de exibição", elemento(
      "input",
      {
        required: true,
        minLength: 2,
        maxLength: 32,
        value: v.name,
        onChange: (e) => patch({ name: e.target.value })
      }
    )), elemento("label", null, "Nome de usuário", elemento("div", { className: "handleWrap" }, elemento(AtSign, { size: 18 }), elemento(
      "input",
      {
        required: true,
        autoComplete: "off",
        spellCheck: "false",
        autoCapitalize: "none",
        "aria-label": "Nome de usuário",
        autoCorrect: "off",
        value: v.handle,
        maxLength: 20,
        placeholder: "seunome",
        onChange: (e) => {
          const h = normalizeHandle(e.target.value);
          if (h !== value) {
            S("");
            patch({ handle: h });
          }
        }
      }
    ), elemento(
      "span",
      {
        "aria-live": "polite",
        className: status2 === "Livre" ? "okField" : "badField"
      },
      !validation && !unchanged ? status2 : ""
    ))), validation && elemento("small", { className: "badField" }, validation), status2 === "Tente novamente" && elemento("button", { type: "button", className: "link", onClick: () => again(retry + 1) }, "Verificar @ novamente"), status2 === "Em uso" && elemento("small", { className: "badField" }, "Este @ já tem dono. Tente outro."), elemento("label", null, elemento("span", { className: "fieldTitle5" }, "Bio ", elemento("small", null, (v.bio || "").length, "/160")), elemento(
      "textarea",
      {
        rows: 2,
        maxLength: 160,
        value: v.bio || "",
        placeholder: "O que você gosta de fazer na cidade?",
        onChange: (e) => patch({ bio: e.target.value })
      }
    )), elemento("label", null, elemento("span", { className: "fieldTitle5" }, "Localização pública ", elemento("small", null, "Opcional")), elemento(
      "input",
      {
        maxLength: 48,
        value: v.city || "",
        placeholder: "Seu bairro ou cidade",
        onChange: (e) => patch({ city: e.target.value })
      }
    )));
  }

  // Tela ou módulo · Home.jsx
  init_model();

  // Tela ou módulo · explore.js
  init_model();
  init_snaps();
  init_geo();
  init_topics();
  function inRegion(reports, point = center) {
    return reports.filter((r) => meters(pos(r), point) <= 2e3);
  }
  function groupByPoint(reports) {
    const groups = new Map();
    for (const r of reports) {
      const id = key(r);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(r);
    }
    return [...groups.values()];
  }
  function filterReports(rows, { age = 0, now, near = false, location: location2, cat = -1, sev = -1, q = "" }) {
    const text = normal(q);
    return rows.filter(
      (r) => (!age || r.time >= now - [0, 1, 7, 30][age] * day) && (!near || meters(pos(r), location2?.p) <= 2e3) && (cat === -1 || cat === r.c) && (sev === -1 || sev === r.sev) && normal(
        [r.title, spot(r), pics[r.c], r.topic || "", reading(r), r.id].join(
          " "
        )
      ).includes(text)
    );
  }
  function coordinates(text) {
    const parts = text.trim().split(/[,;\s]+/).map((x) => x ? Number(x) : NaN);
    return validPoint(parts) ? parts : null;
  }
  function prepareEditor(source, anchor) {
    const f = {
      hours: 0,
      ...source,
      chosen: Boolean(source.id || source.chosen)
    };
    if (source.id && !hasSnap(source)) delete f.photo;
    if (anchor) return { ...f, geo: anchor, place: "", chosen: false };
    return f;
  }

  // Tela ou módulo · Home.jsx
  var {
    MapPin,
    ChevronDown: ChevronDown2,
    ArrowUpRight,
    Target,
    Wallet,
    Newspaper,
    Activity,
    PencilLine,
    Trash2: Trash22
  } = window.CidadeLib.icons;
  var { Users, ChevronRight } = window.CidadeLib.icons;
  function Brand() {
    return elemento("span", { className: "bugLogo" }, elemento("i", { "aria-hidden": "true" }), "BugCity");
  }
  function CityBanner({
    go,
    switchTab,
    region,
    focus,
    all,
    draft,
    report,
    hp,
    u,
    s
  }) {
    const [scene, slide] = React.useState(0);
    const nearby = inRegion(all, focus?.point);
    const n = nearby.length, places = groupByPoint(nearby).length;
    const sp = region.endsWith(", SP");
    const label = sp ? region.slice(0, -4) : region;
    const links = [
      [Users, "Pessoas", s.users.length + " perfis", () => go("Pessoas")],
      [Target, "Missões", s.missions.length + " de 4", () => go("Missões")],
      [Wallet, "Carteira", u.xp + " XP", () => go("Carteira")],
      [Newspaper, "Notícias", "", () => switchTab(4)]
    ];
    return elemento(React.Fragment, null, elemento("div", { className: "cityIntro scene" + scene }, elemento("section", { className: "cityImage", "aria-label": "Região selecionada" }, elemento(
      "img",
      {
        key: scene,
        src: img(
          [
            region.startsWith("Avenida Paulista") ? "paulista" : "parque",
            "ibirapuera",
            "b4"
          ][scene]
        ),
        className: "cityPhoto",
        fetchPriority: "high",
        alt: ""
      }
    ), scene === 0 ? elemento("div", { className: "cityCopy" }, elemento(
      "button",
      {
        onClick: () => go("Escolher região"),
        className: "citySelect",
        title: "Escolher região"
      },
      elemento(MapPin, null),
      sp ? "São Paulo, SP" : "Escolher região",
      elemento(ChevronDown2, null)
    ), elemento("h1", { title: label }, label), elemento(
      "button",
      {
        className: "cityCount",
        onClick: () => go(
          "Na região",
          nearby.map((r) => r.id)
        )
      },
      elemento("i", null),
      n ? (n === 1 ? "1 ocorrência" : n + " ocorrências") + " em " + places + (places === 1 ? " local" : " locais") : "Nenhuma ocorrência em 2 km",
      elemento(ArrowUpRight, null)
    )) : elemento("div", { className: "cityCopy" }, elemento("small", null, scene === 1 ? "COMUNIDADE" : "MISSÃO COLETIVA"), elemento("h1", null, scene === 1 ? "Quem faz a cidade" : "Praças para todos"), elemento(
      "button",
      {
        className: "cityCount",
        onClick: () => go(scene === 1 ? "Comunidade" : "Missões")
      },
      scene === 1 ? "Ver publicações" : "Mapear acessibilidade",
      " ",
      elemento(ArrowUpRight, null)
    )), elemento(Sticker, { n: [2, 6, 8][scene], cl: "decal hero5" }), elemento(Sticker, { n: 1, cl: "heroGlimmer" }), elemento("div", { className: "pagination5" }, ["Região", "Comunidade", "Missão"].map((title, i) => elemento(
      "button",
      {
        type: "button",
        key: title,
        "aria-label": "Mostrar " + title,
        "aria-pressed": scene === i,
        onClick: () => slide(i)
      },
      elemento("i", null)
    )))), elemento("nav", { className: "shortcuts", "aria-label": "Atalhos" }, links.map(([Icon, name, detail, action], i) => elemento("button", { key: name, onClick: action }, elemento("span", { className: "shortcutIcon sc" + i }, elemento(Sticker, { n: [0, 8, 3, 6][i] })), elemento("span", null, name, detail && elemento("small", null, detail)))))), draft && elemento("div", { className: "draftBar" }, elemento("button", { onClick: () => report(draft) }, elemento(PencilLine, null), elemento("span", null, "Continuar rascunho", elemento("small", null, draft.title || "Sem título")), elemento(ArrowUpRight, null)), elemento(
      "button",
      {
        onClick: () => go("Excluir rascunho?"),
        "aria-label": "Excluir rascunho"
      },
      elemento(Trash22, null)
    )));
  }

  // Tela ou módulo · main.jsx
  init_geo();
  init_model();

  // Tela ou módulo · PhotoViewer.jsx
  init_model();
  init_snaps();

  // Tela ou módulo · shared.js
  init_model();
  var channel = "mailto:bugcityg6@gmail.com?subject=Atendimento%20BugCity";
  var uuid2 = () => crypto.randomUUID();
  var dt = (t) => new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
  var time = (t) => new Date(t).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  var date = (t) => dt(t) + " · " + time(t);
  var ago = (t) => {
    let m = Math.max(0, Math.floor((Date.now() - t) / 6e4));
    return m < 1 ? "Agora" : m < 60 ? m + " min" : m < 1440 ? Math.floor(m / 60) + " h" : dt(t);
  };
  function local2(k, v) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? v;
    } catch {
      return v;
    }
  }
  function keep(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  }
  async function copy(t, notify) {
    try {
      await navigator.clipboard.writeText(t);
      notify("Resumo copiado");
    } catch {
      window.prompt("Copie o texto", t);
    }
  }
  var dealPic = (i) => i === 3 ? "r8" : "deal" + i;
  var picFor = (c, k) => k === 1 ? "b5" : k === 2 ? "paulista" : "r" + c;

  // Tela ou módulo · PhotoViewer.jsx
  init_social();

  // Tela ou módulo · ui.jsx
  init_model();
  var { Search, ChevronRight: ChevronRight2, ChevronLeft, X: X2, SearchX } = window.CidadeLib.icons;
  var { useEffect: useEffect3, useRef: useRef3 } = window.CidadeLib.React;
  var LeafletMap = React.lazy(
    () => Promise.resolve().then(() => (init_CityMap(), CityMap_exports)).then((module) => ({ default: module.CityMap }))
  );
  var MapBoundary = class extends React.Component {
    state = { failed: false };
    static getDerivedStateFromError() {
      return { failed: true };
    }
    render() {
      return this.state.failed ? elemento("div", { className: "delayedMap", role: "alert" }, "Mapa indisponível. Use a lista de locais ou recarregue a página com conexão.") : this.props.children;
    }
  };
  function CityMap2(props) {
    return elemento(MapBoundary, null, elemento(
      React.Suspense,
      {
        fallback: elemento("div", { role: "status", className: "delayedMap" }, "Carregando mapa…")
      },
      elemento(LeafletMap, { ...props })
    ));
  }
  function Pic({ name, c = "", alt = "" }) {
    return elemento("img", { alt, className: c, src: img(name) });
  }
  function I({ i: Icon, label, fn, c = "" }) {
    return elemento(
      "button",
      {
        type: "button",
        className: "round " + c,
        "aria-label": label,
        title: label,
        onClick: fn
      },
      elemento(Icon, null)
    );
  }
  function Tabs({ a, v, set }) {
    return elemento("div", { className: "tabs" }, a.map((t, i) => elemento(
      "button",
      {
        type: "button",
        key: t,
        "aria-pressed": v === i,
        onClick: () => set(i)
      },
      t
    )));
  }
  function Row({ i: Icon, title, sub, on, extra, photo }) {
    let Tag = on ? "button" : "div";
    return elemento(Tag, { className: "row", onClick: on }, photo ? elemento(Pic, { name: photo, c: "thumb" }) : Icon ? elemento(Icon, null) : null, elemento("span", { className: "grow" }, elemento("b", null, title), sub && elemento("small", null, sub)), extra, on && elemento(ChevronRight2, { size: 17 }));
  }
  function Find({ v, set, hint, onEnter, inputRef }) {
    return elemento("label", { className: "find" }, elemento(Search, { size: 19 }), elemento(
      "input",
      {
        "aria-label": hint,
        ref: inputRef,
        type: "search",
        autoComplete: "off",
        enterKeyHint: "search",
        onKeyDown: (e) => {
          if (e.key === "Escape" && v) {
            e.stopPropagation();
            e.preventDefault();
            set("");
          }
          if (e.key === "Enter" && !e.nativeEvent.isComposing && v.trim() && onEnter) {
            e.preventDefault();
            onEnter();
          }
        },
        value: v,
        placeholder: hint,
        onChange: (e) => set(e.target.value)
      }
    ), v && elemento(I, { i: X2, label: "Limpar busca", fn: () => set("") }));
  }
  function Switch({ t, v, set }) {
    return elemento(
      "button",
      {
        role: "switch",
        "aria-checked": !!v,
        onClick: () => set(!v),
        className: "row"
      },
      elemento("span", { className: "grow" }, t),
      elemento("i", { className: "switch" })
    );
  }
  function Empty({ children }) {
    return elemento("div", { className: "empty" }, elemento(SearchX, null), children);
  }
  function Modal({ title, children, back, close, wide, cl }) {
    const ref = useRef3();
    useEffect3(() => {
      let el = ref.current;
      el.showModal();
      return () => el.close();
    }, []);
    return elemento(
      "dialog",
      {
        ref,
        "aria-label": title,
        onCancel: (e) => {
          e.preventDefault();
          close();
        },
        onClick: (e) => {
          if (e.target === ref.current) close();
        },
        className: (wide ? "wide " : "") + (cl || "")
      },
      elemento("div", { className: "inside" }, elemento("div", { className: "dhead" }, back ? elemento(I, { i: ChevronLeft, label: "Voltar", fn: back }) : elemento("span", null), elemento("h2", null, title), elemento(I, { i: X2, label: "Fechar", fn: close })), elemento("div", { className: "dbody" }, children))
    );
  }

  // Tela ou módulo · PhotoViewer.jsx
  var { useEffect: useEffect4, useRef: useRef4, useState: useState3 } = window.CidadeLib.React;
  var {
    ChevronLeft: ChevronLeft2,
    ChevronRight: ChevronRight3,
    ArrowUpRight: ArrowUpRight2,
    MapPin: MapPin3,
    Layers3,
    ImageOff
  } = window.CidadeLib.icons;
  function SnapViewer({ ids, s, go, select, uid }) {
    const [cursor, show] = useState3(0), [failed, fail] = useState3("");
    const touch = useRef4(null);
    const byId = new Map(s.reports.map((r2) => [r2.id, r2]));
    const rows = ids.map((id) => byId.get(id)).filter(hasSnap);
    const index = Math.min(cursor, rows.length - 1), r = rows[index];
    const shift = (delta) => show(
      (a) => (Math.min(a, rows.length - 1) + delta + rows.length) % rows.length
    );
    useEffect4(() => {
      if (rows.length < 2) return;
      const press = (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          shift(e.key === "ArrowRight" ? 1 : -1);
        }
      };
      window.addEventListener("keydown", press);
      return () => window.removeEventListener("keydown", press);
    }, [rows.length]);
    if (!r) return elemento(Empty, null, "Esta foto não está mais disponível.");
    const user = s.users.find((a) => a.id === r.author);
    const count = s.reports.filter(
      (a) => key(a) === key(r) && a.status !== "Retirada"
    ).length;
    return elemento("section", { className: "snapViewer", "aria-label": "Fotos das ocorrências" }, elemento(
      "div",
      {
        className: "snapSlide",
        onTouchStart: (e) => {
          const { clientX, clientY } = e.touches[0];
          touch.current = [clientX, clientY];
        },
        onTouchEnd: (e) => {
          if (!touch.current) return;
          const [x, y] = touch.current, t = e.changedTouches[0];
          touch.current = null;
          if (Math.abs(t.clientX - x) > 42 && Math.abs(t.clientY - y) < Math.abs(t.clientX - x) * 0.7)
            shift(t.clientX < x ? 1 : -1);
        }
      },
      failed === r.photo ? elemento("span", { className: "snapFailed" }, elemento(ImageOff, null), "Foto indisponível") : elemento(
        "img",
        {
          className: "snapPic",
          key: r.id,
          src: img(r.photo),
          alt: r.title,
          onError: () => fail(r.photo)
        }
      ),
      elemento("div", { className: "snapOverlay" }, elemento("div", { className: "snapHeader" }, user && elemento(
        "button",
        {
          className: "snapBy",
          onClick: () => go(uid === user.id ? "Meu perfil" : "Perfil", user.id)
        },
        elemento("img", { alt: "", src: img(user.pic) }),
        elemento("span", null, elemento("b", null, "@", handleFor(user)), elemento("small", null, ago(r.time)))
      ), elemento("span", null, index + 1, " / ", rows.length)), rows.length > 1 && elemento("div", { className: "snapArrows" }, elemento("button", { "aria-label": "Foto anterior", onClick: () => shift(-1) }, elemento(ChevronLeft2, null)), elemento("button", { "aria-label": "Próxima foto", onClick: () => shift(1) }, elemento(ChevronRight3, null))), elemento("div", { className: "snapCaption", "aria-live": "polite" }, elemento("span", null, elemento(MapPin3, { size: 15 }), spot(r)), elemento("h2", null, r.title), elemento("div", null, elemento("button", { onClick: () => select(r) }, "Ver ocorrência ", elemento(ArrowUpRight2, { size: 18 })), count > 1 && elemento("button", { onClick: () => go("No mesmo local", r) }, elemento(Layers3, { size: 16 }), count, " aqui"))))
    ), rows.length > 1 && elemento("div", { className: "snapStrip" }, rows.map((a, i) => elemento(
      "button",
      {
        key: a.id,
        ref: (el) => {
          if (el && index === i)
            el.scrollIntoView({ block: "nearest", inline: "center" });
        },
        "aria-label": a.title,
        "aria-pressed": index === i,
        onClick: () => show(i)
      },
      elemento("img", { src: img(a.photo), loading: "lazy", alt: "" })
    ))));
  }

  // Tela ou módulo · main.jsx
  init_snaps();

  // Tela ou módulo · Community.jsx
  init_snaps();
  init_model();
  init_social();
  var { useState: useState4 } = window.CidadeLib.React;
  var {
    AtSign: AtSign2,
    UserPlus,
    Check: Check2,
    UserRoundSearch,
    Bookmark,
    Heart,
    MessageCircle,
    Settings,
    MapPin: MapPin4,
    CalendarDays,
    Trash2: Trash23,
    Send,
    ArrowUpRight: ArrowUpRight3,
    CheckCheck,
    Image: Image2,
    ChevronRight: ChevronRight4,
    Ellipsis,
    Plus: Plus2,
    Copy,
    Store
  } = window.CidadeLib.icons;
  function Author({ person, go, uid, sub }) {
    if (!person) return null;
    return elemento(
      "button",
      {
        className: "byline5",
        onClick: () => go(person.id === uid ? "Meu perfil" : "Perfil", person.id)
      },
      elemento(Pic, { name: person.pic }),
      elemento("span", null, elemento("b", null, person.name), elemento("small", null, "@", handleFor(person), sub && " · " + sub))
    );
  }
  function Follow({ person, u, send }) {
    if (person.id === u.id) return null;
    const on = follows(u, person.id);
    return elemento(
      "button",
      {
        className: "follow5",
        "aria-pressed": on,
        "aria-label": (on ? "Deixar de seguir " : "Seguir ") + person.name,
        onClick: () => send(
          "follow",
          { id: person.id },
          on ? "Você deixou de seguir @" + handleFor(person) : "Seguindo @" + handleFor(person)
        )
      },
      on ? elemento(Check2, { size: 15 }) : elemento(UserPlus, { size: 15 }),
      on ? "Seguindo" : "Seguir"
    );
  }
  function SocialActions({ r, u, go, send }) {
    const liked = r.hearts?.includes(u.id) || false, saved = u.bookmarks?.includes(r.id) || false;
    return elemento("div", { className: "socialOps" }, elemento(
      "button",
      {
        className: "heart5",
        "aria-pressed": liked,
        "aria-label": liked ? "Remover curtida" : "Curtir relato",
        onClick: () => send("heart", { id: r.id })
      },
      elemento(Heart, null),
      r.hearts?.length || 0
    ), elemento(
      "button",
      {
        "aria-label": "Ver comentários",
        onClick: () => go("Comentários", r.id)
      },
      elemento(MessageCircle, null),
      r.comments?.length || 0
    ), elemento(
      "button",
      {
        "aria-pressed": saved,
        onClick: () => send(
          "bookmark",
          { id: r.id },
          saved ? "Removido dos salvos" : "Salvo no perfil"
        )
      },
      elemento(Bookmark, null),
      saved ? "Salvo" : "Salvar"
    ));
  }
  function Post(p) {
    const { r, s, go, uid } = p;
    return elemento("article", { className: "post5" }, elemento(
      Author,
      {
        person: s.users.find((a) => a.id === r.author),
        go,
        uid,
        sub: ago(r.time)
      }
    ), elemento("button", { className: "postBody", onClick: () => go("Ocorrência", r.id) }, elemento("b", null, r.title), elemento("span", null, r.desc), hasSnap(r) && elemento("img", { src: img(r.photo), alt: r.title }), elemento("small", null, elemento(MapPin4, { size: 14 }), spot(r), " · ", status(r))), elemento(SocialActions, { ...p }));
  }
  function Comments(p) {
    const { s, uid, go, send, arg, busy } = p, [text, T] = useState4(""), [del, D] = useState4(null);
    const r = s.reports.find((x) => x.id === arg && x.status !== "Retirada");
    if (!r) return elemento(Empty, null, "Relato indisponível.");
    return elemento(React.Fragment, null, elemento(
      Row,
      {
        title: r.title,
        sub: spot(r),
        photo: hasSnap(r) ? r.photo : "p" + r.c
      }
    ), elemento(
      "form",
      {
        className: "commentBox",
        onSubmit: (e) => {
          e.preventDefault();
          if (text.trim().length >= 2)
            send(
              "comment",
              { id: r.id, text },
              "Comentário publicado",
              () => T("")
            );
        }
      },
      elemento(
        "textarea",
        {
          required: true,
          maxLength: 280,
          "aria-label": "Comentário",
          rows: 3,
          value: text,
          onChange: (e) => T(e.target.value),
          placeholder: "O que você viu nesse local?"
        }
      ),
      elemento("div", { className: "line" }, elemento("small", null, text.length, "/280 · Público"), elemento("button", { disabled: busy || text.trim().length < 2, className: "follow5" }, elemento(Send, { size: 15 }), "Publicar"))
    ), !r.comments?.length && elemento("p", null, "Você pode iniciar a conversa. Evite compartilhar informações pessoais."), [...r.comments || []].reverse().map((c) => elemento("article", { className: "reply5", key: c.id }, elemento("div", { className: "line" }, elemento(
      Author,
      {
        person: s.users.find((a) => a.id === c.user),
        go,
        uid,
        sub: ago(c.time)
      }
    ), uid === c.user && elemento("button", { "aria-label": "Excluir comentário", onClick: () => D(c.id) }, elemento(Trash23, { size: 17 }))), elemento("p", null, c.text), del === c.id && elemento("div", { className: "line" }, elemento("button", { className: "link", onClick: () => D(null) }, "Cancelar"), elemento(
      "button",
      {
        className: "danger5",
        onClick: () => send(
          "uncomment",
          { id: r.id, comment: c.id },
          "Comentário removido",
          () => D(null)
        )
      },
      "Excluir comentário"
    )))));
  }
  function Directory({ page, arg, s, u, go, uid, send }) {
    const [q, Q] = useState4(""), [view, V] = useState4(
      page === "Seguidores" ? 1 : page === "Seguindo" ? 2 : 0
    );
    const person = s.users.find((a) => a.id === arg) || u;
    const list = s.users.filter(
      (a) => view === 0 ? a.id !== uid : view === 1 ? follows(a, person.id) : follows(person, a.id)
    ).filter((a) => normal(a.name + " " + handleFor(a)).includes(normal(q)));
    return elemento(React.Fragment, null, elemento(Find, { v: q, set: Q, hint: "Buscar nome ou @" }), elemento(Tabs, { a: ["Descobrir", "Seguidores", "Seguindo"], v: view, set: V }), view !== 0 && elemento("small", null, "@", handleFor(person)), !list.length && elemento(Empty, null, q ? "Nenhum perfil encontrado." : "Nenhum perfil por aqui ainda."), list.map((a) => elemento("div", { className: "peopleLine", key: a.id }, elemento(Author, { person: a, uid, go }), elemento(Follow, { person: a, u, send }))));
  }
  function SocialProfile(p) {
    const { u, s, uid, go, send, arg, page, notify, report, now } = p;
    const a = page === "Meu perfil" ? u : s.users.find((x) => x.id === arg);
    const [tab, show] = useState4(0);
    if (!a) return elemento(Empty, null, "Perfil indisponível.");
    const own = a.id === uid, full = s.reports.filter((r) => r.status !== "Retirada");
    const mine = full.filter((r) => r.author === a.id), liked = full.filter((r) => r.hearts?.includes(a.id)), saved = full.filter((r) => u.bookmarks?.includes(r.id));
    const viewed = [mine, mine.filter(hasSnap), liked, saved][tab];
    const checked = u.events.some((e) => e.token === "day" + start(now, 0));
    const year = new Date(a.joined || s.t).toLocaleDateString("pt-BR", {
      month: "short",
      year: "numeric"
    });
    return elemento("div", { className: "socialProfile" }, elemento("div", { className: "socialHero" }, elemento(
      "button",
      {
        onClick: () => go("Foto de capa", a.cover || "parque"),
        className: "socialCover",
        "aria-label": "Ampliar capa"
      },
      elemento("img", { src: img(a.cover || "parque"), alt: "" })
    ), elemento("div", { className: "socialLine" }, elemento(
      "button",
      {
        "aria-label": "Ampliar foto de perfil",
        className: "bigFace",
        onClick: () => go("Foto de perfil", a.pic)
      },
      elemento(Pic, { name: a.pic }),
      elemento(Sticker, { n: a.badge })
    ), elemento(
      "button",
      {
        className: "icon5",
        "aria-label": "Encontrar pessoas",
        onClick: () => go("Pessoas")
      },
      elemento(UserRoundSearch, null)
    ), own ? elemento(React.Fragment, null, elemento(
      "button",
      {
        className: "icon5",
        "aria-label": "Configurações da conta",
        onClick: () => go("Minha conta")
      },
      elemento(Settings, null)
    ), elemento("button", { className: "edit5", onClick: () => go("Editar perfil") }, "Editar perfil")) : elemento(Follow, { u, person: a, send }))), elemento("h2", null, a.name), elemento(
      "button",
      {
        className: "handleCopy",
        onClick: () => copy("@" + handleFor(a), () => notify("@ copiado"))
      },
      "@",
      handleFor(a),
      elemento(Copy, { size: 13 })
    ), a.bio ? elemento("p", { className: "userbio" }, a.bio) : own && elemento("button", { className: "bioLink", onClick: () => go("Editar perfil") }, "+ Adicionar uma bio"), elemento("div", { className: "tinyMeta" }, a.city && elemento("span", null, elemento(MapPin4, null), a.city), elemento("span", null, elemento(CalendarDays, null), "Desde ", year)), elemento("div", { className: "counts5" }, elemento("button", { onClick: () => go("Seguindo", a.id) }, elemento("b", null, a.following?.length || 0), " Seguindo"), elemento("button", { onClick: () => go("Seguidores", a.id) }, elemento("b", null, s.users.filter((x) => follows(x, a.id)).length), " Seguidores")), own && elemento(React.Fragment, null, elemento("div", { className: "profileTools" }, elemento("button", { onClick: () => go("Carteira") }, elemento(Sticker, { n: 3 }), elemento("span", null, elemento("b", null, u.xp, " XP"), elemento("small", null, "Carteira"))), elemento("button", { onClick: () => go("Conquistas") }, elemento(Sticker, { n: 4 }), elemento("span", null, elemento("b", null, "Nível ", Math.floor(u.total / 300) + 1), elemento("small", null, "Conquistas"))), elemento(
      "button",
      {
        onClick: () => checked ? go("Missões") : send("checkin", {}, "Check-in concluído · +2 XP")
      },
      elemento(Sticker, { n: checked ? 8 : 2 }),
      elemento("span", null, elemento("b", null, checked ? "Missões" : "Check-in"), elemento("small", null, checked ? "Explorar" : "+2 XP"))
    )), u.business && elemento(
      Row,
      {
        title: u.business.shop,
        i: Store,
        sub: "Gerenciar ofertas e cupons",
        on: () => go("Painel do parceiro")
      }
    ), !s.me && elemento("button", { className: "guest5", onClick: () => go("Minha conta") }, "Perfil de demonstração · Trocar ou sair ", elemento(ChevronRight4, { size: 16 }))), elemento("div", { className: "socialTabs" }, ["Relatos", "Mídia", "Curtidas", ...own ? ["Salvos"] : []].map(
      (x, i) => elemento("button", { key: x, "aria-pressed": tab === i, onClick: () => show(i) }, x)
    )), tab === 1 ? elemento("div", { className: "mediaGrid" }, viewed.map((r) => elemento("button", { key: r.id, onClick: () => go("Ocorrência", r.id) }, elemento(Pic, { name: r.photo, alt: r.title })))) : viewed.map((r) => elemento(Post, { key: r.id, ...p, r })), !viewed.length && elemento("div", { className: "socialEmpty" }, elemento(Sticker, { n: tab === 3 ? 7 : 6 }), elemento("b", null, [
      "Nenhum relato ainda",
      "Ainda não há fotos enviadas",
      "Nenhuma curtida ainda",
      "Seus relatos salvos aparecerão aqui"
    ][tab]), own && tab < 2 && elemento("button", { className: "bioLink", onClick: () => report() }, elemento(Plus2, { size: 16 }), "Nova ocorrência")), own && elemento("button", { className: "secondary", onClick: () => go("Minha conta") }, "Minha conta e preferências"));
  }
  function CommunityFeed(p) {
    const [view, V] = useState4(0), { s, u, go, report } = p;
    const posts = s.reports.filter((r) => r.status !== "Retirada" && (!view || follows(u, r.author))).sort((a, b) => b.time - a.time);
    return elemento(React.Fragment, null, elemento("div", { className: "line" }, elemento("button", { className: "link", onClick: () => go("Pessoas") }, elemento(UserRoundSearch, { size: 18 }), "Encontrar pessoas"), elemento("button", { className: "link", onClick: () => report() }, elemento(Plus2, { size: 18 }), "Relatar")), elemento(Tabs, { a: ["Comunidade", "Seguindo"], v: view, set: V }), !posts.length && elemento(Empty, null, view ? "Siga pessoas para acompanhar seus relatos." : "Compartilhe a primeira ocorrência."), posts.map((r) => elemento(Post, { key: r.id, ...p, r })));
  }

  // Tela ou módulo · ExploreMore.jsx
  init_model();
  var { useState: useState5 } = window.CidadeLib.React;
  var {
    LayoutGrid,
    Lightbulb,
    TrafficCone,
    Trees,
    Trash2: Trash24,
    Bike,
    Droplets,
    Users: Users2,
    HardHat,
    Armchair,
    CloudRain,
    BellRing,
    Settings: Settings2,
    ChevronRight: ChevronRight5,
    ChevronDown: ChevronDown3,
    UserRoundSearch: UserRoundSearch2,
    ArrowUpRight: ArrowUpRight4,
    Ticket,
    ShieldCheck
  } = window.CidadeLib.icons;
  function Spotlight({ cat, C, Scope, s, clearFilters, go, u }) {
    const live = s.reports.filter((r) => isActive(r)), icons = [
      TrafficCone,
      Lightbulb,
      Trash24,
      Trees,
      CloudRain,
      Armchair,
      HardHat,
      Droplets,
      Bike
    ];
    const choose = (i) => {
      Scope(0);
      clearFilters();
      C(i === cat ? -1 : i);
    };
    const [open, O] = useState5(false);
    return elemento("div", { className: "spot5" }, elemento("div", { className: "catWrap" }, elemento(
      "button",
      {
        className: "filterToggle",
        onClick: () => O(!open),
        "aria-expanded": open,
        "aria-label": open ? "Recolher categorias" : "Todas as categorias"
      },
      elemento(ChevronDown3, null)
    ), elemento("div", { className: "categoryRow " + (open ? "unfold" : "") }, ["Tudo", ...pics].map((label, i) => {
      const Icon = i ? icons[i - 1] : LayoutGrid;
      return elemento(
        "button",
        {
          "aria-pressed": cat === i - 1,
          key: label,
          onClick: () => choose(i - 1)
        },
        elemento(Icon, null),
        label,
        elemento("small", null, !i ? live.length : live.filter((a) => a.c === i - 1).length)
      );
    }))), elemento("button", { className: "peoplePill", onClick: () => go("Comunidade") }, elemento("span", null, s.users.slice(0, 3).map((a) => elemento(
      "img",
      {
        key: a.id,
        alt: "",
        src: a.pic.includes("/") ? a.pic : "./img/" + a.pic + ".webp"
      }
    ))), "Comunidade", elemento(ArrowUpRight4, null)));
  }
  function Inbox({ visible, topic, go, s }) {
    const [filter, F] = useState5("Todos");
    const match = (a) => a.from != null || a.report ? "Interações" : topic(a);
    const list = visible.filter((a) => filter === "Todos" || match(a) === filter);
    return elemento(React.Fragment, null, elemento(
      Row,
      {
        i: Settings2,
        title: "Preferências de avisos",
        on: () => go("Preferências de avisos")
      }
    ), elemento("div", { className: "filterRail" }, [
      "Todos",
      "Interações",
      "Pontos",
      "Bairro",
      "Limites",
      "Atendimento"
    ].map((f) => elemento("button", { key: f, onClick: () => F(f), "aria-pressed": filter === f }, f))), !list.length && elemento(Empty, null, "Nenhum aviso nesta seleção."), list.map((a, i) => elemento(
      Row,
      {
        key: i,
        photo: a.from != null ? s.users.find((u) => u.id === a.from)?.pic : "s" + {
          Pontos: 3,
          Bairro: 8,
          Interações: 7,
          Limites: 0,
          Atendimento: 6
        }[match(a)],
        title: a.text,
        sub: date(a.time),
        on: () => a.report ? go("Ocorrência", a.report) : a.from != null ? go("Perfil", a.from) : go(
          {
            Pontos: "Carteira",
            Atendimento: "Meus pedidos",
            Bairro: "Radar",
            Limites: "Bugie"
          }[topic(a)],
          topic(a) === "Limites" ? "alerta" : void 0
        )
      }
    )));
  }

  // Tela ou módulo · Account.jsx
  init_social();
  var { useState: useState6, useEffect: useEffect5, useRef: useRef5 } = window.CidadeLib.React;
  var {
    ArrowRight,
    ArrowLeft: ArrowLeft2,
    Eye,
    EyeOff,
    UserRound,
    Store: Store2,
    Check: Check3,
    ChevronRight: ChevronRight6,
    Download,
    Copy: Copy2
  } = window.CidadeLib.icons;
  function Secret({ label, repeat = false, value, set, current = false }) {
    const [show, toggle] = useState6(false);
    return elemento("div", { className: "passField" }, elemento("label", null, label, elemento(
      "input",
      {
        required: true,
        value,
        type: show ? "text" : "password",
        autoComplete: current ? "current-password" : "new-password",
        minLength: current ? 1 : 12,
        maxLength: 128,
        name: current ? "current-password" : repeat ? "confirmation" : "new-password",
        placeholder: repeat ? "Repita a senha" : current ? "Sua senha" : "Pelo menos 12 caracteres",
        onChange: (e) => set(e.target.value)
      }
    )), elemento(
      "button",
      {
        type: "button",
        "aria-label": (show ? "Ocultar " : "Mostrar ") + label.toLowerCase(),
        "aria-pressed": show,
        onClick: () => toggle(!show)
      },
      show ? elemento(EyeOff, null) : elemento(Eye, null)
    ));
  }
  function Action({ children, ...props }) {
    return elemento("button", { className: "blackPill", ...props }, children, elemento("span", null, elemento(ArrowRight, { size: 22 })));
  }
  function Account({ mode, change, enter }) {
    const [f, set] = useState6({
      name: "",
      email: "",
      pic: "a0",
      handle: "",
      bio: "",
      city: "",
      badge: 2,
      cover: "parque",
      shop: "",
      address: "",
      category: 0,
      current: "",
      password: "",
      repeat: "",
      key: ""
    });
    const [shop, commerce] = useState6(false), [busy, wait] = useState6(false), [err, warn] = useState6(""), [step, stepTo] = useState6(0), [key2, save] = useState6(""), [copied, confirm] = useState6(false);
    const up = mode === "signup", sign = mode === "signin", reset = mode === "recover", edit = mode === "password";
    const next = up && step === 0, identity = up && step === 1;
    const [ready, valid] = useState6(false);
    const heading = useRef5(null);
    useEffect5(() => {
      heading.current?.focus();
    }, [step, key2]);
    function type(field2, value) {
      set((a) => ({ ...a, [field2]: value }));
      warn("");
    }
    const props = (name, maxLength = 50, minLength = 2) => ({
      name,
      required: true,
      minLength,
      maxLength,
      value: f[name],
      onChange: (e) => type(name, e.target.value)
    });
    async function submit(e) {
      e.preventDefault();
      if (busy) return;
      warn("");
      if (next) {
        if (f.name.trim().length < 2 || shop && (f.shop.trim().length < 2 || f.address.trim().length < 4))
          return warn("Confira os campos antes de continuar.");
        if (!f.handle) type("handle", suggest(shop ? f.shop : f.name));
        stepTo(1);
        return;
      }
      if (identity && !key2) {
        if (ready) stepTo(2);
        else warn("Escolha um @ disponível para continuar.");
        return;
      }
      if (!sign && !key2 && (f.password !== f.repeat || f.password.trim().length < 12))
        return warn(
          f.password !== f.repeat ? "As senhas precisam ser iguais." : "Escolha uma senha com pelo menos 12 caracteres."
        );
      wait(true);
      try {
        if (key2) {
          await enter();
          return;
        }
        const payload = { email: f.email.trim(), password: f.password };
        if (edit) payload.current = f.current;
        if (reset) payload.key = f.key;
        if (up)
          Object.assign(payload, {
            ...fieldsFor(f),
            name: f.name.trim(),
            business: shop ? { shop: f.shop, address: f.address, category: +f.category } : null
          });
        const response = await request(mode, payload);
        if (response.key) {
          save(response.key);
          set({ ...f, current: "", password: "", repeat: "", key: "" });
        } else await enter();
      } catch (e2) {
        if (up && e2.message.includes("@")) stepTo(1);
        else if (up && e2.message.includes("E-mail")) stepTo(0);
        warn(e2.message);
      } finally {
        wait(false);
      }
    }
    const alert = err ? elemento("p", { className: "authError", role: "alert" }, err) : null;
    if (key2)
      return elemento("form", { className: "authForm recoveryDone", onSubmit: submit }, elemento("img", { className: "welcomeBug", src: "./img/bug.webp", alt: "Bugie" }), elemento("h1", { ref: heading, tabIndex: -1 }, up ? "Conta criada!" : "Senha alterada!"), elemento("p", null, "Guarde sua ", up ? "" : "nova ", "chave de recuperação em um lugar seguro. Ela só aparece agora e permite trocar sua senha sem receber um e-mail."), elemento("code", null, key2), elemento("div", { className: "keyTools" }, elemento(
        "button",
        {
          type: "button",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(key2);
              confirm(true);
            } catch {
              warn("Selecione a chave acima para copiar ou salve o arquivo.");
            }
          }
        },
        copied ? elemento(Check3, null) : elemento(Copy2, null),
        copied ? "Copiada" : "Copiar"
      ), elemento(
        "a",
        {
          href: "data:text/plain;charset=utf-8," + encodeURIComponent(
            "BugCity — Chave de recuperação pessoal\n" + key2 + "\nNão compartilhe esta chave."
          ),
          download: "BugCity-chave.txt"
        },
        elemento(Download, null),
        "Salvar chave"
      )), alert, elemento(Action, { disabled: busy }, edit ? "Voltar ao perfil" : up && shop ? "Acessar meu comércio" : "Acessar o mapa"));
    return elemento("form", { className: "authForm", onSubmit: submit }, !edit && elemento(
      "button",
      {
        type: "button",
        className: "returnLink",
        disabled: busy,
        onClick: () => {
          if (step) {
            stepTo(step - 1);
            warn("");
          } else change(reset ? "signin" : "welcome");
        }
      },
      elemento(ArrowLeft2, { size: 17 }),
      "Voltar"
    ), up && elemento("div", { className: "stepMarker" }, "Etapa ", step + 1, " de 3", elemento("span", null, elemento("i", { style: { width: (step + 1) * 100 / 3 + "%" } }))), elemento("h1", { ref: heading, tabIndex: -1 }, sign ? "Entrar" : next ? "Criar conta" : up ? identity ? "Deixe com a sua cara" : "Seu acesso" : edit ? "Alterar senha" : "Recuperar acesso"), next && elemento(React.Fragment, null, elemento("div", { className: "accountTypes", "aria-label": "Tipo de conta", role: "group" }, ["Pessoa física", "Comércio"].map((text, i) => elemento(
      "button",
      {
        key: text,
        type: "button",
        "aria-pressed": shop === !!i,
        onClick: () => commerce(!!i)
      },
      i ? elemento(Store2, null) : elemento(UserRound, null),
      text
    ))), elemento("label", null, shop ? "Nome do responsável" : "Nome de exibição", elemento(
      "input",
      {
        autoComplete: "name",
        placeholder: "Seu nome",
        ...props("name", 32)
      }
    ))), reset && elemento("p", null, "Informe a chave que você salvou quando criou a conta ou alterou a senha."), (next || sign || reset) && elemento("label", null, "E-mail", elemento(
      "input",
      {
        ...props("email", 150, 5),
        autoComplete: "username",
        type: "email",
        inputMode: "email",
        placeholder: "voce@exemplo.com",
        autoCapitalize: "none",
        pattern: "[^@ ]+@[^@ ]+[.][^@ ]+"
      }
    )), next && shop && elemento(React.Fragment, null, elemento("label", null, "Nome do comércio", elemento(
      "input",
      {
        autoComplete: "organization",
        placeholder: "Nome do estabelecimento",
        ...props("shop")
      }
    )), elemento("label", null, "Categoria", elemento(
      "select",
      {
        value: f.category,
        onChange: (e) => type("category", e.target.value)
      },
      ["Café", "Cultura", "Mercado", "Outros"].map((t, i) => elemento("option", { value: i, key: t }, t))
    )), elemento("label", null, "Endereço público", elemento(
      "input",
      {
        autoComplete: "street-address",
        placeholder: "Rua, número e cidade",
        ...props("address", 90, 4)
      }
    ))), identity && elemento(
      Identity,
      {
        signup: true,
        v: f,
        patch: (p) => {
          set((a) => ({ ...a, ...p }));
          warn("");
        },
        onValid: valid
      }
    ), step === 2 && elemento("input", { type: "hidden", autoComplete: "username", value: f.email }), reset && elemento("label", null, "Chave de recuperação", elemento(
      "input",
      {
        autoComplete: "off",
        placeholder: "xxxx-xxxx-xxxx-…",
        ...props("key", 64, 32)
      }
    )), edit && elemento(
      Secret,
      {
        label: "Senha atual",
        current: true,
        value: f.current,
        set: (v) => type("current", v)
      }
    ), !next && !identity && elemento(
      Secret,
      {
        current: sign,
        label: edit || reset ? "Nova senha" : "Senha",
        value: f.password,
        set: (v) => type("password", v)
      }
    ), !next && !identity && !sign && elemento(
      Secret,
      {
        repeat: true,
        label: "Confirmar senha",
        value: f.repeat,
        set: (v) => type("repeat", v)
      }
    ), sign && elemento(
      "button",
      {
        type: "button",
        className: "forgot",
        onClick: () => change("recover")
      },
      "Esqueci minha senha"
    ), step === 2 && elemento("label", { className: "consent" }, elemento("input", { type: "checkbox", required: true }), elemento("span", null, "Concordo em salvar meus dados no BugCity. Meu nome, @, bio, imagens, localização pública, relatos e pontos no mapa ficam visíveis à comunidade.", shop ? " As ofertas mostram o endereço da loja." : "")), alert, elemento(Action, { disabled: busy || identity && !ready }, busy ? "Aguarde…" : sign ? "Entrar" : next || identity ? "Continuar" : up ? "Criar conta" : "Salvar nova senha"), !edit && !reset && elemento(
      "button",
      {
        className: "swapLink",
        type: "button",
        onClick: () => change(sign ? "signup" : "signin")
      },
      sign ? "Ainda não tenho conta" : "Já tenho conta",
      elemento("b", null, sign ? "Criar conta" : "Entrar")
    ));
  }
  function Gate({ app: App2 }) {
    const [mode, change] = useState6("init"), [initial2, inside] = useState6(null), [err, warn] = useState6("");
    function move(page) {
      warn("");
      change(page);
    }
    function setDemo(on) {
      try {
        if (on) sessionStorage.setItem("previewCity", "1");
        else sessionStorage.removeItem("previewCity");
      } catch {
      }
    }
    async function demo() {
      try {
        inside(await boot());
        setDemo(true);
      } catch (e) {
        warn(e.message);
        change("welcome");
      }
    }
    async function enter() {
      const state = await request("state");
      setDemo(false);
      inside(state);
    }
    function leave(page = "welcome") {
      setDemo(false);
      inside(null);
      move(page);
      history.replaceState(null, "", location.pathname);
    }
    useEffect5(() => {
      async function start2() {
        try {
          if (sessionStorage.getItem("previewCity")) return demo();
        } catch {
        }
        try {
          if ((await request("session")).active) return await enter();
        } catch (e) {
          warn(e.message);
        }
        change("welcome");
      }
      start2();
      const out = () => leave("signin");
      window.addEventListener("session-ended", out);
      return () => window.removeEventListener("session-ended", out);
    }, []);
    useEffect5(() => {
      if (!initial2) {
        document.documentElement.style.fontSize = "100%";
        document.documentElement.dataset.theme = "light";
        document.querySelector("meta[name=theme-color]").content = "#f2f2f4";
      }
    }, [initial2]);
    if (initial2)
      return elemento(
        App2,
        {
          initial: initial2,
          onLeave: leave,
          partner: mode === "signup" && !!initial2.users.find((a) => a.id === initial2.me)?.business
        }
      );
    if (mode === "init")
      return elemento("div", { className: "starting", role: "status" }, elemento(Brand, null));
    const home = mode === "welcome";
    return elemento("main", { className: "gateway " + (home ? "landing" : "logging"), key: mode }, elemento("header", null, elemento(
      "button",
      {
        "aria-label": "BugCity · Boas-vindas",
        onClick: () => move("welcome")
      },
      elemento(Brand, null)
    ), home && elemento("button", { className: "entryLogin", onClick: () => move("signin") }, "Entrar ", elemento(ChevronRight6, { size: 16 }))), elemento("section", { className: "entryGrid" }, elemento("div", { className: "entryArt" }, elemento(Sticker, { n: 1, cl: "helloSpark" }), elemento(Sticker, { n: 3, cl: "helloBolt" }), elemento(
      "img",
      {
        src: "./img/ilha.webp",
        fetchPriority: "high",
        alt: "Bugie e um marcador de localização em uma maquete da cidade"
      }
    )), home ? elemento("div", { className: "entryHero" }, elemento("div", { className: "entryText" }, elemento("h1", null, "Sua cidade,", elemento("br", null), elemento("mark", null, "mais perto.")), elemento("p", null, "Registre ocorrências, acompanhe melhorias e ganhe benefícios no seu bairro.")), elemento("div", { className: "entryActions" }, err && elemento("p", { className: "authError", role: "alert" }, err), elemento(Action, { onClick: () => move("signup") }, "Criar conta"), elemento("button", { className: "demoLink", onClick: demo }, "Explorar demonstração ", elemento(ArrowRight, { size: 17 })))) : elemento(Account, { key: mode, mode, change: move, enter })));
  }

  // Tela ou módulo · Region.jsx
  init_snaps();
  init_geo();
  init_model();
  var { Layers: Layers2, MapPin: MapPin5 } = window.CidadeLib.icons;
  var { useState: use } = window.CidadeLib.React;
  var addressCache = new globalThis.Map();
  function Address({ query, onSelect }) {
    const [value, V] = use(query), [results, R] = use([]), [msg, M] = use(""), [wait, W] = use(false);
    async function find(e) {
      e.preventDefault();
      if (wait || value.trim().length < 3) return;
      W(true);
      R([]);
      M("");
      try {
        const url = new URL("https://nominatim.openstreetmap.org/search");
        url.search = new URLSearchParams({
          q: value.trim(),
          format: "jsonv2",
          limit: 5,
          "accept-language": "pt-BR"
        });
        const key2 = "address:" + value.trim().toLowerCase();
        let data = addressCache.get(key2);
        if (!data) {
          const last = local2("lastQuery", 0);
          if (Date.now() - last < 1300) throw Error();
          keep("lastQuery", Date.now());
          const response = await fetch(url, {
            signal: AbortSignal.timeout(1e4)
          });
          if (!response.ok) throw Error();
          data = await response.json();
          addressCache.set(key2, data);
        }
        if (!data.length) M("Sem resultados. Tente incluir a cidade.");
        R(data);
      } catch {
        M(
          "Pesquisa online indisponível. Use o GPS ou escolha o ponto diretamente no mapa."
        );
      } finally {
        W(false);
      }
    }
    return elemento(React.Fragment, null, elemento("form", { onSubmit: find, className: "flow" }, elemento("label", null, "Endereço ou cidade", elemento(
      "input",
      {
        required: true,
        minLength: 3,
        value,
        onChange: (e) => V(e.target.value),
        placeholder: "Ex. Avenida Paulista, São Paulo"
      }
    )), elemento("small", null, "A busca envia o texto informado ao Nominatim, do OpenStreetMap."), elemento("button", { className: "primary", disabled: wait }, wait ? "Buscando…" : "Buscar")), elemento("span", { role: "status" }, msg), results.map((r) => elemento(
      Row,
      {
        i: MapPin5,
        key: r.place_id,
        title: r.display_name,
        on: () => onSelect([+r.lat, +r.lon], r.name || r.display_name)
      }
    )), elemento("small", null, "© OpenStreetMap contributors"));
  }
  function RadarView({
    all,
    heat,
    Heat,
    go,
    hp,
    health,
    fields: fields2,
    zoomTo,
    focus
  }) {
    const [view, V] = use(0);
    const sets = groupByPoint(all).sort(
      (a, b) => priority(b) - priority(a) || b.length - a.length
    );
    return elemento(React.Fragment, null, elemento("div", { className: "flow" }, elemento("div", { className: "shine cityHealth" }, elemento(Sticker, { n: 8, cl: "stardust" }), "Saúde da região · Simulação", elemento("strong", null, hp, "/100"), all.length, " registros ativos em ", sets.length, " locais"), fields2.map((t, i) => elemento("div", { key: t, className: "meter" }, elemento("b", null, t), elemento("progress", { value: health[i], max: "100", "aria-label": t }), health[i])), elemento("button", { className: "secondary", onClick: () => go("Evolução do bairro") }, "Ver evolução")), elemento("div", { className: "flow" }, elemento("h2", null, "Prioridades"), elemento(
      "button",
      {
        className: "primary",
        onClick: () => {
          Heat(!heat);
          zoomTo(focus?.point || center, 15);
        }
      },
      elemento(Layers2, null),
      heat ? "Desativar mapa de calor" : "Ver mapa de calor"
    ), !sets.length && elemento("p", null, "Não há ocorrências ativas para priorizar."), elemento(Tabs, { a: ["Todos", "Alta", "Média", "Baixa"], v: view, set: V }), view > 0 && !sets.some((a) => priority(a) === 3 - view) && elemento("p", null, "Sem registros nesta prioridade."), sets.filter((a) => !view || priority(a) === 3 - view).map((a) => elemento(
      Row,
      {
        key: key(a[0]),
        photo: hasSnap(a[0]) ? a[0].photo : "p" + a[0].c,
        title: spot(a[0]),
        sub: a.length + " em aberto · " + levels[priority(a)],
        on: () => go("No mesmo local", a[0])
      }
    ))));
  }

  // Tela ou módulo · Editor.jsx
  init_snaps();
  init_topics();
  init_geo();
  init_model();
  var { ImagePlus: ImagePlus2, Check: Check4 } = window.CidadeLib.icons;
  var { useState: use2 } = window.CidadeLib.React;
  function Editor({
    onPublished,
    location: location2,
    setLocation,
    prefs,
    dark,
    f,
    Form,
    step,
    Step,
    draft,
    draftKey,
    risk,
    send,
    s,
    uid,
    go,
    root,
    notify,
    busy,
    now
  }) {
    const set = (v) => Form((a) => ({ ...a, ...v })), dup = similar(s, f, now), other = s.reports.filter(
      (a) => isActive(a) && key(a) === key(f) && a.id !== f.id
    );
    const [loading, L2] = use2(false);
    async function upload(file) {
      if (!file) return;
      if (!file.type.startsWith("image/") || file.size > 12e6)
        return notify("Selecione uma imagem de até 12 MB.");
      L2(true);
      try {
        let pic = await createImageBitmap(file), c = document.createElement("canvas"), ratio = Math.min(1, 1e3 / Math.max(pic.width, pic.height));
        c.width = pic.width * ratio;
        c.height = pic.height * ratio;
        c.getContext("2d").drawImage(pic, 0, 0, c.width, c.height);
        let jpeg = c.toDataURL("image/jpeg", 0.8);
        if (jpeg.length > 103e4) jpeg = c.toDataURL("image/jpeg", 0.58);
        if (jpeg.length > 103e4) notify("Escolha uma foto menor.");
        else set({ photo: jpeg });
        pic.close();
      } catch {
        notify("Não foi possível abrir esta imagem.");
      } finally {
        L2(false);
      }
    }
    const save = () => {
      if (keep(draftKey, f)) {
        notify("Rascunho salvo neste aparelho");
        root();
      } else notify("Sem espaço para o rascunho");
    };
    function submit(e) {
      e.preventDefault();
      if (loading || busy) return;
      if (!step && (f.title.trim().length < 4 || normal(f.title).length < 3 || f.desc.trim().length < 5))
        return notify("Detalhe melhor o título e a descrição.");
      if (!step && !validTopic(f)) return notify("Revise o valor da medição.");
      if (step > 0 && !f.chosen)
        return notify("Escolha um ponto no mapa ou um local da lista.");
      if (step === 1 && f.geo && !f.place?.trim())
        return notify("Informe o nome do local.");
      if (step < 2) {
        Step(step + 1);
        document.querySelector("dialog").scrollTop = 0;
        return;
      }
      const {
        title,
        desc,
        c,
        p,
        sev,
        hours,
        photo,
        place,
        geo,
        id,
        fixed,
        kind,
        topic,
        measurement
      } = f;
      send(
        id ? "edit" : "publish",
        {
          title: title.trim(),
          desc: desc.trim(),
          c,
          p,
          sev,
          hours,
          photo: photo || picFor(c, kind),
          demoPhoto: hasSnap(f),
          place: place?.trim(),
          geo,
          kind,
          topic,
          measurement,
          chosen: f.chosen,
          id,
          fixed
        },
        null,
        (next) => {
          if (draft && draft.id === id) {
            try {
              localStorage.removeItem(draftKey);
            } catch {
            }
          }
          const saved = next.reports.find(
            (a) => a.id === (id || next.reports[0].id)
          );
          onPublished(saved);
          notify(
            assess(next, uid, Date.now()).until ? "Relato salvo. O Bugie enviou um aviso sobre a pausa." : id ? "Alterações salvas" : "Relato publicado · ID " + next.reports[0].id
          );
        }
      );
    }
    if (!f.id && risk.until)
      return elemento(React.Fragment, null, elemento(Pic, { name: "bug", c: "bughead" }), elemento("h2", null, "Pausa nas publicações"), elemento("p", null, "O Bugie percebeu um volume alto. Limite de 3 relatos em 10 minutos ou 5 por dia. Tente novamente em ", date(risk.until), ". Você ainda pode consultar o mapa."), elemento(
        "button",
        {
          className: "primary",
          onClick: () => go("Atendimento", "Revisão do limite de publicações")
        },
        "Pedir revisão"
      ));
    return elemento("form", { onSubmit: submit, className: "flow" }, elemento(
      "ol",
      {
        className: "steps",
        "aria-label": "Progresso do registro",
        "aria-live": "polite"
      },
      ["Detalhes", "Local", "Revisão"].map((name, i) => elemento(
        "li",
        {
          key: name,
          "aria-current": step === i ? "step" : void 0,
          className: i <= step ? "complete" : ""
        },
        elemento("span", null, i < step ? elemento(Check4, null) : i + 1),
        name
      ))
    ), !step ? elemento(React.Fragment, null, draft && !f.id && !f.title && !f.desc && elemento(
      "button",
      {
        type: "button",
        className: "secondary",
        onClick: () => Form(draft)
      },
      "Continuar rascunho"
    ), elemento(
      Tabs,
      {
        a: kinds,
        v: f.kind || 0,
        set: (i) => {
          if (i === (f.kind || 0)) return;
          const [topic, c] = options[i][0];
          set({
            kind: i,
            c,
            topic,
            measurement: "",
            title: !f.title || f.title === f.topic ? topic : f.title,
            sev: i ? 0 : 1,
            fixed: false,
            hours: i === 2 ? 2 : 24,
            photo: f.photo?.startsWith("data:") || f.photo?.startsWith("/api/image/") ? f.photo : void 0
          });
        }
      }
    ), elemento("label", null, "Categoria", elemento(
      "select",
      {
        value: f.topic || options[0].find((o) => o[1] === f.c)?.[0],
        onChange: (e) => {
          const topic = e.target.value;
          set({
            topic,
            hours: f.id ? f.hours : f.kind === 2 || [
              "Alagamento",
              "Ciclovia bloqueada",
              "Trânsito intenso"
            ].includes(topic) ? 2 : 24,
            fixed: false,
            c: options[f.kind || 0].find((o) => o[0] === topic)[1],
            measurement: "",
            title: !f.title || f.title === f.topic ? topic : f.title,
            photo: f.photo?.startsWith("data:") || f.photo?.startsWith("/api/image/") ? f.photo : void 0
          });
        }
      },
      options[f.kind || 0].map(([name]) => elemento("option", { key: name }, name))
    )), f.kind === 2 && (f.topic === "Temperatura" ? elemento("label", null, "Temperatura medida (°C)", elemento(
      "input",
      {
        type: "number",
        inputMode: "decimal",
        min: "-90",
        max: "65",
        step: "0.1",
        required: true,
        placeholder: "Ex. 25,5",
        value: f.measurement ?? "",
        onChange: (e) => set({ measurement: e.target.value })
      }
    )) : elemento("label", null, f.topic === "Nível da água na rua" ? "Até onde a água chega?" : "Como está a chuva?", elemento(
      "select",
      {
        required: true,
        value: f.measurement || "",
        onChange: (e) => set({ measurement: e.target.value })
      },
      elemento("option", { value: "" }, "Selecione"),
      choices[f.topic]?.map((x) => elemento("option", { key: x }, x))
    ))), elemento("label", null, "Título", elemento(
      "input",
      {
        required: true,
        minLength: "4",
        maxLength: "65",
        placeholder: "O que aconteceu?",
        value: f.title,
        onChange: (e) => set({ title: e.target.value })
      }
    )), elemento("label", null, "Descrição", elemento(
      "textarea",
      {
        required: true,
        minLength: "5",
        maxLength: "600",
        placeholder: "Descreva o que você observou.",
        value: f.desc,
        onChange: (e) => set({ desc: e.target.value })
      }
    )), !f.kind && elemento(React.Fragment, null, elemento("b", null, "Gravidade"), elemento("div", { className: "chips" }, levels.map((t, i) => elemento(
      "button",
      {
        key: t,
        type: "button",
        "aria-pressed": f.sev === i,
        onClick: () => set({ sev: i })
      },
      t
    )))), elemento("label", { className: "photoInput" }, elemento("span", null, elemento(ImagePlus2, null), f.photo ? "Trocar foto" : "Adicionar foto", " · opcional"), elemento(
      "input",
      {
        type: "file",
        accept: "image/*",
        onChange: (e) => {
          const file = e.target.files[0];
          e.target.value = "";
          upload(file);
        }
      }
    )), f.photo && elemento(
      "button",
      {
        type: "button",
        className: "photoClear",
        onClick: () => set({ photo: void 0 })
      },
      elemento(Pic, { name: f.photo, c: "thumb" }),
      "Remover foto"
    ), elemento("small", null, "A foto e seu avatar aparecerão no mapa. Evite rostos, placas e endereços privados. Sem foto, o mapa mostra só o símbolo da categoria.")) : step === 1 ? elemento(React.Fragment, null, elemento("b", null, "Onde aconteceu?"), elemento(
      CityMap2,
      {
        pick: pos(f),
        hasSelection: f.chosen,
        onPick: (p) => set({ geo: p, place: "", chosen: true }),
        ...{ location: location2, setLocation, prefs, dark, notify }
      }
    ), elemento("small", null, f.chosen ? pointText(pos(f)) : "Nenhum ponto selecionado", " · Toque no mapa, use o GPS ou escolha um local na lista."), elemento("label", null, "Local", elemento(
      "select",
      {
        required: true,
        value: !f.chosen ? "" : f.geo ? -1 : f.p,
        onChange: (e) => set({
          p: +e.target.value,
          geo: void 0,
          place: "",
          chosen: true
        })
      },
      elemento("option", { value: "", disabled: true }, "Escolher local"),
      f.chosen && f.geo && elemento("option", { value: "-1" }, "Ponto no mapa"),
      spots.map((p, i) => elemento("option", { key: p, value: i }, p))
    )), f.chosen && f.geo && elemento("label", null, "Nome do ponto", elemento(
      "input",
      {
        required: true,
        maxLength: "50",
        value: f.place || "",
        placeholder: "Ex. Entrada do parque",
        onChange: (e) => set({ place: e.target.value })
      }
    )), elemento("label", null, "Validade", elemento(
      "select",
      {
        value: f.fixed ? "fixed" : f.hours,
        onChange: (e) => set({
          fixed: e.target.value === "fixed",
          hours: +e.target.value || 0
        })
      },
      elemento("option", { value: "1" }, "1 hora"),
      elemento("option", { value: "2" }, "2 horas"),
      elemento("option", { value: "24" }, "24 horas"),
      elemento("option", { value: "168" }, "7 dias"),
      elemento("option", { value: "0" }, "Até a resolução"),
      f.kind === 1 && (!f.id || f.fixed) && elemento("option", { value: "fixed" }, "Melhoria permanente")
    )), elemento("small", null, "O ponto ficará visível no mapa. Evite marcar endereços particulares.")) : elemento(React.Fragment, null, elemento("h3", null, "Confira antes de publicar"), hasSnap(f) ? elemento(Pic, { name: f.photo, c: "hero" }) : elemento("span", { className: "emojiPlate" }, elemento(Pic, { name: "p" + f.c, alt: pics[f.c] }), elemento("small", null, "Sem foto · símbolo no mapa")), elemento("h2", null, f.title), elemento("p", null, f.desc), elemento("b", null, spot(f), " · ", reading(f) || levels[f.sev]), elemento("small", null, f.topic || pics[f.c], " ·", " ", f.fixed ? "Permanente" : f.hours ? f.hours + " h" : "Até a resolução"), dup && elemento("p", { role: "alert" }, "Possível duplicata. Abra o relato para confirmar ou ajuste os dados."), other.length > 0 && elemento("h3", null, "No mesmo ponto"), (dup && !other.includes(dup) ? [dup, ...other] : other).map((a) => elemento(
      "button",
      {
        key: a.id,
        type: "button",
        className: "secondary",
        onClick: () => go("Ocorrência", a.id)
      },
      "#",
      a.id,
      " · ",
      a.title
    ))), elemento(
      "button",
      {
        className: "primary",
        disabled: loading || busy || step === 2 && !!dup
      },
      step === 2 ? f.id ? "Salvar alterações" : "Publicar ocorrência" : step === 1 ? "Revisar relato" : "Continuar"
    ), step > 0 && elemento(
      "button",
      {
        type: "button",
        className: "secondary",
        onClick: () => {
          Step(step - 1);
          document.querySelector("dialog").scrollTop = 0;
        }
      },
      "Voltar"
    ), !f.id && elemento("button", { type: "button", className: "link saveDraft", onClick: save }, "Salvar rascunho"));
  }

  // Tela ou módulo · Ranking.jsx
  init_social();
  init_model();
  var { ChevronRight: ChevronRight7, Info, X: X3, Medal } = window.CidadeLib.icons;
  var { useState: use3, useEffect: useEffect6 } = window.CidadeLib.React;
  function Ranking({ s, uid, u, now, go }) {
    const [circle, C] = use3(false);
    const [period, K] = use3(1), [q, Q] = use3(""), [detail, D] = use3(null), [rules, R] = use3(false);
    useEffect6(() => {
      if (detail !== null) {
        const el = document.querySelector(".rankingGrid .detail");
        el?.scrollIntoView({ block: "nearest" });
      }
    }, [detail]);
    const list = s.users.filter((a) => !a.private && (!circle || a.id === uid || follows(u, a.id))).map((a) => ({ ...a, pts: score(s, a, period, now) })).sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
    const me = list.findIndex((a) => a.id === uid), user = list.find((a) => a.id === detail);
    return elemento("div", { className: "rankingGrid" }, elemento("div", { className: "flow podiumPanel" }, elemento("div", { className: "rankSwitch" }, elemento(
      "button",
      {
        "aria-pressed": !circle,
        onClick: () => {
          C(false);
          D(null);
        }
      },
      "Toda a cidade"
    ), elemento(
      "button",
      {
        "aria-pressed": circle,
        onClick: () => {
          C(true);
          D(null);
        }
      },
      "Meu círculo"
    )), elemento(
      Tabs,
      {
        a: ["Hoje", "Semana", "Mês"],
        v: period,
        set: (i) => {
          K(i);
          D(null);
        }
      }
    ), elemento("div", { className: "line" }, elemento("small", null, "São Paulo · Desde ", dt(start(now, period))), elemento("button", { className: "link", onClick: () => R(!rules) }, elemento(Info, { size: 16 }), "Regras")), rules && elemento("p", null, "Relato aprovado +20, resolução validada +10, confirmação +5, primeira curtida +3 e check-in diário +2. Os resgates não reduzem o ranking. Em empate, usamos ordem alfabética. Repetir a mesma categoria no raio de 30 m não gera créditos extras para o autor enquanto o primeiro relato estiver ativo."), elemento(
      "div",
      {
        className: "podium",
        style: !list.length ? { display: "none" } : list.length === 1 ? { display: "flex", justifyContent: "center" } : void 0
      },
      [1, 0, 2].map((i) => {
        let a = list[i];
        return a && elemento(
          "button",
          {
            key: i,
            className: "pod pod" + i,
            "aria-expanded": a.id === detail,
            onClick: () => D(a.id === detail ? null : a.id)
          },
          elemento("div", { className: "portrait" }, elemento(Pic, { name: a.pic }), elemento(Medal, null)),
          elemento("b", null, a.name),
          elemento("small", null, a.pts, " pts"),
          elemento("div", { className: "step" }, i + 1)
        );
      })
    ), user && elemento(
      "div",
      {
        className: "detail",
        role: "region",
        "aria-label": "Detalhes do participante"
      },
      elemento(
        Row,
        {
          photo: user.pic,
          title: user.name + " · " + user.pts + " pts",
          sub: "@" + handleFor(user),
          extra: elemento(I, { i: X3, label: "Ocultar detalhes", fn: () => D(null) })
        }
      ),
      elemento(
        "button",
        {
          className: "secondary",
          onClick: () => go(user.id === uid ? "Meu perfil" : "Perfil", user.id)
        },
        "Ver perfil e relatos"
      ),
      elemento("div", { className: "stats" }, elemento("b", null, s.reports.filter(
        (a) => a.author === user.id && a.status !== "Retirada"
      ).length, elemento("small", null, "Relatos")), elemento("b", null, s.reports.filter((a) => a.votes.includes(user.id)).length, elemento("small", null, "Confirmações")), elemento("b", null, user.total, elemento("small", null, "XP total"))),
      elemento("small", null, "Nível ", 1 + Math.floor(user.total / 300), " ·", " ", 300 - user.total % 300, " XP até o próximo nível"),
      elemento(
        "progress",
        {
          "aria-label": "Progresso no nível",
          value: user.total % 300,
          max: "300"
        }
      ),
      user.id === uid && elemento("button", { className: "secondary", onClick: () => go("Conquistas") }, "Minhas conquistas")
    ), me >= 0 ? elemento(
      "button",
      {
        className: "myplace",
        onClick: () => D(detail === uid ? null : uid),
        "aria-expanded": detail === uid
      },
      elemento("span", null, elemento("b", null, me + 1, "º · Sua posição"), elemento("small", null, me > 0 ? list[me - 1].pts - list[me].pts + 1 + " pts para ultrapassar " + list[me - 1].name : "Você está na liderança")),
      elemento("b", null, list[me].pts, " pts"),
      elemento(ChevronRight7, null)
    ) : elemento("p", null, "Seu perfil está fora da classificação.")), elemento("div", { className: "flow standings" }, elemento("button", { className: "link", onClick: () => go("Pessoas") }, "Descobrir pessoas"), elemento("div", { className: "line" }, elemento("h3", null, "Classificação"), elemento("small", null, list.length, " ", list.length === 1 ? "participante" : "participantes")), elemento(Find, { v: q, set: Q, hint: "Buscar nome ou @" }), list.map(
      (a, i) => normal(a.name + " " + handleFor(a)).includes(normal(q)) && elemento(
        "button",
        {
          className: "rankrow " + (a.id === uid ? "mine" : ""),
          key: a.id,
          onClick: (e) => {
            D(a.id);
            if (a.id === detail)
              document.querySelector(".rankingGrid .detail")?.scrollIntoView({ block: "center" });
          }
        },
        elemento("span", null, i + 1),
        elemento(Pic, { name: a.pic }),
        elemento("b", { className: "grow" }, a.name, elemento("small", null, "@", handleFor(a))),
        a.pts,
        " pts"
      )
    ), !list.some(
      (a) => normal(a.name + " " + handleFor(a)).includes(normal(q))
    ) && elemento(Empty, null, "Nenhum participante encontrado"), elemento("button", { className: "secondary", onClick: () => go("Conquistas") }, "Minhas conquistas e missões")));
  }

  // Tela ou módulo · Commerce.jsx
  init_model();
  var { Heart: Heart2, ArrowUpRight: ArrowUpRight5, Clock } = window.CidadeLib.icons;
  var { Star, Store: Store3, Medal: Medal2, Ticket: Ticket2 } = window.CidadeLib.icons;
  var { QRCodeSVG } = window.CidadeLib;
  var { useState: use4 } = window.CidadeLib.React;
  function Scan({ code, notify }) {
    if (!("BarcodeDetector" in window)) return null;
    async function scan(e) {
      let file = e.target.files?.[0];
      if (!file) return;
      e.target.value = "";
      try {
        const bitmap = await createImageBitmap(file), results = await new window.BarcodeDetector({
          formats: ["qr_code"]
        }).detect(bitmap);
        bitmap.close();
        const raw = results[0]?.rawValue;
        if (!/^[a-z0-9]{8}$/i.test(raw)) throw Error();
        code(raw.toUpperCase());
      } catch {
        notify("Não foi possível ler o QR. Digite o código de oito caracteres.");
      }
    }
    return elemento("label", null, "Ler imagem do QR Code", elemento(
      "input",
      {
        type: "file",
        accept: "image/*",
        capture: "environment",
        onChange: scan
      }
    ));
  }
  function Economy({
    page,
    arg,
    s,
    u,
    uid,
    go,
    root,
    send,
    notify,
    now,
    busy
  }) {
    const [fav, F] = use4(false), [can, Can] = use4(false), [order, Sort] = use4("Em destaque");
    const [tab, A] = use4(0), [q, Q] = use4(""), [code, Code] = use4(""), [shop, Shop] = use4(u.business?.category ?? 0), [editor, E] = use4(false);
    const list = s.offers, offer = list.find((a) => a.id === arg), coupon = s.coupons.find((a) => a.code === arg && a.user === uid), mine = s.coupons.filter((a) => a.user === uid);
    const balance = elemento("button", { className: "line", onClick: () => go("Carteira") }, elemento("b", null, "Saldo disponível"), elemento("span", { className: "link" }, elemento(Star, { size: 17 }), u.xp, " XP"));
    const save = (o) => elemento(
      "button",
      {
        className: "favHeart",
        "aria-pressed": !!u.favorites?.includes(o.id),
        "aria-label": "Favoritar " + o.shop,
        onClick: () => send("favorite", { id: o.id })
      },
      elemento(Heart2, null)
    );
    const show = (o) => elemento("article", { className: "dealCell", key: o.id }, elemento("button", { className: "dealInfo", onClick: () => go("Oferta", o.id) }, elemento(Pic, { name: dealPic(o.pic) }), elemento("span", { className: "dealCaption" }, elemento("b", null, o.title), elemento("small", null, o.shop)), elemento("span", { className: "dealPrice" }, elemento("b", null, o.cost, " XP"), elemento("small", null, o.stock, " restantes"))), save(o));
    const state = (c) => c.used ? "Utilizado" : list.find((a) => a.id === c.offer)?.until <= now ? "Expirado" : "Ativo";
    if (page === "Carteira")
      return elemento(React.Fragment, null, elemento("div", { className: "shine" }, "Saldo disponível", elemento("strong", null, u.xp, " XP"), u.total, " XP acumulados"), elemento("button", { className: "primary", onClick: () => go("Benefícios") }, "Explorar benefícios"), elemento(Row, { i: Medal2, title: "Conquistas", on: () => go("Conquistas") }), elemento(Row, { i: Star, title: "Como ganhar XP", on: () => go("Bugie", "ganhar") }), elemento(Row, { title: "Meus cupons", i: Ticket2, on: () => go("Meus cupons") }), elemento("h3", null, "Extrato"), u.events.map((a) => elemento(
        Row,
        {
          key: a.token,
          title: a.why,
          sub: date(a.time),
          extra: elemento("b", null, a.xp > 0 ? "+" : "", a.xp, " XP")
        }
      )), elemento(
        Row,
        {
          title: "Saldo inicial",
          sub: s.me ? "Abertura da conta" : "Demonstração",
          extra: elemento("b", null, u.xp - u.events.reduce((a, b) => a + b.xp, 0), " XP")
        }
      ), elemento("small", null, "XP é um benefício do projeto e não tem valor em dinheiro."));
    if (page === "Meus cupons")
      return elemento(React.Fragment, null, elemento(Tabs, { a: ["Todos", "Ativos", "Encerrados"], v: tab, set: A }), mine.filter((c) => !tab || tab === 1 === (state(c) === "Ativo")).map((c) => {
        let a = list.find((o) => o.id === c.offer);
        return elemento(
          Row,
          {
            key: c.code,
            title: a.shop,
            photo: dealPic(a.pic),
            sub: a.title + " · " + state(c),
            on: () => go("Cupom", c.code)
          }
        );
      }), !mine.length && elemento("p", null, "Nenhum resgate até agora."), elemento("button", { className: "secondary", onClick: () => go("Benefícios") }, "Explorar ofertas"));
    if (page === "Cupom" && coupon) {
      let a = list.find((o) => o.id === coupon.offer);
      return elemento("div", { className: "ticket" }, elemento(Pic, { name: dealPic(a.pic), c: "hero" }), elemento("h2", null, a.shop), elemento("p", null, a.title, " · ", state(coupon)), state(coupon) === "Ativo" && elemento(QRCodeSVG, { value: coupon.code, size: 190, marginSize: 3 }), elemento("h2", null, coupon.code), elemento("small", null, "Uso único · Até ", dt(a.until), s.me ? "" : " · Demonstração"), elemento("button", { className: "secondary", onClick: () => copy(coupon.code, notify) }, "Copiar código"), elemento("button", { className: "primary", onClick: () => root("Meus cupons") }, "Meus cupons"));
    }
    if (page === "Loja")
      return elemento(React.Fragment, null, elemento(Pic, { name: "b" + offer.pic, c: "hero" }), elemento("h2", null, offer.shop), elemento("p", null, offer.address || spots[offer.pic], s.me ? "" : " · Demonstração"), list.filter(
        (a) => a.pic === offer.pic && (a.owner ?? null) === (offer.owner ?? null)
      ).map(show));
    if (page === "Oferta") {
      let c = mine.find((a) => a.offer === offer.id);
      return elemento(React.Fragment, null, elemento(Pic, { name: dealPic(offer.pic), c: "hero" }), elemento("div", { className: "line dealLine" }, elemento("h2", null, offer.title), save(offer)), elemento(
        Row,
        {
          i: Store3,
          title: offer.shop,
          sub: "Conhecer a loja",
          on: () => go("Loja", arg)
        }
      ), elemento("p", null, offer.terms), elemento("small", null, "Até ", dt(offer.until), " · ", offer.stock, " disponíveis · Um por pessoa"), balance, c ? elemento("button", { className: "primary", onClick: () => go("Cupom", c.code) }, "Ver meu cupom") : elemento(
        "button",
        {
          className: "primary",
          disabled: offer.owner === uid || !offer.stock || offer.until <= now || u.xp < offer.cost,
          onClick: () => go("Confirmar resgate", arg)
        },
        offer.owner === uid ? "Oferta do seu comércio" : offer.stock === 0 ? "Esgotado" : offer.until <= now ? "Expirada" : u.xp < offer.cost ? "Saldo insuficiente" : "Resgatar por " + offer.cost + " XP"
      ));
    }
    if (page === "Confirmar resgate")
      return elemento(React.Fragment, null, elemento(Row, { photo: dealPic(offer.pic), title: offer.shop, sub: offer.title }), elemento("p", null, "Usar ", offer.cost, " XP? Seu saldo passará de ", u.xp, " para", " ", u.xp - offer.cost, " XP."), elemento(
        "button",
        {
          className: "primary",
          disabled: busy,
          onClick: () => send(
            "redeem",
            { id: arg },
            "Resgate concluído",
            (next) => root("Cupom", next.coupons[0].code)
          )
        },
        "Confirmar resgate"
      ));
    if (page === "Painel do parceiro") {
      if (!u.business && typeof uid !== "number")
        return elemento(React.Fragment, null, elemento("p", null, "Entre com um perfil de comércio para publicar ofertas e validar cupons."), elemento("button", { className: "primary", onClick: () => go("Entrar") }, "Entrar"), elemento("button", { className: "secondary", onClick: () => go("Criar conta") }, "Criar conta"));
      const shopName = u.business?.shop || list.find((a) => a.id === shop)?.shop, os = list.filter(
        (a) => u.business ? a.owner === uid : a.owner == null && a.pic === shop
      ), cs = s.coupons.filter((c2) => os.some((o) => o.id === c2.offer)), c = cs.find((c2) => c2.code === code.trim().toUpperCase());
      return elemento(React.Fragment, null, u.business ? elemento(React.Fragment, null, elemento("h2", null, shopName), elemento("small", null, u.business.address)) : elemento(
        "select",
        {
          "aria-label": "Loja de demonstração",
          value: shop,
          onChange: (e) => {
            Shop(+e.target.value);
            Code("");
          }
        },
        [0, 1, 2, 3].filter((i) => list.some((o) => o.id === i)).map((i) => elemento("option", { value: i, key: i }, list.find((a) => a.id === i).shop))
      ), elemento("div", { className: "stats" }, elemento("b", null, os.reduce((x, a) => x + a.stock, 0), elemento("small", null, "Em estoque")), elemento("b", null, cs.length, elemento("small", null, "Resgatados")), elemento("b", null, cs.filter((a) => a.used).length, elemento("small", null, "Usados"))), elemento(Scan, { code: Code, notify }), elemento("label", null, "Validar cupom", elemento(
        "input",
        {
          value: code,
          maxLength: "8",
          placeholder: "Código do cliente",
          onChange: (e) => Code(e.target.value)
        }
      )), code && elemento("p", null, c ? list.find((a) => a.id === c.offer).title + " · " + state(c) : "Código não encontrado nesta loja"), elemento(
        "button",
        {
          className: "primary",
          disabled: !c || state(c) !== "Ativo",
          onClick: () => send("use", { shop, code: c.code }, "Utilização confirmada")
        },
        "Confirmar utilização"
      ), elemento("button", { className: "secondary", onClick: () => E(!editor) }, editor ? "Cancelar" : "Criar oferta"), editor && elemento(
        "form",
        {
          className: "flow",
          onSubmit: (e) => {
            e.preventDefault();
            let v = Object.fromEntries(new FormData(e.target));
            send(
              "offer",
              {
                ...v,
                shop: shopName,
                owner: u.business ? uid : null,
                address: u.business?.address,
                pic: shop,
                stock: +v.stock,
                cost: +v.cost,
                until: now + day * Number(v.days)
              },
              "Oferta publicada",
              () => E(false)
            );
          }
        },
        [
          ["title", "Benefício"],
          ["terms", "Condições"],
          ["stock", "Quantidade"],
          ["cost", "Custo em XP"],
          ["days", "Validade em dias"]
        ].map(([k, t], i) => elemento("label", { key: k }, t, elemento(
          "input",
          {
            name: k,
            type: i < 2 ? "text" : "number",
            required: true,
            maxLength: i ? 160 : 45,
            min: "1",
            max: "10000"
          }
        ))),
        elemento("button", { className: "primary" }, "Publicar oferta")
      ), os.map((a) => elemento(
        Row,
        {
          key: a.id,
          title: a.title,
          sub: a.stock + " disponíveis · " + a.cost + " XP",
          photo: dealPic(a.pic),
          on: () => go("Oferta", a.id)
        }
      )), elemento(
        Row,
        {
          photo: "bug",
          title: "Ajuda para comerciantes",
          on: () => go("Bugie", "loja")
        }
      ));
    }
    const filtered = list.filter(
      (a) => a.until > now && a.stock > 0 && (!tab || tab === a.pic + 1) && normal(a.shop + a.title).includes(normal(q)) && (!fav || u.favorites?.includes(a.id)) && (!can || a.cost <= u.xp && a.owner !== uid && !mine.some((c) => c.offer === a.id))
    ).sort(
      (a, b) => order === "Menor custo" ? a.cost - b.cost : order === "Termina antes" ? a.until - b.until : 0
    );
    return elemento(React.Fragment, null, elemento("div", { className: "shopSpot flow" }, balance, (() => {
      const feature = filtered[0];
      return feature && elemento(
        "button",
        {
          className: "campaign offer" + feature.pic,
          onClick: () => go("Oferta", feature.id)
        },
        elemento(Pic, { name: dealPic(feature.pic) }),
        elemento(Sticker, { n: 5, cl: "stardust" }),
        elemento("h2", null, feature.title),
        feature.shop,
        " · ",
        feature.cost,
        " XP"
      );
    })()), elemento("div", { className: "shopList flow" }, elemento(Find, { v: q, set: Q, hint: "Buscar lojas ou descontos" }), elemento(
      Tabs,
      {
        a: ["Todas", "Café", "Cultura", "Mercado", "Outros"],
        v: tab,
        set: A
      }
    ), elemento("div", { className: "dealTools" }, elemento("button", { "aria-pressed": fav, onClick: () => F(!fav) }, elemento(Heart2, null), "Favoritos"), elemento("button", { "aria-pressed": can, onClick: () => Can(!can) }, "No meu saldo"), elemento(
      "select",
      {
        "aria-label": "Ordenar ofertas",
        value: order,
        onChange: (e) => Sort(e.target.value)
      },
      ["Em destaque", "Menor custo", "Termina antes"].map((x) => elemento("option", { key: x }, x))
    )), elemento("div", { className: "dealGallery" }, filtered.map(show)), !filtered.length && !!list.length && elemento(
      "button",
      {
        className: "link",
        onClick: () => {
          A(0);
          F(false);
          Can(false);
          Q("");
        }
      },
      "Limpar filtros"
    ), !filtered.length && elemento(Empty, null, list.length ? "Sem ofertas nesta seleção" : u.business ? "Sua vitrine está pronta. Publique sua primeira oferta no painel do parceiro." : "As ofertas vão aparecer aqui quando os comércios da região publicarem benefícios.")), elemento("div", { className: "shopLinks" }, elemento(Row, { i: Ticket2, title: "Meus cupons", on: () => go("Meus cupons") }), (!s.me || u.business) && elemento(
      Row,
      {
        i: Store3,
        title: "Painel do parceiro",
        sub: u.business?.shop || "Área do comércio",
        on: () => go("Painel do parceiro")
      }
    )));
  }

  // Tela ou módulo · News.jsx
  init_model();
  var { Heart: Heart3, Bookmark: Bookmark2, Target: Target2, Share2 } = window.CidadeLib.icons;
  var { useState: use5 } = window.CidadeLib.React;
  function News({ arg, s, u, send, go, notify }) {
    const [tab, A] = use5(0), [q, Q] = use5(""), [cat, C] = use5("Tudo");
    const matches = ([title, theme], i) => (!tab || u.saved.includes(i)) && (cat === "Tudo" || cat === theme) && normal(title + theme).includes(normal(q));
    if (arg != null) {
      let [t, cat2, p, body] = articles[arg];
      return elemento(React.Fragment, null, elemento(Pic, { name: p, c: "hero" }), elemento("small", null, cat2, " · Jornal da Praça · Demonstração · ", dt(s.t - arg * day)), elemento("h2", null, t), elemento("p", null, body), elemento("div", { className: "chips" }, elemento(
        "button",
        {
          "aria-pressed": u.likes.includes(arg),
          onClick: () => send("like", { id: arg })
        },
        elemento(Heart3, null),
        "Curtir"
      ), elemento(
        "button",
        {
          "aria-pressed": u.saved.includes(arg),
          onClick: () => send("save", { id: arg })
        },
        elemento(Bookmark2, null),
        "Salvar"
      ), elemento(
        I,
        {
          i: Share2,
          label: "Copiar notícia",
          fn: () => copy(t + " — " + body, notify)
        }
      )), elemento("h3", null, "Leia também"), articles.map(
        ([name, theme, pic], i) => i !== arg && elemento(
          Row,
          {
            key: name,
            photo: pic,
            title: name,
            sub: theme,
            on: () => go("Matéria", i)
          }
        )
      ), !arg && elemento(Row, { i: Target2, title: "Praças para todos", on: () => go("Missões") }));
    }
    return elemento(React.Fragment, null, elemento("div", { className: "newsTools" }, elemento(Find, { v: q, set: Q, hint: "Buscar notícias" }), elemento(Tabs, { a: ["Recentes", "Salvas"], v: tab, set: A })), elemento("div", { className: "filterRail" }, ["Tudo", ...new Set(articles.map((a) => a[1]))].map((x) => elemento("button", { "aria-pressed": cat === x, key: x, onClick: () => C(x) }, x))), articles.map(
      ([t, c, p], i) => matches(articles[i], i) && elemento("article", { key: t, className: "newsCell" }, elemento("button", { className: "story", onClick: () => go("Matéria", i) }, elemento(Pic, { name: p }), elemento("span", null, elemento("small", null, c, " · ", dt(s.t - i * day)), elemento("b", null, t))), elemento(
        "button",
        {
          className: "favHeart",
          "aria-pressed": u.saved.includes(i),
          "aria-label": "Salvar " + t,
          onClick: () => send("save", { id: i })
        },
        elemento(Bookmark2, null)
      ))
    ), !articles.some(matches) && elemento(Empty, null, tab ? "Nenhuma matéria salva nesta seleção" : "Nenhuma matéria encontrada"));
  }

  // Tela ou módulo · Bugie.jsx
  var { LifeBuoy, Mail } = window.CidadeLib.icons;
  var { useState: use6, useEffect: useEffect7, useRef: useRef6 } = window.CidadeLib.React;
  function Bugie({ u, go, arg, report }) {
    const [messages, Msg] = use6([]), [topic, Topic] = use6(arg || "start");
    const items = {
      start: [
        "Oi, " + u.name.split(" ")[0] + "! Sou o Bugie. Como posso ajudar?",
        ["pessoa", "loja", "perfil", "alerta"]
      ],
      perfil: [
        "Toque em Editar perfil para mudar sua foto, capa, @ ou adesivo. No perfil de outra pessoa, toque em Seguir para ver os próximos relatos em Comunidade.",
        ["fotos", "amigos"],
        "Meu perfil"
      ],
      fotos: [
        "Toque na câmera ou em Alterar capa. Arraste, amplie ou gire a foto. Depois de aplicar o recorte, salve as alterações.",
        [],
        "Editar perfil"
      ],
      amigos: [
        "Busque pelo nome ou @ e toque em Seguir. A aba Seguindo em Comunidade mostra os relatos dessas pessoas.",
        [],
        "Pessoas"
      ],
      pessoa: [
        "Sobre o que você quer conversar?",
        ["relatar", "ganhar", "cupom"]
      ],
      loja: [
        "Vamos cuidar da sua loja. O que você precisa fazer?",
        ["oferta", "validar", "vendas"]
      ],
      relatar: [
        "Toque em Nova ocorrência, escolha o tipo, descreva o problema e marque o local. Se já houver um relato igual, use “Também vi o problema”.",
        [],
        "Nova ocorrência"
      ],
      ganhar: [
        "Um relato aprovado rende 20 XP, uma confirmação útil rende 5 XP e uma resolução validada rende 10 XP. O ranking reinicia a cada período e a carteira continua com o mesmo saldo.",
        [],
        "Carteira"
      ],
      cupom: [
        "Escolha uma oferta em Benefícios e confirme o saldo. Apresente o código ao comerciante antes do pagamento. Cada oferta pode ser resgatada uma vez.",
        [],
        "Meus cupons"
      ],
      oferta: [
        "No painel do parceiro, toque em Criar oferta. Informe desconto, regras, estoque, validade e custo em XP.",
        [],
        "Painel do parceiro"
      ],
      validar: [
        "Digite os oito caracteres do cupom no painel da loja. Confira a oferta e só confirme a utilização depois de aplicar o desconto.",
        [],
        "Painel do parceiro"
      ],
      vendas: [
        "O painel separa os cupons reservados dos já utilizados. O estoque diminui no resgate. O código serve para uma única compra.",
        [],
        "Painel do parceiro"
      ],
      alerta: [
        "Analiso a frequência das publicações no BugCity. Três em dez minutos ou cinco no dia ativam uma pausa. Se algo parece errado, peça uma revisão à equipe.",
        ["revisao", "dados"]
      ],
      revisao: [
        "Conte o que aconteceu e inclua o número do relato, se tiver. A equipe pode revisar o alerta pelo protocolo.",
        [],
        "Atendimento"
      ],
      dados: [
        "Uso os horários e a quantidade de relatos no app para sinalizar padrões incomuns. Não acompanho atividades fora do BugCity.",
        [],
        "Privacidade"
      ]
    };
    const labels2 = {
      pessoa: "Pessoa física",
      perfil: "Meu perfil",
      fotos: "Trocar fotos",
      amigos: "Seguir pessoas",
      loja: "Comércio",
      alerta: "Recebi um alerta",
      relatar: "Como relatar um problema?",
      ganhar: "Como ganho XP?",
      cupom: "Como uso meu cupom?",
      oferta: "Cadastrar oferta",
      validar: "Validar código",
      vendas: "Entender o estoque",
      revisao: "Pedir revisão",
      dados: "Quais dados você usa?"
    };
    let [answer, choices2, dest] = items[topic];
    const end = useRef6();
    useEffect7(() => {
      if (messages.length) end.current.scrollIntoView({ block: "nearest" });
    }, [topic]);
    return elemento(React.Fragment, null, elemento("div", { className: "chatintro" }, elemento(Pic, { name: "bug", c: "bughead" }), elemento("small", null, "Assistente automático")), elemento("div", { role: "log", "aria-live": "polite", className: "flow" }, messages.map((a, i) => elemento("div", { className: i % 2 ? "minechat" : "answer", key: i }, a)), elemento("div", { className: "answer" }, answer)), elemento("div", { className: "answers" }, choices2.map((k) => elemento(
      "button",
      {
        key: k,
        className: "secondary",
        onClick: () => {
          Msg((m) => [...m, answer, labels2[k]]);
          Topic(k);
        }
      },
      labels2[k]
    ))), dest && dest !== "Atendimento" && elemento(
      "button",
      {
        className: "primary",
        onClick: () => dest === "Nova ocorrência" ? report() : go(dest)
      },
      dest
    ), elemento("div", { className: "supportLinks" }, elemento("a", { className: "secondary", href: channel }, elemento(Mail, null), "bugcityg6@gmail.com"), elemento(
      "button",
      {
        className: "secondary",
        onClick: () => go("Atendimento", labels2[topic] || "Ajuda com o BugCity")
      },
      elemento(LifeBuoy, null),
      "Abrir protocolo interno"
    )), topic !== "start" && elemento(
      "button",
      {
        className: "link",
        onClick: () => {
          Msg([]);
          Topic("start");
        }
      },
      "Recomeçar conversa"
    ), elemento("div", { ref: end }));
  }

  // Tela ou módulo · Profile.jsx
  init_model();
  init_social();
  var {
    Trophy,
    MapPin: MapPin6,
    UserRound: UserRound2,
    Check: Check5,
    Accessibility,
    Users: Users3,
    Store: Store4,
    ShieldCheck: ShieldCheck2,
    Wallet: Wallet2,
    MessageCircle: MessageCircle2,
    Send: Send2,
    Pencil,
    History,
    Target: Target3,
    Medal: Medal3,
    Ticket: Ticket3,
    Download: Download2,
    LockKeyhole,
    BriefcaseBusiness,
    LifeBuoy: LifeBuoy2
  } = window.CidadeLib.icons;
  var { useState: use7 } = window.CidadeLib.React;
  function Profile({
    page,
    arg,
    s,
    uid,
    u,
    go,
    root,
    send,
    notify,
    change,
    draft,
    report,
    risk,
    now,
    busy
  }) {
    const [ready, valid] = use7(false), [v, V] = use7({ ...u, cover: u.cover || "parque", handle: handleFor(u) }), [txt, T] = use7(""), [check2, C] = use7(0), [pick, Pick] = use7(0), [reply, Reply] = use7(null);
    const mine = s.tickets.filter((a) => a.user === uid);
    const p = {
      s,
      uid,
      u,
      go,
      root,
      send,
      notify,
      now,
      report,
      change,
      page,
      arg,
      busy
    };
    if (page === "Meu perfil" || page === "Perfil")
      return elemento(SocialProfile, { ...p });
    if (["Pessoas", "Seguindo", "Seguidores"].includes(page))
      return elemento(Directory, { ...p });
    if (page === "Comunidade") return elemento(CommunityFeed, { ...p });
    if (page === "Comentários") return elemento(Comments, { ...p });
    if (page === "Foto de perfil" || page === "Foto de capa")
      return elemento(Pic, { name: arg, c: "largePortrait", alt: page });
    if (page === "Atendimento")
      return elemento(React.Fragment, null, elemento("h3", null, arg || "Como podemos ajudar?"), elemento("p", null, "Registre um pedido no histórico do aplicativo. Para receber atendimento da Equipe 6, envie também uma mensagem pelo canal oficial. Não inclua dados pessoais."), elemento(
        "textarea",
        {
          "aria-label": "Mensagem para a equipe",
          rows: "5",
          maxLength: "650",
          value: txt,
          onChange: (e) => T(e.target.value),
          placeholder: "Descreva sua dúvida ou pedido de revisão"
        }
      ), elemento(
        "button",
        {
          className: "primary",
          disabled: txt.trim().length < 4,
          onClick: () => send(
            "ticket",
            { text: txt, subject: arg || "Suporte" },
            "Protocolo criado",
            () => root("Meus pedidos")
          )
        },
        elemento(Send2, null),
        "Enviar para a equipe"
      ), channel && elemento(
        "a",
        {
          className: "secondary",
          href: channel,
          target: "_blank",
          rel: "noreferrer"
        },
        "Abrir canal oficial"
      ), elemento(Row, { i: History, title: "Meus pedidos", on: () => go("Meus pedidos") }));
    if (page === "Meus pedidos" || page === "Revisão da equipe") {
      const manage = page === "Revisão da equipe", cases = manage ? [...s.reviews, ...s.tickets].sort((a, b) => b.time - a.time) : mine;
      return elemento(React.Fragment, null, manage && elemento("p", null, "Painel de demonstração. Sinais do Bugie precisam de revisão humana."), !cases.length && elemento("p", null, "Nenhum pedido por aqui."), cases.map((a) => elemento("section", { className: "info", key: a.id }, elemento("small", null, "#", a.id.slice(0, 6), " · ", date(a.time), " ·", " ", a.reply ? "Respondido" : "Em análise"), elemento("h3", null, typeof a.subject === "string" && !a.id.includes(a.subject) && a.user != null ? a.subject : "Alerta do Bugie"), elemento("p", null, a.text), a.reply ? elemento("b", null, "Equipe · ", a.reply) : manage ? reply === a.id ? elemento(React.Fragment, null, elemento(
        "textarea",
        {
          value: txt,
          onChange: (e) => T(e.target.value),
          "aria-label": "Parecer",
          placeholder: "Escreva a resposta ou a decisão"
        }
      ), elemento(
        "button",
        {
          className: "primary",
          disabled: !txt.trim(),
          onClick: () => send(
            "reply",
            { id: a.id, reply: txt },
            "Resposta registrada",
            () => Reply(null)
          )
        },
        "Responder"
      )) : elemento(
        "button",
        {
          className: "secondary",
          onClick: () => {
            Reply(a.id);
            T("");
          }
        },
        "Analisar"
      ) : null)), !manage && elemento(
        "button",
        {
          className: "secondary",
          onClick: () => go("Atendimento", "Novo pedido")
        },
        "Novo pedido"
      ));
    }
    if (page === "Alterar senha")
      return elemento(Account, { mode: "password", enter: () => root("Meu perfil") });
    if (page === "Perfis de teste")
      return elemento(React.Fragment, null, elemento("p", null, "Os perfis de demonstração compartilham o bairro. Escolha um para testar interações entre pessoas."), elemento("button", { className: "secondary", onClick: () => go("Criar conta") }, "Criar conta"), s.users.filter((a) => typeof a.id === "number").map((a) => elemento(
        Row,
        {
          key: a.id,
          title: a.name,
          photo: a.pic,
          on: () => change(a.id),
          extra: uid === a.id ? elemento(Check5, null) : null
        }
      )));
    if (page === "Editar perfil")
      return elemento(React.Fragment, null, elemento(
        Identity,
        {
          v,
          session: u,
          demo: !s.me,
          users: s.users,
          patch: (p2) => V((a) => ({ ...a, ...p2 })),
          onValid: valid
        }
      ), elemento(
        Switch,
        {
          t: "Participar do ranking",
          v: !v.private,
          set: (b) => V({ ...v, private: !b })
        }
      ), elemento(
        "button",
        {
          className: "primary",
          disabled: !ready || busy || v.name.trim().length < 2,
          onClick: () => send(
            "profile",
            { ...fieldsFor(v), private: v.private },
            "Perfil atualizado",
            () => root("Meu perfil")
          )
        },
        busy ? "Salvando…" : "Salvar alterações"
      ));
    if (page === "Conquistas") {
      const medals = [
        [
          "Primeiro relato",
          s.reports.filter((a) => a.author === uid && a.status !== "Retirada").length,
          1
        ],
        [
          "Olhar atento",
          s.reports.filter((a) => a.votes.includes(uid)).length,
          3
        ],
        ["Acesso para todos", Number(s.missions.some((a) => a.user === uid)), 1],
        [
          "Participação diária",
          u.events.filter((a) => a.token.startsWith("day")).length,
          7
        ],
        ["Referência do bairro", u.total, 1e3]
      ];
      return elemento(React.Fragment, null, elemento("div", { className: "shine" }, elemento(Medal3, null), elemento("strong", null, medals.filter((a) => a[1] >= a[2]).length, " de 5"), "Selos conquistados"), medals.map(([label, n, max]) => elemento("section", { className: "info", key: label }, elemento("div", { className: "line" }, elemento("b", null, label), n >= max ? elemento(Check5, { "aria-label": "Conquistado" }) : elemento("small", null, n, " de ", max)), elemento("progress", { "aria-label": label, value: n, max }))), elemento(Row, { i: Target3, title: "Missão coletiva", on: () => go("Missões") }));
    }
    if (page === "Missões") {
      let used = s.missions.some((a) => a.user === uid);
      return elemento(React.Fragment, null, elemento("div", { className: "stats" }, elemento("b", null, u.total, elemento("small", null, "XP acumulado")), elemento("b", null, 1 + Math.floor(u.total / 300), elemento("small", null, "Nível")), elemento("b", null, s.reports.filter((a) => a.votes.includes(uid)).length, elemento("small", null, "Validações"))), elemento(Pic, { name: "b4", c: "hero" }), elemento("h2", null, "Praças para todos"), elemento("p", null, "Ajude a mapear a acessibilidade. Observe de um local seguro e registre apenas o que viu."), elemento(
        "progress",
        {
          "aria-label": "Acessos mapeados",
          max: s.me ? 4 : 12,
          value: (s.me ? 0 : 8) + s.missions.length
        }
      ), elemento("b", null, (s.me ? 0 : 8) + s.missions.length, " de ", s.me ? 4 : 12, " acessos mapeados"), used || s.missions.length === 4 ? elemento("p", null, used ? "Contribuição registrada." : "Missão concluída!") : elemento(React.Fragment, null, elemento("label", null, "Acesso", elemento("select", { value: pick, onChange: (e) => Pick(+e.target.value) }, ["Norte", "Sul", "Leste", "Oeste"].map((t, i) => elemento("option", { value: i, key: i }, t, s.missions.some((a) => a.access === i) ? " · Mapeado" : "")))), elemento("small", null, "Marque apenas os recursos presentes."), ["Rampa", "Piso tátil", "Iluminação", "Sinalização"].map(
        (t, i) => elemento(
          Switch,
          {
            key: t,
            t,
            v: check2 & 1 << i,
            set: () => C(check2 ^ 1 << i)
          }
        )
      ), elemento(
        "button",
        {
          className: "primary",
          onClick: () => send(
            "mission",
            { access: pick, check: check2 },
            "Participação registrada"
          )
        },
        "Enviar observação"
      )));
    }
    if (page === "Minha sessão")
      return elemento(React.Fragment, null, elemento("h2", null, u.name), elemento("p", null, s.me ? s.email + " · Sua sessão dura até 7 dias." : "Os dados da demonstração ficam neste navegador. Use dados fictícios."), typeof uid === "number" ? elemento("button", { className: "secondary", onClick: () => go("Perfis de teste") }, "Trocar perfil de teste") : elemento("button", { className: "secondary", onClick: () => change(0) }, "Encerrar sessão"));
    if (page === "Privacidade")
      return elemento(React.Fragment, null, elemento(
        Row,
        {
          i: LockKeyhole,
          title: "Minha sessão",
          sub: s.me ? s.email : "Este navegador · demonstração",
          on: () => go("Minha sessão")
        }
      ), elemento("p", null, s.me ? "Os registros publicados são compartilhados com outras contas. Seu e-mail fica reservado. Rascunhos são locais. " : "Ambiente de demonstração. Use dados fictícios. ", "O Bugie avalia os horários e a quantidade de publicações para identificar excessos."), elemento("p", null, "O GPS é opcional. O ponto do relato fica salvo ao publicar ou guardar o rascunho. Para outras regiões e níveis de zoom, o OpenStreetMap recebe a área do mapa solicitada. A busca de endereço envia o texto ao Nominatim. Você pode revogar o GPS nas permissões do navegador."), elemento(
        Switch,
        {
          t: "Participar do ranking",
          v: !u.private,
          set: (b) => send("profile", { private: !b })
        }
      ), elemento(
        "button",
        {
          className: "secondary",
          onClick: () => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob(
                [
                  JSON.stringify(
                    {
                      perfil: u,
                      relatos: s.reports.filter((r) => r.author === uid),
                      pedidos: mine
                    },
                    null,
                    2
                  )
                ],
                { type: "application/json" }
              )
            );
            a.download = "meus-dados.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
          }
        },
        elemento(Download2, null),
        "Exportar meus dados"
      ), elemento(
        "button",
        {
          className: "secondary",
          onClick: () => go("Atendimento", "Solicitar remoção de dados")
        },
        "Pedir exclusão de dados"
      ));
    const checked = u.events.some((a) => a.token === "day" + start(now, 0));
    return elemento(React.Fragment, null, elemento(
      Row,
      {
        title: u.name,
        sub: "@" + handleFor(u),
        photo: u.pic,
        on: () => root("Meu perfil")
      }
    ), typeof uid === "number" ? elemento("div", { className: "sign" }, elemento("button", { className: "primary", onClick: () => go("Criar conta") }, "Criar conta"), elemento("button", { className: "secondary", onClick: () => go("Entrar") }, "Entrar")) : elemento(React.Fragment, null, elemento(
      Row,
      {
        i: u.business ? Store4 : UserRound2,
        title: u.business ? "Comércio" : "Pessoa física",
        sub: u.business?.shop || s.email,
        on: u.business ? () => go("Painel do parceiro") : null
      }
    ), elemento(
      Row,
      {
        i: LockKeyhole,
        title: "Alterar senha",
        on: () => go("Alterar senha")
      }
    ), elemento("button", { className: "secondary", onClick: () => change(0) }, "Sair da conta")), elemento(
      "button",
      {
        className: "primary",
        disabled: checked,
        onClick: () => send("checkin", {}, "Check-in concluído · +2 XP")
      },
      checked ? "Check-in realizado hoje" : "Fazer check-in · +2 XP"
    ), !s.me && elemento("button", { className: "secondary", onClick: () => change("welcome") }, "Sair da demonstração"), elemento(
      Row,
      {
        title: "Minhas ocorrências",
        i: MapPin6,
        on: () => go("Meus relatos")
      }
    ), draft && elemento(Row, { title: "Continuar rascunho", i: Pencil, on: () => report(draft) }), [
      [Wallet2, "Carteira"],
      [Ticket3, "Meus cupons"],
      [Trophy, "Ranking"],
      [Medal3, "Conquistas"],
      [Target3, "Missões"],
      [Accessibility, "Acessibilidade"],
      [ShieldCheck2, "Privacidade"],
      [MessageCircle2, "Bugie"],
      [LifeBuoy2, "Meus pedidos"],
      ...typeof uid === "number" ? [
        [Users3, "Perfis de teste"],
        [Store4, "Painel do parceiro"],
        [BriefcaseBusiness, "Revisão da equipe"]
      ] : []
    ].map(([i, t]) => elemento(
      Row,
      {
        i,
        key: t,
        title: t,
        sub: ["Painel do parceiro", "Revisão da equipe"].includes(t) ? "Área de demonstração" : null,
        on: () => go(t)
      }
    )));
  }

  // Tela ou módulo · main.jsx
  var {
    Moon,
    CircleCheck,
    Clock3,
    Map: Map2,
    Radio,
    Trophy: Trophy2,
    Gift,
    Newspaper: Newspaper2,
    Plus: Plus3,
    Layers: Layers4,
    Search: Search2,
    SlidersHorizontal,
    Bell,
    ChevronRight: ChevronRight8,
    MapPin: MapPin7,
    Settings: Settings3,
    Sun,
    Accessibility: Accessibility2,
    Users: Users4,
    Flag,
    Pencil: Pencil2,
    X: X4,
    ChartNoAxesCombined,
    Ticket: Ticket4,
    Share2: Share22,
    ThumbsUp,
    BellRing: BellRing2,
    Volume2,
    Zap,
    Navigation: Navigation2
  } = window.CidadeLib.icons;
  var { createRoot } = window.CidadeLib;
  var { useState: use8, useEffect: useEffect8, useRef: useRef7 } = window.CidadeLib.React;
  var opts = { theme: "Claro", size: 100, alerts: true };
  var slugs = ["mapa", "radar", "ranking", "beneficios", "noticias"];
  function activeTab() {
    const n = slugs.indexOf(window.location.hash.slice(1));
    return n < 0 ? 0 : n;
  }
  var pages = [
    ["Mapa", Map2],
    ["Radar", Radio],
    ["Ranking", Trophy2],
    ["Benefícios", Gift],
    ["Notícias", Newspaper2]
  ];
  var blank = {
    chosen: false,
    kind: 0,
    topic: options[0][0][0],
    title: "",
    desc: "",
    c: 0,
    p: 0,
    sev: 1,
    hours: 24
  };
  var fields = [
    "Limpeza",
    "Dengue",
    "Calor",
    "Verde",
    "Drenagem",
    "Encostas",
    "Ar",
    "Água"
  ];
  function App({ initial: initial2, onLeave, partner }) {
    const [offline, Offline] = use8(!navigator.onLine);
    useEffect8(() => {
      const sync = () => Offline(!navigator.onLine);
      window.addEventListener("offline", sync);
      window.addEventListener("online", sync);
      return () => {
        window.removeEventListener("offline", sync);
        window.removeEventListener("online", sync);
      };
    }, []);
    const [section, setSection] = use8(activeTab), [expanded, Expand] = use8(false), [focus, Focus] = use8(null), [location2, setLocation] = use8(null), [region, Region] = use8("Ibirapuera, SP");
    const [s, S] = use8(initial2), [who, Who] = use8(initial2.me ?? local2("demoUser", 0)), [prefs, P] = use8({ ...opts, ...local2("prefs", {}) }), [stack, Stack] = use8([]), [toast, T] = use8(""), [q, Q] = use8(""), [cat, C] = use8(-1), [sev, V] = use8(-1), [scope, Scope] = use8(0), [heat, Heat] = use8(false), [selected, Sel] = use8(""), [age, Age] = use8(0), [near, Near] = use8(false), [f, Form] = use8(blank), [step, Step] = use8(0), [busy, B] = use8(false), [now, N] = use8(Date.now()), [media, M] = use8(matchMedia("(prefers-color-scheme:dark)").matches);
    const editorStart = useRef7(""), mapQuery = useRef7(null);
    const timer = useRef7(), lock = useRef7(false);
    const u = s.users.find((x) => x.id === who) || s.users[0], uid = u.id;
    const current = stack.at(-1) || {}, page = current.page, arg = current.arg;
    const go = (page2, arg2) => page2 === "Criar conta" || page2 === "Entrar" ? change(page2 === "Entrar" ? "signin" : "signup") : Stack((a) => [...a, { page: page2, arg: arg2 }]), root = (page2, arg2) => Stack(page2 ? [{ page: page2, arg: arg2 }] : []), back = () => Stack((a) => a.slice(0, -1)), close = () => root();
    const notify = (t) => {
      T(t);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => T(""), 3800);
    };
    const pref = (p) => {
      let a = { ...prefs, ...p };
      keep("prefs", a);
      P(a);
    };
    const dark = prefs.theme === "Escuro" || prefs.theme === "Sistema" && media;
    const all = s.reports.filter((a) => isActive(a, now)), history2 = s.reports.filter(
      (a) => !isActive(a, now) && a.status !== "Retirada"
    );
    const topicOf = (a) => a.text.startsWith("Bugie") ? "Limites" : a.text.includes("XP") ? "Pontos" : a.text.startsWith("Equipe") || a.text.startsWith("Protocolo") ? "Atendimento" : "Bairro";
    const visibleAlerts = u.alerts.filter((a) => !prefs["mute" + topicOf(a)]);
    const unread = visibleAlerts.filter((a) => a.time > (u.read || 0)).length;
    const filters = age > 0 || near || cat >= 0 || sev >= 0;
    const rows = scope === 1 ? history2 : scope === 2 ? s.reports.filter((r) => r.author === uid && r.status !== "Retirada") : all;
    const filtered = filterReports(rows, {
      age,
      now,
      near,
      location: location2,
      cat,
      sev,
      q
    });
    const grouped = groupByPoint(filtered);
    const health = fields.map(
      (a, i) => Math.min(
        100,
        Math.max(
          0,
          [82, 88, 76, 94, 70, 92, 86, 84][i] + [2, 1, 1, 3, 1, 1, 1, 1][i] - all.reduce(
            (n, a2) => n + ([0, 6, 0, 3, 4, 5, 2, 7, 1][a2.c] === i ? a2.kind === 1 || a2.status === "Permanente" ? -2 : a2.kind === 2 ? 0 : 2 : 0),
            0
          ) + 1
        )
      )
    );
    const hp = Math.round(health.reduce((a, b) => a + b) / 8);
    const onState = (next) => S((a) => next.rev >= a.rev ? next : a);
    useEffect8(() => {
      const tick = setInterval(() => {
        N(Date.now());
        read(initial2.me).then(onState).catch(() => {
        });
      }, 8e3);
      const mq = matchMedia("(prefers-color-scheme:dark)"), cb = () => M(mq.matches);
      mq.addEventListener("change", cb);
      return () => {
        clearInterval(tick);
        mq.removeEventListener("change", cb);
      };
    }, []);
    useEffect8(() => {
      document.documentElement.style.fontSize = prefs.size + "%";
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelector("meta[name=theme-color]").content = dark ? "#101619" : "#f7f8fb";
    }, [prefs, dark]);
    useEffect8(() => {
      if (page === "Avisos" && unread) send("read", {});
    }, [page]);
    async function send(type, data = {}, msg, done) {
      if (lock.current) return;
      lock.current = true;
      B(true);
      try {
        const next = await commit(s, {
          type,
          id: uuid2(),
          data,
          user: uid,
          time: Date.now()
        });
        onState(next);
        N(Date.now());
        if (done) done(next);
        if (msg) notify(msg);
        return next;
      } catch (e) {
        notify(e.message);
        read(initial2.me).then(onState).catch(() => {
        });
      } finally {
        lock.current = false;
        B(false);
      }
    }
    const change = async (id) => {
      if (s.me || typeof id === "string") {
        try {
          if (s.me) await request("logout", {});
          onLeave(typeof id === "string" ? id : "welcome");
        } catch (e) {
          notify(e.message);
        }
        return;
      }
      Who(id);
      keep("demoUser", id);
      reset();
      close();
      notify(
        typeof id === "number" ? "Perfil de demonstração selecionado" : "Conta local selecionada"
      );
    };
    const clearFilters = () => {
      Age(0);
      Near(false);
      Q("");
      C(-1);
      V(-1);
      Sel("");
    };
    const reset = () => {
      clearFilters();
      Scope(0);
      Heat(false);
      Focus({ point: center, zoom: 15 });
      Region("Ibirapuera, SP");
    };
    const select = (r) => {
      Sel(key(r));
      go("Ocorrência", r.id);
    };
    function report(a = blank) {
      const prepared = prepareEditor(a, a === blank ? focus?.point : null);
      editorStart.current = JSON.stringify(prepared);
      Form(prepared);
      Step(0);
      go(a.id ? "Editar ocorrência" : "Nova ocorrência");
    }
    const risk = assess(s, uid, now);
    const draftKey = "draft" + uid;
    function navigate(i) {
      if (i !== activeTab()) window.history.pushState(null, "", "#" + slugs[i]);
      setSection(i);
    }
    useEffect8(() => {
      function restore() {
        setSection(activeTab());
        Expand(false);
        if (!document.querySelector(
          ".reportSheet,dialog[aria-label='Sair do registro?']"
        ))
          close();
        document.querySelector(".app")?.scrollTo(0, 0);
      }
      window.addEventListener("popstate", restore);
      return () => window.removeEventListener("popstate", restore);
    }, []);
    function switchTab(i) {
      navigate(i);
      Expand(false);
      close();
      if (!i && section === 0) reset();
      document.querySelector(".app")?.scrollTo(0, 0);
    }
    const zoomTo = (point, zoom = 16, name) => {
      if (name) Region(name);
      Focus({ point, zoom });
      navigate(0);
      close();
      document.querySelector(".app")?.scrollTo(0, 0);
    };
    const parsedPoint = coordinates(q);
    function openPoint(a) {
      const r = a[0];
      Sel(key(r));
      if (a.length > 1)
        go(
          "Registros próximos",
          a.map((item) => item.id)
        );
      else if (grouped.find((g) => key(g[0]) === key(r))?.length > 1)
        go("No mesmo local", r);
      else select(r);
    }
    const expand = () => Expand((v) => !v);
    useEffect8(() => {
      const esc = (e) => {
        if (!page && e.key === "Escape") Expand(false);
      };
      window.addEventListener("keydown", esc);
      return () => window.removeEventListener("keydown", esc);
    }, [page]);
    const menu = [0, 1, 2, 3, 4].map((i) => {
      const [t, Ic] = pages[i];
      return elemento(
        "button",
        {
          key: t,
          "aria-label": t,
          title: t,
          "aria-current": i === section ? "page" : void 0,
          onClick: () => switchTab(i)
        },
        elemento(Ic, null),
        elemento("span", null, t)
      );
    });
    const card = (r) => elemento("button", { className: "incident", key: r.id, onClick: () => select(r) }, elemento(
      Pic,
      {
        name: hasSnap(r) ? r.photo : "p" + r.c,
        c: hasSnap(r) ? "thumb" : "thumb emojiThumb"
      }
    ), elemento("span", { className: "grow" }, elemento("b", null, r.title), elemento("small", null, spot(r)), elemento("small", { className: "meta sev" + r.sev }, elemento("i", null), scope || page === "Meus relatos" ? status(r) : reading(r) || levels[r.sev], elemento("em", null, "·"), ago(r.time), location2 && " · " + distance(meters(pos(r), location2.p)))), elemento(ChevronRight8, { className: "chev", size: 17 }));
    const draft = local2(draftKey, null);
    const editing = page === "Nova ocorrência" || page === "Editar ocorrência";
    const exitEditor = () => {
      if (busy) return;
      if (page === "Sair do registro?") return back();
      if (editing && JSON.stringify(f) !== editorStart.current)
        return go("Sair do registro?");
      close();
    };
    useEffect8(() => {
      const onKey = (e) => {
        if (!page && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (section !== 0) switchTab(0);
          document.querySelector(".app")?.scrollTo(0, 0);
          requestAnimationFrame(
            () => mapQuery.current?.focus({ preventScroll: true })
          );
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [section, page]);
    useEffect8(() => {
      if (!editing || JSON.stringify(f) === editorStart.current) return;
      const warn = (e) => {
        e.preventDefault();
        e.returnValue = "";
      };
      window.addEventListener("beforeunload", warn);
      return () => window.removeEventListener("beforeunload", warn);
    }, [editing, f]);
    const showFound = (r) => {
      Region(spot(r));
      zoomTo(pos(r));
      Q("");
      Sel(key(r));
      if (!expanded)
        requestAnimationFrame(
          () => document.querySelector(".atlasView")?.scrollIntoView({ block: "nearest" })
        );
    };
    const acceptQuery = () => {
      if (validPoint(parsedPoint)) {
        Region(pointText(parsedPoint));
        zoomTo(parsedPoint);
        Q("");
        return;
      }
      if (filtered.length) return showFound(filtered[0]);
      go("Buscar endereço");
    };
    const userArea = () => go("Meu perfil");
    const common = {
      go,
      root,
      send,
      notify,
      back,
      close,
      uid,
      u,
      s,
      now,
      prefs,
      pref,
      report,
      select,
      change,
      busy,
      location: location2,
      setLocation,
      focus,
      switchTab,
      dark
    };
    function body() {
      const r = s.reports.find((a) => a.id === arg);
      switch (page) {
        case "Fotos no mapa":
          return elemento(
            SnapViewer,
            {
              ...common,
              select: stack.at(-2)?.page === "Ocorrência" ? back : select,
              ids: arg
            }
          );
        case "Na região":
          return elemento(React.Fragment, null, elemento("small", null, "Ocorrências ativas a até 2 km de ", region, "."), all.filter((r2) => arg.includes(r2.id)).map(card), !arg.length && elemento(Empty, null, "Sem registros por perto."), elemento("button", { className: "primary", onClick: () => report() }, elemento(Plus3, null), "Nova ocorrência"));
        case "Registros próximos":
          return elemento(React.Fragment, null, arg.map((id) => s.reports.find((r2) => r2.id === id)).filter(Boolean).map((a) => elemento(
            Row,
            {
              key: a.id,
              title: spot(a),
              photo: hasSnap(a) ? a.photo : "p" + a.c,
              sub: a.title,
              on: () => go("No mesmo local", a)
            }
          )));
        case "Escolher região":
          return elemento(React.Fragment, null, elemento(
            "button",
            {
              className: "primary",
              onClick: async () => {
                try {
                  const result = await locate();
                  setLocation(result);
                  Region("Minha localização");
                  zoomTo(result.p);
                  Expand(true);
                } catch (e) {
                  notify(e.message);
                }
              }
            },
            elemento(Navigation2, null),
            "Usar minha localização"
          ), elemento("small", null, "Os registros de exemplo e os indicadores são de São Paulo. Você pode navegar por qualquer região do mapa."), elemento(
            Row,
            {
              i: Search2,
              title: "Buscar endereço",
              on: () => go("Buscar endereço")
            }
          ), [
            ["Ibirapuera, SP", center],
            ["Centro, SP", [-23.55052, -46.6333]],
            ["Avenida Paulista, SP", [-23.56142, -46.65592]],
            ["Pinheiros, SP", [-23.5661, -46.691]]
          ].map(([name, p]) => elemento(
            Row,
            {
              key: name,
              title: name,
              i: MapPin7,
              on: () => {
                reset();
                Region(name);
                zoomTo(p, 15);
              }
            }
          )));
        case "Buscar endereço":
          return elemento(
            Address,
            {
              query: q,
              onSelect: (p, name) => {
                reset();
                zoomTo(p);
                Expand(true);
                Region(name);
              }
            }
          );
        case "Meus relatos": {
          const mine = s.reports.filter(
            (r2) => r2.author === uid && r2.status !== "Retirada"
          );
          return elemento(React.Fragment, null, elemento("h3", null, "Em aberto"), mine.filter((r2) => isActive(r2, now)).map(card), !mine.some((r2) => isActive(r2, now)) && elemento("p", null, "Você não tem registros em aberto."), mine.some((r2) => !isActive(r2, now)) && elemento(React.Fragment, null, elemento("h3", null, "Histórico"), mine.filter((r2) => !isActive(r2, now)).map(card)), elemento("button", { className: "primary", onClick: () => report() }, elemento(Plus3, null), "Nova ocorrência"));
        }
        case "Ocorrências":
          return elemento(React.Fragment, null, elemento(Find, { v: q, set: Q, hint: "Buscar ocorrência ou rua" }), elemento(Tabs, { a: ["Ativas", "Histórico", "Minhas"], v: scope, set: Scope }), elemento("button", { className: "secondary", onClick: () => go("Filtros") }, elemento(SlidersHorizontal, null), "Filtros · ", filtered.length), filtered.map(card), !filtered.length && elemento("button", { className: "primary", onClick: reset }, "Limpar filtros"));
        case "Filtros":
          return elemento(React.Fragment, null, elemento("h3", null, "Publicação"), elemento(
            Tabs,
            {
              a: ["Sempre", "24 h", "7 dias", "30 dias"],
              v: age,
              set: Age
            }
          ), elemento(
            Switch,
            {
              t: "Até 2 km de mim",
              v: near,
              set: async (v) => {
                if (!v) return Near(false);
                try {
                  const loc = location2 || await locate();
                  setLocation(loc);
                  Region("Minha localização");
                  Focus({ point: loc.p, zoom: 15 });
                  Near(true);
                } catch (e) {
                  notify(e.message);
                }
              }
            }
          ), elemento("h3", null, "Categoria"), elemento("div", { className: "chips" }, ["Todas", ...pics].map((t, i) => elemento(
            "button",
            {
              key: t,
              "aria-pressed": cat === i - 1,
              onClick: () => C(i - 1)
            },
            t
          ))), elemento("h3", null, "Gravidade"), elemento(Tabs, { a: ["Todas", ...levels], v: sev + 1, set: (i) => V(i - 1) }), elemento("h3", null, "Situação"), elemento(Tabs, { a: ["Ativas", "Histórico", "Minhas"], v: scope, set: Scope }), elemento("button", { className: "primary", onClick: back }, "Mostrar ", filtered.length, " ", filtered.length === 1 ? "ocorrência" : "ocorrências"), elemento("button", { className: "secondary", onClick: clearFilters }, "Limpar filtros"));
        case "Evolução do bairro":
          return elemento(React.Fragment, null, elemento("h2", null, "Últimas 4 semanas"), elemento("div", { className: "trend" }, [78, 75, 82, hp].map((n, i) => elemento("div", { key: i }, elemento("b", null, n), elemento("i", { style: { height: n * 1.7 + "px" } }), elemento("small", null, i === 3 ? "Hoje" : dt(now - (3 - i) * 7 * day))))), elemento("small", null, "Índice de 0 a 100. As semanas anteriores são simuladas. A coluna de hoje acompanha os relatos ativos."), elemento("h3", null, "Impacto local"), elemento("div", { className: "stats" }, elemento("b", null, all.length, elemento("small", null, "Ativas")), elemento("b", null, history2.filter((a) => a.status === "Resolvida").length, elemento("small", null, "Resolvidas")), elemento("b", null, history2.filter((a) => a.status === "Permanente").length, elemento("small", null, "Melhorias"))), elemento(
            "button",
            {
              className: "secondary",
              onClick: () => {
                reset();
                Scope(1);
                go("Ocorrências");
              }
            },
            "Consultar histórico"
          ));
        case "Saúde do bairro":
          return elemento(React.Fragment, null, elemento("div", { className: "shine" }, elemento("small", null, "São Paulo"), elemento("strong", null, hp, " / 100"), "Índice comunitário"), elemento("p", null, "Estimativa de demonstração baseada nas ocorrências ativas. Cada categoria afeta um indicador."), fields.map((t, i) => elemento("div", { key: t, className: "meter" }, elemento("b", null, t), elemento("progress", { "aria-label": t, max: "100", value: health[i] }), health[i])), elemento(
            Row,
            {
              i: ChartNoAxesCombined,
              title: "Evolução e impacto local",
              on: () => go("Evolução do bairro"),
              sub: all.length + " ativas · " + history2.filter((a) => a.status === "Resolvida").length + " resolvidas · " + s.missions.length + " novas contribuições"
            }
          ), elemento(
            "button",
            {
              className: "secondary",
              onClick: () => copy(
                "São Paulo · Índice " + hp + "/100 · " + all.length + " ocorrências ativas. Dados de demonstração.",
                notify
              )
            },
            "Copiar resumo"
          ));
        case "Camadas":
          return elemento(React.Fragment, null, elemento(
            Switch,
            {
              t: "Mostrar fotos no mapa",
              v: !prefs.noSnaps,
              set: (v) => pref({ noSnaps: !v })
            }
          ), elemento("small", null, "Os relatos sem foto mostram o símbolo da categoria."), elemento(Switch, { t: "Mapa de calor", v: heat, set: Heat }), elemento(
            Switch,
            {
              t: "Exibir histórico",
              v: scope === 1,
              set: (v) => Scope(v ? 1 : 0)
            }
          ), elemento(
            Switch,
            {
              t: "Mostrar nomes das ruas",
              v: !prefs.noLabels,
              set: (v) => pref({ noLabels: !v })
            }
          ), elemento(Row, { i: Sun, title: "Aparência", on: () => go("Acessibilidade") }), elemento("button", { className: "primary", onClick: close }, "Voltar ao mapa"));
        case "No mesmo local":
          return elemento(React.Fragment, null, elemento("h2", null, spot(arg)), elemento("p", null, "Registros independentes neste ponto"), s.reports.filter((a) => key(a) === key(arg) && a.status !== "Retirada").map((a) => elemento(
            Row,
            {
              key: a.id,
              photo: hasSnap(a) ? a.photo : "p" + a.c,
              title: a.title,
              sub: "#" + a.id + " · " + status(a) + " · " + (reading(a) || levels[a.sev]) + " · " + dt(a.time),
              on: () => select(a)
            }
          )), elemento(
            "button",
            {
              className: "secondary",
              onClick: () => report({
                ...blank,
                chosen: true,
                p: arg.p,
                geo: arg.geo,
                place: arg.place
              })
            },
            "Adicionar neste ponto"
          ));
        case "Radar":
          return elemento(React.Fragment, null, elemento("div", { className: "shine" }, elemento("small", null, "São Paulo"), elemento("strong", null, all.length, " ativas"), new Set(all.map(key)).size, " pontos do bairro"), elemento(Switch, { t: "Mapa de calor", v: heat, set: Heat }), elemento("p", null, "Quatro ou mais ocorrências distintas ou um relato grave elevam a prioridade para alta."), [...new Set(all.map(key))].map((k) => all.filter((a) => key(a) === k)).sort((a, b) => priority(b) - priority(a) || b.length - a.length).map((a) => elemento(
            Row,
            {
              key: key(a[0]),
              photo: hasSnap(a[0]) ? a[0].photo : "p" + a[0].c,
              title: spot(a[0]),
              sub: a.length + " em aberto · " + ago(a[0].time),
              extra: elemento("span", { className: "meta sev" + priority(a) }, elemento("i", null), levels[priority(a)]),
              on: () => go("No mesmo local", a[0])
            }
          )), elemento("button", { className: "primary", onClick: () => switchTab(0) }, "Ver mapa"));
        case "Ocorrência": {
          if (!r || r.status === "Retirada")
            return elemento(Empty, null, "Ocorrência retirada.");
          const mine = r.author === uid, live = isActive(r, now);
          return elemento(React.Fragment, null, hasSnap(r) ? elemento(
            "button",
            {
              className: "openShot",
              "aria-label": "Ampliar foto da ocorrência",
              onClick: () => go("Fotos no mapa", [r.id])
            },
            elemento(Pic, { name: r.photo, c: "hero", alt: r.title })
          ) : elemento("span", { className: "emojiPlate" }, elemento(Pic, { name: "p" + r.c, alt: pics[r.c] })), elemento("div", { className: "line" }, elemento("span", { className: "meta sev" + r.sev }, elemento("i", null), reading(r) || levels[r.sev], " · ", r.topic || pics[r.c]), elemento("small", null, "#", r.id, " · ", status(r))), elemento("h2", null, r.title), elemento("p", null, r.desc), elemento(
            Row,
            {
              i: MapPin7,
              title: spot(r),
              sub: date(r.time) + (r.expire ? " · Até " + date(r.expire) : ""),
              on: () => {
                reset();
                if (!isActive(r, now)) Scope(1);
                Sel(key(r));
                Region(spot(r));
                zoomTo(pos(r));
                Expand(true);
                close();
              }
            }
          ), elemento(
            Author,
            {
              person: s.users.find((a) => a.id === r.author),
              go,
              uid,
              sub: r.votes.length + (r.votes.length === 1 ? " confirmação" : " confirmações")
            }
          ), elemento(SocialActions, { r, ...common }), elemento("div", { className: "hashStatus" }, r.votes.length >= 2 && r.status !== "Em revisão" && elemento("span", null, elemento(CircleCheck, null), "Validação comunitária"), r.lastVote && elemento("span", null, elemento(Clock3, null), date(r.lastVote)), !!r.missing?.length && elemento("span", null, r.missing.length, " sem confirmação no local")), s.reports.some(
            (x) => x.id !== r.id && key(x) === key(r) && x.status !== "Retirada"
          ) && elemento(
            Row,
            {
              i: Layers4,
              title: "Outros registros neste ponto",
              on: () => go("No mesmo local", r)
            }
          ), r.log.map((a, i) => elemento("small", { key: i }, date(a.time), " · ", a.text)), live && elemento(React.Fragment, null, mine ? elemento(React.Fragment, null, elemento("button", { className: "secondary", onClick: () => report(r) }, elemento(Pencil2, null), "Editar meu relato"), elemento(
            "button",
            {
              className: "danger",
              onClick: () => go("Retirar relato", r.id)
            },
            "Retirar relato"
          )) : elemento(React.Fragment, null, elemento(
            "button",
            {
              className: "primary",
              disabled: r.votes.includes(uid),
              onClick: () => send("vote", { id: r.id }, "Confirmação registrada")
            },
            " ",
            elemento(ThumbsUp, null),
            r.votes.includes(uid) ? "Confirmado por você" : r.kind ? "Confirmar observação" : "Ainda está acontecendo"
          ), elemento(
            "button",
            {
              className: "secondary",
              disabled: r.missing?.includes(uid),
              onClick: () => send("missing", { id: r.id }, "Observação registrada")
            },
            r.missing?.includes(uid) ? "Você não encontrou no local" : "Não encontrei no local"
          )), elemento(
            "button",
            {
              className: "secondary",
              disabled: r.resolver === uid,
              onClick: () => send(
                "resolve",
                { id: r.id },
                r.resolver != null ? "Resolução validada" : "Aguardando outra pessoa"
              )
            },
            r.resolver === uid ? "Aguardando validação" : r.resolver != null ? "Confirmar resolução" : "Sinalizar resolução"
          ), r.resolver != null && r.resolver !== uid && elemento(
            "button",
            {
              className: "secondary",
              onClick: () => send("dispute", { id: r.id }, "Enviado para revisão")
            },
            "O problema continua"
          )), elemento(
            Row,
            {
              i: Share22,
              title: "Copiar resumo para encaminhar",
              on: () => copy(
                [
                  r.title,
                  spot(r),
                  status(r),
                  r.votes.length + " confirmações"
                ].join(" · "),
                notify
              )
            }
          ), elemento(
            Row,
            {
              i: Flag,
              title: "Denunciar este relato",
              on: () => go("Atendimento", "Denúncia #" + r.id)
            }
          ));
        }
        case "Retirar relato":
          return elemento(React.Fragment, null, elemento("p", null, "Remover “", r.title, "” da visualização pública? Os outros relatos deste local serão preservados."), elemento(
            "button",
            {
              className: "danger",
              onClick: () => send("withdraw", { id: r.id }, "Relato retirado", close)
            },
            "Confirmar retirada"
          ));
        case "Excluir rascunho?":
          return elemento(React.Fragment, null, elemento("p", null, "O rascunho será removido deste navegador. Suas ocorrências publicadas continuam disponíveis."), elemento("button", { className: "secondary", onClick: back }, "Manter rascunho"), elemento(
            "button",
            {
              className: "danger",
              onClick: () => {
                try {
                  localStorage.removeItem(draftKey);
                  close();
                  notify("Rascunho removido");
                } catch {
                  notify("Não foi possível remover o rascunho.");
                }
              }
            },
            "Excluir rascunho"
          ));
        case "Sair do registro?":
          return elemento(React.Fragment, null, elemento("p", null, f.id ? "As alterações ainda não foram salvas." : draft ? "Você pode substituir o rascunho anterior ou continuar escrevendo." : "Guarde o que já escreveu para terminar depois neste aparelho."), !f.id && elemento(
            "button",
            {
              className: "primary",
              onClick: () => {
                if (keep(draftKey, f)) {
                  close();
                  notify("Rascunho salvo neste aparelho");
                } else notify("Sem espaço para o rascunho");
              }
            },
            draft ? "Substituir rascunho" : "Salvar rascunho"
          ), elemento("button", { className: "secondary", onClick: back }, "Continuar editando"), elemento("button", { className: "link destructive", onClick: close }, "Descartar alterações"));
        case "Nova ocorrência":
        case "Editar ocorrência":
          return elemento(
            Editor,
            {
              ...common,
              ...{ f, Form, step, Step, draftKey, draft, risk },
              onPublished: (saved) => {
                reset();
                navigate(0);
                Expand(false);
                if (saved.fixed) Scope(1);
                Sel(key(saved));
                Region(spot(saved));
                Focus({ point: pos(saved), zoom: 16 });
                document.querySelector(".app")?.scrollTo(0, 0);
                root("Ocorrência", saved.id);
              }
            }
          );
        case "Ranking":
          return elemento(Ranking, { ...common });
        case "Benefícios":
        case "Carteira":
        case "Meus cupons":
        case "Cupom":
        case "Oferta":
        case "Confirmar resgate":
        case "Loja":
        case "Painel do parceiro":
          return elemento(Economy, { ...common, page, arg });
        case "Bugie":
          return elemento(Bugie, { ...common, arg });
        case "Preferências de avisos":
          return elemento(React.Fragment, null, elemento(
            Switch,
            {
              t: "Alertas no aplicativo",
              v: prefs.alerts,
              set: (alerts) => pref({ alerts })
            }
          ), elemento("small", null, "Escolha quais assuntos aparecem no sino. Os avisos ficam dentro do aplicativo."), ["Pontos", "Bairro", "Atendimento", "Limites"].map((t) => elemento(
            Switch,
            {
              key: t,
              t,
              v: !prefs["mute" + t],
              set: (v) => pref({ ["mute" + t]: !v })
            }
          )), " ");
        case "Avisos":
          return elemento(Inbox, { ...common, visible: visibleAlerts, topic: topicOf });
        case "Notícias":
        case "Matéria":
          return elemento(News, { ...common, arg });
        case "Acessibilidade":
          return elemento(React.Fragment, null, elemento("h3", null, "Aparência"), elemento(
            Tabs,
            {
              a: ["Claro", "Escuro", "Sistema"],
              v: ["Claro", "Escuro", "Sistema"].indexOf(prefs.theme),
              set: (i) => pref({ theme: ["Claro", "Escuro", "Sistema"][i] })
            }
          ), elemento("label", null, "Tamanho do texto · ", prefs.size, "%", elemento(
            "input",
            {
              type: "range",
              min: "100",
              max: "145",
              step: "5",
              value: prefs.size,
              onChange: (e) => pref({ size: +e.target.value })
            }
          )), [
            ["contrast", "Alto contraste"],
            ["colors", "Paleta para daltonismo"],
            ["solid", "Reduzir transparência"],
            ["still", "Reduzir movimento"],
            ["large", "Áreas de toque maiores"],
            ["list", "Abrir ocorrências em lista"],
            ["labels", "Mostrar legendas na navegação móvel"]
          ].map(([k, t]) => elemento(
            Switch,
            {
              key: k,
              t,
              v: prefs[k],
              set: (v) => pref({ [k]: v })
            }
          )), elemento(
            Row,
            {
              i: Volume2,
              title: "Ler resumo do bairro",
              on: () => {
                if (!window.speechSynthesis)
                  return notify("Voz indisponível neste navegador");
                speechSynthesis.cancel();
                const voice = new SpeechSynthesisUtterance(
                  "São Paulo. " + all.length + " ocorrências ativas. " + all.map((a) => a.title + " em " + spot(a)).join(". ")
                );
                voice.lang = "pt-BR";
                speechSynthesis.speak(voice);
              }
            }
          ), elemento(
            "button",
            {
              className: "secondary",
              onClick: () => {
                P(opts);
                keep("prefs", opts);
              }
            },
            "Restaurar padrão"
          ));
        default:
          return elemento(
            Profile,
            {
              ...common,
              page,
              arg,
              draft,
              risk
            }
          );
      }
    }
    useEffect8(() => {
      if (initial2.me && !u.handle) go("Editar perfil");
      else if (partner) go("Painel do parceiro");
      else if (prefs.list) go("Ocorrências");
    }, []);
    return elemento(
      "main",
      {
        onScroll: (e) => e.currentTarget.classList.toggle(
          "scrolled",
          e.currentTarget.scrollTop > 48
        ),
        className: [
          "app",
          "innerPage",
          prefs.size > 115 ? "bigText" : "",
          ...["contrast", "colors", "solid", "still", "large", "labels"].filter(
            (k) => prefs[k]
          )
        ].join(" ")
      },
      elemento("header", { className: "topBar" }, elemento("div", { className: "frame barContent" }, elemento(
        "button",
        {
          className: "logotype",
          onClick: () => switchTab(0),
          "aria-label": "BugCity · Início"
        },
        elemento(Brand, null)
      ), elemento("nav", { className: "mainNav", "aria-label": "Menu principal" }, menu), elemento("div", { className: "tools" }, elemento(
        "button",
        {
          className: "bugLink",
          "aria-label": "Conversar com Bugie",
          title: "Bugie",
          onClick: () => go("Bugie")
        },
        elemento(Pic, { name: "bug" })
      ), elemento(
        "button",
        {
          className: "bellBtn",
          "aria-label": "Notificações",
          onClick: () => go("Avisos")
        },
        elemento(Bell, null),
        unread > 0 && prefs.alerts && elemento("i", null)
      ), elemento(
        "button",
        {
          className: "accountBtn",
          "aria-label": "Meu perfil",
          onClick: userArea
        },
        elemento(Pic, { name: u.pic })
      )))),
      elemento("div", { key: section, className: "frame mainArea" }, section === 0 ? elemento(
        CityBanner,
        {
          ...{ go, switchTab, region, focus, all, draft, report, hp, u, s }
        }
      ) : elemento("div", { className: "moduleHeading" }, elemento("h1", null, elemento("mark", null, pages[section][0]), elemento(Sticker, { n: [0, 6, 4, 5, 1][section] })), section === 3 ? elemento("button", { className: "placeName", onClick: () => go("Meus cupons") }, elemento(Ticket4, null), "Meus cupons") : section === 2 ? elemento("button", { className: "placeName", onClick: () => go("Carteira") }, elemento(Zap, null), u.xp, " XP") : section === 1 ? elemento(
        "button",
        {
          className: "placeName",
          onClick: () => go("Saúde do bairro")
        },
        elemento(ChartNoAxesCombined, null),
        "Indicadores"
      ) : elemento("small", null, "Jornal da Praça · Demonstração")), !section ? elemento(React.Fragment, null, elemento(
        Spotlight,
        {
          ...common,
          ...{ cat, C, Scope, clearFilters, switchTab }
        }
      ), elemento("div", { className: "board" }, elemento(
        "section",
        {
          className: "atlasView " + (expanded ? "expanded" : ""),
          "aria-label": "Mapa de ocorrências"
        },
        elemento(
          CityMap2,
          {
            onRegion: (name, pt, z) => {
              Region(name);
              Focus({ point: pt, zoom: z });
            },
            ...{
              groups: grouped,
              users: s.users,
              onSnap: (id) => {
                const photos = photosIn(filtered, id);
                if (photos.length) {
                  Sel(key(photos[0]));
                  go(
                    "Fotos no mapa",
                    photos.map((x) => x.id)
                  );
                }
              },
              onGroup: openPoint,
              go,
              prefs,
              dark,
              heat,
              location: location2,
              setLocation,
              notify,
              focus,
              expanded,
              expand,
              selected
            },
            newAt: (p) => report({ ...blank, chosen: true, geo: p, place: "" })
          }
        ),
        elemento("div", { className: "mapSearch frosty" }, elemento(
          Find,
          {
            v: q,
            set: Q,
            hint: "Buscar no mapa",
            inputRef: mapQuery,
            onEnter: acceptQuery
          }
        ), !q && elemento("kbd", { "aria-hidden": "true" }, /Mac/.test(navigator.platform) ? "⌘" : "Ctrl ", "K"), elemento(
          I,
          {
            i: SlidersHorizontal,
            label: "Filtrar ocorrências",
            c: filters ? "onFilter" : "",
            fn: () => go("Filtros")
          }
        )),
        q.trim() && elemento("div", { className: "matches frosty" }, filtered.slice(0, 4).map((r) => elemento("button", { key: r.id, onClick: () => showFound(r) }, elemento(MapPin7, null), elemento("span", null, r.title, elemento("small", null, spot(r))))), !filtered.length && elemento("small", null, "Nenhum relato encontrado."), validPoint(parsedPoint) && elemento("button", { onClick: acceptQuery }, elemento(Navigation2, null), "Ir às coordenadas"), elemento("button", { onClick: () => go("Buscar endereço") }, elemento(Search2, null), "Buscar endereço ou cidade")),
        elemento("button", { className: "newButton", onClick: () => report() }, elemento(Plus3, null), "Nova ocorrência")
      ), elemento("section", { className: "activityCard sheet" }, elemento("div", { className: "line" }, elemento("h2", null, "Ocorrências"), elemento("button", { className: "link", onClick: () => go("Ocorrências") }, "Ver todas", elemento(ChevronRight8, null))), elemento("div", { className: "seg" }, elemento(
        Tabs,
        {
          a: ["Recentes", "Histórico", "Minhas"],
          v: scope,
          set: Scope
        }
      )), filters && elemento("button", { className: "link resetFilters", onClick: clearFilters }, elemento(X4, null), [
        age && ["", "24 h", "7 dias", "30 dias"][age],
        near && "Até 2 km",
        pics[cat],
        levels[sev]
      ].filter(Boolean).join(" · "), " ", "· Limpar"), elemento(
        "div",
        {
          key: [scope, cat, age, near, sev].join("-"),
          className: "stream",
          tabIndex: "0",
          "aria-label": "Lista de ocorrências"
        },
        filtered.map(card),
        !filtered.length && elemento(React.Fragment, null, !s.reports.length ? elemento(React.Fragment, null, elemento(Empty, null, "Ainda não há relatos. Registre a primeira ocorrência da sua região."), elemento("button", { className: "primary", onClick: () => report() }, "Nova ocorrência")) : elemento(React.Fragment, null, elemento(Empty, null, "Nenhum registro nesta seleção."), elemento("button", { className: "secondary", onClick: reset }, "Ver recentes")))
      )))) : elemento("section", { key: section, className: "sheet fullTab tab" + section }, section === 1 ? elemento(
        RadarView,
        {
          ...common,
          ...{ all, heat, Heat, hp, fields, health, zoomTo }
        }
      ) : section === 2 ? elemento(Ranking, { ...common }) : section === 3 ? elemento(Economy, { ...common, page: "Benefícios" }) : elemento(News, { ...common }))),
      elemento("footer", { className: "frame appFooter" }, elemento("span", null, "BugCity · Equipe 6"), elemento("button", { onClick: () => go("Privacidade") }, s.me ? "Privacidade" : "Dados de demonstração"), elemento("button", { onClick: () => go("Acessibilidade") }, elemento(Accessibility2, null), "Acessibilidade"), elemento("button", { onClick: () => pref({ theme: dark ? "Claro" : "Escuro" }) }, dark ? elemento(Sun, null) : elemento(Moon, null), dark ? "Modo claro" : "Modo escuro")),
      offline && elemento("small", { className: "offline" }, "Sem conexão · dados locais"),
      !expanded && elemento("nav", { className: "mobileNav frosty", "aria-label": "Menu principal" }, menu.slice(0, 2), elemento(
        "button",
        {
          className: "create",
          "aria-label": "Criar ocorrência",
          onClick: () => report()
        },
        elemento(Plus3, null),
        elemento("span", null, "Criar")
      ), menu.slice(2, 4)),
      page ? elemento(
        Modal,
        {
          key: page + stack.length,
          title: page,
          close: exitEditor,
          back: editing && step > 0 ? () => {
            Step(step - 1);
            document.querySelector("dialog").scrollTop = 0;
          } : stack.length > 1 ? editing ? () => JSON.stringify(f) === editorStart.current ? back() : exitEditor() : back : null,
          wide: ["Ranking", "Benefícios", "Notícias"].includes(page),
          cl: page === "Fotos no mapa" ? "snapDialog" : [
            "Perfil",
            "Meu perfil",
            "Editar perfil",
            "Comunidade"
          ].includes(page) ? "socialDialog" : page === "Ranking" ? "rank" : page === "Bugie" ? "bugieChat" : editing ? "reportSheet" : ""
        },
        body(),
        toast && elemento("div", { role: "status", className: "toast" }, toast)
      ) : toast && elemento("div", { role: "status", className: "toast" }, toast)
    );
  }
  createRoot(document.getElementById("root")).render(elemento(Gate, { app: App }));
})();
