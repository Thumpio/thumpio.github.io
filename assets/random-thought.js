---
---
const thoughts = [
  {% for post in site.posts %}{{ post.url | relative_url | jsonify }},
  {% endfor %}
].filter(url => url !== location.pathname);

if (thoughts.length) {
  const button = document.querySelector(".random-thought");
  button.hidden = false;
  button.addEventListener("click", () => {
    location.assign(thoughts[Math.floor(Math.random() * thoughts.length)]);
  });
}
