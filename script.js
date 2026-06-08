const products = [
  {
    reference: "MV-20260601-0016",
    label: "Lot 2",
    title: "Objet décoratif",
    note:
      "Fiche issue du lot de vente personnel. La mesure renseignée dans la source indique seulement le numéro de lot.",
    photoName: "MV-20260601-0016_lot2_IMG_20260601_113619_267.jpg",
    sourceFile: "2026-06-01 - VENTE - MCA Personnel - Vente lots personnels - V16.txt",
    sourceUrl: "https://drive.google.com/file/d/1XS0s7XJexROyx6xel7u7K2y5y2V_QdpE/view?usp=drivesdk",
    dimensions: [
      { label: "Lot", value: "2" },
      { label: "Numéro", value: "2" },
      { label: "Diamètre", value: "Non renseigné" },
      { label: "Longueur", value: "Non renseignée" },
    ],
  },
  {
    reference: "MV-20260601-0017",
    label: "Lot 2",
    title: "Objet décoratif",
    note:
      "Fiche issue du lot de vente personnel. La mesure renseignée dans la source indique seulement le numéro de lot.",
    photoName: "MV-20260601-0017_lot2_IMG_20260601_113611_179.jpg",
    sourceFile: "2026-06-01 - VENTE - MCA Personnel - Vente lots personnels - V17.txt",
    sourceUrl: "https://drive.google.com/file/d/1__JDPEVPUEPBGrvxVlzQRjScnOlklvux/view?usp=drivesdk",
    dimensions: [
      { label: "Lot", value: "2" },
      { label: "Numéro", value: "2" },
      { label: "Diamètre", value: "Non renseigné" },
      { label: "Longueur", value: "Non renseignée" },
    ],
  },
  {
    reference: "MV-20260601-0018",
    label: "Lot non précisé",
    title: "Pot / vase",
    note:
      "La fiche mentionne une mesure de diamètre et de longueur. Le lot n’est pas indiqué dans le texte source.",
    photoName: "MV-20260601-0018_lot_IMG_20260601_113602_897.jpg",
    sourceFile: "2026-06-01 - VENTE - MCA Personnel - Vente lots personnels - V18.txt",
    sourceUrl: "https://drive.google.com/file/d/1cDK32L4754FGWXEIxgCHc_n-uaox9rgQ/view?usp=drivesdk",
    dimensions: [
      { label: "Lot", value: "Non précisé" },
      { label: "Numéro", value: "Non renseigné" },
      { label: "Diamètre", value: "5 cm" },
      { label: "Longueur", value: "26 cm" },
    ],
  },
  {
    reference: "MV-20260601-0019",
    label: "Lot 2",
    title: "Pot / vase",
    note:
      "Mesures relevées sur la fiche texte. Le lot affiché dans la source est le lot 2.",
    photoName: "MV-20260601-0019_lot2_IMG_20260601_113553_254.jpg",
    sourceFile: "2026-06-01 - VENTE - MCA Personnel - Vente lots personnels - V19.txt",
    sourceUrl: "https://drive.google.com/file/d/15sCJNr-X9s3YCPylEU8tZjReMLiiMnGz/view?usp=drivesdk",
    dimensions: [
      { label: "Lot", value: "2" },
      { label: "Numéro", value: "2" },
      { label: "Diamètre", value: "4 cm" },
      { label: "Longueur", value: "18 cm" },
    ],
  },
  {
    reference: "MV-20260601-0020",
    label: "Lot 2",
    title: "Pot / vase",
    note:
      "Mesures relevées sur la fiche texte. Le lot affiché dans la source est le lot 2.",
    photoName: "MV-20260601-0020_lot2_IMG_20260601_113545_525.jpg",
    sourceFile: "2026-06-01 - VENTE - MCA Personnel - Vente lots personnels - V20.txt",
    sourceUrl: "https://drive.google.com/file/d/1NZF-MxMqPF1N-aZeUTk6hBRas2G2WKU2/view?usp=drivesdk",
    dimensions: [
      { label: "Lot", value: "2" },
      { label: "Numéro", value: "2" },
      { label: "Diamètre", value: "12 cm" },
      { label: "Longueur", value: "21 cm" },
    ],
  },
];

const searchInput = document.getElementById("searchInput");
const catalogue = document.getElementById("catalogue");
const filters = document.getElementById("filters");
const template = document.getElementById("productCardTemplate");
const statProducts = document.getElementById("stat-products");
const statLots = document.getElementById("stat-lots");
const statDimensions = document.getElementById("stat-dimensions");

const lotValues = ["Tous", ...new Set(products.map((item) => item.label))];
let activeFilter = "Tous";

function formatStatus(product) {
  const knownDims = product.dimensions.filter((item) => item.value !== "Non renseigné" && item.value !== "Non renseignée").length;
  return knownDims >= 2 ? "Fiche exploitable" : "Fiche partielle";
}

function matchesProduct(product, query) {
  if (!query) {
    return true;
  }

  const haystack = [
    product.reference,
    product.label,
    product.title,
    product.note,
    product.photoName,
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
    const byLot = activeFilter === "Tous" || product.label === activeFilter;
    return byLot && matchesProduct(product, query);
  });

  statProducts.textContent = String(products.length);
  statLots.textContent = String(new Set(products.map((item) => item.label)).size);
  statDimensions.textContent = String(
    products.filter((item) =>
      item.dimensions.some((dimension) => dimension.value !== "Non renseigné" && dimension.value !== "Non renseignée")
    ).length
  );

  catalogue.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Aucun produit ne correspond à la recherche ou au filtre actif.";
    catalogue.appendChild(empty);
    return;
  }

  filtered.forEach((product) => {
    const card = template.content.firstElementChild.cloneNode(true);

    card.querySelector(".visual-subtitle").textContent = product.photoName;
    card.querySelector(".product-reference").textContent = product.reference;
    card.querySelector(".product-title").textContent = product.title;
    card.querySelector(".product-note").textContent = product.note;

    const tags = card.querySelector(".product-tags");
    [product.label, product.sourceFile.includes("V") ? "Source Drive" : "Source"].forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tags.appendChild(span);
    });

    const dimensions = card.querySelector(".dimensions");
    product.dimensions.forEach((dimension) => {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = `<dt>${dimension.label}</dt><dd>${dimension.value}</dd>`;
      dimensions.appendChild(wrapper);
    });

    const link = card.querySelector(".reference-link");
    link.href = product.sourceUrl;
    link.textContent = "Ouvrir la fiche source";

    card.querySelector(".status-pill").textContent = formatStatus(product);

    catalogue.appendChild(card);
  });
}

searchInput.addEventListener("input", renderCatalogue);

renderFilters();
renderCatalogue();
