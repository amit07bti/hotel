// Hotel Data (In real app, this would come from an API)
const hotels = [
    {
        id: 1,
        name: "Grand Plaza Hotel",
        location: "Mumbai, Maharashtra",
        price: 3500,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant"],
        bulkDiscount: true,
        maxDiscount: 20
    },
    {
        id: 2,
        name: "Royal Orchid Central",
        location: "Delhi, NCR",
        price: 4500,
        rating: 4.6,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Business Center", "Gym", "Bar", "Airport Shuttle"],
        bulkDiscount: true,
        maxDiscount: 15
    },
    {
        id: 3,
        name: "Sea View Resort",
        location: "Goa",
        price: 5500,
        rating: 4.9,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Beach Access", "Water Sports", "Spa", "Multiple Restaurants"],
        bulkDiscount: true,
        maxDiscount: 25
    },
    {
        id: 4,
        name: "Mountain Retreat",
        location: "Shimla, Himachal Pradesh",
        price: 3000,
        rating: 4.7,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Mountain View", "Fireplace", "Hiking", "Local Cuisine"],
        bulkDiscount: true,
        maxDiscount: 18
    },
    {
        id: 5,
        name: "Business Class Hotel",
        location: "Bangalore, Karnataka",
        price: 4000,
        rating: 4.5,
        reviews: 93,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Conference Rooms", "High-Speed WiFi", "Gym", "Coffee Shop"],
        bulkDiscount: true,
        maxDiscount: 12
    },
    {
        id: 6,
        name: "Heritage Palace Hotel",
        location: "Jaipur, Rajasthan",
        price: 5000,
        rating: 4.8,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Heritage Building", "Cultural Shows", "Spa", "Fine Dining"],
        bulkDiscount: true,
        maxDiscount: 22
    },
    {
        id: 7,
        name: "Luxury Suites",
        location: "Chennai, Tamil Nadu",
        price: 4200,
        rating: 4.4,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Kitchenette", "Laundry", "Pool", "Kids Club"],
        bulkDiscount: true,
        maxDiscount: 10
    },
    {
        id: 8,
        name: "Eco Resort",
        location: "Kerala Backwaters",
        price: 3800,
        rating: 4.9,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["Eco-Friendly", "Yoga", "Ayurveda", "Boat Rides"],
        bulkDiscount: true,
        maxDiscount: 20
    }
];

// Discount slabs based on room count
const DISCOUNT_SLABS = [
    { min: 1, max: 4, discount: 0 },
    { min: 5, max: 9, discount: 5 },
    { min: 10, max: 19, discount: 10 },
    { min: 20, max: 50, discount: 20 }
];

// DOM Elements
const hotelsContainer = document.getElementById('hotels-container');
const loadMoreBtn = document.getElementById('load-more-btn');
const bookingModal = document.getElementById('booking-modal');
const closeModalBtn = document.querySelector('.close-modal');
const calcRoomsInput = document.getElementById('calc-rooms');
const calcPriceInput = document.getElementById('calc-price');
const calcNightsSelect = document.getElementById('calc-nights');
const roomCountDisplay = document.getElementById('calc-room-display');
const discountDisplay = document.getElementById('discount-display');
const originalTotalDisplay = document.getElementById('original-total');
const discountedTotalDisplay = document.getElementById('discounted-total');
const totalSavingsDisplay = document.getElementById('total-savings');
const bookingForm = document.getElementById('booking-form');

// State variables
let currentHotel = null;
let displayedHotels = 6;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load initial hotels
    renderHotels();
    
    // Initialize calculator
    initializeCalculator();
    
    // Initialize event listeners
    setupEventListeners();
    
    // Set default dates
    setDefaultDates();
});

