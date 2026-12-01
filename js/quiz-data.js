const quizData = [
    {
        question: "W którym roku urodził się Piłsudski?",
        options: [
            "a) 1867",
            "b) 1861",
            "c) 1890"
        ],
        correct: 0,
        explanation: "Józef Piłsudski urodził się 05.12.1867 roku w Zułowie."
    },
    {
        question: "Czy Piłsudski brał udział w powstawaniu styczniowym?",
        options: [
            "a) tak",
            "b) nie"
        ],
        correct: 1,
        explanation: "Nie, Piłsudski urodził się 4 lata po wybuchu powstania."
    },
    {
        question: "Polska odzyskała niepodległość...",
        options: [
            "a) 01.01.1918",
            "b) 03.05.1918",
            "c) 11.11.1918"
        ],
        correct: 2,
        explanation: "11.11.1918 - Rada Regencyjna przekazała Piłsudskiemu naczelne dowództwo nad wojskami. Tego samego dnia podpisano rozejm w Compiègne kończący I wojnę światową."
    },
    {
        question: "Piłsudski otrzymał pełnię władzy jako?",
        options: [
            "a) premier",
            "b) prezydent",
            "c) naczelnik państwa"
        ],
        correct: 2,
        explanation: "Naczelnik państwa - Piłsudski zajmował ten urząd w latach 1918-1922. Nazwa jest odwołaniem do urzędu Naczelnika Siły Zbrojnej Narodowej (Tadeusza Kościuszki) z okresu insurekcji kościuszkowskiej."
    },
    {
        question: "Polska odzyskała niepodległość po?",
        options: [
            "a) 123 latach",
            "b) 132 latach",
            "c) 150 latach"
        ],
        correct: 0,
        explanation: "Po 123 latach zaborów."
    },
    {
        question: "W jakiej partii politycznej działał Piłsudski na przełomie XIX i XX wieku?",
        options: [
            "a) Narodowej Demokracji",
            "b) Polskie Stronnictwo Ludowe",
            "c) Socjaldemokracji Królestwa Polskiego i Litwy",
            "d) Polskiej Partii Socjalistycznej"
        ],
        correct: 3,
        explanation: "Józef Piłsudski był związany z Polską Partią Socjalistyczną (PPS). Dołączył do partii na początku lat 90 XIX wieku. W partii był m.in. redaktorem naczelnym \"Robotnika\"."
    },
    {
        question: "W skutek jakiego wydarzenia w 1917 roku Piłsudski został aresztowany i osadzony w Magdeburgu?",
        options: [
            "a) zamachu majowego",
            "b) podpisania traktatu w Brześciu",
            "c) kryzysu przysięgowego"
        ],
        correct: 2,
        explanation: "Piłsudski trafił do Magdeburga po kryzysie przysięgowym kiedy I i III Brygada Legionów odmówiła złożenia przysięgi cesarzom Niemiec i Austro-Węgier."
    },
    {
        question: "W którym roku doszło do przewrotu majowego?",
        options: [
            "a) 1921",
            "b) 1926",
            "c) 1930"
        ],
        correct: 1,
        explanation: "Doszło do niego 12-15.05.1926 po serii kryzysów gabinetowych. Przewrót nosił znamiona wojny domowej."
    },
    {
        question: "Jaki akt prawny przyznający nadrzędną rolę prezydentowi państwa uchwalono w 1935 roku?",
        options: [
            "a) Mała Konstytucja z 1919 roku",
            "b) konstytucja marcowa z 1921 roku",
            "c) Konstytucja kwietniowa z 1935 roku"
        ],
        correct: 2,
        explanation: "Konstytucja kwietniowa uchwalona 23.04.1935 roku. Wprowadzała nadrzędną rolę prezydenta, który miał odpowiadać jedynie przed Bogiem i historią."
    },
    {
        question: "Kiedy zmarł Józef Piłsudski?",
        options: [
            "a) 12 maja 1934",
            "b) 12 maja 1935",
            "c) 12 maja 1936"
        ],
        correct: 1,
        explanation: "Piłsudski zmarł 12 maja 1935 roku z powodu złośliwego nowotworu żołądka z przerzutami do wątroby."
    }
];

