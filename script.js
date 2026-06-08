const products = [
  {
    "reference": "MV-20260601-0001",
    "lot": "Lot 4",
    "title": "Vase decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 20 cm, hauteur 22 cm.",
    "imageSrc": "assets/mv-20260601-0001.jpg",
    "dimensions": [
      { "label": "Lot", "value": "4" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "20 cm" },
      { "label": "Hauteur", "value": "22 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0002",
    "lot": "Lot 4",
    "title": "Vase decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 22,5 cm, hauteur 30 cm.",
    "imageSrc": "assets/mv-20260601-0002.jpg",
    "dimensions": [
      { "label": "Lot", "value": "4" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "22,5 cm" },
      { "label": "Hauteur", "value": "30 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0003",
    "lot": "Lot 4",
    "title": "Vase decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 16,5 cm, hauteur 30 cm.",
    "imageSrc": "assets/mv-20260601-0003.jpg",
    "dimensions": [
      { "label": "Lot", "value": "4" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "16,5 cm" },
      { "label": "Hauteur", "value": "30 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0004",
    "lot": "Lot 4",
    "title": "Lot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Quantite indiquee: 2. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0004.jpg",
    "dimensions": [
      { "label": "Lot", "value": "4" },
      { "label": "Quantite", "value": "2" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0005",
    "lot": "Lot 2",
    "title": "Lot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Quantite indiquee: 2/8. Dimensions communiquees: diametre 13,5 cm, hauteur 15,5 cm.",
    "imageSrc": "assets/mv-20260601-0005.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "2/8" },
      { "label": "Diametre", "value": "13,5 cm" },
      { "label": "Hauteur", "value": "15,5 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0006",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 4,5 cm, hauteur 31 cm.",
    "imageSrc": "assets/mv-20260601-0006.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "4,5 cm" },
      { "label": "Hauteur", "value": "31 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0007",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 13,5 cm, hauteur 17 cm.",
    "imageSrc": "assets/mv-20260601-0007.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "13,5 cm" },
      { "label": "Hauteur", "value": "17 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0008",
    "lot": "Lot 2",
    "title": "Lot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Quantite indiquee: 6. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0008.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "6" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0009",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0009.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0010",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0010.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0011",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 15 cm, hauteur 31 cm.",
    "imageSrc": "assets/mv-20260601-0011.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "15 cm" },
      { "label": "Hauteur", "value": "31 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0012",
    "lot": "Lot a confirmer",
    "title": "Piece decorative",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0012.jpg",
    "dimensions": [
      { "label": "Lot", "value": "A confirmer" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0013",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 12,13 cm, hauteur 28,5 cm.",
    "imageSrc": "assets/mv-20260601-0013.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "12,13 cm" },
      { "label": "Hauteur", "value": "28,5 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0014",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 9 cm, hauteur 7,5 cm.",
    "imageSrc": "assets/mv-20260601-0014.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "9 cm" },
      { "label": "Hauteur", "value": "7,5 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0015",
    "lot": "Lot 7",
    "title": "Piece decorative",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0015.jpg",
    "dimensions": [
      { "label": "Lot", "value": "7" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0016",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0016.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0017",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions a confirmer sur cette fiche.",
    "imageSrc": "assets/mv-20260601-0017.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "Non renseigne" },
      { "label": "Hauteur", "value": "Non renseignee" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0018",
    "lot": "Lot a confirmer",
    "title": "Piece decorative",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 5 cm, hauteur 26 cm.",
    "imageSrc": "assets/mv-20260601-0018.jpg",
    "dimensions": [
      { "label": "Lot", "value": "A confirmer" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "5 cm" },
      { "label": "Hauteur", "value": "26 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0019",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 4 cm, hauteur 18 cm.",
    "imageSrc": "assets/mv-20260601-0019.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "4 cm" },
      { "label": "Hauteur", "value": "18 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  },
  {
    "reference": "MV-20260601-0020",
    "lot": "Lot 2",
    "title": "Pot decoratif",
    "note":
      "Reference du catalogue prete a presenter pour une demande de tarif ou une reservation. Dimensions communiquees: diametre 12 cm, hauteur 21 cm.",
    "imageSrc": "assets/mv-20260601-0020.jpg",
    "dimensions": [
      { "label": "Lot", "value": "2" },
      { "label": "Quantite", "value": "1" },
      { "label": "Diametre", "value": "12 cm" },
      { "label": "Hauteur", "value": "21 cm" },
      { "label": "Largeur", "value": "Non renseignee" }
    ]
  }
];

const searchInput = document.getElementById("searchInput");
const catalogue = document.getElementById("catalogue");
const filters = document.getElementById("filters");
const template = document.getElementById("productCardTemplate");
const statProducts = document.getElementById("stat-products");
const statLots = document.getElementById("stat-lots");
const statReady = document.getElementById("stat-ready");

const dimensionLabels = ["Diametre", "Hauteur", "Largeur"];
const hiddenDimensionLabels = new Set();

if (
  products.every((product) =>
    getDimensionValue(product, "Largeur").toLowerCase().includes("non renseignee")
  )
) {
  hiddenDimensionLabels.add("Largeur");
}

const lotValues = [
  "Tous",
  ...new Set(products.map((item) => item.lot)),
].sort((a, b) => {
  if (a === "Tous") return -1;
  if (b === "Tous") return 1;

  const aNumber = Number((a.match(/\d+/) || [Number.POSITIVE_INFINITY])[0]);
  const bNumber = Number((b.match(/\d+/) || [Number.POSITIVE_INFINITY])[0]);

  if (aNumber !== bNumber) {
    return aNumber - bNumber;
  }

  return a.localeCompare(b, "fr");
});

let activeFilter = "Tous";

function getDimensionValue(product, label) {
  return product.dimensions.find((item) => item.label === label)?.value || "";
}

function isMissingValue(value) {
  const normalized = value.toLowerCase();
  return (
    !value ||
    normalized.includes("non renseigne") ||
    normalized.includes("a confirmer")
  );
}

function hasAnyDimension(product) {
  return dimensionLabels.some((label) => !isMissingValue(getDimensionValue(product, label)));
}

function formatStatus() {
  return "Tarif sur demande";
}

function matchesProduct(product, query) {
  if (!query) {
    return true;
  }

  const haystack = [
    product.reference,
    product.lot,
    product.title,
    product.note,
    ...product.dimensions.map((item) => `${item.label} ${item.value}`),
  ]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

function renderFilters() {
  filters.innerHTML = "";

  lotValues.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${value === activeFilter ? " is-active" : ""}`;
    button.textContent = value;
    button.addEventListener("click", () => {
      activeFilter = value;
      renderFilters();
      renderCatalogue();
    });
    filters.appendChild(button);
  });
}

function renderCatalogue() {
  const query = searchInput.value.trim();
  const filtered = products.filter((product) => {
    const byLot = activeFilter === "Tous" || product.lot === activeFilter;
    return byLot && matchesProduct(product, query);
  });

  statProducts.textContent = String(products.length);
  statLots.textContent = String(new Set(products.map((item) => item.lot)).size);
  statReady.textContent = String(products.filter(hasAnyDimension).length);

  catalogue.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Aucune piece ne correspond a la recherche ou au filtre actif.";
    catalogue.appendChild(empty);
    return;
  }

  filtered.forEach((product) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const image = card.querySelector(".product-image");
    const placeholder = card.querySelector(".visual-placeholder");
    const referenceHint = card.querySelector(".reference-hint");
    const quantityValue = getDimensionValue(product, "Quantite");

    image.src = product.imageSrc;
    image.alt = `${product.title} - ${product.reference}`;
    image.loading = "lazy";
    image.addEventListener("load", () => {
      card.classList.add("has-image");
    });
    image.addEventListener("error", () => {
      card.classList.remove("has-image");
      placeholder.querySelector(".visual-subtitle").textContent = product.reference;
    });

    card.querySelector(".visual-subtitle").textContent = product.reference;
    card.querySelector(".product-reference").textContent = product.reference;
    card.querySelector(".product-title").textContent = product.title;
    card.querySelector(".product-note").textContent = product.note;
    referenceHint.textContent = `Reference a communiquer : ${product.reference}`;

    const tags = card.querySelector(".product-tags");
    const tagsToRender = [product.lot];

    if (quantityValue && quantityValue !== "1") {
      tagsToRender.push(`Quantite ${quantityValue}`);
    }

    tagsToRender.push(hasAnyDimension(product) ? "Dimensions communiquees" : "Dimensions a confirmer");
    tagsToRender.push("Disponible");

    tagsToRender.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tags.appendChild(span);
    });

    const dimensions = card.querySelector(".dimensions");
    product.dimensions
      .filter((dimension) => !hiddenDimensionLabels.has(dimension.label))
      .forEach((dimension) => {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = `<dt>${dimension.label}</dt><dd>${dimension.value}</dd>`;
        dimensions.appendChild(wrapper);
      });

    card.querySelector(".status-pill").textContent = formatStatus(product);
    catalogue.appendChild(card);
  });
}

searchInput.addEventListener("input", renderCatalogue);

renderFilters();
renderCatalogue();
