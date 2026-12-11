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
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Courtyard_and_pool_of_the_Pal%C3%A1cio_do_Parque_Lage_below_Corcovado%2C_Rio_de_Janeiro.jpg/330px-Courtyard_and_pool_of_the_Pal%C3%A1cio_do_Parque_Lage_below_Corcovado%2C_Rio_de_Janeiro.jpg",
        description: "Explore historic architecture and gardens at the foot of Corcovado."
    },
    {
        name: "Jardim Botânico",
        region: "south",
        pace: ["relaxed"],
        interest: ["nature"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Chafariz_das_Musas_%28Jardim_Bot%C3%A2nico%2C_cidade_do_Rio_de_Janeiro%2C_Brasil%29_0.jpg/330px-Chafariz_das_Musas_%28Jardim_Bot%C3%A2nico%2C_cidade_do_Rio_de_Janeiro%2C_Brasil%29_0.jpg",
        description: "Walk among tropical plants and impressive imperial palm trees."
    },
    {
        name: "Arpoador",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["nature", "beaches"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/P%C3%B4r-do-sol_no_Arpoador.JPG/330px-P%C3%B4r-do-sol_no_Arpoador.JPG",
        description: "Enjoy the ocean breeze and watch the sunset from the rocks."
    },
    {
        name: "Copacabana",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Cal%C3%A7ad%C3%A3o_de_Copacabana.JPG/330px-Cal%C3%A7ad%C3%A3o_de_Copacabana.JPG",
        description: "Walk or cycle along the iconic black-and-white beachfront promenade."
    },
    {
        name: "Mureta da Urca",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["food"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Mureta_da_Urca%2C_Rio_de_Janeiro.jpg/330px-Mureta_da_Urca%2C_Rio_de_Janeiro.jpg",
        description: "Enjoy local snacks while admiring Guanabara Bay."
    },
    {
        name: "Confeitaria Colombo",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["food", "culture", "history"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Confeitaria_Colombo_by_Diego_Baravelli.jpg/330px-Confeitaria_Colombo_by_Diego_Baravelli.jpg",
        description: "Discover traditional pastries in an elegant historic setting."
    },
    {
        name: "Real Gabinete Português de Leitura",
        region: "downtown",
        pace: ["relaxed"],
        interest: ["culture", "history"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Interior_do_Real_Gabinete_Portugu%C3%AAs_de_Leitura.jpg/330px-Interior_do_Real_Gabinete_Portugu%C3%AAs_de_Leitura.jpg",
        description: "Admire the architecture and remarkable collection of books."
    },
    {
        name: "Boulevard Olímpico",
        region: "downtown",
        pace: ["lively", "active", "relaxed"],
        interest: ["culture", "sports", "history"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Boulevard_Ol%C3%ADmpico.jpg/330px-Boulevard_Ol%C3%ADmpico.jpg",
        description: "Explore Rio's historic waterfront, public art, and cultural attractions."
    },
    {
        name: "Quinta da Boa Vista",
        region: "north",
        pace: ["relaxed", "active"],
        interest: ["nature", "culture", "sports", "history"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Quinta_da_Boa_Vista_03.jpg/330px-Quinta_da_Boa_Vista_03.jpg",
        description: "Relax among gardens, lakes, and historic landscapes."
    },
    {
        name: "Parque Madureira",
        region: "north",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Parque_Madureira.JPG/330px-Parque_Madureira.JPG",
        description: "Enjoy outdoor activities and recreational spaces."
    },
    {
        name: "Prainha",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Prainha%2C_Rio_de_Janeiro%2C_RJ%2C_Brazil.jpg/330px-Prainha%2C_Rio_de_Janeiro%2C_RJ%2C_Brazil.jpg",
        description: "Discover a beach surrounded by mountains and Atlantic Forest."
    },
    {
        name: "Pedra de Guaratiba",
        region: "west",
        pace: ["relaxed"],
        interest: ["food"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Melhor_por_do_Sol_Rio_de_Janeiro.jpg/330px-Melhor_por_do_Sol_Rio_de_Janeiro.jpg",
        description: "Discover local seafood and peaceful waterfront scenery."
    },
    {
        name: "Aterro do Flamengo",
        region: "south",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Aterro_do_Flamengo_Rio_de_Janeiro.jpg/330px-Aterro_do_Flamengo_Rio_de_Janeiro.jpg",
        description: "Walk, cycle, and enjoy the open green spaces overlooking the bay."
    },
    {
        name: "Christ the Redeemer",
        region: "south",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Christ_the_Redeemer-%28Corcovado%29_front_view.jpg/330px-Christ_the_Redeemer-%28Corcovado%29_front_view.jpg",
        description: "Experience panoramic views from one of Rio's most famous landmarks."
    },
    {
        name: "Ipanema Beach",
        region: "south",
        pace: ["relaxed", "lively", "active"],
        interest: ["nature", "sports", "beaches"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Ipanema_e_o_Morro_Dois_Irm%C3%A3os.JPG/330px-Ipanema_e_o_Morro_Dois_Irm%C3%A3os.JPG",
        description: "Enjoy the beach and the beautiful view of Dois Irmãos mountain."
    },
    {
        name: "AquaRio",
        region: "downtown",
        pace: ["lively"],
        interest: ["culture"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/AquaRio_-_Rio_de_Janeiro_Aquarium_%2834316713642%29.jpg/330px-AquaRio_-_Rio_de_Janeiro_Aquarium_%2834316713642%29.jpg",
        description: "Discover marine life and explore underwater environments."
    },
    {
        name: "Museu do Amanhã",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Museu_do_Amanh%C3%A3_rio.jpg/330px-Museu_do_Amanh%C3%A3_rio.jpg",
        description: "Explore science, sustainability, and the possibilities of our future."
    },
    {
        name: "Theatro Municipal",
        region: "downtown",
        pace: ["relaxed", "lively"],
        interest: ["culture", "history"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Theatro_Municipal_do_Rio_de_Janeiro%2C_fachada.jpg/330px-Theatro_Municipal_do_Rio_de_Janeiro%2C_fachada.jpg",
        description: "Enjoy music, ballet, and performances in a remarkable historic theater."
    },
    {
        name: "BioParque do Rio",
        region: "north",
        pace: ["lively"],
        interest: ["nature"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/RioBioParque-1.jpg/330px-RioBioParque-1.jpg",
        description: "Discover wildlife and learn about animal conservation."
    },
    {
        name: "Bosque da Barra",
        region: "west",
        pace: ["relaxed", "active"],
        interest: ["nature", "sports"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Bosque_da_Barra_-_Rio_de_Janeiro.jpg/250px-Bosque_da_Barra_-_Rio_de_Janeiro.jpg",
        description: "Enjoy peaceful walks and outdoor moments surrounded by nature."
    },
    {
        name: "Grumari Beach",
        region: "west",
        pace: ["relaxed"],
        interest: ["nature", "beaches"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Praia_de_Grumari_by_Diego_Baravelli_01.jpg/330px-Praia_de_Grumari_by_Diego_Baravelli_01.jpg",
        description: "Spend a relaxing day between the ocean and preserved natural landscapes."
    },
    {
        name: "Sítio Roberto Burle Marx",
        region: "west",
        pace: ["relaxed"],
        interest: ["culture", "nature", "history"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/S%C3%ADtio_Roberto_Burle_Marx.jpg/330px-S%C3%ADtio_Roberto_Burle_Marx.jpg",
        description: "Discover tropical gardens, art, and the legacy of a renowned landscape architect."
    },
    {
        name: "Lagoa Rodrigo de Freitas",
        region: "south",
        pace: ["relaxed", "active", "lively"],
        interest: ["nature", "sports"],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lagoa_Rodrigo_de_Freitas%2C_Rio_de_Janeiro.jpg/330px-Lagoa_Rodrigo_de_Freitas%2C_Rio_de_Janeiro.jpg",
        description: "Walk, cycle, or relax while enjoying beautiful mountain and waterfront views."
    }
];

const placesContainer = document.querySelector("#places");

const favorites = JSON.parse(localStorage.getItem("rioFavorites")) || [];

function displayPlaces(placesList) {
    placesContainer.innerHTML = "";

    placesList.forEach(place => {
        let favoriteText = `♡ Save favorite`;
        let favoriteClass = `favorite`;

        if (favorites.indexOf(place.name) !== -1) {
            favoriteText = `♥ Saved`;
            favoriteClass = `favorite saved`;
        }

        placesContainer.innerHTML += `
            <section class="place-card">
                <div class="place-image">
                    <img src="${place.image}" alt="${place.name}" loading="lazy">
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
