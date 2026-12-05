/* ==========================================================
   Aquário Way: dados da loja (edite aqui contato, peixes,
   plantas e produtos). Preços são ilustrativos: confirme
   com a loja antes de publicar.
   ========================================================== */

const LOJA = {
  nome: "Aquário Way",
  // Número com DDI+DDD só com dígitos (ex.: "5519999999999"). Com ele, a lista
  // vai pronta na mensagem. Sem ele, o site usa o link de WhatsApp do Instagram
  // e copia a lista para o usuário colar.
  whatsapp: "",
  whatsappLink: "https://wa.me/message/GKDJVVWNJGW4C1",
};

/* Tipos de peixe (filtros da vitrine) */
const TIPOS_PEIXE = [
  { id: "todos", nome: "Todos" },
  { id: "comunitarios", nome: "Comunitários" },
  { id: "guppys", nome: "Guppys & Bettas" },
  { id: "ciclideos", nome: "Ciclídeos" },
  { id: "fundo", nome: "Cascudos & Fundo" },
  { id: "plantado", nome: "Para plantado" },
  { id: "especiais", nome: "Grandes & Especiais" },
  { id: "lago", nome: "Kinguios & Lago" },
  { id: "marinho", nome: "Marinhos" },
  { id: "corais", nome: "Corais" },
  { id: "invertebrados", nome: "Camarões & Invertebrados" },
];

