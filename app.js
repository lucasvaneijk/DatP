let fragment = document.createDocumentFragment()
let rowcounter = 0
function addRow() {
    rowcounter += 1
    let inputdiv = document.createElement("div")
    inputdiv.innerHTML = `<input class="textinput" id="textrow${rowcounter}"><input class="variableinput" id="variablerow${rowcounter}">`
    inputdiv.classList.add("textinputdiv")
    inputdiv.style.margin = 0
    fragment.appendChild(inputdiv)
    document.getElementById("inputdiv").appendChild(inputdiv)
}

let chart = null
function generateGraph() {
    let labels = []
    let data = []

    if (chart !== null) {
        chart.destroy();
    }
    let scales = {}
    if (document.getElementById("typeselect").value === 'radar') {scales = {r: {
                    beginAtZero: true
                }}}

    for (let i = 0; i <= rowcounter; i++) {
        const textrow = document.getElementById(`textrow${i}`).value
        labels.push(textrow); console.log(document.getElementById(`textrow${i}`).value)
        const variablerow = document.getElementById(`variablerow${i}`).value
        data.push(variablerow)
    }
    console.log("data", data, "labels", labels)
    const ctx = document.getElementById('myChart');
    chart = new Chart(ctx, {
        type: document.getElementById("typeselect").value || 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: document.getElementById("unitinput").value,
                data: data,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true },
                title: {
                    display: true,
                    text: document.getElementById("titleinput").value
                }
            },
            scales: scales         
        }
    });

}
