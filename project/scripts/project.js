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
        description: "Explore historic architecture and gardens at the foot of Corcovado."
    },
    {
        name: "Jardim Botânico",
        region: "south",
        pace: ["relaxed"],
        interest: ["nature"],
image: "images/places/place-2.webp",        description: "Walk among tropical plants and impressive imperial palm trees."
    },
    {
        name: "Arpoador",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["nature", "beaches"],
        image: "images/places/place-3.webp",
        description: "Enjoy the ocean breeze and watch the sunset from the rocks."
    },
    {
        name: "Copacabana",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "images/places/place-4.webp",
        description: "Walk or cycle along the iconic black-and-white beachfront promenade."
    },
    {
        name: "Mureta da Urca",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["food"],
        image: "images/places/place-5.webp",
        description: "Enjoy local snacks while admiring Guanabara Bay."
    },
    {
        name: "Confeitaria Colombo",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["food", "culture", "history"],
        image: "images/places/place-6.webp",
        description: "Discover traditional pastries in an elegant historic setting."
    },
    {
        name: "Real Gabinete Português de Leitura",
        region: "downtown",
        pace: ["relaxed"],
        interest: ["culture", "history"],
        image: "images/places/place-7.webp",
        description: "Admire the architecture and remarkable collection of books."
    },
    {
        name: "Boulevard Olímpico",
        region: "downtown",
        pace: ["lively", "active", "relaxed"],
        interest: ["culture", "sports", "history"],
        image: "images/places/place-8.webp",
        description: "Explore Rio's historic waterfront, public art, and cultural attractions."
    },
    {
        name: "Quinta da Boa Vista",
        region: "north",
        pace: ["relaxed", "active"],
        interest: ["nature", "culture", "sports", "history"],
        image: "images/places/place-9.webp",
        description: "Relax among gardens, lakes, and historic landscapes."
    },
    {
        name: "Parque Madureira",
        region: "north",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports"],
        image: "images/places/place-10.webp",
        description: "Enjoy outdoor activities and recreational spaces."
    },
    {
        name: "Prainha",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "images/places/place-11.webp",
        description: "Discover a beach surrounded by mountains and Atlantic Forest."
    },
    {
        name: "Pedra de Guaratiba",
        region: "west",
        pace: ["relaxed"],
        interest: ["food"],
        image: "images/places/place-12.webp",
        description: "Discover local seafood and peaceful waterfront scenery."
    },
    {
        name: "Aterro do Flamengo",
        region: "south",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
        image: "images/places/place-13.webp",
        description: "Walk, cycle, and enjoy the open green spaces overlooking the bay."
    },
    {
        name: "Christ the Redeemer",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "images/places/place-14.webp",
        description: "Experience panoramic views from one of Rio's most famous landmarks."
    },
    {
        name: "Ipanema Beach",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
image: "images/places/place-15.webp",        description: "Enjoy the beach and the beautiful view of Dois Irmãos mountain."
    },
    {
        name: "AquaRio",
        region: "downtown",
        pace: ["lively"],
        interest: ["culture"],
        image: "images/places/place-16.webp",
        description: "Discover marine life and explore underwater environments."
    },
    {
        name: "Museu do Amanhã",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture"],
        image: "images/places/place-17.webp",
        description: "Explore science, sustainability, and the possibilities of our future."
    },
    {
        name: "Theatro Municipal",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "images/places/place-18.webp",
        description: "Enjoy music, ballet, and performances in a remarkable historic theater."
    },
    {
        name: "BioParque do Rio",
        region: "north",
        pace: ["lively"],
        interest: ["nature"],
        image: "images/places/place-19.webp",
        description: "Discover wildlife and learn about animal conservation."
    },
           {
        name: "Bosque da Barra",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
image: "images/places/place-20.webp",        description: "Escape the busy city streets and enjoy peaceful walks, green landscapes, and relaxing moments surrounded by nature."
    },
    {
        name: "Grumari Beach",
        region: "west",
        pace: ["relaxed"],
        interest: ["nature", "beaches"],
        image: "images/places/place-21.webp",
        description: "Spend a relaxing day between the ocean and preserved natural landscapes."
    },
    {
        name: "Sítio Roberto Burle Marx",
        region: "west",
        pace: ["relaxed"],
        interest: ["culture", "nature", "history"],
        image: "images/places/place-22.webp",
        description: "Discover tropical gardens, art, and the legacy of a renowned landscape architect."
    },
    {
        name: "Lagoa Rodrigo de Freitas",
        region: "south",
        pace: ["relaxed", "active", "lively"],
        interest: ["nature", "sports"],
        image: "images/places/place-23.webp",
        description: "Walk, cycle, or relax while enjoying beautiful mountain and waterfront views."
    }
        ,{
        name: "Leme Promenade",
        region: "south",
        pace: ["relaxed", "active"],
        interest: ["nature", "beaches", "culture", "sports"],
        image: "images/places/place-24.webp",
        description: "Enjoy a peaceful walk along the Leme waterfront, ocean views, and charming corners of Rio."
    },
    {
        name: "Praia Vermelha",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["nature", "beaches"],
        image: "images/places/place-25.webp",
        description: "Enjoy a beach visit with views of Sugarloaf Mountain."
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

