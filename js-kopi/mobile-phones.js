"use strict";   

const phonesContainer = document.getElementById("phonesContainer");

const phonesContainerData = [
    {
        id: 1,
        brandname: "Apple",
        brandmodel: "iPhone 15",
        color: "black",
        price: 3999,
        memory: "128 GB",
        img: "img/iphone-15-128-black.webp"
    },
    {
        id: 2,
        brandname: "Apple",
        brandmodel: "iPhone 16",
        color: "black",
        price: 4999,
        memory: "128 GB",
        img: "img/iphone-16-128-black.webp"
    },
    {
        id: 3,
        brandname: "Apple",
        brandmodel: "iPhone 17",
        color: "black",
        price: 8999,
        memory: "256 GB",
        img: "img/iphone-17-256-black.webp"
    },
    {
        id: 4,
        brandname: "Apple",
        brandmodel: "iPhone 17",
        color: "white",
        price: 8999,
        memory: "256 GB",
        img: "img/iphone-17-256-white.webp"
    },
    {
        id: 5,
        brandname: "Apple",
        brandmodel: "iPhone 17 Pro Max",
        color: "black",
        price: 10999,
        memory: "256 GB",
        img: "img/iphone-17-pro-max-256-black.webp"
    }
];

function displayPhones() {
    phonesContainer.innerHTML = ""; // Reset phone container

    phonesContainerData.forEach((phone) => {
        phonesContainer.innerHTML += `
        <article>
            <h2>${phone.brandname}</h2>
            <h4>${phone.brandmodel}</h4>
            <ul>
                <li>${phone.color}</li>
                <li>${phone.memory}</li>
                <li>${phone.price}</li>
            </ul>
            <figure>
                <img width="200" src="${phone.img}" alt="${phone.brandmodel}">
            </figure>
        </article>
        `;
    });
}

displayPhones(); // Call funktion 