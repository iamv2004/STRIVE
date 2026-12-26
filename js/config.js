/* ============================================================
   STRIVE Record - EDIT EVERYTHING HERE
   Images: put files in the folders, or change the paths below.
   Text in [brackets] is a placeholder - replace it.
   ============================================================ */
function artist(id, name) {
  const dir = "images/artists/" + id + "/";
  return {
    id: id,
    name: name,
    role: "Artist at STRIVE Record",
    avatar: dir + "avatar.jpg",
    cover: dir + "cover.jpg",
    photos: [1, 2, 3, 4].map(n => dir + "photo" + n + ".jpg"),
    bio: "[Write a short bio for " + name + " here.]",
    info: { "Genre": "[Genre]", "From": "[City]", "Joined": "[Year]" },
    // Paste full links (https://...). Empty links are hidden.
    links: { Facebook: "", Instagram: "", YouTube: "", TikTok: "", Spotify: "" },
    posts: [
      { date: "[Date]", text: "[Share news about a new song or show.]", image: "" }
    ]
  };
}

const SITE = {
  name: "STRIVE Record",
  logo: "images/logo.png",   // <-- change the logo here
  tagline: "Independent artists. One label.",
  about: "STRIVE Record is the home of our artists. Meet the roster and follow their music.",
  artists: [
    artist("sara-mon", "Sara Mon."),
    artist("lp-mon-rap", "Lp Mon rap"),
    artist("tzo", "TZO."),
    artist("tar2k4", "Tar2k4")
  ]
};
