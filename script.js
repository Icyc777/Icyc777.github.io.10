const fruits = [
    "apple.png",
    "lemon.png",
    "peach.png",
    "cherry.png",
    "pear.png"
];

const container = document.getElementById("slot-cont");
for (let i = 0; i < 9; i++) {
    const div = document.createElement("div");
    div.className = "cell";
    container.appendChild(div);
}

function zagruzka(){ 
    let nik = prompt("ведіть нік",""); 
    document.getElementById("nik").value=nik; 
    if (nik==""){ 
        alert("Ви не вели нік"); 
        const nik = "You"; 
        document.getElementById("nik").value=nik; 
    }     
} 
document.getElementById("nik").innerText = nik;

let tryCount = 1;
let win = false;

document.getElementById("raund").onclick = () => {
    if (tryCount > 3) return;

    generateSlots();
    document.getElementById("tries").value = tryCount;
    tryCount++;

    if (tryCount > 3) {
        document.getElementById("result").innerText = "❌ Ви програли!";
        document.getElementById("raund").disabled = true;
    }
};

function generateSlots() {
    let columns = [[], [], []];

    for (let col = 0; col < 3; col++) {
        let copy = [...fruits];
        for (let row = 0; row < 3; row++) {
            const rand = Math.floor(Math.random() * copy.length);
            columns[col].push(copy[rand]);
            copy.splice(rand, 1);
        }
    }

    const cells = document.querySelectorAll(".cell");
    let cellIndex = 0;
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            cells[cellIndex].innerHTML = `<img src="${columns[c][r]}">`;
            cellIndex++;
        }
    }
    checkWin(columns);
}
function checkWin(cols) {
    for (let row = 0; row < 3; row++) {
        const a = cols[0][row];
        const b = cols[1][row];
        const c = cols[2][row];

        if (a === b && b === c) {
            win = true;
            document.getElementById("result").innerText = "🎉 ВИ ПЕРЕМОГЛИ!";
            document.getElementById("raund").disabled = true;
        }
    }
}