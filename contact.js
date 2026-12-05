// Points the contact link at the issue tracker of the repository that hosts this page.
// Worked out from the page's own address, so no account name is written into these files.
(function () {
  var host = location.hostname, repo = location.pathname.split("/")[1];
  var link = document.getElementById("contact"), note = document.getElementById("contact-note");
  if (!link || !/\.github\.io$/.test(host) || !repo) return;
  link.href = "https://github.com/" + host.split(".")[0] + "/" + repo + "/issues";
  if (note) note.hidden = true;
})();
