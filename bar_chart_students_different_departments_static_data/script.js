const ctx = document.getElementById("barChart");

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Computer', 'IT', 'Mechanical', 'Electronics', 'Civil'],
        datasets: [{
            label: 'Students',
            data: [120, 95, 80, 70, 60],
            backgroundColor: ['blue','green','orange','red','purple'],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});