/* Peixes
   forma: slim | tall | round | long | disc | betta | shrimp | snail | coral | anemone
   padrao: none | bars | neon | spots | stripe | half
*/
const PEIXES = [
  // Comunitários
  { id: "neon", nome: "Neon Tetra", sci: "Paracheirodon innesi", tipo: "comunitarios", preco: 6.9, tam: "4 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#9fb7c9", fin: "#c9d6df", acc: "#2a9dff", acc2: "#e0352b", padrao: "neon", novo: false },
  { id: "cardinal", nome: "Tetra Cardinal", sci: "Paracheirodon axelrodi", tipo: "plantado", preco: 9.9, tam: "5 cm", temp: "Pacífico", nivel: "Intermediário", forma: "slim", cor: "#e0352b", fin: "#f07a72", acc: "#2a9dff", padrao: "neon", novo: true },
  { id: "guppy", nome: "Guppy Full Red", sci: "Poecilia reticulata", tipo: "comunitarios", preco: 12.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#f3a07a", fin: "#e0262f", padrao: "none", cauda: "leque" },
  { id: "platy", nome: "Platy Mickey", sci: "Xiphophorus maculatus", tipo: "comunitarios", preco: 7.9, tam: "6 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#ff9b2f", fin: "#ffb963", padrao: "none" },
  { id: "molly", nome: "Molly Dálmata", sci: "Poecilia sphenops", tipo: "comunitarios", preco: 9.9, tam: "8 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#f4f4f2", fin: "#e8e8e4", acc: "#1c1c1c", padrao: "spots" },
  { id: "espada", nome: "Espadinha Vermelho", sci: "Xiphophorus hellerii", tipo: "comunitarios", preco: 8.9, tam: "10 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#e9462f", fin: "#f37c3f", padrao: "none", cauda: "espada" },
  { id: "betta", nome: "Betta Halfmoon", sci: "Betta splendens", tipo: "comunitarios", preco: 39.9, tam: "6 cm", temp: "Territorial (macho)", nivel: "Iniciante", forma: "betta", cor: "#2648c9", fin: "#3b6ff0", acc: "#d21f4f", padrao: "none", novo: true },
  { id: "paulistinha", nome: "Paulistinha", sci: "Danio rerio", tipo: "comunitarios", preco: 4.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#e9e2c4", fin: "#dcd3ad", acc: "#2b4aa6", padrao: "stripe" },
  { id: "barbo", nome: "Barbo Sumatra", sci: "Puntigrus tetrazona", tipo: "comunitarios", preco: 8.9, tam: "6 cm", temp: "Semi-agressivo", nivel: "Iniciante", forma: "tall", cor: "#e8c07a", fin: "#e2492f", acc: "#1d1d1d", padrao: "bars" },
  { id: "tricogaster", nome: "Tricogaster Gold", sci: "Trichopodus trichopterus", tipo: "comunitarios", preco: 19.9, tam: "12 cm", temp: "Pacífico", nivel: "Iniciante", forma: "tall", cor: "#f2c14e", fin: "#e6a935", padrao: "none" },
  // Plantado
  { id: "rasbora", nome: "Rasbora Arlequim", sci: "Trigonostigma heteromorpha", tipo: "plantado", preco: 9.9, tam: "4 cm", temp: "Pacífico", nivel: "Iniciante", forma: "tall", cor: "#f0a17c", fin: "#f6c2a3", acc: "#1d1d1d", padrao: "half" },
  { id: "otocinclus", nome: "Otocinclus", sci: "Otocinclus affinis", tipo: "plantado", preco: 14.9, tam: "4 cm", temp: "Pacífico", nivel: "Intermediário", forma: "long", cor: "#b7a57c", fin: "#cfc19c", acc: "#3b3324", padrao: "stripe" },
  { id: "ramirezi", nome: "Ramirezi", sci: "Mikrogeophagus ramirezi", tipo: "plantado", preco: 29.9, tam: "6 cm", temp: "Pacífico", nivel: "Intermediário", forma: "tall", cor: "#f5d24a", fin: "#5aa0e8", acc: "#1d1d1d", padrao: "bars", novo: true },
  { id: "rummy", nome: "Rodóstomo", sci: "Hemigrammus rhodostomus", tipo: "plantado", preco: 8.9, tam: "5 cm", temp: "Pacífico", nivel: "Intermediário", forma: "slim", cor: "#dcdcd4", fin: "#eeeeea", acc: "#d62a2a", padrao: "none", cabeca: "#d62a2a" },
  // Ciclídeos
  { id: "acara-bandeira", nome: "Acará-Bandeira", sci: "Pterophyllum scalare", tipo: "ciclideos", preco: 19.9, tam: "15 cm", temp: "Semi-agressivo", nivel: "Iniciante", forma: "disc", cor: "#e9e4d6", fin: "#ddd6c4", acc: "#2a2a2a", padrao: "bars" },
  { id: "discus", nome: "Acará-Disco Red Turquoise", sci: "Symphysodon aequifasciatus", tipo: "ciclideos", preco: 189.9, tam: "15 cm", temp: "Pacífico", nivel: "Avançado", forma: "round", cor: "#d9553a", fin: "#2bb3b8", acc: "#2bb3b8", padrao: "stripe" },
  { id: "oscar", nome: "Oscar Tigre", sci: "Astronotus ocellatus", tipo: "ciclideos", preco: 49.9, tam: "30 cm", temp: "Agressivo", nivel: "Intermediário", forma: "round", cor: "#2d2f36", fin: "#3a3c44", acc: "#ff6a2b", padrao: "spots" },
  { id: "mbuna", nome: "Ciclídeo Yellow Lab", sci: "Labidochromis caeruleus", tipo: "ciclideos", preco: 24.9, tam: "10 cm", temp: "Agressivo", nivel: "Intermediário", forma: "slim", cor: "#ffd629", fin: "#ffe066", acc: "#1d1d1d", padrao: "none" },
  { id: "demasoni", nome: "Ciclídeo Demasoni", sci: "Pseudotropheus demasoni", tipo: "ciclideos", preco: 29.9, tam: "8 cm", temp: "Agressivo", nivel: "Intermediário", forma: "slim", cor: "#2c60c9", fin: "#1a3f8f", acc: "#0d1a3a", padrao: "bars" },
  { id: "jack", nome: "Jack Dempsey Azul", sci: "Rocio octofasciata", tipo: "ciclideos", preco: 59.9, tam: "20 cm", temp: "Agressivo", nivel: "Intermediário", forma: "round", cor: "#4a8fd1", fin: "#3a76b5", acc: "#bfe8ff", padrao: "spots" },
  { id: "tucunare", nome: "Tucunaré Amarelo", sci: "Cichla kelberi", tipo: "especiais", preco: 79.9, tam: "40 cm", temp: "Predador", nivel: "Avançado", forma: "long", cor: "#d9c34a", fin: "#c45a2f", acc: "#2a2a20", padrao: "bars" },
  // Fundo
  { id: "coridora", nome: "Coridora Panda", sci: "Corydoras panda", tipo: "fundo", preco: 19.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#f0ead8", fin: "#e8e0c6", acc: "#1d1d1d", padrao: "half" },
  { id: "l046", nome: "Cascudo Zebra L-046", sci: "Hypancistrus zebra", tipo: "fundo", preco: 349.9, tam: "8 cm", temp: "Pacífico", nivel: "Avançado", forma: "long", cor: "#f3f3f3", fin: "#e8e8e8", acc: "#151515", padrao: "bars", novo: true },
  { id: "ancistrus", nome: "Cascudo Ancistrus Albino", sci: "Ancistrus sp.", tipo: "fundo", preco: 14.9, tam: "12 cm", temp: "Pacífico", nivel: "Iniciante", forma: "long", cor: "#f3d79a", fin: "#f6e3b8", padrao: "none" },
  { id: "botia", nome: "Botia Palhaço", sci: "Chromobotia macracanthus", tipo: "fundo", preco: 39.9, tam: "20 cm", temp: "Pacífico", nivel: "Intermediário", forma: "long", cor: "#ff9a2e", fin: "#e0402b", acc: "#1d1d1d", padrao: "bars" },
  { id: "kuhli", nome: "Kuhli", sci: "Pangio kuhlii", tipo: "fundo", preco: 12.9, tam: "9 cm", temp: "Pacífico", nivel: "Intermediário", forma: "long", cor: "#f2b35a", fin: "#f2b35a", acc: "#2b1d14", padrao: "bars" },
  // Grandes e especiais
  { id: "aruana", nome: "Aruanã Prateado", sci: "Osteoglossum bicirrhosum", tipo: "especiais", preco: 149.9, tam: "90 cm", temp: "Predador", nivel: "Avançado", forma: "long", cor: "#cfd8dc", fin: "#9fb0b8", padrao: "none" },
  { id: "polypterus", nome: "Polypterus Senegalus", sci: "Polypterus senegalus", tipo: "especiais", preco: 69.9, tam: "30 cm", temp: "Semi-agressivo", nivel: "Intermediário", forma: "long", cor: "#9a9a7a", fin: "#86866a", padrao: "none" },
  { id: "panaque", nome: "Cascudo Panaque", sci: "Panaque nigrolineatus", tipo: "especiais", preco: 229.9, tam: "40 cm", temp: "Territorial", nivel: "Avançado", forma: "long", cor: "#6f7a5e", fin: "#5c664d", acc: "#2d331f", padrao: "stripe" },
  { id: "moreia", nome: "Moreia de Água Doce", sci: "Gymnothorax tile", tipo: "especiais", preco: 119.9, tam: "60 cm", temp: "Predador", nivel: "Avançado", forma: "long", cor: "#7d8a45", fin: "#6b7739", acc: "#2a2f15", padrao: "spots" },
  // Lago
  { id: "koi", nome: "Carpa Koi Kohaku", sci: "Cyprinus rubrofuscus", tipo: "lago", preco: 59.9, tam: "60 cm", temp: "Pacífico", nivel: "Iniciante", forma: "long", cor: "#f7f3ea", fin: "#f1ebde", acc: "#e0352b", padrao: "spots" },
  { id: "oranda", nome: "Kinguio Oranda", sci: "Carassius auratus", tipo: "lago", preco: 24.9, tam: "15 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#ff7a1f", fin: "#ffa24d", padrao: "none", cauda: "leque" },
  { id: "cometa", nome: "Kinguio Cometa", sci: "Carassius auratus", tipo: "lago", preco: 6.9, tam: "20 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#ff6a1a", fin: "#ff9a52", padrao: "none" },
  // Marinhos
  { id: "palhaco", nome: "Peixe-Palhaço Ocellaris", sci: "Amphiprion ocellaris", tipo: "marinho", preco: 89.9, tam: "8 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#ff7a1a", fin: "#ff8f3a", acc: "#ffffff", padrao: "bars", borda: "#111" },
  { id: "cirurgiao", nome: "Cirurgião-Patela", sci: "Paracanthurus hepatus", tipo: "marinho", preco: 299.9, tam: "25 cm", temp: "Pacífico", nivel: "Avançado", forma: "tall", cor: "#1f5fe0", fin: "#ffd629", acc: "#0b1a44", padrao: "stripe" },
  { id: "donzela", nome: "Donzela Azul", sci: "Chrysiptera cyanea", tipo: "marinho", preco: 39.9, tam: "7 cm", temp: "Territorial", nivel: "Iniciante", forma: "round", cor: "#1e7bff", fin: "#4fa0ff", padrao: "none" },
  { id: "gramma", nome: "Grama Real", sci: "Gramma loreto", tipo: "marinho", preco: 129.9, tam: "8 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#ffd629", fin: "#ffd629", acc: "#9b3fd1", padrao: "half" },

  // Guppys (os mais pedidos)
  { id: "guppy-blue", nome: "Guppy Blue Grass", sci: "Poecilia reticulata", tipo: "guppys", preco: 14.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#b9c9d6", fin: "#2f6fe0", acc: "#1b3f8f", padrao: "spots", cauda: "leque", novo: true },
  { id: "guppy-cobra", nome: "Guppy King Cobra", sci: "Poecilia reticulata", tipo: "guppys", preco: 16.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#d9c56a", fin: "#7fa33a", acc: "#3d4a1a", padrao: "spots", cauda: "leque" },
  { id: "guppy-moscow", nome: "Guppy Moscow Black", sci: "Poecilia reticulata", tipo: "guppys", preco: 19.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "slim", cor: "#2a2d33", fin: "#14161a", padrao: "none", cauda: "leque" },
  { id: "betta-plakat", nome: "Betta Plakat Koi", sci: "Betta splendens", tipo: "guppys", preco: 49.9, tam: "6 cm", temp: "Territorial (macho)", nivel: "Iniciante", forma: "betta", cor: "#f4efe6", fin: "#f08a3c", acc: "#d6262f", padrao: "spots" },

  // Especiais
  { id: "mudskipper", nome: "Mudskipper (Peixe-do-lodo)", sci: "Periophthalmus sp.", tipo: "especiais", preco: 89.9, tam: "10 cm", temp: "Territorial", nivel: "Avançado", forma: "long", cor: "#8b8060", fin: "#6f9ad0", acc: "#4a4230", padrao: "spots" },
  { id: "ryukin", nome: "Kinguio Ryukin", sci: "Carassius auratus", tipo: "lago", preco: 34.9, tam: "15 cm", temp: "Pacífico", nivel: "Iniciante", forma: "round", cor: "#f4f1ea", fin: "#ffffff", acc: "#e0352b", padrao: "half", cauda: "leque" },

  // Marinhos extras
  { id: "mandarim", nome: "Mandarim", sci: "Synchiropus splendidus", tipo: "marinho", preco: 249.9, tam: "7 cm", temp: "Pacífico", nivel: "Avançado", forma: "round", cor: "#ff7a1a", fin: "#1e6fd0", acc: "#1aa0c8", padrao: "stripe" },
  { id: "cirurgiao-amarelo", nome: "Cirurgião-Amarelo", sci: "Zebrasoma flavescens", tipo: "marinho", preco: 449.9, tam: "20 cm", temp: "Semi-agressivo", nivel: "Intermediário", forma: "tall", cor: "#ffd629", fin: "#ffe35a", padrao: "none" },

  // Corais
  { id: "zoanthus", nome: "Zoanthus (colônia)", sci: "Zoanthus sp.", tipo: "corais", preco: 79.9, tam: "Frag", temp: "Coral mole", nivel: "Iniciante", forma: "coral", cor: "#ff8a3d", fin: "#43d17a", acc: "#ffd629", estilo: "polipos" },
  { id: "euphyllia", nome: "Euphyllia Torch", sci: "Euphyllia glabrescens", tipo: "corais", preco: 189.9, tam: "Frag 1 cabeça", temp: "LPS", nivel: "Intermediário", forma: "coral", cor: "#3fd1a0", fin: "#c9ff6a", acc: "#8a5a2b", estilo: "tentaculos", novo: true },
  { id: "acropora", nome: "Acropora", sci: "Acropora sp.", tipo: "corais", preco: 249.9, tam: "Frag", temp: "SPS", nivel: "Avançado", forma: "coral", cor: "#7a6bff", fin: "#b9a8ff", acc: "#5a4bd1", estilo: "galhos" },
  { id: "anemona", nome: "Anêmona Bubble Tip", sci: "Entacmaea quadricolor", tipo: "corais", preco: 199.9, tam: "8 cm", temp: "Anêmona", nivel: "Intermediário", forma: "anemone", cor: "#e0405a", fin: "#ff8fa0", acc: "#ffd2da" },

  // Invertebrados
  { id: "red-cherry", nome: "Camarão Red Cherry", sci: "Neocaridina davidi", tipo: "invertebrados", preco: 6.9, tam: "3 cm", temp: "Pacífico", nivel: "Iniciante", forma: "shrimp", cor: "#e0262f", fin: "#f0525a", padrao: "none" },
  { id: "amano", nome: "Camarão Amano", sci: "Caridina multidentata", tipo: "invertebrados", preco: 12.9, tam: "5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "shrimp", cor: "#b9b39a", fin: "#cfc9b2", padrao: "none" },
  { id: "cleaner", nome: "Camarão Limpador", sci: "Lysmata amboinensis", tipo: "invertebrados", preco: 129.9, tam: "6 cm", temp: "Pacífico (marinho)", nivel: "Iniciante", forma: "shrimp", cor: "#ffd629", fin: "#e0262f", padrao: "none" },
  { id: "neritina", nome: "Caramujo Neritina Zebra", sci: "Neritina natalensis", tipo: "invertebrados", preco: 14.9, tam: "2,5 cm", temp: "Pacífico", nivel: "Iniciante", forma: "snail", cor: "#d8a83a", fin: "#8a6a3a", acc: "#2a1d0e", padrao: "none" },
];

/* Plantas aquáticas
   exig: baixa | media | alta (exigência geral de luz, CO₂ e adubação)
   pos:  frente | meio | fundo | epifita | flutuante (onde vai no aquário)
   co2:  dispensavel | recomendado | obrigatorio
   cresc: Lento | Médio | Rápido
   forma (desenho): roseta | haste | musgo | tapete | flutuante | fita | bola
*/
const FILTROS_PLANTA = {
  exig: { nome: "Exigência", opcoes: [["baixa", "Baixa"], ["media", "Média"], ["alta", "Alta"]] },
  pos: { nome: "Posição", opcoes: [["frente", "Frente"], ["meio", "Meio"], ["fundo", "Fundo"], ["epifita", "Epífita (tronco/rocha)"], ["flutuante", "Flutuante"]] },
  co2: { nome: "CO₂", opcoes: [["dispensavel", "Dispensável"], ["recomendado", "Recomendado"], ["obrigatorio", "Obrigatório"]] },
};

const PLANTAS = [
  // Baixa exigência
  { id: "anubias", nome: "Anubias Nana", sci: "Anubias barteri var. nana", exig: "baixa", pos: "epifita", co2: "dispensavel", luz: "Baixa", cresc: "Lento", tam: "5–10 cm", preco: 29.9, forma: "roseta", cor: "#2f7a42" },
  { id: "java-fern", nome: "Samambaia de Java", sci: "Microsorum pteropus", exig: "baixa", pos: "epifita", co2: "dispensavel", luz: "Baixa", cresc: "Lento", tam: "15–30 cm", preco: 24.9, forma: "roseta", cor: "#3c9a52" },
  { id: "bucephalandra", nome: "Bucephalandra", sci: "Bucephalandra sp.", exig: "baixa", pos: "epifita", co2: "dispensavel", luz: "Baixa a média", cresc: "Lento", tam: "5–10 cm", preco: 49.9, forma: "roseta", cor: "#4a5a7a", novo: true },
  { id: "musgo", nome: "Musgo de Java", sci: "Taxiphyllum barbieri", exig: "baixa", pos: "epifita", co2: "dispensavel", luz: "Baixa", cresc: "Médio", tam: "Cobertura", preco: 19.9, forma: "musgo", cor: "#3a8a3a" },
  { id: "cripto", nome: "Criptocoryne Wendtii", sci: "Cryptocoryne wendtii", exig: "baixa", pos: "meio", co2: "dispensavel", luz: "Baixa a média", cresc: "Lento", tam: "10–20 cm", preco: 19.9, forma: "roseta", cor: "#8a6a3a" },
  { id: "espada", nome: "Espada Amazônica", sci: "Echinodorus grisebachii 'bleheri'", exig: "baixa", pos: "fundo", co2: "dispensavel", luz: "Média", cresc: "Médio", tam: "30–50 cm", preco: 29.9, forma: "roseta", cor: "#3f9a4a" },
  { id: "valisneria", nome: "Valisnéria Espiral", sci: "Vallisneria spiralis", exig: "baixa", pos: "fundo", co2: "dispensavel", luz: "Baixa a média", cresc: "Rápido", tam: "30–60 cm", preco: 14.9, forma: "fita", cor: "#5aa848" },
  { id: "elodea", nome: "Elódea", sci: "Egeria densa", exig: "baixa", pos: "fundo", co2: "dispensavel", luz: "Média", cresc: "Rápido", tam: "Até 1 m", preco: 9.9, forma: "haste", cor: "#4aa848" },
  { id: "marimo", nome: "Marimo", sci: "Aegagropila linnaei", exig: "baixa", pos: "frente", co2: "dispensavel", luz: "Baixa", cresc: "Lento", tam: "3–5 cm", preco: 24.9, forma: "bola", cor: "#2f7a3a" },
  { id: "salvinia", nome: "Salvínia", sci: "Salvinia minima", exig: "baixa", pos: "flutuante", co2: "dispensavel", luz: "Média", cresc: "Rápido", tam: "Superfície", preco: 9.9, forma: "flutuante", cor: "#6ab84a" },
  { id: "frogbit", nome: "Limnobium (Frogbit)", sci: "Limnobium laevigatum", exig: "baixa", pos: "flutuante", co2: "dispensavel", luz: "Média", cresc: "Rápido", tam: "Superfície", preco: 12.9, forma: "flutuante", cor: "#4f9a3a" },

  // Média exigência
  { id: "ludwigia", nome: "Ludwigia Repens", sci: "Ludwigia repens", exig: "media", pos: "fundo", co2: "recomendado", luz: "Média", cresc: "Médio", tam: "20–50 cm", preco: 14.9, forma: "haste", cor: "#b8503a" },
  { id: "rotala", nome: "Rotala Rotundifolia", sci: "Rotala rotundifolia", exig: "media", pos: "fundo", co2: "recomendado", luz: "Média a alta", cresc: "Rápido", tam: "20–40 cm", preco: 14.9, forma: "haste", cor: "#e0705a" },
  { id: "hydrocotyle", nome: "Hydrocotyle Tripartita", sci: "Hydrocotyle tripartita", exig: "media", pos: "meio", co2: "recomendado", luz: "Média", cresc: "Rápido", tam: "5–15 cm", preco: 19.9, forma: "tapete", cor: "#6ac85a" },
  { id: "alternanthera", nome: "Alternanthera Reineckii Mini", sci: "Alternanthera reineckii 'Mini'", exig: "media", pos: "meio", co2: "recomendado", luz: "Média a alta", cresc: "Lento", tam: "5–10 cm", preco: 24.9, forma: "roseta", cor: "#c8404a" },
  { id: "staurogyne", nome: "Staurogyne Repens", sci: "Staurogyne repens", exig: "media", pos: "frente", co2: "recomendado", luz: "Média", cresc: "Médio", tam: "5–10 cm", preco: 24.9, forma: "tapete", cor: "#3f9a4a" },
  { id: "eleocharis", nome: "Eleocharis Mini", sci: "Eleocharis parvula", exig: "media", pos: "frente", co2: "recomendado", luz: "Média a alta", cresc: "Médio", tam: "3–8 cm", preco: 24.9, forma: "fita", cor: "#7acf5a" },

  // Alta exigência
  { id: "monte-carlo", nome: "Monte Carlo", sci: "Micranthemum tweediei", exig: "alta", pos: "frente", co2: "obrigatorio", luz: "Alta", cresc: "Médio", tam: "Tapete 2–5 cm", preco: 34.9, forma: "tapete", cor: "#5fc85a", novo: true },
  { id: "cuba", nome: "Cuba (HC)", sci: "Hemianthus callitrichoides", exig: "alta", pos: "frente", co2: "obrigatorio", luz: "Alta", cresc: "Médio", tam: "Tapete 1–3 cm", preco: 39.9, forma: "tapete", cor: "#7ad85a" },
  { id: "glosso", nome: "Glossostigma", sci: "Glossostigma elatinoides", exig: "alta", pos: "frente", co2: "obrigatorio", luz: "Alta", cresc: "Rápido", tam: "Tapete 2–4 cm", preco: 34.9, forma: "tapete", cor: "#4ab84a" },
  { id: "macrandra", nome: "Rotala Macrandra", sci: "Rotala macrandra", exig: "alta", pos: "fundo", co2: "obrigatorio", luz: "Alta", cresc: "Médio", tam: "20–40 cm", preco: 29.9, forma: "haste", cor: "#d83a4a" },
  { id: "riccia", nome: "Riccia", sci: "Riccia fluitans", exig: "alta", pos: "flutuante", co2: "obrigatorio", luz: "Alta", cresc: "Rápido", tam: "Superfície ou tapete", preco: 19.9, forma: "musgo", cor: "#6ad84a" },
];

/* Categorias de produto
   icone: tanque | filtro | luz | termo | racao | frasco | teste | planta | rocha | rede | bomba | sal
*/
const CATEGORIAS = [
  { id: "aquarios", nome: "Aquários & Kits", desc: "Do bowl ao aquário grande", icone: "tanque" },
  { id: "equipamentos", nome: "Equipamentos", desc: "Filtros, bombas, luz e aquecimento", icone: "filtro" },
  { id: "racoes", nome: "Rações", desc: "Flocos, grânulos e congelados", icone: "racao" },
  { id: "saude", nome: "Saúde da água", desc: "Condicionadores, testes e remédios", icone: "teste" },
  { id: "paisagismo", nome: "Substratos & Decoração", desc: "Substrato, rochas, troncos e CO₂", icone: "rocha" },
  { id: "marinho", nome: "Linha Marinha & Reef", desc: "Sal, skimmer, suplementos e rochas", icone: "sal" },
  { id: "acessorios", nome: "Acessórios", desc: "Redes, sifões e limpeza", icone: "rede" },
];

const PRODUTOS = [
  // Aquários
  { id: "bowl", cat: "aquarios", nome: "Aquário Bowl 10 L para Iniciantes", marca: "Pronta entrega", preco: 119.9, icone: "tanque" },
  { id: "kit-60", cat: "aquarios", nome: "Kit Aquário 60 L Completo", marca: "Montado na loja", preco: 589.9, icone: "tanque" },
  { id: "aq-120", cat: "aquarios", nome: "Aquário 120 L com Tampa e Luminária", marca: "Boyu", preco: 1199.9, icone: "tanque" },
  { id: "reef-90", cat: "aquarios", nome: "Aquário Reef 90 cm com Sump", marca: "Sob consulta", preco: 3490.0, icone: "tanque" },

  // Equipamentos
  { id: "hangon", cat: "equipamentos", nome: "Filtro Hang-On HBL-501 400 L/h", marca: "SunSun", preco: 89.9, icone: "filtro" },
  { id: "canister", cat: "equipamentos", nome: "Filtro Canister HW-603B 1000 L/h com UV", marca: "SunSun", preco: 499.9, icone: "filtro" },
  { id: "termo-100", cat: "equipamentos", nome: "Termostato com Aquecedor 100 W", marca: "Hopar", preco: 54.9, icone: "termo" },
  { id: "led-60", cat: "equipamentos", nome: "Luminária LED para Plantado 60 cm", marca: "Chihiros", preco: 289.9, icone: "luz" },
  { id: "bomba-sub", cat: "equipamentos", nome: "Bomba Submersa 1500 L/h", marca: "Sarlo Better", preco: 129.9, icone: "bomba" },
  { id: "compressor", cat: "equipamentos", nome: "Compressor de Ar 2 Saídas", marca: "Boyu", preco: 59.9, icone: "bomba" },

  // Rações
  { id: "tetramin", cat: "racoes", nome: "TetraMin Flocos 52 g", marca: "Tetra", preco: 34.9, icone: "racao" },
  { id: "alcon-guppy", cat: "racoes", nome: "Alcon Guppy 20 g", marca: "Alcon", preco: 16.9, icone: "racao" },
  { id: "nutricon", cat: "racoes", nome: "Nutricon Ciclídeos Grânulos 150 g", marca: "Nutricon", preco: 39.9, icone: "racao" },
  { id: "artemia", cat: "racoes", nome: "Artêmia Congelada Blister 100 g", marca: "Congelados", preco: 24.9, icone: "racao" },

  // Saúde
  { id: "prime", cat: "saude", nome: "Condicionador Prime 100 ml", marca: "Seachem", preco: 59.9, icone: "frasco" },
  { id: "stability", cat: "saude", nome: "Bactérias Stability 250 ml", marca: "Seachem", preco: 79.9, icone: "frasco" },
  { id: "teste-ph", cat: "saude", nome: "Teste de pH Água Doce", marca: "Labcon", preco: 29.9, icone: "teste" },

  // Paisagismo
  { id: "substrato", cat: "paisagismo", nome: "Substrato Fértil para Plantado 5 kg", marca: "Fluval", preco: 159.9, icone: "rocha" },
  { id: "tronco", cat: "paisagismo", nome: "Tronco Natural Spider Wood (M)", marca: "Natural", preco: 49.9, icone: "rocha" },
  { id: "co2", cat: "paisagismo", nome: "Cilindro de CO₂ 2 kg com Regulador", marca: "Soma", preco: 639.9, icone: "termo" },

  // Marinho
  { id: "sal", cat: "marinho", nome: "Sal Marinho Coral Pro 7 kg", marca: "Red Sea", preco: 279.9, icone: "sal" },
  { id: "skimmer", cat: "marinho", nome: "Skimmer para Sump até 300 L", marca: "Bubble Magus", preco: 899.9, icone: "bomba" },
  { id: "rocha-seca", cat: "marinho", nome: "Rocha Marinha Seca (kg)", marca: "Natural", preco: 39.9, icone: "rocha" },
  { id: "reef-foundation", cat: "marinho", nome: "Suplemento Reef Foundation A 500 ml", marca: "Red Sea", preco: 149.9, icone: "frasco" },
  { id: "teste-kh", cat: "marinho", nome: "Teste de KH/Alcalinidade Marinho", marca: "Salifert", preco: 119.9, icone: "teste" },

  // Acessórios
  { id: "rede", cat: "acessorios", nome: "Rede para Aquário 10 cm", marca: "Fish Net", preco: 16.9, icone: "rede" },
  { id: "sifao", cat: "acessorios", nome: "Sifão Limpador de Cascalho", marca: "Boyu", preco: 34.9, icone: "rede" },
  { id: "ima", cat: "acessorios", nome: "Limpador Magnético de Vidro (M)", marca: "Boyu", preco: 39.9, icone: "rede" },
];

/* Vídeos do YouTube da loja (id do vídeo) */
const VIDEOS = [
  { id: "Eexg0gZjzPU", titulo: "Conheça a Aquário Way! Um paraíso para quem ama aquários" },
  { id: "E9OO-nwsVus", titulo: "Como a Aquário Way mantém centenas de peixes? Tour pelas baterias" },
  { id: "CRTf9LT_gR8", titulo: "Como montar um aquário bowl para iniciantes" },
  { id: "5bv911b--Ts", titulo: "Montando um aquário para mudskipper" },
];
