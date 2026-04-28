/* 🔹 BAR CHART - Marks */
new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
        labels: ['Maths', 'Physics', 'Chemistry', 'CS', 'English'],
        datasets: [{
            label: 'Marks',
            data: [85, 78, 82, 90, 75],
            backgroundColor: ['blue', 'green', 'orange', 'purple', 'red']
        }]
    }
});

/* 🔹 PIE CHART - Attendance */
new Chart(document.getElementById('pieChart'), {
    type: 'pie',
    data: {
        labels: ['Present', 'Absent', 'Leave'],
        datasets: [{
            data: [80, 10, 10],
            backgroundColor: ['green', 'red', 'orange']
        }]
    }
});

/* 🔹 LINE CHART - Progress */
new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
        labels: ['Test1', 'Test2', 'Midterm', 'Test3', 'Final'],
        datasets: [{
            label: 'Performance',
            data: [70, 75, 80, 85, 88],
            borderColor: 'blue',
            fill: false,
            tension: 0.4
        }]
    }
});