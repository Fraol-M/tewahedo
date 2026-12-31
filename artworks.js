/* Artwork identities and reuse terms were checked against the linked file pages.
 * Images are bundled locally, without crops, recoloring, or generated portraits.
 * Painting origins are explicit: an image in this collection is not necessarily
 * Ethiopian in origin or a depiction of the exact episode commemorated that day.
 */
(() => {
  'use strict';
  const licenses = {
    PD: {name:'Public domain', url:'https://creativecommons.org/publicdomain/mark/1.0/'},
    CC0: {name:'CC0 1.0', url:'https://creativecommons.org/publicdomain/zero/1.0/'},
    BY2: {name:'CC BY 2.0', url:'https://creativecommons.org/licenses/by/2.0/'},
    BY3: {name:'CC BY 3.0', url:'https://creativecommons.org/licenses/by/3.0/'},
    BYSA3: {name:'CC BY-SA 3.0', url:'https://creativecommons.org/licenses/by-sa/3.0/'},
    BYSA4: {name:'CC BY-SA 4.0', url:'https://creativecommons.org/licenses/by-sa/4.0/'}
  };
  // id, Commons filename, displayed subject, origin, attribution, reuse terms
  const rows = [
    ['mary','Ethiopian - Diptych Icon with Saint George, and Mary and the Infant Christ - Walters 3616 - Open.jpg','Saint George and the Virgin with the Christ Child','Ethiopian diptych','Anonymous Ethiopian artist · photograph: Walters Art Museum, 36.16','BYSA3'],
    ['thaddeus','Russian Icon of Apostle Jude Thaddeus, Kizhi.jpg','Saint Jude Thaddeus','Russian icon · 18th century','Unknown artist · Kizhi','PD'],
    ['presentation','Russian - Presentation of the Virgin in the Temple - Walters 372410.jpg','The Presentation of Mary with her parents, Joachim and Anna','Russian icon · 18th century','Unknown artist · Walters Art Museum, 37.2410','PD'],
    ['john','Ethiopian - John the Evangelist - Walters W850153V - Open Reverse.jpg','Saint John the Evangelist','Ethiopian manuscript · around 1540','Anonymous Ethiopian artist · Walters Art Museum, W.850.153V','PD'],
    ['abo','Painting of St. Abbo, Bet Mercurios, Lalibela, Ethiopia (3308088226).jpg','Abune Gebre Menfes Kidus · Saint Abo','Ethiopian church painting · Lalibela','Photograph: A. Davey','BY2'],
    ['trinity','The Holy Trinity (2131692849).jpg','The Holy Trinity','Ethiopian painting · National Museum, Addis Ababa','Photograph: A. Davey','BY2'],
    ['moses','Moses Icon Sinai 13th century detail.jpg','Moses the Prophet','Sinai icon · 13th century','Unknown artist · Saint Catherine’s Monastery, Sinai','PD'],
    ['nicaea','First Council of Nicaea Michael Damaskinos.png','The First Council of Nicaea','Cretan icon · 16th century','Michael Damaskinos','PD'],
    ['cross','The Crucifiction (2427079194).jpg','The Crucifixion of Our Lord','Ethiopian church painting · Debre Berhan Selassie, Gondar','Photograph: A. Davey','BY2'],
    ['michael','Ethiopian - Archangel Michael and the Crossing of the Red Sea - Walters 36131.jpg','Archangel Michael and the Crossing of the Red Sea','Ethiopian church painting · 19th century','Anonymous Ethiopian artist · Walters Art Museum, 36.131','PD'],
    ['aregawi','Addis abeba, cattedrale di san giorgio, interno, dipinto di abuna aregawi e il serpente.jpg','Abune Aregawi and the serpent','Ethiopian church painting · Saint George’s Cathedral, Addis Ababa','Photograph: Sailko','BY3'],
    ['kirkos','QuricusJulietIconLife.jpg','Saints Kirkos and Iyalota, with scenes from their lives','Russian icon · 17th century','Unknown artist','PD'],
    ['covenant','NMAfA-D20020002.jpg','Ethiopian triptych including the Covenant of Mercy','Ethiopian triptych · 17th century','Smithsonian Institution · National Museum of African Art','CC0'],
    ['stephen','Saint Stephen 11cent.jpg','Saint Stephen the Archdeacon','Byzantine icon · 11th century','Photograph: Shakko · source crop: Mladifilozof','BYSA3'],
    ['ewostatewos','Icon Triptych- Ewostatewos and Eight of His Disciples MET DP124866.jpg','Ewostatewos and Eight of His Disciples','Ethiopian icon · late 17th century','The Metropolitan Museum of Art · Louis V. Bell Fund, 2006 · 2006.98','CC0'],
    ['gabriel','Angel with Golden Hair.jpg','Archangel Gabriel · The Angel with Golden Hair','Russian icon · 12th century','Unknown artist · State Russian Museum','PD'],
    ['elisha','Elisha-Eliseus.jpg','Elisha the Prophet','Russian icon · early 18th century','Unknown artist · Kizhi','PD'],
    ['uriel','Icon of Saint Uriel the Archangel.jpg','Saint Uriel the Archangel','Orthodox icon · Wikimedia Commons','Image: Uriel1022','BYSA4'],
    ['tekle','Icon of Saint Tekle Haymanot of Ethiopia.jpg','Abune Tekle Haymanot','Ethiopian icon · Ethiopian church, Jerusalem','Photograph: Maor X','BYSA4'],
    ['mercurius','Byzantine icon St-Mercurius 1295.jpg','Saint Mercurius','Byzantine fresco · Ohrid, 1295','Unknown artist','PD'],
    ['joseph','Saint Joseph (18th Century).jpg','Saint Joseph with the Christ Child','Levantine icon · 18th century','Isaac Nicolas Al-Qudsi · reproduction: Michel Bakni','BYSA4'],
    ['mark','Ethiopian - Leaf from Gunda Gunde Gospels - Walters W85060V - Open Reverse.jpg','Saint Mark the Evangelist','Ethiopian manuscript · 16th century','Anonymous Ethiopian artist · Walters Art Museum, W.850.60V','PD']
  ];
  const collection = Object.freeze(Object.fromEntries(rows.map(([id,file,title,origin,credit,license]) => [id,Object.freeze({
    id,file,title,origin,credit,license:licenses[license],
    src:`assets/saints/${id}.${file.endsWith('.png') ? 'png' : 'jpg'}`,
    sourceUrl:`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ','_'))}`,
    changes:'Displayed without further cropping or color changes.'
  })])));
  // A related artwork is labelled as such; a shared Marian icon is not presented
  // as a literal depiction of the Nativity, Presentation, or Qusquam episode.
  const dayImages = Object.freeze({
    1:['mary','Marian artwork'],
    2:['thaddeus','Saint remembered today'],
    3:['presentation','Feast artwork'],
    4:['john','Saint remembered today'],
    5:['abo','Saint remembered today'],
    6:['mary','Marian artwork'],
    7:['trinity','Devotional artwork'],
    8:['moses','Also remembered today'],
    9:['nicaea','Council artwork'],
    10:['cross','Artwork of the Holy Cross'],
    11:['presentation','Joachim and Anna with Mary'],
    12:['michael','Archangel remembered today'],
    13:['trinity','Related artwork · The Holy Trinity'],
    14:['aregawi','Saint remembered today'],
    15:['kirkos','Saints remembered today'],
    16:['covenant','Feast artwork'],
    17:['stephen','Saint remembered today'],
    18:['ewostatewos','Saint remembered today'],
    19:['gabriel','Archangel remembered today'],
    20:['elisha','Prophet remembered today'],
    21:['mary','Marian artwork'],
    22:['uriel','Archangel remembered today'],
    23:['mary','Saint George with Mary and Christ'],
    24:['tekle','Saint remembered today'],
    25:['mercurius','Saint remembered today'],
    26:['joseph','Saint remembered today'],
    27:['cross','Devotional artwork'],
    28:['mary','Related artwork · The Christ Child'],
    29:['mary','Related artwork · The Christ Child'],
    30:['mark','Saint remembered today']
  });
  function forEthiopianDate(month,day) {
    if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(day) || !dayImages[day]) return null;
    const [id,relationship] = dayImages[day];
    return {...collection[id],relationship};
  }
  globalThis.TewahedoArtworks = Object.freeze({collection,forEthiopianDate});
})();
