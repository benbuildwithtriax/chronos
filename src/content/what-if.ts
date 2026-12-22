import type { WhatIfScenario } from "@/lib/types";

/**
 * What If? — reasoned counterfactuals.
 *
 * Each scenario keeps documented history (`documented`, `groundedIn`,
 * `references`) strictly apart from speculation (`divergence`, `timeline`).
 * Timeline steps are written conditionally and graded for plausibility.
 * No words or decisions are invented for real people beyond the single
 * stated point of departure.
 */
export const whatIfScenarios: WhatIfScenario[] = [
  {
    slug: "cuban-missile-crisis-escalates",
    title: "What if the Cuban Missile Crisis had escalated?",
    summary:
      "On 27 October 1962 a Soviet submarine armed with a nuclear torpedo was being harried by US warships off Cuba. This scenario asks what might have followed had that weapon been fired.",
    divergence: {
      date: "27 October 1962",
      text: "Aboard the Soviet submarine B-59, cut off from Moscow and under bombardment from US Navy signalling charges, the nuclear torpedo is launched at the American ships above instead of the boat coming to the surface.",
    },
    documented: [
      "On 14 October 1962 an American U-2 aircraft photographed Soviet medium-range missile sites under construction in Cuba. President John F. Kennedy announced a naval “quarantine” of the island on 22 October, and for six more days the United States and the Soviet Union stood closer to nuclear war than at any other time.",
      "Saturday 27 October was the most dangerous day. A U-2 was shot down over Cuba, killing its pilot, Major Rudolf Anderson. Another U-2 strayed by accident into Soviet airspace over the far north-east. And in the Sargasso Sea US destroyers dropped practice depth charges to force the Soviet submarine B-59 to surface, unaware that it carried a torpedo with a nuclear warhead.",
      "According to accounts given decades later by Soviet participants, the submarine’s exhausted captain, Valentin Savitsky, believing war might already have begun, moved to ready the weapon. Vasili Arkhipov, the brigade chief of staff, who was aboard, opposed its use, and B-59 surfaced instead. The episode rests largely on these later recollections, and veterans’ accounts differ on the details.",
      "On 28 October the Soviet leader Nikita Khrushchev announced that the missiles would be withdrawn. In return the United States pledged not to invade Cuba and, secretly, agreed to remove its Jupiter missiles from Turkey.",
      "It emerged only decades afterwards that Soviet forces in Cuba were far larger than Washington had estimated and held roughly a hundred tactical nuclear warheads for use against an invasion. In 1963 the two governments set up a direct “hotline” and signed the Limited Test Ban Treaty.",
    ],
    timeline: [
      {
        period: "27 October 1962, late afternoon",
        title: "A nuclear explosion at sea",
        text: "A torpedo with a yield reported in later accounts as comparable to the Hiroshima bomb would probably have destroyed or crippled several of the US ships hunting B-59, and very likely the submarine itself. Washington would have learned within minutes that a nuclear weapon had been used against its navy, without knowing whether Moscow had ordered it.",
        plausibility: "likely",
      },
      {
        period: "27–28 October 1962",
        title: "Retaliation against the submarines and Cuba",
        text: "The US Navy would almost certainly have attacked the other Soviet submarines in the area. The Joint Chiefs of Staff were already pressing for air strikes on the missile sites followed by invasion, and after American sailors had died in a nuclear attack it is hard to see Kennedy holding to the blockade alone. Strikes on Cuba within a day or two would have been the probable minimum response.",
        plausibility: "likely",
      },
      {
        period: "The following days",
        title: "One path: the leaders pull back",
        text: "Both Kennedy and Khrushchev had shown throughout the week that they wanted a way out. A single detonation at sea, killing sailors rather than a city, might have shocked both capitals into an immediate ceasefire and a hurried settlement, perhaps on terms close to those actually reached. This is the hopeful branch, and it cannot be ruled out.",
        plausibility: "plausible",
      },
      {
        period: "Late October – November 1962",
        title: "The other path: invasion meets tactical nuclear weapons",
        text: "Had US forces landed in Cuba, they would have met a Soviet garrison several times larger than expected and equipped with short-range nuclear weapons. If local commanders had used them against the beachheads or the base at Guantánamo, the United States would probably have answered in kind. Whether Soviet commanders had, or would have assumed, authority to fire is itself debated by historians.",
        plausibility: "plausible",
      },
      {
        period: "Weeks after",
        title: "War beyond the Caribbean",
        text: "From there the scenario becomes guesswork. Soviet pressure on West Berlin or strikes on the Jupiter bases in Turkey might have followed, drawing in NATO. In a general exchange the United States held a large advantage in long-range weapons, so the Soviet Union and its allies would probably have suffered worst, but tens of millions could have died on both sides and across Europe.",
        plausibility: "speculative",
      },
      {
        period: "The 1960s and after",
        title: "A different second half of the century",
        text: "Countries far from the fighting, including the newly independent states of Africa and Asia, would have faced radioactive fallout across the northern hemisphere, a shattered world economy and the collapse of the trade and aid on which many depended. What political order might have emerged is beyond responsible estimation.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "Both leaders were actively seeking a settlement by 27 October, and each had resisted advisers urging stronger action.",
      "Formal authority to use nuclear weapons lay with Moscow; B-59’s officers were acting without communications, and the other Soviet submarines forced to the surface that week came up without using their weapons.",
      "The Soviet Union’s marked inferiority in long-range nuclear weapons gave Moscow every reason to stop rather than escalate.",
      "A weapon used at sea against warships leaves more room for a halt than an attack on a city.",
    ],
    groundedIn: [
      "The B-59 incident itself, documented through Soviet participants’ testimony and US Navy records published by the National Security Archive.",
      "The other near-misses of 27 October 1962: the shooting down of Major Anderson’s U-2 over Cuba and the accidental U-2 overflight of Soviet territory.",
      "A long-running debate among historians over how much the peaceful outcome owed to skilful management and how much to luck, sharpened by the later disclosure of Soviet tactical nuclear weapons in Cuba.",
    ],
    related: ["cuban-missile-crisis", "sputnik-launch", "first-human-in-space", "dissolution-of-the-soviet-union"],
    references: [
      {
        title: "The Cuban Missile Crisis, October 1962",
        publisher: "US Department of State, Office of the Historian",
        url: "https://history.state.gov/milestones/1961-1968/cuban-missile-crisis",
        kind: "government",
      },
      {
        title: "The Underwater Cuban Missile Crisis: Soviet Submarines and the Risk of Nuclear War",
        publisher: "National Security Archive, George Washington University",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB399/",
        kind: "archive",
      },
      {
        title: "The Submarines of October",
        publisher: "National Security Archive, George Washington University",
        url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB75/",
        kind: "archive",
      },
      {
        title: "Cuban Missile Crisis",
        publisher: "John F. Kennedy Presidential Library and Museum",
        url: "https://www.jfklibrary.org/learn/about-jfk/jfk-in-history/cuban-missile-crisis",
        kind: "archive",
      },
    ],
  },
  {
    slug: "berlin-conference-never-happens",
    title: "What if Africa had not been partitioned at Berlin?",
    summary:
      "The Berlin Conference of 1884–85 did not begin the Scramble for Africa; it set rules for one already under way. This scenario asks how much would have changed had the powers failed to agree those rules.",
    divergence: {
      date: "November 1884 – February 1885",
      text: "The conference convened by Otto von Bismarck breaks up without agreement. There is no General Act, no shared rule of “effective occupation” and no collective recognition of King Leopold II’s claim to the Congo basin.",
    },
    documented: [
      "Until about 1880 European rule in Africa was limited mainly to coastal enclaves, Algeria and the far south. The rush inland then began in earnest: France occupied Tunisia in 1881, Britain occupied Egypt in 1882, agents of Leopold II and of France signed rival treaties along the Congo, and in 1884 Germany declared protectorates over Togo, Cameroon and South West Africa.",
      "Representatives of fourteen states met in Berlin from 15 November 1884 to 26 February 1885. No African ruler or delegate was invited. The General Act they signed declared free trade in the Congo basin and free navigation on the Congo and Niger, and required a power claiming a stretch of coast to notify the others and to exercise real authority there.",
      "The conference did not draw the map of Africa. Alongside it the powers recognised Leopold’s Congo Free State, and Britain’s claim to the lower Niger was accepted, but most colonial boundaries were fixed later, in bilateral treaties negotiated between European governments through the 1890s and 1900s.",
      "By 1914 some nine-tenths of the continent was under European rule. Only Ethiopia, which defeated an Italian army at Adwa on 1 March 1896, and Liberia remained independent. In 1964 the Organisation of African Unity resolved that member states would respect the borders they held at independence.",
    ],
    timeline: [
      {
        period: "1885–1890",
        title: "The Scramble continues without rules",
        text: "The forces driving conquest were already in motion, so partition would very probably have gone ahead through the same bilateral treaties that in reality drew most of the borders. Without an agreed procedure for notifying claims, rival expeditions would probably have collided more often, raising the risk of confrontations like the Anglo-French stand-off that actually occurred at Fashoda in 1898.",
        plausibility: "likely",
      },
      {
        period: "1885–1900",
        title: "British control of the lower Niger regardless",
        text: "Britain’s position on the Niger rested less on the conference than on facts established beforehand: by 1884 George Goldie’s National African Company had bought out its French competitors on the river. A chartered-company regime followed by British protectorates over the territories that became Nigeria would therefore probably have emerged much as it did.",
        plausibility: "likely",
      },
      {
        period: "Late 1880s",
        title: "A divided Congo",
        text: "Leopold’s personal claim to the Congo depended heavily on the recognition he secured around the conference. Without it, the basin might well have been split between France, Portugal and Britain. The particular regime of the Congo Free State would not have existed, but that is no guarantee of a gentler history: concession companies in neighbouring French Congo also extracted rubber by forced labour.",
        plausibility: "plausible",
      },
      {
        period: "1890s",
        title: "Different lines on the map",
        text: "Borders settled piecemeal, by whoever arrived first with a treaty or a gunboat, would probably have run differently in places, and some peoples divided by the actual frontiers might have found themselves on one side of a line. A slower, more quarrelsome scramble might also have given a few well-armed and diplomatically skilled states more time, as Ethiopia used the rivalries of the powers to arm itself before Adwa.",
        plausibility: "plausible",
      },
      {
        period: "Twentieth century",
        title: "Much the same colonial century",
        text: "It is unlikely that many more African states would have escaped colonial rule altogether. The experience of conquest, forced labour, cash-crop economies and eventual nationalist movements would probably have been broadly similar, within differently shaped colonies. How those different borders would have affected independence-era politics is impossible to say with any confidence.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "The military and medical technology of the 1880s — machine guns, steamships, the telegraph, quinine against malaria — gave industrial states an advantage that no conference created.",
      "European commercial and strategic rivalry over African territory predated Berlin and would have continued without it.",
      "Bilateral treaties between European governments did most of the actual work of partition, and needed no general agreement.",
      "African states were numerous and often at odds with one another, which made continent-wide resistance improbable.",
    ],
    groundedIn: [
      "A substantial body of scholarship arguing that the conference’s role in the partition has been overstated in popular memory, and that the boundaries were made afterwards, on the ground and in bilateral negotiations.",
      "The fact that the Scramble was demonstrably under way before November 1884, in Tunisia, Egypt, the Congo and the new German protectorates.",
      "The Battle of Adwa in 1896, which shows that European conquest was not inevitable everywhere and that outcomes turned on arms, diplomacy and timing.",
    ],
    related: [
      "amalgamation-of-nigeria",
      "ghana-independence",
      "year-of-africa-1960",
      "nigerian-independence",
      "founding-of-the-oau",
    ],
    references: [
      {
        title: "Berlin West Africa Conference",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Berlin-West-Africa-Conference",
        kind: "reference",
      },
      {
        title: "The Berlin Conference",
        publisher: "South African History Online",
        url: "https://www.sahistory.org.za/article/berlin-conference",
        kind: "institution",
      },
      {
        title: "Western colonialism",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/topic/Western-colonialism",
        kind: "reference",
      },
      {
        title: "Battle of Adwa",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/event/Battle-of-Adwa",
        kind: "reference",
      },
    ],
  },
  {
    slug: "apollo-11-fails",
    title: "What if Apollo 11 had failed?",
    summary:
      "Two days before the first Moon landing, a White House speechwriter drafted the words the president would speak if the astronauts could not come home. This scenario follows that prepared contingency.",
    divergence: {
      date: "21 July 1969",
      text: "After a successful landing and moonwalk, the lunar module’s single ascent engine fails to fire. Neil Armstrong and Buzz Aldrin cannot leave the surface; Michael Collins, in orbit, has no means of reaching them.",
    },
    documented: [
      "Apollo 11 was launched on 16 July 1969. On 20 July Neil Armstrong and Buzz Aldrin landed in the Sea of Tranquillity while Michael Collins remained in lunar orbit; all three returned safely to Earth on 24 July.",
      "On 18 July 1969 the presidential speechwriter William Safire sent H. R. Haldeman, President Nixon’s chief of staff, a memorandum headed “In Event of Moon Disaster”. It contained a short address for the president to give if the two men were stranded, and proposed that he first telephone their wives and that a clergyman commend their souls in the manner of a burial at sea. The memo, held by the US National Archives, came to public attention in 1999.",
      "The landing was a close thing. The guidance computer raised a series of program alarms during the descent, and Armstrong took manual control to fly past a field of boulders, touching down with well under a minute of descent fuel remaining.",
      "The ascent engine had no backup. By Aldrin’s account, a circuit breaker needed to arm it was found broken off inside the cabin, and he used a felt-tipped pen to push it in.",
      "The programme had already known disaster — the Apollo 1 fire of 27 January 1967 killed Gus Grissom, Ed White and Roger Chaffee — and would come close again with Apollo 13 in April 1970. The rival Soviet N1 Moon rocket failed on all four of its launches between 1969 and 1972.",
    ],
    timeline: [
      {
        period: "21 July 1969",
        title: "The prepared words are spoken",
        text: "The contingency existed on paper, so the first hours are the least speculative part of this scenario. The president would probably have spoken to the families and then to the nation along the lines Safire had drafted, and at some point communications with the surface would have been closed down. Collins would have flown the command module home alone.",
        plausibility: "likely",
      },
      {
        period: "1969–1970",
        title: "Investigation and a grounded programme",
        text: "As after the Apollo 1 fire, crewed flights would almost certainly have stopped while a review board established the cause and the ascent system was redesigned. That earlier pause lasted some twenty-one months; a comparable delay would have been probable.",
        plausibility: "likely",
      },
      {
        period: "1970–1972",
        title: "A return, to finish the job",
        text: "The United States would probably have tried again. The rockets and spacecraft for further missions were already built, the Cold War made abandoning the goal after such a loss politically difficult, and NASA had recovered from one fatal accident already. A successful landing might have come in the early 1970s, followed by fewer missions than the six that actually landed.",
        plausibility: "plausible",
      },
      {
        period: "1969–1974",
        title: "No Soviet triumph",
        text: "It is unlikely that the Soviet Union could have used the delay to land cosmonauts first. Its N1 rocket had exploded on the launch pad earlier that same month and never flew successfully. Moscow might, however, have pressed the case that its robotic sample-return probes were the responsible way to explore.",
        plausibility: "plausible",
      },
      {
        period: "1970s and after",
        title: "A more cautious space age",
        text: "The longer consequences are uncertain. Public and congressional support for human spaceflight, already weakening as budgets fell from their mid-1960s peak, might have ebbed faster, shifting effort towards robotic probes and Earth orbit. The Moon might also have held a different place in the imagination: less a symbol of achievement than a place of memorial.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "The hardware for later Apollo missions had already been built and paid for, which favoured resuming flights over cancelling them.",
      "Cold War rivalry made it costly for either superpower to concede a contest so publicly.",
      "The Soviet crewed lunar programme was in serious technical difficulty and could not readily have exploited an American failure.",
      "NASA’s budget had been declining since 1966, limiting how ambitious any recovery could have been.",
    ],
    groundedIn: [
      "William Safire’s memorandum of 18 July 1969, which shows that the White House treated the stranding of the astronauts as a real possibility and planned for it.",
      "The documented hazards of the mission itself: the computer alarms, the low-fuel landing and the single ascent engine.",
      "The Apollo 1 fire and the Apollo 13 emergency, which show both how the programme could fail and how it responded when it did.",
    ],
    related: ["apollo-11-moon-landing", "sputnik-launch", "first-human-in-space", "hubble-space-telescope-launch"],
    references: [
      {
        title: "In Event of Moon Disaster (memorandum from William Safire to H. R. Haldeman, 18 July 1969)",
        publisher: "US National Archives and Records Administration",
        url: "https://www.archives.gov/files/presidential-libraries/events/centennials/nixon/images/exhibit/rn100-6-1-2.pdf",
        kind: "primary",
      },
      {
        title: "In Event of Moon Disaster",
        publisher: "US National Archives and Records Administration",
        url: "https://www.archives.gov/presidential-libraries/events/centennials/nixon/exhibit/nixon-online-exhibit-disaster.html",
        kind: "archive",
      },
      {
        title: "Apollo 11 Mission Overview",
        publisher: "NASA",
        url: "https://www.nasa.gov/history/apollo-11-mission-overview/",
        kind: "institution",
      },
      {
        title: "Apollo 11",
        publisher: "NASA",
        url: "https://www.nasa.gov/mission/apollo-11/",
        kind: "institution",
      },
    ],
  },
  {
    slug: "june-12-is-not-annulled",
    title: "What if Nigeria’s June 12 election had stood?",
    summary:
      "Nigeria’s presidential election of 12 June 1993 was annulled by the military government before a winner was declared. This scenario asks what might have followed had the result been announced and honoured.",
    divergence: {
      date: "23 June 1993",
      text: "The military government does not annul the election. The National Electoral Commission completes its announcement of the results, and power is handed to the declared winner on the scheduled date of 27 August 1993.",
    },
    documented: [
      "The election was the final stage of a long transition programme run by the military government of General Ibrahim Babangida, which had created the only two parties permitted to contest it. Chief M. K. O. Abiola stood for the Social Democratic Party and Alhaji Bashir Tofa for the National Republican Convention.",
      "Voting on 12 June 1993 was largely peaceful, and Nigerian and international observers judged it the freest and fairest election the country had held up to that time. The National Electoral Commission, chaired by Professor Humphrey Nwosu, began releasing state results and then stopped, amid court orders obtained by a group opposed to the handover. Unofficial tallies showed Abiola well ahead, with about 58 per cent of the vote and support across regional and religious lines.",
      "On 23 June the government annulled the election, citing irregularities and the pending court cases. Critics rejected those grounds, and the reasons for the decision remain a matter of dispute. Protests followed, particularly in the south-west, and were met with force.",
      "Babangida left office in August 1993, handing over to an unelected Interim National Government under Chief Ernest Shonekan. On 17 November 1993 General Sani Abacha took power. Abiola was arrested in June 1994 after declaring himself president and died in detention on 7 July 1998, a month after Abacha’s own death. His wife Kudirat Abiola, a leading campaigner for the mandate, was assassinated in Lagos in June 1996.",
      "Civilian rule returned on 29 May 1999. In 2018 the federal government designated 12 June as Democracy Day and conferred on Abiola, posthumously, the country’s highest national honour.",
    ],
    timeline: [
      {
        period: "June – August 1993",
        title: "A declared result and a handover",
        text: "Had the commission finished announcing the figures it had collated, Abiola would on the available evidence have been declared the winner, and the Third Republic would have begun on 27 August 1993. The protests, deaths and mass departures from the cities that followed the annulment would probably not have occurred.",
        plausibility: "likely",
      },
      {
        period: "1993–1995",
        title: "No pariah years",
        text: "Nigeria would probably have avoided the sanctions and isolation of the mid-1990s, including its suspension from the Commonwealth in 1995. The special tribunal that tried Ken Saro-Wiwa and eight other Ogoni activists was a creation of the Abacha government, so that trial would not have taken place in the same form, although the underlying conflict over oil and the environment in the Niger Delta would have remained.",
        plausibility: "likely",
      },
      {
        period: "1993–1997",
        title: "Governing a difficult inheritance",
        text: "Any elected government would have inherited heavy foreign debt, a weak currency, low oil prices and public anger over the cost of living. It would also have had to work with a National Assembly and state governments divided between the two parties. How well it would have managed cannot be known; the record of the election says nothing about how the winner would have governed.",
        plausibility: "plausible",
      },
      {
        period: "1993–1999",
        title: "The soldiers and the barracks",
        text: "The greatest uncertainty is the army. The officers who in reality ended the transition would still have been in uniform, and both of Nigeria’s earlier republics had been overthrown by coups. A new civilian president might have retired or reassigned senior commanders and survived, or might have faced an attempted takeover within a few years.",
        plausibility: "plausible",
      },
      {
        period: "2000s and after",
        title: "An older democracy, not necessarily a different one",
        text: "If civilian rule had held, Nigeria would have reached the twenty-first century with six more years of electoral practice and with a precedent of a cross-regional mandate being honoured. Whether that would have produced stronger institutions, or simply the same contests over revenue, federalism and the conduct of elections a few years sooner, is an open question.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "The military had ruled for all but four of the previous twenty-seven years and retained the means to intervene again.",
      "The economy was in severe difficulty whoever governed, limiting what any administration could deliver quickly.",
      "The two parties had been created by decree and had shallow roots, and the institutions of the new republic were untested.",
      "Regional and elite mistrust, which shaped the politics of the annulment, would not have disappeared with a handover.",
    ],
    groundedIn: [
      "The election itself: a completed vote, widely judged credible by observers, whose collated results were never formally declared.",
      "The breadth of the apparent mandate, which unofficial results showed extending well beyond the leading candidate’s home region, including into his opponent’s home state.",
      "Nigeria’s own history of military intervention against civilian governments, in 1966 and 1983, which makes the survival of a Third Republic a genuine question rather than a foregone conclusion.",
    ],
    related: [
      "june-12-1993-election",
      "execution-of-ken-saro-wiwa",
      "nigeria-return-to-democracy",
      "nigeria-2015-election",
      "nigerian-independence",
    ],
    references: [
      {
        title: "Nigeria: Democracy Derailed — Hundreds Arrested and Press Muzzled in Aftermath of Election Annulment (27 August 1993)",
        publisher: "Human Rights Watch / Africa Watch",
        url: "https://www.hrw.org/reports/NIGERIA938.PDF",
        kind: "institution",
      },
      {
        title: "Background Note: Nigeria",
        publisher: "US Department of State (archived)",
        url: "https://2009-2017.state.gov/outofdate/bgn/nigeria/176024.htm",
        kind: "government",
      },
      {
        title: "Nigeria",
        publisher: "Encyclopaedia Britannica",
        url: "https://www.britannica.com/place/Nigeria",
        kind: "reference",
      },
    ],
  },
  {
    slug: "the-web-is-not-free",
    title: "What if the World Wide Web had been patented?",
    summary:
      "On 30 April 1993 CERN gave the Web’s core software away. Earlier that year a rival system had moved in the opposite direction. This scenario asks what might have happened had CERN chosen to charge; the realistic lever would have been a licence on the software rather than a patent.",
    divergence: {
      date: "30 April 1993",
      text: "Instead of placing the Web software in the public domain, CERN retains its rights and announces that commercial use of the code and its specifications will require a paid licence.",
    },
    documented: [
      "Tim Berners-Lee proposed the system that became the World Wide Web at CERN, the European particle physics laboratory near Geneva, in March 1989. By the end of 1990 he had a working server and browser, and during 1991 the software was made available to other research institutions.",
      "In early 1993 the Web was one of several ways of navigating the internet, and not the most widely used. Gopher, a menu-based system developed at the University of Minnesota, was more popular. Early that year the university announced that it would charge licence fees for some uses of its Gopher server software, to the dismay of many of its users.",
      "On 30 April 1993 CERN issued a document relinquishing all intellectual property rights in the Web’s basic software — a line-mode browser, a basic server and a library of common code — and placing it in the public domain, so that anyone could use, copy, modify and redistribute it without fee.",
      "Growth followed quickly. The graphical browser Mosaic, from the National Center for Supercomputing Applications in Illinois, spread during 1993; CERN records that by the end of that year there were more than 500 known web servers. In 1994 Berners-Lee founded the World Wide Web Consortium to keep the Web’s standards open.",
    ],
    timeline: [
      {
        period: "1993–1994",
        title: "Hesitation among developers",
        text: "Universities and companies weighing which system to build on would probably have treated a licensed Web with the same wariness that greeted Gopher’s fees. Browser projects that built on CERN’s code and specifications would have needed either an agreement with CERN or a rewrite, and the rapid growth of 1993–94 would probably have been slower.",
        plausibility: "likely",
      },
      {
        period: "1994–1996",
        title: "An open imitation",
        text: "The Web’s underlying ideas — hypertext links, simple markup, a lightweight transfer protocol — were not difficult to reproduce, and the internet’s own protocols were open. It is quite possible that volunteers or a standards body would have produced a freely usable equivalent within a few years, much as a free image format was created in the mid-1990s after a patent claim was asserted over the popular GIF format.",
        plausibility: "plausible",
      },
      {
        period: "Mid to late 1990s",
        title: "The walled gardens get their chance",
        text: "In the meantime the commercial online services of the day, which offered their own closed content to paying subscribers, might have become the way most households first went online. Publishing to a wide audience might then have required a contract with a service provider rather than merely a server and an address.",
        plausibility: "plausible",
      },
      {
        period: "Late 1990s – 2000s",
        title: "A fragmented or delayed web",
        text: "Two broad outcomes seem possible: an open standard prevails anyway, some years late; or several incompatible systems persist, each with its own software and fees. Either way, the search engines, online shops and collaborative projects of the late 1990s would probably have arrived later or in a different shape.",
        plausibility: "speculative",
      },
      {
        period: "2000s and after",
        title: "A higher price of entry",
        text: "Costs set in rich countries tend to weigh most heavily elsewhere. A network that charged for its basic building blocks might have been slower to reach users, publishers and software developers in Africa, Asia and Latin America, where the open Web later allowed small firms and individuals to build on the same foundations as large ones.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "The internet beneath the Web was already built on open, freely implemented protocols, and its engineering culture strongly favoured them.",
      "The Web’s design was simple enough to be re-created independently, so any licence could have been worked around.",
      "CERN is a publicly funded research organisation with a tradition of open science and little capacity to police software licences worldwide.",
      "Networks become more useful as more people join them, which favours whichever common standard is cheapest to adopt.",
    ],
    groundedIn: [
      "The University of Minnesota’s 1993 decision to charge for its Gopher server software, a real case of an early internet system taking the licensing route.",
      "CERN’s own document of 30 April 1993, which shows that releasing the Web without restriction was a deliberate institutional decision rather than an inevitability.",
      "The dispute of the mid-1990s over patent royalties on the compression method used in GIF images, which prompted developers to create the free PNG format.",
    ],
    related: [
      "invention-of-the-world-wide-web",
      "arpanet-first-message",
      "ibm-pc-launch",
      "launch-of-the-iphone",
      "launch-of-chatgpt",
    ],
    references: [
      {
        title: "Licensing the Web",
        publisher: "CERN",
        url: "https://home.cern/science/computing/the-birth-of-the-web/licensing-web/",
        kind: "institution",
      },
      {
        title: "A short history of the Web",
        publisher: "CERN",
        url: "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/",
        kind: "institution",
      },
      {
        title: "The document that officially put the World Wide Web into the public domain on 30 April 1993",
        publisher: "CERN Document Server",
        url: "https://cds.cern.ch/record/1164399",
        kind: "primary",
      },
      {
        title: "RFC 1436: The Internet Gopher Protocol (March 1993)",
        publisher: "RFC Editor / Internet Engineering Task Force",
        url: "https://www.rfc-editor.org/rfc/rfc1436",
        kind: "primary",
      },
    ],
  },
  {
    slug: "no-penicillin-in-time",
    title: "What if penicillin had stayed a laboratory curiosity?",
    summary:
      "For a decade after Alexander Fleming’s discovery, penicillin was a footnote in the bacteriology journals. This scenario asks what might have happened had the Oxford team that turned it into a medicine chosen to study something else.",
    divergence: {
      date: "1939",
      text: "Surveying antibacterial substances produced by microbes, Howard Florey and Ernst Chain’s group at Oxford decides to concentrate on other candidates and sets penicillin aside. No one purifies it or tests it in animals before the war.",
    },
    documented: [
      "In September 1928, at St Mary’s Hospital in London, Alexander Fleming noticed that a mould contaminating a culture plate had killed the staphylococci around it. He named the active substance penicillin and published his findings in 1929, but he could not purify or stabilise it, and for about ten years it attracted little attention.",
      "At the Sir William Dunn School of Pathology in Oxford, Howard Florey and Ernst Chain took up penicillin as part of a wider study of antibacterial substances, with support from the Rockefeller Foundation. Norman Heatley devised the methods for growing the mould and extracting the drug. In May 1940 the team showed that it protected mice from an otherwise lethal infection.",
      "The first patient, an Oxford policeman named Albert Alexander, was treated in February 1941. He improved markedly, but the supply ran out and he died the following month. In the summer of 1941 Florey and Heatley took the work to the United States, where a government laboratory in Peoria, Illinois, and American drug companies developed deep-tank fermentation and higher-yielding strains.",
      "By the Normandy landings of June 1944 there was enough penicillin to treat Allied casualties, and after the war it became widely available to civilians. Fleming, Florey and Chain shared the Nobel Prize in Physiology or Medicine in 1945.",
      "Penicillin was not the only antibacterial drug of its time. The sulphonamides, beginning with Prontosil, were in clinical use from the mid-1930s, and streptomycin, the first effective drug against tuberculosis, was isolated in Selman Waksman’s laboratory at Rutgers in 1943.",
    ],
    timeline: [
      {
        period: "1940–1945",
        title: "A war fought with sulphonamides alone",
        text: "Armies would have relied on the sulpha drugs, which were valuable but less effective against many wound infections and to which some bacteria were already becoming resistant. More wounded soldiers and civilians would probably have died of sepsis and gangrene or lost limbs, though the difference from the First World War, when no such drugs existed, would still have been large.",
        plausibility: "likely",
      },
      {
        period: "1940s",
        title: "The idea arrives by another road",
        text: "The search for medicines from microbes did not depend on Oxford alone. Systematic screening of soil organisms was under way in the United States and would probably still have produced streptomycin. Its success would have shown that microbial products could cure disease, and might have sent researchers back to Fleming’s published paper.",
        plausibility: "plausible",
      },
      {
        period: "Late 1940s – 1950s",
        title: "A later, slower penicillin",
        text: "Penicillin would probably have been developed eventually, perhaps a decade late. But the real drug was scaled up by a wartime programme in which governments coordinated laboratories and rival companies. In peacetime, without that urgency, production might have grown more slowly and the drug might have stayed scarce and expensive for longer.",
        plausibility: "plausible",
      },
      {
        period: "1945–1960",
        title: "The lost years",
        text: "In the interval, infections that penicillin made routinely curable — pneumonia, scarlet fever, syphilis, infected wounds, blood poisoning after childbirth — would have continued to kill and disable on the old scale. No reliable figure can be put on the cost, but it would have been counted in a great many lives worldwide.",
        plausibility: "plausible",
      },
      {
        period: "1950s and after",
        title: "Knock-on delays",
        text: "Later medicine was built on the assumption that infection could be controlled. Ambitious surgery, organ transplantation and cancer chemotherapy might each have advanced more slowly. Mass treatment campaigns of the 1950s that used penicillin against yaws, including in West Africa, could not have happened when they did. The problem of antibiotic resistance would also have unfolded on a later timetable.",
        plausibility: "speculative",
      },
    ],
    constraints: [
      "Fleming’s paper was in print, so the observation could not be lost; the question was only when someone would follow it up.",
      "Sulphonamides already offered partial protection against several major bacterial infections.",
      "Other laboratories were independently searching for antibacterial substances from microbes in the late 1930s and 1940s.",
      "Wartime demand for anything that reduced deaths from wounds gave governments strong reasons to fund such research.",
    ],
    groundedIn: [
      "The real ten-year gap between Fleming’s publication and the Oxford work, which shows that penicillin’s potential was not obvious to contemporaries.",
      "The narrow margins of the Oxford project itself: improvised equipment, scarce funding in wartime, and a first patient who died because the supply ran out.",
      "Historians’ continuing discussion of how credit for penicillin should be shared, and of how much its timing owed to particular individuals and to the pressures of war.",
    ],
    related: [
      "discovery-of-penicillin",
      "second-world-war",
      "influenza-pandemic-1918",
      "first-heart-transplant",
      "eradication-of-smallpox",
    ],
    references: [
      {
        title: "The Nobel Prize in Physiology or Medicine 1945",
        publisher: "The Nobel Foundation",
        url: "https://www.nobelprize.org/prizes/medicine/1945/summary/",
        kind: "institution",
      },
      {
        title: "Discovery and Development of Penicillin (International Historic Chemical Landmark)",
        publisher: "American Chemical Society",
        url: "https://www.acs.org/education/whatischemistry/landmarks/flemingpenicillin.html",
        kind: "institution",
      },
      {
        title: "The Discovery of Penicillin — New Insights After More Than 75 Years of Clinical Use",
        publisher: "Emerging Infectious Diseases (US Centers for Disease Control and Prevention)",
        url: "https://wwwnc.cdc.gov/eid/article/23/5/16-1556_article",
        kind: "journal",
      },
    ],
  },
];