// Set default check-in/out dates
function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    const checkin = document.getElementById('checkin-date');
    const checkout = document.getElementById('checkout-date');
    const modalCheckin = document.getElementById('modal-checkin');
    const modalCheckout = document.getElementById('modal-checkout');
    
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    checkin.value = formatDate(today);
    checkout.value = formatDate(tomorrow);
    modalCheckin.value = formatDate(today);
    modalCheckout.value = formatDate(tomorrow);
}

// Render hotels to the page
function renderHotels() {
    hotelsContainer.innerHTML = '';
    
    const hotelsToShow = hotels.slice(0, displayedHotels);
    
    hotelsToShow.forEach(hotel => {
        const hotelCard = createHotelCard(hotel);
        hotelsContainer.appendChild(hotelCard);
    });
    
    // Show/hide load more button
    loadMoreBtn.style.display = displayedHotels >= hotels.length ? 'none' : 'block';
}

// Create hotel card HTML
function createHotelCard(hotel) {
    const card = document.createElement('div');
    card.className = 'hotel-card';
    card.dataset.id = hotel.id;
    
    // Calculate discount percentage for display
    const discountPercent = hotel.maxDiscount;
    
    card.innerHTML = `
        <div class="hotel-image" style="background-image: url('${hotel.image}')">
            <div class="bulk-badge">Up to ${discountPercent}% OFF</div>
        </div>
        <div class="hotel-info">
            <div class="hotel-header">
                <h3>${hotel.name}</h3>
                <div class="hotel-rating">
                    <i class="fas fa-star"></i>
                    <span>${hotel.rating} (${hotel.reviews})</span>
                </div>
            </div>
            <div class="hotel-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${hotel.location}</span>
            </div>
            <div class="hotel-features">
                ${hotel.features.map(feature => `<span><i class="fas fa-check"></i> ${feature}</span>`).join('')}
            </div>
            <div class="hotel-price">
                <div>
                    <div class="price-amount">₹${hotel.price}/night</div>
                    <div class="price-discount">Save up to ${discountPercent}% on bulk booking</div>
                </div>
                <button class="book-btn" data-id="${hotel.id}">View Deal</button>
            </div>
        </div>
    `;
    
    // Add click event to book button
    const bookBtn = card.querySelector('.book-btn');
    bookBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openBookingModal(hotel);
    });
    
    // Add click event to entire card
    card.addEventListener('click', () => {
        openBookingModal(hotel);
    });
    
    return card;
}

// Calculate discount based on room count
function calculateDiscount(rooms) {
    for (const slab of DISCOUNT_SLABS) {
        if (rooms >= slab.min && rooms <= slab.max) {
            return slab.discount;
        }
    }
    return 0;
}

// Initialize calculator
function initializeCalculator() {
    // Update calculator when inputs change
    calcRoomsInput.addEventListener('input', updateCalculator);
    calcPriceInput.addEventListener('input', updateCalculator);
    calcNightsSelect.addEventListener('change', updateCalculator);
    
    // Initial calculation
    updateCalculator();
}

// Update calculator display
function updateCalculator() {
    const rooms = parseInt(calcRoomsInput.value);
    const price = parseFloat(calcPriceInput.value) || 3000;
    const nights = parseInt(calcNightsSelect.value);
    
    // Update room count display
    roomCountDisplay.textContent = `${rooms} room${rooms > 1 ? 's' : ''}`;
    
    // Calculate discount
    const discount = calculateDiscount(rooms);
    
    // Calculate prices
    const originalTotal = rooms * price * nights;
    const discountedTotal = originalTotal * (1 - discount / 100);
    const savings = originalTotal - discountedTotal;
    
    // Update displays
    discountDisplay.innerHTML = `<span>${discount}%</span>`;
    originalTotalDisplay.textContent = originalTotal.toLocaleString('en-IN');
    discountedTotalDisplay.textContent = discountedTotal.toLocaleString('en-IN');
    totalSavingsDisplay.textContent = savings.toLocaleString('en-IN');
    
    // Update room slider value display
    calcRoomsInput.style.background = `linear-gradient(to right, var(--primary-color) ${(rooms/50)*100}%, #e0e0e0 ${(rooms/50)*100}%)`;
}

