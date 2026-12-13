const currentyear = document.querySelector("#currentyear");
if (currentyear) {
    currentyear.textContent = new Date().getFullYear();
}

const lastModified = document.querySelector("#lastModified");
if (lastModified) {
    lastModified.textContent = `Last Modification: ${document.lastModified}`;
}

const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");

if (menu && navigation) {
    menu.addEventListener("click", () => {
        navigation.classList.toggle("open");
        const isOpen = navigation.classList.contains("open");
        menu.setAttribute("aria-expanded", isOpen);
    });
}

const places = [
    {
        name: "Parque Lage",
        region: "south",
        pace: ["relaxed"],
        interest: ["culture", "nature", "history"],
        image: "images/places/place-1.webp",
        description: "Explore the gardens and historic mansion at the foot of Corcovado. Take a leisurely walk along shaded paths and discover the connection between art, architecture, and nature."
    },
    {
        name: "Jardim Botânico",
        region: "south",
        pace: ["relaxed"],
        interest: ["nature"],
image: "images/places/place-2.webp",        description: "Wander through avenues of imperial palm trees and discover Brazil's rich botanical diversity. Set aside a few hours to explore the gardens and enjoy a peaceful break from city life."
    },
    {
        name: "Arpoador",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["nature", "beaches"],
        image: "images/places/place-3.webp",
        description: "Experience one of Rio's favorite sunset traditions between Ipanema and Copacabana. Arrive before sunset and enjoy the changing colors of the ocean and mountains."
    },
    {
        name: "Copacabana",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "images/places/place-4.webp",
        description: "Stroll along the iconic black-and-white promenade, cycle by the ocean, or stop for fresh coconut water. Enjoy the lively atmosphere of Copacabana."
    },
    {
        name: "Mureta da Urca",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["food"],
        image: "images/places/place-5.webp",
        description: "Slow down by Guanabara Bay, enjoy traditional Brazilian snacks, and watch the boats pass. Visit in the late afternoon for a relaxing waterfront experience."
    },
    {
        name: "Confeitaria Colombo",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["food", "culture", "history"],
        image: "images/places/place-6.webp",
        description: "Discover the elegance of historic Rio through decorative mirrors, traditional pastries, and Brazilian coffee. Take a break here while exploring the historic city center."
    },
    {
        name: "Real Gabinete Português de Leitura",
        region: "downtown",
        pace: ["relaxed"],
        interest: ["culture", "history"],
        image: "images/places/place-7.webp",
        description: "Step inside a remarkable historic library filled with ornate bookshelves and impressive architecture. Appreciate the literary and cultural connections between Brazil and Portugal."
    },
    {
        name: "Boulevard Olímpico",
        region: "downtown",
        pace: ["lively", "active", "relaxed"],
        interest: ["culture", "sports", "history"],
        image: "images/places/place-8.webp",
        description: "Explore Rio's waterfront, discover colorful street art, and enjoy an open-air cultural walk. Combine your visit with the museums around Praça Mauá."
    },
    {
        name: "Quinta da Boa Vista",
        region: "north",
        pace: ["relaxed", "active"],
        interest: ["nature", "culture", "sports", "history"],
        image: "images/places/place-9.webp",
        description: "Discover the former grounds of Brazil's imperial residence. Enjoy a picnic, walk around the gardens and lakes, and experience a different side of Rio's history."
    },
    {
        name: "Parque Madureira",
        region: "north",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports"],
        image: "images/places/place-10.webp",
        description: "Discover a lively recreational space in Rio's North Zone. Enjoy outdoor exercise and leisure activities while experiencing the everyday life of local residents."
    },
    {
        name: "Prainha",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "images/places/place-11.webp",
        description: "Discover a small beach framed by mountains and Atlantic Forest. Enjoy the natural scenery, watch the surfers, and experience a quieter side of Rio's coastline."
    },
    {
        name: "Pedra de Guaratiba",
        region: "west",
        pace: ["relaxed"],
        interest: ["food"],
        image: "images/places/place-12.webp",
        description: "Explore a different side of Rio through traditional seafood and waterfront landscapes. Take your time over a meal and enjoy the sunset scenery."
    },
    {
        name: "Aterro do Flamengo",
        region: "south",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
        image: "images/places/place-13.webp",
        description: "Enjoy spacious gardens, cycling paths, and beautiful views of Guanabara Bay. Bring a picnic, exercise outdoors, or simply relax beneath the trees."
    },
    {
        name: "Christ the Redeemer",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "images/places/place-14.webp",
        description: "Discover one of Brazil's most recognizable landmarks at the top of Corcovado. Choose a clear day to appreciate panoramic views of Rio's mountains, beaches, and neighborhoods."
    },
    {
        name: "Ipanema Beach",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
image: "images/places/place-15.webp",        description: "Experience Rio's beach culture with a seaside walk, refreshing coconut water, and views of the Dois Irmãos mountains. Stay until late afternoon to enjoy the changing light."
    },
    {
        name: "AquaRio",
        region: "downtown",
        pace: ["lively"],
        interest: ["culture"],
        image: "images/places/place-16.webp",
        description: "Explore marine biodiversity through aquarium exhibits and underwater views. Discover the importance of protecting ocean ecosystems."
    },
    {
        name: "Museu do Amanhã",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture"],
        image: "images/places/place-17.webp",
        description: "Explore exhibitions about science, sustainability, and humanity's future. Take time to appreciate the museum's distinctive architecture and its waterfront surroundings."
    },
    {
        name: "Theatro Municipal",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "images/places/place-18.webp",
        description: "Discover the artistic heritage of Rio through its historic opera house. Check the program for performances or guided visits to appreciate its architecture and decorative interiors."
    },
    {
        name: "BioParque do Rio",
        region: "north",
        pace: ["lively"],
        interest: ["nature"],
        image: "images/places/place-19.webp",
        description: "Discover wildlife and learn about biodiversity and animal conservation. Combine your visit with a walk through the historic grounds of Quinta da Boa Vista."
    },
           {
        name: "Bosque da Barra",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
image: "images/places/place-20.webp",        description: "Take a break from the city in a green space surrounded by native vegetation. Enjoy shaded walking paths and reconnect with nature."
    },
    {
        name: "Grumari Beach",
        region: "west",
        pace: ["relaxed"],
        interest: ["nature", "beaches"],
        image: "images/places/place-21.webp",
        description: "Discover a beach surrounded by preserved natural landscapes. Bring your essentials, enjoy the coastal scenery, and check sea conditions before swimming."
    },
    {
        name: "Sítio Roberto Burle Marx",
        region: "west",
        pace: ["relaxed"],
        interest: ["culture", "nature", "history"],
        image: "images/places/place-22.webp",
        description: "Discover the artistic legacy of one of Brazil's most influential landscape architects through tropical gardens and botanical collections. Check visiting arrangements before planning your trip."
    },
    {
        name: "Lagoa Rodrigo de Freitas",
        region: "south",
        pace: ["relaxed", "active", "lively"],
        interest: ["nature", "sports"],
        image: "images/places/place-23.webp",
        description: "Walk or cycle around the lagoon while enjoying views of the surrounding mountains. Stop for refreshments or find a peaceful spot to appreciate the late-afternoon scenery."
    }
        ,{
        name: "Leme Promenade",
        region: "south",
        pace: ["relaxed", "active"],
        interest: ["nature", "beaches", "culture", "sports"],
        image: "images/places/place-24.webp",
        description: "Explore the quieter end of Copacabana's beachfront. Take a leisurely walk, enjoy refreshments by the ocean, and appreciate the neighborhood's relaxed atmosphere."
    },
    {
        name: "Praia Vermelha",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["nature", "beaches"],
        image: "images/places/place-25.webp",
        description: "Discover a small beach framed by mountains at the foot of Sugarloaf. Enjoy the scenery and combine your visit with a walk along the nearby Cláudio Coutinho trail."
    }
];

