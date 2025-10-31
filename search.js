
const input = document.getElementById('search');
const resultsDiv = document.getElementById('results');

input.addEventListener('keyup', () => {
    const query = input.value.trim();  

    if (query.length === 0) {
        resultsDiv.innerHTML = "";
        return;
    }

    fetch(`search.php?q=${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
            resultsDiv.innerHTML = "";

            if (data.length === 0) {
                resultsDiv.innerHTML = "<p>No perfumes found</p>";
            } else {
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'search-card';
                    card.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="search-card-img">
                        <h5 class="search-name" >${item.name} </h5>
                        <p class="search-text" >${item.text } </p>
                        <p class="search-price">${item.price} </p>
                    `;
                    resultsDiv.appendChild(card);
                });
            }
        });
});
