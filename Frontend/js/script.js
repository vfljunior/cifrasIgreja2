const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
    loadMusics();
});

async function loadMusics() {
    try {
        const response = await fetch(`${API_URL}/musicas`);
        const musicas = await response.json();
        const musicList = document.getElementById('musicList');
        musicList.innerHTML = '';
        musicas.forEach(music => {
            const musicItem = document.createElement('div');
            musicItem.className = 'music-item';
            musicItem.innerHTML = `
                <h3>${music.titulo} - ${music.artista}</h3>
                <div class="controls">
                    <button onclick="viewMusic(${music.id})">Ver Cifra</button>
                    <button onclick="addToFavorites(${music.id})">Favoritar</button>
                </div>
            `;
            musicList.appendChild(musicItem);
        });
    } catch (error) {
        console.error('Erro ao carregar músicas:', error);
    }
}

function viewMusic(id) {
    window.location.href = `pages/view-music.html?id=${id}`;
}

async function addToFavorites(id) {
    try {
        const response = await fetch(`${API_URL}/favoritos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ musica_id: id })
        });
        if (response.ok) {
            alert('Música adicionada aos favoritos!');
        } else {
            alert('Erro ao favoritar música.');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

function searchMusic() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    // Implementar a busca (pode ser no frontend ou backend)
    // Por enquanto, vamos filtrar no frontend
    const musicItems = document.querySelectorAll('.music-item');
    musicItems.forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}