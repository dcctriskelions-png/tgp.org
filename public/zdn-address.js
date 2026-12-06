/* COMPLETE ADDRESS in three easy steps (used by register.html and member-form.html, new and edit):
     1. PROVINCE: ZAMBOANGA DEL NORTE  or  LIVING OUTSIDE THE PROVINCE (opens a blank text box)
     2. CITY / MUNICIPALITY: unlocks after choosing Zamboanga del Norte (25 municipalities and 2 cities)
     3. BARANGAY: unlocks after choosing the city / municipality and lists only the barangays of that place (691 in all, PSA 2020)
   Saved text: GALAS, CITY OF DIPOLOG, ZAMBOANGA DEL NORTE   (or whatever is typed for outside the province).
   Needs: #addrProv  #addrMun  #addrBgy  #addrOutside  in the page. */
(function (w) {
  var PROV = 'ZAMBOANGA DEL NORTE', OUT = 'OUTSIDE';
  var DATA = [["BALIGUIAN", "Alegria|Diangas|Diculom|Guimotan|Kauswagan|Kilalaban|Linay|Lumay|Malinao|Mamad|Mamawan|Milidan|Nonoyan|Poblacion|San Jose|Tamao|Tan-awan"], ["CITY OF DAPITAN", "Aliguay|Antipolo|Aseniero|Ba-ao|Bagting|Banbanan|Banonong|Barcelona|Baylimango|Burgos|Canlucani|Carang|Cawa-cawa|Dampalan|Daro|Dawo|Diwa-an|Guimputlan|Hilltop|Ilaya|Kauswagan|Larayan|Linabo|Liyang|Maria Cristina|Maria Uray|Masidlakon|Matagobtob Poblacion|Napo|Opao|Oro|Owaon|Oyan|Polo|Potol|Potungan|San Francisco|San Nicolas|San Pedro|San Vicente|Santa Cruz|Santo Niño|Selinog|Sicayab-Bucana|Sigayan|Sinonoc|Sulangon|Tag-ulo|Taguilon|Tamion"], ["CITY OF DIPOLOG", "Barra|Biasong|Central|Cogon|Dicayas|Diwan|Estaca|Galas|Gulayon|Lugdungan|Minaog|Miputak|Olingan|Punta|San Jose|Sangkol|Santa Filomena|Santa Isabel|Sicayab|Sinaman|Turno"], ["GODOD", "Baluno|Banuangan|Bunawan|Dilucot|Dipopor|Guisapong|Limbonga|Lomogom|Mauswagon|Miampic|Poblacion|Raba|Rambon|San Pedro|Sarawagan|Sianan|Sioran"], ["GUTALAC", "Bacong|Bagong Silang|Banganon|Bayanihan|Buenavista|Canupong|Cocob|Datagan|Imelda|Immaculada Concepcion|La Libertad|Loay|Lower Lux|Lux|Malian|Mamawan|Map|Matunoy|New Dapitan|Panganuran|Pitawe|Pitogo|Poblacion|Salvador|San Isidro|San Juan|San Roque|San Vicente|Santo Niño|Sas|Sibalic|Tipan|Upper Gutalac"], ["JOSE DALMAN", "Balatakan|Bitoon|Dinasan|Ilihan|Labakid|Lipay|Litalip|Lopero|Lumanping|Madalag|Manawan|Marupay|Poblacion|Sigamok|Siparok|Tabon|Tamarok|Tamil"], ["KALAWIT", "Batayan|Botong|Concepcion|Daniel Maing|Fatima|Gatas|Kalawit|Marcelo|New Calamba|Palalian|Paraiso|Pianon|San Jose|Tugop"], ["KATIPUNAN", "Balok|Barangay Dos|Barangay Uno|Basagan|Biniray|Bulawan|Carupay|Daanglungsod|Dabiak|Dr. Jose Rizal|Fimagas|Loyuran|Malasay|Malugas|Matam|Mias|Miatan|Nanginan|New Tambo|Patik|San Antonio|San Vicente|Sanao|Santo Niño|Seres|Seroan|Singatong|Sinuyak|Sitog|Tuburan"], ["LA LIBERTAD", "El Paraiso|La Union|La Victoria|Mauswagon|Mercedes|New Argao|New Bataan|New Carcar|Poblacion|San Jose|Santa Catalina|Santa Cruz|Singaran"], ["LABASON", "Antonino|Balas|Bobongan|Dansalan|Gabu|Gil Sanchez|Imelda|Immaculada|Kipit|La Union|Lapatan|Lawagan|Lawigan|Lopoc|Malintuboan|New Salvacion|Osukan|Patawag|San Isidro|Ubay"], ["LEON B. POSTIGO (BACUNGAN)", "Bacungan|Bogabongan|Delusom|Mangop|Manil|Mawal|Midatag|Morob|Nasibac|Rizon|Santa Maria|Sipacong|Talinga|Tinaplan|Tiniguiban|Tinuyop|Tiogan|Titik"], ["LILOY", "Banigan|Baybay|Cabangcalan|Canaan|Candelaria|Causwagan|Communal|Compra|Dela Paz|El Paraiso|Fatima|Ganase|Goaw|Goin|Kayok|La Libertad|Lamao|Mabuhay|Maigang|Malila|Mauswagon|New Bethlehem|Overview|Panabang|Patawag|Punta|San Francisco|San Isidro|San Miguel|San Roque|Santa Cruz|Santo Niño|Silucap|Tapican|Timan|Villa Calixto Sudiacal|Villa M. Tejero"], ["MANUKAN", "Dipane|Disakan|Don Jose Aguirre|East Poblacion|Gupot|Libuton|Linay|Lingatongan|Lupasang|Mate|Meses|Palaranan|Pangandao|Patagan|Poblacion|Punta Blanca|Saluyong|San Antonio|Serongan|Suisayan|Upper Disakan|Villaramos"], ["MUTIA", "Alvenda|Buenasuerte|Diland|Diolen|Head Tipan|New Casul|New Siquijor|Newland|Paso Rio|Poblacion|San Miguel|Santo Tomas|Tinglan|Totongon|Tubac|Unidos"], ["PIÑAN", "Adante|Bacuyong|Bagong Silang|Calican|Del Pilar|Desin|Dilawa|Dionum|Lapu-lapu|Lower Gumay|Luzvilla|Poblacion North|Poblacion South|Santa Fe|Segabe|Sikitan|Silano|Teresita|Tinaytayan|Ubay|Upper Gumay|Villarico"], ["POLANCO", "Anastacio|Bandera|Bethlehem|Dangi|Dansullan|De Venta Perla|Guinles|Isis|Labrador|Lapayanbaja|Letapan|Linabo|Lingasad|Macleodes|Magangon|Maligaya|Milad|New Lebangon|New Sicayab|Obay|Pian|Poblacion North|Poblacion South|San Antonio|San Miguel|San Pedro|Santo Niño|Sianib|Silawe|Villahermosa"], ["PRESIDENT MANUEL A. ROXAS", "Balubo|Banbanan|Canibongan|Capase|Cape|Denoman|Dohinob|Galokso|Gubat|Irasan|Labakid|Langatian|Lipakan|Marupay|Moliton|Nabilid|Panampalay|Pangologon|Piao|Piñalan|Piñamar|Pongolan|Salisig|Sebod|Sibatog|Situbo|Tanayan|Tantingon|Upper Irasan|Upper Minang|Villahermoso"], ["RIZAL", "Balubohan|Birayan|Damasing|East Poblacion|La Esperanza|Mabuhay|Mabunao|Mitimos|Nangca|Nangcaan|Napilan|Nasipang|New Dapitan|Nilabo|North Mapang|Rizalina|San Roque|Sebaca|Sipaon|South Mapang|Tolon|West Poblacion"], ["SALUG", "Bacong|Balakan|Binoni|Calucap|Canawan|Caracol|Danao|Dinoan|Dipolod|Fatima|Ipilan|Lanawan|Liguac|Lipakan|Mucas|Pacuhan|Poblacion|Poblacion East|Pukay|Ramon Magsaysay|Santo Niño|Tambalang|Tapalan"], ["SERGIO OSMEÑA SR.", "Antonino|Bagong Baguio|Bagumbayan|Biayon|Buenavista|Dampalan|Danao|Don Eleno|Kauswagan|Labiray|Liwanag|Mabuhay|Macalibre|Mahayahay|Marapong|Nazareth|Nebo|New Rizal|New Tangub|Nuevavista|Pedagan|Penacio|Poblacion Alto|Poblacion Bajo|Princesa Freshia|Princesa Lamaya|San Antonio|San Francisco|San Isidro|San Jose|San Juan|Sinaad|Sinai|Situbo|Tinago|Tinindugan|Tuburan|Venus|Wilben"], ["SIAYAN", "Balok|Balunokan|Datagan|Denoyan|Diongan|Domogok|Dumpilas|Gonayen|Guibo|Gunyan|Litolet|Macasing|Mangilay|Moyo|Muñoz|Pange|Paranglumba|Polayo|Sayaw|Seriac|Siayan Proper|Suguilon"], ["SIBUCO", "Anongan|Basak|Bongalao|Cabbunan|Cawit-cawit|Culaguan|Cusipan|Dinulan|Jatian|Kamarangan|Lakiki|Lambagoan|Limpapa|Lingayon|Lintangan|Litawan|Lunday|Malayal|Mantivo|Nala|Panganuran|Pangian|Paniran|Pasilnahut|Poblacion|Puliran|Santo Niño|Tangarak"], ["SIBUTAD", "Bagacay|Calilic|Calube|Delapa|Kanim|Libay|Magsaysay|Marapong|Minlasag|Oyan|Panganuran|Poblacion|Sawang|Sibuloc|Sinipay|Sipaloc"], ["SINDANGAN", "Bago|Balok|Bantayan|Bato|Benigno Aquino Jr.|Binuangan|Bitoon|Bucana|Calatunan|Caluan|Calubian|Dagohoy|Dapaon|Datagan|Datu Tangkilan|Dicoyong|Disud|Don Ricardo Macias|Doña Josefa|Dumalogdog|Fatima|Gampis|Goleo|Imelda|Inuman|Joaquin Macias|La Concepcion|La Roche San Miguel|Labakid|Lagag|Lapero|Lawis|Magsaysay|Mandih|Maras|Mawal|Misok|Motibot|Nato|Nipaan|Pangalalan|Piao|Poblacion|Santo Niño|Santo Rosario|Siare|Talinga|Tigbao|Tinaplan|Titik|Upper Inuman|Upper Nipaan"], ["SIOCON", "Andres Micubo Jr.|Balagunan|Bucana|Bulacan|Candiz|Datu Sailila|Dionisio Riconalla|Jose P. Brillantes, Sr.|Latabon|Makiang|Malambuhangin|Malipot|Manaol|Mateo Francisco|Matiag|New Lituban|Pangian|Pisawak|Poblacion|S. Cabral|Santa Maria|Siay|Suhaile Arabi|Tabayo|Tagaytay|Tibangao"], ["SIRAWAI", "Balatakan|Balonkan|Balubuan|Bitugan|Bongon|Catuyan|Culasian|Danganon|Doña Cecilia|Guban|Lagundi|Libucon|Lubok|Macuyon|Minanga|Motong|Napulan|Panabutan|Piacan|Pisa Itom|Pisa Puti|Piña|Pugos|Pula Bato|Pulang Lupa|Saint Mary|San Nicolas|San Roque|San Vicente|Sipakit|Sipawa|Sirawai Proper|Talabiga|Tapanayan"], ["TAMPILISAN", "Balacbaan|Banbanan|Barili|Cabong|Camul|Farmington|Galingon|Lawaan|Lumbayao|Malila-t|Molos|New Dapitan|Poblacion|Sandayong|Santo Niño|Situbo|Tilubog|Tininggaan|Tubod|Znac"]];
  var BY = {}; DATA.forEach(function (g) { BY[g[0]] = g[1].split('|'); });
  function el(id) { return document.getElementById(id); }
  function opts(first, list) { return '<option value="">' + first + '</option>' + list.map(function (t) { return '<option value="' + t + '">' + t + '</option>'; }).join(''); }
  function init() {
    var p = el('addrProv'); if (!p || p.getAttribute('data-ready')) return;
    p.innerHTML = '<option value="">-- SELECT PROVINCE --</option><option value="ZDN">' + PROV + '</option><option value="' + OUT + '">LIVING OUTSIDE THE PROVINCE</option>';
    el('addrMun').innerHTML = opts('-- SELECT CITY / MUNICIPALITY --', DATA.map(function (g) { return g[0]; }));
    p.setAttribute('data-ready', '1');
    p.addEventListener('change', function () { el('addrMun').value = ''; sync(); });
    el('addrMun').addEventListener('change', function () { fillBgy(); sync(); });
    sync();
  }
  function fillBgy() {
    var m = el('addrMun').value, b = el('addrBgy');
    b.innerHTML = opts(m ? '-- SELECT BARANGAY --' : '-- SELECT CITY / MUNICIPALITY FIRST --', (BY[m] || []).map(function (x) { return x.toUpperCase(); }));
  }
  function sync() {                                   // each box unlocks only after the one before it is chosen
    var p = el('addrProv'), m = el('addrMun'), b = el('addrBgy'), o = el('addrOutside'); if (!p || !m || !b || !o) return;
    var lk = !!w._addrLocked, zdn = p.value === 'ZDN', out = p.value === OUT;
    if (!zdn) m.value = '';
    if (b.getAttribute('data-for') !== m.value) { fillBgy(); b.setAttribute('data-for', m.value); }
    m.disabled = lk || !zdn; b.disabled = lk || !zdn || !m.value; p.disabled = lk; o.readOnly = lk;
    m.style.display = b.style.display = out ? 'none' : '';
    o.style.display = out ? 'block' : 'none';
    if (!out) o.value = '';
  }
  w.addrInit = init;
  w.addrSync = sync;
  w.addrLock = function (locked) { w._addrLocked = !!locked; sync(); };
  w.addrValue = function () {                         // text to save ('' when nothing complete is chosen)
    var p = el('addrProv'); if (!p) return '';
    if (p.value === OUT) return (el('addrOutside').value || '').replace(/\s+/g, ' ').trim().toUpperCase();
    if (p.value === 'ZDN' && el('addrMun').value && el('addrBgy').value) return el('addrBgy').value + ', ' + el('addrMun').value + ', ' + PROV;
    return '';
  };
  w.addrError = function () {                         // message when the address is started but not finished
    var p = el('addrProv'); if (!p) return '';
    if (p.value === OUT && !(el('addrOutside').value || '').trim()) { el('addrOutside').focus(); return 'PLEASE TYPE YOUR COMPLETE ADDRESS IN THE BOX UNDER LIVING OUTSIDE THE PROVINCE.'; }
    if (p.value === 'ZDN' && !el('addrMun').value) { el('addrMun').focus(); return 'PLEASE SELECT YOUR CITY / MUNICIPALITY.'; }
    if (p.value === 'ZDN' && !el('addrBgy').value) { el('addrBgy').focus(); return 'PLEASE SELECT YOUR BARANGAY.'; }
    return '';
  };
  w.addrSet = function (v) {                          // fill from a saved address (edit mode)
    init();
    var p = el('addrProv'), m = el('addrMun'), b = el('addrBgy'), o = el('addrOutside');
    v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    p.value = ''; m.value = ''; o.value = ''; b.removeAttribute('data-for');
    if (v) {
      var up = v.toUpperCase(), tail = ', ' + PROV, hit = false;
      if (up.slice(-tail.length) === tail) {
        var rest = up.slice(0, -tail.length), i = rest.lastIndexOf(', '), mun = rest.slice(i + 2), bgy = rest.slice(0, i);
        if (i > 0 && BY[mun]) {
          p.value = 'ZDN'; m.value = mun; fillBgy(); b.setAttribute('data-for', mun);
          b.value = bgy; hit = b.value === bgy;
          if (!hit) p.value = '';
        }
      }
      if (!hit) { p.value = OUT; o.value = up; }
    }
    sync();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
