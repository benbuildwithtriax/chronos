import type { Civilization } from "@/lib/types";

/**
 * Africa through time: kingdoms, empires and long historical processes.
 *
 * Ordered by approximate start year. Dates before the modern period are
 * approximate and marked "c.". Each section carries its own certainty label:
 * "established" for documented fact, "interpretation" for historians' readings,
 * "disputed" where scholars materially disagree. Origin traditions (Solomon and
 * Sheba, Oduduwa, Oranmiyan, the Shirazi founders) are reported as traditions.
 */
export const civilizations: Civilization[] = [
  {
    slug: "ancient-egypt",
    name: "Ancient Egypt",
    region: "Nile Valley",
    period: "c. 3100 BCE – 30 BCE",
    startYear: -3100,
    modernCountries: ["Egypt", "Sudan"],
    summary:
      "For some three thousand years a single state ruled the lower Nile, raising pyramids and temples, keeping written records and feeding itself from the river’s annual flood. It is among the longest-lived states in human history.",
    keyFacts: [
      { label: "Period", value: "c. 3100 BCE – 30 BCE" },
      { label: "Capitals", value: "Memphis, Thebes and, under the Ptolemies, Alexandria" },
      { label: "Language", value: "Egyptian, written in hieroglyphic, hieratic and later demotic scripts" },
      { label: "Known for", value: "Pyramids, temples, hieroglyphic writing, a 365-day calendar" },
      { label: "Staple foods", value: "Bread and beer from emmer wheat and barley" },
      { label: "Ended", value: "Annexed by Rome in 30 BCE after the death of Cleopatra VII" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "established",
        paragraphs: [
          "The Nile made Egypt possible. Each summer the river flooded and left a strip of dark silt along its banks, and farmers sowed wheat and barley as the water fell back. The Egyptians called their country Kemet, “the black land”, after that soil.",
          "Around 3100 BCE the valley and the delta were brought under one king. Later Egyptians credited the unification to a ruler called Menes; a carved slate palette of about that date shows a king named Narmer wearing the crowns of both Upper and Lower Egypt. All dates this early are approximate and scholars’ chronologies differ by decades.",
        ],
      },
      {
        heading: "Power and building",
        certainty: "established",
        paragraphs: [
          "Historians divide the long story into the Old, Middle and New Kingdoms, separated by periods when central rule broke down. The Old Kingdom built the pyramids: the Step Pyramid of Djoser at Saqqara, then the Great Pyramid of Khufu at Giza, raised around 2560 BCE and originally about 146 metres high.",
          "The New Kingdom, from about 1550 BCE, was Egypt’s imperial age. Its kings campaigned into the Levant and south into Nubia, and built at Thebes the temples of Karnak and Luxor and the rock-cut tombs of the Valley of the Kings. Hatshepsut, Akhenaten, Tutankhamun and Ramesses II all belong to these centuries.",
          "Egypt was never sealed off. It traded and fought with Nubia to the south, drew gold, ivory and incense along the Nile and the Red Sea, and was itself ruled at different times by Libyan, Kushite, Persian and Macedonian dynasties.",
        ],
      },
      {
        heading: "Daily life and work",
        certainty: "established",
        paragraphs: [
          "Most Egyptians were farmers who owed part of their harvest and labour to the state or a temple. Bread and beer were the staple diet and the usual form of wages. Houses were of sun-dried mud brick, which is why so few survive compared with the stone tombs and temples.",
          "The pyramid builders are known from their own town. Excavations beside the Giza plateau have uncovered bakeries, breweries, dormitories and great quantities of cattle, sheep and goat bone: evidence of an organised, provisioned workforce. Papyri found at Wadi al-Jarf on the Red Sea in 2013 include the logbook of an official named Merer, who ferried limestone blocks to Giza for Khufu’s pyramid.",
          "At Deir el-Medina, the village of the craftsmen who cut the royal tombs at Thebes, thousands of inscribed potsherds record laundry lists, love poems, lawsuits and absences from work. When grain rations fell into arrears in the reign of Ramesses III, around 1155 BCE, the workmen downed tools: the earliest strike recorded in any detail.",
        ],
      },
      {
        heading: "Belief, writing and learning",
        certainty: "established",
        paragraphs: [
          "Egyptians worshipped many gods, among them Ra, Osiris, Isis, Amun and Hathor, and the king was held responsible for maat, the right order of the world. The dead were prepared for an afterlife that resembled the life they had left; mummification and furnished tombs began with kings and spread, in simpler forms, to those who could afford them.",
          "Writing appears in Egypt before 3000 BCE. Scribes wrote hieroglyphs on monuments and a cursive hand, hieratic, on papyrus for letters, accounts, medical treatises and stories. The surviving record shows that women could own and inherit property and bring cases to court in their own names.",
        ],
      },
      {
        heading: "Decline and afterlife",
        certainty: "interpretation",
        paragraphs: [
          "Egypt did not fall in a single moment. Persia conquered it in 525 BCE, Alexander the Great took it in 332 BCE, and his general Ptolemy founded a Greek-speaking dynasty that ruled from Alexandria until Cleopatra VII’s death in 30 BCE made Egypt a Roman province. The old religion and scripts faded over the following centuries; the last dated hieroglyphic inscription was carved at Philae in 394 CE.",
          "Knowledge of the script was lost until the nineteenth century. The Rosetta Stone, found in 1799 and inscribed in hieroglyphic, demotic and Greek, gave Jean-François Champollion the means to announce a decipherment in 1822. Historians generally treat that moment as the beginning of Egyptology, though Egyptians, Greeks and Arab scholars had studied the monuments long before.",
        ],
      },
    ],
    legacy: [
      "The Egyptian language survived as Coptic, still used in the liturgy of the Coptic Orthodox Church.",
      "The 365-day civil calendar is an ancestor of the calendar used across the world today.",
      "The pyramid fields from Giza to Dahshur and the monuments of Thebes are UNESCO World Heritage Sites.",
      "Egyptian objects taken abroad in the nineteenth and twentieth centuries, including the Rosetta Stone, remain the subject of return requests.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Ancient Egypt",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/ancient-Egypt",
        kind: "reference",
      },
      {
        title: "Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/86/",
        kind: "institution",
      },
      {
        title: "Ancient Thebes with its Necropolis",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/87/",
        kind: "institution",
      },
      {
        title: "Egyptian sculpture (Room 4)",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture",
        kind: "museum",
      },
    ],
  },
  {
    slug: "kush-and-nubia",
    name: "Kerma, Kush, Napata and Meroë",
    region: "Middle Nile Valley",
    period: "c. 2500 BCE – c. 350 CE",
    startYear: -2500,
    modernCountries: ["Sudan", "Egypt"],
    summary:
      "South of Egypt, along the Nile in what is now Sudan, a succession of Nubian kingdoms flourished for nearly three thousand years. Their kings ruled Egypt as its Twenty-fifth Dynasty and later built the pyramid fields of Meroë.",
    keyFacts: [
      { label: "Period", value: "c. 2500 BCE – c. 350 CE" },
      { label: "Capitals", value: "Kerma, then Napata, then Meroë" },
      { label: "Known for", value: "Rule over Egypt as the Twenty-fifth Dynasty; more than 200 pyramids" },
      { label: "Writing", value: "Egyptian hieroglyphs, then the Meroitic script from about the 3rd–2nd century BCE" },
      { label: "Trade goods", value: "Gold, ivory, ebony, cattle, iron" },
    ],
    sections: [
      {
        heading: "Origins at Kerma",
        certainty: "established",
        paragraphs: [
          "The first great Nubian state grew up around Kerma, above the Third Cataract of the Nile, from about 2500 BCE. At its centre stood a massive mud-brick temple, known today as the Western Deffufa, surrounded by workshops, houses and a palace. Its rulers were buried under large earth mounds with herds of cattle.",
          "Kerma controlled the routes by which gold, ivory and ebony reached Egypt, and the Egyptians, who called the country Kush, built a chain of fortresses on their southern border against it. Around 1500 BCE the kings of the Egyptian New Kingdom conquered Kerma and governed Nubia as a colony for some four centuries.",
        ],
      },
      {
        heading: "Napata and the Twenty-fifth Dynasty",
        certainty: "established",
        paragraphs: [
          "When Egyptian power receded, a new Kushite kingdom emerged at Napata, beneath the sandstone mountain of Gebel Barkal, which was held to be a home of the god Amun. In the eighth century BCE its king Piye marched north and took Egypt, recording the campaign on a granite stela.",
          "Piye’s successors ruled both countries as Egypt’s Twenty-fifth Dynasty. Taharqa, who reigned from 690 to 664 BCE, built at Karnak and at Gebel Barkal and is the best documented of them. Assyrian invasions in the 660s BCE drove the Kushite kings back to Nubia, where they continued to rule for another thousand years.",
        ],
      },
      {
        heading: "Meroë",
        certainty: "established",
        paragraphs: [
          "The centre of the kingdom moved south to Meroë, between the Fifth and Sixth Cataracts; royal burials were made there from about the third century BCE. The city lay within reach of seasonal rains, and its people grew sorghum and kept cattle as well as farming the riverbank. Great heaps of slag show that iron was smelted there on a large scale.",
          "Meroë developed a culture distinct from Egypt’s. It worshipped the lion-headed god Apedemak alongside Amun, wrote its own language in its own alphabetic script, and gave real power to queens and queen mothers who bore the title kandake. One of them led Kush in war against Roman Egypt in the 20s BCE; the conflict ended in a negotiated peace, and a bronze head of the emperor Augustus taken in the fighting was buried under the steps of a building at Meroë, where archaeologists found it in 1910.",
        ],
      },
      {
        heading: "How people lived",
        certainty: "interpretation",
        paragraphs: [
          "Evidence for ordinary life is thinner than for kings. Excavated towns and cemeteries show farmers, herders, potters and ironworkers; Kushite pottery, some of it very fine and thin-walled, is found throughout the kingdom. Nubian archers were renowned, and served as soldiers in Egyptian armies over many centuries.",
          "The Meroitic script can be read aloud, because the sound of each sign was worked out in the early twentieth century, but the language itself is still only partly understood. Until it is, most of what Meroites wrote about themselves remains closed, and historians rely heavily on archaeology and on outsiders’ accounts.",
        ],
      },
      {
        heading: "Decline and afterlife",
        certainty: "disputed",
        paragraphs: [
          "The kingdom weakened in the third and fourth centuries CE. An inscription of King Ezana of Aksum records a campaign into the region in about 350 CE. Historians disagree about how much weight to give it: some treat the Aksumite attack as the end of Meroë, while others argue that the state had already fragmented under pressure from the Noba and from shifting trade, and that Ezana met its successors rather than the kingdom itself.",
          "Kush was long treated by European scholars as a pale copy of Egypt. Excavation since the mid-twentieth century, much of it prompted by the flooding of Lower Nubia behind the Aswan High Dam, has led most specialists to describe it instead as an independent African state with its own institutions, art and religion.",
        ],
      },
    ],
    legacy: [
      "Sudan holds more pyramids than Egypt, most of them at Meroë, Nuri and El-Kurru.",
      "Gebel Barkal and the sites of the Napatan region, and the archaeological sites of the Island of Meroë, are UNESCO World Heritage Sites.",
      "The title kandake, rendered “Candace” in Greek and Latin texts, has become a byword for Nubian queenship.",
      "Three Christian Nubian kingdoms succeeded Kush on the middle Nile and endured for centuries.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Kush",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Kush",
        kind: "reference",
      },
      {
        title: "Archaeological Sites of the Island of Meroe",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1336/",
        kind: "institution",
      },
      {
        title: "Gebel Barkal and the Sites of the Napatan Region",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1073/",
        kind: "institution",
      },
      {
        title: "Sudan, Egypt and Nubia (Room 65)",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/collection/galleries/sudan-egypt-and-nubia",
        kind: "museum",
      },
    ],
  },
  {
    slug: "aksum",
    name: "The Kingdom of Aksum",
    region: "Horn of Africa",
    period: "c. 1st century CE – c. 10th century",
    startYear: 100,
    modernCountries: ["Ethiopia", "Eritrea"],
    summary:
      "From the highlands of northern Ethiopia and Eritrea, Aksum commanded the Red Sea trade between the Roman world and India. It struck its own coinage, raised towering stone stelae and adopted Christianity in the fourth century.",
    keyFacts: [
      { label: "Period", value: "c. 1st century CE – c. 10th century" },
      { label: "Capital", value: "Aksum; principal port at Adulis" },
      { label: "Language", value: "Ge’ez; Greek used on coins and in some inscriptions" },
      { label: "Known for", value: "Carved granite stelae, its own gold coinage, early adoption of Christianity" },
      { label: "Trade goods", value: "Ivory, gold, incense, tortoiseshell, exported through the Red Sea" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "established",
        paragraphs: [
          "Aksum grew up on the high plateau of what is now Tigray, in a region that had long had contact across the Red Sea with southern Arabia. By the first century CE a Greek merchants’ handbook, the Periplus of the Erythraean Sea, described its port of Adulis as a market for ivory and named its king.",
          "The kingdom’s position was its fortune. Goods from the African interior came down to Adulis and were shipped to Egypt, Arabia and India, and Aksum’s kings taxed and protected the traffic.",
        ],
      },
      {
        heading: "Power and trade",
        certainty: "established",
        paragraphs: [
          "From about 270 CE Aksum minted coins in gold, silver and copper, the only state in Africa south of the Sahara to do so in antiquity. The earliest bear the name of King Endubis. They carried Greek legends for the benefit of foreign merchants and have been found as far away as India.",
          "In the third century the Persian religious teacher Mani is reported to have counted Aksum among the four great kingdoms of the world, with Rome, Persia and China. At times its kings ruled parts of southern Arabia: King Kaleb sent an army across the Red Sea in about 525 CE and overthrew the ruler of Himyar in Yemen.",
        ],
      },
      {
        heading: "Faith",
        certainty: "established",
        paragraphs: [
          "King Ezana, who ruled in the mid fourth century, adopted Christianity. The change can be followed on his coins, where the disc and crescent of the older religion give way to the cross, and in his inscriptions. Church tradition, first recorded by the Roman writer Rufinus, credits the conversion to Frumentius, a Syrian Christian raised at the Aksumite court who became its first bishop.",
          "Ethiopian tradition goes further back, tracing the royal line to Menelik, son of King Solomon and the Queen of Sheba, and holding that the Ark of the Covenant rests in Aksum. These accounts were written down many centuries later and are articles of faith and national tradition rather than documented history.",
        ],
      },
      {
        heading: "Daily life and work",
        certainty: "interpretation",
        paragraphs: [
          "Archaeology suggests that most Aksumites were highland farmers who ploughed with oxen and grew cereals, including wheat, barley and the local grain teff, on terraced and irrigated land. Evidence for their houses and diet is patchy, because excavation has concentrated on royal and elite sites.",
          "The stelae show what organised labour could do. Quarried in single pieces of granite and carved to imitate multi-storey buildings with doors and windows, they marked royal tombs of the third and fourth centuries. The largest, now fallen and broken, is about 33 metres long and is among the biggest single stones ever worked by human hands.",
        ],
      },
      {
        heading: "Decline and afterlife",
        certainty: "interpretation",
        paragraphs: [
          "Aksum’s trade withered from the seventh century. Historians point to several causes together: the loss of its Arabian footholds, the rise of Islamic powers that redirected Red Sea commerce, exhausted soils around the capital and a changing climate. The relative weight of each is uncertain. Coinage ceased, and the centre of the Christian kingdom shifted south into the highlands.",
          "Aksum itself remained a holy city. Later Ethiopian emperors were crowned there, and the Ethiopian Orthodox Tewahedo Church still regards it as its mother church.",
        ],
      },
    ],
    legacy: [
      "Ge’ez remains the liturgical language of the Ethiopian and Eritrean Orthodox churches, and its script is used to write Amharic and Tigrinya.",
      "Aksum has been a UNESCO World Heritage Site since 1980.",
      "A 24-metre stela taken to Rome in 1937 during the Italian occupation was returned to Ethiopia in 2005 and re-erected at Aksum in 2008.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Aksum",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/15/",
        kind: "institution",
      },
      {
        title: "Aksum (ancient kingdom, Africa)",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Aksum-ancient-kingdom-Africa",
        kind: "reference",
      },
      {
        title: "Foundations of Aksumite Civilization and Its Christian Legacy (1st–8th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/foundations-of-aksumite-civilization-and-its-christian-legacy-1st-7th-century",
        kind: "museum",
      },
    ],
  },
  {
    slug: "ghana-wagadu",
    name: "The Ghana Empire (Wagadu)",
    region: "West Africa (western Sahel)",
    period: "Before c. 800 CE – c. 1240",
    startYear: 500,
    modernCountries: ["Mauritania", "Mali", "Senegal"],
    summary:
      "The earliest of the great West African empires grew rich where the Sahara meets the savanna, taxing the exchange of desert salt for gold from the south. Its Soninke people called it Wagadu; “Ghana” was the title of its king.",
    keyFacts: [
      { label: "Period", value: "Origins uncertain; first recorded in the 8th century; ended c. 1240" },
      { label: "Capital", value: "Probably Koumbi Saleh, in present-day south-eastern Mauritania" },
      { label: "People", value: "Soninke" },
      { label: "Known for", value: "Control of the trans-Saharan trade in gold and salt" },
      { label: "Not to be confused with", value: "The modern Republic of Ghana, far to the south-east, which took its name in 1957" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "interpretation",
        paragraphs: [
          "Nobody recorded the founding of Wagadu. Soninke oral tradition tells of an ancestor, Dinga, and of a bargain with a great serpent, Bida, who guaranteed rain and gold in return for sacrifice. Archaeologists point to a long local history of stone-built villages and farming along the desert edge, reaching back to the settlements of Dhar Tichitt in the second millennium BCE.",
          "The kingdom enters the written record in the late eighth century, when the geographer al-Fazari called it “the land of gold”. Most historians think it had taken shape some centuries earlier, as camels made regular crossings of the Sahara possible, but the dates are estimates.",
        ],
      },
      {
        heading: "Power and trade",
        certainty: "established",
        paragraphs: [
          "Ghana did not mine the gold itself. It lay between the goldfields of Bambuk to the south and the salt of the Sahara to the north, and its kings taxed every load that passed. Salt, copper and cloth came south; gold, and enslaved people, went north to Morocco and beyond.",
          "The fullest description was written in 1068 by al-Bakri, a scholar in Muslim Spain who never visited but collected travellers’ reports. He describes a capital of two towns some distance apart: one of Muslim merchants, with a dozen mosques, and the king’s town, with a palace and sacred groves. He says the king kept every gold nugget found in the country and left the dust to his people, so that gold should hold its value.",
          "Al-Bakri also reports that the throne passed to the son of the king’s sister, and that the king heard grievances in a domed pavilion surrounded by horses in gold-embroidered cloth. His figure of 200,000 soldiers is a report at second hand and should not be read as a count.",
        ],
      },
      {
        heading: "Daily life and belief",
        certainty: "interpretation",
        paragraphs: [
          "The evidence for ordinary life is thin and comes mostly from archaeology. Excavations at Koumbi Saleh uncovered a town of stone houses, some of two storeys, a large mosque and extensive cemeteries; the finds include glass weights for weighing gold, pottery from North Africa and stones painted with verses of the Qur’an.",
          "Beyond the towns people farmed millet and sorghum and herded cattle in a wetter Sahel than today’s. Soninke society recognised hereditary occupational groups, among them smiths and the oral historians later known as griots. The king and most of his subjects kept their ancestral religion, while Muslims served the court as ministers, interpreters and treasurers.",
        ],
      },
      {
        heading: "Decline",
        certainty: "disputed",
        paragraphs: [
          "For much of the twentieth century textbooks stated that the Almoravids, a Berber Muslim movement from the Sahara, conquered Ghana in 1076. The claim rests on later Arabic writers. Since the 1980s several historians, notably David Conrad and Humphrey Fisher, have argued that the contemporary sources describe no such conquest, and that Ghana’s rulers more probably adopted Islam under Almoravid influence and continued to reign. Others still hold that there was a military defeat. The question is open.",
          "What is clearer is that Ghana lost its hold on the trade in the twelfth century as new goldfields opened further south and routes shifted east. Around 1203, according to tradition, it fell under the Sosso kingdom, and after about 1240 its territory was absorbed into the rising empire of Mali.",
        ],
      },
    ],
    legacy: [
      "When the Gold Coast became independent in 1957, Kwame Nkrumah’s government named the new state Ghana in honour of the medieval empire.",
      "The Soninke people of Mali, Mauritania, Senegal and the Gambia preserve the traditions of Wagadu.",
      "Ghana established the pattern, followed by Mali and Songhai, of a savanna state built on the trans-Saharan trade.",
    ],
    relatedEvents: ["ghana-independence"],
    references: [
      {
        title: "Ghana (historical West African empire)",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Ghana-historical-West-African-empire",
        kind: "reference",
      },
      {
        title: "The Empires of the Western Sudan",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/the-empires-of-the-western-sudan",
        kind: "museum",
      },
      {
        title: "The Trans-Saharan Gold Trade (7th–14th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century",
        kind: "museum",
      },
    ],
  },
  {
    slug: "swahili-coast",
    name: "The Swahili City-States",
    region: "East African coast",
    period: "c. 800 – c. 1890",
    startYear: 800,
    modernCountries: ["Kenya", "Tanzania", "Mozambique", "Somalia", "Comoros"],
    summary:
      "Along some 3,000 kilometres of the East African coast, independent trading towns such as Kilwa, Mombasa and Zanzibar linked the African interior to Arabia, India and China. Their people built in coral stone, practised Islam and spoke Kiswahili, a Bantu language.",
    keyFacts: [
      { label: "Period", value: "Towns from c. 8th century; height c. 1100–1500" },
      { label: "Principal towns", value: "Kilwa, Mombasa, Malindi, Lamu, Pate, Zanzibar, Sofala" },
      { label: "Language", value: "Kiswahili, a Bantu language with many Arabic loanwords" },
      { label: "Trade goods", value: "Gold, ivory, timber and enslaved people out; cloth, beads and porcelain in" },
      { label: "Religion", value: "Islam, from at least the 8th century" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "disputed",
        paragraphs: [
          "The towns’ own chronicles, written down from the sixteenth century, say they were founded by princes from Shiraz in Persia. Colonial-era scholars took this further and described the Swahili as an Arab or Persian civilisation planted on African soil.",
          "Archaeology has overturned that picture. Excavations at Shanga, in the Lamu archipelago, and elsewhere show towns growing from local farming and fishing villages from the eighth century, with small timber mosques rebuilt again and again on the same spot. Kiswahili is a Bantu language in its grammar and core vocabulary.",
          "A study of ancient DNA published in Nature in 2023 added a further layer: among elite burials in several towns, people of African and of Persian ancestry had begun to have children together by about 1000 CE. Scholars now tend to describe Swahili society as African in origin and language, formed through centuries of Indian Ocean contact; how far the Shirazi tradition preserves a memory of real arrivals is still debated.",
        ],
      },
      {
        heading: "Power and trade",
        certainty: "established",
        paragraphs: [
          "The monsoon set the calendar. Winds blew ships down from Arabia and India between about November and March and carried them home again from April. Swahili merchants were the middlemen: they gathered gold from the Zimbabwe plateau, ivory, rock crystal and mangrove poles, and exchanged them for Indian cotton, glass beads and Chinese porcelain.",
          "No single ruler governed the coast. Each town had its own sultan or council and they competed, sometimes violently. Kilwa, on an island off southern Tanzania, was the richest in the thirteenth and fourteenth centuries because it controlled the gold shipped from Sofala. It minted its own copper coins, and its ruler built the clifftop palace of Husuni Kubwa. The Moroccan traveller Ibn Battuta, who visited in 1331, praised the town and its sultan’s generosity.",
          "In the early fifteenth century the fleets of the Chinese admiral Zheng He reached the coast, and a giraffe from Malindi was presented at the Ming court in 1415.",
        ],
      },
      {
        heading: "Daily life and belief",
        certainty: "interpretation",
        paragraphs: [
          "Wealthy families lived in houses of coral rag and lime plaster, with carved niches for displaying imported bowls. Excavation shows that most townspeople lived around them in houses of earth and thatch, and that the towns depended on farmers and fishers in the surrounding countryside for millet, rice, coconuts and fish.",
          "Islam shaped the towns’ life: the Friday mosque stood at the centre, and tombs were often marked by tall pillars. Poetry in Kiswahili was written in Arabic script; the oldest surviving manuscripts date from the eighteenth century, though the tradition is certainly older. Evidence for the lives of women, the poor and the enslaved is much thinner than for the merchant elite.",
        ],
      },
      {
        heading: "Portuguese, Omanis and Zanzibar",
        certainty: "established",
        paragraphs: [
          "Vasco da Gama sailed up the coast in 1498. In 1505 a Portuguese fleet sacked Kilwa and Mombasa, and Portugal set out to command the gold and ivory trade by force. It built Fort Jesus at Mombasa in the 1590s. The trade it seized shrank in its hands, and Kilwa never recovered its former standing.",
          "Coastal towns sought help from Oman, whose forces took Fort Jesus in 1698 after a long siege. In the nineteenth century the Omani ruler Sayyid Said moved his court to Zanzibar, which grew rich on clove plantations and on a greatly expanded trade in ivory and enslaved people from the interior. Britain pressed the sultan to close the Zanzibar slave market in 1873, and declared a protectorate over the island in 1890.",
        ],
      },
    ],
    legacy: [
      "Kiswahili is spoken by some 200 million people, by UNESCO’s estimate, and is a working language of the African Union.",
      "The ruins of Kilwa Kisiwani and Songo Mnara, Lamu Old Town, Fort Jesus and the Stone Town of Zanzibar are UNESCO World Heritage Sites.",
      "Swahili towns such as Lamu and Mombasa have been lived in continuously for many centuries.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Ruins of Kilwa Kisiwani and Ruins of Songo Mnara",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/144/",
        kind: "institution",
      },
      {
        title: "Stone Town of Zanzibar",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/173/",
        kind: "institution",
      },
      {
        title: "Fort Jesus, Mombasa",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1295/",
        kind: "institution",
      },
      {
        title: "Entwined African and Asian genetic roots of medieval peoples of the Swahili coast",
        publisher: "Nature, vol. 615 (2023)",
        url: "https://www.nature.com/articles/s41586-023-05754-w",
        kind: "journal",
      },
    ],
  },
  {
    slug: "ife-and-yoruba-city-states",
    name: "Ife and the Yoruba City-States",
    region: "West Africa (Yorubaland)",
    period: "Settled by c. 6th century; height c. 1100 – c. 1500",
    startYear: 1000,
    modernCountries: ["Nigeria", "Benin", "Togo"],
    summary:
      "Ile-Ife, in what is now south-western Nigeria, is held by the Yoruba to be the place where the world began. Between about the twelfth and fifteenth centuries its artists made naturalistic heads in copper alloy and terracotta that rank among the finest sculpture of any age.",
    keyFacts: [
      { label: "Centre", value: "Ile-Ife, in present-day Osun State, Nigeria" },
      { label: "Artistic height", value: "c. 12th – 15th century" },
      { label: "Ruler", value: "The Ooni of Ife" },
      { label: "Known for", value: "Life-size heads in copper alloy and terracotta; glass beads; potsherd pavements" },
      { label: "Language", value: "Yoruba" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "interpretation",
        paragraphs: [
          "In Yoruba tradition Ife is where creation happened: Oduduwa descended from the sky, spread earth upon the waters and became the first king. Rulers of many Yoruba towns, and of Benin, trace their descent and their right to wear a beaded crown to his line. These are sacred traditions, told in several differing versions, and are not dated history.",
          "Archaeology shows a settlement at Ife from around the middle of the first millennium CE, growing into a substantial town by about the eleventh century. Its courtyards and streets were paved with broken pottery set on edge in herringbone patterns, and it was ringed by earthen walls.",
        ],
      },
      {
        heading: "Art and craft",
        certainty: "established",
        paragraphs: [
          "Ife’s sculptors modelled heads and figures in terracotta and cast them in copper alloys by the lost-wax method, in which a wax model is encased in clay, melted out and replaced by molten metal. The faces are calm, idealised and closely observed, many covered with fine vertical lines. Most are dated to between the twelfth and fifteenth centuries.",
          "In 1938 workmen digging foundations at the Wunmonije Compound, near the palace, uncovered a group of life-size metal heads; the British Museum’s records count seventeen heads and part of a figure. Most are in Nigeria’s national collections. One was taken abroad and has been in the British Museum since 1939.",
          "Ife was also a centre of glassmaking. Crucibles and waste from the site of Igbo Olokun show that glass was made there from local raw materials, to a recipe not known elsewhere, and worked into the beads that were a mark of rank across the region.",
        ],
      },
      {
        heading: "Daily life and belief",
        certainty: "interpretation",
        paragraphs: [
          "Evidence for how ordinary people lived in early Ife is limited, since excavation has focused on shrines and the finds of sculpture. The town stood in forest country, and its people are thought to have farmed yams and oil palms, as their descendants did, and traded southward to the coast and north towards the Niger.",
          "Religion centred on the orisha, divinities such as Obatala, Ogun and Olokun, each with its own shrines and priests, and on reverence for royal ancestors. Many scholars think the heads were used in rites connected with kingship, perhaps funerary or commemorative ones; holes around some of the faces may have held crowns, veils or beards. Their exact purpose is not known.",
        ],
      },
      {
        heading: "How the heads were read",
        certainty: "established",
        paragraphs: [
          "When the German ethnologist Leo Frobenius saw Ife sculpture in 1910 he refused to believe it was African, and proposed that he had found the lost Atlantis of Greek legend. The idea had no evidence behind it.",
          "The 1938 finds, and later excavation and dating, settled the matter. The heads were made in Ife, by Ife artists, within a long local tradition of terracotta sculpture. Their publication changed how museums and art historians outside Africa wrote about the continent’s art.",
        ],
      },
      {
        heading: "Ife among the Yoruba states",
        certainty: "interpretation",
        paragraphs: [
          "Ife was never the capital of a large empire. From about the fifteenth century political and military weight passed to other Yoruba kingdoms, such as Oyo, Ijebu and Owo, and to Benin, and casting in metal declined at Ife. Historians have suggested shifts in trade routes as one cause, but the evidence is slight.",
          "Its religious standing endured. The Ooni of Ife remained the senior spiritual figure among Yoruba rulers, and other kingdoms continued to look to Ife to confirm the legitimacy of their kings.",
        ],
      },
    ],
    legacy: [
      "The Ooni of Ife remains one of the most senior traditional rulers in Nigeria.",
      "Yoruba religion, carried across the Atlantic by enslaved people, lives on in Candomblé in Brazil and Santería in Cuba.",
      "The Ife heads are central to Nigeria’s national museums and to the modern study of African art.",
      "The Osun-Osogbo Sacred Grove, a Yoruba shrine landscape near Ife, is a UNESCO World Heritage Site.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Ife (from ca. 6th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/ife-from-ca-6th-century",
        kind: "museum",
      },
      {
        title: "Ife Terracottas (1000–1400 A.D.)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/ife-terracottas-1000-1400-a-d",
        kind: "museum",
      },
      {
        title: "Ife head (museum number Af1939,34.1)",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/collection/object/E_Af1939-34-1",
        kind: "museum",
      },
      {
        title: "Ile-Ife",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Ile-Ife",
        kind: "reference",
      },
    ],
  },
  {
    slug: "great-zimbabwe",
    name: "Great Zimbabwe",
    region: "Southern Africa (Zimbabwe plateau)",
    period: "c. 1100 – c. 1450",
    startYear: 1100,
    modernCountries: ["Zimbabwe"],
    summary:
      "On the plateau between the Zambezi and the Limpopo, ancestors of the Shona built the largest ancient stone structures in Africa south of the Sahara. Their city was the capital of a state grown rich on cattle and on gold traded to the Indian Ocean coast.",
    keyFacts: [
      { label: "Period", value: "Built c. 1100 – c. 1450" },
      { label: "Location", value: "Near Masvingo, south-eastern Zimbabwe" },
      { label: "Builders", value: "Ancestors of the Shona" },
      { label: "Known for", value: "Mortarless granite walls up to about 11 metres high; carved soapstone birds" },
      { label: "Trade goods", value: "Gold, ivory and cattle; imported glass beads, cloth and ceramics" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "established",
        paragraphs: [
          "Farming communities who spoke an early form of Shona settled the hill at Great Zimbabwe in about the eleventh century. Over the next three hundred years their rulers raised walls of granite blocks, split from the natural domes of the plateau and laid in even courses without mortar.",
          "The name comes from Shona words usually translated as “houses of stone”. More than two hundred smaller stone-walled sites of the same tradition are scattered across Zimbabwe and neighbouring countries.",
        ],
      },
      {
        heading: "The city",
        certainty: "established",
        paragraphs: [
          "The site has three parts. The Hill Complex, the oldest, threads walls between giant boulders on a granite spur. Below it stands the Great Enclosure, whose outer wall runs for about 250 metres and rises to some 11 metres, enclosing a solid conical tower. Between and around them lie the Valley ruins.",
          "The walls were not roofed. They enclosed houses of daga, a hard-setting mixture of clay and gravel, with thatched roofs. Most archaeologists read the walls as statements of rank and privacy rather than as defences.",
          "Eight birds carved in soapstone, each on a tall column, were found at the site, most of them on the hill. Their meaning is uncertain; they may have represented royal ancestors.",
        ],
      },
      {
        heading: "Daily life and trade",
        certainty: "interpretation",
        paragraphs: [
          "Wealth was counted first in cattle. The great majority of the people lived in closely packed daga houses outside the stone enclosures, growing sorghum and millet. Bones from the site suggest that the elite ate much of the beef.",
          "Gold from the plateau’s mines and ivory went down to the coast, to Sofala and on to Kilwa. In return came the things archaeologists have found at the site: glass beads from India, a Persian bowl, Chinese celadon dishes and a coin minted at Kilwa. Local craftsmen worked gold, copper and iron and spun cotton.",
        ],
      },
      {
        heading: "Size and decline",
        certainty: "disputed",
        paragraphs: [
          "Great Zimbabwe ceased to be a major centre in about the middle of the fifteenth century, and why is argued over. The long-standing explanation, repeated in UNESCO’s description of the site, is that a city of more than 10,000 people exhausted its farmland, grazing and timber. Other historians stress politics and trade: the rise of the Mutapa state to the north and of Khami to the west, and the shifting of the gold trade towards the Zambezi.",
          "The population itself is in dispute. Estimates of up to 18,000 or more were long standard. Some recent archaeological work, notably by Shadreck Chirikure and colleagues, argues that different parts of the site were occupied at different times, that the peak population was much lower, and that people continued to live there well after 1450. The dating of the decline, and whether “collapse” is the right word, remain open.",
        ],
      },
      {
        heading: "Denial and recovery",
        certainty: "established",
        paragraphs: [
          "European visitors from the 1870s refused to credit Africans with the ruins and attributed them to Phoenicians, Arabs or the Queen of Sheba. Early diggers employed by Cecil Rhodes’s British South Africa Company destroyed deposits in search of gold and evidence for those theories.",
          "Professional excavation by David Randall-MacIver in 1905 and by Gertrude Caton-Thompson in 1929 showed that the site was medieval and African in origin. The white-minority government of Rhodesia nonetheless discouraged that conclusion in official publications into the 1970s.",
        ],
      },
    ],
    legacy: [
      "The country took the name Zimbabwe at independence in 1980, and a soapstone bird from the site appears on its flag and coat of arms.",
      "Great Zimbabwe National Monument has been a UNESCO World Heritage Site since 1986.",
      "Soapstone birds removed in the colonial period have been returned from South Africa and Germany.",
    ],
    relatedEvents: ["zimbabwe-independence"],
    references: [
      {
        title: "Great Zimbabwe National Monument",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/364/",
        kind: "institution",
      },
      {
        title: "Great Zimbabwe (11th–15th Century)",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/great-zimbabwe-11th-15th-century",
        kind: "museum",
      },
      {
        title: "Great Zimbabwe",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Great-Zimbabwe",
        kind: "reference",
      },
    ],
  },
  {
    slug: "benin-kingdom",
    name: "The Kingdom of Benin",
    region: "West Africa (Edo country)",
    period: "c. 1200 – 1897 (monarchy continues)",
    startYear: 1200,
    modernCountries: ["Nigeria"],
    summary:
      "The Edo kingdom of Benin, in the forest of what is now southern Nigeria, was ruled by a sacred king, the Oba, and served by hereditary guilds whose brass and ivory work is among the world’s great court arts. British forces sacked its capital in 1897 and carried off thousands of those works.",
    keyFacts: [
      { label: "Capital", value: "Benin City (Edo), in present-day Edo State, Nigeria" },
      { label: "People and language", value: "Edo" },
      { label: "Ruler", value: "The Oba of Benin" },
      { label: "Known for", value: "Cast brass plaques and heads, carved ivory, vast earthworks" },
      { label: "Trade goods", value: "Pepper, ivory, cloth, later palm oil" },
      { label: "Not to be confused with", value: "The modern Republic of Benin, formerly Dahomey, to the west" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "disputed",
        paragraphs: [
          "Edo tradition says the land was first ruled by kings called the Ogiso, and that the present dynasty began when a prince named Oranmiyan came from Ife and fathered the first Oba, Eweka. Historians usually place this around the thirteenth century, though the date rests on king lists and cannot be fixed.",
          "The story is told differently in different places. Yoruba accounts make Oranmiyan a son of Oduduwa of Ife; the Benin palace holds that he was the descendant of an exiled Edo prince, so that the dynasty is Edo in origin. Both are traditions, and scholars do not agree on what events lie behind them.",
        ],
      },
      {
        heading: "The Oba, the palace and the guilds",
        certainty: "established",
        paragraphs: [
          "Benin became a military power in the fifteenth century under Oba Ewuare, who is credited with rebuilding the capital and reorganising the court. Portuguese ships reached the coast in the 1480s, and the two courts exchanged ambassadors. Benin sold pepper, ivory and cloth and bought brass and copper in the form of bracelets called manillas, which its casters melted down.",
          "Craftsmen were organised in guilds that worked for the Oba. The brass-casters, the Igun Eronmwon, lived and worked on Igun Street, as their successors still do; the ivory and wood carvers formed another guild. They made the commemorative heads set on royal ancestral altars, and the hundreds of rectangular plaques, cast mainly in the sixteenth and seventeenth centuries, that once covered the wooden pillars of the palace.",
          "The Queen Mother, the Iyoba, held her own court. The first to bear the title, Idia, mother of the sixteenth-century Oba Esigie, is portrayed in a celebrated group of ivory pendant masks.",
        ],
      },
      {
        heading: "Daily life and belief",
        certainty: "interpretation",
        paragraphs: [
          "Most people of the kingdom were farmers in villages around the capital, growing yams and tapping oil palms, and owing tribute and service to the Oba through their chiefs. Women wove cotton cloth that was traded along the coast. Visitors’ accounts describe the city itself as laid out along broad, straight streets.",
          "City and villages were enclosed by banks and ditches dug over several centuries. Surveys have traced thousands of kilometres of these earthworks across the Benin region. The Oba was regarded as sacred, and the annual round of palace ceremonies, including the Igue festival, was held to secure the wellbeing of the whole kingdom.",
        ],
      },
      {
        heading: "1897",
        certainty: "established",
        paragraphs: [
          "By the 1890s Britain was pressing to open Benin’s trade to its own merchants. In January 1897 a British party led by the acting consul-general, James Phillips, set out for Benin City although the Oba had asked it to wait. It was ambushed on the road and most of its members were killed.",
          "In February a British naval force took and burned much of Benin City. Oba Ovonramwen was deposed and exiled to Calabar, where he died in 1914. The troops stripped the palace: thousands of brass plaques, heads, ivories and other objects were removed, and many were sold in London to defray the cost of the expedition. They passed to museums and private collections across Europe and North America.",
        ],
      },
      {
        heading: "Afterlife and return",
        certainty: "established",
        paragraphs: [
          "The monarchy was restored under British rule in 1914, when Ovonramwen’s son was installed as Oba Eweka II, and it continues today. The guilds of Igun Street still cast in brass.",
          "Nigeria has sought the return of the looted works since before independence. When it hosted the FESTAC festival in 1977 it chose the ivory mask of Queen Idia in the British Museum as the emblem and asked to borrow the original; the loan was refused. In 2022 Germany transferred ownership of more than a thousand Benin objects in its museums to Nigeria, and the Smithsonian Institution returned twenty-nine. The British Museum, which holds more than 900 objects from Benin, has not returned its collection.",
        ],
      },
    ],
    legacy: [
      "The Oba of Benin remains one of Nigeria’s most prominent traditional rulers.",
      "Brass-casting continues on Igun Street in Benin City, in the hands of the same guild.",
      "The Benin Bronzes have become the best-known case in the worldwide debate over the return of objects taken under colonial rule.",
      "The Benin earthworks are on Nigeria’s tentative list for World Heritage status.",
    ],
    relatedEvents: ["festac-77"],
    references: [
      {
        title: "Benin Bronzes",
        publisher: "The British Museum",
        url: "https://www.britishmuseum.org/about-us/british-museum-story/contested-objects-collection/benin-bronzes",
        kind: "museum",
      },
      {
        title: "Origins and Empire: The Benin, Owo, and Ijebu Kingdoms",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/origins-and-empire-the-benin-owo-and-ijebu-kingdoms",
        kind: "museum",
      },
      {
        title: "Benin (historical kingdom, West Africa)",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Benin-historical-kingdom-West-Africa",
        kind: "reference",
      },
      {
        title: "Benin Iya / Sungbo’s Eredo (Tentative List)",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/tentativelists/488/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "mali-empire",
    name: "The Mali Empire",
    region: "West Africa (upper Niger and western Sahel)",
    period: "c. 1235 – c. 1600",
    startYear: 1235,
    modernCountries: ["Mali", "Guinea", "Senegal", "The Gambia", "Mauritania", "Guinea-Bissau", "Niger"],
    summary:
      "Founded by Sundiata Keita in the thirteenth century, Mali grew into the largest state West Africa had yet seen, stretching from the Atlantic to the bend of the Niger. Its gold supplied the Mediterranean world, and under its rule Timbuktu became a city of scholars.",
    keyFacts: [
      { label: "Period", value: "c. 1235 – c. 1600; height in the 14th century" },
      { label: "People", value: "Mande (Malinke) heartland; many subject peoples" },
      { label: "Ruler’s title", value: "Mansa" },
      { label: "Known for", value: "Gold; Mansa Musa’s pilgrimage of 1324–25; the mosques and schools of Timbuktu and Djenné" },
      { label: "Trade goods", value: "Gold, salt, copper, kola nuts" },
    ],
    sections: [
      {
        heading: "Origins: Sundiata",
        certainty: "interpretation",
        paragraphs: [
          "Mali began as a small Mande kingdom on the upper Niger. Its rise is told in the epic of Sundiata, performed by generations of griots: a prince unable to walk as a child, driven into exile, who returns to defeat the sorcerer-king Sumanguru Kante of Sosso at the battle of Kirina, around 1235.",
          "The epic is oral literature, shaped and reshaped over seven centuries, and its details cannot be checked. That Sundiata existed and founded the empire is supported by the fourteenth-century historian Ibn Khaldun, who recorded a king list from Malian informants in Cairo. A charter of rights said to have been proclaimed at Sundiata’s accession is likewise known only from oral tradition.",
        ],
      },
      {
        heading: "Power and trade",
        certainty: "established",
        paragraphs: [
          "Mali took over the trade that had enriched Ghana and extended it. Its mansas controlled the routes from the goldfields of Bambuk and Bure to the desert ports, and taxed the salt, copper and cloth coming south. Much of the gold coined in North Africa and southern Europe in the fourteenth century came from its territory.",
          "The Moroccan traveller Ibn Battuta spent several months in Mali in 1352–53. He complained about his reception and disapproved of the freedom of women, but he praised the safety of the roads and the people’s insistence on justice, and described the elaborate ceremony of the mansa’s court.",
        ],
      },
      {
        heading: "Mansa Musa",
        certainty: "disputed",
        paragraphs: [
          "Mansa Musa, who ruled from about 1312 to about 1337, made the pilgrimage to Mecca in 1324–25. That he passed through Cairo and spent and gave away gold on a scale people there remembered is well attested: the Syrian writer al-Umari, who arrived some years later, was told that the price of gold in the city had fallen and stayed low for years.",
          "The figures are another matter. The caravan of 60,000 people often quoted comes from chronicles written in Timbuktu some three centuries later. The modern claim that Musa was the richest person in history is not a finding of historians; there is no reliable way to price the wealth of a fourteenth-century ruler, and scholars treat such valuations as guesswork.",
          "Al-Umari also reports Musa’s story that his predecessor sent a fleet into the Atlantic and never returned. The source does not name that ruler; his identification as “Abu Bakr II” is a modern inference that several specialists reject. There is no evidence that any such voyage reached the Americas.",
        ],
      },
      {
        heading: "Daily life and learning",
        certainty: "interpretation",
        paragraphs: [
          "The great majority of Mali’s people were farmers, herders and fishers along the Niger and its floodplain, growing millet, sorghum and African rice. Evidence for their lives is sparse; it comes from archaeology at sites such as Jenne-jeno and from the brief remarks of Arab visitors. Islam was the religion of the court and the trading towns, while most country people kept older beliefs.",
          "Musa returned from Mecca with scholars and an Andalusian architect, al-Sahili, to whom tradition credits the Djinguereber Mosque in Timbuktu. Built of mud brick and replastered each year by the community, the mosques of Timbuktu and Djenné became centres of teaching. Timbuktu’s reputation for scholarship, and its trade in books, reached its height later, under Songhai.",
        ],
      },
      {
        heading: "Decline and afterlife",
        certainty: "interpretation",
        paragraphs: [
          "Disputed successions weakened the empire after the fourteenth century. Tuareg forces took Timbuktu in the 1430s, and the rising Songhai kingdom of Gao stripped away the eastern provinces. Mali shrank back to its Mande heartland and had fragmented by the seventeenth century.",
          "Even the site of its capital is uncertain. The town of Niani in Guinea was long identified as the imperial seat, but excavation has not confirmed it and other locations have been proposed.",
        ],
      },
    ],
    legacy: [
      "The Republic of Mali took the empire’s name at independence in 1960.",
      "The Sundiata epic is still performed by griots across West Africa.",
      "Timbuktu and the Old Towns of Djenné are UNESCO World Heritage Sites.",
      "A portrait of Mansa Musa holding a gold nugget on the Catalan Atlas of 1375 fixed Mali’s wealth in the European imagination.",
    ],
    relatedEvents: ["year-of-africa-1960"],
    references: [
      {
        title: "Mali (historical empire, Africa)",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Mali-historical-empire-Africa",
        kind: "reference",
      },
      {
        title: "Mūsā I of Mali",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/biography/Musa-I-of-Mali",
        kind: "reference",
      },
      {
        title: "Timbuktu",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/119/",
        kind: "institution",
      },
      {
        title: "The Empires of the Western Sudan",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/the-empires-of-the-western-sudan",
        kind: "museum",
      },
    ],
  },
  {
    slug: "ethiopian-empire",
    name: "The Ethiopian Empire",
    region: "Horn of Africa",
    period: "1270 – 1974",
    startYear: 1270,
    modernCountries: ["Ethiopia", "Eritrea"],
    summary:
      "For seven centuries a Christian monarchy claiming descent from Solomon ruled the Ethiopian highlands. In 1896 its army defeated an Italian invasion at Adwa, and Ethiopia entered the twentieth century as an independent African state.",
    keyFacts: [
      { label: "Period", value: "1270 – 1974 (Solomonic dynasty)" },
      { label: "Capitals", value: "Moving royal camps; Gondar from 1636; Addis Ababa from the 1880s" },
      { label: "Languages", value: "Amharic at court; Ge’ez in church and scholarship; many others" },
      { label: "Religion", value: "Ethiopian Orthodox Christianity was the state church; large Muslim and other communities" },
      { label: "Known for", value: "Illuminated manuscripts, the castles of Gondar, victory at Adwa in 1896" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "interpretation",
        paragraphs: [
          "In 1270 a nobleman named Yekuno Amlak overthrew the Zagwe dynasty, the builders of the rock-hewn churches of Lalibela, and founded a new royal line. He and his successors claimed to restore the house of the ancient kings of Aksum.",
          "That claim was set out in the Kebra Nagast, “The Glory of the Kings”, compiled in Ge’ez in the fourteenth century. It tells how the Queen of Sheba bore King Solomon a son, Menelik, who brought the Ark of the Covenant to Ethiopia. Historians read it as a charter of legitimacy for the new dynasty rather than as a record of events; within Ethiopian Orthodox tradition it is sacred history.",
        ],
      },
      {
        heading: "Church, court and war",
        certainty: "established",
        paragraphs: [
          "The medieval emperors had no fixed capital. They moved through the highlands with a vast tented camp, collecting tribute and founding monasteries. Amda Seyon in the fourteenth century and Zara Yaqob in the fifteenth extended royal power and reformed the church.",
          "Between 1529 and 1543 the armies of Ahmad ibn Ibrahim al-Ghazi of the neighbouring sultanate of Adal overran much of the kingdom. He was killed in 1543 by an Ethiopian force fighting with a contingent of Portuguese musketeers. In the next century Emperor Fasilides founded a permanent capital at Gondar, in 1636, where he and his successors built stone castles.",
          "From 1769 to 1855 the emperors were figureheads and regional lords held real power, a period Ethiopians call the Zemene Mesafint, the “Era of the Princes”.",
        ],
      },
      {
        heading: "Daily life and belief",
        certainty: "interpretation",
        paragraphs: [
          "Most highland Ethiopians were farmers who worked the land with ox-drawn ploughs and grew teff, barley and wheat. Teff was made into injera, the fermented flatbread that is still the basis of the national cuisine. Farming families held hereditary rights to land but owed a share of the crop and labour to lords and to the church, whose calendar of fasts and feast days ordered the year.",
          "Monasteries were the schools. Monks copied scripture, saints’ lives and royal chronicles on parchment and painted them in a distinctive style. The empire always contained many peoples and faiths, including Muslims, the Jewish community of the Beta Israel, and the Oromo; the court chronicles speak mostly for the Christian elite, and other voices are harder to recover.",
        ],
      },
      {
        heading: "Adwa",
        certainty: "established",
        paragraphs: [
          "Tewodros II reunited the country from 1855. His successors faced Egypt, the Mahdist state in Sudan and, from the 1880s, Italy, which had taken the Red Sea coast as its colony of Eritrea. The Italian text of the Treaty of Wuchale, signed in 1889, made Ethiopia a protectorate; the Amharic text did not. Emperor Menelik II repudiated it.",
          "Italy invaded. On 1 March 1896, at Adwa in Tigray, an Ethiopian army of around 100,000, led by Menelik and Empress Taytu and armed with modern rifles and artillery, routed an Italian force of fewer than 20,000. In the Treaty of Addis Ababa that October, Italy recognised Ethiopia’s independence.",
        ],
      },
      {
        heading: "After Adwa",
        certainty: "interpretation",
        paragraphs: [
          "Adwa is widely seen as a turning point in the history of colonialism: an African state had defeated a European army in the field and kept its sovereignty, and the news was celebrated across Africa and the African diaspora. Historians also note that in the same years Menelik’s own armies conquered large territories to the south and west, whose peoples experienced the empire as a conqueror.",
          "Italy invaded again in 1935 and occupied the country until 1941, when Ethiopian fighters and British-led forces restored Emperor Haile Selassie. He was deposed by a military committee, the Derg, on 12 September 1974, after famine and unrest, and the monarchy was abolished the following year.",
        ],
      },
    ],
    legacy: [
      "Ethiopia’s independence made it a symbol for pan-African movements, and Addis Ababa became the seat of the Organisation of African Unity in 1963 and of the African Union after it.",
      "Green, gold and red, the colours of the Ethiopian flag, were adopted by many newly independent African states.",
      "The Ethiopian Orthodox Tewahedo Church is one of the oldest Christian churches in the world.",
      "The castles of Fasil Ghebbi at Gondar and the churches of Lalibela are UNESCO World Heritage Sites.",
    ],
    relatedEvents: ["founding-of-the-oau", "second-world-war"],
    references: [
      {
        title: "Solomonid dynasty",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Solomonid-dynasty",
        kind: "reference",
      },
      {
        title: "Battle of Adwa",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Battle-of-Adwa",
        kind: "reference",
      },
      {
        title: "Fasil Ghebbi, Gondar Region",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/19/",
        kind: "institution",
      },
      {
        title: "African Christianity in Ethiopia",
        publisher: "The Metropolitan Museum of Art, Heilbrunn Timeline of Art History",
        url: "https://www.metmuseum.org/essays/african-christianity-in-ethiopia",
        kind: "museum",
      },
    ],
  },
  {
    slug: "oyo-empire",
    name: "The Oyo Empire",
    region: "West Africa (Yorubaland)",
    period: "c. 1400 – c. 1836",
    startYear: 1400,
    modernCountries: ["Nigeria", "Benin", "Togo"],
    summary:
      "From a capital on the northern edge of Yoruba country, Oyo built the largest of the Yoruba states on the strength of its cavalry. Its constitution balanced a king, the Alaafin, against a council of nobles able to depose him.",
    keyFacts: [
      { label: "Period", value: "Founded c. 14th–15th century; height c. 1650–1750; capital abandoned c. 1835–36" },
      { label: "Capital", value: "Oyo-Ile (Old Oyo), in the north of present-day Oyo State, Nigeria" },
      { label: "Ruler", value: "The Alaafin of Oyo" },
      { label: "Language", value: "Yoruba" },
      { label: "Known for", value: "Cavalry armies; the Oyo Mesi council; the worship of Sango" },
    ],
    sections: [
      {
        heading: "Origins and chronology",
        certainty: "disputed",
        paragraphs: [
          "Oyo tradition names its founder as Oranmiyan, a prince of Ife who is also claimed as the ancestor of Benin’s dynasty, and says that an early Alaafin, Sango, was deified as the orisha of thunder. These are traditions of origin, not dated events.",
          "Almost all of Oyo’s early history comes from oral tradition, much of it collected in the 1890s by the Yoruba clergyman Samuel Johnson for his History of the Yorubas. The traditions give a sequence of kings but no dates. Historians such as Robin Law have built a chronology by counting reigns and matching episodes to outside records, and their results differ: the kingdom’s foundation is placed anywhere from the late fourteenth to the fifteenth century.",
          "The same uncertainty applies to a central episode, in which invaders from Nupe drove the court into exile at Igboho before it returned to Oyo-Ile. It is usually dated to the sixteenth century, with a return around 1600, but these dates are estimates.",
        ],
      },
      {
        heading: "Power and government",
        certainty: "established",
        paragraphs: [
          "Oyo-Ile stood in open savanna, where horses could live and be used in war, unlike in the forest to the south. With horses bought from the north, Oyo’s cavalry made it the dominant power between the Niger and the coast by the later seventeenth century. Its armies invaded Dahomey repeatedly in the 1720s, and from about 1730 Dahomey paid Oyo an annual tribute.",
          "The Alaafin was a sacred king, but not an absolute one. Seven hereditary nobles, the Oyo Mesi, chose him, commanded the capital’s forces through their leader the Bashorun, and could declare that he had been rejected, which obliged him to take his own life. A further society, the Ogboni, could check the Oyo Mesi in turn.",
          "In the mid eighteenth century the Bashorun Gaha used these powers to dominate a succession of Alaafins, until Alaafin Abiodun overthrew him in about 1774.",
        ],
      },
      {
        heading: "Daily life and trade",
        certainty: "interpretation",
        paragraphs: [
          "Most of Oyo’s people were farmers living in walled towns and walking out to their fields of yams, guinea corn and, later, maize. Households were grouped in large family compounds. Weaving and indigo dyeing, leatherwork, calabash carving and ironworking were established crafts, and periodic markets, largely run by women, linked the towns.",
          "Oyo sat between two trading systems. From the north it bought horses, salt and natron; to the south it sent cloth and, increasingly in the eighteenth century, enslaved people, marched to the coast at Ouidah, Porto-Novo and Badagry and sold to European ships. The empire both profited from the Atlantic slave trade and, in its collapse, supplied many of its victims.",
        ],
      },
      {
        heading: "Collapse",
        certainty: "established",
        paragraphs: [
          "After Abiodun’s death in 1789 the balance between king and nobles broke down. Around 1817 Afonja, the empire’s senior military commander, based at Ilorin, rebelled with the support of Muslim Hausa, Fulani and Yoruba followers. His allies later killed him, and Ilorin became an emirate of the Sokoto Caliphate.",
          "Dahomey stopped paying tribute in the 1820s. Oyo-Ile itself was abandoned in about 1835–36 under pressure from Ilorin. Its people moved south, where Alaafin Atiba founded a new Oyo on the site of the present city.",
        ],
      },
      {
        heading: "Afterlife",
        certainty: "interpretation",
        paragraphs: [
          "The fall of Oyo set off decades of war among the Yoruba states, from which Ibadan emerged as the strongest. Historians link these wars to the very large numbers of Yoruba speakers sold into the Atlantic trade in its last decades, most of them shipped to Brazil and Cuba.",
          "There they kept their gods. The worship of Sango and the other orisha became part of Candomblé in Bahia and of Santería in Cuba, and Yoruba-derived religion is practised today across the Americas.",
        ],
      },
    ],
    legacy: [
      "The Alaafin of Oyo remains a leading Yoruba traditional ruler, reigning from the city founded in the 1830s.",
      "Oyo’s system of checks on royal power is frequently cited in studies of constitutional government in pre-colonial Africa.",
      "The ruins of Old Oyo lie within Old Oyo National Park and are on Nigeria’s tentative list for World Heritage status.",
      "Samuel Johnson’s History of the Yorubas, completed in 1897 and published in 1921, remains a foundational text of Yoruba historical writing.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Oyo empire",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Oyo-empire",
        kind: "reference",
      },
      {
        title: "Old Oyo (Tentative List)",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/tentativelists/489/",
        kind: "institution",
      },
      {
        title: "Yoruba",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Yoruba",
        kind: "reference",
      },
    ],
  },
  {
    slug: "songhai-empire",
    name: "The Songhai Empire",
    region: "West Africa (middle Niger)",
    period: "c. 1464 – 1591",
    startYear: 1464,
    modernCountries: ["Mali", "Niger", "Nigeria", "Burkina Faso", "Senegal", "Mauritania"],
    summary:
      "Songhai, with its capital at Gao on the Niger, was the last and largest of the great empires of the western Sahel. Under its rule Timbuktu reached its height as a centre of Islamic scholarship, before a Moroccan army armed with guns destroyed the state in 1591.",
    keyFacts: [
      { label: "Period", value: "Empire c. 1464 – 1591; kingdom of Gao much older" },
      { label: "Capital", value: "Gao, on the Niger in present-day Mali" },
      { label: "Principal rulers", value: "Sonni Ali (1464–92); Askia Muhammad (1493–1528)" },
      { label: "Known for", value: "The scholars and libraries of Timbuktu; a river fleet on the Niger" },
      { label: "Ended", value: "Battle of Tondibi, 1591" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "established",
        paragraphs: [
          "The Songhai people lived along the great bend of the Niger, and their town of Gao was a terminus of trans-Saharan trade by the ninth century. Inscribed marble tombstones of Gao’s Muslim rulers survive from around 1100, some of them carved in Spain and carried across the desert. In the fourteenth century Gao paid tribute to Mali.",
          "As Mali weakened, Gao’s king Sonni Ali, who came to power in 1464, turned the kingdom into an empire. He took Timbuktu in 1468 and Djenné after a long siege, using a fleet of war canoes to control the river.",
        ],
      },
      {
        heading: "The Askias",
        certainty: "established",
        paragraphs: [
          "Months after Sonni Ali’s death in 1492 one of his generals, Muhammad Ture, overthrew his son and took the title Askia. Askia Muhammad made the pilgrimage to Mecca in 1496–97, divided the empire into provinces under appointed governors, and favoured the Muslim scholars of the towns. A mud-brick pyramid tomb at Gao bears his name.",
          "At its widest the empire reached from near the Atlantic to the Hausa cities, and north to the salt mines of Taghaza in the Sahara. Askia Muhammad was deposed by his son in 1528; the dynasty’s longest and most stable later reign was that of Askia Dawud, from 1549 to 1582.",
        ],
      },
      {
        heading: "Timbuktu and learning",
        certainty: "established",
        paragraphs: [
          "Timbuktu in the sixteenth century was a city of teachers. Students came to study law, grammar, theology and astronomy with scholars attached to the Sankore, Djinguereber and Sidi Yahia mosques, and families built private libraries of manuscripts copied locally or imported from North Africa and Egypt. The traveller Leo Africanus, who described the city early in the century, wrote that books sold there for more than any other goods.",
          "The most celebrated of its scholars, Ahmad Baba, wrote dozens of works on law and biography. Many thousands of manuscripts from this tradition survive in family and public collections in Timbuktu and across the region.",
        ],
      },
      {
        heading: "Daily life and work",
        certainty: "interpretation",
        paragraphs: [
          "The scholars’ chronicles say little about ordinary people, and what follows is pieced together from them and from later practice. Life followed the river: Sorko fishers and boatmen worked the Niger, farmers grew rice and millet on its floodplain, and herders moved their cattle with the seasons. Salt came south in slabs on camels, and was traded for gold, grain and kola nuts.",
          "The chronicles also record royal estates along the river worked by enslaved people, who owed fixed quantities of grain each year. Islam was strongest in the trading towns; in the countryside older Songhai religious practice continued, and the rulers drew on both.",
        ],
      },
      {
        heading: "Fall, and the problem of sources",
        certainty: "disputed",
        paragraphs: [
          "The Moroccan sultan Ahmad al-Mansur sent an army of some 4,000 men across the Sahara to seize the source of West African gold. At Tondibi, near Gao, in 1591, its musketeers scattered a far larger Songhai force that had no firearms. The Moroccans occupied Gao, Timbuktu and Djenné and deported leading scholars, Ahmad Baba among them, to Marrakesh, but never governed the countryside. No comparable state replaced Songhai on the middle Niger.",
          "Most of what is known of Songhai comes from two chronicles written in Timbuktu in the seventeenth century, the Tarikh al-Sudan and the work known as the Tarikh al-Fattash. Their authors belonged to the scholarly families that Sonni Ali had persecuted, and they portray him as a tyrant and Askia Muhammad as a model ruler; Songhai oral tradition remembers Sonni Ali as a great magician-king. Historians also disagree about the Tarikh al-Fattash itself, parts of which are now widely held to have been rewritten in the nineteenth century.",
        ],
      },
    ],
    legacy: [
      "The Tomb of Askia at Gao and the mosques of Timbuktu are UNESCO World Heritage Sites.",
      "The manuscript libraries of Timbuktu are a major record of African scholarship in Arabic and in African languages written in Arabic script.",
      "In 2012–13, during the armed occupation of northern Mali, residents and librarians smuggled a large part of the city’s manuscripts out of Timbuktu to safety.",
      "Songhai languages are still spoken along the Niger in Mali and Niger.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Songhai empire",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Songhai-empire",
        kind: "reference",
      },
      {
        title: "Tomb of Askia",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/1139/",
        kind: "institution",
      },
      {
        title: "Muḥammad I Askia",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/biography/Muhammad-I-Askia",
        kind: "reference",
      },
      {
        title: "Timbuktu",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/119/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "transatlantic-slave-trade",
    name: "The Transatlantic Slave Trade and African Societies",
    region: "Atlantic Africa, from Senegambia to Angola and Mozambique",
    period: "1501 – 1866",
    startYear: 1501,
    modernCountries: [
      "Senegal",
      "The Gambia",
      "Guinea-Bissau",
      "Guinea",
      "Sierra Leone",
      "Liberia",
      "Côte d’Ivoire",
      "Ghana",
      "Togo",
      "Benin",
      "Nigeria",
      "Cameroon",
      "Gabon",
      "Republic of the Congo",
      "Democratic Republic of the Congo",
      "Angola",
      "Mozambique",
    ],
    summary:
      "Over three and a half centuries, European and American ships carried an estimated 12.5 million captive Africans across the Atlantic to be enslaved in the Americas. It was the largest forced migration by sea in history, and it reshaped the societies from which people were taken.",
    keyFacts: [
      { label: "Period", value: "1501 – 1866" },
      { label: "People embarked", value: "About 12.5 million (SlaveVoyages estimate)" },
      { label: "People who survived the crossing", value: "About 10.7 million (SlaveVoyages estimate)" },
      { label: "Largest region of embarkation", value: "West Central Africa (Kongo and Angola), close to half of the total" },
      { label: "Largest destination", value: "Brazil, followed by the Caribbean" },
      { label: "Principal carriers", value: "Portuguese and Brazilian, British, French, Spanish, Dutch and North American ships" },
    ],
    sections: [
      {
        heading: "Before the Atlantic trade",
        certainty: "interpretation",
        paragraphs: [
          "Slavery existed in many African societies before Europeans arrived by sea, as it did in Europe, Asia and the Americas, and enslaved Africans had been taken across the Sahara and the Indian Ocean for centuries. Forms of servitude varied widely. In many societies the enslaved were war captives or debtors who were absorbed into households over a generation or two.",
          "Historians generally distinguish these systems from what developed in the Americas: hereditary, racially defined chattel slavery, in which people were legally property and were worked in gangs on plantations and in mines to produce sugar, tobacco, gold and cotton for export. The Atlantic demand for labour was on a scale that nothing before it had approached.",
        ],
      },
      {
        heading: "The scale",
        certainty: "established",
        paragraphs: [
          "The fullest evidence is the Trans-Atlantic Slave Trade Database, published at SlaveVoyages.org, which draws on records of more than 36,000 voyages. Its compilers estimate that about 12.5 million people were put aboard ships on the African coast between 1501 and 1866 and that about 10.7 million were landed alive in the Americas. Roughly 1.8 million died at sea. These are estimates, revised as new records are found; they do not count those who died in capture, on the march to the coast or in confinement awaiting a ship.",
          "By the same estimates, nearly half of all captives embarked from West Central Africa, the coasts of Kongo and Angola. The Bight of Benin, the Bight of Biafra and the Gold Coast, in present-day Togo, Benin, Nigeria and Ghana, were the next largest regions. More than four in ten of those who survived were landed in Brazil; fewer than one in twenty were taken directly to mainland North America.",
          "The trade was heaviest in the eighteenth century, when more than half of all the captives were carried.",
        ],
      },
      {
        heading: "Capture, sale and the people taken",
        certainty: "established",
        paragraphs: [
          "Europeans rarely captured people themselves. They bought them, at forts, river ports and beaches, from African rulers and merchants in exchange for textiles, iron, guns, gunpowder, spirits, tobacco and cowrie shells. People were enslaved through war, raids, kidnapping, judicial sentence and debt, and were often marched for weeks before reaching the sea.",
          "Those taken were farmers, smiths, weavers, soldiers, priests, traders and children. About two thirds were male, and the proportion of children rose markedly over time. They carried their languages, religions, music, farming skills and foods with them: the rice-growing knowledge of the Upper Guinea coast, Yoruba orisha and Kongo spiritual practice among them.",
          "Captives resisted. Historians working with the database estimate that there was a revolt on roughly one voyage in ten, and coastal communities attacked slave ships from the shore.",
        ],
      },
      {
        heading: "What it did to African societies",
        certainty: "disputed",
        paragraphs: [
          "Some effects are documented. Certain states, including Dahomey, Oyo, Asante and the trading towns of the Niger Delta, organised themselves in part around supplying captives, and grew powerful by it. Others were torn apart: King Afonso I of Kongo wrote to the king of Portugal in 1526 protesting that traders were seizing his own subjects, nobles among them. Some rulers restricted the trade at times, as Benin did with the sale of men for a long period. Fear of raids pushed communities into defensible hills, marshes and walled villages.",
          "The overall impact is argued over. Walter Rodney and those who followed him hold that the trade emptied regions of their young adults, spread warfare and locked African economies into exporting people rather than goods. Other historians, among them John Thornton and David Eltis, stress the agency of African rulers and merchants and judge the demographic and economic effects to have been more limited or more regional. Estimates of the population West and West Central Africa would otherwise have reached rest on thin data, and economists’ attempts to link the trade to present-day poverty remain contested.",
        ],
      },
      {
        heading: "Abolition and afterlife",
        certainty: "established",
        paragraphs: [
          "The enslaved made the first successful breach themselves: the revolution that began in French Saint-Domingue in 1791 produced independent Haiti in 1804. Denmark, Britain and the United States outlawed the trade for their own subjects between 1803 and 1808, and a British naval squadron then patrolled the West African coast, landing people freed from captured ships at Freetown in Sierra Leone. The traffic continued, much of it illegally, to Brazil until about 1850 and to Cuba into the 1860s.",
          "Ending the trade did not end slavery, in the Americas or in Africa. As Atlantic demand fell, captives were put to work within West Africa producing palm oil, groundnuts and other export crops. European powers that had spent centuries buying people later cited the suppression of slavery among their justifications for colonial conquest.",
        ],
      },
    ],
    legacy: [
      "The African diaspora in the Americas, many tens of millions of people today, descends largely from those who survived the crossing.",
      "African languages, religions, music and foodways shaped the cultures of Brazil, the Caribbean and the United States.",
      "The forts and castles of the Ghanaian coast and the Island of Gorée in Senegal are UNESCO World Heritage Sites and places of remembrance.",
      "The United Nations marks 25 March each year as the International Day of Remembrance of the Victims of Slavery and the Transatlantic Slave Trade.",
    ],
    relatedEvents: [],
    references: [
      {
        title: "Trans-Atlantic Slave Trade – Estimates",
        publisher: "SlaveVoyages (Rice University and partner institutions)",
        url: "https://www.slavevoyages.org/assessment/estimates",
        kind: "university",
      },
      {
        title: "Routes of Enslaved Peoples",
        publisher: "UNESCO",
        url: "https://www.unesco.org/en/routes-enslaved-peoples",
        kind: "institution",
      },
      {
        title: "Transatlantic slave trade",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/transatlantic-slave-trade",
        kind: "reference",
      },
      {
        title: "Forts and Castles, Volta, Greater Accra, Central and Western Regions",
        publisher: "UNESCO World Heritage Centre",
        url: "https://whc.unesco.org/en/list/34/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "sokoto-caliphate",
    name: "The Sokoto Caliphate",
    region: "West Africa (central Sudan)",
    period: "1804 – 1903",
    startYear: 1804,
    modernCountries: ["Nigeria", "Niger", "Cameroon", "Burkina Faso"],
    summary:
      "Founded by the scholar Usman dan Fodio in a reform movement that began in 1804, the Sokoto Caliphate united the Hausa states and their neighbours into one of the largest states in nineteenth-century Africa. It was a federation of emirates bound by Islamic law and a shared tradition of scholarship.",
    keyFacts: [
      { label: "Period", value: "1804 – 1903" },
      { label: "Capital", value: "Sokoto, founded 1809; a second centre at Gwandu" },
      { label: "Founder", value: "Usman dan Fodio (1754–1817)" },
      { label: "Languages", value: "Hausa, Fulfulde and Arabic" },
      { label: "Known for", value: "Islamic scholarship, including the writings of Nana Asma’u; the textile industry of Kano" },
      { label: "Ended", value: "Conquered by British forces in 1903; the sultanate continues" },
    ],
    sections: [
      {
        heading: "Origins",
        certainty: "established",
        paragraphs: [
          "Usman dan Fodio was a Fulani teacher and preacher in the Hausa kingdom of Gobir, in what is now north-western Nigeria. For thirty years he travelled and taught, criticising the Hausa rulers for unjust taxes, for enslaving Muslims and for mixing Islam with older practices, and gathering a large following.",
          "When the king of Gobir moved against the community in 1804, Usman withdrew with his followers to Gudu, an emigration modelled on the Prophet’s, and was proclaimed Commander of the Faithful. The war that followed spread across the Hausa states. Gobir’s capital fell in 1808, and within a few years leaders carrying Usman’s flag had taken Kano, Katsina, Zaria and other cities.",
        ],
      },
      {
        heading: "Government and scholarship",
        certainty: "established",
        paragraphs: [
          "Usman left the work of rule to his brother Abdullahi, based at Gwandu, and his son Muhammad Bello, who built the new city of Sokoto and succeeded as caliph in 1817. The caliphate was a federation: some thirty emirates, from the edge of the Sahara to Ilorin in Yoruba country and Adamawa in the east, each governed by its own emir who owed allegiance and tribute to Sokoto.",
          "Its founders were prolific writers. Usman, Abdullahi and Bello between them composed hundreds of works in Arabic on law, government, medicine and history, and verse in Fulfulde and Hausa. The Scottish traveller Hugh Clapperton, who visited Bello in 1824, found a ruler keen to discuss theology and geography.",
        ],
      },
      {
        heading: "Nana Asma’u",
        certainty: "established",
        paragraphs: [
          "Usman’s daughter Nana Asma’u, born in 1793, was a scholar in her own right, at ease in Arabic, Fulfulde and Hausa. She wrote poetry, elegies and histories of the reform movement and served as an adviser to her brother Bello.",
          "From about the 1830s she organised a network of women teachers, known as jajis, who travelled to villages to teach women in their homes, using verses she composed to be memorised. The movement of their pupils, the ’yan taru, continued after her death in about 1864, and her collected works have been published in English.",
        ],
      },
      {
        heading: "Daily life and work",
        certainty: "interpretation",
        paragraphs: [
          "Most people of the caliphate farmed millet, guinea corn and cotton in the dry-season rhythm of the savanna, or herded cattle. Walled cities were centres of craft and trade. Kano’s weavers and its indigo dye pits supplied cloth to much of West Africa and across the Sahara, and the German traveller Heinrich Barth, who stayed there in the 1850s, described a busy market.",
          "The economy rested heavily on slavery. Captives taken in annual campaigns on the caliphate’s frontiers were settled on plantations around the cities or sold, and historians such as Paul Lovejoy count Sokoto among the largest slave societies of the nineteenth century. The reformers had protested against the enslavement of Muslims; non-Muslims on the borders bore the cost, and the caliphate’s record is judged very differently by the communities that were raided.",
        ],
      },
      {
        heading: "Conquest and afterlife",
        certainty: "established",
        paragraphs: [
          "Britain proclaimed a Protectorate of Northern Nigeria in 1900, and forces under Frederick Lugard advanced on the emirates. Kano fell in February 1903 and Sokoto in March. The caliph, Attahiru I, withdrew eastward with thousands of followers and was killed in battle at Burmi that July. The caliphate’s lands were divided among Britain, France and Germany.",
          "The British kept the emirs in place and governed through them, a system known as indirect rule, with a sultan in Sokoto under colonial authority. In 1914 the northern protectorate was amalgamated with the south to form Nigeria.",
        ],
      },
    ],
    legacy: [
      "The Sultan of Sokoto remains the foremost spiritual leader of Nigeria’s Muslims.",
      "The emirates survive as traditional institutions across northern Nigeria.",
      "The writings of Usman dan Fodio, Abdullahi, Muhammad Bello and Nana Asma’u are still studied across West Africa.",
      "Indirect rule, developed by the British in the conquered emirates, became a model applied across much of colonial Africa.",
    ],
    relatedEvents: ["amalgamation-of-nigeria"],
    references: [
      {
        title: "Fulani empire",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Fulani-Empire",
        kind: "reference",
      },
      {
        title: "Usman dan Fodio",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/biography/Usman-dan-Fodio",
        kind: "reference",
      },
      {
        title: "Usman dan Fodio (1754–1817)",
        publisher: "BlackPast",
        url: "https://www.blackpast.org/global-african-history/dan-fodio-usman-1754-1817/",
        kind: "reference",
      },
      {
        title: "Nana Asma’u (Library Weekly)",
        publisher: "African Studies Centre Leiden, Leiden University",
        url: "https://ascleiden.nl/content/library-weekly/nana-asmau",
        kind: "university",
      },
    ],
  },
];
