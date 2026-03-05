// ===== SONG DATABASE =====
const songs = [
    {
        id: 1,
        title: 'Midnight Dreams',
        artist: 'Luna Echo',
        album: 'Starlight',
        year: 2024,
        duration: '3:45',
        durationSecs: 225,
        category: 'pop',
        lyrics: 'Under the moonlight, we dance away\nForever in your arms, come what may\nMidnight dreams are all we need\nTwo hearts beating in harmony'
    },
    {
        id: 2,
        title: 'Electric Soul',
        artist: 'Neon Waves',
        album: 'Synthwave',
        year: 2023,
        duration: '4:12',
        durationSecs: 252,
        category: 'rock',
        lyrics: 'Feel the rhythm in your bones\nElectric soul in neon zones\nBreak free from all your chains\nLet the music run through your veins'
    },
    {
        id: 3,
        title: 'Sweet Serenade',
        artist: 'Jazz Collective',
        album: 'Evening Sessions',
        year: 2024,
        duration: '5:30',
        durationSecs: 330,
        category: 'jazz',
        lyrics: 'Saxophone whispers in the night\nMelodies flowing smooth and light\nSweet serenade for your soul\nMaking our two hearts whole'
    },
    {
        id: 4,
        title: 'Sunrise over Mountains',
        artist: 'Classical Harmony',
        album: 'Nature\'s Symphony',
        year: 2023,
        duration: '6:15',
        durationSecs: 375,
        category: 'classical',
        lyrics: 'Golden rays break through the mist\nNature\'s beauty can\'t resist\nSunrise over mountains high\nReaching up to touch the sky'
    },
    {
        id: 5,
        title: 'Urban Heartbeat',
        artist: 'Beat Droppers',
        album: 'City Nights',
        year: 2024,
        duration: '3:58',
        durationSecs: 238,
        category: 'hiphop',
        lyrics: 'Walking through the city streets\nUrban heartbeat, feel the beats\nStories written on the walls\nAnswering the city\'s calls'
    },
    {
        id: 6,
        title: 'Indie Spirit',
        artist: 'The Wanderers',
        album: 'Lost Routes',
        year: 2024,
        duration: '4:23',
        durationSecs: 263,
        category: 'indie',
        lyrics: 'In the desert of my soul\nYou\'re the only one that makes me whole\nWandering through the cosmic night\nIndie spirit burning bright'
    },
    {
        id: 7,
        title: 'Starlight Serenade',
        artist: 'Luna Echo',
        album: 'Starlight',
        year: 2024,
        duration: '3:32',
        durationSecs: 212,
        category: 'pop',
        lyrics: 'Stars align above our heads\nOn a bed of memories we spread\nStarlight serenade so sweet\nMakes our love completely complete'
    },
    {
        id: 8,
        title: 'Rock Anthem',
        artist: 'Stone & Thunder',
        album: 'Loud Silence',
        year: 2023,
        duration: '4:45',
        durationSecs: 285,
        category: 'rock',
        lyrics: 'Raise your fist into the air\nLet the music fill the square\nA rock anthem for the free\nA battle cry of harmony'
    },
    {
        id: 9,
        title: 'Blue Moon Jazz',
        artist: 'Jazz Collective',
        album: 'Evening Sessions',
        year: 2024,
        duration: '5:12',
        durationSecs: 312,
        category: 'jazz',
        lyrics: 'Under the blue moon tonight\nJazz melodies flowing just right\nSmooth and cool in every way\nLet the rhythm have its say'
    },
    {
        id: 10,
        title: 'Symphony of Hope',
        artist: 'Classical Harmony',
        album: 'Nature\'s Symphony',
        year: 2023,
        duration: '6:50',
        durationSecs: 410,
        category: 'classical',
        lyrics: 'In every note a story lies\nSymphony reaching toward the skies\nHope echoes through each sound\nHarmony is what we\'ve found'
    }
];

