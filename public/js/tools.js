// Récupérer les références aux éléments du DOM
var openButtons = document.querySelectorAll('.openButton');
var fullscreenButtons = document.querySelectorAll('.fullscreenButton');
var openButtonsFooter = document.querySelectorAll('.openButton1')
var openButtonsFooterMobile = document.querySelectorAll('.openButton2')
var closeButtons = document.querySelectorAll('.closeButton');
var closeButtons1 = document.querySelectorAll('.closeButton1');
var windows = document.querySelectorAll('.window');
var windowsMobiles = document.querySelectorAll('.window1');
var resizeHandles = document.querySelectorAll('.resize-handle');
var hoverIcons = document.querySelectorAll('.hover-icon')
var body = document.querySelector('body')
var activeWindow = null;
var isDragging = false;
var isResizing = false;
var dragOffset = { x: 0, y: 0 };
var resizeStartWidth = 0;
var resizeStartHeight = 0;
var modalIsActive = true;
let toggleDarkMode = document.getElementById('toggleDarkMode')
darkModeIsActive = false
let pDark = document.querySelectorAll(".p-dark")
let wifi = document.getElementById('wifi')
let batterie = document.getElementById('batterie')
let reseau = document.getElementById('reseau')
let bgIconHeader = document.querySelectorAll('.title')
let content = document.querySelectorAll(".content")
let production = document.querySelectorAll(".production")
let titleProd = document.querySelectorAll(".title-prod")
let instaName = document.querySelector(".insta-name")
let titleContact = document.querySelector(".title-contact")
let imgMode = document.getElementById("imgMode")


// Appliquer la classe '.selected' à tous les éléments


// Gérer l'événement de clic sur le bouton "Ouvrir" pour les boutons du footer
openButtonsFooter.forEach(function (openButton, index) {
    openButton.addEventListener('click', function () {
        windows[index].classList.add('active');
        windows[index].classList.remove('close');
        modalIsActive = false

    });
});

openButtonsFooterMobile.forEach(function (openButton, index) {
    openButton.addEventListener('click', function () {
        windowsMobiles[index].classList.add('active');
        windowsMobiles[index].classList.remove('close');
        modalIsActive = false

    });
});

// Gérer l'événement de clic sur le bouton "Ouvrir"
openButtons.forEach(function (openButton, index) {
    openButton.addEventListener('click', function () {
        windows[index].classList.add('active');
        windows[index].classList.remove('close');
        modalIsActive = false

    });
});

// Gérer l'événement de clic sur le bouton "Fermer"
closeButtons.forEach(function (closeButton, index) {
    closeButton.addEventListener('click', function () {
        windows[index].classList.remove('active');
        windows[index].classList.add('close');
        windows[index].classList.remove('fullscreen');
        modalIsActive = !modalIsActive
    });
});

closeButtons1.forEach(function (closeButton, index) {
    closeButton.addEventListener('click', function () {
        windowsMobiles[index].classList.remove('active');
        windowsMobiles[index].classList.add('close');
        modalIsActive = !modalIsActive
    });
});

// Gérer l'événement de clic pour démarrer le déplacement de la fenêtre
windows.forEach(function (window, index) {
    window.addEventListener('mousedown', function (event) {
        if (!isResizing) {
            activeWindow = window;
            isDragging = true;
            dragOffset.x = event.clientX - activeWindow.offsetLeft;
            dragOffset.y = event.clientY - activeWindow.offsetTop;
            bringToFront(activeWindow);
        }
    });
});

// Gérer l'événement de déplacement de la souris pour déplacer la fenêtre active
window.addEventListener('mousemove', function (event) {
    if (isDragging && activeWindow) {
        var posX = event.clientX - dragOffset.x;
        var posY = event.clientY - dragOffset.y;
        activeWindow.style.left = posX + 'px';
        activeWindow.style.top = posY + 'px';
    }

    if (isResizing && activeWindow) {
        var width = event.clientX - activeWindow.offsetLeft + dragOffset.x;
        var height = event.clientY - activeWindow.offsetTop + dragOffset.y;
        activeWindow.style.width = width + 'px';
        activeWindow.style.height = height + 'px';
    }
});

