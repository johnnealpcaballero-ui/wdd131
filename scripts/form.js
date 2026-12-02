const today = new Date();

const yearElement = document.querySelector("#currentyear");
if (yearElement) {
    yearElement.textContent = today.getFullYear();
}

const modifiedElement = document.querySelector("#lastModified");
if (modifiedElement) {
    modifiedElement.textContent = `Last Modification: ${document.lastModified}`;
}

const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];

const productSelect = document.querySelector("#productName");

if (productSelect) {
  products.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    productSelect.appendChild(option);
  });
}

const reviewCountDisplay = document.querySelector("#reviewCount");
const params = new URLSearchParams(window.location.search);
const submittedProduct = params.get("productName");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

if (reviewCountDisplay && submittedProduct) {
    if (submittedProduct) {
        const submissionKey = "lastReviewSubmission";
        const submissionId = window.location.search;

        if (sessionStorage.getItem(submissionKey) !== submissionId) {
            reviewCount++;
            localStorage.setItem("reviewCount", reviewCount);
            sessionStorage.setItem(submissionKey, submissionId);
        }
    }

    reviewCountDisplay.textContent = reviewCount;
}

