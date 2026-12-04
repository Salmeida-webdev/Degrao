(function () {
  "use strict";
  var app = document.getElementById("app");
  var state = { user: null, courses: [], dashboard: null, page: "home", slug: "", lessonId: "", course: null, quiz: null, quizResult: null, loginRole: "student", filters: { search: "", category: "Todas", level: "Todos" }, adminCategoryFilter: "Todas", adminCourseSort: "enrollments", adminSearch: "", modal: null, catalogLoading: false };
  var categories = ["Todas", "Design", "Tecnologia", "Fotografia", "Cultura", "Culinária", "Finanças", "Natureza"];
  var roleLabels = { student: "Aluno", instructor: "Instrutor", admin: "Administrador" };
  var icons = { student: "◉", instructor: "✦", admin: "▦" };
  function memberCredential(role) {
    var accounts = {
      student: { name: "Beatriz Nascimento", email: "aluna@degrao.local", password: "grao-aluno-26", description: "Cursos, progresso, aulas e certificados", initials: "BN" },
      instructor: { name: "Ana Carvalho", email: "ana@degrao.local", password: "grao-instrutor-26", description: "Estúdio de cursos e acompanhamento de turmas", initials: "AC" },
      admin: { name: "Luiza Matos", email: "luiza@degrao.local", password: "grao-admin-26", description: "Visão geral e indicadores da escola", initials: "LM" }
    };
    return accounts[role] || accounts.student;
  }
  function esc(value) { return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function initials(name) { return String(name || "D").trim().split(/\s+/).slice(0, 2).map(function (x) { return x[0] || ""; }).join("").toUpperCase(); }
  function toast(message, error) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var el = document.createElement("div"); el.className = "toast" + (error ? " error" : ""); el.setAttribute("role", error ? "alert" : "status"); el.textContent = message; document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 3600);
  }
  async function api(path, options) {
    options = options || {};
    var response = await fetch(path, { method: options.method || "GET", credentials: "same-origin", headers: Object.assign({}, options.body ? { "content-type": "application/json" } : {}, options.headers || {}), body: options.body ? JSON.stringify(options.body) : undefined });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok) throw new Error(data.error || "Não foi possível concluir esta ação.");
    return data;
  }
  function go(route) { location.hash = route; }
  function currentHash() { return decodeURIComponent(location.hash.replace(/^#\/?/, "")); }
  function parseRoute() {
    var parts = currentHash().split("/").filter(Boolean);
    if (!parts.length) return { page: "landing" };
    if (parts[0] === "course") return { page: "course", slug: parts[1] || "" };
    if (parts[0] === "learn") return { page: "learn", slug: parts[1] || "", lessonId: parts[2] || "" };
    if (parts[0] === "quiz") return { page: "quiz", quizId: parts[1] || "" };
    if (parts[0] === "members") return { page: "members", role: parts[1] || "" };
    if (["landing", "home", "catalog", "certificates", "instructor", "admin"].includes(parts[0])) return { page: parts[0] };
    return { page: "landing" };
  }
  function photo(url, alt, cls) { return '<img class="' + (cls || "") + '" src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="lazy" referrerpolicy="no-referrer">'; }
  function youtubeVideoId(value) {
    try {
      var url = new URL(String(value || ""));
      var host = url.hostname.toLowerCase();
      var videoId = "";
      if (host === "youtu.be") videoId = url.pathname.split("/").filter(Boolean)[0] || "";
      else if (["youtube.com","www.youtube.com","m.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"].includes(host)) {
        videoId = url.searchParams.get("v") || (url.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/) || [])[1] || "";
      }
      return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : "";
    } catch (_) { return ""; }
  }
  function footer() { return '<footer class="footer"><a class="footer-brand" href="#/landing" aria-label="Degrão — início"><img src="/brand-logo.png" alt="Degrão" loading="lazy"></a><small class="footer-note">Nota: perfis, dados e operações são demonstrativos.</small><span>Desenvolvido por <strong>LMX Soluções Digitais/Segundo Almeida</strong></span></footer>'; }
  function brand() { return '<a class="brand" href="#/landing" aria-label="Degrão — início"><img class="brand-logo" src="/brand-logo.png" alt="Degrão"></a>'; }
  function navLink(route, label, active) { return '<a class="nav-link ' + (active ? "active" : "") + '" href="#/' + route + '"' + (active ? ' aria-current="page"' : "") + '>' + label + '</a>'; }
  function appShell(content) {
    var catalogActive = ["catalog","course","learn","quiz"].includes(state.page);
    var nav = navLink("landing", "Início", state.page === "landing");
    if (state.user.role === "student") nav += navLink("home", "Meu espaço", state.page === "home") + navLink("catalog", "Cursos", catalogActive) + navLink("certificates", "Certificados", state.page === "certificates");
    if (state.user.role === "instructor") nav += navLink("instructor", "Estúdio", state.page === "instructor") + navLink("catalog", "Cursos", catalogActive);
    if (state.user.role === "admin") nav += navLink("admin", "Visão da escola", state.page === "admin") + navLink("instructor", "Conteúdo", state.page === "instructor") + navLink("catalog", "Cursos", catalogActive);
    return '<div class="shell shell-role-' + esc(state.user.role) + '"><header class="topbar">' + brand() + '<button class="mobile-menu" data-action="menu" aria-label="Abrir navegação" aria-expanded="false">☰</button><nav class="topnav" id="topnav" aria-label="Navegação principal">' + nav + '</nav><div class="top-actions"><span class="role-badge">' + esc(roleLabels[state.user.role]) + '</span><button class="user-menu" data-action="account" aria-label="Conta de ' + esc(state.user.name) + '"><span class="avatar">' + esc(initials(state.user.name)) + '</span><span>' + esc(state.user.name.split(" ")[0]) + '</span></button><a class="profile-switch" href="#/members"><span>Entrar</span></a></div></header><main class="main">' + content + footer() + '</main></div>';
  }
  function guestShell(content) {
    var catalogActive = ["catalog","course","learn","quiz"].includes(state.page);
    var nav = navLink("landing", "Início", state.page === "landing") + navLink("catalog", "Cursos", catalogActive);
    var membersPage = state.page === "members";
    return '<div class="shell shell-guest' + (membersPage ? ' shell-members' : '') + '"><header class="topbar">' + brand() + '<button class="mobile-menu" data-action="menu" aria-label="Abrir navegação" aria-expanded="false">☰</button><nav class="topnav" id="topnav" aria-label="Navegação principal">' + nav + '</nav><div class="top-actions"><a class="profile-switch" href="#/members"><span>Entrar</span></a></div></header><main class="main' + (membersPage ? ' main-members' : '') + '">' + content + (membersPage ? '' : footer()) + '</main></div>';
  }
  function pageHero(title, subtitle, action) {
    return '<div class="page-title"><div><span class="eyebrow">Degrão · ' + esc(roleLabels[state.user.role]) + '</span><h1>' + title + '</h1><p>' + subtitle + '</p></div>' + (action || "") + '</div>';
  }
  function courseCard(course) {
    var enrollment = course.enrolled ? '<span class="badge">Matriculado</span>' : "";
    return '<article class="course-card" data-category="' + esc(course.category) + '" data-level="' + esc(course.level) + '" data-search="' + esc((course.title + " " + course.tagline + " " + course.description + " " + course.category + " " + course.instructor_name).toLowerCase()) + '"><a href="#/course/' + encodeURIComponent(course.slug) + '" aria-label="Ver curso ' + esc(course.title) + '"><div class="course-image">' + photo(course.image_url, course.title, "") + '<span class="course-tag">' + esc(course.category) + '</span><span class="course-duration">' + esc(course.duration_label) + '</span></div></a><div class="course-body"><div class="course-meta">' + enrollment + (enrollment ? '<span>·</span>' : "") + '<span>' + esc(course.level) + '</span>' + (Number(course.video_count || 0) ? '<span class="course-video-tag">▶ ' + Number(course.video_count) + (Number(course.video_count) === 1 ? ' aula em vídeo' : ' aulas em vídeo') + '</span>' : "") + '</div><h3><a href="#/course/' + encodeURIComponent(course.slug) + '">' + esc(course.title) + '</a></h3><p>' + esc(course.tagline) + '</p><div class="card-foot"><span class="instructor-mini"><span class="avatar-small">' + esc(initials(course.instructor_name)) + '</span>' + esc(course.instructor_name) + '</span><a class="card-arrow" href="#/course/' + encodeURIComponent(course.slug) + '" aria-label="Abrir curso ' + esc(course.title) + '">↗</a></div></div></article>';
  }
  function renderLanding() {
    var heroImage = state.courses[5] || state.courses[0] || { image_url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=82", title: "Materiais para aprender fazendo" };
    var secondaryImage = state.courses[2] || state.courses[1] || heroImage;
    var featured = state.courses.slice(0, 4).map(courseCard).join("") || '<div class="empty-state"><h3>Novos percursos estão chegando</h3><p>Volte em breve para conhecer a primeira turma de cursos.</p></div>';
    var topicNames = Array.from(new Set(state.courses.map(function (course) { return course.category; }).filter(Boolean)));
    var topics = topicNames.map(function (topic) { return '<span class="landing-topic">' + esc(topic) + '</span>'; }).join("");
    var memberRoles = [
      { role: "student", icon: "◉", kicker: "Aprender", title: "Aluno", copy: "Acesse seus cursos, retome aulas, acompanhe seu progresso e consulte certificados.", action: "Acessar espaço do aluno" },
      { role: "instructor", icon: "✦", kicker: "Ensinar", title: "Instrutor", copy: "Crie e organize cursos, módulos, aulas e avaliações; acompanhe suas turmas.", action: "Acessar estúdio do instrutor" },
      { role: "admin", icon: "▦", kicker: "Gerir", title: "Administrador", copy: "Consulte a oferta de cursos, matrículas, alunos e indicadores da escola.", action: "Acessar gestão da escola" }
    ];
    var roleCards = memberRoles.map(function (item) { return '<a class="member-preview-card member-preview-' + item.role + '" href="#/members/' + item.role + '"><span class="member-preview-symbol" aria-hidden="true">' + item.icon + '</span><span class="member-preview-kicker">' + item.kicker + '</span><strong>' + item.title + '</strong><p>' + item.copy + '</p><span class="member-preview-link">' + item.action + ' <span aria-hidden="true">↗</span></span></a>'; }).join("");
    return '<section class="landing-hero" aria-labelledby="landing-title"><div class="landing-copy"><span class="eyebrow">Uma escola de aprendizagem prática</span><h1 id="landing-title">Conhecimento se cultiva.<br><em>De grão em grão.</em></h1><p>A Degrão conecta pessoas, ideias e prática em percursos online. Explore temas diversos, aprenda por etapas e acompanhe sua evolução em um só lugar.</p><div class="hero-actions"><a class="button button-primary" href="#/catalog">Explorar cursos <span aria-hidden="true">↗</span></a><a class="button button-light" href="#/members">Escolher meu perfil</a></div><div class="landing-note"><span class="landing-note-mark" aria-hidden="true">✳</span><span>Para quem quer aprender, para quem quer ensinar e para quem cuida da escola.</span></div></div><div class="landing-image-field"><div class="landing-photo-main">' + photo(heroImage.image_url, heroImage.title, "") + '<span class="image-caption">Aprender no ritmo da prática</span></div><div class="landing-photo-small">' + photo(secondaryImage.image_url, secondaryImage.title, "") + '</div><div class="landing-grain-seal" aria-hidden="true"><span>de grão<br>em grão</span></div></div></section><section class="landing-values" aria-label="O que você encontra na Degrão"><article><span class="value-glyph" aria-hidden="true">◌</span><div><strong>Percursos organizados</strong><p>Temas divididos em módulos e aulas para você saber por onde começar.</p></div></article><article><span class="value-glyph" aria-hidden="true">⌁</span><div><strong>Aprendizado acompanhado</strong><p>Veja o que já concluiu e retome seu percurso quando voltar.</p></div></article><article><span class="value-glyph" aria-hidden="true">✳</span><div><strong>Aprenda fazendo</strong><p>Vídeos, materiais e avaliações aproximam conteúdo e aplicação.</p></div></article></section><section class="landing-section landing-featured" id="cursos"><div class="landing-section-heading"><span class="eyebrow">Explore a escola</span><h2>Um catálogo para seguir a curiosidade.</h2><p>Conheça cursos de diferentes áreas, veja o que será estudado e escolha um tema para começar. Cada página apresenta o conteúdo, a duração e os critérios de conclusão. Os percursos combinam materiais da Degrão com aulas em vídeo do YouTube, indicados como complemento.</p><div class="landing-topics" aria-label="Temas disponíveis no catálogo">' + topics + '</div><a class="section-link" href="#/catalog">Ver todos os cursos <span aria-hidden="true">↗</span></a></div><div class="course-grid landing-course-grid">' + featured + '</div></section><section class="learning-path-section"><div class="path-image">' + photo(state.courses[7] ? state.courses[7].image_url : secondaryImage.image_url, "Espaço de estudo e aprendizagem", "") + '<span class="path-photo-label">Do interesse à prática</span></div><div class="path-copy"><span class="eyebrow">Como funciona</span><h2>Uma experiência clara, da escolha à conclusão.</h2><p class="path-intro">Cada etapa ajuda você a entender o próximo passo sem perder de vista seu progresso.</p><div class="path-steps"><article><span class="path-step-icon" aria-hidden="true">01</span><div><strong>Explore o catálogo</strong><p>Pesquise por assunto, nível ou instrutor e abra a página do curso para conhecer os detalhes.</p></div></article><article><span class="path-step-icon" aria-hidden="true">02</span><div><strong>Estude por módulos</strong><p>Encontre aulas, vídeos e materiais de apoio organizados por tema.</p></div></article><article><span class="path-step-icon" aria-hidden="true">03</span><div><strong>Pratique e acompanhe</strong><p>Conclua aulas, responda avaliações e acompanhe os resultados e orientações.</p></div></article><article><span class="path-step-icon" aria-hidden="true">04</span><div><strong>Consulte sua conclusão</strong><p>Ao cumprir os critérios apresentados no curso, consulte seu certificado na área do aluno.</p></div></article></div></div></section><section class="landing-section member-preview" id="perfis"><div class="landing-section-heading"><span class="eyebrow">Acesso por perfil</span><h2>Entre direto no espaço que corresponde à sua função.</h2><p>Escolha um perfil para entrar. Alunos cadastrados usam o próprio e-mail e senha.</p></div><div class="member-preview-grid">' + roleCards + '</div></section><section class="landing-faq-section" id="duvidas"><div class="landing-faq-intro"><span class="eyebrow">Antes de começar</span><h2>Dúvidas frequentes</h2><p>Informações diretas sobre acesso, cursos e esta versão da plataforma.</p></div><div class="landing-faq-list"><details><summary>Como acesso um perfil?</summary><p>Escolha aluno, instrutor ou administrador nos cartões acima. Os dados de acesso já aparecem preenchidos. Alunos cadastrados entram com os próprios dados.</p></details><details><summary>Preciso criar uma conta?</summary><p>Não. Os perfis já estão disponíveis para acesso. Alunos cadastrados pela administração entram com o e-mail e a senha definidos no cadastro.</p></details><details><summary>Como recebo um certificado?</summary><p>Conclua as aulas obrigatórias e atenda aos critérios de avaliação informados na página de cada curso. Os certificados ficam disponíveis na área do aluno.</p></details><details><summary>Há cobrança ou matrícula comercial?</summary><p>Não há cobrança de cursos nesta área.</p></details></div></section><section class="landing-cta"><div><span class="eyebrow">Seu próximo passo começa com uma escolha</span><h2>Encontre um tema. Acesse seu espaço. Comece a aprender.</h2></div><div class="hero-actions"><a class="button button-primary" href="#/catalog">Explorar catálogo</a><a class="button button-light" href="#/members">Acessar por perfil</a></div></section>';
  }
  function renderMembers(role) {
    var keys=["student","instructor","admin"];
    if (role && keys.includes(role)) state.loginRole = role;
    var selected = memberCredential(state.loginRole);
    var tabs = keys.map(function(key){var a=memberCredential(key);return '<button class="member-role-card ' + (key===state.loginRole?'selected':'') + '" type="button" data-action="select-login-role" data-role="'+key+'" aria-pressed="'+(key===state.loginRole?'true':'false')+'"><span class="member-avatar">'+a.initials+'</span><span><strong>'+roleLabels[key]+'</strong><small>'+a.description+'</small></span><span class="member-role-check" aria-hidden="true">✓</span></button>';}).join("");
    return '<section class="members-layout"><div class="members-story"><a class="members-back" href="#/landing">← Voltar à Degrão</a><span class="eyebrow">Área de membros</span><h1>Seu espaço começa com um acesso.</h1><p>Entre na escola pelo seu perfil. Cada área tem navegação, ferramentas e permissões próprias.</p><div class="members-art" aria-hidden="true"><div class="members-art-orbit"></div><div class="members-art-orbit orbit-small"></div><div class="members-art-seed">✳</div><span class="members-art-caption">Aprender · ensinar · acompanhar</span></div><div class="members-story-footer"><img class="members-brand-logo" src="/brand-logo.png" alt="Degrão"><span>Conhecimento que cria raiz.</span></div></div><div class="members-form-side"><div class="members-form-card"><span class="eyebrow">Acesso por perfil</span><h2>Entrar na área de membros</h2><p class="members-lead">Selecione seu perfil e informe os dados de acesso. Eles já aparecem preenchidos para agilizar a entrada.</p><div class="member-role-list">'+tabs+'</div><form id="member-login-form" class="member-login-form"><input type="hidden" name="role" value="'+state.loginRole+'"><label class="field"><span>E-mail</span><input type="email" name="email" value="'+esc(selected.email)+'" autocomplete="username" required></label><label class="field"><span>Senha</span><div class="password-field"><input id="member-password" type="password" name="password" value="'+esc(selected.password)+'" autocomplete="current-password" placeholder="Digite sua senha" required><button type="button" class="password-toggle" data-action="toggle-password" aria-label="Mostrar senha" aria-pressed="false">Mostrar</button></div></label><div id="member-login-error" class="form-error" role="alert" hidden></div><button class="button button-primary member-submit" type="submit">Entrar como '+roleLabels[state.loginRole].toLowerCase()+'</button></form><p class="members-demo-note">Nota: esta plataforma usa perfis e dados demonstrativos.</p></div></div></section>';
  }
  function catalogFilters() {
    var courseCategories = state.courses.map(function(c){return c.category;}).filter(Boolean);
    var categoryOptions = ["Todas"].concat(Array.from(new Set(categories.filter(function(x){return x!=="Todas";}).concat(courseCategories))).sort(function(a,b){return a.localeCompare(b,"pt-BR");}));
    var courseLevels = state.courses.map(function(c){return c.level;}).filter(Boolean);
    var levelOptions = ["Todos"].concat(Array.from(new Set(["Iniciante","Intermediário","Avançado"].concat(courseLevels))).sort(function(a,b){return a.localeCompare(b,"pt-BR");}));
    var catOptions = categoryOptions.map(function (x) { return '<option' + (state.filters.category === x ? " selected" : "") + '>' + esc(x) + '</option>'; }).join("");
    var levels = levelOptions.map(function (x) { return '<option' + (state.filters.level === x ? " selected" : "") + '>' + esc(x) + '</option>'; }).join("");
    return '<div class="filters"><label class="searchbox"><span class="search-icon" aria-hidden="true">⌕</span><span class="sr-only">Buscar curso</span><input id="course-search" type="search" placeholder="Buscar por curso, tema ou instrutor" value="' + esc(state.filters.search) + '"></label><label class="select-wrap"><span class="sr-only">Filtrar por tema</span><select id="course-category" aria-label="Filtrar por tema">' + catOptions + '</select></label><label class="select-wrap"><span class="sr-only">Filtrar por nível</span><select id="course-level" aria-label="Filtrar por nível">' + levels + '</select></label></div>';
  }
  function renderCatalog() {
    if (!state.courses.length) return '<section class="hero"><div class="hero-copy"><span class="eyebrow">Conhecimento em movimento</span><h1>Um percurso começa com uma ideia.</h1><p>O catálogo está sendo preparado. Tente novamente em instantes.</p><div class="hero-actions"><button class="button button-primary" data-action="reload">Recarregar catálogo</button></div></div><div class="hero-art" aria-hidden="true"></div></section><div class="empty-state"><h3>Nenhum curso disponível agora</h3><p>Quando um percurso for publicado, ele aparecerá aqui.</p></div>';
    var cards = state.courses.map(courseCard).join("");
    return '<section class="catalog-intro"><div><span class="eyebrow">Conhecimento em movimento</span><h1>Um tema pode abrir um mundo.</h1><p>Escolha um percurso independente e avance no seu ritmo.</p></div><a class="button button-outline" href="#/members">Acessar área de membros</a></section><div id="catalog-list"><div class="section-head"><div><h2>Todos os percursos</h2><p>Explore por tema, nível ou instrutor.</p></div><span class="badge">' + state.courses.length + ' cursos</span></div>' + catalogFilters() + '<div class="course-grid" id="course-grid">' + cards + '</div><div id="catalog-empty" class="empty-state" hidden><h3>Nenhum curso encontrado</h3><p>Revise os filtros ou tente buscar por outro tema.</p><button class="button button-outline" data-action="clear-filters">Limpar filtros</button></div></div>';
  }
  function formatDashboardDate(value) {
    if (!value) return "Sem atividade registrada";
    var date = new Date(value);
    return isNaN(date.getTime()) ? "Sem atividade registrada" : date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  }
  function renderStudentMilestones(data) {
    var courses = data.enrolled_courses || [];
    var certificates = data.certificates || [];
    var milestones = [
      { title: "Primeira matrícula", detail: courses.length ? courses.length + (courses.length === 1 ? " percurso na sua biblioteca" : " percursos na sua biblioteca") : "Escolha um percurso para começar", done: courses.length > 0, icon: "↗" },
      { title: "Primeira aula concluída", detail: Number(data.completed_lessons || 0) + (Number(data.completed_lessons || 0) === 1 ? " aula concluída" : " aulas concluídas"), done: Number(data.completed_lessons || 0) > 0, icon: "▤" },
      { title: "Avaliação aprovada", detail: Number(data.passed_quizzes || 0) + (Number(data.passed_quizzes || 0) === 1 ? " aprovação" : " aprovações"), done: Number(data.passed_quizzes || 0) > 0, icon: "✦" },
      { title: "Primeiro certificado", detail: Number(data.certificate_count || 0) + (Number(data.certificate_count || 0) === 1 ? " certificado" : " certificados"), done: certificates.length > 0, icon: "✧" }
    ];
    var complete = milestones.filter(function (item) { return item.done; }).length;
    var recent = certificates[0];
    var items = milestones.map(function (item) { return '<article class="milestone-item ' + (item.done ? "is-complete" : "") + '"><span class="milestone-icon" aria-hidden="true">' + (item.done ? "✓" : item.icon) + '</span><span><strong>' + item.title + '</strong><small>' + esc(item.detail) + '</small></span><span class="milestone-state">' + (item.done ? "Concluído" : "Próximo marco") + '</span></article>'; }).join("");
    var highlight = recent ? '<div class="achievement-feature"><span class="achievement-kicker">Conquista mais recente</span><span class="achievement-seal" aria-hidden="true">✧</span><strong>' + esc(recent.course_title) + '</strong><small>Certificado emitido em ' + esc(formatDashboardDate(recent.issued_at)) + '</small><a class="button button-light" href="#/certificates">Abrir meus certificados</a></div>' : '<div class="achievement-feature achievement-empty"><span class="achievement-kicker">Seu próximo marco</span><span class="achievement-seal" aria-hidden="true">✳</span><strong>Seu primeiro certificado pode começar aqui.</strong><small>Conclua as aulas e avaliações obrigatórias de um percurso.</small><a class="button button-light" href="#/catalog">Encontrar um curso</a></div>';
    return '<section class="student-journey-grid"><div class="panel student-milestones"><div class="panel-head"><div><span class="eyebrow">Sua trajetória</span><h2>Marcos de aprendizagem</h2><p>' + complete + ' de ' + milestones.length + ' marcos alcançados.</p></div><span class="journey-score">' + Math.round(complete * 100 / milestones.length) + '%</span></div><div class="milestone-list">' + items + '</div></div>' + highlight + '</section>';
  }
  function renderStudentRecommendations(active) {
    var picks = state.courses.filter(function (course) { return !course.enrolled; });
    if (active && active.category) picks.sort(function (a, b) { return Number(b.category === active.category) - Number(a.category === active.category); });
    picks = picks.slice(0, 3);
    var title = active && active.category ? "Continue explorando " + active.category : "Descubra seu próximo percurso";
    var cards = picks.length ? picks.map(courseCard).join("") : '<div class="empty-state"><h3>Você já explorou todos os percursos publicados</h3><p>Volte ao catálogo para acompanhar novos cursos.</p><a class="button button-outline" href="#/catalog">Abrir catálogo</a></div>';
    return '<section class="student-discovery"><div class="section-head"><div><span class="eyebrow">Mais para aprender</span><h2>' + esc(title) + '</h2><p>Outros cursos disponíveis para ampliar sua jornada.</p></div><a class="section-link" href="#/catalog">Ver catálogo completo</a></div><div class="course-grid student-recommendation-grid">' + cards + '</div></section>';
  }
  function renderHome() {
    if (!state.user) return renderCatalog();
    if (state.user.role !== "student") return state.user.role === "admin" ? renderAdmin() : renderInstructor();
    var data = state.dashboard || {};
    var active = data.active_course;
    var next = data.next_activities || [];
    var courses = data.enrolled_courses || [];
    var activeStep = active && next.find(function (item) { return item.course_slug === active.slug; });
    var continueHref = activeStep ? activeStep.kind === "quiz" ? "#/quiz/" + encodeURIComponent(activeStep.quiz_id) : "#/learn/" + encodeURIComponent(activeStep.course_slug) + "/" + encodeURIComponent(activeStep.lesson_id) : "#/catalog";
    var continueLabel = activeStep ? activeStep.kind === "quiz" ? "Continuar avaliação" : "Retomar aula" : "Explorar cursos";
    var hero = '<section class="hero student-dashboard-hero"><div class="hero-copy"><span class="eyebrow">Olá, ' + esc(state.user.name.split(" ")[0]) + ' · Área do aluno</span><h1>Seu aprendizado ganha ritmo a cada passo.</h1><p>Encontre seu próximo avanço, retome um curso e acompanhe tudo o que já conquistou.</p><div class="hero-actions"><a class="button button-primary" href="' + continueHref + '">' + continueLabel + '</a><a class="button button-light" href="#/catalog">Explorar cursos</a></div><div class="student-hero-foot"><span class="student-hero-dot" aria-hidden="true">✳</span><span>' + Number(data.in_progress_count || 0) + (Number(data.in_progress_count || 0) === 1 ? " percurso em andamento" : " percursos em andamento") + ' · ' + Number(data.completed_lessons || 0) + ' aulas concluídas</span></div></div><div class="hero-art">' + photo(active ? active.image_url : state.courses[0] ? state.courses[0].image_url : "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=82", "Imagem de curso em destaque", "") + '<span class="hero-stamp">De grão<br>em grão</span></div></section>';
    var metrics = '<div class="metric-row"><div class="metric-card"><div class="metric-top"><span>Cursos em andamento</span><span class="metric-icon">↗</span></div><div class="metric-value">' + (data.in_progress_count || 0) + '</div><div class="metric-note">Percursos que você pode retomar</div></div><div class="metric-card"><div class="metric-top"><span>Aulas concluídas</span><span class="metric-icon">✓</span></div><div class="metric-value">' + (data.completed_lessons || 0) + '</div><div class="metric-note">Seu progresso registrado</div></div><div class="metric-card"><div class="metric-top"><span>Avaliações aprovadas</span><span class="metric-icon">✦</span></div><div class="metric-value">' + (data.passed_quizzes || 0) + '</div><div class="metric-note">Conhecimento colocado em prática</div></div><div class="metric-card"><div class="metric-top"><span>Certificados</span><span class="metric-icon">✧</span></div><div class="metric-value">' + (data.certificate_count || 0) + '</div><div class="metric-note">Percursos concluídos</div></div></div>';
    var continuePanel = active ? '<div class="continue-card"><div class="continue-image">' + photo(active.image_url, active.title, "") + '</div><div class="continue-content"><span class="eyebrow">Seu próximo avanço</span><h3>' + esc(active.title) + '</h3><p>' + esc(activeStep ? activeStep.title : active.next_lesson_title || "Escolha a próxima etapa do seu percurso.") + '</p><div class="progress-track" aria-label="Progresso do curso"><div class="progress-fill" style="width:' + Number(active.progress_percent || 0) + '%"></div></div><div class="progress-line"><span>' + Number(active.completed_lessons || 0) + ' de ' + Number(active.total_lessons || 0) + ' aulas</span><span>' + Number(active.progress_percent || 0) + '%</span></div><a class="button button-dark" href="' + continueHref + '">' + continueLabel + '</a></div></div>' : '<div class="empty-state"><h3>Seu próximo percurso está esperando</h3><p>Escolha um curso para iniciar sua trilha de aprendizagem e registrar seus avanços.</p><a class="button button-primary" href="#/catalog">Ver catálogo</a></div>';
    var activity = next.length ? next.map(function (item) { var href = item.kind === "quiz" ? "#/quiz/" + encodeURIComponent(item.quiz_id) : "#/learn/" + encodeURIComponent(item.course_slug) + "/" + encodeURIComponent(item.lesson_id); return '<div class="activity-item"><span class="activity-icon">' + (item.kind === "quiz" ? "✦" : "▤") + '</span><span class="activity-copy"><strong>' + esc(item.title) + '</strong><span>' + esc(item.course_title) + ' · ' + (item.kind === "quiz" ? "avaliação" : "aula") + '</span></span><a class="button button-outline" href="' + href + '">' + (item.kind === "quiz" ? "Responder" : "Abrir aula") + '</a></div>'; }).join("") : '<div class="empty-state"><h3>Sem atividades pendentes</h3><p>Você pode descobrir um novo assunto ou revisar seus certificados.</p><a class="button button-outline" href="#/certificates">Ver certificados</a></div>';
    var enrolled = courses.length ? courses.map(function (course) { var completed = !!course.certificate; return '<div class="course-row ' + (completed ? "course-row-complete" : "") + '"><a href="#/course/' + encodeURIComponent(course.slug) + '">' + photo(course.image_url, course.title, "") + '</a><div><h3><a href="#/course/' + encodeURIComponent(course.slug) + '">' + esc(course.title) + '</a></h3><p>' + (completed ? "Concluído" : Number(course.progress_percent || 0) + "% concluído") + ' · ' + esc(course.category) + '</p><div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:' + Number(course.progress_percent || 0) + '%"></div></div></div><span class="circle-progress">' + (completed ? "✓" : Number(course.progress_percent || 0) + "%") + '</span></div>'; }).join("") : '<div class="empty-state"><h3>Nenhuma matrícula ainda</h3><p>Explore o catálogo para encontrar um curso.</p></div>';
    return hero + metrics + '<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><span class="eyebrow">Seu espaço de aprendizagem</span><h2>Continue de onde parou</h2><p>Seu percurso ativo, salvo automaticamente.</p></div></div>' + continuePanel + '<div class="panel-head" style="margin-top:25px"><div><h2>Meus cursos</h2><p>Acompanhe cada etapa do seu aprendizado.</p></div><a class="section-link" href="#/catalog">Explorar mais</a></div>' + enrolled + '</section><aside class="panel"><div class="panel-head"><div><span class="eyebrow">Próximas etapas</span><h2>Atividades para avançar</h2><p>Retome com uma ação simples.</p></div></div><div class="activity-list">' + activity + '</div></aside></div>' + renderStudentMilestones(data) + renderStudentRecommendations(active);
  }
  function renderCourseDetail(course) {
    if (!course) return '<div class="skeleton"></div>';
    var fact = '<span class="fact-pill">' + esc(course.level) + '</span><span class="fact-pill">' + esc(course.duration_label) + '</span><span class="fact-pill">' + course.module_count + ' módulos · ' + course.lesson_count + ' aulas</span>' + (Number(course.video_count || 0) ? '<span class="fact-pill fact-video">▶ ' + Number(course.video_count) + (Number(course.video_count) === 1 ? ' aula em vídeo' : ' aulas em vídeo') + '</span>' : "");
    var previewId = youtubeVideoId(course.public_video && course.public_video.url);
    var publicVideo = previewId ? '<section class="course-video-preview panel" aria-label="Aula pública do curso"><div class="video-preview-heading"><div><span class="eyebrow">Aula pública complementar</span><h2>' + esc(course.public_video.lesson_title || "Vídeo relacionado") + '</h2><p>' + esc(course.public_video.title) + (course.public_video.creator ? ' · ' + esc(course.public_video.creator) : "") + '</p></div><a class="button button-outline" href="' + esc(course.public_video.url) + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube ↗</a></div><div class="youtube-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + previewId + '?rel=0" title="' + esc(course.public_video.title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></section>' : "";
    var canManageCourse = state.user && (state.user.role === "admin" || state.user.role === "instructor" && state.user.id === course.instructor_id);
    var cta = !state.user ? '<button class="button button-primary" data-action="member-access" data-role="student" data-return="#/course/' + esc(course.slug) + '">Entrar para se matricular</button>' : state.user.role === "student" ? (course.enrolled ? course.next_activity && course.next_activity.kind === "quiz" ? '<a class="button button-primary" href="#/quiz/' + encodeURIComponent(course.next_activity.id) + '">Continuar pela avaliação</a>' : course.next_activity ? '<a class="button button-primary" href="#/learn/' + encodeURIComponent(course.slug) + '/' + encodeURIComponent(course.next_activity.id) + '">Continuar aprendendo</a>' : '<a class="button button-primary" href="#/certificates">' + (course.certificate ? "Abrir certificado" : "Percurso concluído") + '</a>' : '<button class="button button-primary" data-action="enroll" data-course="' + esc(course.id) + '">Matricular-se</button>') : canManageCourse ? '<button class="button button-primary" data-action="manage-course" data-slug="' + esc(course.slug) + '">Gerenciar este curso</button>' : '<span class="badge">Prévia de leitura · conteúdo de outro instrutor</span>';
    var modules = course.modules.map(function (m, i) {
      var lessons = m.lessons.map(function (l) { var done = l.completed ? "✓" : (l.type === "video" ? "▶" : "·"); return '<a class="lesson-item ' + (l.completed ? "completed" : "") + '" href="' + (course.enrolled && state.user && state.user.role === "student" ? "#/learn/" + encodeURIComponent(course.slug) + "/" + encodeURIComponent(l.id) : "#/course/" + encodeURIComponent(course.slug)) + '"><span class="lesson-check">' + done + '</span><span class="lesson-title">' + esc(l.title) + '</span><span>' + Number(l.duration_minutes) + ' min</span></a>'; }).join("");
      var quizRow = m.quiz ? course.enrolled && state.user && state.user.role === "student" ? '<a class="lesson-item ' + (m.quiz.passed ? "completed" : "") + '" href="#/quiz/' + encodeURIComponent(m.quiz.id) + '"><span class="lesson-check">' + (m.quiz.passed ? "✓" : "✦") + '</span><span class="lesson-title">' + esc(m.quiz.title) + '</span><span>' + (m.quiz.passed ? "Aprovada" : m.quiz.attempts_left > 0 ? m.quiz.pass_score + "% · avaliar" : "Tentativas usadas") + '</span></a>' : '<div class="lesson-item"><span class="lesson-check">✦</span><span class="lesson-title">' + esc(m.quiz.title) + '</span><span>' + m.quiz.pass_score + '% para aprovação</span></div>' : "";
      return '<details class="module-card"' + (i === 0 ? " open" : "") + '><summary class="module-toggle"><span>' + (i + 1) + '. ' + esc(m.title) + '<span class="module-sub">' + m.lessons.length + ' aulas' + (m.quiz ? " · avaliação" : "") + '</span></span><span class="module-chevron" aria-hidden="true">⌄</span></summary><div class="lesson-list">' + lessons + quizRow + '</div></details>';
    }).join("");
    return '<div class="breadcrumb"><a href="#/catalog">Catálogo</a><span>/</span><span>' + esc(course.category) + '</span></div><section class="detail-hero"><div class="detail-copy"><span class="eyebrow">' + esc(course.category) + ' · ' + esc(course.level) + '</span><h1>' + esc(course.title) + '</h1><p>' + esc(course.description) + '</p><div class="detail-facts">' + fact + '</div><div class="instructor-mini" style="color:#eee"><span class="avatar-small">' + esc(initials(course.instructor_name)) + '</span>Com ' + esc(course.instructor_name) + '</div><div class="hero-actions">' + cta + '</div></div><div class="detail-image">' + photo(course.image_url, course.title, "") + '</div></section>'+ publicVideo + '<div class="dashboard-grid" style="margin-top:20px"><section class="panel"><div class="panel-head"><div><h2>O que você vai aprender</h2><p>Conteúdo organizado para avançar com clareza.</p></div><span class="badge">' + course.module_count + ' módulos</span></div><div class="course-outline">' + modules + '</div></section><aside class="panel"><div class="panel-head"><div><h2>Seu percurso</h2><p>Critérios de conclusão transparentes.</p></div></div><div class="activity-list"><div class="activity-item"><span class="activity-icon">1</span><span class="activity-copy"><strong>Concluir as aulas obrigatórias</strong><span>Marque cada aula como concluída.</span></span></div><div class="activity-item"><span class="activity-icon">2</span><span class="activity-copy"><strong>Aprovar avaliações</strong><span>Nota mínima de ' + course.completion_score + '% em cada módulo.</span></span></div><div class="activity-item"><span class="activity-icon">3</span><span class="activity-copy"><strong>Receber certificado</strong><span>O certificado é liberado ao cumprir os critérios.</span></span></div></div><div style="margin-top:16px">' + cta + '</div></aside></div>';
  }
  function renderLesson() {
    var course = state.course;
    if (!course) return '<div class="skeleton"></div>';
    var lesson = null, currentModule = null;
    course.modules.forEach(function (m) { m.lessons.forEach(function (l) { if (l.id === state.lessonId) { lesson = l; currentModule = m; } }); });
    if (!lesson) return '<div class="empty-state"><h3>Aula não encontrada</h3><p>Volte ao curso e escolha uma aula disponível.</p><a class="button button-outline" href="#/course/' + encodeURIComponent(course.slug) + '">Voltar ao curso</a></div>';
    var youtubeId = youtubeVideoId(lesson.video_url);
    var player = youtubeId
      ? '<div class="youtube-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + youtubeId + '?rel=0" title="' + esc(lesson.video_title || lesson.title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'
      : lesson.video_url ? '<video controls preload="none" poster="' + esc(course.image_url) + '" aria-label="Vídeo da aula"><source src="' + esc(lesson.video_url) + '" type="video/mp4">Seu navegador não oferece suporte ao vídeo.</video>' : '<div class="video-empty"><span>▤</span><strong>Aula em texto</strong><p style="color:#d7cbd8">Leia o conteúdo abaixo e avance no seu ritmo.</p></div>';
    var videoSource = youtubeId ? '<div class="video-source"><div><strong>Vídeo público complementar</strong><span>' + esc(lesson.video_title || lesson.title) + (lesson.video_creator ? ' · ' + esc(lesson.video_creator) : "") + '</span></div><a href="' + esc(lesson.video_url) + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube ↗</a></div>' : "";
    var content = (lesson.content || "").split(/\n\n+/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var actions = '<div class="hero-actions"><button class="button button-primary" data-action="complete-lesson" data-lesson="' + esc(lesson.id) + '" data-course="' + esc(course.slug) + '">' + (lesson.completed ? "Aula concluída ✓" : "Marcar aula como concluída") + '</button>' + (lesson.material_title ? '<a class="button button-outline" href="/api/materials/' + encodeURIComponent(lesson.id) + '" download>Baixar material</a>' : "") + (currentModule.quiz ? '<a class="button button-dark" href="#/quiz/' + encodeURIComponent(currentModule.quiz.id) + '">Ir para avaliação do módulo</a>' : "") + '</div>';
    var outline = course.modules.map(function (m) { return '<section class="module-card"><div class="module-toggle"><span>' + esc(m.title) + '<span class="module-sub">' + m.lessons.filter(function (l) { return l.completed; }).length + ' de ' + m.lessons.length + ' aulas</span></span></div><div class="lesson-list">' + m.lessons.map(function (l) { return '<a class="lesson-item ' + (l.id === lesson.id ? "selected" : "") + '" href="#/learn/' + encodeURIComponent(course.slug) + '/' + encodeURIComponent(l.id) + '"><span class="lesson-check">' + (l.completed ? "✓" : (l.type === "video" ? "▶" : "·")) + '</span><span class="lesson-title">' + esc(l.title) + '</span></a>'; }).join("") + (m.quiz ? '<a class="lesson-item" href="#/quiz/' + encodeURIComponent(m.quiz.id) + '"><span class="lesson-check">✦</span><span class="lesson-title">' + esc(m.quiz.title) + '</span></a>' : "") + '</div></section>'; }).join("");
    return '<div class="breadcrumb"><a href="#/course/' + encodeURIComponent(course.slug) + '">' + esc(course.title) + '</a><span>/</span><span>' + esc(currentModule.title) + '</span></div><div class="learning-layout"><article class="panel"><div class="panel-head"><div><span class="eyebrow">Aula · ' + Number(lesson.duration_minutes) + ' min</span><h2 style="margin-top:9px">' + esc(lesson.title) + '</h2></div></div><div class="lesson-player ' + (youtubeId ? "youtube-player" : "") + '">' + player + '</div>' + videoSource + '<div class="lesson-text">' + content + (lesson.material_text ? '<h3>Para levar com você</h3><p>' + esc(lesson.material_text) + '</p>' : "") + '</div>' + actions + '</article><aside class="panel"><div class="panel-head"><div><h2>Mapa do curso</h2><p>Seu progresso fica salvo no banco.</p></div></div><div class="course-outline">' + outline + '</div></aside></div>';
  }
  function renderQuiz() {
    var quiz = state.quiz;
    if (!quiz) return '<div class="skeleton"></div>';
    if (state.quizResult) {
      var result = state.quizResult;
      var feedback = (result.feedback || []).map(function (f) { return '<div class="feedback-item ' + (f.correct ? "" : "wrong") + '"><strong>' + (f.correct ? "Correto" : "Revise este ponto") + ' · ' + esc(f.question) + '</strong><p>Sua resposta: ' + esc(f.selected) + '</p>' + (!f.correct ? '<p>Resposta esperada: <strong>' + esc(f.answer) + '</strong></p>' : '') + '<span>' + esc(f.explanation) + '</span></div>'; }).join("");
      var canRetry = !result.passed && Number(quiz.attempts_left) > 0;
      return '<div class="breadcrumb"><a href="#/course/' + encodeURIComponent(quiz.course_slug) + '">' + esc(quiz.course_title) + '</a><span>/</span><span>Avaliação</span></div><section class="panel"><span class="eyebrow">Resultado da avaliação</span><h1 style="font-size:40px;margin:13px 0 7px">' + (result.passed ? "Etapa concluída!" : "Quase lá — revise os pontos abaixo") + '</h1><p>Você acertou <strong>' + result.score + '%</strong>. Nota mínima: ' + quiz.pass_score + '%. Tentativa ' + result.attempt_number + ' de ' + quiz.attempt_limit + '.</p><div class="quiz-feedback">' + feedback + '</div><div class="hero-actions">' + (result.passed ? '<a class="button button-primary" href="#/course/' + encodeURIComponent(quiz.course_slug) + '">Voltar ao percurso</a>' : canRetry ? '<button class="button button-primary" data-action="retry-quiz">Tentar novamente</button>' : '<span class="badge">Limite de tentativas atingido</span>') + '<a class="button button-outline" href="#/home">Meu espaço</a></div></section>';
    }
    var questions = quiz.questions.map(function (q, i) { return '<fieldset class="quiz-question"><legend class="sr-only">Questão ' + (i + 1) + '</legend><h3>' + (i + 1) + '. ' + esc(q.prompt) + '</h3>' + q.options.map(function (o, j) { return '<label class="quiz-option"><input type="radio" name="question-' + esc(q.id) + '" value="' + j + '"><span>' + esc(o) + '</span></label>'; }).join("") + '</fieldset>'; }).join("");
    var exhausted = Number(quiz.attempts_left) <= 0;
    return '<div class="breadcrumb"><a href="#/course/' + encodeURIComponent(quiz.course_slug) + '">' + esc(quiz.course_title) + '</a><span>/</span><span>Avaliação do módulo</span></div><div class="dashboard-grid"><section class="panel"><span class="eyebrow">Avaliação · ' + esc(quiz.module_title) + '</span><h1 style="font-size:37px;margin:12px 0 7px">' + esc(quiz.title) + '</h1><p>Escolha uma alternativa por questão. Todas as respostas são necessárias; depois você verá o gabarito e a explicação.</p><div class="quiz-feedback" id="quiz-questions">' + questions + '</div>' + (exhausted ? '<div class="empty-state"><h3>Você usou as tentativas disponíveis</h3><p>Revise as explicações no percurso e consulte novamente o conteúdo do módulo.</p></div>' : '<button class="button button-primary" data-action="submit-quiz" data-quiz="' + esc(quiz.id) + '">Enviar respostas</button>') + '<p style="margin:12px 0 0;color:var(--muted);font-size:12px">Aprovação: ' + quiz.pass_score + '% · Tentativas disponíveis: ' + quiz.attempts_left + ' de ' + quiz.attempt_limit + '</p></section><aside class="panel"><span class="eyebrow">Aprender com o erro</span><h2>Feedback em cada questão</h2><p style="color:var(--muted);line-height:1.7">Cada resposta recebe uma explicação para orientar a revisão do conteúdo.</p></aside></div>';
  }
  function renderCertificates() {
    var certificates = state.dashboard && state.dashboard.certificates || [];
    var content = certificates.length ? '<div class="course-grid">' + certificates.map(function (c) { return '<article class="certificate-card"><span class="cert-seal">✦</span><h3>' + esc(c.course_title) + '</h3><p>Concluído por ' + esc(c.student_name) + ' · ' + new Date(c.issued_at).toLocaleDateString("pt-BR") + '</p><p>Código: <strong>' + esc(c.certificate_code) + '</strong></p><div class="certificate-print"><button class="button button-outline" data-action="print-certificate">Imprimir certificado</button></div></article>'; }).join("") + '</div>' : '<div class="empty-state"><h3>Seu primeiro certificado começa com uma aula</h3><p>Conclua todas as aulas obrigatórias e alcance a nota mínima das avaliações para liberar seu certificado.</p><a class="button button-primary" href="#/catalog">Encontrar um curso</a></div>';
    return pageHero("Certificados", "Conquistas liberadas após cumprir os critérios de cada curso.") + content;
  }
  function renderInstructorStudents(rows) {
    if (!rows.length) return '<div class="empty-state"><h3>As turmas vão aparecer aqui</h3><p>Quando um aluno se matricular nos seus percursos, você verá o avanço dele nesta área.</p></div>';
    return '<div class="student-tracking-grid">' + rows.map(function (student) {
      var progress = Math.max(0, Math.min(100, Number(student.progress_percent || 0)));
      var activity = student.last_activity_at ? "Último avanço em " + formatDashboardDate(student.last_activity_at) : "Ainda sem avanço registrado";
      return '<article class="student-track-card" data-staff-search="' + esc((student.name + " " + student.email).toLowerCase()) + '"><div class="student-track-head"><span class="avatar">' + esc(initials(student.name)) + '</span><span class="student-track-person"><strong>' + esc(student.name) + '</strong><small>' + esc(student.email) + '</small></span><span class="student-course-count">' + Number(student.course_count || 0) + (Number(student.course_count || 0) === 1 ? " curso" : " cursos") + '</span></div><div class="student-track-meta"><span>' + Number(student.completed_lessons || 0) + ' de ' + Number(student.total_lessons || 0) + ' aulas concluídas</span><strong>' + progress + '%</strong></div><div class="progress-track" role="progressbar" aria-label="Progresso de ' + esc(student.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><div class="progress-fill" style="width:' + progress + '%"></div></div><div class="student-track-foot"><span>' + Number(student.completed_courses || 0) + ' percursos concluídos</span><small>' + esc(activity) + '</small></div></article>';
    }).join("") + '</div>';
  }
  function renderInstructorInsights(courses, courseStats, studentsCount) {
    var statsByCourse = new Map(courseStats.map(function (course) { return [course.id, course]; }));
    var ranked = courses.map(function (course) {
      var stat = statsByCourse.get(course.id) || {};
      var enrollments = Number(stat.enrollment_count || 0);
      var completions = Number(stat.completions || 0);
      return { course: course, enrollments: enrollments, completions: completions, rate: enrollments ? Math.round(completions * 100 / enrollments) : 0 };
    }).sort(function (a, b) { return b.enrollments - a.enrollments || a.course.title.localeCompare(b.course.title, "pt-BR"); });
    var enrollmentCount = ranked.reduce(function (total, item) { return total + item.enrollments; }, 0);
    var completionCount = ranked.reduce(function (total, item) { return total + item.completions; }, 0);
    var moduleCount = courses.reduce(function (total, course) { return total + Number(course.module_count || 0); }, 0);
    var lessonCount = courses.reduce(function (total, course) { return total + Number(course.lesson_count || 0); }, 0);
    var rows = ranked.length ? ranked.map(function (item) {
      var course = item.course;
      return '<article class="performance-row"><div class="performance-row-head"><span><strong>' + esc(course.title) + '</strong><small>' + esc(course.category) + ' · ' + item.enrollments + (item.enrollments === 1 ? " matrícula" : " matrículas") + '</small></span><strong class="performance-rate">' + item.rate + '%</strong></div><div class="progress-track" role="progressbar" aria-label="Conclusão em ' + esc(course.title) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + item.rate + '"><div class="progress-fill" style="width:' + item.rate + '%"></div></div><a href="#/course/' + encodeURIComponent(course.slug) + '">Abrir percurso</a></article>';
    }).join("") : '<div class="empty-state"><h3>Seu primeiro curso começa aqui</h3><p>Crie um percurso para acompanhar matrículas, conclusão e atividade dos alunos.</p></div>';
    var averageRate = enrollmentCount ? Math.round(completionCount * 100 / enrollmentCount) : 0;
    return '<section class="instructor-insight-grid"><div class="panel instructor-performance-panel"><div class="panel-head"><div><span class="eyebrow">Desempenho das turmas</span><h2>Avanço por percurso</h2><p>Conclusões e matrículas dos cursos sob sua gestão.</p></div><span class="performance-summary-badge">' + averageRate + '% média</span></div><div class="performance-list">' + rows + '</div></div><aside class="panel instructor-production-panel"><span class="eyebrow">Sua produção</span><h2>Conteúdo que você estruturou</h2><div class="production-stat-grid"><div><strong>' + courses.length + '</strong><span>cursos publicados</span></div><div><strong>' + moduleCount + '</strong><span>módulos</span></div><div><strong>' + lessonCount + '</strong><span>aulas</span></div><div><strong>' + Number(studentsCount || 0) + '</strong><span>alunos ativos</span></div></div><div class="production-callout"><span class="production-callout-icon" aria-hidden="true">✳</span><span><strong>Continue ampliando seus percursos</strong><small>Organize módulos, aulas e avaliações para facilitar o avanço da turma.</small></span></div><button class="button button-dark" type="button" data-action="new-course">Criar outro curso</button></aside></section>';
  }
  function renderInstructor() {
    if (!state.user || !["instructor", "admin"].includes(state.user.role)) return '<div class="empty-state"><h3>Área restrita</h3><p>Entre como instrutor ou administrador para gerenciar conteúdo.</p></div>';
    var courses = state.courses.filter(function (course) { return state.user.role === "admin" || course.instructor_id === state.user.id; });
    var courseStats = state.dashboard && state.dashboard.instructor_courses_data || [];
    var byCourse = new Map(courseStats.map(function (course) { return [course.id, course]; }));
    var list = courses.length ? courses.map(function (course) {
      var stat = byCourse.get(course.id) || {};
      var enrollments = Number(stat.enrollment_count || 0);
      var rate = enrollments ? Math.round(Number(stat.completions || 0) * 100 / enrollments) : 0;
      return '<article class="staff-course-card" data-staff-search="' + esc((course.title + " " + course.category + " " + course.tagline).toLowerCase()) + '"><div class="staff-course-cover">' + photo(course.image_url, course.title, "") + '<span class="course-tag">' + esc(course.category) + '</span><span class="staff-cover-count">' + enrollments + (enrollments === 1 ? " matrícula" : " matrículas") + '</span></div><div class="staff-course-body"><div class="staff-course-kicker">' + esc(course.level) + ' · ' + esc(course.duration_label) + '</div><h3>' + esc(course.title) + '</h3><p>' + esc(course.tagline || "Percurso de aprendizagem") + '</p><div class="staff-course-stats"><span><strong>' + Number(course.module_count || 0) + '</strong> módulos</span><span><strong>' + Number(course.lesson_count || 0) + '</strong> aulas</span><span><strong>' + rate + '%</strong> conclusão</span></div><div class="mini-progress" role="progressbar" aria-label="Conclusão deste curso" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + rate + '"><span style="width:' + rate + '%"></span></div><button class="button button-outline" type="button" data-action="manage-course" data-slug="' + esc(course.slug) + '">Abrir estúdio</button></div></article>';
    }).join("") : '<div class="empty-state"><h3>Você ainda não tem cursos</h3><p>Crie o primeiro percurso e estruture módulos, aulas e avaliações.</p><button class="button button-primary" type="button" data-action="new-course">Criar meu primeiro curso</button></div>';
    var studentRows = state.dashboard && state.dashboard.instructor_student_rows || [];
    var studentsCount = Number(state.dashboard && state.dashboard.instructor_students || 0);
    var completionCount = Number(state.dashboard && state.dashboard.instructor_completions || 0);
    return '<section class="workspace-hero instructor-workspace"><div class="workspace-hero-copy"><span class="eyebrow">Área do instrutor · ' + esc(state.user.name) + '</span><h1>Seu conhecimento vira percurso.</h1><p>Monte cursos completos, acompanhe o avanço das turmas e transforme seu conteúdo em experiências práticas.</p><div class="hero-actions"><button class="button button-primary" type="button" data-action="new-course">Criar novo curso</button><a class="button button-light" href="#/catalog">Ver catálogo</a></div></div><div class="workspace-hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit-center">✳</div><span class="orbit-label orbit-label-one">Roteiro</span><span class="orbit-label orbit-label-two">Aula</span><span class="orbit-label orbit-label-three">Avaliação</span></div></section><div class="metric-row"><div class="metric-card metric-accent"><div class="metric-top">Meus cursos<span class="metric-icon">✦</span></div><div class="metric-value">' + courses.length + '</div><div class="metric-note">Percursos sob sua gestão</div></div><div class="metric-card"><div class="metric-top">Alunos ativos<span class="metric-icon">◉</span></div><div class="metric-value">' + studentsCount + '</div><div class="metric-note">Com matrícula em um curso seu</div></div><div class="metric-card"><div class="metric-top">Aulas publicadas<span class="metric-icon">▤</span></div><div class="metric-value">' + courses.reduce(function (total, course) { return total + Number(course.lesson_count || 0); }, 0) + '</div><div class="metric-note">Conteúdo organizado por módulos</div></div><div class="metric-card"><div class="metric-top">Conclusões<span class="metric-icon">✓</span></div><div class="metric-value">' + completionCount + '</div><div class="metric-note">Certificados emitidos</div></div></div><div class="workspace-toolbar"><div><span class="eyebrow">Seu espaço de trabalho</span><h2>Biblioteca de cursos</h2><p>Entre em um percurso para editar módulos, aulas, avaliações e questões.</p></div><label class="searchbox staff-search"><span class="search-icon" aria-hidden="true">⌕</span><span class="sr-only">Buscar cursos e alunos</span><input id="staff-search" type="search" placeholder="Buscar curso ou aluno"></label></div><div class="staff-course-grid">' + list + '<button class="create-course-card" type="button" data-action="new-course"><span>＋</span><strong>Começar um novo percurso</strong><small>Defina o tema e organize módulos, aulas e avaliações.</small></button></div>' + renderInstructorInsights(courses, courseStats, studentsCount) + '<section class="panel staff-students-panel"><div class="panel-head"><div><span class="eyebrow">Acompanhamento individual</span><h2>Alunos dos meus cursos</h2><p>Veja quem está avançando e o progresso registrado por estudante.</p></div><span class="badge">' + studentsCount + (studentsCount === 1 ? " aluno" : " alunos") + '</span></div>' + renderInstructorStudents(studentRows) + '</section>';
  }
  function renderAdminOverview(stats) {
    var activity = (stats.recent_activity || []).map(function (item, index) {
      var icon = item.event_type === "certificate" ? "✧" : "◉";
      return '<button class="admin-activity-card" type="button" data-action="admin-activity-details" data-index="' + index + '"><span class="admin-activity-icon" aria-hidden="true">' + icon + '</span><span class="admin-activity-copy"><strong>' + esc(item.event_title) + '</strong><small>' + esc(item.person_name) + '</small><small>' + esc(item.course_title) + '</small></span><span class="admin-activity-date">' + esc(formatDashboardDate(item.event_at)) + '</span><span class="admin-activity-open">Ver detalhes ↗</span></button>';
    }).join("");
    var summary = [
      { value: Number(stats.total_instructors || 0), label: "instrutores com cursos", target: "admin-courses" },
      { value: Number(stats.total_categories || 0), label: "temas ativos", target: "admin-categories" },
      { value: Number(stats.total_modules || 0), label: "módulos publicados", target: "admin-courses" },
      { value: Number(stats.total_lessons || 0), label: "aulas estruturadas", target: "admin-courses" }
    ].map(function (item) { return '<button class="admin-summary-stat" type="button" data-action="admin-jump" data-target="' + item.target + '"><strong>' + item.value + '</strong><span>' + item.label + '</span><small>Explorar indicador ↗</small></button>'; }).join("");
    return '<section class="admin-overview-grid"><div class="panel admin-catalog-summary"><div class="panel-head"><div><span class="eyebrow">Estrutura da escola</span><h2>Visão da oferta</h2><p>Conteúdo publicado e distribuído por tema.</p></div><span class="admin-summary-mark" aria-hidden="true">✳</span></div><div class="admin-summary-grid">' + summary + '</div><a class="button button-dark" href="#/instructor">Gerenciar conteúdo</a></div><div class="panel admin-activity-panel" id="admin-activity"><div class="panel-head"><div><span class="eyebrow">Movimento da comunidade</span><h2>Atividade recente</h2><p>Abra um registro para ver o contexto da movimentação.</p></div><span class="badge">' + (stats.recent_activity || []).length + ' registros</span></div><div class="admin-activity-grid">' + (activity || '<div class="empty-state"><h3>Sem atividade registrada</h3><p>As novas matrículas e conclusões aparecerão aqui.</p></div>') + '</div></div></section>';
  }
  function openAdminStudentDetails(studentId) {
    var student = (state.dashboard && state.dashboard.students || []).find(function (item) { return item.id === studentId; });
    if (!student) return;
    var progress = Math.max(0,Math.min(100,Number(student.progress_percent || 0)));
    var enrolled = Number(student.enrollment_count || 0), completed = Number(student.completed_courses || 0);
    var lessonsDone = Number(student.completed_lessons || 0), lessonsTotal = Number(student.total_lessons || 0);
    openModal("Perfil de estudante", '<div class="admin-detail-profile"><span class="avatar">' + esc(initials(student.name)) + '</span><div><span class="eyebrow">Acompanhamento individual</span><h3>' + esc(student.name) + '</h3><p>' + esc(student.email) + '</p></div></div><div class="admin-detail-metrics"><div><strong>' + enrolled + '</strong><span>' + (enrolled === 1 ? "matrícula" : "matrículas") + '</span></div><div><strong>' + completed + '</strong><span>' + (completed === 1 ? "curso concluído" : "cursos concluídos") + '</span></div><div><strong>' + lessonsDone + '/' + lessonsTotal + '</strong><span>aulas concluídas</span></div></div><div class="admin-detail-progress"><div><strong>Progresso geral</strong><strong>' + progress + '%</strong></div><span class="progress-track" role="progressbar" aria-label="Progresso geral de ' + esc(student.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><span class="progress-fill" style="width:' + progress + '%"></span></span></div><p class="admin-detail-note">Os indicadores refletem matrículas e atividades registradas na plataforma.</p>', null);
  }
  function openAdminStudentForm() {
    var courseOptions = '<option value="">Criar perfil sem matrícula inicial</option>' + (state.courses || []).map(function (course) {
      return '<option value="' + esc(course.id) + '">' + esc(course.title) + '</option>';
    }).join("");
    state.modalData = { type: "student" };
    openModal("Cadastrar novo aluno", '<div class="admin-student-form-intro"><span class="admin-add-student-mark" aria-hidden="true">＋</span><div><strong>Crie o perfil de aprendizagem</strong><p>Defina os dados de acesso e, se desejar, escolha o primeiro curso.</p></div></div><form id="manage-form" class="form-grid admin-student-form"><label class="field full"><span>Nome completo</span><input name="name" type="text" minlength="2" maxlength="80" autocomplete="name" placeholder="Ex.: Marina Souza" required></label><label class="field full"><span>E-mail de acesso</span><input name="email" type="email" maxlength="254" autocomplete="email" placeholder="marina@email.com" required></label><label class="field"><span>Senha inicial</span><div class="password-field"><input id="student-password" name="password" type="password" minlength="8" maxlength="128" autocomplete="new-password" placeholder="Mínimo de 8 caracteres" required><button class="password-toggle" type="button" data-action="toggle-password" data-target="student-password" aria-label="Mostrar senha inicial" aria-pressed="false">Mostrar</button></div></label><label class="field"><span>Confirmar senha</span><div class="password-field"><input id="student-password-confirm" name="password_confirm" type="password" minlength="8" maxlength="128" autocomplete="new-password" placeholder="Digite a senha novamente" required><button class="password-toggle" type="button" data-action="toggle-password" data-target="student-password-confirm" aria-label="Mostrar confirmação da senha" aria-pressed="false">Mostrar</button></div></label><label class="field full"><span>Primeiro curso <small>(opcional)</small></span><select name="course_id">' + courseOptions + '</select></label><p class="field-hint full">A plataforma não envia convite por e-mail. Compartilhe os dados de acesso diretamente com o aluno.</p></form>', "Cadastrar aluno");
  }
  function openAdminCourseDetails(courseId) {
    var stats = state.dashboard || {};
    var course = (stats.courses || []).find(function (item) { return item.id === courseId; });
    if (!course) return;
    var completion = Math.max(0,Math.min(100,Number(course.completion_percent || 0)));
    openModal("Detalhes do percurso", '<div class="admin-detail-course"><span class="eyebrow">' + esc(course.category) + ' · ' + esc(course.level) + '</span><h3>' + esc(course.title) + '</h3><p>Com ' + esc(course.instructor_name) + '</p></div><div class="admin-detail-metrics"><div><strong>' + Number(course.enrollment_count || 0) + '</strong><span>matrículas</span></div><div><strong>' + Number(course.completion_count || 0) + '</strong><span>conclusões</span></div><div><strong>' + Number(course.module_count || 0) + '</strong><span>módulos</span></div><div><strong>' + Number(course.lesson_count || 0) + '</strong><span>aulas</span></div></div><div class="admin-detail-progress"><div><strong>Taxa de conclusão</strong><strong>' + completion + '%</strong></div><span class="progress-track" role="progressbar" aria-label="Conclusão em ' + esc(course.title) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + completion + '"><span class="progress-fill" style="width:' + completion + '%"></span></span></div><div class="admin-detail-actions"><a class="button button-primary" href="#/course/' + encodeURIComponent(course.slug) + '">Abrir percurso</a><a class="button button-outline" href="#/instructor">Ir ao estúdio de conteúdo</a></div>', null);
  }
  function openAdminActivityDetails(index) {
    var stats = state.dashboard || {}, item = (stats.recent_activity || [])[Number(index)];
    if (!item) return;
    var course = (stats.courses || []).find(function (entry) { return entry.title === item.course_title; });
    var eventLabel = item.event_type === "certificate" ? "Certificado emitido" : "Matrícula registrada";
    var link = course ? '<a class="button button-outline" href="#/course/' + encodeURIComponent(course.slug) + '">Ver percurso</a>' : "";
    openModal("Detalhe da atividade", '<div class="admin-activity-detail"><span class="admin-activity-icon" aria-hidden="true">' + (item.event_type === "certificate" ? "✧" : "◉") + '</span><span class="eyebrow">' + eventLabel + '</span><h3>' + esc(item.person_name) + '</h3><p>' + esc(item.course_title) + '</p><time>' + esc(formatDashboardDate(item.event_at)) + '</time></div><div class="admin-detail-actions">' + link + '<button class="button button-dark" type="button" data-action="close-modal">Fechar</button></div>', null);
  }
  function renderAdmin() {
    if (!state.user || state.user.role !== "admin") return '<div class="empty-state"><h3>Área restrita</h3><p>Entre como administrador para visualizar os indicadores da escola.</p></div>';
    var stats = state.dashboard || {};
    var categoryStats = stats.category_stats || [];
    var categoryCards = categoryStats.map(function (item) {
      var count = Number(item.count || 0), total = Number(item.course_count || 0);
      return '<button class="admin-category-card" type="button" data-action="admin-filter-category" data-category="' + esc(item.category) + '" aria-pressed="false"><span class="admin-category-icon" aria-hidden="true">✳</span><span class="admin-category-copy"><strong>' + esc(item.category) + '</strong><small>' + total + (total === 1 ? " curso" : " cursos") + '</small></span><strong class="admin-category-total">' + count + '</strong><span class="admin-category-track"><span style="width:' + Math.max(4,Number(item.percent || 0)) + '%"></span></span><span class="admin-category-cta">Filtrar percursos ↗</span></button>';
    }).join("");
    var students = (stats.students || []).map(function (student) {
      var progress = Math.max(0,Math.min(100,Number(student.progress_percent || 0)));
      return '<button class="admin-student-card" type="button" data-action="admin-student-details" data-student="' + esc(student.id) + '" data-staff-search="' + esc((student.name + " " + student.email).toLocaleLowerCase("pt-BR")) + '"><span class="admin-student-card-head"><span class="avatar">' + esc(initials(student.name)) + '</span><span class="admin-student-copy"><strong>' + esc(student.name) + '</strong><small>' + esc(student.email) + '</small></span><strong class="admin-student-progress">' + progress + '%</strong></span><span class="admin-student-card-metrics"><span><strong>' + Number(student.enrollment_count || 0) + '</strong><small>' + (Number(student.enrollment_count || 0) === 1 ? "matrícula" : "matrículas") + '</small></span><span><strong>' + Number(student.completed_courses || 0) + '</strong><small>concluídos</small></span><span><strong>' + Number(student.completed_lessons || 0) + '/' + Number(student.total_lessons || 0) + '</strong><small>aulas</small></span></span><span class="progress-track" role="progressbar" aria-label="Progresso de ' + esc(student.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><span class="progress-fill" style="width:' + progress + '%"></span></span><span class="admin-student-card-foot">Abrir acompanhamento <span aria-hidden="true">↗</span></span></button>';
    }).join("");
    var studentRegistrationCard = '<button class="admin-add-student-card" type="button" data-action="new-student"><span class="admin-add-student-mark" aria-hidden="true">＋</span><strong>Cadastrar novo aluno</strong><small>Crie um acesso e, se quiser, matricule no primeiro curso.</small><span class="admin-add-student-link">Iniciar cadastro <span aria-hidden="true">↗</span></span></button>';
    var courses = (stats.courses || state.courses).slice().sort(function (a, b) {
      if (state.adminCourseSort === "completion") return Number(b.completion_percent || 0) - Number(a.completion_percent || 0) || a.title.localeCompare(b.title, "pt-BR");
      if (state.adminCourseSort === "title") return a.title.localeCompare(b.title, "pt-BR");
      return Number(b.enrollment_count || 0) - Number(a.enrollment_count || 0) || a.title.localeCompare(b.title, "pt-BR");
    });
    var courseCards = courses.map(function (course) {
      var completion = Math.max(0,Math.min(100,Number(course.completion_percent || 0)));
      return '<article class="admin-course-card" data-admin-course-card data-admin-category="' + esc(course.category) + '" data-admin-enrollments="' + Number(course.enrollment_count || 0) + '" data-admin-completion="' + completion + '" data-admin-title="' + esc(course.title.toLocaleLowerCase("pt-BR")) + '" data-staff-search="' + esc((course.title + " " + course.category + " " + course.instructor_name).toLocaleLowerCase("pt-BR")) + '"><div class="admin-course-image">' + photo(course.image_url,course.title,"") + '<span class="course-tag">' + esc(course.category) + '</span><span class="completion-ring" style="--completion:' + completion + '%"><strong>' + completion + '%</strong></span></div><div class="admin-course-body"><div class="admin-course-kicker">' + esc(course.level || "Curso publicado") + ' · ' + esc(course.instructor_name) + '</div><h3>' + esc(course.title) + '</h3><div class="admin-course-stats"><span><strong>' + Number(course.enrollment_count || 0) + '</strong> matrículas</span><span><strong>' + Number(course.completion_count || 0) + '</strong> conclusões</span><span><strong>' + Number(course.module_count || 0) + '</strong> módulos</span><span><strong>' + Number(course.lesson_count || 0) + '</strong> aulas</span></div><div class="admin-course-actions"><button class="button button-outline" type="button" data-action="admin-course-details" data-course="' + esc(course.id) + '">Ver indicadores</button><a class="button button-dark" href="#/course/' + encodeURIComponent(course.slug) + '">Abrir percurso</a></div></div></article>';
    }).join("");
    var filterCategories = ["Todas"].concat(categoryStats.map(function (item) { return item.category; }));
    var filterChips = filterCategories.map(function (category) { return '<button class="admin-filter-chip" type="button" data-action="admin-filter-category" data-category="' + esc(category) + '" aria-pressed="false">' + esc(category) + '</button>'; }).join("");
    return '<section class="workspace-hero admin-workspace"><div class="workspace-hero-copy"><span class="eyebrow">Área administrativa · ' + esc(state.user.name) + '</span><h1>Uma visão clara da escola inteira.</h1><p>Acompanhe cursos, alunos, matrículas e conclusões em uma visão conectada aos dados da plataforma.</p><div class="hero-actions"><a class="button button-primary" href="#/instructor">Gerenciar conteúdo</a><a class="button button-light" href="#/catalog">Abrir catálogo</a></div></div><div class="admin-hero-visual" aria-label="Resumo visual das métricas da escola"><div class="admin-visual-card visual-card-top"><span>Cursos publicados</span><strong>' + Number(stats.total_courses || 0) + '</strong><i></i></div><div class="admin-visual-card visual-card-bottom"><span>Matrículas</span><strong>' + Number(stats.total_enrollments || 0) + '</strong><div class="visual-sparkline"><b></b><b></b><b></b><b></b><b></b><b></b></div></div><div class="visual-sun">✳</div></div></section><div class="metric-row"><button class="metric-card metric-accent admin-metric-button" type="button" data-action="admin-jump" data-target="admin-courses"><span class="metric-top">Cursos publicados<span class="metric-icon">▤</span></span><span class="metric-value">' + Number(stats.total_courses || 0) + '</span><span class="metric-note">Percursos disponíveis · explorar</span></button><button class="metric-card admin-metric-button" type="button" data-action="admin-jump" data-target="admin-community"><span class="metric-top">Alunos<span class="metric-icon">◉</span></span><span class="metric-value">' + Number(stats.total_students || 0) + '</span><span class="metric-note">Perfis cadastrados · acompanhar</span></button><button class="metric-card admin-metric-button" type="button" data-action="admin-jump" data-target="admin-categories"><span class="metric-top">Matrículas<span class="metric-icon">↗</span></span><span class="metric-value">' + Number(stats.total_enrollments || 0) + '</span><span class="metric-note">Por tema · comparar</span></button><button class="metric-card admin-metric-button" type="button" data-action="admin-jump" data-target="admin-activity"><span class="metric-top">Conclusões<span class="metric-icon">✦</span></span><span class="metric-value">' + Number(stats.total_completions || 0) + '</span><span class="metric-note">Certificados · ver atividade</span></button></div><div class="workspace-toolbar"><div><span class="eyebrow">Painel de controle</span><h2>Indicadores e atividade</h2><p>Busque uma pessoa ou curso e abra qualquer cartão para explorar os detalhes.</p></div><label class="searchbox staff-search"><span class="search-icon" aria-hidden="true">⌕</span><span class="sr-only">Buscar cursos ou alunos</span><input id="staff-search" type="search" value="' + esc(state.adminSearch) + '" placeholder="Buscar curso ou aluno"></label></div><div class="admin-insight-grid"><section class="panel insight-panel" id="admin-categories"><div class="panel-head"><div><span class="eyebrow">Interesse por tema</span><h2>Matrículas por assunto</h2><p>Selecione um tema para filtrar os percursos abaixo.</p></div><span class="metric-icon">⌁</span></div><div class="admin-category-grid">' + (categoryCards || '<div class="empty-state"><h3>Ainda sem temas ativos</h3><p>Os temas aparecerão quando cursos forem publicados.</p></div>') + '</div></section><section class="panel insight-panel" id="admin-community"><div class="panel-head"><div><span class="eyebrow">Comunidade</span><h2>Alunos da escola</h2><p>Selecione um perfil para abrir o acompanhamento ou adicione uma nova pessoa à escola.</p></div><span class="badge" id="admin-student-count">' + Number(stats.total_students || 0) + (Number(stats.total_students || 0) === 1 ? " perfil" : " perfis") + '</span></div><div class="admin-student-grid">' + studentRegistrationCard + (students || '<div class="empty-state"><h3>Ainda não há estudantes cadastrados</h3><p>Cadastre o primeiro aluno para iniciar a comunidade.</p></div>') + '</div><div class="empty-state admin-filter-empty" id="admin-student-empty" hidden>Nenhum estudante corresponde a esta busca.</div></section></div>' + renderAdminOverview(stats) + '<section class="workspace-section" id="admin-courses"><div class="section-head"><div><span class="eyebrow">Oferta de aprendizagem</span><h2>Percursos da escola</h2><p>Filtre por tema e ordene pelos indicadores que deseja acompanhar.</p></div><span class="badge" id="admin-course-count">' + courses.length + (courses.length === 1 ? " curso" : " cursos") + '</span></div><div class="admin-course-controls"><div class="admin-filter-chips" role="group" aria-label="Filtrar cursos por tema">' + filterChips + '</div><label class="admin-sort-control"><span>Ordenar por</span><select id="admin-course-sort"><option value="enrollments"' + (state.adminCourseSort === "enrollments" ? " selected" : "") + '>Mais matrículas</option><option value="completion"' + (state.adminCourseSort === "completion" ? " selected" : "") + '>Maior conclusão</option><option value="title"' + (state.adminCourseSort === "title" ? " selected" : "") + '>Nome do curso</option></select></label></div><div class="admin-course-grid" id="admin-course-grid">' + (courseCards || '<div class="empty-state"><h3>Ainda não há cursos publicados</h3><p>Crie o primeiro percurso para começar a organizar a escola.</p><a class="button button-primary" href="#/instructor">Criar um curso</a></div>') + '</div><div class="empty-state admin-filter-empty" id="admin-course-empty" hidden>Nenhum curso corresponde aos filtros selecionados.</div></section>';
  }
  function render() {
    var route = parseRoute();
    if (!state.user && route.page === "home") route = { page: "landing" };
    if (!state.user && ["learn", "quiz", "certificates", "instructor", "admin"].includes(route.page)) route = { page: "catalog" };
    if (state.user && route.page === "home" && state.user.role === "instructor") route.page = "instructor";
    if (state.user && route.page === "home" && state.user.role === "admin") route.page = "admin";
    state.page = route.page; state.slug = route.slug || ""; state.lessonId = route.lessonId || "";
    if (route.page === "members") { app.innerHTML = guestShell(renderMembers(route.role)); return; }
    if (route.page === "landing") { app.innerHTML = state.user ? appShell(renderLanding()) : guestShell(renderLanding()); return; }
    if (!state.user) {
      var publicView = route.page === "course" ? renderCourseDetail(state.course) : route.page === "catalog" ? renderCatalog() : renderLanding();
      app.innerHTML = guestShell(publicView);
      if (route.page === "catalog") applyFilters();
      return;
    }
    var view = "";
    if (route.page === "catalog") view = renderCatalog();
    else if (route.page === "course") view = renderCourseDetail(state.course);
    else if (route.page === "learn") view = renderLesson();
    else if (route.page === "quiz") view = renderQuiz();
    else if (route.page === "certificates") view = renderCertificates();
    else if (route.page === "instructor") view = renderInstructor();
    else if (route.page === "admin") view = renderAdmin();
    else view = renderHome();
    app.innerHTML = appShell(view);
    if (route.page === "catalog") applyFilters();
    if (route.page === "admin") applyAdminFilters();
  }
  function applyFilters() {
    var search = state.filters.search.toLowerCase();
    var cards = document.querySelectorAll(".course-card");
    var visible = 0;
    cards.forEach(function (card) {
      var ok = (!search || card.dataset.search.indexOf(search) >= 0) && (state.filters.category === "Todas" || card.dataset.category === state.filters.category) && (state.filters.level === "Todos" || card.dataset.level === state.filters.level);
      card.hidden = !ok; if (ok) visible++;
    });
    var empty = document.getElementById("catalog-empty"); if (empty) empty.hidden = visible > 0;
  }
  function applyAdminFilters() {
    var search = String(state.adminSearch || "").trim().toLocaleLowerCase("pt-BR");
    var category = state.adminCategoryFilter || "Todas";
    var studentCards = Array.from(document.querySelectorAll("#admin-community [data-staff-search]"));
    var courseCards = Array.from(document.querySelectorAll("#admin-course-grid [data-staff-search]"));
    studentCards.forEach(function (card) { card.hidden = !!search && card.dataset.staffSearch.indexOf(search) < 0; });
    courseCards.forEach(function (card) {
      var searchMatch = !search || card.dataset.staffSearch.indexOf(search) >= 0;
      var categoryMatch = category === "Todas" || card.dataset.adminCategory === category;
      card.hidden = !searchMatch || !categoryMatch;
    });
    var visibleStudents = studentCards.filter(function (card) { return !card.hidden; }).length;
    var visibleCourses = courseCards.filter(function (card) { return !card.hidden; }).length;
    var studentCount = document.getElementById("admin-student-count");
    if (studentCount) studentCount.textContent = search ? visibleStudents + " de " + studentCards.length + " perfis" : studentCards.length + (studentCards.length === 1 ? " perfil" : " perfis");
    var courseCount = document.getElementById("admin-course-count");
    if (courseCount) courseCount.textContent = visibleCourses + (visibleCourses === 1 ? " curso" : " cursos") + (category !== "Todas" || search ? " de " + courseCards.length : "");
    var studentEmpty = document.getElementById("admin-student-empty"); if (studentEmpty) studentEmpty.hidden = !search || visibleStudents > 0;
    var courseEmpty = document.getElementById("admin-course-empty"); if (courseEmpty) courseEmpty.hidden = courseCards.length === 0 || visibleCourses > 0;
    document.querySelectorAll('[data-action="admin-filter-category"]').forEach(function (button) {
      var selected = button.dataset.category === category;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
      button.classList.toggle("is-active", selected);
    });
    var sortSelect = document.getElementById("admin-course-sort");
    if (sortSelect) sortSelect.value = state.adminCourseSort || "enrollments";
    var grid = document.getElementById("admin-course-grid");
    if (grid) {
      var sorted = courseCards.slice().sort(function (a,b) {
        if (state.adminCourseSort === "completion") return Number(b.dataset.adminCompletion || 0) - Number(a.dataset.adminCompletion || 0) || a.dataset.adminTitle.localeCompare(b.dataset.adminTitle,"pt-BR");
        if (state.adminCourseSort === "title") return a.dataset.adminTitle.localeCompare(b.dataset.adminTitle,"pt-BR");
        return Number(b.dataset.adminEnrollments || 0) - Number(a.dataset.adminEnrollments || 0) || a.dataset.adminTitle.localeCompare(b.dataset.adminTitle,"pt-BR");
      });
      sorted.forEach(function (card) { grid.appendChild(card); });
    }
  }
  async function refreshDashboard() {
    if (state.user) state.dashboard = await api("/api/dashboard");
  }
  async function loadCatalog() { state.courses = await api("/api/courses"); }
  async function loadCourse(slug) {
    state.course = await api("/api/courses/" + encodeURIComponent(slug));
    render();
  }
  async function routeChanged() {
    var route = parseRoute();
    try {
      if (!state.user && ["learn", "quiz", "certificates", "instructor", "admin"].includes(route.page)) { go("#/catalog"); render(); return; }
      if ((route.page === "course" || route.page === "learn") && route.slug) { state.course = null; render(); await loadCourse(route.slug); return; }
      if (route.page === "quiz" && route.quizId) { state.quiz = null; state.quizResult = null; render(); state.quiz = await api("/api/quizzes/" + encodeURIComponent(route.quizId)); }
      if (route.page === "home" || route.page === "instructor" || route.page === "admin" || route.page === "certificates") await refreshDashboard();
      render();
    } catch (error) {
      if (state.user) app.innerHTML = appShell('<section class="error-state" role="alert"><strong>Não foi possível carregar esta etapa.</strong><p>' + esc(error.message) + '</p><button class="button button-outline" data-action="reload">Tentar novamente</button><a class="button button-quiet" href="#/home">Voltar ao meu espaço</a></section>');
      else { render(); toast(error.message, true); }
    }
  }
  function openModal(title, body, submitLabel) {
    var previous = document.querySelector(".modal-backdrop"); if (previous) previous.remove();
    state.modal = true; state.modalTrigger = document.activeElement; document.body.classList.add("modal-open");
    var modal = '<div class="modal-backdrop" role="presentation"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">' + title + '</h2><button class="modal-close" data-action="close-modal" aria-label="Fechar">×</button></div><div id="modal-content">' + body + '</div>' + (submitLabel ? '<div class="modal-actions"><button class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" data-action="submit-modal">' + submitLabel + '</button></div>' : "") + '</section></div>';
    document.body.insertAdjacentHTML("beforeend", modal);
    var first = document.querySelector(".modal input,.modal textarea,.modal select"); if (first) first.focus();
  }
  function closeModal() { var m = document.querySelector(".modal-backdrop"); if (m) m.remove(); state.modal = null; document.body.classList.remove("modal-open"); if(state.modalTrigger&&state.modalTrigger.focus) state.modalTrigger.focus(); state.modalTrigger = null; }
  function field(label, name, value, type, full, placeholder, required) {
    var requiredAttr = required ? " required" : "";
    return '<div class="field ' + (full ? "full" : "") + '"><label for="f-' + name + '">' + label + '</label>' + (type === "textarea" ? '<textarea id="f-' + name + '" name="' + name + '" placeholder="' + esc(placeholder || "") + '"' + requiredAttr + '>' + esc(value || "") + '</textarea>' : '<input id="f-' + name + '" name="' + name + '" type="' + (type || "text") + '" value="' + esc(value || "") + '" placeholder="' + esc(placeholder || "") + '"' + requiredAttr + '>') + '</div>';
  }
  function openCourseForm(course) {
    var isEdit = !!course, data = course || {};
    state.modalData = { type: "course", id: data.id || null };
    openModal(isEdit ? "Editar curso" : "Novo curso", '<form id="manage-form" class="form-grid">' + field("Nome do curso","title",data.title,"text",true,"Ex.: Fotografia de luz natural") + field("Tema","category",data.category,"text",false,"Design, Tecnologia…") + field("Nível","level",data.level,"text",false,"Iniciante, Intermediário…") + field("Duração em minutos","duration_minutes",data.duration_minutes,"number",false,"180") + field("Frase de apresentação","tagline",data.tagline,"text",true,"Uma frase curta para o catálogo") + field("Descrição","description",data.description,"textarea",true,"O que o aluno vai aprender?") + field("URL da capa","image_url",data.image_url,"url",true,"https://images.unsplash.com/…") + '</form>', isEdit ? "Salvar alterações" : "Criar curso");
  }
  function openModuleForm(courseId, module) {
    state.modalData = { type: "module", courseId: courseId, id: module && module.id || null };
    openModal(module ? "Editar módulo" : "Adicionar módulo", '<form id="manage-form" class="form-grid">' + field("Título do módulo","title",module && module.title,"text",true,"Ex.: Primeiros princípios") + field("Resumo","summary",module && module.summary,"textarea",true,"O que será trabalhado neste módulo?") + '</form>', module ? "Salvar módulo" : "Adicionar módulo");
  }
  function openLessonForm(moduleId, lesson) {
    state.modalData = { type: "lesson", moduleId: moduleId, id: lesson && lesson.id || null };
    var d = lesson || {};
    openModal(lesson ? "Editar aula" : "Adicionar aula", '<form id="manage-form" class="form-grid"><input type="hidden" name="type" value="video">' + field("Título da aula","title",d.title,"text",true,"Título claro e objetivo") + field("Duração em minutos","duration_minutes",d.duration_minutes,"number",false,"12") + field("Vídeo público do YouTube","video_url",d.video_url,"url",true,"https://www.youtube.com/watch?v=…",true) + '<p class="field-hint full">Toda aula precisa de um vídeo público do YouTube relacionado ao conteúdo.</p>' + field("Conteúdo da aula","content",d.content,"textarea",true,"Escreva a explicação da aula.") + field("Material para download","material_text",d.material_text,"textarea",true,"Resumo que o aluno poderá baixar.") + '</form>', lesson ? "Salvar aula" : "Adicionar aula");
  }
  function openQuizForm(moduleId, quiz) {
    state.modalData = { type: "quiz", moduleId: moduleId, id: quiz && quiz.id || null };
    openModal(quiz ? "Editar avaliação" : "Criar avaliação", '<form id="manage-form" class="form-grid">' + field("Título da avaliação","title",quiz && quiz.title,"text",true,"Ex.: Revisão do módulo") + field("Nota mínima (%)","pass_score",quiz && quiz.pass_score || "70","number",false,"70") + field("Tentativas disponíveis","attempt_limit",quiz && quiz.attempt_limit || "3","number",false,"3") + '</form>', quiz ? "Salvar avaliação" : "Criar avaliação");
  }
  function openQuestionForm(quizId) {
    var question = arguments[1] || null;
    state.modalData = { type: "question", quizId: quizId, id: question && question.id || null };
    var options = question && question.options || [];
    var correct = question ? question.correct_option : 0;
    var optionFields = [0,1,2,3].map(function(i){return field("Alternativa " + String.fromCharCode(65+i),"option"+i,options[i]||"","text",true,"").replace('type="text"','type="text" required');}).join("");
    var form = '<form id="manage-form" class="form-grid">' + field("Enunciado","prompt",question&&question.prompt,"textarea",true,"Escreva a questão.") + '<p class="field-hint full">Use quatro alternativas e marque o gabarito correto.</p>' + optionFields + '<div class="field"><label for="f-correct">Alternativa correta</label><select id="f-correct" name="correct_option">' + [0,1,2,3].map(function(i){return '<option value="'+i+'"'+(i===correct?" selected":"")+'>'+String.fromCharCode(65+i)+'</option>';}).join("") + '</select></div>' + field("Explicação da resposta","explanation",question&&question.explanation,"textarea",true,"Explique por que essa resposta está correta.") + '</form>';
    openModal(question ? "Editar questão" : "Adicionar questão", form, question ? "Salvar questão" : "Adicionar questão");
  }
  async function showManageCourse(slug) {
    state.course = await api("/api/courses/" + encodeURIComponent(slug));
    var c = state.course;
    var modules = c.modules.map(function (m) {
      var lessons = m.lessons.map(function (l) { return '<div class="activity-item"><span class="activity-icon">' + (l.type === "video" ? "▶" : "▤") + '</span><span class="activity-copy"><strong>' + esc(l.title) + '</strong><span>' + l.duration_minutes + ' min · ' + esc(l.type) + '</span></span><button class="button button-outline" data-action="edit-lesson" data-module="' + esc(m.id) + '" data-lesson="' + esc(l.id) + '">Editar</button></div>'; }).join("");
      var questions = m.quiz && m.quiz.questions ? '<div class="question-list">' + m.quiz.questions.map(function(q,i){return '<div class="question-card"><span class="question-number">'+String(i+1).padStart(2,"0")+'</span><div><strong>'+esc(q.prompt)+'</strong><small>'+q.options.length+' alternativas · gabarito '+String.fromCharCode(65+q.correct_option)+'</small></div><button class="button button-outline" data-action="edit-question" data-quiz="'+esc(m.quiz.id)+'" data-question="'+esc(q.id)+'">Editar questão</button></div>';}).join("") + '</div>' : "";
      var quiz = m.quiz ? '<div class="activity-item"><span class="activity-icon">✦</span><span class="activity-copy"><strong>' + esc(m.quiz.title) + '</strong><span>Nota mínima ' + m.quiz.pass_score + '% · ' + m.quiz.question_count + ' questões</span></span><button class="button button-outline" data-action="edit-quiz" data-module="' + esc(m.id) + '" data-quiz="' + esc(m.quiz.id) + '">Editar avaliação</button><button class="button button-outline" data-action="add-question" data-quiz="' + esc(m.quiz.id) + '">Adicionar questão</button></div>' + questions : '<button class="button button-outline" data-action="add-quiz" data-module="' + esc(m.id) + '">Criar avaliação</button>';
      return '<article class="outline-card"><div class="outline-head"><div><h3>' + esc(m.title) + '</h3><p>' + esc(m.summary) + '</p></div><div class="outline-actions"><button class="button button-outline" data-action="edit-module" data-module="' + esc(m.id) + '">Editar módulo</button><button class="button button-outline" data-action="add-lesson" data-module="' + esc(m.id) + '">Adicionar aula</button></div></div><div class="activity-list" style="margin-top:12px">' + lessons + '</div><div style="margin-top:12px">' + quiz + '</div></article>';
    }).join("");
    openModal("Gerenciar · " + esc(c.title), '<div><p style="color:var(--muted);line-height:1.6">Organize o percurso. Os módulos, aulas e questões ficam salvos no banco de dados da Degrão.</p><div class="outline-actions"><button class="button button-primary" data-action="edit-course">Editar dados do curso</button><button class="button button-outline" data-action="add-module" data-course="' + esc(c.id) + '">Adicionar módulo</button></div><div style="margin-top:15px">' + (modules || '<div class="empty-state"><h3>Este curso ainda não tem módulos</h3><p>Adicione o primeiro módulo para começar a estruturar o conteúdo.</p></div>') + '</div></div>', null);
  }
  async function submitModal() {
    var form = document.getElementById("manage-form"), data = {};
    if (!form || !state.modalData) return;
    if (!form.reportValidity()) return;
    new FormData(form).forEach(function (v,k) { data[k] = v; });
    var m = state.modalData;
    if (m.type === "student") {
      if (data.password !== data.password_confirm) {
        var confirmation = document.getElementById("student-password-confirm");
        toast("As senhas não conferem.", true);
        if (confirmation) confirmation.focus();
        return;
      }
      delete data.password_confirm;
      var createdStudent = await api("/api/admin/students", { method: "POST", body: data });
      closeModal(); await refreshDashboard(); render();
      toast(createdStudent.enrolled_course ? "Aluno cadastrado e matriculado em " + createdStudent.enrolled_course + "." : "Aluno cadastrado com sucesso.");
    } else if (m.type === "course") {
      data.duration_minutes = Number(data.duration_minutes || 0);
      if (m.id) await api("/api/courses/" + encodeURIComponent(m.id), { method: "PATCH", body: data });
      else await api("/api/courses", { method: "POST", body: data });
      closeModal(); await loadCatalog(); await refreshDashboard(); render(); toast(m.id ? "Curso atualizado." : "Curso criado.");
    } else if (m.type === "module") {
      if (m.id) await api("/api/modules/" + encodeURIComponent(m.id), { method: "PATCH", body: data });
      else await api("/api/courses/" + encodeURIComponent(m.courseId) + "/modules", { method: "POST", body: data });
      closeModal(); await loadCatalog(); await showManageCourse(state.course.slug); toast(m.id ? "Módulo atualizado." : "Módulo adicionado.");
    } else if (m.type === "lesson") {
      data.duration_minutes = Number(data.duration_minutes || 0);
      if (m.id) await api("/api/lessons/" + encodeURIComponent(m.id), { method: "PATCH", body: data });
      else await api("/api/modules/" + encodeURIComponent(m.moduleId) + "/lessons", { method: "POST", body: data });
      closeModal(); await loadCatalog(); await showManageCourse(state.course.slug); toast(m.id ? "Aula atualizada." : "Aula adicionada.");
    } else if (m.type === "quiz") {
      data.pass_score = Number(data.pass_score || 70); data.attempt_limit = Number(data.attempt_limit || 3);
      if (m.id) await api("/api/quizzes/" + encodeURIComponent(m.id), { method: "PATCH", body: data });
      else await api("/api/modules/" + encodeURIComponent(m.moduleId) + "/quizzes", { method: "POST", body: data });
      closeModal(); await loadCatalog(); await showManageCourse(state.course.slug); toast(m.id ? "Avaliação atualizada." : "Avaliação criada.");
    } else if (m.type === "question") {
      data.options = [data.option0,data.option1,data.option2,data.option3].filter(Boolean);
      data.correct_option = Number(data.correct_option); delete data.option0; delete data.option1; delete data.option2; delete data.option3;
      if (m.id) await api("/api/questions/" + encodeURIComponent(m.id), { method: "PATCH", body: data });
      else await api("/api/quizzes/" + encodeURIComponent(m.quizId) + "/questions", { method: "POST", body: data });
      closeModal(); await loadCatalog(); await showManageCourse(state.course.slug); toast(m.id ? "Questão atualizada." : "Questão adicionada.");
    }
  }
  document.addEventListener("click", async function (event) {
    var target = event.target.closest("[data-action]");
    if (!target) return;
    var action = target.dataset.action;
    try {
      if (action === "admin-filter-category") { state.adminCategoryFilter=target.dataset.category||"Todas"; applyAdminFilters(); var courseSection=document.getElementById("admin-courses"); if(courseSection)courseSection.scrollIntoView({behavior:"smooth",block:"start"}); }
      else if (action === "admin-jump") { var destination=document.getElementById(target.dataset.target); if(destination)destination.scrollIntoView({behavior:"smooth",block:"start"}); }
      else if (action === "admin-student-details") openAdminStudentDetails(target.dataset.student);
      else if (action === "new-student") openAdminStudentForm();
      else if (action === "admin-course-details") openAdminCourseDetails(target.dataset.course);
      else if (action === "admin-activity-details") openAdminActivityDetails(target.dataset.index);
      else if (action === "select-login-role") { state.loginRole=target.dataset.role; go("#/members/"+encodeURIComponent(state.loginRole)); render(); }
      else if (action === "toggle-password") { var passwordField=document.getElementById(target.dataset.target||"member-password"); if(passwordField){var reveal=passwordField.type==="password";passwordField.type=reveal?"text":"password";target.textContent=reveal?"Ocultar":"Mostrar";target.setAttribute("aria-label",reveal?"Ocultar senha":"Mostrar senha");target.setAttribute("aria-pressed",reveal?"true":"false");} }
      else if (action === "member-access") { var returnTo=target.dataset.return||""; if(returnTo)sessionStorage.setItem("degrao:return-after-login",returnTo); state.loginRole=target.dataset.role||"student"; go("#/members/"+encodeURIComponent(state.loginRole)); }
      else if (action === "logout") { await api("/api/logout", { method: "POST", body: {} }); closeModal(); state.user = null; state.dashboard = null; state.course = null; state.quiz = null; go("#/home"); render(); }
      else if (action === "account") { openModal("Minha conta", '<div class="person-card"><span class="avatar">' + esc(initials(state.user.name)) + '</span><span style="flex:1"><strong>' + esc(state.user.name) + '</strong><small>' + esc(roleLabels[state.user.role]) + '</small></span></div><p style="margin-top:15px;color:var(--muted);line-height:1.6">Seu percurso fica salvo para você continuar quando voltar.</p><button class="button button-danger" data-action="logout">Sair da área de membros</button>', null); }
      else if (action === "menu") { var nav = document.getElementById("topnav"); if (nav) { nav.classList.toggle("open"); target.setAttribute("aria-expanded", nav.classList.contains("open")); } }
      else if (action === "login-prompt") { go(""); state.user = null; render(); }
      else if (action === "clear-filters") { state.filters = { search: "", category: "Todas", level: "Todos" }; render(); }
      else if (action === "enroll") {
        await api("/api/enrollments", { method: "POST", body: { course_id: target.dataset.course } }); await loadCatalog(); await refreshDashboard(); await loadCourse(state.slug); toast("Matrícula confirmada.");
      } else if (action === "complete-lesson") {
        await api("/api/lessons/" + encodeURIComponent(target.dataset.lesson) + "/complete", { method: "POST", body: {} }); await loadCatalog(); await refreshDashboard(); await loadCourse(target.dataset.course); toast("Aula concluída e progresso salvo.");
      } else if (action === "submit-quiz") {
        var answers = {};
        document.querySelectorAll(".quiz-question").forEach(function (q) { var input = q.querySelector("input:checked"); if (input) answers[input.name.replace("question-","")] = Number(input.value); });
        if (Object.keys(answers).length !== state.quiz.questions.length) { toast("Responda todas as questões antes de enviar.", true); return; }
        state.quizResult = await api("/api/quizzes/" + encodeURIComponent(target.dataset.quiz) + "/attempts", { method: "POST", body: { answers: answers } });
        state.quiz.attempts_left = Math.max(0,Number(state.quiz.attempt_limit)-Number(state.quizResult.attempt_number));
        await refreshDashboard(); render();
      } else if (action === "retry-quiz") { state.quizResult = null; render(); }
      else if (action === "reload") location.reload();
      else if (action === "print-certificate") window.print();
      else if (action === "new-course") openCourseForm(null);
      else if (action === "edit-course") openCourseForm(state.course);
      else if (action === "manage-course") await showManageCourse(target.dataset.slug);
      else if (action === "add-module") openModuleForm(target.dataset.course, null);
      else if (action === "edit-module") {
        var targetModule = state.course.modules.find(function (x) { return x.id === target.dataset.module; });
        openModuleForm(state.course.id, targetModule);
      }
      else if (action === "add-lesson") openLessonForm(target.dataset.module, null);
      else if (action === "edit-lesson") {
        var mod = state.course.modules.find(function (x) { return x.id === target.dataset.module; });
        var lesson = mod && mod.lessons.find(function (x) { return x.id === target.dataset.lesson; });
        openLessonForm(target.dataset.module, lesson);
      }
      else if (action === "add-quiz") openQuizForm(target.dataset.module, null);
      else if (action === "edit-quiz") {
        var quizModule = state.course.modules.find(function (x) { return x.id === target.dataset.module; });
        openQuizForm(target.dataset.module, quizModule && quizModule.quiz);
      }
      else if (action === "add-question") openQuestionForm(target.dataset.quiz);
      else if (action === "edit-question") {
        var questionModule = state.course.modules.find(function(x){return x.quiz && x.quiz.id===target.dataset.quiz;});
        var question = questionModule && questionModule.quiz.questions.find(function(x){return x.id===target.dataset.question;});
        if (question) openQuestionForm(target.dataset.quiz, question);
      }
      else if (action === "submit-modal") await submitModal();
      else if (action === "close-modal") closeModal();
    } catch (error) { toast(error.message, true); if (target) target.disabled = false; }
  });
  document.addEventListener("submit", async function(event){
    if(event.target.id==="manage-form") { event.preventDefault(); try { await submitModal(); } catch(error) { toast(error.message, true); } return; }
    if(event.target.id!=="member-login-form") return;
    event.preventDefault();
    var form=event.target, submit=form.querySelector(".member-submit"), errorBox=document.getElementById("member-login-error");
    if(submit){submit.disabled=true;submit.textContent="Verificando acesso…";}
    if(errorBox){errorBox.hidden=true;errorBox.textContent="";}
    try{
      var data=new FormData(form);
      var result=await api("/api/login",{method:"POST",body:{role:data.get("role"),email:data.get("email"),password:data.get("password")}});
      state.user=result.user;await loadCatalog();await refreshDashboard();
      var returnTo=sessionStorage.getItem("degrao:return-after-login");sessionStorage.removeItem("degrao:return-after-login");
      var destination=returnTo|| (state.user.role==="student"?"#/home":state.user.role==="instructor"?"#/instructor":"#/admin");
      go(destination);render();toast("Bem-vinda à área de "+roleLabels[state.user.role].toLowerCase()+".");
    }catch(error){if(errorBox){errorBox.textContent=error.message||"Confira o perfil, o e-mail e a senha.";errorBox.hidden=false;}if(submit){submit.disabled=false;submit.textContent="Entrar como "+roleLabels[state.loginRole].toLowerCase();}}
  });
  document.addEventListener("keydown", function(event) {
    var modal=document.querySelector(".modal");
    if(!modal)return;
    if(event.key==="Escape"){closeModal();return;}
    if(event.key==="Tab"){
      var focusable=Array.from(modal.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(el){return el.offsetParent!==null;});
      if(!focusable.length)return;
      var first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  app.addEventListener("input", function (event) {
    if (event.target.id === "course-search") { state.filters.search = event.target.value; applyFilters(); }
    if (event.target.id === "staff-search") {
      if (state.page === "admin") {
        state.adminSearch = event.target.value;
        applyAdminFilters();
      } else {
        var search = event.target.value.trim().toLocaleLowerCase("pt-BR");
        var staffCards = Array.from(document.querySelectorAll("[data-staff-search]"));
        staffCards.forEach(function(card){ card.hidden = !!search && card.dataset.staffSearch.indexOf(search) < 0; });
        var staffEmpty = document.querySelector(".staff-search-empty");
        var anyVisible = staffCards.some(function(card){return !card.hidden;});
        if(search && !anyVisible){
          if(!staffEmpty){staffEmpty=document.createElement("div");staffEmpty.className="empty-state staff-search-empty";staffEmpty.setAttribute("role","status");var main=document.querySelector(".main");if(main)main.appendChild(staffEmpty);}
          staffEmpty.textContent="Nenhum curso ou estudante corresponde a “"+event.target.value.trim()+"”.";
        } else if(staffEmpty) staffEmpty.remove();
      }
    }
  });
  app.addEventListener("change", function (event) {
    if (event.target.id === "course-category") { state.filters.category = event.target.value; applyFilters(); }
    if (event.target.id === "course-level") { state.filters.level = event.target.value; applyFilters(); }
    if (event.target.id === "admin-course-sort") { state.adminCourseSort=event.target.value; applyAdminFilters(); }
  });
  window.addEventListener("hashchange", routeChanged);
  async function start() {
    try {
      var session=await api("/api/session");
      state.user=session.user||null;
      await loadCatalog();
      await routeChanged();
    } catch (error) {
      app.innerHTML = '<main class="main"><div class="error-state"><strong>Não foi possível carregar a plataforma.</strong><p style="margin:6px 0 0">' + esc(error.message) + '</p><button class="button button-outline" style="margin-top:12px" data-action="reload">Tentar novamente</button></div></main>';
    }
  }
  app.addEventListener("error", function (event) {
    var image = event.target;
    if (image && image.tagName === "IMG") {
      image.style.visibility = "hidden";
      var frame = image.closest(".course-image,.continue-image,.hero-art,.detail-image,.login-visual,.manager-course,.course-row");
      if (frame) frame.style.background = "linear-gradient(135deg,#342337,#6f8467)";
    }
  }, true);
  start();
}());
