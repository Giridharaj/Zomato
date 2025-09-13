// Chart.js configurations and interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all charts
    initFeatureChart();
    initCostRatingChart();
    initAssociationChart();
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, .insight-card, .metric-card').forEach(el => {
        observer.observe(el);
    });
});

function initFeatureChart() {
    const ctx = document.getElementById('featureChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Online Order: Yes', 'Online Order: No', 'Table Booking: Yes', 'Table Booking: No'],
            datasets: [{
                data: [39.2, 60.8, 5.4, 94.6],
                backgroundColor: [
                    '#28a745',
                    '#dc3545',
                    '#ffc107',
                    '#6c757d'
                ],
                borderWidth: 3,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

function initCostRatingChart() {
    const ctx = document.getElementById('costRatingChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Restaurants',
                data: [
                    {x: 800, y: 4.1}, {x: 800, y: 4.1}, {x: 800, y: 3.8},
                    {x: 300, y: 3.7}, {x: 600, y: 3.8}, {x: 600, y: 3.8},
                    {x: 800, y: 3.6}, {x: 600, y: 4.6}, {x: 700, y: 4.0},
                    {x: 550, y: 4.2}, {x: 500, y: 4.1}, {x: 600, y: 4.2},
                    {x: 500, y: 4.2}, {x: 450, y: 4.0}, {x: 800, y: 3.8},
                    {x: 650, y: 3.8}, {x: 800, y: 3.9}, {x: 700, y: 3.8},
                    {x: 300, y: 3.9}, {x: 400, y: 3.1}, {x: 400, y: 3.0},
                    {x: 500, y: 3.7}, {x: 900, y: 3.6}, {x: 600, y: 3.6}
                ],
                backgroundColor: 'rgba(220, 53, 69, 0.6)',
                borderColor: 'rgba(220, 53, 69, 1)',
                borderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Cost for Two (₹)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Rating (out of 5)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 2.5,
                    max: 5,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Cost: ₹${context.parsed.x}, Rating: ${context.parsed.y}/5`;
                        }
                    }
                }
            }
        }
    });
}

function initAssociationChart() {
    const ctx = document.getElementById('associationChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bubble',
        data: {
            datasets: [{
                label: 'High Rating + Medium Cost → Online Order',
                data: [{
                    x: 0.074,
                    y: 0.917,
                    r: 15
                }],
                backgroundColor: 'rgba(40, 167, 69, 0.6)',
                borderColor: 'rgba(40, 167, 69, 1)',
                borderWidth: 2
            }, {
                label: 'High Rating → Medium Cost + Online Order',
                data: [{
                    x: 0.074,
                    y: 0.458,
                    r: 12
                }],
                backgroundColor: 'rgba(23, 162, 184, 0.6)',
                borderColor: 'rgba(23, 162, 184, 1)',
                borderWidth: 2
            }, {
                label: 'Cafes → Medium Cost + Online Order',
                data: [{
                    x: 0.068,
                    y: 0.435,
                    r: 10
                }],
                backgroundColor: 'rgba(255, 193, 7, 0.6)',
                borderColor: 'rgba(255, 193, 7, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Support',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 0,
                    max: 0.1,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Confidence',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 0,
                    max: 1,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const dataset = context.dataset;
                            return [
                                dataset.label,
                                `Support: ${context.parsed.x.toFixed(3)}`,
                                `Confidence: ${context.parsed.y.toFixed(3)}`,
                                `Lift: 2.34` // Static for demo, would be dynamic in real implementation
                            ];
                        }
                    }
                }
            }
        }
    });
}

// Add loading states for charts
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add('loading');
    }
}

function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove('loading');
    }
}

// Utility function for number formatting
function formatNumber(num) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(num);
}

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Initialize progress bar animations when they come into view
const progressObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            progressObserver.unobserve(entry.target);
        }
    });
});

document.querySelectorAll('.progress').forEach(el => {
    progressObserver.observe(el);
});

// Add interactive tooltips for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips if any are present
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Mobile navigation improvements
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(220, 53, 69, 0.98)';
    } else {
        navbar.style.backgroundColor = 'rgba(220, 53, 69, 0.95)';
    }
});

// Add click handlers for interactive elements
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Add subtle click feedback
        this.style.transform = 'translateY(-2px) scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});