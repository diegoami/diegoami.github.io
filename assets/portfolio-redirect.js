const destination = document.getElementById("destination");
const target = new URL(destination.href);
target.search = window.location.search;
target.hash = window.location.hash;
destination.href = target.href;
window.location.replace(target.href);
