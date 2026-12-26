// Creates an element. Text is always inserted safely (no innerHTML).
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

// Image slot: shows the expected file path until a picture exists.
function slot(path, cls, alt) {
  const box = el("div", "slot " + cls);
  box.append(el("span", "slot-label", "Add image: " + path));
  const img = new Image();
  img.alt = alt;
  img.onload = () => box.replaceChildren(img);
  img.src = path;
  return box;
}

const profileUrl = a => "profile.html?artist=" + encodeURIComponent(a.id);

document.querySelectorAll("[data-logo]").forEach(i => { i.src = SITE.logo; i.alt = SITE.name; });
document.querySelectorAll("[data-year]").forEach(e => e.textContent = new Date().getFullYear());

function renderHome() {
  document.getElementById("tagline").textContent = SITE.tagline;
  document.getElementById("about-text").textContent = SITE.about;
  const grid = document.getElementById("artist-grid");
  SITE.artists.forEach(a => {
    const card = el("a", "card artist-card");
    card.href = profileUrl(a);
    const body = el("div", "card-body");
    body.append(slot(a.avatar, "avatar", a.name), el("h3", "", a.name),
                el("p", "muted", a.role), el("span", "btn", "View profile"));
    card.append(slot(a.cover, "cover", a.name + " cover"), body);
    grid.append(card);
  });
}

function renderProfile() {
  const id = new URLSearchParams(location.search).get("artist");
  const a = SITE.artists.find(x => x.id === id) || SITE.artists[0];
  document.title = a.name + " | " + SITE.name;

  const head = document.getElementById("profile-head");
  const row = el("div", "profile-row");
  const who = el("div", "who");
  who.append(el("h1", "", a.name), el("p", "muted", a.role));
  row.append(slot(a.avatar, "avatar big", a.name), who);
  head.append(slot(a.cover, "cover wide", a.name + " cover"), row);

  const intro = el("section", "card card-body");
  intro.append(el("h2", "", "Intro"), el("p", "", a.bio));
  Object.entries(a.info).forEach(([k, v]) => intro.append(el("p", "muted", k + ": " + v)));
  Object.entries(a.links).filter(([, u]) => u.startsWith("https://")).forEach(([k, u]) => {
    const link = el("a", "btn", k);
    link.href = u; link.target = "_blank"; link.rel = "noopener";
    intro.append(link);
  });
  document.getElementById("about").append(intro);

  const photos = el("section", "card card-body");
  const grid = el("div", "photo-grid");
  a.photos.forEach((p, i) => grid.append(slot(p, "photo", a.name + " photo " + (i + 1))));
  photos.append(el("h2", "", "Photos"), grid);
  document.getElementById("photos").append(photos);

  const posts = document.getElementById("posts");
  a.posts.forEach(p => {
    const post = el("article", "card card-body");
    const top = el("div", "post-top");
    const meta = el("div");
    meta.append(el("strong", "", a.name), el("p", "muted", p.date));
    top.append(slot(a.avatar, "avatar small", a.name), meta);
    post.append(top, el("p", "", p.text));
    if (p.image) post.append(slot(p.image, "cover", "Post image"));
    posts.append(post);
  });

  const others = document.getElementById("others");
  SITE.artists.forEach(x => {
    const link = el("a", "tab" + (x === a ? " active" : ""), x.name);
    link.href = profileUrl(x);
    others.append(link);
  });
}

if (document.body.dataset.page === "home") renderHome(); else renderProfile();
