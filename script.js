// BMW Models Database
const bmwModels = [
    {
        id: 1,
        name: "BMW 3 Series",
        year: "2024",
        price: "₹72.85 – ₹75.40 lakh",
        image: "https://www.topgear.com/sites/default/files/2025/07/6-BMW-3-Series-Touring-review-2025-UK.jpg",
        description: "The BMW 3 Series represents the pinnacle of sportiness and elegance. This executive sedan combines dynamic performance with luxurious comfort.",
        specs: {
            engine: "2.0L TwinPower Turbo",
            power: "382 hp",
            acceleration: "4.4 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "28 MPG combined"
        }
    },
    {
        id: 2,
        name: "BMW 5 Series",
        year: "2024",
        price: "₹74.80 lakh",
        image: "https://imgd.aeplcdn.com/664x374/ec/4b/3A/9761/img/m/BMW-5-Series-Right-Front-Three-Quarter-50065_ol.jpg?v=201711021421&q=80",
        description: "The BMW 5 Series is a masterpiece of engineering and design. It offers superior comfort, advanced technology, and exhilarating performance.",
        specs: {
            engine: "3.0L TwinPower Turbo Inline-6",
            power: "503 hp",
            acceleration: "3.9 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "25 MPG combined"
        }
    },
    {
        id: 3,
        name: "BMW 7 Series",
        year: "2024",
        price: "₹1.83 crore",
        image: "https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20240212055444_BMW%207%20Series%20Protection%20Web%20Resized%20and%20Watermarked.009.jpeg",
        description: "The ultimate luxury sedan from BMW. The 7 Series delivers an unparalleled combination of performance, luxury, and cutting-edge technology.",
        specs: {
            engine: "4.4L Twin-Turbo V8",
            power: "523 hp",
            acceleration: "3.4 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "23 MPG combined"
        }
    },
    {
        id: 4,
        name: "BMW X3",
        year: "2024",
        price: "₹72.50 – ₹74.50 lakh",
        image: "https://spn-sta.spinny.com/blog/20220228144415/BMW-X3-feature.jpg",
        description: "The BMW X3 combines the thrill of performance with the versatility of an SUV. Dynamic driving meets practical spaciousness.",
        specs: {
            engine: "2.0L TwinPower Turbo Inline-4",
            power: "382 hp",
            acceleration: "4.4 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "28 MPG combined"
        }
    },
    {
        id: 5,
        name: "BMW X5",
        year: "2024",
        price: "₹93.70 lakh – ₹1.05 crore",
        image: "https://all-andorra.com/wp-content/uploads/2024/11/BMW-X5-G05-min.png",
        description: "The BMW X5 is a three-row luxury SUV that redefines the segment. Experience commanding presence with exceptional comfort and performance.",
        specs: {
            engine: "3.0L TwinPower Turbo Inline-6",
            power: "503 hp",
            acceleration: "4.1 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "24 MPG combined"
        }
    },
    {
        id: 6,
        name: "BMW M440i",
        year: "2024",
        price: "₹1.09 crore",
        image: "https://bmw.scene7.com/is/image/BMW/g83_g23-m440_ext_mpa-kidney_fb?qlt=80&wid=1024&fmt=webp",
        description: "The BMW M440i Gran Coupe merges sports performance with everyday practicality. Its sleek design and powerful engine deliver an engaging drive.",
        specs: {
            engine: "3.0L TwinPower Turbo Inline-6",
            power: "503 hp",
            acceleration: "3.9 seconds (0-60 mph)",
            topSpeed: "155 mph",
            fuelEconomy: "27 MPG combined"
        }
    },
    {
        id: 7,
        name: "BMW M5",
        year: "2024",
        price: "₹2.05 crore",
        image: "https://media.istockphoto.com/id/2194097423/photo/bmw-f90-m5-silver-color-car-parked-corner-view.jpg?s=612x612&w=0&k=20&c=s_vfUyTXVxV9LFgKL2Gl3vI0_k5XnxIbGpQs9NJU2ms=",
        description: "The legendary BMW M5 combines extreme power with exceptional handling. This high-performance sedan sets the standard for sport luxury.",
        specs: {
            engine: "4.4L Twin-Turbo V8",
            power: "626 hp",
            acceleration: "3.1 seconds (0-60 mph)",
            topSpeed: "180 mph",
            fuelEconomy: "21 MPG combined"
        }
    },
    {
        id: 8,
        name: "BMW i7",
        year: "2024",
        price: "₹2.05 – ₹2.58 crore",
        image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/i7/11281/1752478507696/front-view-118.jpg",
        description: "The BMW i7 is the future of luxury. With its powerful electric drivetrain and advanced technology, it represents BMW's commitment to sustainability.",
        specs: {
            engine: "Electric Motor",
            power: "516 hp",
            acceleration: "4.4 seconds (0-60 mph)",
            range: "310 miles",
            charging: "DC Fast Charging available"
        }
    }
];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    populateModels(bmwModels);
    setupSearchFunctionality();
    setupModelClickListeners();
    setupLandingScreen();
});

