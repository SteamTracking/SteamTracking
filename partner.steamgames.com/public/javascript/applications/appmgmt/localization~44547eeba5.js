/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~c0bc1e08f9.js";
import { lt as t } from "./chunk~31ad425656.js";
var n = { DefaultFancyTable: `_9B0qMqxa5jA-`, NoColumnBorders: `CFDvy9hAlHM-` },
  r = {};
((r.arabic = () =>
  t(() => import(`./chunk~31400681d6.js`), [], import.meta.url)),
  (r.brazilian = () =>
    t(() => import(`./chunk~b18e8f8364.js`), [], import.meta.url)),
  (r.bulgarian = () =>
    t(() => import(`./chunk~158e70ef8c.js`), [], import.meta.url)),
  (r.czech = () =>
    t(() => import(`./chunk~fd8035d5d3.js`), [], import.meta.url)),
  (r.danish = () =>
    t(() => import(`./chunk~1683ec39b1.js`), [], import.meta.url)),
  (r.dutch = () =>
    t(() => import(`./chunk~9b568303d6.js`), [], import.meta.url)),
  (r.english = () =>
    t(() => import(`./chunk~a29b3f99c4.js`), [], import.meta.url)),
  (r.finnish = () =>
    t(() => import(`./chunk~6724c6a061.js`), [], import.meta.url)),
  (r.french = () =>
    t(() => import(`./chunk~0467ed731f.js`), [], import.meta.url)),
  (r.german = () =>
    t(() => import(`./chunk~e55a81b04b.js`), [], import.meta.url)),
  (r.greek = () =>
    t(() => import(`./chunk~56d177e164.js`), [], import.meta.url)),
  (r.hungarian = () =>
    t(() => import(`./chunk~be2d74d49e.js`), [], import.meta.url)),
  (r.indonesian = () =>
    t(() => import(`./chunk~7c4c5961d8.js`), [], import.meta.url)),
  (r.italian = () =>
    t(() => import(`./chunk~3c7d4a6415.js`), [], import.meta.url)),
  (r.japanese = () =>
    t(() => import(`./chunk~809a839435.js`), [], import.meta.url)),
  (r.koreana = () =>
    t(() => import(`./chunk~e87e42740a.js`), [], import.meta.url)),
  (r.latam = () =>
    t(() => import(`./chunk~8d92491714.js`), [], import.meta.url)),
  (r.malay = () =>
    t(() => import(`./chunk~41c2e9e2ad.js`), [], import.meta.url)),
  (r.norwegian = () =>
    t(() => import(`./chunk~737d512fe2.js`), [], import.meta.url)),
  (r.polish = () =>
    t(() => import(`./chunk~cc31ab6f97.js`), [], import.meta.url)),
  (r.portuguese = () =>
    t(() => import(`./chunk~379baaa682.js`), [], import.meta.url)),
  (r.romanian = () =>
    t(() => import(`./chunk~3271a6031e.js`), [], import.meta.url)),
  (r.russian = () =>
    t(() => import(`./chunk~b6de2c5b31.js`), [], import.meta.url)),
  (r.sc_schinese = () =>
    t(() => import(`./chunk~5b03381abc.js`), [], import.meta.url)),
  (r.schinese = () =>
    t(() => import(`./chunk~2af23e11ce.js`), [], import.meta.url)),
  (r.spanish = () =>
    t(() => import(`./chunk~c834cd61b6.js`), [], import.meta.url)),
  (r.swedish = () =>
    t(() => import(`./chunk~106db14b04.js`), [], import.meta.url)),
  (r.tchinese = () =>
    t(() => import(`./chunk~d50e655c77.js`), [], import.meta.url)),
  (r.thai = () =>
    t(() => import(`./chunk~89f1628d9e.js`), [], import.meta.url)),
  (r.turkish = () =>
    t(() => import(`./chunk~bec19135d9.js`), [], import.meta.url)),
  (r.ukrainian = () =>
    t(() => import(`./chunk~fc44d7c4dd.js`), [], import.meta.url)),
  (r.vietnamese = () =>
    t(() => import(`./chunk~443a366eff.js`), [], import.meta.url)));
async function i(e) {
  if (r[e]) return await r[e]();
}
var a = e(i);
function o(e) {
  return a.Localize(`#Steam_Country_${e}`);
}
export { n, o as t };
