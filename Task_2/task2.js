const infoDiv = document.getElementById('info');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', function () {

    if (infoDiv.style.display !== 'none') {
        infoDiv.style.display = 'none';
        toggleBtn.textContent = 'Show Info';
    } else {
        infoDiv.style.display = 'block';
        toggleBtn.textContent = 'Hide Info';
    }
});
