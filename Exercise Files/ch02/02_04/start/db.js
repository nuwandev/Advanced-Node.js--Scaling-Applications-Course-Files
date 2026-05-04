const { LocalStorage } = require("node-localstorage");

const dbA = new LocalStorage("data-a-m");
const dbB = new LocalStorage("data-m-z");

const whichDb = (name) => (name.match(/^[a-m]/i) ? dbA : dbB);

const loadCats = (db) => JSON.parse(db.getItem("cats") || "[]");

const hasCat = (name) =>
  loadCats(whichDb(name))
    .map((cat) => cat.name)
    .includes(name);

module.exports = {
  addCat(newCat) {
    if (!hasCat(newCat.name)) {
      let db = whichDb(newCat.name);
      let cats = loadCats(db);
      cats.push(newCat);
      db.setItem("cats", JSON.stringify(cats, null, 2));
    }
  },

  findCatByName(name) {
    let db = whichDb(name);
    let cats = loadCats(db);
    return cats.find((cat) => cat.name === name);
  },

  findCatsByColor(color) {
    return [...loadCats(dbA), ...loadCats(dbB)].filter(
      (cat) => cat.color === color,
    );
  },
};
