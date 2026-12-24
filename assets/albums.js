const albums = Array.from(document.querySelectorAll(".album-group"));
const navigation = document.querySelector(".album-nav");
const links = navigation.querySelector(".album-links");
const picker = navigation.querySelector("select");
const toggle = navigation.querySelector("button");

function updateToggle() {
  toggle.textContent = albums.some(album => album.open) ? "collapse all" : "expand all";
}

// Use the rendered groups so hidden albums and empty releases never appear here.
for (const album of albums) {
  const link = document.createElement("a");
  link.textContent = album.querySelector(".album-name").textContent;
  link.href = "#" + album.id;
  link.addEventListener("click", () => {
    album.open = true;
    album.querySelector("summary").focus({ preventScroll: true });
  });
  links.append(link);
  picker.add(new Option(link.textContent, album.id));

  album.addEventListener("toggle", () => {
    if (!album.open) album.querySelectorAll("audio").forEach(player => player.pause());
    updateToggle();
  });
}

picker.addEventListener("change", () => {
  if (picker.value) links.children[picker.selectedIndex - 1].click();
  picker.selectedIndex = 0;
});

toggle.addEventListener("click", () => {
  const expand = !albums.some(album => album.open);
  for (const album of albums) album.open = expand;
  if (!expand) document.getElementById("song-catalog").scrollIntoView();
});

navigation.hidden = false;
updateToggle();

// Handle shared album URLs, browser history and links back from individual songs.
function revealTarget() {
  let target;
  try {
    const id = decodeURIComponent(location.hash.slice(1));
    target = document.getElementById(id === "non-album-tracks" ? "singles" : id);
  } catch {
    return; // Ignore malformed URL fragments.
  }
  const album = target?.closest(".album-group");
  if (album) {
    album.open = true;
    target.scrollIntoView();
  }
}

window.addEventListener("hashchange", revealTarget);
revealTarget();