// ===== STATE MANAGEMENT =====
let currentSongIndex = 0;
let isPlaying = false;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let playlists = JSON.parse(localStorage.getItem('playlists')) || [];
let recentlySongs = JSON.parse(localStorage.getItem('recentlySongs')) || [];
let currentTime = 0;
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// ===== DOM ELEMENTS =====
const app = document.querySelector('.app-container');
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');
const searchBtn = document.getElementById('searchBtn');
const searchContainer = document.getElementById('searchContainer');
const searchInput = document.getElementById('searchInput');
const closeSearchBtn = document.getElementById('closeSearchBtn');
const searchResults = document.getElementById('searchResults');
const themeBtn = document.getElementById('themeBtn');
const nowPlayingBar = document.getElementById('nowPlayingBar');
const songModal = document.getElementById('songModal');
const closeModal = document.getElementById('closeModal');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const favBtn = document.getElementById('favBtn');
const createPlaylistBtn = document.getElementById('createPlaylistBtn');
const createPlaylistModal = document.getElementById('createPlaylistModal');
const playlistForm = document.getElementById('playlistForm');
const closePlaylistModal = document.getElementById('closePlaylistModal');
const backBtn = document.getElementById('backBtn');

// ===== EVENT LISTENERS =====

// Tab Navigation
navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        switchTab(target);
    });
});

// Search
searchBtn.addEventListener('click', () => {
    searchContainer.classList.toggle('hidden');
    if (!searchContainer.classList.contains('hidden')) {
        searchInput.focus();
    }
});

closeSearchBtn.addEventListener('click', () => {
    searchContainer.classList.add('hidden');
    searchInput.value = '';
    searchResults.innerHTML = '';
});

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length > 0) {
        const results = songs.filter(song => 
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.album.toLowerCase().includes(query)
        );
        displaySearchResults(results);
    } else {
        searchResults.innerHTML = '';
    }
});

// Theme Toggle
themeBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    themeBtn.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Player Controls
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', previousSong);
nextBtn.addEventListener('click', nextSong);
document.getElementById('playBtnSmall').addEventListener('click', togglePlay);

// Favorite Button
favBtn.addEventListener('click', toggleFavorite);

// Modal Controls
closeModal.addEventListener('click', closeSongModal);
closePlaylistModal.addEventListener('click', closePlaylistModalHandler);
backBtn.addEventListener('click', goBackToCategories);

// Playlist Form
playlistForm.addEventListener('submit', createNewPlaylist);
createPlaylistBtn.addEventListener('click', () => {
    createPlaylistModal.classList.remove('hidden');
});

// Now Playing Bar
nowPlayingBar.addEventListener('click', openCurrentSong);

// Progress Bar
progress.parentElement.addEventListener('click', seek);

// ===== FUNCTIONS =====

function switchTab(tabName) {
    // Update active tab button
    navTabs.forEach(tab => tab.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');

    // Populate content
    if (tabName === 'home') populateHome();
    if (tabName === 'browse') populateBrowse();
    if (tabName === 'favorites') populateFavorites();
    if (tabName === 'playlist') populatePlaylists();
}

function populateHome() {
    const recentList = document.getElementById('recentlyPlayedList');
    const recommendedList = document.getElementById('recommendedList');

    if (recentlySongs.length > 0) {
        recentList.innerHTML = recentlySongs
            .slice(0, 5)
            .map(id => songs.find(s => s.id === id))
            .filter(Boolean)
            .map(song => createSongItem(song))
            .join('');
    } else {
        recentList.innerHTML = '<p style="padding: 1rem; color: var(--text-secondary);">No recently played songs</p>';
    }

    const randomSongs = songs.sort(() => Math.random() - 0.5).slice(0, 5);
    recommendedList.innerHTML = randomSongs.map(song => createSongItem(song)).join('');

    attachSongItemListeners();
}

function populateBrowse() {
    const categoriesSection = document.querySelector('.categories-section');
    const categoryView = document.getElementById('categoryView');
    const categoryCards = document.querySelectorAll('.category-card');

    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            showCategoryView(category);
        });
    });
}