// Setup event listeners
function setupEventListeners() {
    // Room counter in navbar
    const minusBtn = document.querySelector('.counter-btn.minus');
    const plusBtn = document.querySelector('.counter-btn.plus');
    const roomCountSpan = document.getElementById('room-count');
    
    let roomCount = 1;
    
    minusBtn.addEventListener('click', () => {
        if (roomCount > 1) {
            roomCount--;
            roomCountSpan.textContent = roomCount;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        if (roomCount < 50) {
            roomCount++;
            roomCountSpan.textContent = roomCount;
        }
    });
    
    // Search button
    document.getElementById('search-hotels').addEventListener('click', searchHotels);
    
    // Load more button
    loadMoreBtn.addEventListener('click', () => {
        displayedHotels += 3;
        renderHotels();
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterHotels(this.textContent);
        });
    });
    
    // Modal close
    closeModalBtn.addEventListener('click', closeBookingModal);
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });
    
    // Booking form submission
    bookingForm.addEventListener('submit', submitBooking);
    
    // Modal room counter
    const modalMinusBtn = document.querySelector('.modal .room-btn.minus');
    const modalPlusBtn = document.querySelector('.modal .room-btn.plus');
    const modalRoomCountSpan = document.getElementById('selected-rooms');
    
    modalMinusBtn.addEventListener('click', () => {
        let count = parseInt(modalRoomCountSpan.textContent);
        if (count > 1) {
            count--;
            modalRoomCountSpan.textContent = count;
            updateModalPrice();
        }
    });
    
    modalPlusBtn.addEventListener('click', () => {
        let count = parseInt(modalRoomCountSpan.textContent);
        if (count < 50) {
            count++;
            modalRoomCountSpan.textContent = count;
            updateModalPrice();
        }
    });
    
    // Modal date changes
    document.getElementById('modal-checkin').addEventListener('change', updateModalPrice);
    document.getElementById('modal-checkout').addEventListener('change', updateModalPrice);
}

