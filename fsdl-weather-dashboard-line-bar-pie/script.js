const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* 🔹 LINE CHART - Temperature */
new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
        labels: days,
        datasets: [{
            label: 'Temperature (°C)',
            data: [30, 32, 31, 29, 28, 27, 26],
            borderColor: 'blue',
            fill: false,
            tension: 0.4
        }]
    }
});

/* 🔹 BAR CHART - Humidity */
new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
        labels: days,
        datasets: [{
            label: 'Humidity (%)',
            data: [60, 65, 70, 75, 80, 78, 72],
            backgroundColor: 'orange'
        }]
    }
});

/* 🔹 PIE CHART - Weather Type */
new Chart(document.getElementById('pieChart'), {
    type: 'pie',
    data: {
        labels: ['Sunny', 'Cloudy', 'Rainy'],
        datasets: [{
            data: [4, 2, 1],
            backgroundColor: ['yellow', 'gray', 'blue']
        }]
    }
});