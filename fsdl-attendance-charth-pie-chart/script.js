const ctx = document.getElementById('attendanceChart').getContext('2d');

new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Present', 'Absent', 'Leave'],
        datasets: [{
            data: [75, 15, 10],
            backgroundColor: [
                'green',
                'red',
                '#d88c00'
            ]
        }]
    },
    options: {
        cutout: '60%',   // makes doughnut style
        plugins: {
            legend: {
                position: 'top'
            }
        }
    }
});