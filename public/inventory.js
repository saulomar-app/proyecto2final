// inventory.js - Datos de los trailers Kenworth
const kenworthInventory = [
    {
        id: 1,
        model: "Kenworth T680",
        year: 2024,
        vin: "1XKWD49X4PJ123456",
        price: "$185,000",
        status: "Disponible",
        features: ["Motor PACCAR MX-13", "Transmisión automática", "Sleeper", "Air Ride"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohPtYrUixmBFIDIGxGUMGeX6mYvBLtLtU5A&s"
    },
    {
        id: 2,
        model: "Kenworth W900",
        year: 2023,
        vin: "1XKWD39X3PJ654321",
        price: "$195,000",
        status: "Vendido",
        features: ["Motor Cummins X15", "Transmisión manual", "Sleeper grande", "Premium"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFPQsg8QBJFhqd5lr9NQbAIbXKSQFUuqDEBQ&s"
    },
    {
        id: 3,
        model: "Kenworth T880",
        year: 2024,
        vin: "1XKWD59X5PJ789012",
        price: "$175,000",
        status: "Disponible",
        features: ["Motor PACCAR MX-11", "Volquete", "Configuración off-road"],
        image: "https://http2.mlstatic.com/D_NQ_NP_716205-MLM84367293488_052025-O.webp"
    },
    {
        id: 4,
        model: "Kenworth C500",
        year: 2023,
        vin: "1XKWD29X2PJ345678",
        price: "$210,000",
        status: "En Mantenimiento",
        features: ["Motor Cummins X12", "Configuración extreme", "8x6"],
        image: "https://media.sandhills.com/img.axd?id=9026428111&wid=4326185391&rwl=False&p=&ext=&w=350&h=220&t=&lp=&c=True&wt=False&sz=Max&rt=0&checksum=OEMWh2pE5Zkm2vn3fqTamRwmujpSAc5hCmSduD9GMOU%3D"
    },
    {
        id: 5,
        model: "Kenworth T800",
        year: 2024,
        vin: "1XKWD69X6PJ901234",
        price: "$168,000",
        status: "Disponible",
        features: ["Motor PACCAR MX-13", "Day Cab", "Volquete"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMuTDtKqh_JCUucdOuRJVQeVoxJ4Pu-1bRHw&s"
    },
    {
        id: 6,
        model: "Kenworth L220",
        year: 2023,
        vin: "1XKWD79X7PJ567890",
        price: "$150,000",
        status: "Disponible",
        features: ["Motor PACCAR PX-9", "Recolector", "Baja cabina"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKAKloj-yTWFe4ta5X52CaU9ZS0dWz2A5fzw&s"
    },
    {
        id: 7,
        model: "Kenworth K270",
        year: 2024,
        vin: "1XKWD89X8PJ123890",
        price: "$135,000",
        status: "Reservado",
        features: ["Motor PACCAR PX-7", "Distribución", "Cabina media"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhuay65LBW20kQ5stsRqDaUIvagNqqshXUAw&s"
    },
    {
        id: 8,
        model: "Kenworth T440",
        year: 2023,
        vin: "1XKWD99X9PJ456789",
        price: "$160,000",
        status: "Disponible",
        features: ["Motor PACCAR MX-11", "Regional", "Sleeper"],
        image: "https://pix.vanderhaags.com/1280/truck-t440-kenworth-0095204985.jpg"
    },
    {
        id: 9,
        model: "Kenworth T480",
        year: 2024,
        vin: "1XKWD19X1PJ234567",
        price: "$178,000",
        status: "Disponible",
        features: ["Motor PACCAR MX-13", "Línea pesada", "Fuel Efficient"],
        image: "https://static.wixstatic.com/media/1fc7b8_9d861a1ed3d344e1bc162c8fa7f6af30~mv2.jpg/v1/fill/w_640,h_266,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1fc7b8_9d861a1ed3d344e1bc162c8fa7f6af30~mv2.jpg"
    },
    {
        id: 10,
        model: "Kenworth W990",
        year: 2023,
        vin: "1XKWD29X0PJ890123",
        price: "$205,000",
        status: "Vendido",
        features: ["Motor Cummins X15", "Premium", "Confort máximo"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT1nZcxwzT1_O6Zrzg9WsaO6GAKlh81R009Q&s"
    }
];

// Función para renderizar el inventario
function renderInventory() {
    const inventoryContainer = document.getElementById('inventoryContainer');
    if (!inventoryContainer) return;

    inventoryContainer.innerHTML = kenworthInventory.map(truck => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 inventory-card">
                <img src="${truck.image}" class="card-img-top" alt="${truck.model}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${truck.model} (${truck.year})</h5>
                    <p class="card-text">
                        <strong>VIN:</strong> ${truck.vin}<br>
                        <strong>Precio:</strong> ${truck.price}<br>
                        <strong>Estado:</strong> 
                        <span class="badge ${getStatusBadge(truck.status)}">${truck.status}</span>
                    </p>
                    <h6>Características:</h6>
                    <ul class="features-list">
                        ${truck.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="card-footer">
                    <small class="text-muted">ID: ${truck.id}</small>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para obtener clase CSS según estado
function getStatusBadge(status) {
    const statusClasses = {
        'Disponible': 'bg-success',
        'Vendido': 'bg-danger',
        'Reservado': 'bg-warning',
        'En Mantenimiento': 'bg-info'
    };
    return statusClasses[status] || 'bg-secondary';
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    renderInventory();
    
    // Verificar si el usuario está logueado
    const user = localStorage.getItem('loggedInUser');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('currentUser').textContent = user;
});