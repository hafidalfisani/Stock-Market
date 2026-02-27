<!DOCTYPE html>
<html>
<head>
    <title>Professional Stock Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<div class="container">

    <div class="header">
        <h1>📈 <span>Stock</span> Market Dashboard</h1>
    </div>

    <div class="search-box">
        <input type="text" id="symbol" placeholder="Enter Symbol (AAPL)">
        <button onclick="getStock()">Search</button>
    </div>

    <div class="card">
        <h2 id="stockTitle"></h2>
        <div id="priceContainer"></div>
        <canvas id="stockChart"></canvas>
    </div>

    <div class="footer">
        © 2026 Stock Dashboard
    </div>

</div>

<script src="script.js"></script>
</body>
</html>