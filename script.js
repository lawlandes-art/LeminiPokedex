//recuperer botuon
let bouton = document.getElementById('btnChercher');

//événement click
bouton.addEventListener('click', function () {

    //recuperer l'id
    let id = document.getElementById('pokemonId').value;

    //verifier que l'id est valide
    if (id < 1 || id > 893) {
        alert('Veuillez entrer un ID de Pokémon valide (1-893).');
        return;
    }

    //recup infos du pokemon

    let urlEspeces = "https://pokeapi.co/api/v2/pokemon-species/" + id;

    fetch(urlEspeces)
        .then(function (reponse) {
            return reponse.json();
        })
        .then(function (data) {

            //trouver le nom du pokemon en français
            let nomFr = "";
            for (let element of data.names) {
                if (element.language.name === "fr") {
                    nomFr = element.name;
                }
            }

            //trouver famille en fr
            let familleFr = "";
            for (let element of data.genera) {
                if (element.language.name === "fr") {
                    familleFr = element.genus;
                }
            }

            //trouver description en fr
            let descriptionsFr = data.flavor_text_entries.filter(function (element) {
                return element.language.name === "fr";
            });
            let descriptionFr = descriptionsFr[0].flavor_text;


            //recup image des podemons
            let urlImage = "https://pokeapi.co/api/v2/pokemon/" + id;

            fetch(urlImage)
                .then(function (reponseImage) {
                    return reponseImage.json();
                })
                .then(function (dataImage) {


                    //carte visible
                    document.getElementById('cartePokemon').style.display = 'flex';

                    //écrire texte ds html
                    document.getElementById('nomPokemon').textContent = "#" + id + " " + nomFr;
                    document.getElementById('famille').textContent = familleFr;
                    document.getElementById('capture').textContent = data.capture_rate;
                    document.getElementById('description').textContent = descriptionFr;
                    document.getElementById('imagePokemon').src = dataImage.sprites.front_default;
                    document.getElementById('imagePokemon').alt = "Sprite de " + nomFr;
                    document.getElementById('imagePokemon').style.display = 'block';
                });
        });
});