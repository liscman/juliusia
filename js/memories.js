const memories = [
    {
        id: "18_juliusi-080826",
        title: "18 Juliusi",
        date: "2026-08-08",
        dateLabel: "8 sierpnia 2026",
        coords: [51.158352, 16.160586],
        description: "No co mam ci powewiedzieć. Stara już jesteś",
        images: imagesByMemory["18_juliusi-080826"] || []
    },
    {
        id: "18_oli-121226",
        title: "18 Oli",
        date: "2026-12-12",
        dateLabel: "12 grudnia 2026",
        coords: [51.05844512076761, 16.137137656451067],
        description: "Wyszła z tego lepsza impreza niż się zapowiadało",
        images: imagesByMemory["18_oli-121226"] || []
    },
    {
        id: "dayzero-170526",
        title: "Nie pomyliłem daty!",
        date: "2026-05-17",
        dateLabel: "17 maja 2026",
        coords: [51.15711344674404, 16.166421773310304],
        description: "Zajebiście zrobiłem że wtedy przyjechałem do tych twoich Złotnik",
        images: []
    },
    {
        id: "bilard_z_kubusiem-140726",
        title: "Bilard z Kubusiem",
        date: "2026-07-14",
        dateLabel: "14 lipca 2026",
        coords: [51.20582243730135, 16.158870433499114],
        description: "To sie nie liczyło jako obiecany bilard bo mówiłem że we dwójke, a nie że ktoś jeszcze",
        images: imagesByMemory["bilard_z_kubusiem-140726"] || []
    },
    {
        id: "dni_legnicy-260626",
        title: "Dni Legnicy",
        date: "2026-06-26",
        dateLabel: "26 czerwca 2026",
        coords: [51.20169935728526, 16.167350173348023],
        description: "Aż mi się przypomina jaka lampa była wtedy",
        images: imagesByMemory["dni_legnicy-260626"] || []
    },
    {
        id: "dni_lubina-190626",
        title: "Dni Lubina",
        date: "2026-06-19",
        dateLabel: "19 czerwca 2026",
        coords: [51.39491279213025, 16.209081687976862],
        description: "Burza? Przejdzie bokiem...",
        images: imagesByMemory["dni_lubina-190626"] || []
    },
    {
        id: "drugi_wyjazd_wro-250626",
        title: "Drugi wyjazd do Wro",
        date: "2026-06-25",
        dateLabel: "25 czerwca 2026",
        coords: [51.11948533378472, 16.990142082977673],
        description: "Sprawdzałem wszystkie swoje bilety KD by sprawdzić czy ten wyjazd na pewno był drugi, a nie pierwszy ale chyba się nie pomyliłem",
        images: imagesByMemory["drugi_wyjazd_wro-250626"] || []
    },
    {
        id: "grill_u_kubusia-310726",
        title: "Grill u Kubusia",
        date: "2026-07-31",
        dateLabel: "31 lipca 2026",
        coords: [51.2080767455192, 16.203984479117658],
        description: "Grill u Gawrona tyle że Gawron to nie macho tylko pizda",
        images: imagesByMemory["grill_u_kubusia-310726"] || []
    },
    {
        id: "hellwin-241026",
        title: "Hellwin",
        date: "2026-10-24",
        dateLabel: "24 października 2026",
        coords: [51.194797308749145, 16.246481125583195],
        description: "Najlepszy to był Franio co mu się chyba matka boska objawiła w wodzie w kiblu",
        images: imagesByMemory["hellwin-241026"] || []
    },
    {
        id: "impreza_8_maja-080526",
        title: "Impreza 8 majowa",
        date: "2026-05-08",
        dateLabel: "8 maja 2026",
        coords: [51.15841303705197, 16.160857395018027],
        description: "Impreza w środku matur? Good idea (Chlałem i zdałem lepiej niż 40%)",
        images: imagesByMemory["impreza_8_maja-080526"] || []
    },
    {
        id: "impreza_czwartkowa-230726",
        title: "Impreza czwartkowa",
        date: "2026-07-23",
        dateLabel: "23 lipca 2026",
        coords: [51.20224008664727, 16.182068491585234],
        description: "Ja nadal czekam na impreze z okazji wtorku",
        images: imagesByMemory["impreza_czwartkowa-230726"] || []
    },
    {
        id: "jarmark-051226",
        title: "Jarmark we wro",
        date: "2026-12-05",
        dateLabel: "5 grudnia 2026",
        coords: [51.10972229106043, 17.032969128749052],
        description: "Za zimno było zdecydowanie",
        images: imagesByMemory["jarmark-051226"] || []
    },
    {
        id: "jelenia_gora-260926",
        title: "Jelenia Góra",
        date: "2026-09-26",
        dateLabel: "26 września 2026",
        coords: [50.903091842419585, 15.73437435464893],
        description: "Pamiętaj że jak następnym razem będziemy to idziemy do Kobe",
        images: imagesByMemory["jelenia_gora-260926"] || []
    },
    {
        id: "karpacz-260926",
        title: "Karpacz",
        date: "2026-09-26",
        dateLabel: "26 września 2026",
        coords: [50.774712923557296, 15.753248628595077],
        description: "Ja naprawde chciałem zejść tamtą stroną górki",
        images: imagesByMemory["karpacz-260926"] || []
    },
    {
        id: "ministerstwo_kibel",
        title: "Ministerstwo",
        date: "2026-11-28",
        dateLabel: "28 listopada 2026",
        coords: [51.208085846570064, 16.160195978922445],
        description: "Czemu myśmy weszli razem do kibla i się nawet nie ruchneli?",
        images: imagesByMemory["ministerstwo_kibel"] || []
    },
    {
        id: "misiowa_legnica-281026",
        title: "Misiowa Legnica",
        date: "2026-10-28",
        dateLabel: "28 października 2026",
        coords: [51.20825574902721, 16.163131005250992],
        description: "Ta mini wycieczka wyszła mnie zdecydowanie za drogo",
        images: imagesByMemory["misiowa_legnica-281026"] || []
    },
    {
        id: "moja_chata-300626",
        title: "Random experience w mojej chacie",
        date: "2026-06-30",
        dateLabel: "30 czerwca 2026",
        coords: [51.20220347698084, 16.18198546600722],
        description: "No tutaj nazwa mówi chyba wszystko",
        images: imagesByMemory["moja_chata-300626"] || []
    },
    {
        id: "most-100726",
        title: "Chlanie pod mostem",
        date: "2026-07-10",
        dateLabel: "10 lipca 2026",
        coords: [51.202685265604366, 16.17293297679534],
        description: "Ale ty się wtedy najebałaś",
        images: imagesByMemory["most-100726"] || []
    },
    {
        id: "niepold-290826",
        title: "Niepold",
        date: "2026-08-29",
        dateLabel: "29 sierpnia 2026",
        coords: [51.110152763422626, 17.025378235167615],
        description: "Trzeba znowu na kluby pójść",
        images: imagesByMemory["niepold-290826"] || []
    },
    {
        id: "ognisko-020526",
        title: "Ognisko",
        date: "2026-05-02",
        dateLabel: "2 maja 2026",
        coords: [51.19817850813587, 16.131777295314272],
        description: "Wisisz mi koc jak coś",
        images: imagesByMemory["ognisko-020526"] || []
    },
    {
        id: "partyhouse-031026",
        title: "Zgon na Partyhouse",
        date: "2026-10-03",
        dateLabel: "3 października 2026",
        coords: [51.20757066615107, 16.155913175526997],
        description: "Tego zgona to akurat przez ciebie miałem bo se poszłaś",
        images: imagesByMemory["partyhouse-031026"] || []
    },
    {
        id: "pierwsza_impreza-140326",
        title: "Pierwsza impreza",
        date: "2026-03-14",
        dateLabel: "14 marca 2026",
        coords: [51.2020932347956, 16.181965022820954],
        description: "Na spontanie to najlszepsze imprezy wychodzą",
        images: imagesByMemory["pierwsza_impreza-140326"] || []
    },
    {
        id: "pierwsze_spotkanie-280226",
        title: "Pierwsze spotkanie",
        date: "2026-02-28",
        dateLabel: "28 lutego 2026",
        coords: [51.20319438558425, 16.19401839465551],
        description: "Ale mieliśmy farta że się wtedy spotkaliśmy",
        images: imagesByMemory["pierwsze_spotkanie-280226"] || []
    },
    {
        id: "policyjne_wyjscie-051226",
        title: "Policyjne wyjście",
        date: "2026-12-05",
        dateLabel: "5 grudnia 2026",
        coords: [51.21069092833856, 16.162112422387015],
        description: "Jakbyś przyszła 5 minut wcześniej to by nas zgarneli",
        images: imagesByMemory["policyjne_wyjscie-051226"] || []
    },
    {
        id: "sushi-070726",
        title: "Sushi",
        date: "2026-07-07",
        dateLabel: "7 lipca 2026",
        coords: [51.2088614520439, 16.169859715618003],
        description: "Nie lubie suszi",
        images: imagesByMemory["sushi-070726"] || []
    },
    {
        id: "wodospad-300726",
        title: "Wodospad",
        date: "2026-07-30",
        dateLabel: "30 lipca 2026",
        coords: [51.177044635388185, 16.150828657694696],
        description: "To wyście się spóźnili bo ja na was czekałem",
        images: imagesByMemory["wodospad-300726"] || []
    },
    {
        id: "wro_before_hellwin-221026",
        title: "Wrocław przed Hellwin",
        date: "2026-10-22",
        dateLabel: "22 października 2026",
        coords: [51.11509895694516, 17.00154937216199],
        description: "Sukienke wybrałaś zajebistą i chuj że zdjęcie wstawiłem tej drugiej (tej lepszej nie mogłem znaleźć)",
        images: imagesByMemory["wro_before_hellwin-221026"] || []
    },
    {
        id: "zdjecie_z_dymem-191226",
        title: "Udane zadymione zdjęcie z dymem",
        date: "2026-12-19",
        dateLabel: "19 grudnia 2026",
        coords: [51.202170018238505, 16.18183351457759],
        description: "Gratulacje! W końcu ci się udało",
        images: imagesByMemory["zdjecie_z_dymem-191226"] || []
    }
];