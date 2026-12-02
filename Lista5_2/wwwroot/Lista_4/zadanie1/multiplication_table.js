const input = window.prompt('Podaj n od 5 do 20: ');
const number = parseInt(input)

const DEFAULT = 10;

let n;

if (Number.isInteger(number) && number >= 5 && number <= 20) {
    n = number;
} else {
    n = DEFAULT;
    const info = document.getElementById("info");
    info.textContent = `Podane dane nie były prawidłowe, przyjęto n = ${n}.`;
}


const nums = [];


for (let i = 0; i < n; i++) {
    const rand = Math.floor(Math.random() * 99) + 1;
    nums.push(rand);
}

console.log(`${nums}`);

const table = document.createElement("table");

const thead = document.createElement("thead");
const trow = document.createElement("tr");

const th = document.createElement("th");

th.textContent = 'x';
trow.appendChild(th);

for (let j = 0; j < n; j++) {
    const th = document.createElement("th")
    th.textContent = nums[j];
    trow.appendChild(th);
}

thead.appendChild(trow);
table.appendChild(thead);


const tbody = document.createElement("tbody");

for (let i = 0; i < n; i++) {
    const row = document.createElement("tr");

    const th_row = document.createElement("th");

    th_row.textContent = nums[i];

    row.appendChild(th_row);

    for (let j = 0; j < n; j++) {
        const td = document.createElement("td");
        const result = nums[i] * nums[j];
        td.textContent = result;
        row.append(td);

        if (result % 2 == 0) {
            td.classList.add("even");
        } else {
            td.classList.add("odd");
        }
    }

    tbody.appendChild(row);
}

table.appendChild(tbody);

document.getElementById("tablica").appendChild(table);