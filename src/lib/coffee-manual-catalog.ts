// Candidate identifiers are not verified manual links. Catalog entries are recorded separately.
export type CoffeeManualEntry={brand:string;model:string;status:"candidate"|"catalog";catalog?:string};
export const coffeeManualCatalog:CoffeeManualEntry[]=[
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.110.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.110.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 3000.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 4000.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.460 S",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.55.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.75.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.61.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.81.TB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 450.55.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 450.86.T",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC685.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC785.GY",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC9155.MB",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2220/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2231/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3246/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5447/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4349/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP1220/00",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3347/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5547/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8827/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8650/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8917/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8927/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7685/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM6585/00",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM8785/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8751/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Bosch",
    "model": "TES50129RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50328RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS30129RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS30321RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS65621RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIE20119",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE653M11RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE657319RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE651209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP503R09",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI9553X1RW",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "E8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E6",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ENA 8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "S8",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Z10",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "D6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "J8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E4",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8108",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8150",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8160",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8298",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8908",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA891D",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Solo",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo CI",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Barista TS Smart",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Passione OT",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Avanza",
    "status": "candidate"
  },
  {
    "brand": "Nivona",
    "model": "NICR 520",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 530",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 550",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 660",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 690",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 790",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 820",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 930",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2060AC",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2040S",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1518AE",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 3200.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 3300",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 3500.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 4200.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 4500",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 5400",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 5500",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 5600",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 5700",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 6600",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 6620",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 6700",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 6900.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 21.116.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.112.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.320.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.360.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.120.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.210.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.420.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 25.462.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 28.465",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.50.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.35.W",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.55.W",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 370.85.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 380.85.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.21.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.22.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.31.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.42.TB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.51.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.63.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 290.83.TB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 292.33.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 293.52.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 310.60.GB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 320.60.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 320.70.TB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 450.65.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 450.76.T",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 550.55.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 550.75.MS",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 556.55.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 650.55.MS",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 650.85 MS",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 610.75.MB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 22.110.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 29.620.SB",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 155",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 156.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 221.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 250.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 270",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 680.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 685.BK",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 685.R",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 685.W",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 885.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 9255.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 9335.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 9355.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EC 9665.M",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECP 31.21",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECP 33.21",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECP 35.31",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECO 311.BK",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "BCO 410",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "BCO 420",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "BCO 421",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 80.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 85.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 125.S",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 167.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 267.BAE",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 500.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 510.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "EN 650.B",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ENV 120.B",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP1200/00",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP1220/04",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP1221/20",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP1224/00",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2020/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2021/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2030/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2221/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2224/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2230/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2235/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2330/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2331/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2333/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2334/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP2341/10",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3221/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3226/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3241/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3243/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3249/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3321/40",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3341/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3343/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3349/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4321/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4324/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4327/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4341/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4343/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4346/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4441/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4443/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP4446/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5441/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5443/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5444/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5446/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5447/94",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5541/50",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5543/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5544/90",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP5546/70",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "EP3221/44",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8649/01",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8651/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8652/59",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8743/19",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8745/19",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8747/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8825/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8826/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8828/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8831/01",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8842/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8844/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD8847/09",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD7767/00",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD7769/00",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD7459/20",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD7432/20",
    "status": "candidate"
  },
  {
    "brand": "Philips",
    "model": "HD7462/20",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8743/11",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8745/11",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8750/19",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8753/19",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8755/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8761/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8762/19",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8763/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8773/47",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8837/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8854/09",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8942/11",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8965/01",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "HD8967/01",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM3054/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM3061/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5470/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5473/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5480/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5460/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5560/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5580/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM5588/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7480/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7683/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7684/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7686/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM7680/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM8889/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM8885/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM8780/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM6580/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM6582/10",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "SM6680/00",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Aulika Top",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Aulika Focus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Aulika Evo Top",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Aulika Evo Focus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Royal OTC",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Royal Plus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Royal Black",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Royal Professional",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Royal Cappuccino",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Magic Comfort Plus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Vienna Plus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Incanto Classic",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Odea Go",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Odea Giro",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Talea Giro",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Talea Ring",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Xsmall",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Lirika",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Lirika Plus",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Lirika One Touch Cappuccino",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Phedra Evo",
    "status": "candidate"
  },
  {
    "brand": "Saeco",
    "model": "Idea Restyle",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA5201",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA5309",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA5401",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA5601",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA5809",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA6001",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA6301",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA6401",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA6701",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TCA6801",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50159DE",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50221RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50321RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50521RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50621RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES50651DE",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES51521RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES60321RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES60523RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES60729RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES71221RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES71525RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES80323RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TES80721RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS30329RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS30521RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS65429RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIS65729RW",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIE20301",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIE20504",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIE20109",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TIE20129",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "CTL636ES1",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "CTL636EB1",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "CTL7181B0",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "CTL7181W0",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TKP30101",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TAS1002",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TAS1402",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TAS3202",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TAS6502",
    "status": "candidate"
  },
  {
    "brand": "Bosch",
    "model": "TAS4502",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK52001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK53009",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK54001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK58001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK60001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK64001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK68001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TK69001",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE501201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE503201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE506209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE515201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE603201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE605209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE607203RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE613209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE615209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE617203RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE653311RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE655203RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE657313RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE658209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE703201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE706209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE711209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE716211RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE803209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TE806201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI903209RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI905201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI907201RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI909701HC",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI923309RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI9553X9RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TI9573X1RW",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP501R09",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP503R04",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP507R04",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP515R01",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP516R01",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TP517R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ503R01",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ505R09",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ507R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ705R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ707R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ903R09",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ905R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "TQ907R03",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "CT636LES1",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "CT636LEW1",
    "status": "candidate"
  },
  {
    "brand": "Siemens",
    "model": "CT718L1B0",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8000",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8010",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8050",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8080",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8105",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8110",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8118",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8155",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8161",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA816031",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8170",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8178",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA819E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8200",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8245",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8250",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA826E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA829D",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA829E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8320",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA838E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8400",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA850B",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA850E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8808",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA880E",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA8918",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA891C",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA892D",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA893D",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA895N",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA897B",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA9108",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA9128",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA913B",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA9218",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA9308",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "EA9408",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP3208",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP3440",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP442C",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP444G",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP5620",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "XP5240",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP100B",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP1201",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP123B",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP1708",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP2308",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP2401",
    "status": "candidate"
  },
  {
    "brand": "Krups",
    "model": "KP3408",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Bistro",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Lounge",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Lattea",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Solo & Milk",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Solo & Perfect Milk",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Gourmet",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Varianza CSP",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Varianza CS",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Passione",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Passione OT",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Barista T",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Caffeo Barista TS",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Barista T Smart",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Purista F230",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Avanza F270",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Latticia OT F300",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "CI Touch F630",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "LatteSelect F630",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "AromaFresh 1021",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "AromaFresh II",
    "status": "candidate"
  },
  {
    "brand": "Melitta",
    "model": "Aromaboy",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C5",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C50",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C65",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C70",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa C90",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa D40",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E40",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E45",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E55",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E65",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E70",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa E75",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa F7",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa F8",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa F70",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa J5",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa J7",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa J9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa J9.3",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa S70",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa S75",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa S85",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa S90",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa S95",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa XJ9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa X9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa Z7",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Impressa Z9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA 3",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA 7",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA 9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA Micro 1",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA Micro 5",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "ENA Micro 9",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "D4",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "D60",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "E80",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E800",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "E8 EC",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "E8 EB",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "E6 EC",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "S8 EA",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "S8 EB",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "J6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "J8 twin",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Z6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "Z8",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "GIGA 6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "GIGA 10",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "GIGA X3",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "GIGA X7",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "GIGA X8",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "WE6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "WE8",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "W4",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "X6",
    "status": "candidate"
  },
  {
    "brand": "Jura",
    "model": "X8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "X10",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Miele",
    "model": "CM 5000",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5100",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5200",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5300",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5310",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5400",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5410",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5500",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5510",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 5710",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6110",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6150",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6160",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6300",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6310",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6350",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6360",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 6560",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7300",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7350",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7500",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7550",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7600",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CM 7750",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 2650",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 2660",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 4060",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 4080",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 5060",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 5065",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 6401",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 6405",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 6800",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 6805",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 7440",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 7445",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 7840",
    "status": "candidate"
  },
  {
    "brand": "Miele",
    "model": "CVA 7845",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Classic",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Classic Pro",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Classic Evo Pro",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "New Classic",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Baby",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Baby Twin",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Evolution",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Carezza Deluxe",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Viva Style",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Viva Deluxe",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Gran Gaggia",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Brera",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Anima",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Anima Deluxe",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Anima Prestige",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Magenta Plus",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Magenta Milk",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Magenta Prestige",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Cadorna Style",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Cadorna Plus",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Cadorna Milk",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Cadorna Prestige",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Accademia",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Babila",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Naviglio",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Velasca",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Velasca Prestige",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Syncrony Logic",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Titanium",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Platinum Swing",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Platinum Vision",
    "status": "candidate"
  },
  {
    "brand": "Gaggia",
    "model": "Unica",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2030S",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2056AC",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2065AC",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2070AC",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2080AC",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-polaris/"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2081AC",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-polaris/"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2090AC",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1515E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1516E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1517AE",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1520AE",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1521E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1523E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1525E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1535E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1540AE",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1541AE",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 1605E",
    "status": "candidate"
  },
  {
    "brand": "Polaris",
    "model": "PCM 4005A",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "ECF01",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "ECF02",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC01",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC02",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC03",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC11",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC12",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "BCC13",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "EMC02",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "CMS4303X",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "CMS4604NR",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "DCF02",
    "status": "candidate"
  },
  {
    "brand": "Smeg",
    "model": "DCF01",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES020",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES021",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES024",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES029",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES470",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "ES621",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM020",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM024",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM030",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM040",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM200",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM300",
    "status": "candidate"
  },
  {
    "brand": "Kenwood",
    "model": "CM650",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C700",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C701",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C702",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C703",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C704",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C705",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C706",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C730",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C731",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C732",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C800",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C801",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C802",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C803",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C804",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C805",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C806",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C807",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C808",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C810",
    "status": "candidate"
  },
  {
    "brand": "Bork",
    "model": "C820",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Essenza Mini C30",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Essenza Mini D30",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Pixie C60",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Pixie D60",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Inissia C40",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Inissia D40",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Citiz C110",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Citiz D110",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Citiz & Milk",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Lattissima One",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Lattissima Touch",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Lattissima Pro",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Gran Lattissima",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Creatista Plus",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Creatista Pro",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Vertuo",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Vertuo Plus",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Vertuo Next",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Vertuo Pop",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Vertuo Creatista",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "U C50",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "U D50",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Prodigio",
    "status": "candidate"
  },
  {
    "brand": "Nespresso",
    "model": "Expert",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "Trevi Chiara",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "Trevi Automatica",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "Villa",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "Villa Spidem",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "My Coffee",
    "status": "candidate"
  },
  {
    "brand": "Spidem",
    "model": "Divina",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1313",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1318",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1324",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1329",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1337",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1380",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1381",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1389",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1398",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1342",
    "status": "candidate"
  },
  {
    "brand": "Ariete",
    "model": "1344",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1502",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1503",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1507",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1511",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1512",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1517",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1518",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1521",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1525",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1526",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1527",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1528",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1530",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1532",
    "status": "candidate"
  },
  {
    "brand": "Redmond",
    "model": "RCM-1534",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-702",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-703",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-706",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-708",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-709",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-710",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-718",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-719",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-720",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-723",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-737",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-739",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-740",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-742",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-743",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-744",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-745",
    "status": "candidate"
  },
  {
    "brand": "Kitfort",
    "model": "КТ-746",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "1100 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "1200 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "1300 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "1500 S+",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "2000 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "3000 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "5000 S+",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "8000 S",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "9000 S+",
    "status": "candidate"
  },
  {
    "brand": "WMF",
    "model": "espresso",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "A300",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "A400",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "A600",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "A800",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "A1000",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "S700",
    "status": "candidate"
  },
  {
    "brand": "Franke",
    "model": "FoamMaster 800",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Club",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Prime",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Soul",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Art",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Art Plus",
    "status": "candidate"
  },
  {
    "brand": "Schaerer",
    "model": "Coffee Vito",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "Linea Mini",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "Linea Micra",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "Linea Classic",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "Linea PB",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "GB5",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "Strada",
    "status": "candidate"
  },
  {
    "brand": "La Marzocco",
    "model": "GS3",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Silvia",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Silvia Pro",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Silvia Pro X",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Classe 5",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Classe 7",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Classe 9",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Classe 11",
    "status": "candidate"
  },
  {
    "brand": "Rancilio",
    "model": "Epoca",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Oscar",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Oscar II",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Musica",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Appia II",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Appia Life",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Aurelia II",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Aurelia Wave",
    "status": "candidate"
  },
  {
    "brand": "Nuova Simonelli",
    "model": "Prontobar",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "BlueDot",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "Armonia",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "Optima",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "Optima Ultra",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "Bubble",
    "status": "candidate"
  },
  {
    "brand": "Carimali",
    "model": "Diva",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "EBC54524AX",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "EBC54514AX",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "KBC65T",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "KBC85X",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "EKF7700",
    "status": "candidate"
  },
  {
    "brand": "Electrolux",
    "model": "EKF7800",
    "status": "candidate"
  },
  {
    "brand": "AEG",
    "model": "PE4541-M",
    "status": "candidate"
  },
  {
    "brand": "AEG",
    "model": "PE4551-M",
    "status": "candidate"
  },
  {
    "brand": "AEG",
    "model": "KKE884500M",
    "status": "candidate"
  },
  {
    "brand": "AEG",
    "model": "KKE884500B",
    "status": "candidate"
  },
  {
    "brand": "AEG",
    "model": "KKK994500M",
    "status": "candidate"
  },
  {
    "brand": "NEFF",
    "model": "C15KS61N0",
    "status": "candidate"
  },
  {
    "brand": "NEFF",
    "model": "C17KS61N0",
    "status": "candidate"
  },
  {
    "brand": "NEFF",
    "model": "C17KS61H0",
    "status": "candidate"
  },
  {
    "brand": "NEFF",
    "model": "CL4TT11N0",
    "status": "candidate"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 21.117 SB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 21.117 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 BLB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 YEB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 GRB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 BWB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 36.365 M",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 36.365 MB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.420 SW",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 28.465 M",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 RB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 26.455 WB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 44.620 S",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 44.660 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 45.760 W",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 29.660 SB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 29.510 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 29.510 SB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.464 S",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 36.364 M",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 28.464 M",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 44.624 S",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 45.764 W",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ESAM 6704",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 44.664 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 650.75 MS",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 350.15 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.460 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 22.105 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 370.95 T",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ETAM 29.513 WB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 370.95 S",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.460 W",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 23.460 SB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 610.74 MB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 610.55 SB",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "DeLonghi",
    "model": "ECAM 370.70 B",
    "status": "catalog",
    "catalog": "https://www.delonghi.ua/ru/delonghi-instructions"
  },
  {
    "brand": "Nivona",
    "model": "NICR 555",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 560",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 626",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 630",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 635",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 646",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 656",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 670",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 680",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 695",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 740",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 745",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 756",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 757",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 758",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 759",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 767",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 768",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 769",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 770",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 778",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 779",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 788",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 789",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 795",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 796",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 799",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 821",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 825",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 830",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 838",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 840",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 842",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 845",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 848",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 850",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 858",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 859",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 877",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 960",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 970",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 1030",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NICR 1040",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NIVO 8101",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NIVO 8103",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Nivona",
    "model": "NIVO 8107",
    "status": "catalog",
    "catalog": "https://tvs-service.ru/instruktsii-nivona"
  },
  {
    "brand": "Jura",
    "model": "Z10 EB",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ENA 8 EC",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ENA 4",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ONO",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "C8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "C9",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "W8",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "X4",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E10",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E20",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E25",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E85",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ENA 5",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "XF50",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "F5",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "F50",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "F9",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "F90",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "S7",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "S9",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "XS90",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "XS95",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "Z5",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "A1",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "A100",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "A7",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "E60",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "ENA Micro 90",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "GIGA 5",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "Impressa A5",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Jura",
    "model": "Impressa C60",
    "status": "catalog",
    "catalog": "https://infojura.ru/instructions/"
  },
  {
    "brand": "Saeco",
    "model": "HD8752/49",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8756/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8754/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8884/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8887/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8888/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8768/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8769/01",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8769/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8886/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8833/31",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8836/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8852/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8856/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8859/01",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8858/01",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8857/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8855/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8912/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8916/19",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8916/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8919/59",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8920/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8930/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8925/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8928/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM5570/10",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM5572/10",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM5573/10",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8944/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8946/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM7580/00",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8953/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8954/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8964/01",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8966/11",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8975/01",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "HD8969/09",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM6480/00",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM6582/30",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM6580/20",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Saeco",
    "model": "SM6580/10",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Philips",
    "model": "EP3559/00",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Philips",
    "model": "EP3559/10",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Philips",
    "model": "HD7690/30",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Philips",
    "model": "HD7690/90",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Philips",
    "model": "HD7751/00",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-philips/"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2041SW",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-polaris/"
  },
  {
    "brand": "Polaris",
    "model": "PACM 2055AC",
    "status": "catalog",
    "catalog": "https://coffee-car.ru/instruktsii-dlja-kofemashin-polaris/"
  }
];
export const coffeeRussianSources:Record<string,string>={"DeLonghi":"https://www.delonghi.ua/ru/delonghi-instructions","Nivona":"https://nivona.ru/page/instruktsii","Jura":"https://infojura.ru/instructions/","Philips":"https://www.philips.ru/c-w/support-home/coffee.html","Saeco":"https://www.philips.ru/c-w/support-home/coffee.html","Polaris":"https://polaris.ru/catalog/kofemashiny/","Miele":"https://miele.com.ru/catalog/kofemashiny/"};
