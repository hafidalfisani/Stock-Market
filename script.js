let chart;

async function getStock() {
    const symbol = document.getElementById("symbol").value.toUpperCase();

    if (!symbol) {
        alert("Masukkan symbol saham!");
        return;
    }

    const response = await fetch(`api.php?symbol=${symbol}`);
    const data = await response.json();

    if (!data["Time Series (Daily)"]) {
        alert("Data tidak tersedia atau limit API habis!");
        return;
    }

    const timeSeries = data["Time Series (Daily)"];

    let labels = [];
    let prices = [];

    for (let date in timeSeries) {
        labels.push(date);
        prices.push(parseFloat(timeSeries[date]["4. close"]));
    }

    labels = labels.slice(0, 30).reverse();
    prices = prices.slice(0, 30).reverse();

    const latestPrice = prices[prices.length - 1];
    const previousPrice = prices[prices.length - 2];

    const isUp = latestPrice > previousPrice;

    document.getElementById("stockTitle").innerText = symbol + " Stock Price";

    document.getElementById("priceContainer").innerHTML =
        `<div class="price-badge" style="background:${isUp ? '#16a34a' : '#dc2626'}">
            $${latestPrice.toFixed(2)} ${isUp ? '▲' : '▼'}
        </div>`;

    if (chart) chart.destroy();

    const ctx = document.getElementById("stockChart").getContext("2d");

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Price (USD)",
                data: prices,
                borderColor: isUp ? "#16a34a" : "#dc2626",
                backgroundColor: "rgba(59,130,246,0.1)",
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: "white" } }
            },
            scales: {
                x: { ticks: { color: "white" }},
                y: { ticks: { color: "white" }}
            }
        }
    });
}