window.addEventListener('mouseup', function () {
    isDragging = false;
    isResizing = false;
    activeWindow.classList.remove('resizing'); // Supprime la classe CSS pour le redimensionnement
});

// Utilise requestAnimationFrame pour effectuer la mise à jour de la taille de la fenêtre
var animationFrameId = null;

function updateWindowSize() {
    if (isResizing && activeWindow) {
        var width = event.clientX - activeWindow.offsetLeft + dragOffset.x;
        var height = event.clientY - activeWindow.offsetTop + dragOffset.y;
        activeWindow.style.width = width + 'px';
        activeWindow.style.height = height + 'px';
    }

    animationFrameId = requestAnimationFrame(updateWindowSize);
}

// Gérer l'événement de relâchement de la souris pour arrêter le déplacement ou le redimensionnement de la fenêtre
window.addEventListener('mousedown', function () {
    if (isResizing && activeWindow) {
        activeWindow.classList.add('resizing'); // Ajoute la classe CSS pour le redimensionnement
        animationFrameId = requestAnimationFrame(updateWindowSize);
    }
});

window.addEventListener('mouseup', function () {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
});

// Gérer l'événement de clic sur la poignée de redimensionnement pour démarrer le redimensionnement de la fenêtre
resizeHandles.forEach(function (resizeHandle, index) {
    resizeHandle.addEventListener('mousedown', function (event) {
        activeWindow = resizeHandle.closest('.window');
        isResizing = true;
        resizeStartWidth = activeWindow.offsetWidth;
        resizeStartHeight = activeWindow.offsetHeight;
        dragOffset.x = event.clientX - activeWindow.offsetLeft;
        dragOffset.y = event.clientY - activeWindow.offsetTop;
        bringToFront(activeWindow);
    });
});

// Fonction pour amener la fenêtre à l'avant-plan
function bringToFront(window) {
    windows.forEach(function (win) {
        if (win !== window) {
            win.style.zIndex = '1';
        }
    });
    window.style.zIndex = '999';
}



// Création des éléments sélectionnables
// const items = document.getElementsByClassName('selectable-item');

// Écouteur d'événement pour la sélection
document.addEventListener('mousedown', handleMouseDown);
document.addEventListener('mousemove', handleMouseMove);
document.addEventListener('mouseup', handleMouseUp);

// Écouteur d'événement pour supprimer la sélection lors du clic sur le body
document.body.addEventListener('click', removeSelection);

// Variables de suivi de la sélection
let none = document.querySelector(".selection-box")
let selectionBox = null;
let selectionStartX = 0;
let selectionStartY = 0;

// Gère l'événement de clic de souris initial
function handleMouseDown(event) {
    if (modalIsActive) {
        selectionStartX = event.pageX;
        selectionStartY = event.pageY;

        // Crée la boîte de sélection
        selectionBox = document.createElement('div');
        selectionBox.className = 'selection-box';
        selectionBox.style.left = selectionStartX + 'px';
        selectionBox.style.top = selectionStartY + 'px';
        document.body.appendChild(selectionBox);
        // console.log(selectionBox)
    }

}









// Gère le mouvement de souris pendant la sélection
function handleMouseMove(event) {
    if (selectionBox !== null) {
        const currentX = event.pageX;
        const currentY = event.pageY;

        const minX = Math.min(selectionStartX, currentX);
        const minY = Math.min(selectionStartY, currentY);
        const maxX = Math.max(selectionStartX, currentX);
        const maxY = Math.max(selectionStartY, currentY);

        selectionBox.style.left = minX + 'px';
        selectionBox.style.top = minY + 'px';
        selectionBox.style.width = maxX - minX + 'px';
        selectionBox.style.height = maxY - minY + 'px';

        // Sélectionne les éléments dans la zone de sélection
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const itemRect = item.getBoundingClientRect();

            if (
                itemRect.left < maxX &&
                itemRect.right > minX &&
                itemRect.top < maxY &&
                itemRect.bottom > minY
            ) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        }
    }
}