const placesContainer = document.querySelector("#places");

const favorites = JSON.parse(localStorage.getItem("rioFavorites")) || [];

function displayPlaces(placesList) {
    let cardsHTML = "";

    placesList.forEach((place, index) => {
        let favoriteText = `♡ Save favorite`;
        let favoriteClass = `favorite`;

        if (favorites.indexOf(place.name) !== -1) {
            favoriteText = `♥ Saved`;
            favoriteClass = `favorite saved`;
        }

        cardsHTML += `
            <section class="place-card">
                <div class="place-image">
                    <img src="${place.image}" alt="${place.name}"
                        loading="${index < 3 ? 'eager' : 'lazy'}"
                        fetchpriority="${index === 0 ? 'high' : 'auto'}">
                </div>
                <p class="place-region">${place.region === "downtown" ? "Downtown" : `${place.region} Zone`}</p>
                <h2>${place.name}</h2>
                <p>${place.description}</p>
                <button class="${favoriteClass}" value="${place.name}">
                    ${favoriteText}
                </button>
            </section>
        `;
    });

    placesContainer.innerHTML = cardsHTML;

    const favoriteButtons = document.querySelectorAll(".favorite");

    favoriteButtons.forEach(button => {
        button.addEventListener("click", () => {
            toggleFavorite(button.value);
        });
    });
}

const pace = document.querySelector("#pace");
const interest = document.querySelector("#interest");
const region = document.querySelector("#region");
const showFavorites = document.querySelector("#showFavorites");

function filterPlaces() {
    let filteredPlaces = places;

    if (pace.value !== "all") {
        filteredPlaces = filteredPlaces.filter(place =>
            place.pace.includes(pace.value));
    }

    if (interest.value !== "all") {
        filteredPlaces = filteredPlaces.filter(place =>
            place.interest.includes(interest.value));
    }

    if (region.value !== "all") {
        filteredPlaces = filteredPlaces.filter(place =>
            place.region === region.value);
    }

    if (showFavorites.checked) {
        filteredPlaces = filteredPlaces.filter(place =>
            favorites.includes(place.name));
    }

    displayPlaces(filteredPlaces);

    if (filteredPlaces.length === 0) {
        placesContainer.innerHTML = `<p>No places found. Try a different combination.</p>`;
    }
}

if (placesContainer && pace && interest && region && showFavorites) {
    pace.addEventListener("change", filterPlaces);
    interest.addEventListener("change", filterPlaces);
    region.addEventListener("change", filterPlaces);
    showFavorites.addEventListener("change", filterPlaces);

    filterPlaces();
}

function toggleFavorite(placeName) {
    const index = favorites.indexOf(placeName);

    if (index === -1) {
        favorites.push(placeName);
    } else {
        favorites.splice(index, 1);
    }

    localStorage.setItem("rioFavorites", JSON.stringify(favorites));

    filterPlaces();
}

