/* eslint-disable */

export const projectId = "9fca5ea8-63e0-488b-9e9d-6e47c480444f";
export const lastPublished = "2026-06-05T18:01:18.498Z";
export const siteName = undefined;
export const breakpoints = [
  { id: "jAWQK3_7D18H_5v0pK0z4" },
  { id: "mONS0so-VrF1uS9rPlVcF", maxWidth: 991 },
  { id: "zGIdqUzdPde7sHmF0aRQP", maxWidth: 767 },
  { id: "wP-rcJFENR2yn86VzREAn", maxWidth: 479 },
];
export const favIconAsset: string | undefined = "logo_r1qaJQiri6sK3rPyq-Sar.svg";
export const pageFontAssets: string[] = [];
export const pageBackgroundImageAssets: string[] = [];

const MapPage = (_props: { system: any }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Fortune Cookies - World Map</title>
        <link rel="icon" href="/assets/cookie-favicon.svg" type="image/svg+xml" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" />
        <style dangerouslySetInnerHTML={{ __html: `
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%;background:#080a0d;overflow:hidden;font-family:'Courier New',monospace}

.map-page{height:100vh;display:flex;flex-direction:column;padding:16px;gap:12px}

/* ===== TOP NAV BAR ===== */
.top-bar{display:flex;align-items:center;justify-content:space-between;padding:8px 0}
.back-btn{
  display:inline-flex;align-items:center;gap:6px;
  color:rgba(255,255,255,0.7);text-decoration:none;font-size:13px;
  padding:8px 16px;border:1px solid rgba(204,255,0,0.15);border-radius:6px;
  transition:all 0.2s;cursor:pointer;background:transparent;
  font-family:'Courier New',monospace;letter-spacing:0.5px;text-transform:uppercase;
}
.back-btn:hover{color:#CCFF00;border-color:#CCFF00;box-shadow:0 0 10px rgba(204,255,0,0.12)}
.top-title{font-size:15px;font-weight:700;color:#CCFF00;letter-spacing:1px}
.top-status{
  display:inline-flex;align-items:center;gap:6px;
  padding:8px 16px;border:1px solid rgba(204,255,0,0.15);border-radius:6px;
  color:rgba(255,255,255,0.7);
  transition:all 0.2s;cursor:default;text-decoration:none;
  font-family:'Courier New',monospace;font-size:13px;letter-spacing:0.5px;
}
.top-status:hover{border-color:rgba(204,255,0,0.3)}
.status-dot{width:6px;height:6px;border-radius:50%;background:#ff6b6b;animation:pulse 2s infinite}
.status-text{letter-spacing:0.5px}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}

/* ===== CONSOLE FRAME ===== */
.console-frame{
  flex:1;display:flex;flex-direction:column;
  background:linear-gradient(145deg,#0c0e12 0%,#10131a 50%,#0c0e12 100%);
  border:2px solid rgba(204,255,0,0.12);
  border-radius:20px;
  box-shadow:
    inset 0 0 60px rgba(0,0,0,0.6),
    inset 0 2px 0 rgba(204,255,0,0.05),
    0 0 40px rgba(0,0,0,0.8),
    0 0 2px rgba(204,255,0,0.08);
  overflow:hidden;position:relative;
}
.console-frame::before{
  content:'';position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(204,255,0,0.15),transparent);z-index:5;
}
.console-frame::after{
  content:'';position:absolute;bottom:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(204,255,0,0.08),transparent);z-index:5;
}
/* CRT scanline effect */
.scanlines{
  position:absolute;top:0;left:0;right:0;bottom:0;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px);
  pointer-events:none;z-index:4;
}

/* ===== SCREEN AREA ===== */
.screen-area{
  flex:1;position:relative;margin:8px;border-radius:14px;overflow:hidden;
  background:#0a0c10;
  box-shadow:inset 0 0 30px rgba(0,0,0,0.8),inset 0 0 2px rgba(204,255,0,0.05);
}
#map{width:100%;height:100%;z-index:1}
.leaflet-container{background:#0a0c10!important}
.leaflet-control-zoom{border:none!important}
.leaflet-control-zoom a{
  background:rgba(13,15,18,0.85)!important;color:#CCFF00!important;
  border:1px solid rgba(204,255,0,0.2)!important;width:32px!important;height:32px!important;
  line-height:32px!important;font-size:16px!important;
}
.leaflet-control-zoom a:hover{background:rgba(204,255,0,0.12)!important;border-color:#CCFF00!important}
.leaflet-control-zoom-in{border-radius:8px 8px 0 0!important}
.leaflet-control-zoom-out{border-radius:0 0 8px 8px!important}
.leaflet-control-attribution{display:none!important}

/* ===== COOKIE MARKERS ===== */
.cookie-marker-wrap{position:relative;cursor:pointer;width:80px;height:48px}
.cookie-marker{
  width:32px;height:32px;border-radius:50%;
  background:rgba(204,255,0,0.1);border:2px solid rgba(204,255,0,0.5);
  box-shadow:0 0 16px rgba(204,255,0,0.3),inset 0 0 8px rgba(204,255,0,0.1);
  display:flex;align-items:center;justify-content:center;font-size:14px;
  transition:all 0.3s;position:absolute;top:0;left:24px;
}
.cookie-marker:hover{
  transform:scale(1.2);border-color:#CCFF00;
  box-shadow:0 0 24px rgba(204,255,0,0.5),inset 0 0 12px rgba(204,255,0,0.15);
}
.cookie-marker.active{
  background:rgba(204,255,0,0.2);border-color:#CCFF00;
  box-shadow:0 0 28px rgba(204,255,0,0.6);
}
.pass-count{
  position:absolute;top:-4px;right:-4px;
  min-width:16px;height:16px;border-radius:8px;
  background:#CCFF00;color:#0a0c10;font-size:8px;font-weight:700;
  display:flex;align-items:center;justify-content:center;
  padding:0 3px;box-shadow:0 0 6px rgba(204,255,0,0.4);
  font-family:'Courier New',monospace;
}
.cookie-label{
  position:absolute;top:34px;left:0;right:0;
  text-align:center;white-space:nowrap;pointer-events:none;
}
.cookie-label-id{
  font-family:'Courier New',monospace;font-size:10px;font-weight:700;
  color:#CCFF00;text-shadow:0 0 6px rgba(204,255,0,0.5);
  line-height:1.2;
}
.cookie-label-code{
  font-family:'Courier New',monospace;font-size:8px;
  color:rgba(204,255,0,0.6);text-shadow:0 0 4px rgba(204,255,0,0.3);
  line-height:1.2;letter-spacing:1px;
}
.cookie-label-city{
  font-family:'Courier New',monospace;font-size:7px;
  color:rgba(255,255,255,0.4);
  line-height:1.2;
}

/* ===== ANIMATED ROUTE DOTS ===== */
@keyframes flowDash{
  to{stroke-dashoffset:-20}
}
.route-flow{
  stroke-dasharray:4,16;
  stroke-dashoffset:0;
  animation:flowDash 2s linear infinite;
  will-change:stroke-dashoffset;
}
.route-point-start{
  width:14px;height:14px;border-radius:50%;
  background:#CCFF00;border:2px solid #0a0c10;
  box-shadow:0 0 10px rgba(204,255,0,0.6);
}
.route-point-end{
  width:14px;height:14px;border-radius:50%;
  background:#ff6b6b;border:2px solid #0a0c10;
  box-shadow:0 0 10px rgba(255,107,107,0.6);
}
.route-point-wp{
  width:10px;height:10px;border-radius:50%;
  background:rgba(204,255,0,0.6);border:1.5px solid #0a0c10;
  box-shadow:0 0 6px rgba(204,255,0,0.4);
}
.route-label{
  position:absolute;white-space:nowrap;pointer-events:none;
  font-family:'Courier New',monospace;font-size:9px;font-weight:700;
  letter-spacing:1px;text-transform:uppercase;
}
.route-label-start{
  color:#CCFF00;text-shadow:0 0 6px rgba(204,255,0,0.6);
  top:-14px;left:50%;transform:translateX(-50%);
}
.route-label-end{
  color:#ff6b6b;text-shadow:0 0 6px rgba(255,107,107,0.6);
  top:-14px;left:50%;transform:translateX(-50%);
}
.route-label-city{
  color:rgba(204,255,0,0.7);text-shadow:0 0 4px rgba(204,255,0,0.3);
  top:-12px;left:50%;transform:translateX(-50%);font-size:8px;
}
@media(max-width:767px){
  .route-flow{animation-duration:1.5s}
}

/* ===== POPUP ===== */
.cookie-popup .leaflet-popup-content-wrapper{
  background:rgba(12,14,18,0.95);color:#fff;border-radius:10px;
  border:1px solid rgba(204,255,0,0.2);font-family:'Courier New',monospace;
  box-shadow:0 0 24px rgba(0,0,0,0.6),0 0 8px rgba(204,255,0,0.1);
  padding:0;
}
.cookie-popup .leaflet-popup-content{margin:0;padding:0}
.cookie-popup .leaflet-popup-tip{background:rgba(12,14,18,0.95);border:1px solid rgba(204,255,0,0.15)}
.popup-inner{padding:12px 16px}
.popup-id{font-size:10px;color:rgba(204,255,0,0.4);letter-spacing:1px;margin-bottom:2px}
.popup-name{font-size:14px;font-weight:700;color:#CCFF00;margin-bottom:4px}
.popup-code{font-size:12px;color:rgba(255,255,255,0.5)}
.popup-passes{font-size:10px;color:rgba(204,255,0,0.4);margin-top:6px;border-top:1px solid rgba(204,255,0,0.1);padding-top:6px}
.popup-pass-list{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.popup-pass-tag{
  font-size:9px;padding:2px 6px;border-radius:4px;
  background:rgba(204,255,0,0.08);color:rgba(204,255,0,0.6);
  border:1px solid rgba(204,255,0,0.1);
}

/* ===== BOTTOM PANEL ===== */
.bottom-panel{
  padding:12px 16px;
  background:linear-gradient(0deg,rgba(12,14,18,0.98),rgba(12,14,18,0.9));
  border-top:1px solid rgba(204,255,0,0.08);
  display:flex;flex-direction:column;align-items:center;gap:8px;
  position:relative;z-index:3;
}
.panel-stats{display:flex;gap:20px;justify-content:center}
.stat-item{text-align:center}
.stat-value{font-size:18px;font-weight:700;color:#CCFF00;line-height:1}
.stat-label{font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:0.5px;margin-top:2px}
.panel-divider{width:1px;height:30px;background:rgba(204,255,0,0.1)}
.panel-info{text-align:center}
.panel-info-title{font-size:11px;color:rgba(255,255,255,0.4);letter-spacing:0.5px}
.panel-info-sub{font-size:10px;color:rgba(204,255,0,0.3);margin-top:2px}

/* ===== DETAIL PANEL (slide up) ===== */
.detail-panel{
  position:absolute;bottom:0;left:0;right:0;
  background:linear-gradient(0deg,rgba(10,12,16,0.98) 0%,rgba(10,12,16,0.95) 80%,transparent 100%);
  border-top:1px solid rgba(204,255,0,0.15);
  padding:20px 24px 16px;
  transform:translateY(100%);transition:transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94);
  z-index:10;border-radius:16px 16px 0 0;
}
.detail-panel.open{transform:translateY(0)}
.detail-close{
  position:absolute;top:10px;right:16px;
  width:28px;height:28px;border-radius:6px;border:1px solid rgba(204,255,0,0.15);
  background:transparent;color:rgba(255,255,255,0.4);font-size:14px;
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  transition:all 0.2s;
}
.detail-close:hover{color:#CCFF00;border-color:#CCFF00}
.detail-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.detail-emoji{font-size:28px}
.detail-id{font-size:10px;color:rgba(204,255,0,0.4);letter-spacing:1px}
.detail-name{font-size:18px;font-weight:700;color:#CCFF00}
.detail-badge{
  font-size:9px;padding:3px 8px;border-radius:4px;letter-spacing:0.5px;
  background:rgba(204,255,0,0.1);color:#CCFF00;border:1px solid rgba(204,255,0,0.2);
}
.detail-badge.disabled{background:rgba(255,255,255,0.04);color:rgba(255,255,255,0.3);border-color:rgba(255,255,255,0.08)}
.detail-row{display:flex;gap:24px;margin-bottom:8px}
.detail-col{flex:1}
.detail-label{font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:0.5px;margin-bottom:2px}
.detail-value{font-size:12px;color:rgba(255,255,255,0.7)}
.detail-route{margin-top:8px}
.detail-route-title{font-size:10px;color:rgba(204,255,0,0.4);letter-spacing:0.5px;margin-bottom:6px}
.detail-route-list{display:flex;align-items:center;gap:0;flex-wrap:wrap}
.route-node{
  font-size:10px;padding:3px 8px;border-radius:4px;
  background:rgba(204,255,0,0.08);color:rgba(204,255,0,0.6);
  border:1px solid rgba(204,255,0,0.1);white-space:nowrap;
}
.route-arrow{font-size:10px;color:rgba(204,255,0,0.2);margin:0 2px}

@media(max-width:767px){
  .map-page{padding:6px;gap:4px;overflow:hidden}
  .top-bar{padding:4px 0}
  .top-title{font-size:13px}
  .console-frame{border-radius:12px;height:calc(100vh - 12px);display:flex;flex-direction:column;overflow:hidden}
  .screen-area{margin:4px!important;border-radius:8px!important;flex:1 1 0!important;min-height:0!important;overflow:hidden!important;position:relative!important}
  .screen-area #map{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:0!important}
  .bottom-panel{flex-shrink:0;padding:10px 12px 8px}
  .panel-stats{gap:14px;justify-content:center}
  .stat-value{font-size:15px}
  .stat-label{font-size:8px}
  .panel-info{text-align:center;margin-top:4px}
  .panel-info-title{font-size:10px}
  .panel-info-sub{font-size:9px}
  .detail-panel{
    max-height:40vh;overflow-y:auto;
    padding:14px 14px 10px;
    border-radius:12px 12px 0 0;
  }
  .detail-header{flex-wrap:wrap;gap:8px;margin-bottom:8px}
  .detail-name{font-size:15px}
  .detail-row{flex-direction:column;gap:8px}
  .detail-col{flex:none}
  .detail-route-list{gap:4px}
  .route-node{font-size:9px;padding:2px 6px}
  .route-arrow{font-size:9px;margin:0 1px}
  .cookie-marker{width:28px;height:28px;font-size:12px}
  .pass-count{min-width:16px;height:16px;font-size:8px;top:-4px;right:-6px}
  .cookie-label-id{font-size:9px}
  .cookie-label-code{font-size:7px}
  .cookie-label-city{font-size:6px}
}
`}} />
      </head>
      <body>
        <div className="map-page">
          {/* Top Bar */}
          <div className="top-bar">
            <a href="/" className="back-btn">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              BACK
            </a>
            <span className="top-title">COOKIE NETWORK</span>
            <div className="top-status">
              <div className="status-dot" />
              <span className="status-text">LIVE</span>
            </div>
          </div>

          {/* Console Frame */}
          <div className="console-frame">
            <div className="scanlines" />
            <div className="screen-area">
              <div id="map" />
              {/* Detail Panel */}
              <div className="detail-panel" id="detailPanel">
                <button className="detail-close" id="detailClose">×</button>
                <div className="detail-header">
                  <span className="detail-emoji" id="detailEmoji">🍪</span>
                  <div>
                    <div className="detail-id" id="detailId">#001</div>
                    <div className="detail-name" id="detailName">WHISPER</div>
                  </div>
                  <span className="detail-badge" id="detailBadge">Enabled</span>
                </div>
                <div className="detail-row">
                  <div className="detail-col">
                    <div className="detail-label">FIRST CHECK-IN</div>
                    <div className="detail-value" id="detailCode">WHISPER</div>
                  </div>
                  <div className="detail-col">
                    <div className="detail-label">COORDINATES</div>
                    <div className="detail-value" id="detailCoords">35.68°N, 139.69°E</div>
                  </div>
                  <div className="detail-col">
                    <div className="detail-label">PASSED THROUGH</div>
                    <div className="detail-value" id="detailPasses">3 times</div>
                  </div>
                </div>
                <div className="detail-route">
                  <div className="detail-route-title">ROUTE PATH</div>
                  <div className="detail-route-list" id="detailRoute"></div>
                </div>
              </div>
            </div>

            {/* Bottom Stats */}
            <div className="bottom-panel">
              <div className="panel-stats">
                <div className="stat-item">
                  <div className="stat-value" id="statActive">6</div>
                  <div className="stat-label">ACTIVE</div>
                </div>
                <div className="panel-divider" />
                <div className="stat-item">
                  <div className="stat-value" id="statTotal">20</div>
                  <div className="stat-label">TOTAL</div>
                </div>
                <div className="panel-divider" />
                <div className="stat-item">
                  <div className="stat-value" id="statPasses">47</div>
                  <div className="stat-label">PASSES</div>
                </div>
                <div className="panel-divider" />
                <div className="stat-item">
                  <div className="stat-value" id="statCountries">18</div>
                  <div className="stat-label">COUNTRIES</div>
                </div>
              </div>
              <div className="panel-info">
                <div className="panel-info-title">FORTUNE COOKIES GLOBAL RELAY</div>
                <div className="panel-info-sub">Zero registration · 100% anonymous</div>
              </div>
            </div>
          </div>
        </div>

        <script dangerouslySetInnerHTML={{ __html: `
(function(){
  /* ===== DATA ===== */
  var cookies = [
    {id:'001',name:'SEOUL',code:'WHISPER',lat:37.57,lng:126.98,enabled:true,passes:8,route:['SEOUL','BEIJING','SHENZHEN','HONG KONG']},
    {id:'002',name:'NEW YORK',code:'PROMISE',lat:40.71,lng:-74.01,enabled:false,passes:0,route:[]},
    {id:'003',name:'LONDON',code:'WONDER',lat:51.51,lng:-0.13,enabled:true,passes:12,route:['LONDON','PARIS','BERLIN','LONDON','MOSCOW']},
    {id:'004',name:'PARIS',code:'REUNION',lat:48.86,lng:2.35,enabled:true,passes:6,route:['PARIS','LONDON','BARCELONA','PARIS']},
    {id:'005',name:'SYDNEY',code:'BLESSING',lat:-33.87,lng:151.21,enabled:false,passes:0,route:[]},
    {id:'006',name:'SEOUL',code:'KINDNESS',lat:37.57,lng:126.98,enabled:true,passes:5,route:['SEOUL','TOKYO','BEIJING','SEOUL']},
    {id:'007',name:'HONG KONG',code:'WARMTH',lat:22.32,lng:114.17,enabled:true,passes:9,route:['HONG KONG','SINGAPORE','BANGKOK','HONG KONG','TOKYO']},
    {id:'008',name:'SINGAPORE',code:'COMFORT',lat:1.35,lng:103.82,enabled:false,passes:0,route:[]},
    {id:'009',name:'MOSCOW',code:'ECHO',lat:55.76,lng:37.62,enabled:true,passes:3,route:['MOSCOW','BERLIN','MOSCOW']},
    {id:'010',name:'SAO PAULO',code:'DRIFT',lat:-23.55,lng:-46.63,enabled:true,passes:4,route:['SAO PAULO','BUENOS AIRES','SAO PAULO']},
    {id:'011',name:'DUBAI',code:'GLOW',lat:25.20,lng:55.27,enabled:true,passes:7,route:['DUBAI','MUMBAI','DELHI','DUBAI','BANGKOK']},
    {id:'012',name:'BANGKOK',code:'PULSE',lat:13.76,lng:100.50,enabled:true,passes:6,route:['BANGKOK','KUALA LUMPUR','SINGAPORE','BANGKOK']},
    {id:'013',name:'BEIJING',code:'SPARK',lat:39.90,lng:116.40,enabled:true,passes:4,route:['BEIJING','SEOUL','TOKYO','BEIJING']},
    {id:'014',name:'LOS ANGELES',code:'TIDE',lat:34.05,lng:-118.24,enabled:false,passes:0,route:[]},
    {id:'015',name:'BARCELONA',code:'HAZE',lat:41.39,lng:2.17,enabled:true,passes:5,route:['BARCELONA','PARIS','MADRID','BARCELONA']},
    {id:'016',name:'BERLIN',code:'RISE',lat:52.52,lng:13.41,enabled:true,passes:3,route:['BERLIN','PARIS','LONDON','BERLIN']},
    {id:'017',name:'BUENOS AIRES',code:'WAVE',lat:-34.60,lng:-58.38,enabled:true,passes:2,route:['BUENOS AIRES','SAO PAULO','BUENOS AIRES']},
    {id:'018',name:'MEXICO CITY',code:'FLUX',lat:19.43,lng:-99.13,enabled:true,passes:3,route:['MEXICO CITY','LOS ANGELES','MEXICO CITY']},
    {id:'019',name:'DELHI',code:'MIST',lat:28.61,lng:77.21,enabled:true,passes:4,route:['DELHI','MUMBAI','BANGKOK','DELHI']},
    {id:'020',name:'KUALA LUMPUR',code:'NOVA',lat:3.14,lng:101.69,enabled:true,passes:5,route:['KUALA LUMPUR','SINGAPORE','BANGKOK','KUALA LUMPUR']}
  ];

  var cityCoords = {};
  cookies.forEach(function(c){ cityCoords[c.name] = [c.lat, c.lng]; });
  cityCoords['SHENZHEN'] = [22.54,114.06];

  /* ===== MAP ===== */
  var map = L.map('map',{
    center:[36.06,103.83],zoom:4,minZoom:4,maxZoom:8,
    zoomControl:false,attributionControl:false,
    worldCopyJump:false,
    maxBounds:[[-85,-180],[85,191]],
    maxBoundsViscosity:1.0
  });
  L.control.zoom({position:'bottomright'}).addTo(map);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',{
    subdomains:'abcd',maxZoom:19
  }).addTo(map);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png',{
    subdomains:'abcd',maxZoom:19,opacity:0.4
  }).addTo(map);

  /* ===== MARKERS ===== */

  var markers = {};
  var selectedCookie = null;

  cookies.forEach(function(c){
    var labelHtml = '<div class="cookie-label"><div class="cookie-label-id">#'+c.id+'</div><div class="cookie-label-code">'+c.code+'</div><div class="cookie-label-city">'+c.name+'</div></div>';
    var iconHtml = '<div class="cookie-marker-wrap"><div class="cookie-marker'+(c.enabled?' active':'')+'"><span>\ud83c\udf6a</span>'+(c.passes>0?'<div class="pass-count">'+c.passes+'</div>':'')+'</div>'+labelHtml+'</div>';
    var divIcon = L.divIcon({
      className:'',
      html:iconHtml,
      iconSize:[80,48],iconAnchor:[40,16]
    });
    var marker = L.marker([c.lat,c.lng],{icon:divIcon}).addTo(map);

    marker.on('click',function(){
      selectedCookie = c;
      showDetail(c);
    });
    markers[c.id] = marker;
  });

  /* ===== ANIMATED ROUTES ===== */
  function createFlowLine(fromName, toName, color){
    var from = cityCoords[fromName];
    var to = cityCoords[toName];
    if(!from || !to) return null;

    var midLat = (from[0]+to[0])/2 + Math.abs(from[1]-to[1])*0.1;
    var midLng = (from[1]+to[1])/2;

    var pts = [];
    for(var i=0;i<=40;i++){
      var t = i/40;
      var lat = (1-t)*(1-t)*from[0] + 2*(1-t)*t*midLat + t*t*to[0];
      var lng = (1-t)*(1-t)*from[1] + 2*(1-t)*t*midLng + t*t*to[1];
      pts.push([lat,lng]);
    }

    var line = L.polyline(pts,{
      color: color || '#CCFF00',
      weight:2,
      opacity:0.35,
      className:'route-flow'
    }).addTo(map);

    return line;
  }

  /* ===== ROUTE MANAGEMENT ===== */
  var routeLayer = L.layerGroup().addTo(map);
  var waypointMarkers = [];
  var activeRouteCookie = null;

  function showCookieRoute(c){
    if(!c || c.route.length < 2) return;
    activeRouteCookie = c;
    routeLayer.clearLayers();
    waypointMarkers.forEach(function(m){ map.removeLayer(m); });
    waypointMarkers = [];

    Object.keys(markers).forEach(function(id){
      var el = markers[id].getElement();
      if(el){
        if(id === c.id){
          el.style.filter = 'none';
          el.style.opacity = '1';
        } else {
          el.style.filter = 'grayscale(1) brightness(0.3)';
          el.style.opacity = '0.35';
        }
      }
    });

    var fullPoints = [];
    c.route.forEach(function(cityName){
      var coords = cityCoords[cityName];
      if(coords) fullPoints.push(coords);
    });

    if(fullPoints.length < 2) return;

    var allSegments = [];
    for(var i=0;i<fullPoints.length-1;i++){
      var from = fullPoints[i];
      var to = fullPoints[i+1];
      var midLat = (from[0]+to[0])/2 + Math.abs(from[1]-to[1])*0.1;
      var midLng = (from[1]+to[1])/2;
      var pts = [];
      for(var j=0;j<=40;j++){
        var t = j/40;
        var lat = (1-t)*(1-t)*from[0] + 2*(1-t)*t*midLat + t*t*to[0];
        var lng = (1-t)*(1-t)*from[1] + 2*(1-t)*t*midLng + t*t*to[1];
        pts.push([lat,lng]);
      }
      allSegments.push(pts);
    }

    var flatPts = [];
    allSegments.forEach(function(seg){
      seg.forEach(function(p){ flatPts.push(p); });
    });

    var animLine = L.polyline(flatPts,{
      color:'#CCFF00',weight:2,opacity:0.35,
      className:'route-flow'
    }).addTo(routeLayer);

    var startIcon = L.divIcon({
      className:'',
      html:'<div class="route-point route-point-start"></div><div class="route-label route-label-start">START</div>',
      iconSize:[14,14],iconAnchor:[7,7]
    });
    var endIcon = L.divIcon({
      className:'',
      html:'<div class="route-point route-point-end"></div><div class="route-label route-label-end">END</div>',
      iconSize:[14,14],iconAnchor:[7,7]
    });
    var wpIcon = L.divIcon({
      className:'',
      html:'<div class="route-point route-point-wp"></div>',
      iconSize:[10,10],iconAnchor:[5,5]
    });

    var startM = L.marker(fullPoints[0],{icon:startIcon}).addTo(map);
    waypointMarkers.push(startM);

    for(var m=1;m<fullPoints.length-1;m++){
      var wpM = L.marker(fullPoints[m],{icon:wpIcon}).addTo(map);
      waypointMarkers.push(wpM);
    }

    var endM = L.marker(fullPoints[fullPoints.length-1],{icon:endIcon}).addTo(map);
    waypointMarkers.push(endM);

    if(fullPoints.length >= 2){
      var bounds = L.latLngBounds(fullPoints);
      map.fitBounds(bounds,{padding:[80,80],maxZoom:6,duration:1.2});
    }
  }

  function hideCookieRoute(){
    activeRouteCookie = null;
    routeLayer.clearLayers();
    waypointMarkers.forEach(function(m){ map.removeLayer(m); });
    waypointMarkers = [];

    Object.keys(markers).forEach(function(id){
      var el = markers[id].getElement();
      if(el){
        el.style.filter = '';
        el.style.opacity = '';
      }
    });

    map.flyTo([36.06,103.83],4,{duration:1.2});
  }

  /* ===== DETAIL PANEL ===== */
  var panel = document.getElementById('detailPanel');
  var closeBtn = document.getElementById('detailClose');

  function showDetail(c){
    document.getElementById('detailEmoji').textContent = '🍪';
    document.getElementById('detailId').textContent = '#'+c.id;
    document.getElementById('detailName').textContent = c.code;
    document.getElementById('detailCode').textContent = c.name;
    document.getElementById('detailCoords').textContent = c.lat.toFixed(2)+(c.lat>=0?'°N':'°S')+', '+Math.abs(c.lng).toFixed(2)+(c.lng>=0?'°E':'°W');
    document.getElementById('detailPasses').textContent = c.passes+' times';

    var badge = document.getElementById('detailBadge');
    badge.textContent = c.enabled?'ENABLED':'DISABLED';
    badge.className = 'detail-badge'+(c.enabled?'':' disabled');

    var routeHtml = '';
    if(c.route.length > 0){
      c.route.forEach(function(r,i){
        routeHtml += '<span class="route-node">'+r+'</span>';
        if(i < c.route.length-1) routeHtml += '<span class="route-arrow">→</span>';
      });
    } else {
      routeHtml = '<span style="font-size:10px;color:rgba(255,255,255,0.3)">No relay data yet</span>';
    }
    document.getElementById('detailRoute').innerHTML = routeHtml;

    panel.classList.add('open');
    showCookieRoute(c);
  }

  closeBtn.addEventListener('click',function(){
    panel.classList.remove('open');
    hideCookieRoute();
    selectedCookie = null;
  });

  map.on('click',function(e){
    if(!selectedCookie) return;
    panel.classList.remove('open');
    hideCookieRoute();
    selectedCookie = null;
  });

  /* ===== STATS ===== */
  var activeCount = cookies.filter(function(c){return c.enabled}).length;
  var totalPasses = cookies.reduce(function(sum,c){return sum+c.passes},0);
  var countries = new Set(cookies.map(function(c){return c.name})).size;
  document.getElementById('statActive').textContent = activeCount;
  document.getElementById('statTotal').textContent = cookies.length;
  document.getElementById('statPasses').textContent = totalPasses;
  document.getElementById('statCountries').textContent = countries;
})();
`}} />
      </body>
    </html>
  );
};

const Page = MapPage;
export { Page };
export default Page;
