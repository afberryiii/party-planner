/**
 * @typedef Party
 * @property {number} id
 * @property {string} name
 * @property {string} date
 * @property {string} location
 * @property {string} description
 * @property {string[]} guests
 */

const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2508-FTB-ET-WEB-FT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

let parties = [];
let selectedParty;

async function fetchParties() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    parties = result.data;
    render();
  } catch (e) {
    console.error("Error fetching parties:", e);
  }
}

async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedParty = result.data;
    render();
  } catch (e) {
    console.error("Error fetching party:", e);
  }
}

function PartyListItem(party) {
  const $li = document.createElement("li");

  if (party.id === selectedParty?.id) {
    $li.classList.add("selected");
  }

  $li.innerHTML = `
    <a href="#selected">${party.name}</a>
    `;
  $li.addEventListener("click", () => getParty(party.id));
  return $li;
}

function PartyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("parties");

  const $parties = parties.map(PartyListItem);
  $ul.replaceChildren(...$parties);

  return $ul;
}

function SelectedParty() {
  if (!selectedParty) {
    const $p = document.createElement("p");
    $p.textContent = "Select a party to see details.";
    return $p;
  }

  const $party = document.createElement("section");
  $party.innerHTML = `
  <h3>${selectedParty.name} #${selectedParty.id}</h3>
  <time datetime="${selectedParty.date}">
    ${new Date(selectedParty.date).toLocaleString()}
    ${selectedParty.date.slice(0, 10)}
  </time>
  <address>${selectedParty.location}</address>
  <p>${selectedParty.description}</p>
  `;

  return $party;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
        <section>
            <h2>Upcoming Parties</h2>
            <PartyList></PartyList>
        </section>
        <section id="selected">
            <h2>Party Details</h2>
            <SelectedParty></SelectedParty>
        </section>
    </main>
    `;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("SelectedParty").replaceWith(SelectedParty());
}

async function init() {
  await fetchParties();
  render();
}

init();
