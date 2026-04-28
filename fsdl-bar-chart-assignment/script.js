const ctx = document.getElementById('myChart').getContext('2d');

const data = {
    labels: ['Computer', 'IT', 'Mechanical', 'Civil', 'ENTC'],
    datasets: [{
        label: 'Number of Students',
        data: [120, 90, 70, 60, 80],
        backgroundColor: [
            'red',
            'blue',
            'yellow',
            'green',
            'purple'
        ],
        borderWidth: 1
    }]
};

const config = {
    type: 'bar',
    data: data,
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
};

new Chart(ctx, config);