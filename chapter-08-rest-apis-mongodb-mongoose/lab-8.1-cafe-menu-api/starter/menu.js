// menu.js: the cafe's "fake database". You do NOT need to change this file.
// It keeps the menu in data.json. Every function is async: use await.
//
//   await menu.getMenu()            -> { items: [ ... ] }   (the whole file)
//   await menu.getItem(id)          -> one item, or undefined
//   await menu.getRandomItem()      -> one random item
//   await menu.createItem(newItem)  -> the new item, with an id added
//   await menu.updateItem(item)     -> saves item (finds it by item.id)
//   await menu.deleteItem(item)     -> removes item (finds it by item.id)
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data.json');

function generateRandomId() {
  return Math.floor(Math.random() * 9000) + 1000;
}

function save(data) {
  return new Promise((resolve, reject) => {
    fs.writeFile(FILE, JSON.stringify(data, null, 2), (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

function getMenu() {
  return new Promise((resolve, reject) => {
    fs.readFile(FILE, 'utf8', (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(JSON.parse(data));
      }
    });
  });
}

async function getItem(id) {
  const menu = await getMenu();
  return menu.items.find(item => item.id == id);
}

async function getRandomItem() {
  const menu = await getMenu();
  return menu.items[Math.floor(Math.random() * menu.items.length)];
}

async function createItem(newItem) {
  const menu = await getMenu();
  newItem.id = generateRandomId();
  menu.items.push(newItem);
  await save(menu);
  return newItem;
}

async function updateItem(changed) {
  const menu = await getMenu();
  const item = menu.items.find(i => i.id == changed.id);
  item.name = changed.name;
  item.category = changed.category;
  item.price = changed.price;
  await save(menu);
}

async function deleteItem(record) {
  const menu = await getMenu();
  menu.items = menu.items.filter(i => i.id != record.id);
  await save(menu);
}

module.exports = { getMenu, getItem, getRandomItem, createItem, updateItem, deleteItem };
