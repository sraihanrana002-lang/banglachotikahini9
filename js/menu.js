
let menuData = JSON.parse(localStorage.getItem("menuData")) || [
  { name: "হোম", link: "index.html" },
  { name: "সকল গল্প", link: "category.html" },
  { name: "রোমান্টিক", link: "category.html?cat=রোমান্টিক" }
];

function saveMenu(){
  localStorage.setItem("menuData", JSON.stringify(menuData));
}

function addMenu(name, link){
  menuData.push({name, link});
  saveMenu();
  renderMenu();
}

function deleteMenu(index){
  menuData.splice(index,1);
  saveMenu();
  renderMenu();
  renderMenuAdmin();
}

function renderMenu(){
  const el = document.getElementById("dynamicMenu");
  if(!el) return;

  el.innerHTML = menuData.map(m => `
    <a href="${m.link}" style="margin-right:10px;text-decoration:none;">
      ${m.name}
    </a>
  `).join("");
}

function renderMenuAdmin(){
  const el = document.getElementById("menuAdminList");
  if(!el) return;

  el.innerHTML = menuData.map((m,i)=>`
    <div style="display:flex;justify-content:space-between;padding:8px;border:1px solid #ddd;margin:6px 0;">
      <span>${m.name} → ${m.link}</span>
      <button onclick="deleteMenu(${i})">Delete</button>
    </div>
  `).join("");
}

function initMenuAdmin(){
  renderMenuAdmin();
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderMenu();
  renderMenuAdmin();
});
