/* Monthly Ethiopian dates, not Gregorian dates or annual feast dates.
 * Factual names normalized from parish reference lists; these are selected
 * commemorations for each day, not an exhaustive transcription of the Senkessar.
 * Pagume requires its own day-specific collection and is intentionally excluded.
 */
(() => {
  'use strict';
  const sources = {
    monthlyToronto: {
      title: 'Monthly feasts · St. Mary Cathedral, Toronto',
      url: 'https://stmaryeotctoronto.com/liturgical-calendar-feasts'
    },
    monthlyParish: {
      title: 'Monthly festivals · EOTC parish reference (PDF)',
      url: 'https://www.eotcja.org/_files/ugd/9eb129_9f3b52fecbcb4e35a2b5b156b9ae9595.pdf'
    }
  };
  // day, principal name, short grid label, Amharic name, additional names, sources
  const rows = [
    [1, 'Lideta · Nativity of Saint Mary', 'Lideta', 'ልደታ ለማርያም', ['Elijah the Prophet', 'Raguel the Archangel'], ['monthlyToronto', 'monthlyParish']],
    [2, 'Saint Thaddeus', 'Thaddeus', 'ቅዱስ ታዴዎስ', ['Job the Righteous'], ['monthlyToronto', 'monthlyParish']],
    [3, 'Ba’eta · Presentation of Saint Mary', 'Ba’eta Mariam', 'በዓታ ለማርያም', ['Phanuel the Archangel', 'Abune Zena Markos'], ['monthlyToronto', 'monthlyParish']],
    [4, 'Saint John the Apostle', 'Saint John', 'ቅዱስ ዮሐንስ', ['Saint Andrew the Apostle'], ['monthlyToronto', 'monthlyParish']],
    [5, 'Abune Gebre Menfes Kidus · Abo', 'Abo', 'አቡነ ገብረ መንፈስ ቅዱስ', ['Saints Peter and Paul'], ['monthlyToronto', 'monthlyParish']],
    [6, 'Our Lady of Qusquam', 'Qusquam', 'ቁስቋም ማርያም', ['The Circumcision of Our Lord'], ['monthlyToronto', 'monthlyParish']],
    [7, 'The Holy Trinity', 'Holy Trinity', 'ቅድስት ሥላሴ', ['Saint Athanasius', 'Saint Dioscorus'], ['monthlyToronto', 'monthlyParish']],
    [8, 'Abune Kiros', 'Abune Kiros', 'አቡነ ኪሮስ', ['Moses the Prophet'], ['monthlyToronto', 'monthlyParish']],
    [9, 'The 318 Fathers of Nicaea', 'Fathers of Nicaea', '፫፻፲፰ ሊቃውንት', ['Samuel the Prophet'], ['monthlyParish']],
    [10, 'The Holy Cross · Kidus Meskel', 'Holy Cross', 'ቅዱስ መስቀል', ['Saint James, son of Alphaeus'], ['monthlyToronto', 'monthlyParish']],
    [11, 'Saints Hanna and Joachim', 'Hanna & Joachim', 'ቅድስት ሐና ወኢያቄም', ['Saint Fasilides'], ['monthlyToronto', 'monthlyParish']],
    [12, 'Saint Michael the Archangel', 'Saint Michael', 'ቅዱስ ሚካኤል', ['Saint Lalibela'], ['monthlyToronto', 'monthlyParish']],
    [13, 'God the Father · Egziabher Ab', 'Egziabher Ab', 'እግዚአብሔር አብ', ['Saint Raphael the Archangel'], ['monthlyToronto', 'monthlyParish']],
    [14, 'Abune Aregawi', 'Abune Aregawi', 'አቡነ አረጋዊ', ['Saint Gebre Kristos'], ['monthlyToronto', 'monthlyParish']],
    [15, 'Saints Kirkos and Iyalota', 'Kirkos & Iyalota', 'ቅዱስ ቂርቆስ ወኢየሉጣ', ['Saint Ephrem the Syrian'], ['monthlyToronto', 'monthlyParish']],
    [16, 'Kidane Mehret · Covenant of Mercy', 'Kidane Mehret', 'ኪዳነ ምሕረት', ['Saint Elizabeth, mother of John the Baptist'], ['monthlyToronto', 'monthlyParish']],
    [17, 'Saint Stephen · Estifanos', 'Saint Stephen', 'ቅዱስ እስጢፋኖስ', ['Abune Gerima'], ['monthlyToronto', 'monthlyParish']],
    [18, 'Abune Ewostatewos', 'Ewostatewos', 'አቡነ ኤዎስጣቴዎስ', ['Saint Philip the Apostle'], ['monthlyToronto', 'monthlyParish']],
    [19, 'Saint Gabriel the Archangel', 'Saint Gabriel', 'ቅዱስ ገብርኤል', [], ['monthlyToronto', 'monthlyParish']],
    [20, 'Elisha the Prophet', 'Elisha', 'ቅዱስ ኤልሳዕ', ['Saint John the Short', 'Saint Kaleb'], ['monthlyParish']],
    [21, 'The Holy Virgin Mary, Mother of God', 'Saint Mary', 'ቅድስት ማርያም', ['Joel the Prophet'], ['monthlyToronto', 'monthlyParish']],
    [22, 'Saint Uriel the Archangel', 'Saint Uriel', 'ቅዱስ ዑራኤል', ['Saint Deqsius', 'Saint Luke the Evangelist'], ['monthlyParish', 'monthlyToronto']],
    [23, 'Saint George · Giorgis', 'Saint George', 'ቅዱስ ጊዮርጊስ', ['David the Prophet', 'Daniel the Prophet'], ['monthlyToronto', 'monthlyParish']],
    [24, 'Abune Tekle Haymanot', 'Tekle Haymanot', 'አቡነ ተክለ ሃይማኖት', ['The 24 Heavenly Priests'], ['monthlyToronto', 'monthlyParish']],
    [25, 'Saint Mercurius · Merkorios', 'Saint Mercurius', 'ቅዱስ መርቆሬዎስ', ['Jonah the Prophet'], ['monthlyToronto', 'monthlyParish']],
    [26, 'Saint Joseph, Guardian of the Virgin', 'Saint Joseph', 'ቅዱስ ዮሴፍ', ['Saint Thomas the Apostle', 'Abune Selama'], ['monthlyParish', 'monthlyToronto']],
    [27, 'Medhane Alem · Saviour of the World', 'Medhane Alem', 'መድኃኔዓለም', ['The Crucifixion of Our Lord'], ['monthlyToronto', 'monthlyParish']],
    [28, 'Emmanuel · Amanuel', 'Emmanuel', 'አማኑኤል', ['Abraham, Isaac, and Jacob', 'Saint Constantine'], ['monthlyToronto', 'monthlyParish']],
    [29, 'Bale Wold · Feast of God the Son', 'Bale Wold', 'በዓለ ወልድ', ['Nativity of Our Lord'], ['monthlyToronto', 'monthlyParish']],
    [30, 'Saint Mark the Evangelist', 'Saint Mark', 'ቅዱስ ማርቆስ', ['Saint John the Baptist'], ['monthlyToronto', 'monthlyParish']]
  ];
  const monthly = Object.freeze(Object.fromEntries(rows.map(([day, title, shortTitle, amharic, others, sourceKeys]) => [day, Object.freeze({day, title, shortTitle, amharic, others:Object.freeze(others), sources:Object.freeze(sourceKeys), type:'Monthly commemoration'})])));
  function forEthiopianDate(month, day) {
    if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(day)) return null;
    return monthly[day] || null;
  }
  globalThis.TewahedoObservances = Object.freeze({monthly, sources:Object.freeze(sources), forEthiopianDate});
})();