// Search hotels function
function searchHotels() {
    const location = document.getElementById('location-search').value.toLowerCase();
    const checkin = document.getElementById('checkin-date').value;
    const checkout = document.getElementById('checkout-date').value;
    const rooms = parseInt(document.getElementById('room-count').textContent);
    
    // In a real app, this would be an API call
    // For now, we'll just filter by location
    let filteredHotels = hotels;
    
    if (location) {
        filteredHotels = hotels.filter(hotel => 
            hotel.location.toLowerCase().includes(location)
        );
    }
    
    // Update displayed hotels
    displayedHotels = 6;
    hotelsContainer.innerHTML = '';
    
    filteredHotels.slice(0, displayedHotels).forEach(hotel => {
        const hotelCard = createHotelCard(hotel);
        hotelsContainer.appendChild(hotelCard);
    });
    
    // Show message if no hotels found
    if (filteredHotels.length === 0) {
        hotelsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No hotels found matching your criteria</h3>
                <p>Try adjusting your search filters</p>
            </div>
        `;
    }
    
    loadMoreBtn.style.display = filteredHotels.length <= displayedHotels ? 'none' : 'block';
}

// Filter hotels by category
function filterHotels(category) {
    let filteredHotels = hotels;
    
    if (category !== 'All') {
        // Simple filtering logic - in real app would be more complex
        filteredHotels = hotels.filter(hotel => {
            if (category === '5-star') return hotel.rating >= 4.5 && hotel.price >= 4000;
            if (category === '4-star') return hotel.rating >= 4.0 && hotel.price >= 3000;
            if (category === 'Resorts') return hotel.location.includes('Goa') || hotel.location.includes('Shimla') || hotel.location.includes('Kerala');
            if (category === 'Budget') return hotel.price < 3000;
            return true;
        });
    }
    
    displayedHotels = 6;
    hotelsContainer.innerHTML = '';
    
    filteredHotels.slice(0, displayedHotels).forEach(hotel => {
        const hotelCard = createHotelCard(hotel);
        hotelsContainer.appendChild(hotelCard);
    });
    
    loadMoreBtn.style.display = filteredHotels.length <= displayedHotels ? 'none' : 'block';
}

// Open booking modal
function openBookingModal(hotel) {
    currentHotel = hotel;
    
    // Update modal hotel details
    const modalDetails = document.getElementById('modal-hotel-details');
    modalDetails.innerHTML = `
        <h3>${hotel.name}</h3>
        <p><i class="fas fa-map-marker-alt"></i> ${hotel.location}</p>
        <div class="modal-rating">
            <i class="fas fa-star"></i>
            <span>${hotel.rating} (${hotel.reviews} reviews)</span>
        </div>
        <div class="modal-price">
            <span class="price-label">Base Price:</span>
            <span class="price-amount">₹${hotel.price} per room per night</span>
        </div>
    `;
    
    // Update base price in modal
    document.getElementById('base-price').textContent = hotel.price;
    
    // Update modal price
    updateModalPrice();
    
    // Show modal
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close booking modal
function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Update price in modal
function updateModalPrice() {
    if (!currentHotel) return;
    
    const rooms = parseInt(document.getElementById('selected-rooms').textContent);
    const price = currentHotel.price;
    
    // Calculate nights
    const checkin = new Date(document.getElementById('modal-checkin').value);
    const checkout = new Date(document.getElementById('modal-checkout').value);
    const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
    
    if (nights <= 0 || isNaN(nights)) {
        document.getElementById('subtotal').textContent = '0';
        document.getElementById('discount-amount').textContent = '0';
        document.getElementById('modal-total').textContent = '0';
        return;
    }
    
    // Calculate discount
    const discount = calculateDiscount(rooms);
    
    // Calculate prices
    const subtotal = rooms * price * nights;
    const discountAmount = subtotal * (discount / 100);
    const total = subtotal - discountAmount;
    
    // Update displays
    document.getElementById('modal-room-count').textContent = rooms;
    document.getElementById('modal-discount').textContent = discount;
    document.getElementById('subtotal').textContent = subtotal.toLocaleString('en-IN');
    document.getElementById('discount-amount').textContent = discountAmount.toLocaleString('en-IN');
    document.getElementById('modal-total').textContent = total.toLocaleString('en-IN');
}

// Submit booking form
function submitBooking(e) {
    e.preventDefault();
    
    const rooms = parseInt(document.getElementById('selected-rooms').textContent);
    const checkin = document.getElementById('modal-checkin').value;
    const checkout = document.getElementById('modal-checkout').value;
    const total = document.getElementById('modal-total').textContent;
    
    // In a real app, this would submit to a backend
    // For now, we'll show a success message
    alert(`Booking Confirmed!\n\nHotel: ${currentHotel.name}\nRooms: ${rooms}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nTotal Amount: ₹${total}\n\nThank you for your booking!`);
    
    closeBookingModal();
    
    // Reset form
    bookingForm.reset();
    setDefaultDates();
    document.getElementById('selected-rooms').textContent = '1';
}

// Add some CSS for no results
const style = document.createElement('style');
style.textContent = `
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 4rem;
        color: var(--light-color);
    }
    
    .no-results i {
        font-size: 3rem;
        margin-bottom: 1rem;
        color: var(--border);
    }
    
    .no-results h3 {
        margin-bottom: 0.5rem;
        color: var(--dark-color);
    }
    
    .modal-rating {
        margin: 0.5rem 0;
        color: var(--primary-color);
    }
    
    .modal-price {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border);
    }
    
    .price-label {
        font-weight: 500;
        margin-right: 0.5rem;
    }
    
    .price-amount {
        font-weight: 600;
        color: var(--primary-color);
    }
`;
document.head.appendChild(style);