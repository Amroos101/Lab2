let songs = ["my eyes", "blinding lights", "5 star", "location", "hello"];
let artists = ["travis scott", "the weeknd", "central cee", "burna boy", "adele"];
let genres = ["rap", "pop", "rap", "pop", "soul"];
let favorites = ["my eyes", "hello"];

function displaySelectedSongs() {
    let firstSong = songs[0];
    let lastSong = songs[songs.length - 1];
    let middleSong = songs[2]; 
    console.log("first song: " + firstSong);
    console.log("middle song: " + middleSong);
    console.log("last song: " + lastSong);
}
function showMusicStats() {
    console.log("total songs: " + songs.length);
    console.log("total artists: " + artists.length);
    console.log("total favorites: " + favorites.length);
}

function addSongToEnd(song) {
    songs.push(song);
    console.log(songs);
}
function addSongToStart(song) {
    songs.unshift(song);
    console.log(songs);
}

function removeLastSong() {
    if (songs.length === 0) {
        console.log("no songs left");
        return;
    }
    let removed = songs.pop();
    console.log("removed: " + removed);
    console.log(songs);
}
function removeFirstSong() {
    if (songs.length === 0) {
        console.log("no songs left");
        return;
    }
    let removed = songs.shift();
    console.log("removed: " + removed);
    console.log(songs);
}

function displayAllSongsForEach() {
    songs.forEach(function(song, index) {
        console.log(index + ": " + song);
    });
}

function createFormattedSongList() {
    let formattedList = songs.map(function(song, index) {
        return `${index + 1}. ${song}`;
    });
    console.log(formattedList);
    return formattedList;
}
function findSongIndex(song) {
    let index = songs.indexOf(song);
    console.log("index of song: " + index);
    return index;
}

function checkIfFavorite(song) {
    let isFav = favorites.includes(song);
    console.log(`${song} is favorite: ${isFav}`);
    return isFav;
}
function getFirstAndSecondSong() {
    let [firstSong, secondSong] = songs;
    console.log("first: " + firstSong);
    console.log("second: " + secondSong);
}
function getFirstArtistAndRest() {
    let [firstArtist, ...restArtists] = artists;
    console.log("first artist: " + firstArtist);
    console.log("rest of artists: " + restArtists);
}
displaySelectedSongs();
showMusicStats();
addSongToEnd("stay");
addSongToStart("photograph");
removeLastSong();
removeFirstSong();
displayAllSongsForEach();
createFormattedSongList();
findSongIndex("my eyes");
findSongIndex("blinding lights");
checkIfFavorite("my eyes");
checkIfFavorite("location");
getFirstAndSecondSong();
getFirstArtistAndRest();