function setupLandingScreen() {
    const landingScreen = document.getElementById('landingScreen');
    const landingCard = document.getElementById('landingCard');

    if (!landingScreen || !landingCard) return;

    landingCard.addEventListener('click', () => {
        landingScreen.classList.add('hidden');
        document.body.style.overflow = 'auto';
        document.getElementById('searchBox')?.focus();
    });
}

// Populate the models list
function populateModels(models) {
    const modelsList = document.getElementById('modelsList');
    modelsList.innerHTML = '';
    
    models.forEach(model => {
        const li = document.createElement('li');
        li.textContent = model.name;
        li.dataset.id = model.id;
        li.addEventListener('click', () => displayCarDetails(model));
        modelsList.appendChild(li);
    });
}

// Display car details
function displayCarDetails(car) {
    const detailsContent = document.getElementById('detailsContent');
    
    const specsHTML = Object.entries(car.specs)
        .map(([key, value]) => `
            <div class="spec-item">
                <div class="spec-label">${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</div>
                <div class="spec-value">${value}</div>
            </div>
        `)
        .join('');
    
    detailsContent.innerHTML = `
        <div class="car-info">
            <img src="${car.image}" alt="${car.name}" class="car-image" onerror="this.src='https://via.placeholder.com/800x400?text=${car.name}'">
            <h2 class="car-title">${car.name}</h2>
            <p class="car-year">Model Year: ${car.year}</p>
            <p class="car-price"><strong>Ex-Showroom Price (India):</strong> ${car.price || 'N/A'}</p>
            <p class="car-description">${car.description}</p>
            
            <div class="car-specs">
                <h3>Specifications</h3>
                <div class="specs-grid">
                    ${specsHTML}
                </div>
            </div>
        </div>
    `;
    
    // Set active state in models list
    document.querySelectorAll('.models li').forEach(li => {
        li.classList.remove('active');
        if (li.dataset.id == car.id) {
            li.classList.add('active');
        }
    });
}

// Setup search functionality
function setupSearchFunctionality() {
    const searchBox = document.getElementById('searchBox');
    
    searchBox.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        const filteredModels = bmwModels.filter(model =>
            model.name.toLowerCase().includes(searchTerm)
        );
        
        populateModels(filteredModels);
        setupModelClickListeners();
        
        // Clear details if no results
        if (filteredModels.length === 0) {
            document.getElementById('detailsContent').innerHTML = `
                <div class="welcome-message">
                    <p>No BMW models found matching "${searchTerm}"</p>
                </div>
            `;
        }
    });
}

// Setup click listeners for model list items
function setupModelClickListeners() {
    const modelItems = document.querySelectorAll('.models li');
    
    modelItems.forEach(item => {
        item.addEventListener('click', () => {
            const modelId = parseInt(item.dataset.id);
            const selectedCar = bmwModels.find(car => car.id === modelId);
            if (selectedCar) {
                displayCarDetails(selectedCar);
            }
        });
    });
}
