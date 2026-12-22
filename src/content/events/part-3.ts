import type { HistoricalEvent } from "@/lib/types";

/**
 * Events, part 3: 2000–2025.
 * Slugs, dates and titles follow src/content/MASTER.md.
 */
export const eventsPart3: HistoricalEvent[] = [
  {
    slug: "gsm-launch-in-nigeria",
    title: "The GSM Revolution in Nigeria",
    date: "2001-08",
    location: "Lagos, Abuja and Port Harcourt, Nigeria",
    region: "africa",
    categories: ["technology", "economics", "african-history"],
    nigeria: true,
    summary:
      "In August 2001 Nigeria’s first commercial GSM networks went live, ending decades of telephone scarcity and putting a phone within reach of tens of millions of people.",
    background: [
      "At the return to civilian rule in 1999, Nigeria had fewer than half a million working telephone lines for a population of well over 100 million. The state monopoly, NITEL, was known for long waiting lists and exchanges that often failed, and the handful of analogue mobile lines were a luxury of the wealthy.",
      "The government of Olusegun Obasanjo chose to open the sector. In January 2001 the Nigerian Communications Commission held a public auction of digital mobile licences in Abuja, which was widely praised for its transparency. Licences priced at US$285 million each went to MTN Nigeria and Econet Wireless Nigeria, with a further licence reserved for NITEL.",
    ],
    whatHappened: [
      "Both private operators made their first test calls in May 2001 and opened to paying customers in the first days of August, beginning in Lagos, Abuja and Port Harcourt. Demand outran supply at once. SIM cards cost many thousands of naira, calls were billed by the full minute, and queues formed outside the operators’ offices.",
      "Within about a year the two networks had signed up more than a million and a half subscribers, already several times the number of fixed lines NITEL had connected in its whole history. NITEL’s own mobile arm launched late and never became a serious competitor.",
      "In 2003 a Nigerian-owned network, Globacom, entered the market and introduced per-second billing, which its rivals had said was not yet practical. Prices fell steadily, coverage spread from the cities to smaller towns, and the country passed 100 million active lines early in the 2010s.",
    ],
    whyItMattered: [
      "The arrival of GSM is often described as the most visible economic dividend of Nigeria’s return to democracy. Economists point to the jobs it created, from engineers to the roadside sellers of recharge cards and the operators of “umbrella” call stands who became a feature of every street.",
      "It is also read as the foundation of what came later. Mobile banking, the fintech companies of Lagos, the online distribution of Nollywood films and Afrobeats, and the organising of protest by smartphone all rest on networks first switched on in 2001.",
    ],
    consequences: [
      "Nigeria became the largest mobile market in Africa, and telecommunications grew into one of the biggest non-oil contributors to national output.",
      "Econet Wireless Nigeria changed hands and names several times, becoming Airtel Nigeria in 2010; NITEL declined and was eventually sold.",
      "Most Nigerians first reached the internet through a mobile phone rather than a fixed line or desktop computer.",
      "The auction became a reference point for telecoms licensing elsewhere on the continent.",
    ],
    disputed: [
      {
        claim: "Which network launched first",
        note: "Econet and MTN both claim early milestones. Most accounts place Econet’s first test call and commercial launch a day or so ahead of MTN’s, in May and August 2001 respectively, but published dates for the August launches differ by a day or two between sources.",
      },
    ],
    related: ["nigeria-return-to-democracy", "launch-of-m-pesa", "launch-of-the-iphone"],
    techCategory: "mobile-phones",
    references: [
      {
        title: "Nigerian Communications Commission",
        publisher: "Nigerian Communications Commission",
        url: "https://www.ncc.gov.ng/",
        kind: "government",
      },
      {
        title: "Subscriber Data",
        publisher: "Nigerian Communications Commission",
        url: "https://ncc.gov.ng/statistics-reports/subscriber-data",
        kind: "government",
      },
      {
        title: "ITU statistics: telephone and mobile subscriptions by country",
        publisher: "International Telecommunication Union",
        url: "https://www.itu.int/en/ITU-D/Statistics/Pages/stat/default.aspx",
        kind: "institution",
      },
    ],
  },
  {
    slug: "september-11-attacks",
    title: "The September 11 Attacks",
    date: "2001-09-11",
    location: "New York City, Arlington (Virginia) and Shanksville (Pennsylvania), United States",
    region: "americas",
    categories: ["conflicts", "politics"],
    summary:
      "Nineteen al-Qaeda hijackers crashed four airliners in the United States on 11 September 2001, killing 2,977 people and setting off two decades of war and a new era of security.",
    background: [
      "Al-Qaeda, a militant Islamist network led by Osama bin Laden, had grown out of the war against the Soviet occupation of Afghanistan in the 1980s. From the mid-1990s it was sheltered by the Taliban government in Afghanistan and declared war on the United States, citing among other things the presence of American troops in Saudi Arabia.",
      "The group had already struck. In August 1998 truck bombs at the United States embassies in Nairobi and Dar es Salaam killed more than 200 people, most of them Kenyans and Tanzanians, and in October 2000 a suicide boat attacked the USS Cole in Aden.",
    ],
    whatHappened: [
      "On the morning of Tuesday 11 September 2001, nineteen men hijacked four passenger aircraft shortly after take-off from airports on the American east coast. At 8.46 a.m. American Airlines Flight 11 struck the North Tower of the World Trade Center in New York. At 9.03 a.m. United Airlines Flight 175 hit the South Tower, live on television.",
      "At 9.37 a.m. American Airlines Flight 77 was flown into the Pentagon, outside Washington. The fourth aircraft, United Airlines Flight 93, crashed in a field near Shanksville, Pennsylvania, at 10.03 a.m. after passengers and crew fought the hijackers for control.",
      "Both towers collapsed within two hours of the first impact. The attacks killed 2,977 people from more than 90 countries, among them 343 New York firefighters. It was the deadliest terrorist attack in recorded history.",
    ],
    whyItMattered: [
      "The attacks are widely seen as the event that ended the brief post–Cold War period in which the United States appeared to face no serious threat. They reorganised American foreign policy around what the Bush administration called a “war on terror”, and much of world politics around the response to it.",
      "Historians and legal scholars continue to debate the costs of that response: the wars in Afghanistan and Iraq, indefinite detention at Guantánamo Bay, the use of torture, and the expansion of surveillance, as well as the suspicion that fell on Muslim communities in many countries.",
    ],
    consequences: [
      "A United States–led coalition invaded Afghanistan in October 2001 and removed the Taliban from power; American forces remained until August 2021, when the Taliban returned.",
      "The United States invaded Iraq in March 2003, a war its government linked to the post-attack climate although Iraq had no part in the attacks.",
      "Air travel changed worldwide, with reinforced cockpit doors, passenger screening and new security agencies.",
      "Osama bin Laden was killed by United States forces in Abbottabad, Pakistan, on 2 May 2011.",
    ],
    disputed: [
      {
        claim: "The full human toll",
        note: "The figure of 2,977 counts those killed on the day, excluding the hijackers. Thousands of rescue workers and residents have since developed illnesses linked to the toxic dust in Lower Manhattan, and the number of later deaths attributable to it is not settled.",
      },
    ],
    related: ["dissolution-of-the-soviet-union", "election-of-barack-obama", "arab-spring"],
    references: [
      {
        title: "The 9/11 Commission Report",
        publisher: "National Commission on Terrorist Attacks Upon the United States",
        url: "https://9-11commission.gov/report/",
        kind: "government",
      },
      {
        title: "9/11 FAQs",
        publisher: "National September 11 Memorial & Museum",
        url: "https://www.911memorial.org/911-faqs",
        kind: "museum",
      },
      {
        title: "September 11 attacks",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/September-11-attacks",
        kind: "reference",
      },
    ],
  },
  {
    slug: "founding-of-the-african-union",
    title: "The Launch of the African Union",
    date: "2002-07-09",
    location: "Durban, South Africa",
    region: "africa",
    categories: ["politics", "african-history"],
    summary:
      "On 9 July 2002 African heads of state meeting in Durban replaced the Organisation of African Unity with the African Union, a body given wider powers over peace, security and integration.",
    background: [
      "The Organisation of African Unity, founded in Addis Ababa in 1963, had seen the continent through decolonisation and the long campaign against apartheid. Its charter, however, bound members to non-interference in one another’s affairs, and it had stood by during coups, civil wars and the 1994 genocide against the Tutsi in Rwanda.",
      "By the late 1990s a new generation of leaders was pressing for reform. A summit at Sirte, Libya, in September 1999, hosted by Muammar Gaddafi, called for a new union. The Constitutive Act of the African Union was adopted in Lomé, Togo, on 11 July 2000 and entered into force on 26 May 2001.",
    ],
    whatHappened: [
      "The final summit of the OAU and the first of the African Union were held back to back in Durban in July 2002. On 9 July the new organisation was formally launched at a ceremony in the city, with South Africa’s president, Thabo Mbeki, as its first chairperson. All 53 OAU members joined; Morocco, which had left the OAU in 1984 over Western Sahara, remained outside.",
      "The Union kept its headquarters in Addis Ababa but was built on a different model: an Assembly of heads of state, an executive Commission, a Pan-African Parliament and, from 2004, a Peace and Security Council. Article 4(h) of the Constitutive Act gave the Union the right to intervene in a member state in cases of war crimes, genocide and crimes against humanity.",
    ],
    whyItMattered: [
      "The shift is often summarised as a move from non-interference to non-indifference. Scholars regard Article 4(h) as a notable departure in international law, since it wrote a right of collective intervention into the founding text of a regional body.",
      "Assessments of the record are mixed. The Union has deployed peacekeepers in Darfur and Somalia and routinely suspends governments that take power by coup, but it depends heavily on outside funding, and critics argue that it has been slow to confront abuses by sitting leaders.",
    ],
    consequences: [
      "African Union missions were sent to Darfur in 2004 and to Somalia in 2007.",
      "South Sudan joined in 2011 and Morocco returned in 2017, bringing membership to 55 states.",
      "The Union adopted Agenda 2063, a long-term development framework, and sponsored the African Continental Free Trade Area signed in 2018.",
      "In 2023 the African Union was admitted as a permanent member of the G20.",
    ],
    related: ["founding-of-the-oau", "rwandan-genocide", "afcfta-agreement", "south-sudan-independence"],
    people: ["kwame-nkrumah"],
    references: [
      {
        title: "About the African Union",
        publisher: "African Union",
        url: "https://au.int/en/overview",
        kind: "institution",
      },
      {
        title: "Constitutive Act of the African Union",
        publisher: "African Union",
        url: "https://au.int/en/treaties/constitutive-act-african-union",
        kind: "primary",
      },
      {
        title: "African Union",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/African-Union",
        kind: "reference",
      },
    ],
  },
  {
    slug: "human-genome-project-completed",
    title: "The Human Genome Project Is Completed",
    date: "2003-04-14",
    location: "Bethesda, Maryland, United States, and partner laboratories worldwide",
    region: "global",
    categories: ["science", "medicine"],
    summary:
      "On 14 April 2003 an international consortium announced that it had finished sequencing the human genome, some three billion letters of DNA, and placed the result in the public domain.",
    background: [
      "The double-helix structure of DNA was described in 1953, and by the 1970s scientists could read short stretches of its chemical code. Reading all of it for a human being, roughly three billion base pairs, was first seriously proposed in the mid-1980s and seemed to many biologists impossibly slow and costly.",
      "The Human Genome Project began in October 1990, led by the United States National Institutes of Health and Department of Energy. It grew into a consortium of twenty centres in six countries: the United States, the United Kingdom, Japan, France, Germany and China. In 1996 the partners agreed in Bermuda to release new sequence data publicly within 24 hours.",
    ],
    whatHappened: [
      "From 1998 the public project was in a race with a private company, Celera Genomics, which planned to sequence the genome faster by a different method. The two sides jointly announced working drafts in June 2000 and published them in February 2001.",
      "The consortium then closed the gaps. On 14 April 2003, days before the fiftieth anniversary of the double-helix paper, it declared the project complete, more than two years ahead of schedule. The finished sequence covered about 99 per cent of the gene-containing part of the genome to an accuracy of 99.99 per cent.",
      "The project’s cost to the United States was about US$2.7 billion in 1991 dollars. One early surprise was how few genes humans have: around 20,000 to 25,000, far fewer than many had predicted.",
    ],
    whyItMattered: [
      "The project is widely regarded as the founding act of genomics. A freely available reference sequence allowed researchers anywhere to locate genes involved in disease, and the technology developed to produce it drove the cost of sequencing a genome down from about US$100 million to under US$1,000 within two decades.",
      "Its limits are now part of the story. The reference was assembled from a small number of anonymous donors, and later studies have stressed how poorly it and most genetic research represent human diversity, particularly African populations, which carry the greatest genetic variation on Earth.",
    ],
    consequences: [
      "Genome sequencing became routine in cancer care, the diagnosis of rare diseases and the tracking of pathogens, including SARS-CoV-2.",
      "The Human Heredity and Health in Africa initiative, funded from 2012, began building genomics capacity in African institutions.",
      "The regions the 2003 sequence could not resolve were finally filled in by the Telomere-to-Telomere consortium, which published a gapless human genome in 2022.",
    ],
    disputed: [
      {
        claim: "Whether the genome was “complete” in 2003",
        note: "The 2003 sequence was finished to the standard then achievable but left out roughly 8 per cent of the genome, mostly highly repetitive DNA. The first truly gapless sequence was published in 2022.",
      },
    ],
    related: ["discovery-of-dna-structure", "dolly-the-sheep", "covid-19-pandemic"],
    people: ["rosalind-franklin"],
    references: [
      {
        title: "The Human Genome Project",
        publisher: "National Human Genome Research Institute",
        url: "https://www.genome.gov/human-genome-project",
        kind: "government",
      },
      {
        title: "International Consortium Completes Human Genome Project (14 April 2003)",
        publisher: "National Human Genome Research Institute",
        url: "https://www.genome.gov/11006929/2003-release-international-consortium-completes-hgp",
        kind: "primary",
      },
      {
        title: "Human Genome Project",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Human-Genome-Project",
        kind: "reference",
      },
    ],
  },
  {
    slug: "indian-ocean-tsunami-2004",
    title: "The Indian Ocean Tsunami",
    date: "2004-12-26",
    location: "Off the west coast of Sumatra, Indonesia; coasts of the Indian Ocean",
    region: "asia",
    categories: ["science", "politics"],
    summary:
      "A magnitude 9.1 earthquake off Sumatra on 26 December 2004 sent a tsunami across the Indian Ocean, killing an estimated 230,000 people in more than a dozen countries.",
    background: [
      "Off the west coast of Sumatra the India plate slides beneath the Burma microplate along the Sunda trench. Strain had been building on this boundary for centuries, and it was known to be capable of great earthquakes.",
      "Unlike the Pacific, the Indian Ocean had no tsunami warning system in 2004. There were no deep-ocean sensors to detect a wave, and no agreed way to pass an alert to coastal towns in the hours it would take to cross the sea.",
    ],
    whatHappened: [
      "At 7.58 a.m. local time on Sunday 26 December 2004 the plate boundary ruptured along some 1,300 kilometres. The earthquake, of magnitude 9.1 by the United States Geological Survey’s measure, was among the largest ever recorded. It lifted the seabed by several metres and displaced an enormous volume of water.",
      "The first waves reached the Indonesian province of Aceh within about half an hour, in places as high as 30 metres. The city of Banda Aceh was largely destroyed. Around two hours later the tsunami struck Sri Lanka, southern India and Thailand, and after some seven hours it reached the coast of Somalia, nearly 5,000 kilometres away.",
      "Indonesia suffered by far the heaviest losses, followed by Sri Lanka, India and Thailand. Deaths were also recorded in the Maldives, Malaysia, Myanmar, Somalia, Tanzania and Kenya, and among thousands of foreign tourists. About 1.7 million people were left homeless.",
    ],
    whyItMattered: [
      "It was the deadliest tsunami in recorded history, and it is generally regarded as the event that made tsunami risk a matter of global policy. The scale of the public response, with more than US$13 billion pledged, was also without precedent for a natural disaster.",
      "Researchers have drawn attention to how much local knowledge mattered. On the Indonesian island of Simeulue, close to the epicentre, an oral tradition known as smong taught people to run for high ground when the sea withdrew after an earthquake, and almost the whole population survived.",
    ],
    consequences: [
      "An Indian Ocean Tsunami Warning and Mitigation System, coordinated by UNESCO’s Intergovernmental Oceanographic Commission, came into operation in stages from 2006.",
      "In Aceh the disaster helped bring the Indonesian government and the Free Aceh Movement to a peace agreement, signed in Helsinki in August 2005, ending nearly three decades of conflict.",
      "Reconstruction in Aceh and Sri Lanka became a testing ground for international disaster relief, and for criticism of its coordination.",
    ],
    disputed: [
      {
        claim: "The death toll",
        note: "No exact count exists. The United States Geological Survey cites about 228,000 dead or missing; other estimates range from roughly 225,000 to more than 230,000. Many victims were never found, and records in the worst-hit areas were themselves destroyed.",
      },
      {
        claim: "The earthquake’s magnitude",
        note: "The USGS assigns a moment magnitude of 9.1. Some later seismological studies, taking account of slow slip along the northern part of the rupture, put it as high as 9.3.",
      },
    ],
    related: ["live-aid-and-the-ethiopian-famine", "founding-of-the-united-nations"],
    references: [
      {
        title: "M 9.1 – 2004 Sumatra–Andaman Islands Earthquake",
        publisher: "United States Geological Survey",
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/official20041226005853450_30/executive",
        kind: "government",
      },
      {
        title: "December 26, 2004 Sumatra, Indonesia Earthquake and Tsunami",
        publisher: "NOAA National Centers for Environmental Information",
        url: "https://www.ngdc.noaa.gov/hazard/26dec2004.html",
        kind: "government",
      },
      {
        title: "Indian Ocean Tsunami Warning and Mitigation System",
        publisher: "UNESCO Intergovernmental Oceanographic Commission",
        url: "https://tsunami.ioc.unesco.org/en/indian-ocean",
        kind: "institution",
      },
      {
        title: "Indian Ocean tsunami of 2004",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Indian-Ocean-tsunami-of-2004",
        kind: "reference",
      },
    ],
  },
  {
    slug: "launch-of-the-iphone",
    title: "The iPhone Is Unveiled",
    date: "2007-01-09",
    location: "San Francisco, California, United States",
    region: "americas",
    categories: ["technology", "culture"],
    summary:
      "On 9 January 2007 Steve Jobs unveiled the iPhone, a touchscreen handset that joined a phone, a music player and an internet device and set the pattern for the modern smartphone.",
    background: [
      "Smartphones existed before 2007. The BlackBerry, Nokia’s Symbian handsets and devices running Palm and Windows Mobile software could send email and browse a simplified web, but they relied on small screens, physical keyboards or a stylus, and were sold mainly to business users.",
      "Apple had been revived by the iMac and then by the iPod, launched in 2001, which by the mid-2000s dominated digital music. The company’s engineers had been experimenting with multi-touch screens for a tablet computer when Steve Jobs redirected the work towards a phone.",
    ],
    whatHappened: [
      "Jobs presented the iPhone at the Macworld conference in San Francisco on 9 January 2007, introducing it as three products in one: a widescreen iPod, a mobile phone and an internet communicator. It had a 3.5-inch glass screen operated by the fingers, almost no buttons, and a full web browser. On the same day Apple Computer, Inc. dropped “Computer” from its name.",
      "The phone went on sale in the United States on 29 June 2007, priced at US$499 and US$599 with a two-year contract on a single network. The first model lacked 3G and could not run software from outside developers.",
      "That changed in July 2008 with the App Store, which let third parties sell applications directly to users. The first phone running Google’s rival Android system went on sale a few months later.",
    ],
    whyItMattered: [
      "The iPhone is generally credited not with inventing the smartphone but with fixing its form: a slab of glass, a touch interface and a store of downloadable apps. Within a few years almost every manufacturer had adopted the design, and established leaders such as Nokia and BlackBerry lost their positions.",
      "The wider effects are still being argued over. The smartphone put maps, cameras, banking and news in one pocket; it also made possible the constant connection, the social media economy and the collection of personal data that critics associate with harm to attention, privacy and public debate.",
    ],
    consequences: [
      "Apple became one of the most valuable companies in the world, and the app economy created new industries from ride-hailing to mobile payments.",
      "Low-cost Android phones, many made in China, carried the same design to billions of people, including most new internet users in Africa and South Asia.",
      "Camera, music-player, satnav and handheld-console markets were absorbed into the phone.",
    ],
    related: ["ibm-pc-launch", "invention-of-the-world-wide-web", "gsm-launch-in-nigeria", "launch-of-m-pesa"],
    people: ["steve-jobs"],
    techCategory: "mobile-phones",
    references: [
      {
        title: "Apple Reinvents the Phone with iPhone (press release, 9 January 2007)",
        publisher: "Apple",
        url: "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
        kind: "primary",
      },
      {
        title: "Timeline of Computer History: 2007",
        publisher: "Computer History Museum",
        url: "https://www.computerhistory.org/timeline/2007/",
        kind: "museum",
      },
      {
        title: "iPhone",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/technology/iPhone",
        kind: "reference",
      },
    ],
  },
  {
    slug: "launch-of-m-pesa",
    title: "M-Pesa and the Mobile Money Revolution",
    date: "2007-03",
    location: "Nairobi, Kenya",
    region: "africa",
    categories: ["technology", "economics", "african-history"],
    summary:
      "Launched in Kenya in March 2007, M-Pesa let people send and store money by text message on a basic phone, and became the model for mobile money across Africa and beyond.",
    background: [
      "In the mid-2000s most Kenyans had no bank account. Branches were concentrated in towns, and minimum balances were beyond the reach of many. Workers in Nairobi who supported families in rural areas sent cash home with bus drivers or friends, a slow and risky arrangement.",
      "Mobile phones, by contrast, were spreading fast, and people had begun informally sending prepaid airtime to one another as a substitute for money. In 2005 the mobile operator Safaricom and its part-owner Vodafone, with matching funds from the British government’s development agency, began a pilot that used phones to disburse and repay microfinance loans. Participants promptly used it to send money to each other.",
    ],
    whatHappened: [
      "Safaricom redesigned the service around that discovery and launched it commercially in March 2007 as M-Pesa; pesa is the Swahili word for money. A customer registered with an identity document at a shop acting as an agent, handed over cash and received electronic value on the SIM card. It could then be sent to any other phone by a menu-driven text message and withdrawn at another agent.",
      "Take-up was far faster than Safaricom had planned for. The service worked on the simplest handset and needed no bank account, and the network of agents, largely small shopkeepers, grew into the tens of thousands. Within a few years a majority of Kenyan adults were using it.",
      "New services were layered on top: bill and school-fee payments, salaries, merchant payments and, from 2012, small savings and loan accounts run with a bank. Vodafone’s affiliates introduced M-Pesa in Tanzania in 2008 and later in other countries.",
    ],
    whyItMattered: [
      "M-Pesa is widely cited as the clearest case of a technology being adopted at scale in Africa before it reached richer countries, and as evidence that financial services could be extended to poor households without building branches. Kenya’s central bank is often credited for letting the experiment proceed before detailed rules existed.",
      "Its effects have been measured. A study published in Science in 2016 by Tavneet Suri and William Jack estimated that access to M-Pesa had lifted about 194,000 Kenyan households, some 2 per cent of the total, out of extreme poverty, with the strongest gains in households headed by women. Other researchers have since raised concerns about the spread of mobile-based digital lending and debt.",
    ],
    consequences: [
      "Mobile money spread across sub-Saharan Africa, which today accounts for the majority of the world’s mobile money accounts.",
      "Kenya became a centre of African technology investment, and its experience shaped financial-inclusion policy in many other countries.",
      "Safaricom’s dominance of payments has prompted continuing debate in Kenya about competition, fees and the regulation of digital credit.",
    ],
    related: ["gsm-launch-in-nigeria", "launch-of-the-iphone", "afcfta-agreement"],
    techCategory: "mobile-phones",
    references: [
      {
        title: "The long-run poverty and gender impacts of mobile money (Suri and Jack, 2016)",
        publisher: "Science",
        url: "https://www.science.org/doi/10.1126/science.aah5309",
        kind: "journal",
      },
      {
        title: "M-PESA Kenya: Mobile Money Toolkit Case Study",
        publisher: "International Finance Corporation, World Bank Group",
        url: "https://documents1.worldbank.org/curated/en/832831500443778267/pdf/117403-WP-KE-Tool-6-7-Case-Study-M-PESA-Kenya-Series-IFC-mobile-money-toolkit-PUBLIC.pdf",
        kind: "institution",
      },
      {
        title: "M-PESA",
        publisher: "Vodafone Group",
        url: "https://www.vodafone.com/about-vodafone/what-we-do/m-pesa",
        kind: "primary",
      },
    ],
  },
  {
    slug: "global-financial-crisis-2008",
    title: "The Global Financial Crisis",
    date: "2008-09-15",
    location: "New York City, United States, and financial centres worldwide",
    region: "global",
    categories: ["economics", "politics"],
    summary:
      "The bankruptcy of Lehman Brothers on 15 September 2008 turned a crisis in American mortgages into a worldwide financial panic and the deepest global recession since the 1930s.",
    background: [
      "In the early 2000s low interest rates and rising house prices fed a lending boom in the United States. Mortgages were increasingly made to borrowers with weak credit, the so-called subprime market, then bundled into securities and sold to investors around the world, often with top credit ratings.",
      "When American house prices began to fall in 2006, defaults rose and those securities lost value. Banks that had borrowed heavily to hold them came under strain. In March 2008 the investment bank Bear Stearns had to be rescued, and on 7 September the United States government took control of the mortgage giants Fannie Mae and Freddie Mac.",
    ],
    whatHappened: [
      "On Monday 15 September 2008, after a weekend of failed rescue talks, Lehman Brothers filed for bankruptcy with more than US$600 billion in assets, the largest such filing in American history. The same day Merrill Lynch agreed to be bought by Bank of America, and on 16 September the Federal Reserve lent US$85 billion to save the insurer AIG.",
      "Trust between banks evaporated. Lending froze, stock markets fell steeply and the panic spread to Europe, where governments nationalised or propped up major banks. On 3 October the United States Congress approved a US$700 billion rescue fund, and central banks cut interest rates together.",
      "World trade and output contracted sharply. The global economy shrank in 2009, and unemployment in the United States reached 10 per cent that October. Leaders of the G20 countries, meeting in London in April 2009, agreed a coordinated programme of stimulus and support for the International Monetary Fund.",
    ],
    whyItMattered: [
      "The crisis is commonly ranked with the Great Depression as one of the two great financial breakdowns of modern times. Economists broadly agree that the scale of the government response prevented a repeat of the 1930s, while disagreeing about how blame should be shared among lenders, regulators, rating agencies and central banks.",
      "Many analysts trace later political upheavals to its aftermath. Bank rescues followed by years of austerity and slow wage growth are often cited as a source of the distrust of institutions and the populist movements that marked the following decade.",
    ],
    consequences: [
      "Regulators tightened rules on banks, through the Dodd–Frank Act in the United States and the international Basel III standards.",
      "The crisis fed directly into the eurozone sovereign debt crisis that began in Greece in 2009–10.",
      "Falling commodity prices and capital flight hit emerging economies; in Nigeria a stock-market collapse was followed in 2009 by a central bank rescue of several major banks.",
      "The G20, which includes large developing economies, displaced the G8 as the main forum for global economic coordination.",
    ],
    disputed: [
      {
        claim: "Whether Lehman Brothers could have been saved",
        note: "United States officials have maintained that they lacked the legal authority to lend to an insolvent firm without a buyer. Some economists, drawing on the Federal Reserve’s own records, argue that a rescue was possible and that the decision was a policy choice.",
      },
    ],
    related: ["wall-street-crash-1929", "asian-financial-crisis", "introduction-of-the-euro", "election-of-barack-obama"],
    references: [
      {
        title: "The Great Recession and Its Aftermath",
        publisher: "Federal Reserve History",
        url: "https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath",
        kind: "government",
      },
      {
        title: "Subprime Mortgage Crisis",
        publisher: "Federal Reserve History",
        url: "https://www.federalreservehistory.org/essays/subprime-mortgage-crisis",
        kind: "government",
      },
      {
        title: "The Financial Crisis Inquiry Report",
        publisher: "United States Government Publishing Office",
        url: "https://www.govinfo.gov/app/details/GPO-FCIC",
        kind: "government",
      },
      {
        title: "Financial crisis of 2007–08",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/money/financial-crisis-of-2007-2008",
        kind: "reference",
      },
    ],
  },
  {
    slug: "election-of-barack-obama",
    title: "The Election of Barack Obama",
    date: "2008-11-04",
    location: "United States",
    region: "americas",
    categories: ["politics"],
    summary:
      "On 4 November 2008 Barack Obama, a senator from Illinois and the son of a Kenyan father, was elected the first African American president of the United States.",
    background: [
      "The United States was founded with slavery written into its economy and law, and for a century after abolition Black Americans in much of the country were barred from voting by violence and legal device. The Voting Rights Act of 1965, won by the civil rights movement, was only 43 years old in 2008.",
      "Barack Obama was born in Honolulu in 1961 to a mother from Kansas and a father from Kenya. He worked as a community organiser in Chicago, trained as a lawyer, and was elected to the United States Senate from Illinois in 2004. He announced his candidacy for president in February 2007 and won the Democratic nomination after a long contest with Hillary Clinton.",
    ],
    whatHappened: [
      "The general election was fought against the Republican senator John McCain in the shadow of an unpopular war in Iraq and, from September, the financial crisis. Obama’s campaign raised record sums, much of it in small donations online, and organised volunteers on a scale not seen before.",
      "On 4 November 2008 he won 365 electoral votes to McCain’s 173 and about 53 per cent of the popular vote, carrying states such as Virginia and Indiana that had not backed a Democrat for decades. That night he addressed a crowd of well over 100,000 in Grant Park, Chicago.",
      "He was inaugurated as the 44th president on 20 January 2009 before one of the largest crowds ever gathered in Washington. He was re-elected in 2012 and served until January 2017.",
    ],
    whyItMattered: [
      "The result was greeted in the United States and far beyond as a milestone in the long history of the Black freedom struggle; it was celebrated with particular feeling in Kenya and across Africa and the Caribbean. Many commentators at the time spoke of a “post-racial” America.",
      "Historians have since treated that phrase with scepticism. The election showed that a Black candidate could assemble a national majority, but the years that followed, including the protests over police killings that gave rise to the Black Lives Matter movement, are generally read as evidence of how much remained unresolved.",
    ],
    consequences: [
      "Obama signed an economic stimulus in 2009 and the Affordable Care Act in 2010, which extended health insurance to millions of Americans.",
      "He was awarded the Nobel Peace Prize in 2009, a decision that was itself debated given how early it came in his term.",
      "His campaign’s use of data and social media changed how elections are fought in many countries.",
    ],
    related: ["march-on-washington", "global-financial-crisis-2008", "september-11-attacks"],
    people: ["martin-luther-king-jr"],
    references: [
      {
        title: "President Barack Obama",
        publisher: "The White House (archived), National Archives",
        url: "https://obamawhitehouse.archives.gov/administration/president-obama",
        kind: "government",
      },
      {
        title: "2008 Electoral College Results",
        publisher: "United States National Archives",
        url: "https://www.archives.gov/electoral-college/2008",
        kind: "archive",
      },
      {
        title: "United States presidential election of 2008",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/United-States-presidential-election-of-2008",
        kind: "reference",
      },
    ],
  },
  {
    slug: "south-africa-world-cup-2010",
    title: "Africa’s First FIFA World Cup",
    date: "2010-06-11",
    endDate: "2010-07-11",
    location: "Johannesburg and eight other host cities, South Africa",
    region: "africa",
    categories: ["culture", "african-history"],
    summary:
      "From 11 June to 11 July 2010 South Africa hosted the first football World Cup held on African soil, sixteen years after the end of apartheid. Spain won the title.",
    background: [
      "Under apartheid South Africa was expelled from world football; FIFA suspended it in the 1960s and readmitted it only in 1992. Hosting the World Cup became an ambition of the new democracy, which had already staged and won the 1995 Rugby World Cup and the 1996 Africa Cup of Nations.",
      "South Africa lost the vote for the 2006 tournament to Germany by twelve votes to eleven. FIFA then decided that the 2010 finals would go to Africa, and on 15 May 2004 in Zurich South Africa was chosen ahead of Morocco, with Nelson Mandela present to receive the news.",
    ],
    whatHappened: [
      "The tournament opened on 11 June 2010 at Soccer City in Johannesburg, a stadium rebuilt to resemble a calabash. Siphiwe Tshabalala scored the first goal for South Africa in a 1–1 draw with Mexico. Matches were played in ten stadiums in nine cities to the constant drone of the vuvuzela, the plastic horn that became the sound of the event.",
      "South Africa went out in the group stage, the first host nation to do so. Ghana carried the continent’s hopes to the quarter-finals, where a Uruguayan handball on the goal line in the last minute of extra time denied them a winner; the resulting penalty struck the crossbar and Ghana lost the shoot-out.",
      "In the final on 11 July Spain beat the Netherlands 1–0 with a goal by Andrés Iniesta in extra time, winning the World Cup for the first time. Mandela, then 91, was driven on to the pitch before the match to greet the crowd in what proved to be one of his last public appearances.",
    ],
    whyItMattered: [
      "The tournament is widely remembered as a moment of confidence, in which South Africa confounded predictions that it could not build the stadiums or keep visitors safe. For many across the continent it was felt as an African occasion rather than a purely South African one.",
      "Its legacy is more contested. Economists have questioned whether the public money spent on stadiums and infrastructure, several of the venues being little used afterwards, brought the lasting benefits that were promised.",
    ],
    consequences: [
      "South Africa gained upgraded airports, roads and the Gautrain rail link, alongside stadiums that have proved costly to maintain.",
      "Ghana’s run equalled the best performance by an African team at that time, a mark surpassed when Morocco reached the semi-finals in 2022.",
      "The awarding of the tournament later came under legal scrutiny as part of wider investigations into FIFA.",
    ],
    disputed: [
      {
        claim: "A US$10 million payment linked to the bid",
        note: "A United States indictment of football officials in 2015 alleged that US$10 million paid through FIFA to Caribbean football officials was a bribe for votes for South Africa. South African officials have consistently denied this, describing the money as a legitimate contribution to a football development programme for the African diaspora.",
      },
      {
        claim: "The economic benefit",
        note: "Government figures pointed to gains in tourism, jobs and infrastructure. Independent studies have generally found the measurable economic return to be well below the public cost of hosting.",
      },
    ],
    related: ["south-africa-first-democratic-election", "release-of-nelson-mandela", "apartheid-begins"],
    people: ["nelson-mandela"],
    references: [
      {
        title: "2010 FIFA World Cup South Africa",
        publisher: "FIFA",
        url: "https://www.fifa.com/en/tournaments/mens/worldcup/2010south-africa",
        kind: "institution",
      },
      {
        title: "World Cup 2010",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/World-Cup-2010",
        kind: "reference",
      },
      {
        title: "Nine FIFA Officials and Five Corporate Executives Indicted (27 May 2015)",
        publisher: "United States Department of Justice",
        url: "https://www.justice.gov/archives/opa/pr/nine-fifa-officials-and-five-corporate-executives-indicted-racketeering-conspiracy-and",
        kind: "government",
      },
    ],
  },
  {
    slug: "arab-spring",
    title: "The Arab Spring",
    date: "2010-12-17",
    location: "Sidi Bouzid, Tunisia, then across North Africa and the Middle East",
    region: "africa",
    categories: ["politics", "conflicts", "african-history"],
    summary:
      "A street vendor’s protest in Tunisia on 17 December 2010 set off uprisings across North Africa and the Middle East that toppled four long-serving rulers and led to wars still unresolved.",
    background: [
      "By 2010 most Arab states had been governed for decades by the same rulers or ruling families: Zine El Abidine Ben Ali in Tunisia since 1987, Hosni Mubarak in Egypt since 1981, Muammar Gaddafi in Libya since 1969. Security services were pervasive and elections, where held, were not free.",
      "Populations were young, and unemployment among graduates was high. Food prices had risen sharply, corruption was widely resented, and satellite television and social media had made it harder for governments to control what people saw.",
    ],
    whatHappened: [
      "On 17 December 2010 Mohamed Bouazizi, a 26-year-old fruit seller in the Tunisian town of Sidi Bouzid, set himself on fire outside the governor’s office after officials confiscated his goods. Protests spread from the town to the whole country. Bouazizi died on 4 January 2011; ten days later Ben Ali fled to Saudi Arabia.",
      "Demonstrations began in Egypt on 25 January 2011, centred on Tahrir Square in Cairo, and Mubarak resigned on 11 February. Uprisings followed in Libya, Yemen, Bahrain and Syria, with large protests in Morocco, Algeria, Jordan and elsewhere.",
      "The outcomes diverged. In Libya a rebellion backed by a NATO air campaign, authorised by the United Nations Security Council, ended with Gaddafi’s death in October 2011. Yemen’s president, Ali Abdullah Saleh, handed over power in 2012. Bahrain’s protests were suppressed with the help of troops from neighbouring Gulf states. In Syria the government’s violent response to demonstrations turned into a civil war.",
    ],
    whyItMattered: [
      "The uprisings are usually seen as having ended the assumption that Arab autocracies were stable and their populations resigned to them. The speed with which protest crossed borders, helped by shared language and media, has been compared to the European revolutions of 1848 and 1989.",
      "The name itself is questioned. Many in the region prefer terms such as the Arab uprisings, noting that “spring” implied a hopeful ending that mostly did not arrive, and that the movements included Amazigh, Kurdish and other non-Arab participants.",
    ],
    consequences: [
      "Tunisia adopted a democratic constitution in 2014, and the Tunisian National Dialogue Quartet received the 2015 Nobel Peace Prize; the country’s democratic institutions later came under renewed strain.",
      "In Egypt the elected president, Mohamed Morsi, was removed by the army in July 2013.",
      "Libya, Yemen and Syria descended into prolonged armed conflict, displacing millions of people and drawing in outside powers.",
      "Weapons and fighters leaving Libya contributed to instability across the Sahel, including the 2012 crisis in Mali.",
    ],
    disputed: [
      {
        claim: "The causes of the uprisings",
        note: "Scholars weigh the factors differently: economic grievance and food prices, political repression, demographic pressure, and the role of social media, which early accounts emphasised and later studies have tended to qualify.",
      },
      {
        claim: "The human cost",
        note: "No agreed total exists for deaths in the conflicts that followed. For Syria alone, United Nations estimates run to several hundred thousand, and figures for Libya and Yemen vary widely by source and by whether indirect deaths are counted.",
      },
    ],
    related: ["iranian-revolution", "fall-of-the-berlin-wall", "september-11-attacks"],
    references: [
      {
        title: "Arab Spring",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Arab-Spring",
        kind: "reference",
      },
      {
        title: "The Nobel Peace Prize 2015: National Dialogue Quartet",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/peace/2015/summary/",
        kind: "institution",
      },
      {
        title: "Security Council Approves ‘No-Fly Zone’ over Libya (SC/10200, 17 March 2011)",
        publisher: "United Nations",
        url: "https://press.un.org/en/2011/sc10200.doc.htm",
        kind: "primary",
      },
    ],
  },
  {
    slug: "south-sudan-independence",
    title: "South Sudan’s Independence",
    date: "2011-07-09",
    location: "Juba, South Sudan",
    region: "africa",
    categories: ["politics", "conflicts", "african-history"],
    summary:
      "On 9 July 2011 South Sudan became the world’s newest state after its people voted overwhelmingly to separate from Sudan, ending one of Africa’s longest wars.",
    background: [
      "Sudan, the largest country in Africa at independence in 1956, joined a mainly Arabic-speaking, Muslim north to a south that was ethnically diverse and largely Christian or followers of African religions. Under British rule the two had been administered separately, and southerners had little share of power in Khartoum.",
      "Two civil wars followed, from 1955 to 1972 and from 1983 to 2005. The second, fought between the government and the Sudan People’s Liberation Movement led by John Garang, is estimated to have cost around two million lives through fighting, famine and disease. It ended with the Comprehensive Peace Agreement, signed in Kenya on 9 January 2005, which promised the south a referendum. Garang died in a helicopter crash that July and was succeeded by Salva Kiir.",
    ],
    whatHappened: [
      "The referendum was held from 9 to 15 January 2011. According to the official results, 98.83 per cent of voters chose independence, and the government of Sudan accepted the outcome.",
      "At a ceremony in Juba on 9 July 2011 the flag of Sudan was lowered and that of the Republic of South Sudan raised before tens of thousands of people and visiting heads of state, among them Sudan’s president, Omar al-Bashir. Salva Kiir was sworn in as president. On 14 July the new country was admitted as the 193rd member of the United Nations, and it joined the African Union soon afterwards.",
    ],
    whyItMattered: [
      "The secession was a rare exception to the principle, upheld by African states since the founding of the Organisation of African Unity in 1963, that colonial borders should not be redrawn. It was generally welcomed as the negotiated end of a war that had lasted most of half a century.",
      "The years since are often cited as a caution about how much statehood alone can settle. South Sudan began with little infrastructure, an economy dependent on oil exported through Sudan’s pipelines, and a ruling movement divided along personal and ethnic lines.",
    ],
    consequences: [
      "In December 2013 fighting broke out between forces loyal to President Kiir and those of his former deputy, Riek Machar, beginning a civil war marked by atrocities against civilians.",
      "Peace agreements were signed in 2015 and again in 2018, the latter leading to a unity government in 2020; implementation has been slow.",
      "Millions of South Sudanese were displaced inside the country or as refugees in Uganda, Sudan, Ethiopia and Kenya.",
      "Disputes with Sudan over oil revenues, the border and the Abyei area were left unresolved at independence.",
    ],
    disputed: [
      {
        claim: "Deaths in the civil war that began in 2013",
        note: "There is no official count. A 2018 study by the London School of Hygiene and Tropical Medicine estimated nearly 400,000 excess deaths between 2013 and 2018, about half from violence; earlier figures in circulation were far lower, and all estimates rest on incomplete data.",
      },
      {
        claim: "Deaths in the 1983–2005 war",
        note: "The widely quoted figure of about two million is an estimate that includes deaths from famine and disease; it cannot be verified precisely.",
      },
    ],
    related: ["founding-of-the-oau", "founding-of-the-african-union", "year-of-africa-1960", "arab-spring"],
    references: [
      {
        title: "South Sudan becomes world’s newest country (9 July 2011)",
        publisher: "UN News",
        url: "https://news.un.org/en/story/2011/07/381552",
        kind: "institution",
      },
      {
        title: "United Nations Mission in South Sudan (UNMISS)",
        publisher: "United Nations Peacekeeping",
        url: "https://peacekeeping.un.org/en/mission/unmiss",
        kind: "institution",
      },
      {
        title: "South Sudan",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/South-Sudan",
        kind: "reference",
      },
    ],
  },
  {
    slug: "discovery-of-the-higgs-boson",
    title: "The Discovery of the Higgs Boson",
    date: "2012-07-04",
    location: "CERN, near Geneva, Switzerland",
    region: "europe",
    categories: ["science"],
    summary:
      "On 4 July 2012 two experiments at CERN’s Large Hadron Collider announced a new particle consistent with the Higgs boson, confirming a theory proposed almost half a century earlier.",
    background: [
      "By the 1960s physicists had a puzzle. Their best theories of the fundamental forces worked only if the particles that carry them had no mass, yet some plainly did. In 1964 three groups working independently, Robert Brout and François Englert in Brussels, Peter Higgs in Edinburgh, and Gerald Guralnik, Carl Hagen and Tom Kibble in London, proposed a solution: an invisible field filling all of space, which gives mass to particles that interact with it.",
      "Higgs pointed out that the field implied a new particle. It became the last missing piece of the Standard Model of particle physics, and finding it required a machine of great power. CERN’s Large Hadron Collider, a ring 27 kilometres round beneath the French–Swiss border, began colliding protons at record energies in 2010.",
    ],
    whatHappened: [
      "Two large detectors on the collider, ATLAS and CMS, each run by a collaboration of about 3,000 scientists from dozens of countries, searched independently through the debris of many trillions of proton collisions. A Higgs boson, if produced, would decay almost instantly, and could be recognised only statistically from the particles it left behind.",
      "On 4 July 2012, in a seminar at CERN relayed to a physics conference in Melbourne, the two teams presented their results. Both had observed a new particle with a mass of about 125 gigaelectronvolts, roughly 133 times the mass of a proton, each at the five-sigma level of certainty that physicists require to claim a discovery. Peter Higgs and François Englert were in the audience.",
      "Further measurements showed that the particle behaved as the theory predicted. In October 2013 Englert and Higgs shared the Nobel Prize in Physics; Brout had died in 2011.",
    ],
    whyItMattered: [
      "The discovery is regarded as the completion of the Standard Model, the theory that describes every known elementary particle and three of the four fundamental forces. It confirmed that a mechanism worked out on paper in 1964 describes how nature behaves.",
      "Physicists also stress what it left open. The Standard Model does not account for gravity, dark matter or the predominance of matter over antimatter, and the collider has not so far revealed the new particles that many theorists expected alongside the Higgs.",
    ],
    consequences: [
      "The Large Hadron Collider was upgraded to higher energy and intensity, and measuring the Higgs boson’s properties became a central programme of particle physics.",
      "The search demonstrated a model of scientific collaboration involving thousands of researchers and a worldwide computing grid.",
      "Plans for successor machines, in Europe and in China, are framed largely around studying the Higgs boson in more detail.",
    ],
    related: ["invention-of-the-world-wide-web", "detection-of-gravitational-waves", "james-webb-space-telescope-launch"],
    references: [
      {
        title: "The Higgs boson",
        publisher: "CERN",
        url: "https://home.cern/science/physics/higgs-boson",
        kind: "institution",
      },
      {
        title: "The Nobel Prize in Physics 2013",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/physics/2013/summary/",
        kind: "institution",
      },
      {
        title: "Higgs boson",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/science/Higgs-boson",
        kind: "reference",
      },
    ],
  },
  {
    slug: "west-africa-ebola-epidemic",
    title: "The West African Ebola Epidemic",
    date: "2014",
    endDate: "2016",
    location: "Guinea, Liberia and Sierra Leone",
    region: "africa",
    categories: ["medicine", "science", "african-history"],
    summary:
      "The largest Ebola outbreak in history spread through Guinea, Liberia and Sierra Leone between 2014 and 2016, with more than 28,600 reported cases and 11,300 deaths.",
    background: [
      "Ebola virus disease was first identified in 1976 near the Ebola River in what is now the Democratic Republic of the Congo. Earlier outbreaks, all in Central and East Africa, had been severe but contained, mostly in remote areas and never involving more than a few hundred cases.",
      "The virus had not been recognised in West Africa. Guinea, Liberia and Sierra Leone were among the poorest countries in the world, the latter two still rebuilding health services after civil wars, with very few doctors for their populations and porous borders between closely connected communities.",
    ],
    whatHappened: [
      "The outbreak is traced to a young child who fell ill in the village of Meliandou in south-eastern Guinea in December 2013. The disease spread unrecognised for three months before the World Health Organization confirmed Ebola in March 2014. By then it had reached Liberia, and soon afterwards Sierra Leone.",
      "For the first time Ebola took hold in crowded capital cities: Conakry, Monrovia and Freetown. Treatment centres were overwhelmed in the middle of 2014, and health workers, short of protective equipment, were infected in large numbers; more than 500 died. WHO declared an international public health emergency on 8 August 2014, a response later judged, including by its own review, to have come too late.",
      "A traveller carried the virus to Lagos in July 2014. Staff at the hospital where he was treated, led by Dr Ameyo Stella Adadevoh, kept him isolated; she and several colleagues died of the disease. Rapid tracing of contacts limited Nigeria’s outbreak to 20 cases, and WHO declared the country free of Ebola on 20 October. International help, including military medical teams, arrived at scale from late 2014, and cases fell through 2015. WHO ended the emergency on 29 March 2016.",
    ],
    whyItMattered: [
      "The epidemic is widely read as an exposure of how unprepared the world was for a fast-moving outbreak, and of the dangers of weak health systems anywhere. Reviews faulted WHO’s slow response and led to reforms of its emergency programme.",
      "Analysts also emphasise the part played by local action. Community-led changes to burial practices and care for the sick, and the work of West African health workers and contact tracers, are credited with turning the epidemic as much as the international deployment.",
    ],
    consequences: [
      "A vaccine tested in Guinea in 2015 proved highly protective and was licensed in 2019; it has since been used in outbreaks in the Democratic Republic of the Congo.",
      "The three countries suffered lasting damage to routine health care, schooling and their economies, and thousands of children lost parents.",
      "The African Union established the Africa Centres for Disease Control and Prevention, launched in 2017.",
      "Lessons from the outbreak informed, with uneven results, the response to COVID-19.",
    ],
    disputed: [
      {
        claim: "The true number of cases and deaths",
        note: "WHO recorded about 28,600 cases and 11,300 deaths in the three countries. WHO and other health agencies have said these figures understate the real toll, because many people died at home or were buried without being tested, particularly at the height of the outbreak in 2014.",
      },
    ],
    related: ["identification-of-hiv-aids", "eradication-of-smallpox", "covid-19-pandemic", "founding-of-the-african-union"],
    people: ["ellen-johnson-sirleaf"],
    references: [
      {
        title: "Ebola outbreak 2014–2016 – West Africa",
        publisher: "World Health Organization",
        url: "https://www.who.int/emergencies/situations/ebola-outbreak-2014-2016-West-Africa",
        kind: "institution",
      },
      {
        title: "WHO declares end of Ebola outbreak in Nigeria (20 October 2014)",
        publisher: "World Health Organization",
        url: "https://www.who.int/news/item/20-10-2014-who-declares-end-of-ebola-outbreak-in-nigeria",
        kind: "primary",
      },
      {
        title: "Ebola outbreak of 2014–16",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Ebola-outbreak-of-2014",
        kind: "reference",
      },
    ],
  },
  {
    slug: "chibok-schoolgirls-kidnapping",
    title: "The Chibok Schoolgirls Kidnapping",
    date: "2014-04-14",
    location: "Chibok, Borno State, Nigeria",
    region: "africa",
    categories: ["conflicts", "politics", "african-history"],
    nigeria: true,
    summary:
      "On the night of 14 April 2014 Boko Haram fighters abducted 276 girls from a school in Chibok, north-eastern Nigeria, prompting the worldwide #BringBackOurGirls campaign.",
    background: [
      "Boko Haram emerged in Maiduguri, the capital of Borno State, in the early 2000s as a sect around the preacher Mohammed Yusuf, rejecting secular government and Western-style schooling. After a 2009 uprising in which Yusuf was killed in police custody, it returned under Abubakar Shekau as an armed insurgency, bombing churches, mosques, markets and government buildings.",
      "Schools were a deliberate target. In May 2013 the federal government declared a state of emergency in Borno, Yobe and Adamawa states, and many schools in the region closed. The Government Girls Secondary School in Chibok, a largely Christian town in southern Borno, had reopened so that final-year students could sit their examinations.",
    ],
    whatHappened: [
      "Late on 14 April 2014 armed men arrived in Chibok, overpowered the few guards and entered the school’s dormitories. They loaded the girls on to lorries and drove towards the Sambisa forest. In all 276 students were taken; 57 escaped in the first hours and days, many by jumping from the vehicles.",
      "Parents, some of whom went into the forest themselves, accused the authorities of a slow and confused response. Protests that began in Abuja under the slogan Bring Back Our Girls spread through social media around the world in early May. In a video released that month Shekau claimed responsibility. In July the Pakistani education campaigner Malala Yousafzai travelled to Abuja to meet some of the parents and President Goodluck Jonathan.",
      "The first of the missing was found in May 2016. Twenty-one were freed in October 2016 and a further 82 in May 2017, after negotiations in which the Swiss government and the International Committee of the Red Cross acted as intermediaries. Others escaped or were found in later years. A decade after the abduction more than 80 remained unaccounted for.",
    ],
    whyItMattered: [
      "The kidnapping drew global attention to an insurgency that had already killed thousands, and it is widely thought to have damaged the standing of President Goodluck Jonathan’s government before the 2015 election. The Bring Back Our Girls movement, led in Nigeria largely by women, became a model of sustained civic pressure.",
      "Chibok was not unique. Human rights groups have documented the abduction of many hundreds of other women, girls and boys by Boko Haram, most of whom never received comparable attention, and mass school kidnappings by other armed groups later spread across northern Nigeria.",
    ],
    consequences: [
      "School attendance, especially of girls, fell further in parts of north-eastern Nigeria, already among the lowest in the country.",
      "In February 2018 a Boko Haram faction seized 110 girls from a school in Dapchi, Yobe State; most were returned within weeks.",
      "Many of the women who came back have faced stigma, interrupted education and the difficulty of returning with children born in captivity.",
      "The insurgency and the military campaign against it displaced more than two million people around the Lake Chad basin.",
    ],
    disputed: [
      {
        claim: "The terms of the releases",
        note: "The Nigerian government confirmed that detained Boko Haram members were exchanged for the 82 students freed in 2017. Reports that a large ransom was also paid have been made by journalists and denied or left unconfirmed by officials.",
      },
      {
        claim: "The number still missing",
        note: "Counts differ slightly between the government, parents’ associations and campaign groups, and some of the women are believed to have died in captivity. Figures given around the tenth anniversary ranged from the low 80s to the low 90s.",
      },
    ],
    related: ["nigeria-2015-election", "nigeria-return-to-democracy", "end-sars-protests"],
    people: ["malala-yousafzai"],
    references: [
      {
        title: "“Those Terrible Weeks in Their Camp”: Boko Haram Violence against Women and Girls in Northeast Nigeria",
        publisher: "Human Rights Watch",
        url: "https://www.hrw.org/report/2014/10/27/those-terrible-weeks-their-camp/boko-haram-violence-against-women-and-girls",
        kind: "institution",
      },
      {
        title: "Nigeria: Nine years after Chibok girls’ abducted, authorities failing to protect children",
        publisher: "Amnesty International",
        url: "https://www.amnesty.org/en/latest/news/2023/04/nine-years-after-chibok-girls-abducted/",
        kind: "institution",
      },
      {
        title: "Boko Haram",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Boko-Haram",
        kind: "reference",
      },
    ],
  },
  {
    slug: "nigeria-2015-election",
    title: "Nigeria’s 2015 Election: A Peaceful Transfer of Power",
    date: "2015-03-28",
    location: "Nigeria",
    region: "africa",
    categories: ["politics", "african-history"],
    nigeria: true,
    summary:
      "In March 2015 Muhammadu Buhari defeated President Goodluck Jonathan, the first time a sitting Nigerian president lost an election. Jonathan conceded before the final tally.",
    background: [
      "The People’s Democratic Party had held the presidency since the return to civilian rule in 1999, winning four consecutive elections, several of them criticised by observers. The 2011 vote, though judged an improvement, was followed by riots in northern cities in which some 800 people were killed.",
      "In 2013 the main opposition parties merged to form the All Progressives Congress, giving the PDP a single national challenger for the first time. Its candidate was Muhammadu Buhari, a former general who had ruled as military head of state from 1983 to 1985 and had lost three previous presidential elections. The campaign was dominated by the Boko Haram insurgency, corruption and a falling oil price.",
    ],
    whatHappened: [
      "The election, due on 14 February, was postponed for six weeks on security grounds. Voting took place on 28 March 2015 and continued into the next day in places where new electronic card readers, introduced to verify voters’ biometric identity cards, had failed.",
      "As results from the states were announced in Abuja by the chairman of the electoral commission, Attahiru Jega, Buhari’s lead became clear. On the afternoon of 31 March, before the final declaration, Jonathan telephoned Buhari to congratulate him. The official result gave Buhari 15,424,921 votes to Jonathan’s 12,853,162.",
      "Buhari was sworn in on 29 May 2015 in Abuja. It was the first transfer of power from one party to another through the ballot box in Nigeria’s history.",
    ],
    whyItMattered: [
      "Many Nigerians and outside observers had feared that a close result would bring violence on the scale of 2011 or worse. Jonathan’s early concession is widely credited with averting it, and the election is often described as a turning point for democracy in Africa’s most populous country.",
      "Scholars add qualifications. The vote showed that incumbents could be removed and that technology could curb some forms of rigging, but turnout was under half of registered voters, and later elections were again marked by logistical failures, disputes and court challenges.",
    ],
    consequences: [
      "The card reader and permanent voter card became fixtures of Nigerian elections and were followed by further electronic systems.",
      "Buhari was re-elected in 2019 and served until 2023.",
      "The PDP, in opposition for the first time, lost its position as the dominant national party.",
      "Jonathan’s concession became a reference point invoked in later disputed elections in Nigeria and elsewhere in West Africa.",
    ],
    related: ["nigeria-return-to-democracy", "june-12-1993-election", "chibok-schoolgirls-kidnapping", "end-sars-protests"],
    references: [
      {
        title: "Nigeria National Elections, March 28, 2015: Election Observation Report",
        publisher: "International Republican Institute",
        url: "https://www.iri.org/wp-content/uploads/2022/01/2015-Nigeria-Election-Observation-Report-.pdf",
        kind: "institution",
      },
      {
        title: "Nigeria’s 2015 Elections: A Critical Vote for Democracy in Africa",
        publisher: "International Foundation for Electoral Systems",
        url: "https://www.ifes.org/news/nigerias-2015-elections-critical-vote-democracy-africa",
        kind: "institution",
      },
      {
        title: "Nigeria: Return to civilian rule",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Nigeria/Return-to-civilian-rule",
        kind: "reference",
      },
    ],
  },
  {
    slug: "detection-of-gravitational-waves",
    title: "The First Detection of Gravitational Waves",
    date: "2015-09-14",
    location: "Hanford, Washington, and Livingston, Louisiana, United States",
    region: "americas",
    categories: ["science", "space"],
    summary:
      "On 14 September 2015 the LIGO observatories recorded ripples in space-time from two colliding black holes, confirming a prediction Einstein had made a century earlier.",
    background: [
      "In 1916 Albert Einstein showed that his general theory of relativity implied the existence of gravitational waves: disturbances in the fabric of space and time that travel outwards at the speed of light from violent events. He doubted they could ever be detected, because the effect on Earth would be almost unimaginably small.",
      "Indirect evidence came in the 1970s from a pair of orbiting neutron stars whose orbit was shrinking at exactly the rate the theory predicted. To detect the waves directly, physicists in the United States, led by Rainer Weiss, Kip Thorne and Ronald Drever, proposed the Laser Interferometer Gravitational-Wave Observatory: two L-shaped instruments with arms four kilometres long, 3,000 kilometres apart, in which laser beams measure minute changes in length.",
    ],
    whatHappened: [
      "LIGO ran from 2002 to 2010 without a detection and was then rebuilt with greater sensitivity. At 09.50 Universal Time on 14 September 2015, days before the upgraded instruments were due to begin their first formal observing run, both recorded the same signal, seven milliseconds apart: a rising tone lasting about a fifth of a second.",
      "Analysis showed that it came from two black holes, about 36 and 29 times the mass of the Sun, spiralling together and merging some 1.3 billion light years away. Roughly three solar masses were converted into gravitational-wave energy in the final instant. The instruments had registered a change in arm length far smaller than the width of a proton.",
      "After months of checking, the LIGO Scientific Collaboration, with more than a thousand members in many countries, and the European Virgo collaboration announced the result on 11 February 2016.",
    ],
    whyItMattered: [
      "The detection is regarded as one of the major experimental achievements of modern physics. It confirmed the last untested prediction of general relativity, gave the first direct evidence that pairs of black holes exist and merge, and did so with a measurement of extraordinary delicacy.",
      "It is also described as opening a new kind of astronomy. Until 2015 almost everything known about the universe had come from light and other electromagnetic radiation; gravitational waves carry information from events that emit none.",
    ],
    consequences: [
      "Weiss, Thorne and Barry Barish received the 2017 Nobel Prize in Physics.",
      "In August 2017 LIGO and Virgo detected the merger of two neutron stars, which telescopes then observed across the spectrum, showing that such collisions forge heavy elements including gold.",
      "Detectors in Italy and Japan joined the network, and hundreds of candidate events have since been recorded.",
    ],
    related: ["discovery-of-the-higgs-boson", "hubble-space-telescope-launch", "james-webb-space-telescope-launch"],
    people: ["albert-einstein"],
    references: [
      {
        title: "Gravitational Waves Detected 100 Years After Einstein’s Prediction (11 February 2016)",
        publisher: "LIGO Laboratory, Caltech",
        url: "https://www.ligo.caltech.edu/news/ligo20160211",
        kind: "university",
      },
      {
        title: "Observation of Gravitational Waves from a Binary Black Hole Merger",
        publisher: "Physical Review Letters",
        url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.061102",
        kind: "journal",
      },
      {
        title: "The Nobel Prize in Physics 2017",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/physics/2017/summary/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "paris-agreement",
    title: "The Paris Climate Agreement",
    date: "2015-12-12",
    location: "Le Bourget, near Paris, France",
    region: "global",
    categories: ["politics", "science"],
    summary:
      "On 12 December 2015 nearly every country in the world adopted the Paris Agreement, committing to hold global warming well below 2°C and to pursue a limit of 1.5°C.",
    background: [
      "Governments had accepted the need to act on climate change in the United Nations Framework Convention of 1992. The Kyoto Protocol of 1997 set binding emission targets, but only for industrialised countries; the United States never ratified it, and fast-growing emitters such as China and India had no obligations under it.",
      "An attempt to agree a successor at Copenhagen in 2009 ended in acrimony. Negotiators then changed approach: instead of dividing a global target among countries from above, each state would be asked to put forward its own national plan.",
    ],
    whatHappened: [
      "The twenty-first conference of the parties to the climate convention met at Le Bourget from 30 November 2015 under the presidency of the French foreign minister, Laurent Fabius. After two weeks of negotiation the text was adopted by consensus on the evening of 12 December by 196 parties.",
      "The agreement set the aim of holding the rise in global average temperature to well below 2°C above pre-industrial levels and pursuing efforts to limit it to 1.5°C, the lower figure having been pressed by small island states and many African countries. Every party must submit a national climate plan and strengthen it every five years. Richer countries reaffirmed a pledge to mobilise US$100 billion a year in climate finance for poorer ones.",
      "The agreement opened for signature in New York on 22 April 2016 and entered into force on 4 November 2016, far sooner than most treaties of its kind.",
    ],
    whyItMattered: [
      "Paris is generally seen as the first climate accord to bind rich and poor countries alike within a single framework, and as having established 1.5°C and net-zero emissions as the reference points for governments, companies and courts.",
      "Its critics point to what it lacks. National targets are voluntary and there is no penalty for missing them; the plans submitted so far, taken together, fall well short of the temperature goals, and climate finance for developing countries has repeatedly lagged behind what was promised.",
    ],
    consequences: [
      "Most major economies have since adopted net-zero targets, and investment in solar, wind and battery technology has grown rapidly.",
      "The United States withdrew in 2020, rejoined in 2021 and in January 2025 again gave notice of withdrawal.",
      "The first global stocktake under the agreement, concluded in Dubai in 2023, called for a transition away from fossil fuels in energy systems.",
      "The World Meteorological Organization reported that 2024 was the first calendar year in which the global average temperature was more than 1.5°C above the pre-industrial level; the Paris limit refers to a long-term average rather than a single year.",
    ],
    related: ["founding-of-the-united-nations", "oil-crisis-1973", "chernobyl-disaster"],
    references: [
      {
        title: "The Paris Agreement",
        publisher: "United Nations Framework Convention on Climate Change",
        url: "https://unfccc.int/process-and-meetings/the-paris-agreement",
        kind: "institution",
      },
      {
        title: "The Paris Agreement",
        publisher: "United Nations",
        url: "https://www.un.org/en/climatechange/paris-agreement",
        kind: "institution",
      },
      {
        title: "Paris Agreement",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Paris-Agreement-2015",
        kind: "reference",
      },
    ],
  },
  {
    slug: "alphago-defeats-lee-sedol",
    title: "AlphaGo Defeats Lee Sedol",
    date: "2016-03",
    location: "Seoul, South Korea",
    region: "asia",
    categories: ["technology", "science", "culture"],
    summary:
      "In March 2016 the computer program AlphaGo beat Lee Sedol, one of the world’s leading Go players, by four games to one, a result many experts had thought a decade away.",
    background: [
      "Go, played for more than 2,500 years in East Asia, is contested with black and white stones on a grid of 19 by 19 lines. Its rules are simple, but the number of possible positions is vastly greater than in chess, and strong players speak of judging a position by intuition rather than calculation. When IBM’s Deep Blue beat the world chess champion Garry Kasparov in 1997, the best Go programs still played at an amateur level.",
      "DeepMind, a London company founded in 2010 and bought by Google in 2014, took a different approach. Its program AlphaGo combined deep neural networks, trained first on millions of moves from human games and then by playing against itself, with a search method for looking ahead. In October 2015 it beat the European champion Fan Hui five games to nil, a result published in Nature in January 2016.",
    ],
    whatHappened: [
      "The match against Lee Sedol, a South Korean professional of the highest rank with eighteen international titles, was played in a Seoul hotel between 9 and 15 March 2016 for a prize of US$1 million. Lee had predicted a comfortable victory. AlphaGo won the first three games.",
      "In the second game the program’s 37th move, a play on the fifth line that professional commentators at first took for a mistake, proved decisive and was later much studied. In the fourth game Lee replied with his own unexpected move, the 78th, which threw the program into confusion and gave him his single win.",
      "AlphaGo took the fifth game to win the match 4–1. The games were followed live by a very large audience, above all in South Korea, China and Japan. The Korea Baduk Association awarded the program an honorary ninth-dan rank.",
    ],
    whyItMattered: [
      "The match is widely regarded as the moment at which the power of machine learning became evident to the general public and to governments. It showed that a system which learned from data and practice, rather than following rules written by experts, could surpass the best human performance in a field long thought to require intuition.",
      "It also changed the game. Professionals adopted moves and openings first played by the program, and many have described AI as having widened rather than closed the study of Go, though Lee Sedol cited the strength of such programs when he retired in 2019.",
    ],
    consequences: [
      "Later versions, AlphaGo Zero and AlphaZero, learned entirely from self-play without human games and were stronger still.",
      "DeepMind applied related methods to predicting the structure of proteins; its AlphaFold work was recognised in the 2024 Nobel Prize in Chemistry.",
      "The result spurred investment in artificial intelligence worldwide, and China published a national AI development plan the following year.",
    ],
    related: ["launch-of-chatgpt", "ibm-pc-launch"],
    techCategory: "artificial-intelligence",
    references: [
      {
        title: "Mastering the game of Go with deep neural networks and tree search",
        publisher: "Nature",
        url: "https://www.nature.com/articles/nature16961",
        kind: "journal",
      },
      {
        title: "AlphaGo",
        publisher: "Google DeepMind",
        url: "https://deepmind.google/research/breakthroughs/alphago/",
        kind: "primary",
      },
      {
        title: "The Nobel Prize in Chemistry 2024",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "afcfta-agreement",
    title: "The African Continental Free Trade Area",
    date: "2018-03-21",
    location: "Kigali, Rwanda",
    region: "africa",
    categories: ["economics", "politics", "african-history"],
    summary:
      "On 21 March 2018 in Kigali, 44 African states signed an agreement to create a single continental market, the largest free trade area in the world by number of member countries.",
    background: [
      "The borders drawn by colonial powers left Africa with dozens of small national markets, and transport networks built to carry raw materials to the coast rather than goods between neighbours. Only around 15 per cent of African countries’ trade is with one another, far less than in Europe or Asia.",
      "Economic union had been an aim since the founding of the Organisation of African Unity, and the 1991 Abuja Treaty set out a path towards an African Economic Community by way of regional blocs such as ECOWAS, the East African Community and SADC. In 2012 African Union leaders resolved to establish a continental free trade area, and negotiations opened in 2015.",
    ],
    whatHappened: [
      "At an extraordinary African Union summit in Kigali on 21 March 2018, hosted by Rwanda’s president, Paul Kagame, 44 of the Union’s 55 members signed the agreement establishing the African Continental Free Trade Area. Nigeria and South Africa, the two largest economies, were not among them; South Africa signed that July.",
      "The agreement entered into force on 30 May 2019 after the required 22 ratifications. Nigeria, whose government had held back while consulting manufacturers and trade unions worried about competition, signed at a summit in Niamey on 7 July 2019, leaving Eritrea as the only member outside. A secretariat was established in Accra, Ghana.",
      "Trading under the agreement formally began on 1 January 2021, six months late because of the COVID-19 pandemic. Members undertook to remove tariffs on 90 per cent of goods over a period of years, with protocols on services, investment, competition and digital trade to follow.",
    ],
    whyItMattered: [
      "Supporters present the agreement as the most significant step towards African economic integration since independence, and as a means of building industries that add value at home rather than exporting unprocessed commodities. A World Bank study in 2020 estimated that full implementation could lift 30 million people out of extreme poverty by 2035.",
      "Most economists caution that tariffs are the smaller obstacle. Poor roads and ports, delays at borders, currency controls and rules of origin still under negotiation limit trade more than duties do, and such projections depend on reforms that go well beyond the signing of a treaty.",
    ],
    consequences: [
      "A Guided Trade Initiative began in 2022 with a small group of countries exchanging selected goods under the new rules.",
      "A Pan-African Payment and Settlement System was introduced to allow cross-border payments in local currencies.",
      "The agreement gave African states a common framework for negotiating with outside trading partners.",
      "Progress on the ground has been gradual, and much intra-African trade still moves under older regional arrangements.",
    ],
    related: ["founding-of-the-oau", "founding-of-the-african-union", "launch-of-m-pesa"],
    people: ["kwame-nkrumah"],
    references: [
      {
        title: "About the AfCFTA",
        publisher: "African Continental Free Trade Area Secretariat",
        url: "https://au-afcfta.org/about/",
        kind: "institution",
      },
      {
        title: "African Continental Free Trade Area",
        publisher: "African Union",
        url: "https://au.int/en/african-continental-free-trade-area",
        kind: "institution",
      },
      {
        title: "Trade Pact Could Boost Africa’s Income by $450 Billion, Study Finds (27 July 2020)",
        publisher: "World Bank",
        url: "https://www.worldbank.org/en/news/press-release/2020/07/27/african-continental-free-trade-area",
        kind: "institution",
      },
    ],
  },
  {
    slug: "covid-19-pandemic",
    title: "The COVID-19 Pandemic",
    date: "2020-03-11",
    location: "Worldwide; first identified in Wuhan, China",
    region: "global",
    categories: ["medicine", "science", "economics", "politics"],
    summary:
      "On 11 March 2020 the World Health Organization declared COVID-19 a pandemic. The disease killed millions, closed borders and schools, and prompted the fastest vaccine development in history.",
    background: [
      "Coronaviruses had caused two serious outbreaks earlier in the century: SARS in 2002–03 and MERS from 2012. Public health agencies had long warned that a new respiratory virus could spread worldwide, and the West African Ebola epidemic of 2014–16 had exposed how thin preparations were.",
      "In late December 2019 doctors in Wuhan, a city of eleven million in central China, reported a cluster of patients with pneumonia of unknown cause. Chinese scientists identified a new coronavirus, later named SARS-CoV-2, and its genetic sequence was shared publicly in January 2020. On 30 January WHO declared a public health emergency of international concern.",
    ],
    whatHappened: [
      "The virus travelled with international passengers faster than it could be traced. Wuhan was sealed off on 23 January; by late February there were large outbreaks in Iran, Italy and South Korea. Nigeria confirmed the first case in sub-Saharan Africa, a traveller from Italy, on 27 February. On 11 March 2020, with cases in well over 100 countries, WHO’s director-general, Tedros Adhanom Ghebreyesus, characterised the outbreak as a pandemic.",
      "Governments responded with measures not seen in peacetime: stay-at-home orders, closed borders, shuttered businesses. At the peak in 2020 school closures affected more than 1.5 billion learners, and the world economy contracted by about 3 per cent that year. Hospitals in many countries were overwhelmed in successive waves as new variants emerged.",
      "Vaccines were developed and tested within a year, among the first of them two that used messenger RNA technology, and mass vaccination campaigns began in December 2020. Distribution was sharply unequal: at the end of 2021 fewer than one in ten people in Africa had been fully vaccinated. WHO declared the end of the global emergency on 5 May 2023.",
    ],
    whyItMattered: [
      "The pandemic was the most severe global health crisis since the influenza of 1918, and the first to unfold in a world connected by mass air travel and the internet. It is widely seen as having accelerated changes already under way, among them remote work, online commerce and digital payments, and as having deepened inequalities within and between countries.",
      "Assessments of the response remain unsettled. Researchers continue to debate which restrictions were effective and at what cost to education, livelihoods and mental health, while the hoarding of vaccines by wealthy states is frequently cited as a failure of international cooperation.",
    ],
    consequences: [
      "The scientists behind the messenger RNA vaccine technology, Katalin Karikó and Drew Weissman, received the 2023 Nobel Prize in Physiology or Medicine.",
      "African governments and the African Union began efforts to manufacture vaccines on the continent, which had imported almost all of its supply.",
      "Disrupted schooling, delayed medical care and public debt left long-lasting effects, particularly in poorer countries.",
      "WHO member states adopted a pandemic agreement in May 2025 intended to improve preparedness and the sharing of vaccines and treatments.",
    ],
    disputed: [
      {
        claim: "The origin of the virus",
        note: "The origin of SARS-CoV-2 has not been established. Many scientists consider a natural spillover from animals, possibly connected with a market in Wuhan, the most likely explanation; others, including some government agencies, regard an accident linked to laboratory research in the city as plausible. WHO’s advisory group has said that all hypotheses remain open and that key data have not been made available.",
      },
      {
        claim: "The number of deaths",
        note: "Countries reported about seven million COVID-19 deaths to WHO. Because of limited testing and incomplete death registration, the true figure is much higher: WHO estimated 14.9 million excess deaths for 2020 and 2021 alone (range 13.3 to 16.6 million), and other statistical models give still larger totals. Some governments have contested the estimates for their own countries.",
      },
    ],
    related: ["influenza-pandemic-1918", "west-africa-ebola-epidemic", "identification-of-hiv-aids", "end-sars-protests"],
    references: [
      {
        title: "WHO Director-General’s opening remarks at the media briefing on COVID-19, 11 March 2020",
        publisher: "World Health Organization",
        url: "https://www.who.int/news/item/11-03-2020-who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020",
        kind: "primary",
      },
      {
        title: "Timeline: WHO’s COVID-19 response",
        publisher: "World Health Organization",
        url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/interactive-timeline",
        kind: "institution",
      },
      {
        title: "14.9 million excess deaths associated with the COVID-19 pandemic in 2020 and 2021",
        publisher: "World Health Organization",
        url: "https://www.who.int/news/item/05-05-2022-14.9-million-excess-deaths-were-associated-with-the-covid-19-pandemic-in-2020-and-2021",
        kind: "institution",
      },
      {
        title: "The Nobel Prize in Physiology or Medicine 2023",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/medicine/2023/summary/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "end-sars-protests",
    title: "The #EndSARS Protests",
    date: "2020-10",
    location: "Lagos, Abuja and other cities, Nigeria",
    region: "africa",
    categories: ["politics", "african-history"],
    nigeria: true,
    summary:
      "In October 2020 young Nigerians filled the streets to demand an end to a police unit accused of torture and killings. The protests ended after soldiers opened fire at the Lekki toll gate in Lagos.",
    background: [
      "The Special Anti-Robbery Squad was formed in the Nigeria Police Force in the early 1990s to combat armed robbery. Over time its plain-clothes officers became known for stopping young people, particularly those with laptops, smartphones or dreadlocks, and for extortion, unlawful detention, torture and killings documented by Amnesty International and Nigerian rights groups.",
      "The hashtag #EndSARS was first used in a campaign in 2017. The authorities announced reforms or restrictions on the unit several times in the following years, with little visible change.",
    ],
    whatHappened: [
      "On 3 October 2020 a video circulated that appeared to show SARS officers shooting a young man in Ughelli, Delta State. Within days protests had begun in Lagos and Abuja and spread to cities across the country and to the Nigerian diaspora. They had no formal leaders; volunteers raised money online for food, legal aid and medical care. On 11 October the Inspector General of Police announced that SARS was dissolved. Protesters, distrusting the announcement, continued with wider demands including prosecutions and compensation.",
      "On 20 October the Lagos State government declared a curfew. That evening soldiers arrived at the Lekki toll gate, where protesters were sitting on the road, waving flags and singing the national anthem, and opened fire. Parts of the scene were streamed live on social media.",
      "The shooting ended the mass protests. Days of rioting and looting followed in several cities, with police stations and public buildings burned. Amnesty International reported that at least 56 people died across the country during the weeks of protest, among them protesters, bystanders and police officers.",
    ],
    whyItMattered: [
      "The movement is widely regarded as the largest youth-led mobilisation in Nigeria in a generation, notable for its decentralised organisation, the prominence of women among its organisers and its use of digital tools for fundraising and coordination. Many observers read it as a protest against misgovernment in general, of which police abuse was the sharpest experience.",
      "Its results are debated. The unit was abolished and state panels heard hundreds of complaints, but few officers have been prosecuted. Commentators link the movement to the surge in voter registration among young Nigerians before the 2023 elections.",
    ],
    consequences: [
      "Judicial panels of inquiry were set up in most states; some awarded compensation to victims of police abuse.",
      "The Lagos panel’s report was submitted in November 2021, and the state government rejected its central findings in a white paper.",
      "In June 2021 the federal government suspended Twitter in Nigeria for seven months after a dispute with the platform.",
      "The anniversary of 20 October continues to be marked by memorials at the toll gate.",
    ],
    disputed: [
      {
        claim: "What happened at the Lekki toll gate on 20 October 2020",
        note: "Amnesty International concluded that soldiers and police killed at least 12 people at Lekki and at Alausa, another Lagos protest site. The army first denied that its troops were present, then said they had fired blank rounds into the air. The Lagos judicial panel found in November 2021 that soldiers had shot unarmed protesters, recorded nine deaths and described the event as a massacre. The Lagos State government’s white paper rejected that finding as unsupported by the evidence, and federal officials have maintained that no massacre took place. No definitive, agreed count of the dead exists.",
      },
    ],
    related: ["nigeria-return-to-democracy", "nigeria-2015-election", "chibok-schoolgirls-kidnapping", "covid-19-pandemic"],
    references: [
      {
        title: "Nigeria: Killing of #EndSARS protesters by the military must be investigated",
        publisher: "Amnesty International",
        url: "https://www.amnesty.org/en/latest/press-release/2020/10/killing-of-endsars-protesters-by-the-military-must-be-investigated/",
        kind: "institution",
      },
      {
        title: "Nigeria: No justice for victims of police brutality one year after #EndSARS protests",
        publisher: "Amnesty International",
        url: "https://www.amnesty.org/en/latest/news/2021/10/nigeria-no-justice-for-victims-of-police-brutality-one-year-after-endsars-protests/",
        kind: "institution",
      },
      {
        title: "Nigeria: A Year On, No Justice for #EndSARS Crackdown",
        publisher: "Human Rights Watch",
        url: "https://www.hrw.org/news/2021/10/19/nigeria-year-no-justice-endsars-crackdown",
        kind: "institution",
      },
    ],
  },
  {
    slug: "james-webb-space-telescope-launch",
    title: "The Launch of the James Webb Space Telescope",
    date: "2021-12-25",
    location: "Kourou, French Guiana",
    region: "americas",
    categories: ["space", "science", "technology"],
    summary:
      "Launched on 25 December 2021, the James Webb Space Telescope is the largest observatory ever sent into space, built to see the first galaxies and study the atmospheres of distant planets.",
    background: [
      "The Hubble Space Telescope, launched in 1990, showed that the deeper astronomers looked, the more galaxies they found. But light from the earliest galaxies has been stretched by the expansion of the universe into the infrared, beyond Hubble’s main range. Seeing it required a much larger mirror, kept extremely cold.",
      "Planning for such a telescope began in the 1990s as a partnership of NASA with the European and Canadian space agencies. It was named in 2002 after James Webb, who ran NASA during the Apollo years. The engineering proved far harder than expected: the launch slipped by more than a decade and the cost rose to about US$10 billion.",
    ],
    whatHappened: [
      "The telescope lifted off on a European Ariane 5 rocket from Kourou at 12.20 Universal Time on 25 December 2021. Too large to fit inside any rocket fairing, it was launched folded. Over the next two weeks it opened a five-layer sunshield the size of a tennis court and a primary mirror 6.5 metres across, made of eighteen gold-coated beryllium segments. Hundreds of separate mechanisms had to work, and all did.",
      "A month after launch it reached its station around a point 1.5 million kilometres from Earth, on the side away from the Sun, where the shield keeps the instruments at around 230 degrees below zero Celsius. Months of alignment followed.",
      "The first scientific images were released on 12 July 2022. They included a field of thousands of galaxies, some seen as they were more than 13 billion years ago, the Carina Nebula in unprecedented detail, and the chemical signature of water in the atmosphere of a planet orbiting another star.",
    ],
    whyItMattered: [
      "Webb is regarded as the scientific successor to Hubble and as one of the most complex machines ever flown. Astronomers describe its early results as already unsettling: galaxies in the young universe appear brighter and more developed than leading models had predicted.",
      "It has also turned the study of planets beyond the solar system from detection towards description, measuring the gases in their atmospheres, a step towards the long-term goal of identifying worlds that could support life.",
    ],
    consequences: [
      "The launch was so accurate that the telescope saved fuel, extending its expected working life to twenty years or more.",
      "Observing time is open to astronomers worldwide by competitive proposal, and its data become public.",
      "Its success strengthened the case for further large space observatories planned by NASA and its partners.",
    ],
    disputed: [
      {
        claim: "The telescope’s name",
        note: "Some astronomers petitioned NASA to rename the telescope, citing the dismissal of gay and lesbian federal employees during the period when James Webb held senior government posts. NASA reported in 2022 that its historical investigation had found no evidence that Webb led or was responsible for such dismissals and kept the name; critics have not accepted that conclusion.",
      },
    ],
    related: ["hubble-space-telescope-launch", "apollo-11-moon-landing", "detection-of-gravitational-waves"],
    references: [
      {
        title: "James Webb Space Telescope",
        publisher: "NASA",
        url: "https://science.nasa.gov/mission/webb/",
        kind: "institution",
      },
      {
        title: "Webb liftoff on Ariane 5 to unlock secrets of the Universe",
        publisher: "European Space Agency",
        url: "https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_liftoff_on_Ariane_5_to_unlock_secrets_of_the_Universe",
        kind: "institution",
      },
      {
        title: "Webb Space Telescope",
        publisher: "Space Telescope Science Institute",
        url: "https://webbtelescope.org/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "russian-invasion-of-ukraine",
    title: "The Russian Invasion of Ukraine",
    date: "2022-02-24",
    location: "Ukraine",
    region: "europe",
    categories: ["conflicts", "politics"],
    summary:
      "On 24 February 2022 Russia launched a full-scale invasion of Ukraine, beginning the largest war in Europe since 1945. The conflict is ongoing.",
    background: [
      "Ukraine became independent in 1991 on the dissolution of the Soviet Union, after more than 90 per cent of voters backed independence in a referendum. In 1994 it gave up the Soviet nuclear weapons on its territory in return for assurances of its sovereignty and borders from Russia, the United States and the United Kingdom.",
      "In early 2014, after mass protests in Kyiv led to the fall of President Viktor Yanukovych, Russia seized and annexed Crimea, and an armed conflict began in the eastern Donbas region between Ukrainian forces and Russian-backed separatists. Ceasefire agreements signed in Minsk were never fully carried out. From 2021 Russia massed troops on Ukraine’s borders while demanding that NATO rule out Ukrainian membership.",
    ],
    whatHappened: [
      "On 21 February 2022 Russia recognised two separatist entities in Donetsk and Luhansk as independent states. Before dawn on 24 February President Vladimir Putin announced what he termed a “special military operation”, and Russian forces attacked from the north, east and south with missile strikes on cities across the country.",
      "A Russian advance on Kyiv was halted, and by early April its forces had withdrawn from the north. The fighting concentrated in the east and south. The port of Mariupol fell in May 2022 after a long siege. Ukrainian counter-offensives later that year recovered much of the Kharkiv region and the city of Kherson. In September 2022 Russia declared the annexation of four partly occupied Ukrainian regions, which the United Nations General Assembly rejected as invalid by 143 votes to 5.",
      "On 2 March 2022 the General Assembly had demanded Russia’s withdrawal by 141 votes to 5, with 35 abstentions; roughly half of African states abstained or did not vote. In March 2023 the International Criminal Court issued an arrest warrant for President Putin over the unlawful deportation of children from occupied areas, an allegation Russia rejects.",
    ],
    whyItMattered: [
      "The invasion is widely described as the gravest breach since 1945 of the principle that borders may not be changed by force, a principle at the centre of the United Nations Charter. It ended the security arrangements that had prevailed in Europe since the Cold War; Finland and Sweden abandoned long-standing neutrality to join NATO.",
      "Its effects reached far from the battlefield. Disruption to grain and fertiliser exports through the Black Sea and a surge in energy prices raised the cost of food and fuel worldwide, with particular impact on importing countries in Africa and the Middle East. Many governments in the global South declined to align with either side, a stance analysts have read as a sign of a more divided international order.",
    ],
    consequences: [
      "Millions of Ukrainians fled abroad, in the largest movement of refugees in Europe since the Second World War, and millions more were displaced within the country.",
      "Western states imposed extensive sanctions on Russia and supplied Ukraine with weapons and financial support.",
      "European countries sharply reduced their imports of Russian gas and oil.",
      "Because the war continues, its outcome and full consequences cannot yet be stated.",
    ],
    disputed: [
      {
        claim: "Military casualties",
        note: "Neither Russia nor Ukraine publishes comprehensive figures for its own losses, and each side’s claims about the other’s cannot be independently verified. Estimates by Western governments and independent researchers run into the hundreds of thousands killed and wounded on each side but differ widely.",
      },
      {
        claim: "Civilian deaths",
        note: "The UN human rights office has verified well over 10,000 civilian deaths and states that the real number is considerably higher, since it cannot confirm casualties in areas under occupation or heavy fighting, such as Mariupol.",
      },
      {
        claim: "The causes of the war",
        note: "Russia’s government has justified the invasion by reference to NATO enlargement and the protection of Russian speakers. Ukraine, the UN General Assembly and most scholars of international law characterise it as an unprovoked war of aggression. Historians continue to debate the weight of security concerns against imperial and domestic motives.",
      },
    ],
    related: ["dissolution-of-the-soviet-union", "second-world-war", "founding-of-the-united-nations", "chernobyl-disaster"],
    references: [
      {
        title: "General Assembly Overwhelmingly Adopts Resolution Demanding Russian Federation Immediately End Illegal Use of Force in Ukraine (GA/12407)",
        publisher: "United Nations",
        url: "https://press.un.org/en/2022/ga12407.doc.htm",
        kind: "primary",
      },
      {
        title: "Ukraine",
        publisher: "Office of the United Nations High Commissioner for Human Rights",
        url: "https://www.ohchr.org/en/countries/ukraine",
        kind: "institution",
      },
      {
        title: "Situation in Ukraine: ICC judges issue arrest warrants (17 March 2023)",
        publisher: "International Criminal Court",
        url: "https://www.icc-cpi.int/news/situation-ukraine-icc-judges-issue-arrest-warrants-against-vladimir-vladimirovich-putin-and",
        kind: "primary",
      },
      {
        title: "Ukraine Refugee Situation",
        publisher: "UNHCR Operational Data Portal",
        url: "https://data.unhcr.org/en/situations/ukraine",
        kind: "institution",
      },
    ],
  },
  {
    slug: "launch-of-chatgpt",
    title: "ChatGPT and the Generative AI Boom",
    date: "2022-11-30",
    location: "San Francisco, California, United States",
    region: "global",
    categories: ["technology", "science", "economics"],
    summary:
      "Released on 30 November 2022, OpenAI’s ChatGPT put a fluent conversational AI system in the hands of the public and set off a worldwide race to build and regulate generative AI.",
    background: [
      "In 1950 the mathematician Alan Turing proposed that a machine’s ability to hold a convincing conversation be taken as a test of intelligence. For decades computer programs that conversed in ordinary language remained brittle and narrow. That changed with advances in machine learning in the 2010s, above all the transformer, a neural network design described by researchers at Google in 2017, which made it practical to train very large models on enormous quantities of text.",
      "OpenAI, founded in San Francisco in 2015, built a series of such large language models under the name GPT. They work by predicting the next word in a sequence, and with enough data and computing power proved able to write essays, summarise documents and produce computer code. Until late 2022 they were used mainly by developers and researchers.",
    ],
    whatHappened: [
      "On 30 November 2022 OpenAI released ChatGPT as a free research preview: a simple website where anyone could type a question and receive a composed answer. The company’s chief executive said it passed a million users within five days. People used it to draft letters, explain ideas, write software and attempt school assignments, and examples spread quickly online.",
      "Competitors moved fast. Microsoft, already an investor in OpenAI, announced a new multi-billion-dollar investment in January 2023 and built the technology into its products; Google, Meta, Anthropic and companies in China released their own systems. OpenAI’s more capable GPT-4 followed in March 2023. Similar methods were by then generating images, audio and video.",
      "The limits were evident from the start. The systems state falsehoods with the same fluency as facts, reproduce biases in their training data, and were trained on books, journalism and art whose creators had not been asked. Authors and news organisations filed lawsuits, and Italy’s data protection authority briefly blocked the service in 2023.",
    ],
    whyItMattered: [
      "ChatGPT is generally seen as the point at which artificial intelligence became an everyday tool for the public rather than a specialist technology, drawing comparisons with the arrival of the web browser and the smartphone. It prompted very large investment in data centres and chips and made AI a central question of economic and industrial policy.",
      "What it will mean is contested among experts. Views range from expectations of broad gains in productivity and science to concern about misinformation, the displacement of work, the energy and water consumed by data centres, the concentration of power in a few companies, and the dominance of English and a handful of other languages over thousands, including most African languages, that are poorly served.",
    ],
    consequences: [
      "Schools and universities revised their approaches to assessment, and many workplaces adopted AI assistants for writing and programming.",
      "The European Union’s Artificial Intelligence Act, the first comprehensive law of its kind, entered into force in August 2024.",
      "Courts in several countries were asked to decide whether training AI systems on copyrighted work is lawful.",
      "Researchers and start-ups in Africa and elsewhere began building datasets and models for languages neglected by the largest systems.",
    ],
    disputed: [
      {
        claim: "Whether such systems “understand” language",
        note: "Researchers disagree. Some describe large language models as sophisticated pattern-matching without comprehension; others argue that their performance reflects real, if unfamiliar, forms of reasoning. There is no consensus, nor agreement on how near such systems are to human-level general intelligence.",
      },
    ],
    related: ["alphago-defeats-lee-sedol", "invention-of-the-world-wide-web", "launch-of-the-iphone"],
    people: ["alan-turing"],
    techCategory: "artificial-intelligence",
    references: [
      {
        title: "Introducing ChatGPT (30 November 2022)",
        publisher: "OpenAI",
        url: "https://openai.com/index/chatgpt/",
        kind: "primary",
      },
      {
        title: "Attention Is All You Need (Vaswani et al., 2017)",
        publisher: "arXiv, Cornell University",
        url: "https://arxiv.org/abs/1706.03762",
        kind: "journal",
      },
      {
        title: "Regulation (EU) 2024/1689 (Artificial Intelligence Act)",
        publisher: "EUR-Lex, Official Journal of the European Union",
        url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
        kind: "government",
      },
      {
        title: "ChatGPT",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/technology/ChatGPT",
        kind: "reference",
      },
    ],
  },
];
