// All pages work without JS. Enhance inline posters and language switching.
(function () {
  "use strict";
  var demos = document.querySelectorAll(".demo video");
  demos.forEach(function (video) {
    var cover = video.parentElement.querySelector(".demo-start");
    var error = video.parentElement.querySelector(".demo-error");
    function reset() {
      cover.hidden = false;
      video.controls = false;
    }
    function unavailable() {
      cover.hidden = true;
      error.hidden = false;
      video.controls = true;
    }
    reset();
    cover.addEventListener("click", function () {
      cover.hidden = true;
      video.controls = true;
      var request = video.play();
      if (request) request.catch(function (failure) {
        if (failure.name === "AbortError") reset();
        else unavailable();
      });
      video.focus({ preventScroll: true });
    });
    video.addEventListener("error", unavailable);
    video.querySelector("source").addEventListener("error", unavailable);
    video.addEventListener("play", function () {
      demos.forEach(function (other) {
        if (other !== video) other.pause();
      });
    });
    video.addEventListener("ended", function () {
      reset();
      video.load(); // Restore the poster, including on mobile Safari.
    });
  });

  var language = document.querySelector(".lang-switch");
  if (language) {
    var base = language.href;
    language.addEventListener("click", function () {
      var target = "";
      var bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      // Match the anchor just below the fixed navigation, even for short projects.
      var limit = document.getElementById("navbar").getBoundingClientRect().bottom + 32;
      var ids = ".home section[aria-labelledby] > h2[id], .project-body[id], .publications .col-sm-10[id]";
      document.querySelectorAll(ids).forEach(function (item) {
        var rect = item.getBoundingClientRect();
        if (window.scrollY > 0 && rect.height && rect.top < (bottom ? window.innerHeight - 50 : limit)) target = item.id;
      });
      language.href = base + (target ? "#" + target : "");
    });
  }
})();
