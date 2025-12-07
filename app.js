const initialStarsInput = prompt("Enter the initial number of stars:");
const initialStars = parseInt(initialStarsInput);

for (let i = initialStars; i >= 1; i--) {
    let line = "";
    for (let j = 0; j < i; j++) {
        line += "*";
    }
    document.write(line + "<br>");
}
