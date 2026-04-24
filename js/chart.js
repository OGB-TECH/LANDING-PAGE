const ctx = document.getElementById('barChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Finished', 'In Progress', 'Rejected',],
    datasets: [{
      label: 'Sales',
      data: [10, 13, 11],
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
      borderRadius: 10
    }]
  },
  options: {
    responsive: true
  },
  options: {
    indexAxis: 'y'
  }
});