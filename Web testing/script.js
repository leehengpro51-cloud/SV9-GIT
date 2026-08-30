let clicks = 0;

document.getElementById('testBtn').addEventListener('click', function () {
    clicks++;
    document.getElementById('num').textContent = clicks;
});
