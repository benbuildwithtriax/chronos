import type { Era } from "@/lib/types";

/**
 * The seven eras of the CHRONOS timeline.
 *
 * Dates before the modern period are approximate and are marked "c.".
 * Where scholarship is unsettled (the dating of Nok or Igbo-Ukwu, death tolls,
 * population estimates) the text says so rather than choosing one figure.
 */
export const eras: Era[] = [
  {
    slug: "ancient-world",
    name: "The Ancient World",
    range: "c. 3000 BCE – 500 BCE",
    tagline: "Rivers, cities and the first written words.",
    overview: [
      "Along a handful of great rivers — the Tigris and Euphrates, the Nile, the Indus, the Yellow River — farming villages grew into cities. With cities came rulers, temples, taxes and the need to keep records. Writing was invented more than once, independently, in Mesopotamia, Egypt, China and later Mesoamerica.",
      "Most people in these centuries were farmers and herders who left no written trace, and much of what is known comes from archaeology rather than texts. Dates this far back are approximate and are regularly revised as new excavations and dating methods refine the picture.",
    ],
    highlights: [
      {
        when: "c. 3300–3000 BCE",
        title: "Writing emerges at Uruk",
        text: "In the temple precincts of Uruk in southern Mesopotamia, accountants pressed signs into wet clay to track grain, livestock and labour. Over centuries the marks became cuneiform, a script used across the Middle East for some three thousand years.",
        region: "middle-east",
      },
      {
        when: "c. 2600 BCE",
        title: "Caral rises on the Peruvian coast",
        text: "In the Supe Valley, people built platform mounds and sunken circular plazas at Caral, one of the oldest known urban centres in the Americas. It grew without pottery and, as far as is known, without writing.",
        region: "americas",
      },
      {
        when: "c. 2600–1900 BCE",
        title: "The cities of the Indus",
        text: "Mohenjo-daro and Harappa were laid out with straight streets, fired-brick houses, wells and covered drains. Their short inscriptions on seals have never been deciphered, so the people of the Indus cannot yet speak for themselves.",
        region: "asia",
      },
      {
        when: "c. 2560 BCE",
        title: "The Great Pyramid at Giza",
        text: "Built as the tomb of the pharaoh Khufu, the Great Pyramid originally stood about 146 metres high. Excavated workers’ settlements nearby indicate that it was raised by an organised, provisioned labour force.",
        region: "africa",
      },
      {
        when: "c. 1754 BCE",
        title: "The laws of Hammurabi",
        text: "Hammurabi, king of Babylon, had 282 legal rulings carved on a stone stele, covering debts, wages, marriage and injury. It is not the oldest law collection known, but it is the most complete to survive from Mesopotamia.",
        region: "middle-east",
      },
      {
        when: "c. 1250 BCE",
        title: "Oracle bones at Anyang",
        text: "Diviners of the Shang kings carved questions about harvests, war and childbirth on ox shoulder blades and turtle shells, then cracked them with heat. The inscriptions are the earliest substantial body of Chinese writing, and the direct ancestor of the modern script.",
        region: "asia",
      },
      {
        when: "c. 1200–400 BCE",
        title: "The Olmec of the Gulf Coast",
        text: "At San Lorenzo and later La Venta, in what is now southern Mexico, Olmec sculptors carved colossal basalt heads, some nearly three metres tall, from stone hauled across many kilometres. Their art and ceremonial centres shaped later Mesoamerican cultures.",
        region: "americas",
      },
      {
        when: "c. 1300–800 BCE",
        title: "Lapita voyagers cross the Pacific",
        text: "Seafarers who made distinctive stamped pottery sailed east from the islands off New Guinea, settling Vanuatu, New Caledonia and Fiji and reaching Tonga and Samoa by roughly 800 BCE. They are regarded as ancestors of the Polynesians.",
        region: "oceania",
      },
      {
        when: "539 BCE",
        title: "Cyrus takes Babylon",
        text: "Cyrus the Great of Persia captured Babylon, joining Mesopotamia to an empire that would soon stretch from the Aegean to the Indus. The Achaemenid state governed its many peoples through provinces, royal roads and a tolerance of local customs.",
        region: "middle-east",
      },
    ],
    africa: {
      title: "Kemet, Kush and the sculptors of Nok",
      text: [
        "The Egyptians called their country Kemet, “the black land”, after the dark silt left by the Nile flood. Upper and Lower Egypt were united under one king around 3100 BCE, an achievement tradition credits to Narmer. Upstream in Nubia, the kingdom of Kush grew rich at Kerma from about 2500 BCE on cattle, gold and trade. In the eighth century BCE Kushite kings from Napata marched north and ruled Egypt as its Twenty-fifth Dynasty, until Assyrian invasions drove them back south in the 650s BCE.",
        "Far to the west, in what is now central Nigeria, the people of the Nok culture were shaping life-sized heads and figures in fired clay, with elaborate hairstyles and jewellery. The sculptures first came to scholarly notice from tin-mining works near the village of Nok in 1928. Dating is still being refined: recent research places the culture’s beginnings around 1500 BCE, its terracottas from roughly 900 BCE, and iron smelting at Nok sites by the middle of the first millennium BCE.",
      ],
    },
    decades: [],
    references: [
      {
        title: "Mesopotamia",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/collection/galleries/mesopotamia",
        kind: "museum",
      },
      {
        title: "Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/86",
        kind: "institution",
      },
      {
        title: "Archaeological Ruins at Moenjodaro",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/138",
        kind: "institution",
      },
      {
        title: "Gebel Barkal and the Sites of the Napatan Region",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1073",
        kind: "institution",
      },
      {
        title: "Nok Terracottas (500 B.C.–200 A.D.)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/nok-terracottas-500-b-c-200-a-d",
        kind: "museum",
      },
    ],
  },
  {
    slug: "classical-age",
    name: "The Classical Age",
    range: "c. 500 BCE – 500 CE",
    tagline: "Empires, philosophies and faiths that still shape the world.",
    overview: [
      "In these thousand years large empires bound together huge territories: Achaemenid Persia, Mauryan and Gupta India, Qin and Han China, Rome. Roads, coinage and common scripts carried goods and ideas between them, along the routes later called the Silk Roads and across the Indian Ocean on the monsoon winds.",
      "It was also an age of teachers and texts. Confucian and Buddhist thought, Greek philosophy, Hindu epics, Judaism and Christianity all took lasting form. In the Americas, wholly separate from Afro-Eurasia, Teotihuacan and the Maya cities built their own urban worlds.",
    ],
    highlights: [
      {
        when: "c. 518 BCE",
        title: "Darius builds Persepolis",
        text: "Darius I founded a ceremonial capital on a stone terrace in Fars. Its staircase reliefs show delegations from across the Achaemenid Empire — Medes, Indians, Egyptians, Ethiopians — bringing gifts to the king.",
        region: "middle-east",
      },
      {
        when: "c. 508 BCE",
        title: "Athens experiments with democracy",
        text: "The reforms of Kleisthenes gave Athenian citizens a direct vote in an assembly. Citizenship was narrow, excluding women, foreigners and the enslaved, but the idea of rule by the citizen body proved durable.",
        region: "europe",
      },
      {
        when: "c. 500 BCE",
        title: "An age of teachers",
        text: "Confucius, traditionally dated 551–479 BCE, taught an ethics of duty and good government in China. In the Ganges plain the Buddha taught a path out of suffering; his dates are debated, with his death placed anywhere from about 480 to about 400 BCE.",
        region: "asia",
      },
      {
        when: "c. 268–232 BCE",
        title: "Ashoka’s edicts",
        text: "After a bloody conquest of Kalinga, the Mauryan emperor Ashoka had messages of remorse and moral instruction cut into rocks and polished pillars across South Asia. They are among the earliest deciphered writings of India, and he became a patron of Buddhism.",
        region: "asia",
      },
      {
        when: "221 BCE",
        title: "The First Emperor unifies China",
        text: "The king of Qin conquered his rivals and took the title Qin Shi Huang, standardising script, weights and measures. His dynasty collapsed within years of his death, but the Han, who followed, ruled for some four centuries on the foundations he laid.",
        region: "asia",
      },
      {
        when: "27 BCE",
        title: "Rome becomes an empire",
        text: "Augustus ended a century of civil war and became the first Roman emperor. At its greatest extent, in the early second century CE, the empire ringed the Mediterranean and drew grain, oil and soldiers from North Africa, Egypt and the Levant as much as from Europe.",
        region: "europe",
      },
      {
        when: "c. 100 BCE – 550 CE",
        title: "Teotihuacan, city of the gods",
        text: "In the Valley of Mexico, Teotihuacan grew into one of the largest cities in the world of its day, with a population often estimated at 100,000 or more. Its planned avenues and the Pyramids of the Sun and Moon awed the Aztecs who found it in ruins centuries later.",
        region: "americas",
      },
      {
        when: "105 CE",
        title: "Paper at the Han court",
        text: "Chinese tradition credits the court official Cai Lun with presenting a method of papermaking to the emperor in 105 CE. Archaeological finds show cruder paper already existed; his process made it a practical writing surface that would eventually travel west.",
        region: "asia",
      },
      {
        when: "c. 320–550 CE",
        title: "Gupta India",
        text: "Under the Gupta kings northern India saw a flowering of Sanskrit literature, sculpture and science. The mathematician-astronomer Aryabhata, writing in 499 CE, used a place-value number system, gave a close approximation of pi and argued that the Earth turns on its axis.",
        region: "asia",
      },
    ],
    africa: {
      title: "Carthage, Meroë and Aksum",
      text: [
        "On the coast of present-day Tunisia, Carthage, a Phoenician foundation traditionally dated to 814 BCE, commanded the trade of the western Mediterranean. Three wars with Rome between 264 and 146 BCE, including Hannibal’s crossing of the Alps in 218 BCE, ended with the city’s destruction. On the middle Nile the kings and queens of Kush ruled from Meroë, building steep-sided pyramids, smelting iron and writing in their own Meroitic script, whose language is still only partly understood.",
        "From the first century CE the kingdom of Aksum, in the highlands of what are now Ethiopia and Eritrea, grew wealthy on Red Sea trade between the Roman world and India. Its kings raised towering carved stelae, struck their own coinage and, under King Ezana in the fourth century, adopted Christianity. In West Africa the Nok tradition continued for much of this period, and at Djenné-Djenno on the inland Niger delta a settlement founded around 250 BCE was growing into a town.",
      ],
    },
    decades: [],
    references: [
      {
        title: "Persepolis",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/114",
        kind: "institution",
      },
      {
        title: "Pre-Hispanic City of Teotihuacan",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/414",
        kind: "institution",
      },
      {
        title: "Aksum",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/15",
        kind: "institution",
      },
      {
        title: "Archaeological Sites of the Island of Meroe",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1336",
        kind: "institution",
      },
      {
        title: "Archaeological Site of Carthage",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/37",
        kind: "institution",
      },
    ],
  },
  {
    slug: "medieval-world",
    name: "The Medieval World",
    range: "c. 500 – 1500",
    tagline: "Caravans, monsoons and a world growing more connected.",
    overview: [
      "“Medieval” is a European label, and an awkward fit for a millennium in which the largest cities and most advanced sciences were mostly elsewhere: in Tang and Song China, the Abbasid caliphate, the Maya lowlands and the trading empires of West Africa. Islam spread from Arabia to Spain and Indonesia; Buddhism crossed East Asia; Christianity took root from Ireland to Ethiopia.",
      "Trade tied the continents of Afro-Eurasia together. Camel caravans crossed the Sahara with gold and salt, dhows rode the monsoon between East Africa, Arabia, India and China, and the Mongol conquests opened overland routes from Korea to Hungary. The same routes carried the plague of the fourteenth century.",
    ],
    highlights: [
      {
        when: "c. 250–900",
        title: "The Classic Maya",
        text: "At Tikal, Palenque, Copán and dozens of other cities, Maya kings raised stepped temples and recorded their dynasties in a full writing system, using a calendar and a symbol for zero. Many southern cities were abandoned in the ninth century, for reasons still debated; the Maya people and their languages endure.",
        region: "americas",
      },
      {
        when: "622",
        title: "The Hijra and the rise of Islam",
        text: "The Prophet Muhammad’s migration from Mecca to Medina marks year one of the Islamic calendar. Within a century of his death in 632, Muslim rule extended from the Iberian Peninsula to the Indus.",
        region: "middle-east",
      },
      {
        when: "762",
        title: "Baghdad is founded",
        text: "The Abbasid caliph al-Mansur built a new capital on the Tigris. Its scholars translated Greek, Persian and Indian learning into Arabic and extended it; the ninth-century mathematician al-Khwarizmi gave the world the words algebra and algorithm.",
        region: "middle-east",
      },
      {
        when: "868",
        title: "A printed book in Tang China",
        text: "A copy of the Diamond Sutra, printed from carved woodblocks and dated 868, is the oldest dated printed book known. Under the Song dynasty that followed, Chinese artisans developed movable type, the magnetic compass for navigation and gunpowder weapons.",
        region: "asia",
      },
      {
        when: "c. 1113–1150",
        title: "Angkor Wat",
        text: "The Khmer king Suryavarman II built Angkor Wat as a temple to Vishnu, at the heart of a capital sustained by a vast network of reservoirs and canals. It later became a Buddhist shrine and remains in use.",
        region: "asia",
      },
      {
        when: "1206",
        title: "Genghis Khan unites the Mongols",
        text: "Temüjin was proclaimed Genghis Khan at an assembly on the steppe. He and his successors built the largest contiguous land empire in history, sacking Baghdad in 1258 while also making long-distance travel across Asia safer than it had ever been.",
        region: "asia",
      },
      {
        when: "1324",
        title: "Mansa Musa’s pilgrimage",
        text: "The ruler of Mali crossed the Sahara to Cairo on his way to Mecca with a great retinue. The Cairo-based writer al-Umari recorded, some years later, that he gave away so much gold that its value in the city fell.",
        region: "africa",
      },
      {
        when: "1347–1351",
        title: "The Black Death",
        text: "Plague swept along trade routes through the Middle East, North Africa and Europe. Mortality varied by place and the figures are uncertain, but historians commonly estimate that between a third and a half of Europe’s population died.",
        region: "global",
      },
      {
        when: "c. 1438",
        title: "The Inca begin to build an empire",
        text: "By the traditional chronology, the ruler Pachacuti began the expansion from Cusco that made the Inca state the largest in the Americas, bound by tens of thousands of kilometres of roads and administered with knotted-cord records called khipu. To the north, the Mexica had founded Tenochtitlan, traditionally in 1325.",
        region: "americas",
      },
    ],
    africa: {
      title: "Gold, bronze and stone",
      text: [
        "West Africa’s gold underwrote a succession of Sahelian empires. Ghana, also called Wagadu, was described by the geographer al-Bakri in 1068; Mali rose after Sundiata Keita’s victories around 1235 and made Timbuktu a centre of Islamic scholarship; Songhai took Timbuktu under Sunni Ali in 1468. Around Lake Chad the rulers of Kanem adopted Islam in the late eleventh century, and the walled Hausa cities of Kano, Katsina and Zazzau grew as trading states. In the forest and its margins, in what is now Nigeria, metalworkers produced some of the finest castings of the age: the intricate bronzes of Igbo-Ukwu, generally dated to about the ninth century though the dating has been debated, and the naturalistic copper-alloy and terracotta heads of Ife, made between roughly the twelfth and fifteenth centuries. The Kingdom of Benin expanded strongly under Oba Ewuare from about 1440.",
        "On the eastern side of the continent, Swahili city-states such as Kilwa and Mombasa traded gold, ivory and other goods across the Indian Ocean; the traveller Ibn Battuta visited Kilwa in 1331. Much of that gold came from the plateau to the south, where Shona-speaking people built the dry-stone enclosures of Great Zimbabwe between about the eleventh and fifteenth centuries. In the Ethiopian highlands, churches were cut from solid rock at Lalibela around the twelfth and thirteenth centuries.",
      ],
    },
    decades: [],
    references: [
      {
        title: "Igbo-Ukwu (ca. 9th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/igbo-ukwu-ca-9th-century",
        kind: "museum",
      },
      {
        title: "The Trans-Saharan Gold Trade (7th–14th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century",
        kind: "museum",
      },
      {
        title: "Timbuktu",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/119",
        kind: "institution",
      },
      {
        title: "Great Zimbabwe National Monument",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/364",
        kind: "institution",
      },
      {
        title: "Ruins of Kilwa Kisiwani and Ruins of Songo Mnara",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/144",
        kind: "institution",
      },
    ],
  },
  {
    slug: "early-modern-world",
    name: "The Early Modern World",
    range: "c. 1500 – 1800",
    tagline: "Oceans crossed, worlds joined — at terrible cost.",
    overview: [
      "From about 1500 the Atlantic, Indian and Pacific Oceans were linked by regular sailing routes for the first time. Crops, animals, silver, diseases and people moved between continents that had been separate for millennia. For the peoples of the Americas the result was catastrophe: conquest and epidemic disease destroyed states and killed a large majority of the population in many regions.",
      "Europe was not yet dominant. The Ottoman, Safavid, Mughal and Qing empires were among the richest and most populous states on Earth, and European traders in Asia and on the African coast usually operated on local rulers’ terms. But the Atlantic system that Europeans built, on enslaved African labour and American land, shifted the balance of wealth, and by the end of the period revolutions were remaking politics on both sides of the ocean.",
    ],
    highlights: [
      {
        when: "1492–1533",
        title: "Conquest in the Americas",
        text: "Columbus reached the Caribbean in 1492. Tenochtitlan fell to Hernán Cortés and his many indigenous allies in 1521, and Francisco Pizarro seized the Inca ruler Atahualpa in 1532 and had him killed the following year. Smallpox and other introduced diseases did even more damage than Spanish arms.",
        region: "americas",
      },
      {
        when: "1498",
        title: "Vasco da Gama reaches India",
        text: "A Portuguese fleet rounded the Cape of Good Hope and, guided across the Arabian Sea from the Swahili coast, anchored off Calicut. It opened a sea route from Europe into the long-established trading world of the Indian Ocean.",
        region: "asia",
      },
      {
        when: "1517",
        title: "The Reformation begins",
        text: "Martin Luther’s Ninety-five Theses challenged the sale of indulgences and, soon, the authority of the pope. Spread by the printing press, the dispute split Western Christianity and fuelled more than a century of religious wars.",
        region: "europe",
      },
      {
        when: "1520–1566",
        title: "The Ottoman Empire under Süleyman",
        text: "During the reign of Süleyman the Magnificent the Ottoman state stretched from Hungary to the Persian Gulf and along the North African coast to Algiers. Istanbul was one of the largest cities in the world, and the architect Sinan filled it with domed mosques.",
        region: "middle-east",
      },
      {
        when: "1526",
        title: "The Mughal Empire is founded",
        text: "Babur’s victory at Panipat established a dynasty that, under Akbar and his successors, ruled most of the Indian subcontinent and one of the world’s great economies. Shah Jahan began the Taj Mahal at Agra in 1632 as a tomb for his wife Mumtaz Mahal.",
        region: "asia",
      },
      {
        when: "1543–1687",
        title: "A new science of the heavens",
        text: "Copernicus published his Sun-centred model in 1543; Galileo turned a telescope to the sky in 1609; Newton’s Principia set out laws of motion and gravitation in 1687. The work is often called the Scientific Revolution, though it drew on centuries of earlier Greek, Indian and Islamic astronomy and mathematics.",
        region: "europe",
      },
      {
        when: "1644",
        title: "The Qing take Beijing",
        text: "Manchu armies entered Beijing and founded China’s last imperial dynasty. Under the Kangxi and Qianlong emperors the Qing empire reached its greatest extent, and its porcelain, tea and silk drew silver from across the world.",
        region: "asia",
      },
      {
        when: "1788",
        title: "British colonisation of Australia begins",
        text: "The First Fleet landed convicts and marines at Sydney Cove in January 1788. The continent had been home to Aboriginal peoples for tens of thousands of years; colonisation brought dispossession, disease and violence.",
        region: "oceania",
      },
      {
        when: "1791–1804",
        title: "The Haitian Revolution",
        text: "Enslaved people in the French colony of Saint-Domingue rose in August 1791, defeated French, Spanish and British forces, and declared the independent state of Haiti on 1 January 1804. It is widely described as the only slave revolt to have founded a state.",
        region: "americas",
      },
    ],
    africa: {
      title: "Kingdoms and the Atlantic slave trade",
      text: [
        "African states were active players in this era. The Kingdom of Benin, in contact with Portuguese traders from the 1480s, recorded its court life in hundreds of cast brass plaques. The Oyo Empire used cavalry to dominate much of Yorubaland and, by the mid-eighteenth century, took tribute from Dahomey. Bornu reached a peak of power under Mai Idris Alooma in the late sixteenth century; Songhai fell to a Moroccan army armed with guns at Tondibi in 1591; the Asante kingdom took shape around 1701; and Ethiopia’s emperors built a castle-city at Gondar from the 1630s.",
        "Across the same centuries the transatlantic slave trade grew into the largest forced migration in history. The Trans-Atlantic Slave Trade Database estimates that about 12.5 million Africans were put aboard slave ships between the early sixteenth century and the 1860s, and that about 10.7 million survived the crossing. People were taken from the whole Atlantic coast, in great numbers from West Central Africa and from the Bights of Benin and Biafra, through ports such as Ouidah, Bonny, Calabar and Luanda. Some African rulers profited and others resisted: as early as 1526 King Afonso I of Kongo wrote to the king of Portugal protesting that traders were carrying off his people. The trade spread warfare and insecurity deep into the interior.",
      ],
    },
    decades: [],
    references: [
      {
        title: "Trans-Atlantic Slave Trade Database",
        publisher: "SlaveVoyages (Rice University and partner institutions)",
        url: "https://www.slavevoyages.org/",
        kind: "university",
      },
      {
        title: "Island of Gorée",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/26",
        kind: "institution",
      },
      {
        title: "Benin Bronzes",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/about-us/british-museum-story/contested-objects-collection/benin-bronzes",
        kind: "museum",
      },
      {
        title: "Taj Mahal",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/252",
        kind: "institution",
      },
      {
        title: "Historic Sanctuary of Machu Picchu",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/274",
        kind: "institution",
      },
    ],
  },
  {
    slug: "age-of-empire-and-industry",
    name: "The Age of Empire and Industry",
    range: "c. 1800 – 1900",
    tagline: "Steam, steel and the conquest of most of the world.",
    overview: [
      "Coal-fired factories, railways, steamships and the telegraph transformed how goods were made and how fast people and news could travel. Industrialisation began in Britain and spread to western Europe, the United States and Japan, drawing cotton, palm oil, rubber and minerals from the rest of the world.",
      "The same technologies gave industrial states overwhelming military power, and they used it. By 1900 Britain, France and other empires controlled most of Africa, South and South-East Asia and the Pacific. It was also a century of emancipation and resistance: slavery was abolished across the Atlantic world, Latin America won independence, and colonised peoples fought, negotiated and adapted in ways that shaped the century to come.",
    ],
    highlights: [
      {
        when: "1807–1888",
        title: "The long abolition of slavery",
        text: "Britain outlawed its slave trade in 1807 and slavery in most of its colonies from 1834; the United States abolished slavery in 1865 after a civil war; Brazil was the last country in the Americas to do so, in 1888. Enslaved people’s own resistance, from Haiti to Jamaica, was central to the outcome.",
        region: "global",
      },
      {
        when: "1810–1825",
        title: "Latin American independence",
        text: "Wars led by figures such as Simón Bolívar and José de San Martín ended Spanish rule across mainland South and Central America. Brazil separated from Portugal in 1822 as an independent empire.",
        region: "americas",
      },
      {
        when: "1830",
        title: "The railway age",
        text: "The Liverpool and Manchester Railway opened as the first intercity line worked entirely by steam locomotives. Within decades railways crossed Europe, North America and India, shrinking journeys of weeks to days.",
        region: "europe",
      },
      {
        when: "1839–1842",
        title: "The First Opium War",
        text: "Britain went to war to protect its merchants’ illegal opium trade into China. The Treaty of Nanjing forced the Qing to cede Hong Kong and open ports to foreign trade, the first of what Chinese history remembers as the unequal treaties.",
        region: "asia",
      },
      {
        when: "1857–1858",
        title: "The Indian Rebellion",
        text: "A mutiny among Indian soldiers of the East India Company grew into a wide revolt across northern India and was suppressed with great violence. In 1858 the British Crown took over direct rule from the Company.",
        region: "asia",
      },
      {
        when: "1868",
        title: "The Meiji Restoration",
        text: "Japan’s shogunate was overthrown and power was restored in the emperor’s name. The new government built railways, factories, schools and a conscript army within a generation, making Japan the first industrial power in Asia — and soon an imperial one.",
        region: "asia",
      },
      {
        when: "1869",
        title: "The Suez Canal opens",
        text: "Cut through Egyptian soil, in its early years largely by conscripted Egyptian labourers, the canal joined the Mediterranean to the Red Sea and cut thousands of kilometres from the voyage between Europe and India. Its debts and strategic value helped bring about the British occupation of Egypt in 1882.",
        region: "africa",
      },
      {
        when: "1876–1879",
        title: "The telephone and electric light",
        text: "Alexander Graham Bell patented the telephone in 1876, and in 1879 Joseph Swan and Thomas Edison each demonstrated a practical incandescent lamp. Electricity began to change the rhythm of work and home life in the cities that could afford it.",
        region: "americas",
      },
      {
        when: "1893",
        title: "New Zealand women win the vote",
        text: "After mass petitions led by Kate Sheppard, New Zealand became the first self-governing country to give women the right to vote in national elections, on 19 September 1893. Māori women were included.",
        region: "oceania",
      },
    ],
    africa: {
      title: "From Sokoto to the Scramble",
      text: [
        "The century opened with African states remaking themselves. In 1804 the scholar Usman dan Fodio launched a jihad against the Hausa kings; the Sokoto Caliphate that resulted became one of the largest states in Africa, and his daughter Nana Asma’u became one of its leading poets and teachers. The Oyo Empire collapsed in the 1830s, setting off decades of war in Yorubaland. Britain annexed Lagos in 1861. Until about 1880, though, European rule in Africa was confined mostly to coastal footholds, Algeria and the far south.",
        "The Scramble for Africa was already under way when fourteen powers met in Berlin from November 1884 to February 1885. No African was present. The conference did not draw the map, but it set rules for making claims and recognised King Leopold II’s private Congo state, where forced rubber collection went on to kill people on a scale still debated, with some estimates in the millions. Conquest followed quickly: a British force sacked Benin City in February 1897, exiled Oba Ovonramwen and carried off thousands of brass and ivory works. Resistance was widespread — Samori Touré fought the French until 1898, and the Zulu defeated a British army at Isandlwana in 1879 — but only Ethiopia, whose army under Emperor Menelik II crushed an Italian invasion at Adwa on 1 March 1896, kept its independence by force of arms. Liberia, independent since 1847, was the one other state to escape colonial rule.",
      ],
    },
    decades: [],
    references: [
      {
        title: "The Berlin Conference",
        publisher: "South African History Online",
        url: "https://www.sahistory.org.za/article/berlin-conference",
        kind: "institution",
      },
      {
        title: "Berlin West Africa Conference",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Berlin-West-Africa-Conference",
        kind: "reference",
      },
      {
        title: "Benin Bronzes",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/about-us/british-museum-story/contested-objects-collection/benin-bronzes",
        kind: "museum",
      },
      {
        title: "Benin Bronzes: Ambassadors of the Oba",
        publisher: "Smithsonian National Museum of African Art",
        url: "https://africa.si.edu/exhibitions/benin-bronzes-ambassadors-oba",
        kind: "museum",
      },
      {
        title: "Western colonialism",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Western-colonialism",
        kind: "reference",
      },
    ],
  },
  {
    slug: "twentieth-century",
    name: "The Twentieth Century",
    range: "1900 – 1999",
    tagline: "World wars, liberation and a planet seen from space.",
    overview: [
      "The century began with a few empires ruling most of humanity and ended with nearly two hundred sovereign states. In between came two world wars, the rise and fall of the Soviet Union, the nuclear age and the liberation of Asia and Africa from colonial rule. The world’s population grew from under two billion to about six billion.",
      "Daily life changed faster than in any earlier century. Electricity, vaccines, antibiotics, radio, television, air travel and finally the networked computer reached billions of people, though very unevenly. Explore the decades below, from the 1900s to the 1990s.",
    ],
    highlights: [
      {
        when: "1914–1918",
        title: "The First World War",
        text: "A European crisis became a global war, fought with machine guns, artillery and gas and drawing in soldiers and labourers from Africa, India and other colonies. Four empires — the German, Austro-Hungarian, Russian and Ottoman — did not survive it.",
        region: "global",
      },
      {
        when: "1917",
        title: "The Russian Revolution",
        text: "The tsar fell in the February Revolution and the Bolsheviks seized power in October. The Soviet state that emerged offered a rival model to capitalism for most of the century.",
        region: "europe",
      },
      {
        when: "1918–1920",
        title: "The influenza pandemic",
        text: "A new strain of influenza circled the world in waves, carried by troopships and railways. Records are incomplete, but the death toll is commonly estimated at 50 million or more, far exceeding the war’s.",
        region: "global",
      },
      {
        when: "1939–1945",
        title: "The Second World War",
        text: "The deadliest war in history killed tens of millions of people, most of them civilians. It included the Holocaust, in which Nazi Germany murdered six million Jews, and ended with atomic bombs dropped on Hiroshima and Nagasaki in August 1945.",
        region: "global",
      },
      {
        when: "1947–1949",
        title: "Asia remade",
        text: "British India became independent in August 1947 as two states, India and Pakistan; the partition displaced more than ten million people and its death toll is estimated anywhere from several hundred thousand to two million. In October 1949 the People’s Republic of China was proclaimed in Beijing.",
        region: "asia",
      },
      {
        when: "1955",
        title: "The Bandung Conference",
        text: "Delegates from 29 Asian and African countries met in Indonesia in April 1955 to oppose colonialism and assert a path independent of both Cold War blocs. It is widely seen as a founding moment of what became the Non-Aligned Movement.",
        region: "asia",
      },
      {
        when: "1969",
        title: "Humans walk on the Moon",
        text: "On 20 July 1969 Neil Armstrong and Buzz Aldrin landed in the Sea of Tranquillity while hundreds of millions watched on television. The Space Race that produced Apollo also produced the satellites that came to carry the world’s communications.",
        region: "americas",
      },
      {
        when: "1979",
        title: "The Iranian Revolution",
        text: "Mass protests drove the shah from Iran in January 1979, and an Islamic Republic was established under Ayatollah Khomeini. The revolution reshaped the politics of the Middle East and of oil.",
        region: "middle-east",
      },
      {
        when: "1989–1991",
        title: "The Cold War ends",
        text: "The Berlin Wall opened on 9 November 1989, communist governments fell across eastern Europe, and the Soviet Union was dissolved in December 1991. In the same years Tim Berners-Lee, at CERN, was building the first pages of the World Wide Web.",
        region: "europe",
      },
    ],
    africa: {
      title: "From colonial rule to independence",
      text: [
        "In 1900 almost all of Africa was under European rule. Britain joined its Northern and Southern Protectorates into a single Nigeria on 1 January 1914; fifteen years later thousands of women in the south-east rose against colonial taxation and the warrant chiefs in the Aba Women’s War. After 1945 nationalist movements gathered pace. The Gold Coast became independent Ghana under Kwame Nkrumah on 6 March 1957, seventeen African countries, Nigeria among them on 1 October, followed in 1960, and the Organisation of African Unity was founded in Addis Ababa on 25 May 1963.",
        "Independence did not end hardship. Nigeria fought a civil war from 1967 to 1970 over the secession of Biafra, in which deaths, mostly from famine, are commonly estimated at between one and three million. In South Africa apartheid, made law from 1948, was resisted for decades until Nelson Mandela was elected president in the first democratic election on 27 April 1994 — the same month in which the genocide against the Tutsi began in Rwanda. The century also brought Wole Soyinka’s Nobel Prize in 1986, the pan-African festival FESTAC ’77 in Lagos, and, on 29 May 1999, Nigeria’s return to civilian rule.",
      ],
    },
    decades: ["1900s", "1910s", "1920s", "1930s", "1940s", "1950s", "1960s", "1970s", "1980s", "1990s"],
    references: [
      {
        title: "History of the United Nations",
        publisher: "United Nations",
        url: "https://www.un.org/en/about-us/history-of-the-un",
        kind: "institution",
      },
      {
        title: "Decolonization of Asia and Africa, 1945–1960",
        publisher: "US Department of State, Office of the Historian",
        url: "https://history.state.gov/milestones/1945-1952/asia-and-africa",
        kind: "government",
      },
      {
        title: "Decolonization",
        publisher: "United Nations",
        url: "https://www.un.org/en/global-issues/decolonization",
        kind: "institution",
      },
      {
        title: "The Collapse of the Soviet Union",
        publisher: "US Department of State, Office of the Historian",
        url: "https://history.state.gov/milestones/1989-1992/collapse-soviet-union",
        kind: "government",
      },
      {
        title: "Apollo 11 Mission Overview",
        publisher: "NASA",
        url: "https://www.nasa.gov/history/apollo-11-mission-overview/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "contemporary-era",
    name: "The Contemporary Era",
    range: "2000 – present",
    tagline: "A connected, crowded and warming world.",
    overview: [
      "The twenty-first century has been shaped by connection. Mobile phones and then smartphones put the internet in billions of pockets, global trade and finance bound economies together, and a crash in New York or a virus in Wuhan could reach every continent within weeks. Economic weight shifted towards Asia, and the world’s population passed eight billion in 2022.",
      "This is history still being written, and judgements about it are provisional. Climate change, pandemics, war in Europe and the Middle East and the arrival of capable artificial intelligence are all unfinished stories. Explore the decades below.",
    ],
    highlights: [
      {
        when: "2001",
        title: "The September 11 attacks",
        text: "Hijackers from al-Qaeda crashed airliners into the World Trade Center and the Pentagon, killing nearly 3,000 people. The United States responded with wars in Afghanistan from 2001 and Iraq from 2003.",
        region: "americas",
      },
      {
        when: "2001",
        title: "China joins the World Trade Organization",
        text: "China’s accession on 11 December 2001 accelerated its rise as the world’s largest manufacturer and exporter. Hundreds of millions of people in China moved out of extreme poverty in the decades around it.",
        region: "asia",
      },
      {
        when: "2007",
        title: "The smartphone era begins",
        text: "Apple unveiled the iPhone in January 2007 and phones running Android followed the next year. Within a decade the touchscreen phone had become the main computer, camera and bank branch for much of humanity.",
        region: "global",
      },
      {
        when: "2008",
        title: "The global financial crisis",
        text: "The collapse of the investment bank Lehman Brothers on 15 September 2008 turned a crisis in American housing debt into the deepest world recession since the 1930s.",
        region: "global",
      },
      {
        when: "2010–2011",
        title: "The Arab Spring",
        text: "After the Tunisian street vendor Mohamed Bouazizi set himself alight on 17 December 2010, protests toppled rulers in Tunisia, Egypt, Libya and Yemen. In Syria the uprising descended into a long civil war.",
        region: "middle-east",
      },
      {
        when: "2015",
        title: "The Paris Agreement",
        text: "On 12 December 2015 nearly every country agreed to hold global warming well below 2°C above pre-industrial levels and to pursue efforts to limit it to 1.5°C. Meeting those goals remains an open question.",
        region: "global",
      },
      {
        when: "2020",
        title: "The COVID-19 pandemic",
        text: "The World Health Organization characterised the outbreak as a pandemic on 11 March 2020. Around seven million deaths have been reported to the WHO; its own estimates of excess mortality are far higher. Vaccines were developed within a year but distributed very unequally.",
        region: "global",
      },
      {
        when: "2022",
        title: "Russia invades Ukraine",
        text: "Russia’s full-scale invasion on 24 February 2022 began the largest war in Europe since 1945, displacing millions and disrupting world grain and energy markets.",
        region: "europe",
      },
      {
        when: "2022",
        title: "Generative AI goes public",
        text: "The release of ChatGPT on 30 November 2022 put a conversational artificial intelligence system in front of the general public. It set off heavy investment in AI and an unresolved debate about its effects on work, knowledge and safety.",
        region: "global",
      },
    ],
    africa: {
      title: "A young continent online",
      text: [
        "Africa entered the century with new institutions and new networks. The African Union was launched in Durban on 9 July 2002. GSM mobile networks went live in Nigeria in August 2001, and Kenya’s M-Pesa, launched in March 2007, showed that a basic phone could serve as a bank account. South Africa hosted the continent’s first FIFA World Cup in 2010, South Sudan became independent on 9 July 2011, and the African Continental Free Trade Area, signed in Kigali on 21 March 2018, began trading on 1 January 2021.",
        "The period has also brought severe tests: the Ebola epidemic of 2014–16 in Guinea, Liberia and Sierra Leone, which killed more than 11,000 people; the Boko Haram insurgency in north-eastern Nigeria; and conflicts from the Sahel to Sudan and eastern Congo. Nigeria’s 2015 election was the first in which an incumbent president lost at the ballot box and handed over power, and in October 2020 young Nigerians led the #EndSARS protests against police brutality. Africa has the youngest population of any continent, and Nigerian film and music — Nollywood and Afrobeats — now reach audiences around the world.",
      ],
    },
    decades: ["2000s", "2010s", "2020s"],
    references: [
      {
        title: "About the African Union",
        publisher: "African Union",
        url: "https://au.int/en/overview",
        kind: "institution",
      },
      {
        title: "The Paris Agreement",
        publisher: "United Nations Framework Convention on Climate Change",
        url: "https://unfccc.int/process-and-meetings/the-paris-agreement",
        kind: "institution",
      },
      {
        title: "Timeline: WHO’s COVID-19 response",
        publisher: "World Health Organization",
        url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/interactive-timeline",
        kind: "institution",
      },
      {
        title: "A short history of the Web",
        publisher: "CERN",
        url: "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/",
        kind: "institution",
      },
    ],
  },
];
