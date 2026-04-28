const ctx = document.getElementById("attendanceChart");

new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Present', 'Absent', 'Leave'],
        datasets: [{
            label: 'Attendance',
            data: [75, 15, 10],
            backgroundColor: ['green', 'red', 'orange'],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true
    }
});