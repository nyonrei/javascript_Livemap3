// JavaScript

const map = L.map('map').setView([33.607333, 130.402194], 13);

// Open Street Map hot
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'
}).addTo(map);

//アイコン
const whiteIcon = L.icon({
  iconUrl: 'images/i.png',
  shadowUrl: 'images/ico_shadow.png',

iconSize:     [40, 40], // size of the icon
shadowSize:   [40, 40], // size of the shadow
iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
shadowAnchor: [20, 40],  // the same for the shadow
popupAnchor:  [0, -40] // point from which the popup should open relative to the iconAnchor
});

//各ピンの座標・アイコン・吹き出しの内容
L.marker([33.6073, 130.4022], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="https://www.marinemesse.or.jp/messe/" target="_blank">マリンメッセ福岡A館</a>です。<img src="images/marin.JPEG">');

L.marker([33.5953448, 130.3620383], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="https://www.softbankhawks.co.jp/stadium/" target="_blank">みずほPayPayドーム福岡</a>です。<img src="images/dom.jpeg">');

L.marker([33.603778, 130.402028],{ icon: whiteIcon }).addTo(map)
  .bindPopup('ここは<a href="https://www.f-sunpalace.com/hall/" target="_blank">福岡サンパレスホテル＆ホール</a>です。<img src="images/san.jpeg">');

L.marker([33.6031399, 130.4012889], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="https://www.marinemesse.or.jp/kokusai/" target="_blank">福岡国際センター</a>です。<img src="images/senta.jpeg">');

L.marker([33.592933, 130.393916], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="http://www.live-drum.com/index1.shtml" target="_blank">DRUM LOGOS（ドラム ロゴス）</a>です。');

L.marker([33.59143162, 130.40232782], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="https://acros.or.jp/r_facilities/symphony.html" target="_blank">アクロス福岡シンフォニーホール</a>です。');

L.marker([33.593702, 130.405932], { icon: whiteIcon }).addTo(map)
.bindPopup('ここは<a href="http://www.gates7.com/" target="_blank">Gates7(ゲイツ セブン)</a>です。');


// クリック位置の緯度経度表示
const popup = L.bindPopup();

//地図上でのクリック
map.on('click', onMapClick);