// Gère l'événement de relâchement de la souris
function handleMouseUp() {
    // Supprime la boîte de sélection
    if (selectionBox !== null) {
        document.body.removeChild(selectionBox);
        selectionBox = null;
    }

    // Sélectionne les éléments dans la zone de sélection même si elle est dans le vide
    if (selectionStartX === event.pageX && selectionStartY === event.pageY) {
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            item.classList.remove('selected');
        }
    }
}

function removeSelection() {
    if (selectionBox !== null) {
        document.body.removeChild(selectionBox);
        selectionBox = null;

        // Désélectionne tous les éléments sélectionnés
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            item.classList.remove('selected');
        }
    }
}

function afficherHeureDesktop() {
    const heureExacteDesktop = document.getElementById("heure_exacte_desktop");
    const date = new Date();
    const heures = date.getHours();
    const minutes = date.getMinutes();

    const heureFormatee = `${afficherZeroDevant(heures)}:${afficherZeroDevant(minutes)}`;

    heureExacteDesktop.textContent = heureFormatee;
}

function afficherHeureMobile() {
    const heureExacteMobile = document.getElementById("heure_exacte_mobile");
    const date = new Date();
    const heures = date.getHours();
    const minutes = date.getMinutes();

    const heureFormatee = `${afficherZeroDevant(heures)}:${afficherZeroDevant(minutes)}`;

    heureExacteMobile.textContent = heureFormatee;
}

function afficherZeroDevant(nombre) {
    return nombre < 10 ? "0" + nombre : nombre;
}

window.onload = function () {
    setInterval(afficherHeureDesktop, 100);
    setInterval(afficherHeureMobile, 100);
};




function getFormattedDate() {
    const date = new Date();

    const day = date.getDate();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Les mois sont indexés à partir de 0, donc on ajoute 1
    const year = date.getFullYear();

    // Crée une chaîne de caractères au format "d/m/y"
    const formattedDate = `${day}/${month}/${year}`;
    console.log(formattedDate)


    return formattedDate;
}



// Met à jour le contenu de l'élément avec l'ID "date" avec la date formatée
document.getElementById("date").textContent = getFormattedDate();

document.addEventListener('DOMContentLoaded', function () {
    var productionInput = document.getElementById('productionInput');
    var productionList = document.getElementById('productionList');

    // Gérer l'événement de clic sur le champ de saisie
    productionInput.addEventListener('click', function () {
        productionList.style.display = productionList.style.display === 'none' ? 'block' : 'none';
    });

    // Gérer l'événement de clic sur un élément de la liste
    var productionItems = productionList.getElementsByTagName('li');
    for (var i = 0; i < productionItems.length; i++) {
        productionItems[i].addEventListener('click', function () {
            productionInput.value = this.innerText;
            productionList.style.display = 'none';
        });
    }
});

// Sélectionnez tous les liens de la classe .navbar
const links = document.querySelectorAll('.navbar a');

// Parcourez tous les liens et ajoutez un écouteur d'événement au clic
links.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); // Empêche le comportement de clic par défaut

        const targetId = link.getAttribute('href'); // Récupère l'ID de la cible du lien

        // Utilisez la méthode scrollIntoView avec le comportement smooth pour défilement fluide
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});


