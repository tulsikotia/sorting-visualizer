const button = document.getElementById("Btn");
const chart = document.getElementById("chart");

let data =[75,60,35,55,25];


function displayBars() {
    chart.innerHTML = "";
    data.forEach((value) => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = value * 6 + "px";
        bar.innerText = value;
        chart.appendChild(bar);
    });
}


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


async function animatedBubbleSort() {
    let n = data.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            
            
            if (data[j] > data[j + 1]) {
                
                let temp = data[j];
                data[j] = data[j + 1];
                data[j + 1] = temp;

                
                displayBars();

                
                await sleep(500);
            }
        }
    }
}


button.addEventListener("click", async () => {
    button.disabled = true; 
    await animatedBubbleSort();
    button.disabled = false; 
});


displayBars();