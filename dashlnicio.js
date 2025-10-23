document.addEventListener("DOMContentLoaded", () => {
  // Animação de entrada no título
  const welcome = document.querySelector(".welcome-message h1");
  if (welcome) {
    welcome.style.opacity = "0";
    welcome.style.transition = "opacity 1.5s ease-in-out";
    setTimeout(() => {
      welcome.style.opacity = "1";
    }, 300);
  }

  // Configurações do estilo do tooltip (corrigido para Chart.js)
  const tooltipStyle = {
    backgroundColor: 'rgba(39, 55, 70, 0.9)',
    titleColor: '#f4f6f7',
    bodyColor: '#ecf0f1',
    titleFont: { size: 12, weight: 'bold' },
    bodyFont: { size: 12 },
    padding: 8,
    borderWidth: 0,
    cornerRadius: 6,
    displayColors: false,
  };

  // === GRÁFICO CLIMA ===
  const climaCanvas = document.getElementById("chartClima");
  if (climaCanvas) {
    new Chart(climaCanvas, {
      type: "bar",
      data: {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        datasets: [{
          label: "Temperatura (°C)",
          backgroundColor: "#3498db",
          borderRadius: 5,
          data: [24, 26, 25, 22, 27, 28, 23],
        }],
      },
      options: {
        plugins: {
          legend: { display: false },
          tooltip: { ...tooltipStyle },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 35,
            ticks: { color: "#273746" },
            grid: { color: "rgba(0,0,0,0.05)" },
          },
          x: {
            ticks: { color: "#273746" },
            grid: { display: false },
          },
        },
      },
    });
  }

  // === GRÁFICO TRANSPORTE ===
  const transporteCanvas = document.getElementById("chartTransporte");
  if (transporteCanvas) {
    new Chart(transporteCanvas, {
      type: "doughnut",
      data: {
        labels: ["Operando", "Atrasos", "Parado"],
        datasets: [{
          data: [80, 15, 5],
          backgroundColor: ["#2ecc71", "#f1c40f", "#e74c3c"],
          borderWidth: 2,
        }],
      },
      options: {
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: "#273746" },
          },
          tooltip: { ...tooltipStyle },
        },
        cutout: "72%",
      },
    });
  }

  // === GRÁFICO TRÂNSITO ===
  const transitoCanvas = document.getElementById("chartTransito");
  if (transitoCanvas) {
    new Chart(transitoCanvas, {
      type: "line",
      data: {
        labels: ["6h", "9h", "12h", "15h", "18h", "21h"],
        datasets: [{
          label: "Intensidade do Trânsito (%)",
          borderColor: "#f39c12",
          backgroundColor: "rgba(243,156,18,0.25)",
          fill: true,
          tension: 0.4,
          data: [40, 70, 50, 60, 90, 30],
          pointRadius: 3,
          pointBackgroundColor: "#f39c12",
        }],
      },
      options: {
        plugins: {
          legend: { display: false },
          tooltip: { ...tooltipStyle },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { color: "#273746" },
            grid: { color: "rgba(0,0,0,0.05)" },
          },
          x: {
            ticks: { color: "#273746" },
            grid: { display: false },
          },
        },
      },
    });
  }

  // === ANIMAÇÃO DAS BARRAS DE PROGRESSO ===
  const bars = document.querySelectorAll(".progress-bar div");
  bars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = width;
    }, 400);
  });
});