// Parcourir chaque bouton
fullscreenButtons.forEach(button => {
    button.addEventListener('click', function () {
        // Récupérer la modal parente du bouton cliqué
        const modal = this.closest('.window');

        // Si la modal n'a pas la classe 'fullscreen', l'agrandir
        if (!modal.classList.contains('fullscreen')) {
            modal.classList.add('fullscreen');
        } else {
            // Sinon, la restaurer à sa taille d'origine
            modal.classList.remove('fullscreen');
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    var closeButton = document.getElementById("closeButton");
    var fullscreenButton = document.getElementById("fullscreenButton");
    var window = document.getElementById("myWindow");

    closeButton.addEventListener("click", function () {
        window.classList.remove("active");
    });

    fullscreenButton.addEventListener("click", function () {
        if (window.classList.contains("active")) {
            window.classList.remove("active");
        } else {
            window.classList.add("active");
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {
    var labels = document.querySelectorAll('label');
    var button = document.querySelector('.btn');

    labels.forEach(function (label) {
        label.style.animationDelay = (label.offsetTop / 100) + 's';
    });

    button.style.animationDelay = (button.offsetTop / 100) + 's';
});

window.addEventListener('load', function () {
    var cx = 'YOUR_SEARCH_ENGINE_ID'; // Remplacez par l'ID de votre moteur de recherche personnalisé
    var gcse = document.createElement('script');
    gcse.type = 'text/javascript';
    gcse.async = true;
    gcse.src = 'https://cse.google.com/cse.js?cx=' + cx;
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(gcse, s);
});

window.addEventListener("DOMContentLoaded", function () {
    buttonClickGET();
});

function buttonClickGET() {
    var url = "https://api.openweathermap.org/data/2.5/weather?q=Paris,fr&appid=c21a75b667d6f7abb81f118dcf8d4611&units=metric";

    $.get(url, callBackGetSuccess)
        .done(function () {
            //alert("second success");
        })
        .fail(function () {
            alert("error");
        })
        .always(function () {
            //alert("finished");
        });

}

var callBackGetSuccess = function (data) {
    var element = document.getElementById("temperatureDiv");
    var temperature = Math.round(data.main.temp);
    let iconMeteo = document.getElementById("icon-meteo");
    let skyEtat = data.weather[0].description;
    var currentHour = new Date().getHours();
    console.log(currentHour)


    element.innerHTML = temperature + "°C";

    if (skyEtat == "light rain") {
        iconMeteo.innerHTML = "🌦️"
    } else if (skyEtat == "Clouds") {
        iconMeteo.innerHTML = "☁️"
    } else if (skyEtat == "overcast clouds" || skyEtat == "broken clouds" || skyEtat == "overcast clouds") {
        iconMeteo.innerHTML = "🌤️"

    } else if (skyEtat == "few clouds" || skyEtat == "haze" || skyEtat == "scattered clouds") {
        iconMeteo.innerHTML = "🌫️"
    } else if (skyEtat == "thunderstorm with rain") {
        iconMeteo.innerHTML = "⛈️"
    } else if (skyEtat == "clear sky") {
        iconMeteo.innerHTML = "☀️"
    }


    if (currentHour >= 22 || currentHour <= 5) {
        iconMeteo.innerHTML = "🌙"
    }

};


toggleDarkMode.addEventListener('click', () => {
    if (darkModeIsActive) {
        darkModeIsActive = false
        for (let i = 0; i < openButtons.length; i++) {
            openButtons[i].style.background = "#dddddd"
            openButtons[i].style.boxShadow = "20px 20px 60px #bcbcbc, -20px -20px 60px #fefefe"
        }

        for (let i = 0; i < pDark.length; i++) {
            pDark[i].style.color = "black"

        }

        for (let i = 0; i < bgIconHeader.length; i++) {
            bgIconHeader[i].style.backgroundColor = "#d5d5d5"

        }

        for (let i = 0; i < content.length; i++) {
            content[i].style.backgroundColor = "#f4f4f4"

        }

        for (let i = 0; i < titleProd.length; i++) {
            titleProd[i].style.color = "black"

        }

        for (let i = 0; i < production.length; i++) {
            production[i].style.backgroundColor = "#f4f4f4"
        }

        body.style.backgroundImage = "url(/public/image/fond_ecran_light.png)"
        wifi.src = "./public/image/reseau.png"
        batterie.src = "./public/image/wifi.png"
        reseau.src = "./public/image/batterie.png"
        instaName.style.backgroundColor = "#f4f4f4"
        titleContact.style.backgroundColor = "#f4f4f4"
        titleContact.style.color = "black"
        imgMode.src = "./public/image/darkmode.png"

    } else {
        darkModeIsActive = true
        for (let i = 0; i < openButtons.length; i++) {
            openButtons[i].style.background = "#2c2c2c"
            openButtons[i].style.boxShadow = "20px 20px 60px #1b1b1a, -20px -20px 60px #3f3f3c"
        }

        for (let i = 0; i < pDark.length; i++) {
            pDark[i].style.color = "white"

        }

        for (let i = 0; i < bgIconHeader.length; i++) {
            bgIconHeader[i].style.backgroundColor = "#323232"

        }

        for (let i = 0; i < content.length; i++) {
            content[i].style.backgroundColor = "#1b1b1b"

        }

        for (let i = 0; i < titleProd.length; i++) {
            titleProd[i].style.color = "white"

        }

        for (let i = 0; i < production.length; i++) {
            production[i].style.backgroundColor = "#1b1b1b"
        }

        body.style.backgroundImage = "url(/public/image/fond_ecran_darkmode.png)"
        wifi.src = "./public/image/reseau_dark.png"
        reseau.src = "./public/image/batterie_dark.png"
        batterie.src = "./public/image/wifi_dark.png"
        instaName.style.backgroundColor = "#1b1b1b"
        titleContact.style.backgroundColor = "#1b1b1b"
        titleContact.style.color = "white"
        imgMode.src = "./public/image/lightmode.png"


    }

})

var openParam = document.getElementById('param')
var popup = document.getElementById("popup");
paramActive = false

openParam.addEventListener('click', () => {
    if (paramActive) {
        paramActive = false
        popup.style.transform = "translateY(200%)";


    } else {
        paramActive = true
        popup.style.transform = "translateY(-80%)";



    }
})


function changeBrightness(value) {
    var opacity = 0.7 - (value / 100) * 0.7; // Ajustez le facteur multiplicatif selon vos préférences
    var overlay = document.getElementById("overlay");
    overlay.style.backgroundColor = "rgba(0, 0, 0, " + opacity + ")";
}

function changeVolume(value) {
    var volume = value / 100;
    var videos = document.getElementsByTagName("video");

    for (var i = 0; i < videos.length; i++) {
        videos[i].volume = volume;
    }
}

let toggleButton = document.getElementById('toggleButton')
let toggleSwitch = document.getElementById('toggleSwitch')
let moon = document.querySelector('#moon')
let sun = document.querySelector('#sun')
let toggleActive = false

toggleButton.addEventListener('click', () => {
    if (toggleActive) {
        toggleActive = false
        toggleSwitch.style.left = '0%'
        sun.style.opacity = '100%'
        moon.style.opacity = '0%'
        // body.style.backgroundImage = 'url(../image/fond-ecran-windows-claire.jpg)'
        body.style.backgroundImage = "url(/public/image/fond-ecran-windows-claire.jpg)"
    } else {
        toggleActive = true
        toggleSwitch.style.left = '45%'
        moon.style.opacity = '100%'
        sun.style.opacity = '0%'
        body.style.backgroundImage = "url(/public/image/fond-ecran-windows-sombre.jpg)"



    }
})


const calendar = new VanillaCalendar({
    selector: "#myCalendar",
    months: [
        "Janvier",
        "Février",
        "Mars",
        "Avril",
        "Mai",
        "Juin",
        "Juillet",
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre",
    ],
    shortWeekday: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
    onSelect: (data, elem) => {
        console.log(data);
        console.log(elem);
        selectedDate.date = new Date(data.date).toISOString();
        displayMoviesByDate(selectedDate.date);
    },
    pastDates: true,
});

let myCalendar = document.querySelector('#myCalendar')
let btnCalendar = document.getElementById('btn-calendar')
calendarIsActive = false

body.addEventListener('click', () => {
    // calendarIsActive = false
    // myCalendar.style.right = '-3000%'
    console.log('coucou')
})

btnCalendar.addEventListener('click', () => {
    if (calendarIsActive) {
        calendarIsActive = false
        myCalendar.style.right = '-3000%'
    } else {
        calendarIsActive = true
        myCalendar.style.right = '0'

    }
})

fullScreenIsActive = false

for (let i = 0; i < fullscreenButtons.length; i++) {
    fullscreenButtons[i].addEventListener('click', () => {
        if (fullScreenIsActive) {
            fullScreenIsActive = false;
            for (let i = 0; i < windows.length; i++) {
                windows[i].style.zIndex = 0;
            }
            bringToFront(windows[i]); // Appel de la fonction bringToFront ici
        } else {
            fullScreenIsActive = true;
            for (let i = 0; i < windows.length; i++) {
                windows[i].style.zIndex = 1000;
            }
            bringToFront = function () { }; // Suppression de la fonction bringToFront
        }
    });
}