function showCategoryView(category) {
    const categoriesSection = document.querySelector('.categories-section');
    const categoryView = document.getElementById('categoryView');
    const categoryTitle = document.getElementById('categoryTitle');
    const categorySongs = document.getElementById('categorySongs');

    const categoryLabels = {
        pop: 'Pop',
        rock: 'Rock',
        jazz: 'Jazz',
        classical: 'Classical',
        hiphop: 'Hip-Hop',
        indie: 'Indie'
    };

    categoriesSection.style.display = 'none';
    categoryView.classList.remove('hidden');
    categoryTitle.textContent = categoryLabels[category];
    
    const filtered = songs.filter(s => s.category === category);
    categorySongs.innerHTML = filtered.map(song => createSongItem(song)).join('');

    attachSongItemListeners();
}

function goBackToCategories() {
    const categoriesSection = document.querySelector('.categories-section');
    const categoryView = document.getElementById('categoryView');

    categoriesSection.style.display = 'block';
    categoryView.classList.add('hidden');
}

function populateFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    const favoritesEmpty = document.getElementById('favoritesEmpty');

    if (favorites.length > 0) {
        const favSongs = favorites.map(id => songs.find(s => s.id === id)).filter(Boolean);
        favoritesList.innerHTML = favSongs.map(song => createSongItem(song)).join('');
        favoritesEmpty.classList.add('hidden');
    } else {
        favoritesList.innerHTML = '';
        favoritesEmpty.classList.remove('hidden');
    }

    attachSongItemListeners();
}

function populatePlaylists() {
    const playlistsList = document.getElementById('playlistsList');
    const playlistsEmpty = document.getElementById('playlistsEmpty');

    if (playlists.length > 0) {
        playlistsList.innerHTML = playlists.map(playlist => `
            <div class="playlist-card" onclick="openPlaylist(${playlist.id})">
                <div class="playlist-cover">
                    <i class="fas fa-list"></i>
                </div>
                <div class="playlist-info">
                    <div class="playlist-name">${playlist.name}</div>
                    <div class="playlist-count">${playlist.songs.length} songs</div>
                </div>
            </div>
        `).join('');
        playlistsEmpty.classList.add('hidden');
    } else {
        playlistsList.innerHTML = '';
        playlistsEmpty.classList.remove('hidden');
    }
}

function createSongItem(song) {
    const isFavorited = favorites.includes(song.id);
    const isActive = currentSongIndex === songs.indexOf(song);
    
    return `
        <div class="song-item ${isActive ? 'active' : ''}" data-song-id="${song.id}">
            <div class="song-thumbnail">
                <i class="fas fa-music"></i>
            </div>
            <div class="song-details">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
            <span class="song-duration">${song.duration}</span>
            <button class="favorite-btn ${isFavorited ? 'liked' : ''}" data-song-id="${song.id}">
                <i class="fa${isFavorited ? 's' : 'r'} fa-heart"></i>
            </button>
        </div>
    `;
}

function attachSongItemListeners() {
    document.querySelectorAll('.song-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                const songId = parseInt(item.getAttribute('data-song-id'));
                playSong(songId);
            }
        });
    });

    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.getAttribute('data-song-id'));
            toggleFavoriteFromList(songId);
        });
    });
}

function displaySearchResults(results) {
    searchResults.innerHTML = results.map(song => `
        <div class="search-result-item" onclick="playSong(${song.id})">
            <div class="song-title">${song.title}</div>
            <div class="result-artist">${song.artist}</div>
        </div>
    `).join('');
}

function playSong(songId) {
    currentSongIndex = songs.findIndex(s => s.id === songId);
    const song = songs[currentSongIndex];
    
    // Add to recently played
    addToRecentlyPlayed(songId);

    // Update UI
    updateNowPlayingBar();
    openSongModal();
    isPlaying = true;
    updatePlayerUI();
    searchContainer.classList.add('hidden');
    searchInput.value = '';
    searchResults.innerHTML = '';

    // Update all song items
    document.querySelectorAll('.song-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.getAttribute('data-song-id')) === songId) {
            item.classList.add('active');
        }
    });
}

function togglePlay() {
    isPlaying = !isPlaying;
    updatePlayerUI();
}

function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    currentTime = 0;
    updateNowPlayingBar();
    updatePlayerUI();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    currentTime = 0;
    updateNowPlayingBar();
    updatePlayerUI();
}

function seek(e) {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const song = songs[currentSongIndex];
    currentTime = percent * song.durationSecs;
    updateProgressBar();
}

