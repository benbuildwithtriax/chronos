import type { LifeFeature } from "@/lib/types";

/**
 * Everyday-life features: social history answering one concrete question each.
 *
 * Sections labelled "established" contain documented facts (dates, institutions and
 * statistics attributed to their source). Sections labelled "interpretation" are
 * generalised, illustrative pictures of ordinary life and are written to read that way.
 * Ordered by representative year.
 */
export const lifeFeatures: LifeFeature[] = [
  {
    slug: "working-life-1920s-factory-and-farm",
    question: "What was a working day like in the 1920s?",
    title: "Factory and Farm, 1920s",
    place: "Worldwide, with the Gold Coast and western Nigeria",
    period: "1920s",
    year: 1925,
    themes: ["work", "family"],
    summary:
      "In the 1920s the eight-hour day was becoming the rule in the world’s factories, but most people still worked the land. In West Africa, African farmers working their own plots made the Gold Coast the world’s leading cocoa exporter.",
    sections: [
      {
        heading: "The eight-hour day, on paper",
        certainty: "established",
        paragraphs: [
          "The first convention adopted by the new International Labour Organization, in Washington in 1919, limited work in industry to eight hours a day and 48 hours a week. The ILO records that by 1922 the 48-hour week had become general practice in industry across Europe, in Australia and New Zealand, and in much of Latin America.",
          "The rule had limits. It covered industrial undertakings, not farms or homes, and it set longer hours for some countries, including British India. Relatively few states ever ratified it. In 1926 the Ford Motor Company in the United States went further and put its factory workers on a five-day, 40-hour week.",
        ],
      },
      {
        heading: "Most of the world farmed",
        certainty: "established",
        paragraphs: [
          "Factory hours described a minority of working lives. The United States census of 1920 was the first to count more Americans living in towns and cities than in the countryside; in most of Asia, Africa and Latin America the great majority of people still lived by farming, herding or fishing.",
          "In colonial Africa, labour was also taken by force. Governments required men to build roads and railways and to carry loads for little or no pay, a practice the ILO addressed in its Forced Labour Convention of 1930.",
        ],
      },
      {
        heading: "Cocoa: a cash crop grown by African farmers",
        certainty: "established",
        paragraphs: [
          "By the early 1910s the Gold Coast, now Ghana, had become the world’s largest exporter of cocoa, and by the mid-1920s it was shipping roughly 200,000 tons a year. The crop was not grown on European plantations. It came from farms owned and worked by Africans.",
          "The economist Polly Hill’s study of southern Ghana showed that many of these were migrant farmers who pooled money to buy forest land and hired labourers to help work it. In western Nigeria, Yoruba farmers planted cocoa around Ibadan, Ife and Ondo in the same decades. Farmers in both places sold to the buying agents of European trading firms, at prices set far away, and those prices fell sharply in the depression that followed 1929.",
        ],
      },
      {
        heading: "Two working days",
        certainty: "interpretation",
        paragraphs: [
          "This is a generalised picture, not the record of a particular person. A factory hand in Manchester, Detroit or Osaka might start when the whistle blew, clock in, repeat one task at the pace of the line and clock out eight or nine hours later, with a shorter shift on Saturday. Time belonged to the employer and was measured to the minute.",
          "A cocoa farmer’s day was set by the season instead. For much of the year the work was weeding and clearing. At harvest a household, with hired labourers if it could afford them, might cut the pods, split them, leave the beans to ferment under plantain leaves for several days and then spread them on mats to dry, before carrying the sacks by head or by lorry to a buying station. Food crops grown between the trees, and the trading done by the women of the house, were as much a part of the working day as the cocoa itself.",
        ],
      },
    ],
    relatedEvents: ["wall-street-crash-1929"],
    references: [
      {
        title: "Convention No. 1: A landmark for workers’ rights",
        publisher: "International Labour Organization",
        url: "https://www.ilo.org/resource/article/convention-no-1-landmark-workers%E2%80%99-rights",
        kind: "institution",
      },
      {
        title: "40 Hours, 5 Days",
        publisher: "Library of Congress",
        url: "https://blogs.loc.gov/inside_adams/2024/01/40-hours-5-days/",
        kind: "archive",
      },
      {
        title:
          "Cocoa in the Gold Coast: A Study in the Relations between African Farmers and Agricultural Experts",
        publisher: "The Journal of Economic History (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/journal-of-economic-history/article/abs/cocoa-in-the-gold-coast-a-study-in-the-relations-between-african-farmers-and-agricultural-experts/6AD320283C3D3B9C397E6F4BDCE2B6B1",
        kind: "journal",
      },
      {
        title: "Fourteenth Census of the United States, 1920: Volume 1, Population",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/library/publications/1921/dec/vol-01-population.html",
        kind: "government",
      },
    ],
  },
  {
    slug: "market-day-west-africa",
    question: "How did people shop before supermarkets?",
    title: "Market Day in West Africa",
    place: "West Africa (Nigeria and the Gold Coast)",
    period: "1900s–1960s",
    year: 1930,
    themes: ["food", "work", "family"],
    summary:
      "Across West Africa, households bought their food and most of their goods in open markets that met on a fixed cycle of days and were run largely by women. Savings clubs such as the Yoruba esusu supplied the credit that banks did not.",
    sections: [
      {
        heading: "Markets on a calendar",
        certainty: "established",
        paragraphs: [
          "Outside the largest towns, most markets were periodic: they met on a fixed cycle of days, not daily. The geographer B. W. Hodder, mapping Yoruba country in the 1950s, found rural markets grouped in rings, each market meeting in turn so that traders could move from one to the next. In Igboland the four days of the week, Eke, Orie, Afo and Nkwo, gave their names to the markets held on them.",
          "Large towns had daily markets as well, and Yoruba towns were known for night markets where cooked food and small household goods were sold by lamplight.",
        ],
      },
      {
        heading: "Market women",
        certainty: "established",
        paragraphs: [
          "In southern Nigeria and the southern Gold Coast, market trade was largely in women’s hands. The anthropologist Gracia Clark’s long study of Kumasi Central Market in Ghana describes traders organised by commodity under women leaders who settled disputes and spoke for the group.",
          "That organisation carried political weight. In Lagos, Alimotu Pelewura led the Lagos Market Women’s Association from the 1920s until her death in 1951. In December 1940 its members closed the city’s markets and marched to the colonial government’s offices to protest against a new income tax on women; the government later raised the income threshold at which the tax applied. In south-eastern Nigeria in 1929, fear of taxation and anger at the warrant chiefs brought thousands of women out in the Aba Women’s War.",
        ],
      },
      {
        heading: "Credit without a bank",
        certainty: "established",
        paragraphs: [
          "Few traders or farmers had access to a bank. The anthropologist William Bascom, writing in 1952, described the Yoruba esusu: members pay in a fixed sum at fixed intervals, and each in turn receives the whole pot. He noted that it had features of a credit union, an insurance scheme and a savings club while being distinct from all three.",
          "Similar rotating clubs are recorded across West Africa under other names, among them susu in Ghana. They let a trader gather enough at one time to buy stock in bulk, pay school fees or meet the cost of a funeral.",
        ],
      },
      {
        heading: "A morning at the market",
        certainty: "interpretation",
        paragraphs: [
          "What follows is a general picture. A household without a refrigerator, which was nearly every household, bought fresh food every day or two and in small amounts. Goods were sold by the heap, the bundle or the tin measure, not by weight, and nothing had a fixed price: buyer and seller bargained, and a regular customer could expect a little extra added to the measure, or goods on credit until the end of the month.",
          "A woman might buy pepper, vegetables and dried fish from sellers she had known for years, while children hawked cooked food or kola from trays on their heads. From the middle of the century, department stores run by the European trading firms, such as Kingsway in Accra and Lagos, offered imported goods at marked prices under one roof, but for most families the open market remained the place where the day’s food was bought.",
        ],
      },
    ],
    relatedEvents: ["aba-womens-war"],
    references: [
      {
        title: "The Esusu: A Credit Institution of the Yoruba (William R. Bascom, 1952)",
        publisher: "The Journal of the Royal Anthropological Institute, via JSTOR",
        url: "https://www.jstor.org/stable/2844040",
        kind: "journal",
      },
      {
        title: "Rural Periodic Day Markets in Part of Yorubaland (B. W. Hodder, 1961)",
        publisher: "Transactions and Papers (Institute of British Geographers), via JSTOR",
        url: "https://www.jstor.org/stable/621249",
        kind: "journal",
      },
      {
        title: "Lagos market women campaign to remove income tax, Nigeria, 1940–1941",
        publisher: "Global Nonviolent Action Database, Swarthmore College",
        url: "https://nvdatabase.swarthmore.edu/content/lagos-market-women-campaign-remove-income-tax-nigeria-1940-1941",
        kind: "university",
      },
      {
        title:
          "Onions Are My Husband: Survival and Accumulation by West African Market Women (Gracia Clark, 1994)",
        publisher: "University of Chicago Press",
        url: "https://doi.org/10.7208/chicago/9780226107769.001.0001",
        kind: "university",
      },
    ],
  },
  {
    slug: "school-in-colonial-west-africa",
    question: "What was school like in colonial West Africa?",
    title: "School in Colonial West Africa",
    place: "British West Africa (Nigeria, the Gold Coast, Sierra Leone)",
    period: "1920s–1950s",
    year: 1935,
    themes: ["education", "family"],
    summary:
      "Most schools in British West Africa were built and run by Christian missions, with a handful of government colleges at the top. A small minority of children attended, taught in English from books written for another country.",
    sections: [
      {
        heading: "Missions built the schools",
        certainty: "established",
        paragraphs: [
          "Western-style schooling in West Africa began with the churches. The Church Missionary Society founded Fourah Bay College in Freetown in 1827 and the CMS Grammar School in Lagos in 1859, the oldest secondary school in Nigeria. Methodist, Catholic, Baptist and Presbyterian missions followed with their own schools.",
          "Colonial governments built few schools themselves. They inspected mission schools and paid grants to those that met their standards. In the Muslim emirates of Northern Nigeria the government restricted missionary work, so mission schools were few there and Qur’anic schools remained the usual form of learning.",
        ],
      },
      {
        heading: "The government colleges",
        certainty: "established",
        paragraphs: [
          "A few government institutions stood at the top of the system. King’s College, Lagos, opened in 1909. In the Gold Coast, Governor Gordon Guggisberg opened Achimota in January 1927 with the Reverend A. G. Fraser as principal and the Gold Coast educator James Kwegyir Aggrey among its founding staff. Unusually for its time, Achimota taught boys and girls together.",
          "Education beyond secondary school came late. Yaba Higher College opened in Lagos in the early 1930s, and university colleges at Ibadan and in the Gold Coast followed in 1948, both awarding University of London degrees.",
        ],
      },
      {
        heading: "A school day",
        certainty: "interpretation",
        paragraphs: [
          "This is a typical picture, and schools varied. A pupil at a mission primary school in the 1930s might walk several miles to arrive before the bell, line up for inspection, and begin the day with a hymn and prayers. Lessons ran on recitation: the teacher wrote on the blackboard, the class chanted it back, and younger children worked on slates. The first years were often taught in the local language, the later ones in English, and speaking the vernacular in an upper class could be punished.",
          "Pupils usually swept the compound, fetched water and worked the school farm. The cane was routine. Parents paid fees and bought the uniform and books, which is one reason a family might send only one child, and more often a son than a daughter. Those who reached secondary school sat examinations set and marked in England, on syllabuses built around British history and English literature.",
        ],
      },
      {
        heading: "Criticism and expansion",
        certainty: "established",
        paragraphs: [
          "The system was criticised in its own time. The Phelps-Stokes Commission, which toured West Africa in 1920–21 and included Aggrey among its members, reported that schooling was too bookish and too little related to African life. Nationalists objected for a different reason: there was far too little of it.",
          "Change came with self-government. The West African Examinations Council was established in 1952 to take over examining from British boards. In January 1955 the Western Region of Nigeria, under Obafemi Awolowo, introduced free primary education, and enrolment rose steeply.",
        ],
      },
      {
        heading: "What schooling meant",
        certainty: "interpretation",
        paragraphs: [
          "Historians generally see the mission school as double-edged. It taught children to look down on much of what their parents knew, and it prepared most of them for junior posts as clerks, teachers and catechists under colonial rule. It also produced the lawyers, journalists and teachers who led the independence movements, and a leaving certificate was, for many families, the most valuable thing they could give a child.",
        ],
      },
    ],
    relatedEvents: ["ghana-independence", "nigerian-independence"],
    references: [
      {
        title: "Achimota College / Achimota School (1924– )",
        publisher: "BlackPast",
        url: "https://www.blackpast.org/global-african-history/achimota-college-achimota-school-1924/",
        kind: "reference",
      },
      {
        title:
          "The Recreation of Modern and African Art at Achimota School in the Gold Coast, 1927–52",
        publisher: "The Journal of African History (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/journal-of-african-history/article/abs/recreation-of-modern-and-african-art-at-achimota-school-in-the-gold-coast-192752/777A07B41A68A7B3D1900AEE8455F18F",
        kind: "journal",
      },
      {
        title: "History of Education in Nigeria (A. Babs Fafunwa)",
        publisher: "Routledge",
        url: "https://www.routledge.com/History-of-Education-in-Nigeria/Fafunwa/p/book/9781138318052",
        kind: "reference",
      },
    ],
  },
  {
    slug: "listening-to-radio-1950s",
    question: "How did families listen to the radio in the 1950s?",
    title: "Listening to the Radio, 1950s",
    place: "Nigeria and the wider world",
    period: "1950s",
    year: 1955,
    themes: ["communication", "entertainment", "technology"],
    summary:
      "In 1950s Nigeria many town households heard the radio through a rented loudspeaker wired to a relay station. The battery-powered transistor set, first sold in 1954, would soon carry broadcasts far beyond the reach of the wires.",
    sections: [
      {
        heading: "Radio by wire",
        certainty: "established",
        paragraphs: [
          "The BBC began its Empire Service on short wave in December 1932. Three years later, in 1935, a wired relay service opened in Lagos to carry its programmes to subscribers. This was rediffusion: the listener rented a loudspeaker box connected by cable to a central station, with no receiver of their own.",
          "By 1946 boxes could be rented in Lagos, Ibadan, Abeokuta, Ijebu-Ode, Port Harcourt, Enugu, Kano and Zaria. A history of Nigerian broadcasting published by Cambridge University Press records about 8,000 subscribers in 1948, a small number in a country of tens of millions.",
        ],
      },
      {
        heading: "A Nigerian service",
        certainty: "established",
        paragraphs: [
          "In 1951 the colonial government set up the Nigerian Broadcasting Service with help from the BBC; about a tenth of its staff were on loan from the corporation. It became the Nigerian Broadcasting Corporation in 1957. Stations in the regions broadcast in Hausa, Igbo, Yoruba and other Nigerian languages as well as English.",
          "Broadcasting quickly became a political matter. In 1959 the Western Region government created its own broadcasting corporation, independent of the federal service.",
        ],
      },
      {
        heading: "The transistor",
        certainty: "established",
        paragraphs: [
          "The first commercial transistor radio, the Regency TR-1, went on sale in the United States in 1954. Sony’s pocket-sized TR-63 followed in 1957 and sold in very large numbers. Transistor sets were small, ran on torch batteries and needed neither mains electricity nor a cable from a relay station.",
          "Their effect in Africa came mainly in the following decade, as prices fell and sets reached villages that had no electricity supply.",
        ],
      },
      {
        heading: "Listening together",
        certainty: "interpretation",
        paragraphs: [
          "The following is a general picture. A rediffusion box was usually fixed to the wall of the main room or the veranda. It offered whatever the relay station sent and, in most cases, a volume knob and little else, so a whole compound heard the same programme. Where one household subscribed, neighbours might gather for the evening news, a football commentary or a record-request programme.",
          "Listening followed the clock. Families in Lagos, London or Chicago alike planned around fixed bulletins and favourite programmes, because nothing could be heard again later. A valve wireless set, where a family owned one, was a piece of furniture and an expensive one; the radio was something people sat down in front of, together.",
        ],
      },
    ],
    relatedEvents: ["nigerian-independence"],
    references: [
      {
        title: "Gateway to Africa: The History of Television Service in Late Colonial Nigeria",
        publisher: "Africa Bibliography (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/africa-bibliography/article/gateway-to-africa-the-history-of-television-service-in-late-colonial-nigeria/23A85015BEF39464C73FF9F10595BDE7",
        kind: "journal",
      },
      {
        title:
          "In Tune with Changing Times: Radio’s Role in Colonisation and Decolonisation in British West Africa, 1935–1960",
        publisher: "City Research Online, City St George’s, University of London",
        url: "https://openaccess.city.ac.uk/id/eprint/36490/",
        kind: "university",
      },
      {
        title: "History of the BBC: 1930s",
        publisher: "BBC",
        url: "https://www.bbc.com/historyofthebbc/timelines/1930s/",
        kind: "institution",
      },
      {
        title: "1952: Transistorized Consumer Products Appear",
        publisher: "Computer History Museum",
        url: "https://www.computerhistory.org/siliconengine/transistorized-consumer-products-appear/",
        kind: "museum",
      },
    ],
  },
  {
    slug: "television-arrives",
    question: "What was it like when television arrived?",
    title: "Television Arrives",
    place: "Ibadan, Nigeria, and the wider world",
    period: "1950s–1960s",
    year: 1959,
    themes: ["entertainment", "technology", "family"],
    summary:
      "Western Nigeria Television went on air from Ibadan on 31 October 1959, eleven months before independence, calling itself “First in Africa”. As in other countries, the first sets were few and most people watched in company.",
    sections: [
      {
        heading: "WNTV, Ibadan, 1959",
        certainty: "established",
        paragraphs: [
          "Western Nigeria Television began broadcasting on 31 October 1959. It was created by the Western Region government of Obafemi Awolowo in partnership with the British company Overseas Rediffusion, and it took “First in Africa” as its slogan. Television had been tried a few years earlier in French-ruled North Africa, so historians often describe WNTV more exactly as the first station in tropical Africa.",
          "The service was planned to divide its time between education and commercial programmes. Shortly before the launch, the regional minister Anthony Enahoro told the Western House of Assembly that the government had bought 1,000 television sets for schools and hospitals.",
          "The other regions followed: the Eastern Region in 1960, the Northern Region and the federal government in Lagos in 1962. In 1977 the stations were brought together as the Nigerian Television Authority.",
        ],
      },
      {
        heading: "The same story elsewhere",
        certainty: "established",
        paragraphs: [
          "The BBC opened its regular television service from Alexandra Palace in London in November 1936 and suspended it for the length of the Second World War. The coronation of Elizabeth II in June 1953 was the moment television became a mass medium in Britain: the BBC estimates that more than 20 million people there watched, at a time when only about two million television licences had been issued.",
          "Television spread unevenly. Ghana began a national service in 1965. South Africa’s government held television back until 1976.",
        ],
      },
      {
        heading: "Watching in company",
        certainty: "interpretation",
        paragraphs: [
          "This is a general picture of the first years. A television set cost far more than most households could spend, so early viewing was shared. In Ibadan or Lagos a family that owned a set might find its sitting room full of neighbours in the evening, with children watching through the window; elsewhere people saw television first in a school, a shop window or a public hall. The British coronation figures point the same way: most of those viewers must have been watching in someone else’s home.",
          "Early services broadcast for only a few hours, mostly in the evening, in black and white, and only within range of a transmitter. Programmes were a mixture of news, schools broadcasts, local drama and music, and imported films.",
        ],
      },
      {
        heading: "Why a regional government wanted it",
        certainty: "interpretation",
        paragraphs: [
          "Historians read WNTV as a political statement as much as a technical one. The scholars Tori Omega Arthur and Bekeh Utietiang Ukelina, working from Colonial Office files, show that the Western Region planned the station largely out of sight of the colonial authorities, who learned of it late. On this reading, television was a way for a regional government to demonstrate that it could act for itself before independence, and to put its own voice on air.",
        ],
      },
    ],
    relatedEvents: ["nigerian-independence"],
    references: [
      {
        title: "Gateway to Africa: The History of Television Service in Late Colonial Nigeria",
        publisher: "Africa Bibliography (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/africa-bibliography/article/gateway-to-africa-the-history-of-television-service-in-late-colonial-nigeria/23A85015BEF39464C73FF9F10595BDE7",
        kind: "journal",
      },
      {
        title: "The Coronation of Queen Elizabeth II",
        publisher: "BBC",
        url: "https://www.bbc.com/historyofthebbc/anniversaries/june/coronation-of-queen-elizabeth-ii/",
        kind: "institution",
      },
      {
        title: "A history of British television: timeline",
        publisher: "National Science and Media Museum",
        url: "https://blog.scienceandmediamuseum.org.uk/history-of-british-television-timeline/",
        kind: "museum",
      },
    ],
  },
  {
    slug: "lagos-1960",
    question: "What did everyday life look like in Lagos in 1960?",
    title: "Lagos, 1960",
    place: "Lagos, Nigeria",
    period: "1960",
    year: 1960,
    themes: ["housing", "transport", "work"],
    summary:
      "At independence Lagos was a fast-growing port capital crowded onto an island, joined to the mainland by a single road bridge. Most of its people rented rooms, worked for the government, the port or the trading firms, or traded for themselves.",
    sections: [
      {
        heading: "A capital on an island",
        certainty: "established",
        paragraphs: [
          "Lagos was the capital of the Federation of Nigeria and was administered as a separate Federal Territory. On 1 October 1960 the independence ceremonies were held at the Race Course on Lagos Island, the ground now called Tafawa Balewa Square.",
          "The city was growing very fast. The census of 1952 counted roughly 270,000 people in Lagos and that of 1963 about 665,000, though Nigerian census figures of the period were disputed. Lagos Island was linked to the mainland by one road bridge, Carter Bridge; a second, the Eko Bridge, was built around the end of the decade.",
        ],
      },
      {
        heading: "Buses, lorries and ferries",
        certainty: "established",
        paragraphs: [
          "In 1958 the Lagos Town Council bought out the private Zarpas bus company and ran it as the Lagos Municipal Transport Service. A survey in August 1962 found the municipal buses carrying about 100,000 passengers a day. They did not reach everywhere: until 1966, according to a history of Lagos transport published by the French Institute for Research in Africa, privately owned bolekaja lorries were the only link between central Lagos and outlying districts such as Agege, Oshodi and Itire.",
          "A government ferry crossed the harbour to Apapa. In 1960–61 the fare was one penny early in the morning and twopence for the rest of the day. Money was counted in pounds, shillings and pence, and traffic kept to the left.",
        ],
      },
      {
        heading: "Rooms, yards and the clearance scheme",
        certainty: "established",
        paragraphs: [
          "Central Lagos was densely built and overcrowded. From the mid-1950s the Lagos Executive Development Board demolished parts of it in a slum clearance scheme and offered the displaced families houses on a new estate at Surulere, on the mainland.",
          "The sociologist Peter Marris studied the families affected and published his findings in 1961. He reported that the move improved housing but separated people from their relatives and customers, and that many traders lost income they could not replace on the estate.",
        ],
      },
      {
        heading: "A day in the city",
        certainty: "interpretation",
        paragraphs: [
          "What follows is an illustrative picture, not a record of one household. A clerk’s family might rent one or two rooms in a house built around a shared yard, with the kitchen, the tap and the washing place used in common by several families. The husband might leave early for a government department, the railway, the docks at Apapa or one of the trading firms; his wife would very likely trade, from a market stall or from the doorstep.",
          "News came from the newspapers and, for those who paid the subscription, from a rediffusion box on the wall. In the evening there were open-air cinemas, football, and the dance bands playing highlife in the hotels and clubs. Electricity and piped water reached only part of the city, and many households fetched water from a public standpipe and lit a kerosene lamp at dusk.",
        ],
      },
    ],
    relatedEvents: ["nigerian-independence", "year-of-africa-1960"],
    references: [
      {
        title: "Lagos",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Lagos-Nigeria",
        kind: "reference",
      },
      {
        title: "Urban transport in Metropolitan Lagos since the colonial period",
        publisher: "IFRA-Nigeria (French Institute for Research in Africa), via OpenEdition Books",
        url: "https://books.openedition.org/ifra/831",
        kind: "institution",
      },
      {
        title: "Family and Social Change in an African City: A Study of Rehousing in Lagos (Peter Marris)",
        publisher: "Routledge",
        url: "https://www.routledge.com/Family-and-Social-Change-in-an-African-City-A-Study-of-Rehousing-in-Lagos/Marris/p/book/9781138861886",
        kind: "reference",
      },
    ],
  },
  {
    slug: "travel-between-nigerian-cities-1975",
    question: "What did travelling between Nigerian cities look like in 1975?",
    title: "On the Road in Nigeria, 1975",
    place: "Nigeria",
    period: "1975",
    year: 1975,
    themes: ["transport", "work"],
    summary:
      "In 1975 oil money was paying for new highways, but most of them were still building sites. Nigerians travelled between cities in crowded lorries, buses and shared taxis that left from motor parks, with the train and the aeroplane as slower and dearer alternatives.",
    sections: [
      {
        heading: "Roads paid for by oil",
        certainty: "established",
        paragraphs: [
          "Nigeria changed from driving on the left to driving on the right on 2 April 1972. Two years later oil revenues multiplied, and on 29 March 1975 the federal government launched the Third National Development Plan, with road building among its largest commitments. In 1974 it had already taken over about 16,000 kilometres of state roads as federal trunk roads.",
          "Most of what the plan promised did not yet exist. The Lagos–Ibadan Expressway, 110 kilometres long, opened to the public in 1978; in 1975 the journey was still made on the older single-carriageway road. That year the port of Lagos was so congested with imports, cement above all, that hundreds of ships waited offshore to unload.",
        ],
      },
      {
        heading: "Rail and air",
        certainty: "established",
        paragraphs: [
          "The Nigerian Railway Corporation ran about 3,500 kilometres of narrow-gauge, mostly single-track line. Its two main routes ran from Lagos to Kano and from Port Harcourt to Maiduguri, the last section of which had been completed in 1964. Trains were slow, and by the 1970s the railway was losing passengers and freight to the roads.",
          "The national airline had been founded in 1958 and renamed Nigeria Airways in 1971. It linked the main cities by air, at fares that put flying beyond most travellers.",
        ],
      },
      {
        heading: "Molue, danfo, bolekaja",
        certainty: "established",
        paragraphs: [
          "Road transport was overwhelmingly in private hands. The older vehicles were lorries with wooden bodies and bench seats, known in Yoruba as bolekaja, a name usually translated as “come down and let us fight”, after the quarrels between passengers and conductors. In Lagos the large buses were called molue and the minibuses danfo.",
          "The state’s own bus services could not meet demand, and Lagos traffic became so heavy that in 1977 the government restricted cars from entering Lagos Island on alternate days according to their number plates.",
        ],
      },
      {
        heading: "A journey from the motor park",
        certainty: "interpretation",
        paragraphs: [
          "This is a general picture of a journey, not a documented one. A traveller from Lagos to Benin, Enugu or Kaduna would go early to a motor park, where touts called out destinations and steered passengers towards a waiting vehicle. There was no timetable: a lorry, a bus or a Peugeot estate car used as a shared taxi left when every seat was sold. Luggage, yams and goats went on the roof or under the benches.",
          "The road was the hard part. Much of the network was narrow and potholed, overtaking was dangerous and accidents were common, so many people preferred not to travel at night. Vehicles stopped at roadside towns where women sold bread, fruit, roasted corn and bottled drinks through the windows. A trip that takes a few hours on a modern expressway could fill a day.",
        ],
      },
    ],
    relatedEvents: ["oil-crisis-1973", "festac-77"],
    references: [
      {
        title:
          "Development of the National Trunk Roads in Nigeria and the Socio-economic Impact, 1960–2013 (Oladipo O. Olubomehin)",
        publisher: "International Association for the History of Transport, Traffic and Mobility (T2M)",
        url: "https://t2m.org/wp-content/uploads/2014/09/Oladipo%20O%20Olubomehin_Development%20of%20the%20National%20Trunk%20Roads.pdf",
        kind: "institution",
      },
      {
        title: "Urban transport in Metropolitan Lagos since the colonial period",
        publisher: "IFRA-Nigeria (French Institute for Research in Africa), via OpenEdition Books",
        url: "https://books.openedition.org/ifra/831",
        kind: "institution",
      },
      {
        title: "Nigerian Railway Corporation",
        publisher: "Science Museum Group Collection",
        url: "https://collection.sciencemuseumgroup.org.uk/people/ap26958/nigerian-railway-corporation",
        kind: "museum",
      },
      {
        title: "Mobile bodies of meaning: city life and the horizons of possibility",
        publisher: "The Journal of Modern African Studies (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/journal-of-modern-african-studies/article/abs/mobile-bodies-of-meaning-city-life-and-the-horizons-of-possibility/EE4EE15CBAD39D1249A74C80FBAE7C12",
        kind: "journal",
      },
    ],
  },
  {
    slug: "cooking-and-food-1970s",
    question: "What did people cook and eat in the 1970s?",
    title: "Cooking and Food, 1970s",
    place: "Nigeria and the wider world",
    period: "1970s",
    year: 1976,
    themes: ["food", "family"],
    summary:
      "In 1970s Nigeria, oil money and a strong currency brought imported rice and wheat bread from the edge of the diet towards its centre, alongside the older staples of yam, cassava and millet. In richer countries the freezer and the microwave oven were beginning to change the kitchen.",
    sections: [
      {
        heading: "Rice and bread move in",
        certainty: "established",
        paragraphs: [
          "Rice was a minor food in Nigeria at the start of the decade. A study by researchers at the National Cereals Research Institute, published by the Food and Agriculture Organization, puts consumption at about 3.5 kilograms a person in 1970, and imports at only about 7,000 tonnes a year in the 1960s. By 1980 Nigeria was importing 450,000 tonnes. The authors attribute the change to higher incomes, a growing population and a fast-growing urban population with a strong preference for parboiled rice.",
          "Bread followed a similar path. In their 1985 study The Wheat Trap, Gunilla Andræ and Björn Beckman describe how bread, introduced under colonial rule as a luxury, became a cheap everyday food in Nigerian towns, baked from wheat that had to be imported.",
        ],
      },
      {
        heading: "The oil-boom larder",
        certainty: "established",
        paragraphs: [
          "For much of the decade the naira was strong, and imported food was cheap in relation to food grown at home. Public-sector pay was raised sharply after the Udoji Commission reported in 1974. As farming lost ground, the military government launched Operation Feed the Nation in 1976 to urge Nigerians to grow more of their own food.",
          "Factory-made seasoning was also spreading, and stock cubes joined, without replacing, the older fermented seasonings: iru or dawadawa, made from locust beans, and ogiri.",
        ],
      },
      {
        heading: "What went into the pot",
        certainty: "interpretation",
        paragraphs: [
          "This is a broad picture, and it varied by region, income and season. For many households in the south the main meal was still a starchy staple, pounded yam, gari or fufu made from cassava, or boiled plantain, eaten with a soup of palm oil, leaf vegetables, pepper and dried fish or meat. In the north it was more often tuwo made from sorghum or millet. Rice, once kept for Sundays and celebrations, was becoming an ordinary weekday meal in the towns, and jollof rice was the dish of parties.",
          "A town breakfast might be bread with tea and tinned milk. Tomato paste, sardines and tinned milk came from the shop; almost everything else came fresh from the market, bought daily because few homes had a refrigerator. In the villages most cooking was done over firewood. In town, where a family might live in one or two rented rooms, the kerosene stove in the passage or the yard was the usual kitchen.",
        ],
      },
      {
        heading: "Kitchens elsewhere",
        certainty: "established",
        paragraphs: [
          "World grain prices rose steeply between 1972 and 1974, and the United Nations called a World Food Conference in Rome in November 1974 in response to the shortages.",
          "In the rich countries the change was in equipment. The United States government’s household energy survey found that by 1980 a separate freezer stood in 38 per cent of American homes and a microwave oven, a novelty at the start of the decade, in 14 per cent.",
        ],
      },
    ],
    relatedEvents: ["oil-crisis-1973"],
    references: [
      {
        title:
          "Meeting the rice production and consumption demands of Nigeria with improved technologies (E. D. Imolehin and A. C. Wada)",
        publisher: "Food and Agriculture Organization of the United Nations",
        url: "https://www.fao.org/4/x7164t/x7164t04.htm",
        kind: "institution",
      },
      {
        title:
          "Review of Gunilla Andræ and Björn Beckman, The Wheat Trap: Bread and Underdevelopment in Nigeria",
        publisher: "Africa (Cambridge University Press)",
        url: "https://www.cambridge.org/core/journals/africa/article/abs/gunilla-andrae-and-bjorn-beckman-the-wheat-trap-bread-and-underdevelopment-in-nigeria-third-world-books-london-zed-books-ltd-1985-180-pp-isbn-0-86232-520-x-hard-cover-0-86232-521-8-paperback/CF202DA7194B7F4FC579D5B810C152FC",
        kind: "journal",
      },
      {
        title:
          "Annual Energy Review, Table 2.6: Household End Uses: Fuel Types, Appliances, and Electronics, Selected Years, 1978–2009",
        publisher: "U.S. Energy Information Administration",
        url: "https://www.eia.gov/totalenergy/data/annual/showtext.php?t=ptb0206",
        kind: "government",
      },
    ],
  },
  {
    slug: "household-1980",
    question: "What did a typical household own in 1980?",
    title: "The Household of 1980",
    place: "Worldwide",
    period: "1980",
    year: 1980,
    themes: ["housing", "technology", "family"],
    summary:
      "There was no typical household in 1980. In the United States nearly every home had a refrigerator, a television and a telephone; across most of Africa and Asia a telephone was a rarity and many homes had no electricity at all.",
    sections: [
      {
        heading: "The United States and Britain",
        certainty: "established",
        paragraphs: [
          "The United States government’s household energy survey for 1980 found a television in 98 per cent of American homes and a refrigerator in practically all of them. A washing machine stood in 74 per cent, a clothes dryer in 61 per cent, a dishwasher in 37 per cent and a microwave oven in 14 per cent. The census of the same year found only 7 per cent of households without a telephone.",
          "Britain was a step behind. The General Household Survey recorded central heating in 37 per cent of British households in 1972 and 59 per cent in 1981. In 1972 fewer than half of households, 42 per cent, had a telephone, and just over half had the use of a car.",
        ],
      },
      {
        heading: "Most of the world",
        certainty: "established",
        paragraphs: [
          "The telephone shows how wide the gap was. Figures from the International Telecommunication Union, published by the World Bank, give 42 fixed telephone lines for every 100 people in the United States in 1980 and 32 in the United Kingdom. The world average was about 7.5.",
          "In India there were about 0.3 lines for every 100 people, in China about 0.2, in Kenya about 0.5 and in Ghana about 0.3. The first figure in the series for Nigeria, for 1981, is about 0.2: roughly one line for every 500 people.",
        ],
      },
      {
        heading: "What an average hides",
        certainty: "interpretation",
        paragraphs: [
          "The descriptions here are illustrative. Comparable surveys of household goods do not exist for many countries in 1980, and within every country class mattered as much as nationality. A salaried family in a flat in Lagos, Nairobi or Delhi might own a television, a refrigerator, a fan, a stereo and perhaps a car, and live much like a family in Manchester.",
          "A farming household in the same country more likely owned a transistor radio, a kerosene lantern, cooking pots, sleeping mats, hand tools and perhaps a bicycle, with no electricity supply and water carried from a well or stream. Measured by the number of people who lived that way, the second household was closer to the world’s typical home than the first.",
        ],
      },
      {
        heading: "What was not there yet",
        certainty: "established",
        paragraphs: [
          "Even the best-equipped home of 1980 lacked things later taken for granted. The IBM Personal Computer went on sale in August 1981. The first commercial mobile telephone networks were only just opening, in Japan in 1979 and in the Nordic countries in 1981, and the World Wide Web was a decade away.",
        ],
      },
    ],
    relatedEvents: ["ibm-pc-launch"],
    references: [
      {
        title:
          "Annual Energy Review, Table 2.6: Household End Uses: Fuel Types, Appliances, and Electronics, Selected Years, 1978–2009",
        publisher: "U.S. Energy Information Administration",
        url: "https://www.eia.gov/totalenergy/data/annual/showtext.php?t=ptb0206",
        kind: "government",
      },
      {
        title: "Historical Census of Housing Tables: Telephones",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/data/tables/time-series/dec/coh-phone.html",
        kind: "government",
      },
      {
        title: "Housing and consumer durables: General Lifestyle Survey Overview, 2011",
        publisher: "Office for National Statistics",
        url: "https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/compendium/generallifestylesurvey/2013-03-07/chapter4housingandconsumerdurablesgenerallifestylesurveyoverviewareportonthe2011generallifestylesurvey",
        kind: "government",
      },
      {
        title: "Fixed telephone subscriptions (per 100 people)",
        publisher: "World Bank Open Data (source: International Telecommunication Union)",
        url: "https://data.worldbank.org/indicator/IT.MLT.MAIN.P2",
        kind: "institution",
      },
    ],
  },
  {
    slug: "communication-before-mobile-phones",
    question: "How did people communicate before mobile phones?",
    title: "Before the Mobile Phone",
    place: "Nigeria and the wider world",
    period: "1960s–1990s",
    year: 1985,
    themes: ["communication", "family"],
    summary:
      "Before mobile phones, news travelled by letter, by telegram and, for a small minority, by landline. In Nigeria a telephone line was so scarce that most people arranged their lives without one.",
    sections: [
      {
        heading: "Post, telegraph and telephone",
        certainty: "established",
        paragraphs: [
          "For most of the twentieth century one government department, Posts and Telegraphs, carried Nigeria’s letters, telegrams and telephone calls. From the 1960s a separate state company handled international traffic. In 1985 the telecommunications side was merged with that company to form Nigerian Telecommunications Limited, NITEL, and the postal side became the Nigerian Postal Service.",
          "The telegram was the fast service. A message was handed in at a post office, sent by wire and delivered on paper by a messenger. It was charged by the word, which is why telegrams were written in a clipped style of their own.",
        ],
      },
      {
        heading: "A telephone for the few",
        certainty: "established",
        paragraphs: [
          "Nigeria’s National Policy on Telecommunications, published in 2000, records that the country had 18,724 telephone lines at independence in 1960, for a population it put at about 40 million. Growth afterwards was slow. A study for the International Telecommunication Union found that in 1998 the public network could carry 700,000 lines but had only about 400,000 connected subscribers.",
          "World Bank figures give Nigeria about 0.3 fixed lines for every 100 people in 1990, against a world average of about 10. The Nigerian Communications Commission’s own account of those years is that a telephone was expensive to acquire, difficult to obtain and expensive to use.",
          "The contrast with richer countries was stark. The United States census of 1980 found only 7 per cent of households without a telephone. Britain had got there more recently: in 1972 fewer than half of its households had one.",
        ],
      },
      {
        heading: "How messages actually travelled",
        certainty: "interpretation",
        paragraphs: [
          "This is a general picture of the decades before 2001. Ordinary news went by letter, and a letter between a Nigerian village and a city might take a week or more, so many were entrusted instead to a relative, a neighbour or a driver travelling that way. Motor parks worked as informal post offices. Urgent news, a death, a birth, an examination result, went by telegram, and families learned to dread the messenger.",
          "To make a long-distance call, a person without a line went to a post office or a NITEL exchange, booked the call and waited. A household with a telephone took messages for the street. Public call boxes existed in the cities, and in the 1990s private business centres sold calls and faxes by the minute.",
          "Because nobody could be reached on the way, arrangements were made in advance and kept: a time, a place and a long wait if something went wrong. Visitors arrived unannounced because there was no way to announce them.",
        ],
      },
    ],
    relatedEvents: ["gsm-launch-in-nigeria"],
    references: [
      {
        title: "Licensing in the Era of Liberalization and Convergence: The Case Study of the Federal Republic of Nigeria",
        publisher: "International Telecommunication Union",
        url: "https://www.itu.int/ITU-D/treg/Case_Studies/Licensing/NIGERIA_CS.pdf",
        kind: "institution",
      },
      {
        title: "2014 Year End Subscriber/Network Data Report for Telecommunications Operating Companies in Nigeria",
        publisher: "Nigerian Communications Commission",
        url: "https://ncc.gov.ng/media/1196/view",
        kind: "government",
      },
      {
        title: "Fixed telephone subscriptions (per 100 people)",
        publisher: "World Bank Open Data (source: International Telecommunication Union)",
        url: "https://data.worldbank.org/indicator/IT.MLT.MAIN.P2",
        kind: "institution",
      },
      {
        title: "Historical Census of Housing Tables: Telephones",
        publisher: "United States Census Bureau",
        url: "https://www.census.gov/data/tables/time-series/dec/coh-phone.html",
        kind: "government",
      },
    ],
  },
  {
    slug: "getting-online-1990s-2000s",
    question: "What was getting online like in the late 1990s and 2000s?",
    title: "Getting Online, 1995–2010",
    place: "Lagos, Accra, Nairobi and the wider world",
    period: "Late 1990s–2000s",
    year: 2000,
    themes: ["communication", "technology"],
    summary:
      "In 2000 fewer than one person in a hundred in Nigeria, Ghana or Kenya used the internet. Those who did mostly went to a cybercafé and paid by the hour, until the mobile phone put the internet in the pocket.",
    sections: [
      {
        heading: "Counting the users",
        certainty: "established",
        paragraphs: [
          "Figures from the International Telecommunication Union, published by the World Bank, estimate that in 2000 about 0.06 per cent of Nigerians used the internet, about 0.15 per cent of Ghanaians and about 0.3 per cent of Kenyans. Full internet connections had reached all three countries only from the mid-1990s.",
          "Growth was fast from that low base. By 2005 the estimate for Nigeria was 3.5 per cent, against a world average of about 16 per cent. By 2010 it was 11.5 per cent in Nigeria, 7.8 per cent in Ghana and 7.2 per cent in Kenya.",
        ],
      },
      {
        heading: "Dial-up",
        certainty: "established",
        paragraphs: [
          "The ordinary way to connect in the late 1990s was dial-up: a modem placed a telephone call to an internet provider and sent data over the voice line, slowly, and the line could not be used for calls in the meantime. Free web-based email, Hotmail from 1996 and Yahoo Mail from 1997, meant that a person could have an address without owning a computer or a connection.",
          "Dial-up at home required a telephone line, and in Nigeria there were only about 400,000 connected lines in the whole country at the end of the 1990s. For most people, home access was not an option.",
        ],
      },
      {
        heading: "The cybercafé",
        certainty: "interpretation",
        paragraphs: [
          "This is a general picture, drawing on research in Accra and on common practice in Nigerian cities. The cybercafé was a room of second-hand computers sharing one connection, often a satellite link. A customer bought a ticket for thirty minutes or an hour, waited for a free machine and watched the clock. Pages loaded slowly, and power cuts ended sessions without warning unless the generator was running. Some cafés sold cheap overnight sessions.",
          "People came to read and send email, to chat on Yahoo Messenger, to look for schools, jobs and visas abroad, and to register for examinations once those moved online. The researcher Jenna Burrell, who studied Accra’s internet cafés between 2004 and 2010, found young people using them above all to seek out contacts overseas. The cafés also acquired a reputation for advance-fee fraud, which brought police raids and suspicion on ordinary users.",
        ],
      },
      {
        heading: "The shift to the phone",
        certainty: "established",
        paragraphs: [
          "Two changes ended the cybercafé era. The first was capacity: the SAT-3 submarine cable reached West Africa in 2002, and further cables landed on both coasts of the continent in 2009 and 2010. The second was the mobile phone. By 2010, World Bank figures show, there were about 52 mobile subscriptions for every 100 Nigerians, and mobile networks had begun to sell data.",
          "Most Africans who came online after 2010 did so first on a phone, without ever sitting at a desktop computer.",
        ],
      },
    ],
    relatedEvents: ["invention-of-the-world-wide-web", "gsm-launch-in-nigeria"],
    references: [
      {
        title: "Individuals using the Internet (% of population)",
        publisher: "World Bank Open Data (source: International Telecommunication Union)",
        url: "https://data.worldbank.org/indicator/IT.NET.USER.ZS",
        kind: "institution",
      },
      {
        title: "Invisible Users: Youth in the Internet Cafés of Urban Ghana (Jenna Burrell, MIT Press, 2012)",
        publisher: "UC Berkeley School of Information",
        url: "https://www.ischool.berkeley.edu/research/publications/2012/invisible-users-youth-internet-cafes-urban-ghana",
        kind: "university",
      },
      {
        title: "Licensing in the Era of Liberalization and Convergence: The Case Study of the Federal Republic of Nigeria",
        publisher: "International Telecommunication Union",
        url: "https://www.itu.int/ITU-D/treg/Case_Studies/Licensing/NIGERIA_CS.pdf",
        kind: "institution",
      },
      {
        title: "Mobile cellular subscriptions (per 100 people)",
        publisher: "World Bank Open Data (source: International Telecommunication Union)",
        url: "https://data.worldbank.org/indicator/IT.CEL.SETS.P2",
        kind: "institution",
      },
    ],
  },
  {
    slug: "first-mobile-phone-nigeria-2000s",
    question: "What changed when ordinary Nigerians got mobile phones?",
    title: "Nigeria’s First Mobile Phones",
    place: "Nigeria",
    period: "2001–2010",
    year: 2001,
    themes: ["communication", "technology", "work"],
    summary:
      "GSM networks opened in Nigeria in August 2001 in a country with about 400,000 working telephone lines. Within a decade there were more than 88 million active lines, and the telephone had passed from the office of the few to the pocket of the many.",
    sections: [
      {
        heading: "From 400,000 lines to 88 million",
        certainty: "established",
        paragraphs: [
          "Before 2001 the only mobile network in Nigeria was an analogue service run by the state company NITEL. A study for the International Telecommunication Union records that by 2000 it had fewer than 26,500 connections, alongside about 400,000 connected fixed lines.",
          "In 2001 the government licensed three GSM operators, MTN, Econet Wireless and NITEL’s subsidiary M-Tel, each for a fee of 285 million US dollars. MTN and Econet began commercial service that August. A fourth operator, Globacom, was licensed in 2002.",
          "The official target had been 1.2 million subscribers within three years. The ITU study found 1.6 million within less than one. At the end of 2003 there were about 3.1 million mobile subscribers and 724,790 fixed lines. The Nigerian Communications Commission counted 88.3 million active lines in December 2010 and 139 million in December 2014.",
        ],
      },
      {
        heading: "The price of a line",
        certainty: "established",
        paragraphs: [
          "The first lines were expensive. According to the ITU study, MTN charged 20,000 naira for a prepaid line when it began operations. By August 2004 the price was about 5,000 naira, and Globacom was selling lines for 4,000.",
          "Calls were at first billed by the full minute. On 19 September 2003 subscribers staged a one-day boycott of the networks in protest at high tariffs and poor service, and the same study records that the operators afterwards moved to billing by the second.",
        ],
      },
      {
        heading: "Recharge cards and flashing",
        certainty: "interpretation",
        paragraphs: [
          "This is a general picture of how the phone was used. Almost all lines were prepaid. Credit was bought as a recharge card, a scratch card sold by hawkers in traffic and at kiosks on every street, in small denominations that matched small incomes. People who had no phone paid by the minute to use one at a roadside table under an umbrella.",
          "Because credit was precious, people learned to communicate without spending it. Flashing, ringing a number and hanging up before it was answered, could mean “call me back”, “I have arrived” or simply “I am thinking of you”. The researcher Jonathan Donner documented the same practice, known there as beeping, in Rwanda, where the understood rule was that the person with more money should be the one to pay for the call.",
        ],
      },
      {
        heading: "What the phone changed",
        certainty: "interpretation",
        paragraphs: [
          "Observers generally agree on the main effects, though they are hard to measure. A trader could check prices or confirm that goods had arrived before making a journey. A plumber, tailor or driver with a number could be found by customers. Families could reach relatives in the village or abroad in minutes, where a letter had taken weeks. The trade in handsets, repairs and recharge cards gave work to very large numbers of young people.",
          "The phone did not replace everything that was missing. Networks were congested, calls dropped, and many people carried two lines to be sure of a signal. It did end, within a few years, a world in which most Nigerians had never made a telephone call.",
        ],
      },
    ],
    relatedEvents: ["gsm-launch-in-nigeria", "nigeria-return-to-democracy"],
    references: [
      {
        title: "Licensing in the Era of Liberalization and Convergence: The Case Study of the Federal Republic of Nigeria",
        publisher: "International Telecommunication Union",
        url: "https://www.itu.int/ITU-D/treg/Case_Studies/Licensing/NIGERIA_CS.pdf",
        kind: "institution",
      },
      {
        title: "2014 Year End Subscriber/Network Data Report for Telecommunications Operating Companies in Nigeria",
        publisher: "Nigerian Communications Commission",
        url: "https://ncc.gov.ng/media/1196/view",
        kind: "government",
      },
      {
        title:
          "The Rules of Beeping: Exchanging Messages Via Intentional “Missed Calls” on Mobile Phones (Jonathan Donner, 2007)",
        publisher: "Journal of Computer-Mediated Communication (Oxford University Press)",
        url: "https://doi.org/10.1111/j.1083-6101.2007.00383.x",
        kind: "journal",
      },
      {
        title: "Mobile cellular subscriptions (per 100 people)",
        publisher: "World Bank Open Data (source: International Telecommunication Union)",
        url: "https://data.worldbank.org/indicator/IT.CEL.SETS.P2",
        kind: "institution",
      },
    ],
  },
];