const TRUE_FALSE_QUESTIONS = [
    {
        id: 1,
        statement: "Józef Piłsudski urodził się w Zułowie na Wileńszczyźnie w 1867 roku.",
        isTrue: true,
        explanation: "Józef Piłsudski przyszedł na świat 5 grudnia 1867 roku w Zułowie (ówczesny zabór rosyjski, na Wileńszczyźnie)."
    },
    {
        id: 2,
        statement: "W młodości Piłsudski był zesłany na Syberię za udział w spisku mającym na celu zamach na cara Aleksandra III.",
        isTrue: true,
        explanation: "W 1887 roku został aresztowany pod zarzutem współudziału w spisku (tzw. spisku frakcji terrorystycznej Narodnej Woli) i skazany na 5 lat zesłania na Syberię."
    },
    {
        id: 3,
        statement: "Józef Piłsudski był jednym z założycieli i liderów Polskiej Partii Socjalistycznej (PPS).",
        isTrue: true,
        explanation: "Piłsudski należał do czołowych działaczy PPS i kierował jej nurtem niepodległościowym, łącząc walkę o prawa robotników z dążeniem do odzyskania niepodległości."
    },
    {
        id: 4,
        statement: "Przed I wojną światową Piłsudski współtworzył polskie organizacje paramilitarne, takie jak Związek Walki Czynnej i Związek Strzelecki.",
        isTrue: true,
        explanation: "Tworzył kadry przyszłego wojska polskiego, szkoląc młodzież w Związku Walki Czynnej (2008) oraz Związku Strzeleckim (1910)."
    },
    {
        id: 5,
        statement: "W sierpniu 1914 roku na czele Pierwszej Kompanii Kadrowej wkroczył do Królestwa Polskiego, dążąc do wywołania powstania przeciwko Rosji.",
        isTrue: true,
        explanation: "6 sierpnia 1914 roku I Kompania Kadrowa przekroczyła granicę zaborów w Michałowicach, rozpoczynając czyn zbrojny Legionów."
    },
    {
        id: 6,
        statement: "Piłsudski bez zastrzeżeń złożył przysięgę na wierność cesarzom Niemiec i Austro-Węgier podczas kryzysu przysięgowego w 1917 roku.",
        isTrue: false,
        explanation: "To fałsz – w lipcu 1917 roku Piłsudski i większość legionistów z Królestwa odmówili złożenia przysięgi na „braterstwo broni” z państwami centralnymi, co doprowadziło do kryzysu przysięgowego i uwięzienia Piłsudskiego w twierdzy w Magdeburgu."
    },
    {
        id: 7,
        statement: "W listopadzie 1918 roku, po powrocie z Magdeburga, Józef Piłsudski objął władzę w odradzającej się Polsce jako Naczelnik Państwa.",
        isTrue: true,
        explanation: "11 listopada 1918 roku przejął władzę wojskową od Rady Regencyjnej, a 22 listopada objął urząd Tymczasowego Naczelnika Państwa."
    },
    {
        id: 8,
        statement: "Józef Piłsudski otrzymał tytuł Pierwszego Marszałka Polski w 1920 roku.",
        isTrue: true,
        explanation: "19 marca 1920 roku Rada Obrony Państwa nadała mu godność Pierwszego Marszałka Polski."
    },
    {
        id: 9,
        statement: "Podczas wojny polsko-bolszewickiej w 1920 roku kluczowym starciem powstrzymującym natarcie Armii Czerwonej na Warszawę była Bitwa Warszawska.",
        isTrue: true,
        explanation: "Bitwa Warszawska w sierpniu 1920 roku (często nazywana „Cudem nad Wisłą”) zatrzymała marsz bolszewików na Zachód i przesądziła o ocaleniu niepodległości."
    },
    {
        id: 10,
        statement: "W 1922 roku Józef Piłsudski został wybrany na pierwszego prezydenta II Rzeczypospolitej w głosowaniu powszechnym.",
        isTrue: false,
        explanation: "To fałsz – Piłsudski nie kandydował w wyborach prezydenckich w grudniu 1922 roku; pierwszym prezydentem RP wybranym przez Zgromadzenie Narodowe został Gabriel Narutowicz."
    },
    {
        id: 11,
        statement: "Po zabójstwie prezydenta Gabriela Narutowicza i kryzysach parlamentarnych Piłsudski wycofał się z życia publicznego do Sulejówka.",
        isTrue: true,
        explanation: "W 1923 roku złożył funkcje państwowe i zamieszkał w dworku „Milusin” w Sulejówku, skąd komentował sytuację polityczną i utrzymywał kontakty ze środowiskiem wojskowym."
    },
    {
        id: 12,
        statement: "Zamach majowy, którym Piłsudski powrócił do rządów, miał miejsce w maju 1926 roku.",
        isTrue: true,
        explanation: "W dniach 12–14 maja 1926 roku Piłsudski przeprowadził zbrojny zamach stanu, rozpoczynając okres rządów sanacji."
    },
    {
        id: 13,
        statement: "Po zamachu majowym Piłsudski objął urząd prezydenta RP i sprawował go nieprzerwanie aż do swojej śmierci w 1935 roku.",
        isTrue: false,
        explanation: "To fałsz – Zgromadzenie Narodowe wybrało go na prezydenta 31 maja 1926 roku, ale Piłsudski odmówił przyjęcia urzędu (wskazał Ignacego Mościckiego); sam wielokrotnie pełnił funkcję premiera oraz Generalnego Inspektora Sił Zbrojnych i ministra spraw wojskowych."
    },
    {
        id: 14,
        statement: "W okresie rządów sanacji dążono do wzmocnienia władzy wykonawczej kosztem pozycji Sejmu i partii opozycyjnych.",
        isTrue: true,
        explanation: "Obóz Piłsudskiego krytykował tzw. sejmowładztwo i dążył do silnej władzy wykonawczej, czego zwieńczeniem była Konstytucja kwietniowa z 1935 roku."
    },
    {
        id: 15,
        statement: "Józef Piłsudski zmarł 12 maja 1935 roku w Warszawie.",
        isTrue: true,
        explanation: "Zmarł wieczorem 12 maja 1935 roku w Belwederze w Warszawie (w dziewiątą rocznicę zamachu majowego)."
    },
    {
        id: 16,
        statement: "Serce Józefa Piłsudskiego zostało pochowane na Wawelu razem z jego ciałem.",
        isTrue: false,
        explanation: "To fałsz – ciało Marszałka spoczywa na Wawelu w krypcie pod Wieżą Srebrnych Dzwonów, natomiast jego serce zostało złożone w Wilnie na cmentarzu na Rossie, w grobie jego matki Marii z Billewiczów."
    },
    {
        id: 17,
        statement: "W 1904 roku Piłsudski udał się do Japonii, aby zabiegać o wsparcie dla sprawy polskiej w czasie wojny rosyjsko-japońskiej.",
        isTrue: true,
        explanation: "W lecie 1904 roku odbył podróż do Tokio, gdzie przedstawił władzom japońskim plany dywersji antyrosyjskiej i tworzenia polskich oddziałów z jeńców."
    },
    {
        id: 18,
        statement: "Podczas I wojny światowej Józef Piłsudski dowodził I Brygadą Legionów Polskich.",
        isTrue: true,
        explanation: "I Brygada Legionów pod jego dowództwem stała się najbardziej znaną i elitarną formacją legionową, silnie związaną z osobą Komendanta."
    },
    {
        id: 19,
        statement: "W 1901 roku Piłsudski uciekł ze szpitala psychiatrycznego w Petersburgu, udając chorobę psychiczną.",
        isTrue: true,
        explanation: "Po aresztowaniu w 1900 roku w związku z tajną drukarnią „Robotnika” symulował zaburzenia psychiczne, co umożliwiło przeniesienie go do szpitala w Petersburgu i brawurową ucieczkę w maju 1901 roku."
    },
    {
        id: 20,
        statement: "Za czasów Naczelnika Państwa Piłsudskiego wprowadzono w Polsce powszechne prawo wyborcze, obejmujące również kobiety.",
        isTrue: true,
        explanation: "Dekret o ordynacji wyborczej z listopada 1918 roku przyznał czynne i bierne prawo wyborcze wszystkim obywatelom od 21. roku życia, bez względu na płeć."
    },
    {
        id: 21,
        statement: "Polska Organizacja Wojskowa (POW) była tajną strukturą zbrojną związaną z Piłsudskim, działającą podczas I wojny światowej.",
        isTrue: true,
        explanation: "POW powstała jesienią 1914 roku z inicjatywy Piłsudskiego jako konspiracyjna organizacja wywiadowcza i wojskowa, odegrała też dużą rolę w rozbrajaniu okupantów w listopadzie 1918 roku."
    },
    {
        id: 22,
        statement: "Józef Piłsudski był zwolennikiem federalistycznej wizji odbudowy Europy Środkowo-Wschodniej, opartej na współpracy narodów dawnej Rzeczypospolitej.",
        isTrue: true,
        explanation: "Koncepcja federacyjna Piłsudskiego zakładała utworzenie bloku państw (m.in. Polski, Litwy, Białorusi i Ukrainy) jako przeciwwagi dla Rosji i Niemiec, w opozycji do inkorporacyjnej wizji Romana Dmowskiego."
    },
    {
        id: 23,
        statement: "W 1920 roku wojska pod dowództwem Piłsudskiego przeprowadziły wyprawę kijowską we współpracy z siłami ukraińskimi Semena Petlury.",
        isTrue: true,
        explanation: "Wiosną 1920 roku zawarto sojusz polsko-ukraiński i podjęto wyprawę na Kijów w celu wsparcia niepodległej Ukrainy."
    },
    {
        id: 24,
        statement: "Po zakończeniu wojny polsko-bolszewickiej w 1921 roku granicę wschodnią II Rzeczypospolitej ustalono w traktacie ryskim.",
        isTrue: true,
        explanation: "Pokój ryski podpisano 18 marca 1921 roku; ustalił on wschodnią granicę Polski, choć był mniej korzystny niż pierwotne plany federacyjne Piłsudskiego."
    },
    {
        id: 25,
        statement: "W latach 30. II Rzeczpospolita podpisała pakty o nieagresji zarówno z ZSRR (1932), jak i z III Rzeszą (1934).",
        isTrue: true,
        explanation: "Polityka tzw. równowagi zakładała utrzymywanie poprawnych stosunków i paktów o nieagresji z obydwoma potężnymi sąsiadami."
    },
    {
        id: 26,
        statement: "Józef Piłsudski był autorem licznych pism, wspomnień i wykładów wojskowych, w tym „Moich pierwszych bojów”.",
        isTrue: true,
        explanation: "Piłsudski pisał artykuły publicystyczne, rozprawy historyczno-wojskowe oraz wspomnienia (np. „Moje pierwsze boje”, „Rok 1920”). Jego pisma zbiorowe wydano w kilku tomach."
    },
    {
        id: 27,
        statement: "W 1918 roku Piłsudski był więziony przez władze rosyjskie w Cytadeli Warszawskiej.",
        isTrue: false,
        explanation: "To fałsz – w 1918 roku był więziony przez władze niemieckie w twierdzy w Magdeburgu (w Cytadeli Warszawskiej więziono go wcześniej, w 1900 roku, za działalność w PPS)."
    },
    {
        id: 28,
        statement: "Podczas Bitwy Warszawskiej w sierpniu 1920 roku Piłsudski przeprowadził manewr znad rzeki Wieprz, uderzając na tyły nacierających wojsk bolszewickich.",
        isTrue: true,
        explanation: "Przeciwuderzenie znad Wieprza w połowie sierpnia 1920 roku rozbiło sowieckie ugrupowanie atakujące Warszawę i odwróciło losy kampanii."
    },
    {
        id: 29,
        statement: "W II Rzeczypospolitej w 1926 roku uchwalono nową konstytucję, która całkowicie zniosła urząd prezydenta.",
        isTrue: false,
        explanation: "To fałsz – w sierpniu 1926 roku uchwalono tzw. nowelę sierpniową zmieniającą konstytucję marcową (m.in. dającą prezydentowi prawo rozwiązywania parlamentu i wydawania rozporządzeń z mocą ustawy), ale urząd prezydenta zachowano."
    },
    {
        id: 30,
        statement: "Józef Piłsudski urodził się w Warszawie i przez całe dzieciństwo mieszkał w centrum miasta.",
        isTrue: false,
        explanation: "To fałsz – urodził się w Zułowie na Wileńszczyźnie i tam spędził wczesne dzieciństwo, a po pożarze majątku rodzina przeniosła się do Wilna."
    }
];