function toggleFavorite() {
    toggleFavoriteFromList(songs[currentSongIndex].id);
    updatePlayerUI();
}

function toggleFavoriteFromList(songId) {
    const index = favorites.indexOf(songId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(songId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    populateHome();
    populateFavorites();

    // Update button states
    updatePlayerUI();
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const id = parseInt(btn.getAttribute('data-song-id'));
        if (id === songId) {
            btn.classList.toggle('liked');
            btn.innerHTML = favorites.includes(songId) 
                ? '<i class="fas fa-heart"></i>' 
                : '<i class="far fa-heart"></i>';
        }
    });
}

function updateNowPlayingBar() {
    const song = songs[currentSongIndex];
    document.getElementById('playingTitle').textContent = song.title;
    document.getElementById('playingArtist').textContent = song.artist;
}

function openSongModal() {
    const song = songs[currentSongIndex];
    document.getElementById('modalTitle').textContent = song.title;
    document.getElementById('modalArtist').textContent = song.artist;
    document.getElementById('modalAlbum').textContent = song.album;
    document.getElementById('modalYear').textContent = song.year;
    document.getElementById('lyricsText').textContent = song.lyrics;
    document.getElementById('duration').textContent = song.duration;
    
    songModal.classList.remove('hidden');
    updatePlayerUI();
    animateProgressBar();
}

function closeSongModal() {
    songModal.classList.add('hidden');
}

function openCurrentSong() {
    openSongModal();
}

function updatePlayerUI() {
    const song = songs[currentSongIndex];
    const isFavorited = favorites.includes(song.id);
    
    // Update play button
    playBtn.innerHTML = isPlaying 
        ? '<i class="fas fa-pause"></i>' 
        : '<i class="fas fa-play"></i>';
    
    document.getElementById('playBtnSmall').innerHTML = isPlaying 
        ? '<i class="fas fa-pause"></i>' 
        : '<i class="fas fa-play"></i>';

    // Update favorite button
    favBtn.classList.toggle('active', isFavorited);
    favBtn.innerHTML = isFavorited 
        ? '<i class="fas fa-heart"></i>' 
        : '<i class="far fa-heart"></i>';

    updateProgressBar();
}

function updateProgressBar() {
    const song = songs[currentSongIndex];
    const percent = (currentTime / song.durationSecs) * 100;
    progress.style.width = percent + '%';
    
    const minutes = Math.floor(currentTime / 60);
    const seconds = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function animateProgressBar() {
    if (isPlaying) {
        currentTime += 0.1;
        const song = songs[currentSongIndex];
        
        if (currentTime >= song.durationSecs) {
            nextSong();
        }
        
        updateProgressBar();
        setTimeout(animateProgressBar, 100);
    } else {
        setTimeout(animateProgressBar, 100);
    }
}

function createNewPlaylist(e) {
    e.preventDefault();
    const name = document.getElementById('playlistName').value;
    const desc = document.getElementById('playlistDesc').value;
    
    const newPlaylist = {
        id: Date.now(),
        name: name,
        description: desc,
        songs: []
    };
    
    playlists.push(newPlaylist);
    localStorage.setItem('playlists', JSON.stringify(playlists));
    
    playlistForm.reset();
    createPlaylistModal.classList.add('hidden');
    populatePlaylists();
}

function closePlaylistModalHandler() {
    createPlaylistModal.classList.add('hidden');
}

function addToRecentlyPlayed(songId) {
    recentlySongs = recentlySongs.filter(id => id !== songId);
    recentlySongs.unshift(songId);
    if (recentlySongs.length > 10) {
        recentlySongs.pop();
    }
    localStorage.setItem('recentlySongs', JSON.stringify(recentlySongs));
}

function openPlaylist(playlistId) {
    // Placeholder for playlist opening functionality
    alert('Opening playlist functionality coming soon!');
}

// ===== INITIALIZATION =====
function init() {
    // Set dark mode
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Initialize first song
    updateNowPlayingBar();
    switchTab('home');

    // Start progress animation
    animateProgressBar();
}

// Run on page load
document.addEventListener('DOMContentLoaded', init);
