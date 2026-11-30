// 1. INITIAL SAMPLE DATA (Used if localStorage is empty)

        const defaultArtworks = [

            {

                id: 1,

                title: "Whispers of Autumn",

                artist: "Meera Nair",

                category: "Landscape",

                price: 18500,

                status: "Available",

                image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",

                description: "Acrylic on canvas depicting serene autumn colors reflecting over a quiet forest lake."

            },

            {

                id: 2,

                title: "Chromatic Symphony",

                artist: "Rohan Verma",

                category: "Abstract",

                price: 24000,

                status: "Available",

                image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80",

                description: "Bold strokes of cobalt blue and burnt orange expressing modern urban energy."

            },

            {

                id: 3,

                title: "The Silent Observer",

                artist: "Ananya Das",

                category: "Portrait",

                price: 32000,

                status: "Sold",

                image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=600&q=80",

                description: "Classical oil portrait capturing deep emotion through subtle light and shadow."

            },

            {

                id: 4,

                title: "Geometric Solitude",

                artist: "Kabir Malhotra",

                category: "Modern",

                price: 14000,

                status: "Available",

                image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80",

                description: "Minimalist modern composition exploring balance, symmetry, and pastel tones."

            }

        ];



        // Load data from localStorage or use default data

        let artworks = JSON.parse(localStorage.getItem('galleryArtworks')) || defaultArtworks;



        // DOM Elements

        const galleryGrid = document.getElementById('gallery-grid');

        const artForm = document.getElementById('art-form');

        const searchInput = document.getElementById('search-input');

        const categoryFilter = document.getElementById('category-filter');

        const statusFilter = document.getElementById('status-filter');

        const modal = document.getElementById('art-modal');

        const closeModalBtn = document.getElementById('close-modal');



        // Save to localStorage helper

        function saveToStorage() {

            localStorage.setItem('galleryArtworks', JSON.stringify(artworks));

        }



        // 2. RENDER GALLERY CARDS & UPDATE STATS

        function renderGallery() {

            const searchText = searchInput.value.toLowerCase();

            const selectedCategory = categoryFilter.value;

            const selectedStatus = statusFilter.value;



            // Filter artworks

            const filteredArtworks = artworks.filter(art => {

                const matchesSearch = art.title.toLowerCase().includes(searchText) || 

                                      art.artist.toLowerCase().includes(searchText);

                const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;

                const matchesStatus = selectedStatus === 'All' || art.status === selectedStatus;

                return matchesSearch && matchesCategory && matchesStatus;

            });



            galleryGrid.innerHTML = '';



            if (filteredArtworks.length === 0) {

                galleryGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#777;">No artworks found matching your criteria.</p>`;

            } else {

                filteredArtworks.forEach(art => {

                    const card = document.createElement('div');

                    card.className = 'art-card';

                    card.innerHTML = `

                        <div class="art-img-wrapper" onclick="openModal(${art.id})">

                            <img src="${art.image}" alt="${art.title}" onerror="this.src='https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80'">

                            <span class="badge ${art.status.toLowerCase()}">${art.status}</span>

                        </div>

                        <div class="art-details">

                            <div>

                                <span class="art-category">${art.category}</span>

                                <h3 class="art-title">${art.title}</h3>

                                <p class="art-artist">By ${art.artist}</p>

                            </div>

                            <div>

                                <p class="art-price">₹${art.price.toLocaleString('en-IN')}</p>

                                <div class="card-actions">

                                    <button class="btn btn-outline" onclick="openModal(${art.id})">Details</button>

                                    <button class="btn btn-primary" onclick="toggleStatus(${art.id})">

                                        ${art.status === 'Available' ? 'Mark Sold' : 'Restock'}

                                    </button>

                                    <button class="btn btn-danger" onclick="deleteArtwork(${art.id})">Delete</button>

                                </div>

                            </div>

                        </div>

                    `;

                    galleryGrid.appendChild(card);

                });

            }



            updateDashboardStats();

        }



        // 3. UPDATE DASHBOARD COUNTERS

        function updateDashboardStats() {

            const total = artworks.length;

            const available = artworks.filter(a => a.status === 'Available').length;

            const sold = artworks.filter(a => a.status === 'Sold').length;

            const totalVal = artworks.reduce((sum, a) => sum + Number(a.price), 0);



            document.getElementById('total-count').textContent = total;

            document.getElementById('available-count').textContent = available;

            document.getElementById('sold-count').textContent = sold;

            document.getElementById('total-value').textContent = '₹' + totalVal.toLocaleString('en-IN');

        }



        // 4. ADD NEW ARTWORK

        artForm.addEventListener('submit', function(e) {

            e.preventDefault();



            const title = document.getElementById('title').value.trim();

            const artist = document.getElementById('artist').value.trim();

            const category = document.getElementById('category').value;

            const price = Number(document.getElementById('price').value);

            const imageInput = document.getElementById('image-url').value.trim();

            const description = document.getElementById('description').value.trim() || "Original artwork added to the gallery catalog.";



            const newArt = {

                id: Date.now(), // Unique ID based on timestamp

                title: title,

                artist: artist,

                category: category,

                price: price,

                status: "Available",

                image: imageInput || "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",

                description: description

            };



            artworks.unshift(newArt); // Add to beginning of list

            saveToStorage();

            renderGallery();

            artForm.reset();

            alert(`"${title}" has been added to the gallery!`);

        });



        // 5. TOGGLE SOLD / AVAILABLE STATUS

        function toggleStatus(id) {

            const art = artworks.find(item => item.id === id);

            if (art) {

                art.status = art.status === 'Available' ? 'Sold' : 'Available';

                saveToStorage();

                renderGallery();

            }

        }



        // 6. DELETE ARTWORK

        function deleteArtwork(id) {

            if (confirm("Are you sure you want to remove this artwork from the gallery?")) {

                artworks = artworks.filter(item => item.id !== id);

                saveToStorage();

                renderGallery();

            }

        }



        // 7. MODAL FUNCTIONS (VIEW DETAILS & INQUIRY)

        function openModal(id) {

            const art = artworks.find(item => item.id === id);

            if (!art) return;



            document.getElementById('modal-img').src = art.image;

            document.getElementById('modal-category').textContent = art.category;

            document.getElementById('modal-title').textContent = art.title;

            document.getElementById('modal-artist').textContent = `Artist: ${art.artist} | Status: ${art.status}`;

            document.getElementById('modal-desc').textContent = art.description;

            document.getElementById('modal-price').textContent = `Price: ₹${art.price.toLocaleString('en-IN')}`;



            // Hide inquiry input if already sold

            document.getElementById('inquiry-box').style.display = art.status === 'Sold' ? 'none' : 'block';

            modal.style.display = 'flex';

        }



        closeModalBtn.onclick = () => modal.style.display = 'none';

        window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };



        function sendInquiry() {

            const buyerName = document.getElementById('buyer-name').value.trim();

            const artTitle = document.getElementById('modal-title').textContent;

            if (!buyerName) {

                alert("Please enter your name to send an inquiry.");

                return;

            }

            alert(`Thank you, ${buyerName}! Your purchase inquiry for "${artTitle}" has been recorded.`);

            document.getElementById('buyer-name').value = '';

            modal.style.display = 'none';

        }



        // EVENT LISTENERS FOR SEARCH & FILTERS

        searchInput.addEventListener('input', renderGallery);

        categoryFilter.addEventListener('change', renderGallery);

        statusFilter.addEventListener('change', renderGallery);



        // INITIAL RENDER ON PAGE LOAD

        renderGallery();
