import type { TechCategory } from "@/lib/types";

/**
 * The technology museum: seven categories, each a chronological run of
 * distinct generations. Every item's `specs` uses exactly the keys listed in
 * its category's `specFields`, so any two items can be compared side by side.
 *
 * "Not documented" means no figure reliable enough to publish was found.
 * "—" means the field does not apply to that item.
 */
export const techCategories: TechCategory[] = [
  // ───────────────────────────────────────────────────────────── COMPUTERS
  {
    slug: "computers",
    name: "Computers",
    tagline: "From a room of 17,000 glowing valves to a board the size of a bank card.",
    intro: [
      "The first electronic computers filled rooms, drew as much power as a small neighbourhood and were programmed by hand with cables and switches. Within a single lifetime the same basic idea — a machine that follows stored instructions — shrank on to a desk, then into a pocket.",
      "The eight machines here mark the turning points: the laboratory giant, the corporate mainframe, the hobbyist kit, the home computer, the office standard, the graphical desktop, the internet appliance and the classroom board that costs less than a textbook.",
    ],
    specFields: [
      "Processor",
      "Memory",
      "Storage",
      "Display / output",
      "Weight / size",
      "Launch price",
    ],
    items: [
      {
        id: "eniac",
        name: "ENIAC",
        year: 1946,
        maker:
          "Moore School of Electrical Engineering, University of Pennsylvania (John Mauchly and J. Presper Eckert), for the US Army",
        origin: "United States",
        summary:
          "A general-purpose electronic computer of about 18,000 vacuum tubes, built to calculate artillery firing tables and unveiled to the public in February 1946.",
        context:
          "ENIAC was commissioned during the Second World War by the US Army’s Ballistic Research Laboratory and completed too late to serve in it. Setting up a new problem meant re-plugging cables and resetting switches, work done by a team of six women programmers whose contribution went largely unrecognised for decades.",
        significance:
          "It is widely seen as the machine that showed large-scale electronic computing was practical, running calculations roughly a thousand times faster than the electromechanical machines before it.",
        specs: {
          Processor: "About 18,000 vacuum tubes; roughly 5,000 additions per second",
          Memory: "Twenty accumulators, each holding one ten-digit decimal number",
          Storage: "None built in; programmes set by cables and switches",
          "Display / output": "Punched cards and indicator lamps",
          "Weight / size": "About 30 tons; roughly 1,800 sq ft (167 m²) of floor space",
          "Launch price": "Roughly US$400,000–500,000 (US Army contract, 1940s)",
        },
        references: [
          {
            title: "ENIAC",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/revolution/birth-of-the-computer/4/78",
            kind: "museum",
          },
          {
            title: "ENIAC at Penn Engineering",
            publisher: "University of Pennsylvania School of Engineering and Applied Science",
            url: "https://www.engineering.upenn.edu/about/history-heritage/eniac/",
            kind: "university",
          },
          {
            title: "ENIAC",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/technology/ENIAC",
            kind: "reference",
          },
        ],
      },
      {
        id: "ibm-system-360",
        name: "IBM System/360",
        year: 1964,
        maker: "IBM",
        origin: "United States",
        summary:
          "A family of mainframes, announced on 7 April 1964, in which small and large models could all run the same software.",
        context:
          "Before System/360, moving to a bigger computer usually meant rewriting every programme. IBM replaced its incompatible product lines with one compatible range, from the modest Model 30 upwards, in a development effort often put at about US$5 billion.",
        significance:
          "Historians of computing widely regard it as the design that fixed the idea of a computer ‘architecture’ separate from any one machine, and it set standards, including the 8-bit byte, that outlasted it.",
        specs: {
          Processor: "Solid Logic Technology modules; six compatible models at announcement",
          Memory: "Magnetic core; from 8 KB on the smallest Model 30",
          Storage: "Magnetic tape and removable disk packs (IBM 2311: about 7 MB per pack)",
          "Display / output": "Line printer, card punch and console typewriter",
          "Weight / size": "A room of cabinets: processor, tape drives, disk drives, printer",
          "Launch price":
            "Rental US$2,700–115,000 a month; purchase US$133,000–5.5 million (1964)",
        },
        references: [
          {
            title: "The IBM System/360",
            publisher: "IBM",
            url: "https://www.ibm.com/history/system-360",
            kind: "institution",
          },
          {
            title: "IBM System/360",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/revolution/mainframe-computers/7/161",
            kind: "museum",
          },
        ],
      },
      {
        id: "altair-8800",
        name: "Altair 8800",
        year: 1975,
        maker: "MITS (Micro Instrumentation and Telemetry Systems), led by Ed Roberts",
        origin: "United States",
        summary:
          "A mail-order computer kit built around the Intel 8080 microprocessor, announced on the cover of Popular Electronics in January 1975.",
        context:
          "The Altair had no keyboard and no screen: owners entered programmes by flipping switches and read results from rows of lights. Orders nonetheless overwhelmed its small maker in Albuquerque, New Mexico, and a version of the BASIC language written for it by Bill Gates and Paul Allen became Microsoft’s first product.",
        significance:
          "It is commonly treated as the spark of the personal computer industry, showing that individuals, not only institutions, would buy a computer.",
        specs: {
          Processor: "Intel 8080, 8-bit, 2 MHz",
          Memory: "256 bytes as supplied; expandable with plug-in boards",
          Storage: "None as supplied; paper tape and cassette added later",
          "Display / output": "Front-panel lights and toggle switches",
          "Weight / size": "Not documented",
          "Launch price": "About US$400 as a kit (1975)",
        },
        references: [
          {
            title: "The Homebrew Computer Club",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/revolution/personal-computers/17/312",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 1975",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1975/",
            kind: "museum",
          },
        ],
      },
      {
        id: "apple-ii",
        name: "Apple II",
        year: 1977,
        maker: "Apple Computer (designed chiefly by Steve Wozniak)",
        origin: "United States",
        summary:
          "A ready-assembled home computer in a plastic case, with a keyboard, colour graphics and sound, introduced in 1977.",
        context:
          "The Apple II arrived in the same year as the Commodore PET and the Tandy TRS-80, the first computers sold to the public as finished appliances. A floppy disk drive followed in 1978, and the VisiCalc spreadsheet of 1979 gave small businesses a reason to buy one.",
        significance:
          "It is widely credited with carrying the personal computer out of the hobbyist’s workshop and into homes, schools and offices; versions stayed in production into the 1990s.",
        specs: {
          Processor: "MOS Technology 6502, 8-bit, about 1 MHz",
          Memory: "4 KB as supplied; expandable to 48 KB",
          Storage: "Audio cassette; 5.25-inch floppy disk drive from 1978",
          "Display / output": "Colour graphics and 40-column text on a television or monitor",
          "Weight / size": "Not documented",
          "Launch price": "US$1,298 with 4 KB of memory (1977)",
        },
        references: [
          {
            title: "The Apple II",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/revolution/personal-computers/17/300",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 1977",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1977/",
            kind: "museum",
          },
        ],
      },
      {
        id: "ibm-pc-5150",
        name: "IBM Personal Computer (Model 5150)",
        year: 1981,
        maker: "IBM (Entry Systems Division, Boca Raton, Florida)",
        origin: "United States",
        summary:
          "IBM’s first personal computer, announced on 12 August 1981 and assembled largely from other companies’ parts.",
        context:
          "To reach the market quickly, a small IBM team bought in the processor from Intel and the operating system from Microsoft and published the machine’s technical details. Rival firms soon produced ‘IBM-compatible’ computers that ran the same software.",
        significance:
          "The design, rather than IBM itself, became the long-lasting standard: most desktop and laptop computers sold since descend from it.",
        specs: {
          Processor: "Intel 8088, 4.77 MHz",
          Memory: "16 KB as supplied; expandable to 256 KB",
          Storage: "Cassette port; optional 5.25-inch floppy drives (160 KB per disk)",
          "Display / output": "Monochrome text display or colour graphics adaptor",
          "Weight / size": "Desktop system unit with separate keyboard and monitor",
          "Launch price": "US$1,565 for the base model (1981)",
        },
        references: [
          {
            title: "The IBM PC",
            publisher: "IBM",
            url: "https://www.ibm.com/history/personal-computer",
            kind: "institution",
          },
          {
            title: "Timeline of Computer History: 1981",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1981/",
            kind: "museum",
          },
        ],
      },
      {
        id: "apple-macintosh",
        name: "Apple Macintosh",
        year: 1984,
        maker: "Apple Computer",
        origin: "United States",
        summary:
          "A compact all-in-one computer operated with a mouse, windows, icons and menus, launched on 24 January 1984.",
        context:
          "The graphical interface drew on research at Xerox’s Palo Alto Research Center and on Apple’s own costly Lisa of 1983. The Macintosh put those ideas into a machine an individual could buy, and laser printers and page-layout software soon made it the tool of desktop publishing.",
        significance:
          "It is generally regarded as the computer that made the graphical interface the normal way to use one.",
        specs: {
          Processor: "Motorola 68000, about 8 MHz",
          Memory: "128 KB",
          Storage: "One built-in 3.5-inch floppy drive (400 KB per disk)",
          "Display / output": "Built-in 9-inch monochrome screen, 512 × 342 pixels",
          "Weight / size": "About 7.5 kg (16.5 lb)",
          "Launch price": "US$2,495 (1984)",
        },
        references: [
          {
            title: "Timeline of Computer History: 1984",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1984/",
            kind: "museum",
          },
        ],
      },
      {
        id: "imac-g3",
        name: "iMac",
        year: 1998,
        maker: "Apple Computer",
        origin: "United States",
        summary:
          "A translucent, brightly coloured all-in-one computer sold as the simplest way to get on to the internet.",
        context:
          "Apple was in financial difficulty when the iMac went on sale in August 1998, soon after Steve Jobs’s return to the company. It dropped the floppy disk drive and older connectors in favour of the new USB standard, a decision criticised at the time and soon copied.",
        significance:
          "It is widely credited with reviving Apple and with treating the home computer as a designed object for a household that wanted the web.",
        specs: {
          Processor: "PowerPC G3, 233 MHz",
          Memory: "32 MB",
          Storage: "4 GB hard disk and CD-ROM drive; no floppy drive",
          "Display / output": "Built-in 15-inch colour CRT",
          "Weight / size": "About 17 kg (38 lb)",
          "Launch price": "US$1,299 (1998)",
        },
        references: [
          {
            title: "Timeline of Computer History: 1998",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1998/",
            kind: "museum",
          },
        ],
      },
      {
        id: "raspberry-pi-model-b",
        name: "Raspberry Pi Model B",
        year: 2012,
        maker: "Raspberry Pi Foundation",
        origin: "United Kingdom",
        summary:
          "A bare, credit-card-sized computer priced at US$35, released in 2012 to encourage young people to programme.",
        context:
          "The Raspberry Pi used the kind of low-power ARM chip found in mobile phones and plugged into a television and keyboard. Intended for classrooms, it was taken up at once by hobbyists and engineers, and the millionth board was shipped within about two years.",
        significance:
          "It shows how far the cost of computing has fallen: a complete computer, many times more capable than the machines above, for the price of a book.",
        specs: {
          Processor: "Broadcom BCM2835 system-on-a-chip with a 700 MHz ARM11 core",
          Memory: "256 MB at launch",
          Storage: "SD memory card",
          "Display / output": "HDMI or composite video to a television or monitor",
          "Weight / size": "45 g; a board roughly the size of a credit card",
          "Launch price": "US$35 (2012)",
        },
        references: [
          {
            title: "Timeline of Computer History: 2012",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/2012/",
            kind: "museum",
          },
          {
            title: "About us",
            publisher: "Raspberry Pi Foundation",
            url: "https://www.raspberrypi.org/about/",
            kind: "institution",
          },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────── MOBILE PHONES
  {
    slug: "mobile-phones",
    name: "Mobile Phones",
    tagline: "The brick, the candy bar, the keyboard and the sheet of glass.",
    intro: [
      "The first hand-held mobile phone weighed as much as a bag of sugar, talked for half an hour and cost as much as a used car. Forty years later the mobile phone is the most widely owned piece of technology on Earth, and for most people in Africa, Asia and Latin America it is also their first and only computer.",
      "These eight handsets trace that change, from analogue voice calls to digital networks, text messages, email, the touchscreen and 5G.",
    ],
    specFields: [
      "Network",
      "Weight",
      "Display",
      "Battery",
      "Signature features",
      "Launch price",
    ],
    items: [
      {
        id: "motorola-dynatac-8000x",
        name: "Motorola DynaTAC 8000X",
        year: 1983,
        maker: "Motorola",
        origin: "United States",
        summary:
          "The first hand-held cellular phone approved for sale, cleared by the US Federal Communications Commission on 21 September 1983.",
        context:
          "Motorola’s Martin Cooper demonstrated a working prototype in New York on 3 April 1973; a decade of development followed before a product reached the shops. Commercial cellular networks were by then already running for car phones, in Tokyo from 1979 and in the Nordic countries from 1981.",
        significance:
          "It is widely regarded as the device that turned the telephone from something tied to a place into something carried by a person.",
        specs: {
          Network: "Analogue cellular (AMPS, first generation)",
          Weight: "About 28 oz (roughly 800 g)",
          Display: "Red LED numeric display",
          Battery: "About 30 minutes’ talk time; around 10 hours to recharge",
          "Signature features": "Memory for 30 phone numbers",
          "Launch price": "US$3,995 (1984)",
        },
        references: [
          {
            title: "Cell Phone Development",
            publisher: "Motorola Solutions",
            url: "https://www.motorolasolutions.com/en_us/about/history/explore-motorola-heritage/cell-phone-development.html",
            kind: "institution",
          },
        ],
      },
      {
        id: "nokia-1011",
        name: "Nokia 1011",
        year: 1992,
        maker: "Nokia",
        origin: "Finland",
        summary:
          "The first mass-produced handset for GSM, the digital mobile standard that went on to cover most of the world.",
        context:
          "GSM was developed as a common European standard so that one phone, identified by a removable SIM card, could work across national borders. The first GSM call was made in Finland in 1991, and the Nokia 1011 worked in 14 countries when it went on sale the following year.",
        significance:
          "The handset matters less than the standard it served: GSM became the basis of mobile networks across Africa, Asia and Europe.",
        specs: {
          Network: "GSM 900 (digital, second generation)",
          Weight: "0.47 kg",
          Display: "Monochrome alphanumeric LCD",
          Battery: "Not documented",
          "Signature features": "SIM card; international roaming; extendable aerial",
          "Launch price": "Not documented",
        },
        references: [
          {
            title: "Nokia 1011 Mobile Telephone, 1992–1994",
            publisher: "Science Museum Group Collection",
            url: "https://collection.sciencemuseumgroup.org.uk/objects/co8361832/nokia-1011-mobile-telephone-1992-1994",
            kind: "museum",
          },
        ],
      },
      {
        id: "ibm-simon",
        name: "IBM Simon Personal Communicator",
        year: 1994,
        maker: "IBM, sold by BellSouth",
        origin: "United States",
        summary:
          "A mobile phone with a touchscreen, a stylus and built-in applications, sold in the United States from 16 August 1994.",
        context:
          "The Simon combined a phone with the functions of an electronic organiser: calendar, address book, notes, sketching and the sending and receiving of faxes. It was heavy, its battery lasted about an hour, and it was withdrawn after roughly six months and some 50,000 sales.",
        significance:
          "Museums now describe it as the first smartphone, although the word did not exist when it was sold.",
        specs: {
          Network: "Analogue cellular (AMPS)",
          Weight: "About 0.5 kg",
          Display: "Monochrome LCD touchscreen, used with a stylus",
          Battery: "About one hour’s talk time",
          "Signature features": "Calendar, address book, notes, sketch pad, fax, memory-card slot",
          "Launch price": "US$899 with a service contract (1994)",
        },
        references: [
          {
            title: "Simon Says: Be Smart",
            publisher: "Science Museum, London",
            url: "https://blog.sciencemuseum.org.uk/simon-says-be-smart/",
            kind: "museum",
          },
          {
            title: "Simon Mobile Communicator, 1994–1995",
            publisher: "Science Museum Group Collection",
            url: "https://collection.sciencemuseumgroup.org.uk/objects/co8361064/simon-mobile-communicator-1994-1995",
            kind: "museum",
          },
        ],
      },
      {
        id: "nokia-3310",
        name: "Nokia 3310",
        year: 2000,
        maker: "Nokia",
        origin: "Finland",
        summary:
          "A compact, hard-wearing GSM phone with swappable covers, long text messages and the game Snake II, launched in 2000.",
        context:
          "The 3310 belonged to the years when mobile phones became ordinary possessions. Those were also the years in which GSM networks opened across Africa; in Nigeria, GSM services began in August 2001, and mobile subscriptions overtook the country’s fixed telephone lines within a short time.",
        significance:
          "With well over 100 million sold, it has come to stand for the simple, durable handset that first put a telephone in the hands of much of the world.",
        specs: {
          Network: "GSM 900/1800 (dual band)",
          Weight: "133 g",
          Display: "Monochrome LCD, 84 × 48 pixels",
          Battery: "Removable 900 mAh battery; several days on standby",
          "Signature features": "Changeable covers; long SMS; Snake II and other games",
          "Launch price": "Not documented",
        },
        references: [
          {
            title: "Nokia 3310 dual-band mobile cellular telephone with O2 SIM card",
            publisher: "Science Museum Group Collection",
            url: "https://collection.sciencemuseumgroup.org.uk/objects/co8226943/nokia-3310-dual-band-mobile-cellular-telephone-with-o2-sim-card-mobile-telephone",
            kind: "museum",
          },
        ],
      },
      {
        id: "blackberry-5810",
        name: "BlackBerry 5810",
        year: 2002,
        maker: "Research In Motion",
        origin: "Canada",
        summary:
          "The first BlackBerry that was a phone as well as an email device, released in 2002.",
        context:
          "Research In Motion, of Waterloo, Ontario, had built its name on two-way pagers that delivered email automatically to a small thumb-operated keyboard. The 5810 added voice calls over GSM, though only through a plug-in headset.",
        significance:
          "The BlackBerry is widely seen as the device that made mobile email a working habit and, with it, the expectation of being reachable at all hours.",
        specs: {
          Network: "GSM with GPRS data",
          Weight: "Not documented",
          Display: "Monochrome LCD",
          Battery: "Not documented",
          "Signature features": "Thumb-typed QWERTY keyboard; ‘push’ email; calls by headset only",
          "Launch price": "Not documented",
        },
        references: [
          {
            title: "BlackBerry 5810 GSM wireless device",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/collections/catalog/102716259",
            kind: "museum",
          },
        ],
      },
      {
        id: "apple-iphone",
        name: "iPhone",
        year: 2007,
        maker: "Apple",
        origin: "United States",
        summary:
          "A phone, music player and web browser behind a single finger-operated touchscreen, unveiled on 9 January 2007 and sold from 29 June.",
        context:
          "Earlier smartphones relied on small keyboards or a stylus. The iPhone replaced both with a multi-touch screen and a full web browser. It launched without third-party applications; the App Store followed in July 2008.",
        significance:
          "It is generally regarded as the design that set the pattern for almost every smartphone since.",
        specs: {
          Network: "GSM with EDGE data (2G); Wi-Fi",
          Weight: "135 g",
          Display: "3.5-inch multi-touch screen, 320 × 480 pixels",
          Battery: "Up to 8 hours’ talk time (manufacturer’s figure)",
          "Signature features": "Multi-touch interface; full web browser; 2-megapixel camera",
          "Launch price": "US$499 (4 GB) or US$599 (8 GB) with a two-year contract (2007)",
        },
        references: [
          {
            title: "Apple Reinvents the Phone with iPhone",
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
        ],
      },
      {
        id: "htc-dream",
        name: "HTC Dream (T-Mobile G1)",
        year: 2008,
        maker: "HTC, with Google’s Android software",
        origin: "Taiwan",
        summary:
          "The first phone to run Android, on sale in the United States from 22 October 2008.",
        context:
          "Android was developed by Google and a group of handset makers and network operators as software that any manufacturer could use. The Taiwanese-built Dream paired a touchscreen with a slide-out keyboard.",
        significance:
          "Android’s open licensing let manufacturers, many of them Chinese, build smartphones at every price, and it became the operating system of most of the world’s phones, including the great majority in Africa.",
        specs: {
          Network: "3G (UMTS/HSDPA); Wi-Fi",
          Weight: "158 g",
          Display: "3.2-inch touchscreen, 320 × 480 pixels",
          Battery: "Removable 1,150 mAh battery",
          "Signature features": "Android 1.0; slide-out QWERTY keyboard; trackball; app market",
          "Launch price": "US$179 with a two-year contract (2008)",
        },
        references: [
          {
            title: "The first Android-powered phone",
            publisher: "Google Official Blog",
            url: "https://googleblog.blogspot.com/2008/09/first-android-powered-phone.html",
            kind: "primary",
          },
        ],
      },
      {
        id: "samsung-galaxy-s10-5g",
        name: "Samsung Galaxy S10 5G",
        year: 2019,
        maker: "Samsung Electronics",
        origin: "South Korea",
        summary:
          "Samsung’s first 5G smartphone, sold in South Korea from 5 April 2019 as that country’s 5G networks opened to the public.",
        context:
          "South Korea’s three mobile operators switched on 5G services for consumers in April 2019, among the first in the world to do so. The phone built for them had a screen nearly twice the diagonal of the first iPhone’s and a battery several times the size.",
        significance:
          "It marks the point at which the handset had become a pocket computer with a fast, permanent data connection, and the voice call only one of its functions.",
        specs: {
          Network: "5G, with 4G LTE fallback; Wi-Fi",
          Weight: "198 g",
          Display: "6.7-inch AMOLED touchscreen, Quad HD+",
          Battery: "4,500 mAh",
          "Signature features": "Six cameras including depth sensors; wireless charging",
          "Launch price": "Not documented",
        },
        references: [
          {
            title:
              "The Next Generation Speed and Performance Starts with Galaxy S10 5G, Samsung’s First 5G Smartphone on the Market",
            publisher: "Samsung Newsroom",
            url: "https://news.samsung.com/global/the-next-generation-speed-and-performance-starts-with-galaxy-s10-5g-samsungs-first-5g-smartphone-on-the-market",
            kind: "primary",
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────── INTERNET
  {
    slug: "internet",
    name: "The Internet",
    tagline: "Two letters sent between two computers, and what grew from them.",
    intro: [
      "The internet began as a research network linking a handful of American universities. It became a worldwide utility through a series of separate inventions: a common language for networks, a way of publishing pages, a browser anyone could use, radio links for the home, and cables laid along the ocean floor.",
      "Its spread was uneven. Much of Africa waited until the 2000s for the undersea cables that made access fast and affordable, and most Africans who are online today got there by mobile phone rather than by computer.",
    ],
    specFields: [
      "Year introduced",
      "Created by",
      "Typical speed / scale",
      "Users at the time",
      "Access method",
    ],
    items: [
      {
        id: "arpanet",
        name: "ARPANET",
        year: 1969,
        maker: "US Advanced Research Projects Agency (ARPA), with Bolt Beranek and Newman",
        origin: "United States",
        summary:
          "The first wide-area packet-switched computer network, which carried its first message on 29 October 1969.",
        context:
          "ARPA wanted the research centres it funded to share scarce computers. The first link joined the University of California, Los Angeles, to the Stanford Research Institute; the system crashed after two letters of the word ‘login’ had been sent. By the end of 1969 four sites were connected.",
        significance:
          "It is regarded as the direct ancestor of the internet, proving that breaking data into packets was a practical way to connect different computers.",
        specs: {
          "Year introduced": "1969",
          "Created by": "ARPA; network hardware by Bolt Beranek and Newman",
          "Typical speed / scale": "50 kilobits per second on leased telephone lines",
          "Users at the time": "Four host computers by December 1969",
          "Access method": "Terminals at research computers linked through dedicated minicomputers",
        },
        references: [
          {
            title: "Internet History of the 1960s",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/internethistory/1960s/",
            kind: "museum",
          },
          {
            title: "ARPANET",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/topic/ARPANET",
            kind: "reference",
          },
        ],
      },
      {
        id: "tcp-ip",
        name: "TCP/IP",
        year: 1983,
        maker: "Vinton Cerf and Robert Kahn, with many collaborators",
        origin: "United States",
        summary:
          "The shared set of rules that lets separate networks pass data to one another, adopted across the ARPANET on 1 January 1983.",
        context:
          "By the 1970s there were several packet networks, by wire, radio and satellite, that could not talk to each other. Cerf and Kahn set out a common protocol in a 1974 paper; researchers in several countries refined it over the following decade.",
        significance:
          "The switch of 1983 is often called the birth of the internet proper: a network of networks rather than a single network.",
        specs: {
          "Year introduced": "Described in 1974; adopted on the ARPANET on 1 January 1983",
          "Created by": "Vinton Cerf and Robert Kahn",
          "Typical speed / scale": "Independent of speed; designed to join unlike networks",
          "Users at the time": "A few hundred host computers",
          "Access method": "University, government and research computers",
        },
        references: [
          {
            title: "A Brief History of the Internet",
            publisher: "Internet Society",
            url: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/",
            kind: "institution",
          },
          {
            title: "Internet History of the 1980s",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/internethistory/1980s/",
            kind: "museum",
          },
          {
            title: "Vint Cerf",
            publisher: "Internet Hall of Fame",
            url: "https://www.internethalloffame.org/inductee/vint-cerf/",
            kind: "institution",
          },
        ],
      },
      {
        id: "world-wide-web",
        name: "The World Wide Web",
        year: 1989,
        maker: "Tim Berners-Lee, with Robert Cailliau, at CERN",
        origin: "Switzerland",
        summary:
          "A system of linked pages, each with its own address, proposed at CERN in March 1989 and running by the end of 1990.",
        context:
          "Berners-Lee, a British scientist at the European particle physics laboratory near Geneva, wanted a way for researchers to share documents across different computers. He wrote the first web server and browser on a NeXT computer. On 30 April 1993 CERN placed the software in the public domain.",
        significance:
          "The web turned the internet from a tool for specialists into a publishing medium open to anyone; CERN’s decision to give it away is widely seen as decisive.",
        specs: {
          "Year introduced": "Proposed 1989; first server and browser running by end of 1990",
          "Created by": "Tim Berners-Lee and Robert Cailliau, CERN",
          "Typical speed / scale": "One server at first, a NeXT computer at CERN",
          "Users at the time": "Physicists at CERN and collaborating laboratories",
          "Access method": "Browser on a workstation; text-only browser on other machines",
        },
        references: [
          {
            title: "A short history of the Web",
            publisher: "CERN",
            url: "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/",
            kind: "institution",
          },
          {
            title: "Tim Berners-Lee",
            publisher: "Internet Hall of Fame",
            url: "https://www.internethalloffame.org/inductee/tim-berners-lee/",
            kind: "institution",
          },
        ],
      },
      {
        id: "ncsa-mosaic",
        name: "Mosaic",
        year: 1993,
        maker:
          "National Center for Supercomputing Applications, University of Illinois (Marc Andreessen, Eric Bina and colleagues)",
        origin: "United States",
        summary:
          "A free web browser that showed pictures alongside text and could be installed on ordinary computers, released in 1993.",
        context:
          "Earlier browsers were mostly confined to specialist workstations. Mosaic was easy to install, ran on Unix, Windows and Macintosh machines, and was improved release after release in response to its users. Several of its authors went on to found Netscape.",
        significance:
          "It is widely credited with opening the web to the general public and setting off the commercial internet of the mid-1990s.",
        specs: {
          "Year introduced": "1993",
          "Created by": "NCSA, University of Illinois at Urbana-Champaign",
          "Typical speed / scale": "Dial-up modems of the day: 14.4 kilobits per second or less",
          "Users at the time": "More than 5,000 downloads a month by December 1993",
          "Access method": "Desktop computer on a campus network or dial-up line",
        },
        references: [
          {
            title: "NCSA Mosaic",
            publisher: "National Center for Supercomputing Applications, University of Illinois",
            url: "https://www.ncsa.illinois.edu/research/project-highlights/ncsa-mosaic/",
            kind: "university",
          },
          {
            title: "Internet History of the 1990s",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/internethistory/1990s/",
            kind: "museum",
          },
        ],
      },
      {
        id: "wi-fi-and-broadband",
        name: "Wi-Fi and home broadband",
        year: 1999,
        maker: "IEEE 802.11 working group; Wi-Fi Alliance",
        origin: "International",
        summary:
          "A wireless networking standard fast enough for everyday use, agreed in 1999 as always-on broadband lines began to replace dial-up.",
        context:
          "The first 802.11 standard of 1997 was slow and equipment from different makers did not always work together. The 802.11b revision of 1999 raised the speed to 11 megabits per second, and an industry group formed that year to test and certify products; it adopted the name Wi-Fi in 2000.",
        significance:
          "Together, broadband and Wi-Fi made the internet something permanently present in a building rather than a call placed from one desk.",
        specs: {
          "Year introduced": "1999 (IEEE 802.11b)",
          "Created by": "IEEE 802.11 working group; certified by the Wi-Fi Alliance",
          "Typical speed / scale": "Up to 11 megabits per second over tens of metres",
          "Users at the time": "An estimated 400 million people online worldwide in 2000",
          "Access method": "Laptop or desktop with a radio card, via a wireless router",
        },
        references: [
          {
            title: "History",
            publisher: "Wi-Fi Alliance",
            url: "https://www.wi-fi.org/history",
            kind: "institution",
          },
          {
            title: "The Evolution of Wi-Fi Technology and Standards",
            publisher: "IEEE Standards Association",
            url: "https://standards.ieee.org/beyond-standards/the-evolution-of-wi-fi-technology-and-standards/",
            kind: "institution",
          },
        ],
      },
      {
        id: "undersea-cables-west-africa",
        name: "Undersea cables reach West Africa",
        year: 2002,
        maker:
          "SAT-3/WASC consortium of telecommunications operators; later private ventures including MainOne",
        origin: "International",
        summary:
          "Fibre-optic cables along the Atlantic seabed that linked West and southern Africa directly to Europe, beginning with SAT-3/WASC in 2002.",
        context:
          "Until then most African internet traffic travelled by expensive, slow satellite links. SAT-3/WASC, roughly 14,000 km long, ran from Portugal to South Africa with landings at Dakar, Accra, Cotonou, Lagos, Douala and other coastal cities. In 2010 the privately financed MainOne cable, founded by the Nigerian engineer Funke Opeke, opened between Portugal and Lagos with a landing in Ghana, and further systems followed.",
        significance:
          "The cables are widely credited with cutting the wholesale cost of bandwidth in West Africa and making possible the growth of the region’s internet businesses.",
        specs: {
          "Year introduced": "2002 (SAT-3/WASC); 2010 (MainOne)",
          "Created by": "A consortium of national telecom operators; MainOne Cable Company",
          "Typical speed / scale": "Design capacity of about 120 gigabits per second (SAT-3/WASC)",
          "Users at the time": "Not documented",
          "Access method": "Coastal landing stations feeding national networks",
        },
        references: [
          {
            title: "SAT-3/WASC",
            publisher: "TeleGeography Submarine Cable Map",
            url: "https://www.submarinecablemap.com/submarine-cable/sat-3wasc",
            kind: "reference",
          },
          {
            title: "MainOne",
            publisher: "TeleGeography Submarine Cable Map",
            url: "https://www.submarinecablemap.com/submarine-cable/mainone",
            kind: "reference",
          },
        ],
      },
      {
        id: "social-web",
        name: "The social web",
        year: 2004,
        maker: "Facebook, YouTube, Twitter and other platforms",
        origin: "United States",
        summary:
          "Websites whose content is supplied by their own users, which grew from a student directory in 2004 to services used by billions.",
        context:
          "Facebook opened to Harvard students in February 2004; YouTube followed in 2005 and Twitter in 2006. Broadband and camera phones made it easy to publish words, photographs and video without technical skill. Facebook reported one billion monthly users in October 2012.",
        significance:
          "Social platforms changed how news travels and how movements organise, and they are also widely criticised for spreading falsehood and for the scale of personal data they collect.",
        specs: {
          "Year introduced": "2004 (Facebook); 2005 (YouTube); 2006 (Twitter)",
          "Created by": "Private companies, most founded in the United States",
          "Typical speed / scale": "One billion monthly Facebook users by October 2012",
          "Users at the time": "About one billion people online worldwide in 2005",
          "Access method": "Web browser, then mobile apps",
        },
        references: [
          {
            title: "One Billion People on Facebook",
            publisher: "Meta",
            url: "https://about.fb.com/news/2012/10/one-billion-people-on-facebook/",
            kind: "primary",
          },
          {
            title: "Statistics",
            publisher: "International Telecommunication Union",
            url: "https://www.itu.int/en/ITU-D/Statistics/Pages/stat/default.aspx",
            kind: "institution",
          },
        ],
      },
      {
        id: "mobile-internet",
        name: "The mobile internet",
        year: 2009,
        maker: "Mobile network operators and the 3GPP standards partnership",
        origin: "International",
        summary:
          "Fast data over mobile networks, which from about 2009 made the phone the main way most of the world goes online.",
        context:
          "Third-generation networks had offered mobile data since the early 2000s. The first commercial 4G LTE services opened in Stockholm and Oslo in December 2009, and cheap Android handsets spread quickly afterwards. In much of Africa and South Asia, where fixed lines to homes are rare, mobile broadband was the first internet connection people had.",
        significance:
          "It carried the internet beyond those who owned a computer. The International Telecommunication Union estimated that 5.4 billion people were online in 2023, about two-thirds of humanity, though only some 37 per cent of people in Africa.",
        specs: {
          "Year introduced": "2009 (first commercial 4G LTE networks)",
          "Created by": "Network operators working to 3GPP standards",
          "Typical speed / scale": "Tens of megabits per second on 4G",
          "Users at the time": "An estimated 5.4 billion people online by 2023",
          "Access method": "Smartphone on a mobile data plan",
        },
        references: [
          {
            title: "Measuring digital development: Facts and Figures 2023",
            publisher: "International Telecommunication Union",
            url: "https://www.itu.int/itu-d/reports/statistics/facts-figures-2023/",
            kind: "institution",
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────── ARTIFICIAL INTELLIGENCE
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    tagline: "Seventy years of trying to make machines reason, see and write.",
    intro: [
      "The ambition to build a thinking machine is as old as the computer. Its history is not a steady climb: periods of confident prediction were followed by disappointment and lost funding, and the methods in favour changed completely, from hand-written rules to systems that learn from examples.",
      "These eight milestones follow that path. What separates the later ones from the earlier is less a new idea than the arrival of very large quantities of data and of computing power.",
    ],
    specFields: [
      "Created by",
      "Approach",
      "Hardware",
      "Scale",
      "Landmark result",
      "Public access",
    ],
    items: [
      {
        id: "dartmouth-workshop",
        name: "The Dartmouth workshop",
        year: 1956,
        maker: "John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon",
        origin: "United States",
        summary:
          "A summer research meeting at Dartmouth College in 1956 whose proposal gave the field of artificial intelligence its name.",
        context:
          "Six years earlier the British mathematician Alan Turing had asked whether machines can think and proposed a test based on conversation. The Dartmouth organisers, in a proposal written in 1955, argued that every aspect of learning could in principle be described precisely enough for a machine to simulate it.",
        significance:
          "The meeting is conventionally treated as the founding event of AI as a discipline, though it produced no single breakthrough.",
        specs: {
          "Created by": "McCarthy, Minsky, Rochester and Shannon",
          Approach: "Symbolic reasoning: intelligence as the manipulation of logic and symbols",
          Hardware: "—",
          Scale: "A summer workshop of about ten invited researchers",
          "Landmark result": "Coined the term ‘artificial intelligence’",
          "Public access": "—",
        },
        references: [
          {
            title: "Timeline of Computer History: AI & Robotics",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/ai-robotics/",
            kind: "museum",
          },
          {
            title: "Artificial Intelligence (AI) Coined at Dartmouth",
            publisher: "Dartmouth College",
            url: "https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth",
            kind: "university",
          },
        ],
      },
      {
        id: "eliza",
        name: "ELIZA",
        year: 1966,
        maker: "Joseph Weizenbaum, Massachusetts Institute of Technology",
        origin: "United States",
        summary:
          "An early conversational programme that imitated a psychotherapist by turning the user’s own statements back into questions.",
        context:
          "ELIZA understood nothing: it searched typed sentences for keywords and replied from a script of templates. Weizenbaum was disturbed to find that people who knew this still confided in it and credited it with understanding.",
        significance:
          "It is remembered as the first chatbot and as an early warning, issued by its own author, about how readily people attribute a mind to a machine.",
        specs: {
          "Created by": "Joseph Weizenbaum, MIT",
          Approach: "Keyword matching and scripted reply templates; no learning",
          Hardware: "IBM 7094 mainframe on MIT’s time-sharing system",
          Scale: "A short script of rules for each conversational role",
          "Landmark result": "Some users believed they were conversing with a person",
          "Public access": "MIT time-sharing users; widely re-implemented later",
        },
        references: [
          {
            title: "Timeline of Computer History: 1966",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1966/",
            kind: "museum",
          },
        ],
      },
      {
        id: "mycin",
        name: "MYCIN",
        year: 1972,
        maker: "Edward Shortliffe and colleagues, Stanford University",
        origin: "United States",
        summary:
          "An ‘expert system’, begun at Stanford in 1972, that advised doctors on the diagnosis and antibiotic treatment of serious bacterial infections.",
        context:
          "Expert systems tried to capture a specialist’s knowledge as hundreds of if–then rules. MYCIN questioned a physician about a patient, weighed its rules with numerical ‘certainty factors’ and could explain its reasoning. In evaluations its recommendations compared well with those of specialists.",
        significance:
          "It became the model for the commercial expert systems of the 1980s; it was never used in routine care, and the cost of writing and maintaining rules by hand came to be seen as the approach’s limit.",
        specs: {
          "Created by": "Edward Shortliffe and the Stanford Heuristic Programming Project",
          Approach: "Rule-based reasoning with certainty factors",
          Hardware: "DEC PDP-10 time-sharing computer",
          Scale: "About 200 rules at first, growing to roughly 500",
          "Landmark result": "Advice rated comparable to that of infectious-disease specialists",
          "Public access": "Research system; never used in routine clinical practice",
        },
        references: [
          {
            title: "MYCIN",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/technology/MYCIN",
            kind: "reference",
          },
          {
            title: "Some Expert Systems Need Common Sense",
            publisher: "John McCarthy, Stanford University",
            url: "https://www-formal.stanford.edu/jmc/someneed/someneed.html",
            kind: "university",
          },
        ],
      },
      {
        id: "deep-blue",
        name: "Deep Blue",
        year: 1997,
        maker: "IBM",
        origin: "United States",
        summary:
          "The IBM chess computer that defeated the world champion Garry Kasparov in a six-game match in New York in May 1997.",
        context:
          "Kasparov had beaten an earlier version of the machine in 1996. The rebuilt Deep Blue won the 1997 rematch by 3½ points to 2½. It played by brute calculation, examining some 200 million positions a second, guided by rules tuned with the help of grandmasters.",
        significance:
          "The match is often read as a symbolic moment for machine capability, though Deep Blue’s method, exhaustive search on special hardware, had little in common with the learning systems that came later.",
        specs: {
          "Created by": "IBM Research (Feng-hsiung Hsu, Murray Campbell and colleagues)",
          Approach: "Massive search of possible moves with a hand-tuned evaluation",
          Hardware: "IBM RS/6000 SP supercomputer with custom chess chips",
          Scale: "About 200 million chess positions evaluated per second",
          "Landmark result": "Beat Garry Kasparov 3½–2½, May 1997",
          "Public access": "—",
        },
        references: [
          {
            title: "Deep Blue",
            publisher: "IBM",
            url: "https://www.ibm.com/history/deep-blue",
            kind: "institution",
          },
          {
            title: "Timeline of Computer History: 1997",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1997/",
            kind: "museum",
          },
          {
            title: "Deep Blue",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/topic/Deep-Blue",
            kind: "reference",
          },
        ],
      },
      {
        id: "alexnet",
        name: "AlexNet",
        year: 2012,
        maker: "Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, University of Toronto",
        origin: "Canada",
        summary:
          "A deep neural network that won the 2012 ImageNet image-recognition contest by a wide margin.",
        context:
          "Neural networks, loosely modelled on the brain, had been studied since the 1950s but were out of fashion. ImageNet, a collection of labelled photographs assembled under Fei-Fei Li, supplied the training data, and graphics chips made for video games supplied the computing power.",
        significance:
          "The result is widely regarded as the start of the deep-learning era: within a few years most of the field had moved to neural networks.",
        specs: {
          "Created by": "Krizhevsky, Sutskever and Hinton, University of Toronto",
          Approach: "Deep convolutional neural network trained on labelled images",
          Hardware: "Two Nvidia GTX 580 graphics cards; five to six days of training",
          Scale: "About 60 million parameters; 1.2 million training images",
          "Landmark result": "15.3% top-five error at ImageNet 2012; runner-up 26.2%",
          "Public access": "Published as a research paper",
        },
        references: [
          {
            title: "ImageNet Classification with Deep Convolutional Neural Networks",
            publisher: "Advances in Neural Information Processing Systems 25 (NeurIPS 2012)",
            url: "https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html",
            kind: "journal",
          },
          {
            title: "CHM Releases AlexNet Source Code",
            publisher: "Computer History Museum",
            url: "https://computerhistory.org/blog/chm-releases-alexnet-source-code/",
            kind: "museum",
          },
        ],
      },
      {
        id: "alphago",
        name: "AlphaGo",
        year: 2016,
        maker: "DeepMind",
        origin: "United Kingdom",
        summary:
          "The programme that beat Lee Sedol, one of the world’s strongest Go players, by four games to one in Seoul in March 2016.",
        context:
          "Go, played for more than two thousand years across East Asia, has far too many possible positions for the exhaustive search that worked in chess. AlphaGo combined neural networks trained on human games with further training by playing against itself.",
        significance:
          "Many researchers had expected the feat to be a decade away; it is widely seen as evidence that learning systems could master problems once thought to need human intuition.",
        specs: {
          "Created by": "DeepMind, London (owned by Google)",
          Approach: "Deep neural networks with tree search and reinforcement learning",
          Hardware: "Distributed version described in 2016: 1,202 CPUs and 176 GPUs",
          Scale: "Trained on about 30 million positions from human games, then self-play",
          "Landmark result": "Beat Lee Sedol 4–1, Seoul, March 2016",
          "Public access": "Not released; methods published in Nature",
        },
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
            url: "https://deepmind.google/research/alphago/",
            kind: "institution",
          },
        ],
      },
      {
        id: "transformer",
        name: "The Transformer",
        year: 2017,
        maker: "Ashish Vaswani and seven co-authors at Google and the University of Toronto",
        origin: "United States",
        summary:
          "A neural-network design, set out in the 2017 paper ‘Attention Is All You Need’, that processes all the words of a passage in relation to one another at once.",
        context:
          "Earlier language models read text one word after another, which was slow and lost track of long-range connections. The Transformer’s ‘attention’ mechanism lets every word be weighed against every other, and it trains efficiently on many processors in parallel.",
        significance:
          "Presented as an improvement in machine translation, it became the basis of almost all the large language models that followed.",
        specs: {
          "Created by": "Vaswani and colleagues, Google Brain and Google Research",
          Approach: "Self-attention in place of step-by-step sequence processing",
          Hardware: "Eight Nvidia P100 GPUs; 3.5 days of training for the large model",
          Scale: "65 million parameters (base model); 213 million (large model)",
          "Landmark result": "28.4 BLEU on English-to-German translation, a record at the time",
          "Public access": "Paper published openly; code released by the authors",
        },
        references: [
          {
            title: "Attention Is All You Need",
            publisher: "arXiv (Cornell University)",
            url: "https://arxiv.org/abs/1706.03762",
            kind: "journal",
          },
          {
            title: "Attention Is All You Need",
            publisher: "Advances in Neural Information Processing Systems 30 (NeurIPS 2017)",
            url: "https://papers.nips.cc/paper_files/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html",
            kind: "journal",
          },
        ],
      },
      {
        id: "chatgpt",
        name: "ChatGPT",
        year: 2022,
        maker: "OpenAI",
        origin: "United States",
        summary:
          "A conversational AI system released free to the public on 30 November 2022, able to answer questions and draft text and computer code on request.",
        context:
          "ChatGPT was built on a large Transformer language model trained to predict text and then tuned with human feedback. Its maker reported a million users within five days. Such systems can state falsehoods fluently, and their training on published writing and their effects on work and education remain matters of dispute.",
        significance:
          "It is widely seen as the moment generative AI reached the general public, prompting heavy investment, rival products and efforts at regulation.",
        specs: {
          "Created by": "OpenAI, San Francisco",
          Approach: "Large Transformer language model, fine-tuned with human feedback",
          Hardware: "Not documented",
          Scale: "Not documented",
          "Landmark result": "One million users within five days of release (OpenAI’s figure)",
          "Public access": "Free research preview through a web browser",
        },
        references: [
          {
            title: "Introducing ChatGPT",
            publisher: "OpenAI",
            url: "https://openai.com/index/chatgpt/",
            kind: "primary",
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────── GAMING
  {
    slug: "gaming",
    name: "Gaming",
    tagline: "From two paddles and a square ball to the console in every pocket.",
    intro: [
      "Video games began as a curiosity in bars and amusement arcades and grew into one of the largest entertainment industries in the world. Each generation of hardware changed who played and where: in the arcade, in the living room, on the bus, with the whole family, and finally on the telephone.",
      "Japan, not the United States, set the direction of the industry for much of this history. Today most of the world’s players, including the great majority in Africa, play on mobile phones, and studios such as Maliyo Games in Lagos and Kiro’o Games in Yaoundé make games for that audience.",
    ],
    specFields: [
      "Processor",
      "Graphics",
      "Media",
      "Launch price",
      "Units sold",
      "Defining game",
    ],
    items: [
      {
        id: "pong",
        name: "Pong",
        year: 1972,
        maker: "Atari (designed by Allan Alcorn)",
        origin: "United States",
        summary:
          "A coin-operated electronic table-tennis game, the first video game to become a commercial hit.",
        context:
          "Atari’s founder Nolan Bushnell set the newly hired engineer Allan Alcorn to build a simple bat-and-ball game. Test machines placed in Californian bars proved so popular that Atari put it into production. The Magnavox Odyssey, a home console released the same year, already had a similar tennis game, and Atari later paid Magnavox for a licence.",
        significance:
          "Pong is generally regarded as the game that established video gaming as a business.",
        specs: {
          Processor: "None: built from discrete logic chips, with no microprocessor",
          Graphics: "Black-and-white television screen; two paddles, a ball and a score",
          Media: "—",
          "Launch price": "25 US cents a play",
          "Units sold": "Not documented",
          "Defining game": "Pong",
        },
        references: [
          {
            title: "Pong",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/pong/",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 1972",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1972/",
            kind: "museum",
          },
          {
            title: "Pong",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/topic/Pong",
            kind: "reference",
          },
        ],
      },
      {
        id: "atari-2600",
        name: "Atari 2600 (Video Computer System)",
        year: 1977,
        maker: "Atari",
        origin: "United States",
        summary:
          "A home console that played different games from interchangeable cartridges, launched in 1977.",
        context:
          "Earlier home machines played only the games built into them. The Video Computer System, later renamed the 2600, separated the console from the game. A flood of poor-quality cartridges contributed to a collapse of the North American games market in 1983.",
        significance:
          "It is widely credited with establishing the cartridge console as the pattern for home gaming, and it stayed in production for some fifteen years.",
        specs: {
          Processor: "MOS Technology 6507, 8-bit, about 1.19 MHz; 128 bytes of memory",
          Graphics: "Custom Television Interface Adaptor chip; simple colour blocks",
          Media: "ROM cartridges",
          "Launch price": "About US$199 (1977)",
          "Units sold": "More than 20 million; some estimates reach about 30 million",
          "Defining game": "Space Invaders (home version, 1980)",
        },
        references: [
          {
            title: "Atari 2600 Game System",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/toys/atari-2600-game-system/",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 1977",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1977/",
            kind: "museum",
          },
        ],
      },
      {
        id: "nintendo-famicom-nes",
        name: "Nintendo Family Computer / Nintendo Entertainment System",
        year: 1983,
        maker: "Nintendo",
        origin: "Japan",
        summary:
          "Nintendo’s 8-bit home console, released in Japan as the Family Computer in July 1983 and in the United States as the NES in 1985.",
        context:
          "The Famicom arrived in Japan in the year the American market collapsed. For its launch abroad Nintendo redesigned the machine and controlled which games could be published for it. Super Mario Bros., released in 1985, became one of the best-selling games yet made.",
        significance:
          "It is widely credited with reviving the console business outside Japan and shifting the industry’s centre to Japanese companies for a generation.",
        specs: {
          Processor: "Ricoh 2A03, 8-bit (based on the MOS 6502), about 1.79 MHz",
          Graphics: "256 × 240 pixels; tile-and-sprite colour graphics",
          Media: "ROM cartridges",
          "Launch price": "¥14,800 in Japan (1983)",
          "Units sold": "61.91 million (Nintendo’s figure)",
          "Defining game": "Super Mario Bros. (1985)",
        },
        references: [
          {
            title: "Dedicated Video Game Sales Units",
            publisher: "Nintendo Co., Ltd.",
            url: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html",
            kind: "primary",
          },
          {
            title: "Timeline of Computer History: 1985",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1985/",
            kind: "museum",
          },
          {
            title: "Super Mario Bros.",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/super-mario-bros/",
            kind: "museum",
          },
        ],
      },
      {
        id: "nintendo-game-boy",
        name: "Game Boy",
        year: 1989,
        maker: "Nintendo (team led by Gunpei Yokoi)",
        origin: "Japan",
        summary:
          "A hand-held console with interchangeable cartridges and a small monochrome screen, released in 1989.",
        context:
          "The Game Boy’s screen was unlit and showed only four shades of grey-green at a time when rivals offered colour. Nintendo chose cheap, proven parts and long battery life instead. The puzzle game Tetris, designed in Moscow by Alexey Pajitnov, was packaged with the machine.",
        significance:
          "It is often cited as a demonstration that convenience and good games matter more than technical power; more than 100 million were sold.",
        specs: {
          Processor: "Sharp 8-bit processor, about 4.19 MHz",
          Graphics: "Reflective LCD, 160 × 144 pixels, four shades",
          Media: "ROM cartridges",
          "Launch price": "¥12,500 in Japan (1989)",
          "Units sold": "118.69 million, including Game Boy Color (Nintendo’s figure)",
          "Defining game": "Tetris (1989)",
        },
        references: [
          {
            title: "Nintendo Game Boy",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/toys/nintendo-game-boy/",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 1989",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1989/",
            kind: "museum",
          },
          {
            title: "Tetris",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/tetris/",
            kind: "museum",
          },
        ],
      },
      {
        id: "sony-playstation",
        name: "PlayStation",
        year: 1994,
        maker: "Sony Computer Entertainment",
        origin: "Japan",
        summary:
          "Sony’s first console, built for three-dimensional graphics and games on compact disc, released in Japan on 3 December 1994.",
        context:
          "The PlayStation grew out of an abandoned project to build a CD drive for a Nintendo console. Discs were cheaper to make than cartridges and held far more, which drew game publishers, and Sony marketed the machine to teenagers and adults as much as to children.",
        significance:
          "It is widely seen as the console that made 3D games standard and broadened the audience for gaming; it was the first to sell more than 100 million units.",
        specs: {
          Processor: "32-bit MIPS R3000A-family processor, about 33.9 MHz",
          Graphics: "Real-time 3D polygon graphics",
          Media: "CD-ROM; memory cards for saved games",
          "Launch price": "¥39,800 in Japan (1994); US$299 in the United States (1995)",
          "Units sold": "More than 102 million (Sony’s figure)",
          "Defining game": "Final Fantasy VII (1997)",
        },
        references: [
          {
            title: "Business Data & Sales",
            publisher: "Sony Interactive Entertainment",
            url: "https://sonyinteractive.com/en/our-company/business-data-sales/",
            kind: "primary",
          },
          {
            title: "Final Fantasy VII",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/final-fantasy-vii/",
            kind: "museum",
          },
        ],
      },
      {
        id: "nintendo-wii",
        name: "Wii",
        year: 2006,
        maker: "Nintendo",
        origin: "Japan",
        summary:
          "A console played by swinging and pointing a wireless motion-sensing controller, released in November 2006.",
        context:
          "Rather than compete with Sony and Microsoft on graphics, Nintendo built a modest machine around a controller that anyone could understand: to play tennis, the player swung an arm. Wii Sports was packaged with the console in most countries.",
        significance:
          "It is widely credited with drawing in people who had never played video games, including older adults and whole families.",
        specs: {
          Processor: "IBM PowerPC-based ‘Broadway’ processor, 729 MHz",
          Graphics: "Standard definition, up to 480p",
          Media: "12 cm optical discs; downloadable games",
          "Launch price": "US$249.99 (2006)",
          "Units sold": "101.63 million (Nintendo’s figure)",
          "Defining game": "Wii Sports (2006)",
        },
        references: [
          {
            title: "Dedicated Video Game Sales Units",
            publisher: "Nintendo Co., Ltd.",
            url: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html",
            kind: "primary",
          },
          {
            title: "Wii Sports",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/wii-sports/",
            kind: "museum",
          },
          {
            title: "Timeline of Computer History: 2006",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/2006/",
            kind: "museum",
          },
        ],
      },
      {
        id: "smartphone-gaming",
        name: "The App Store and smartphone gaming",
        year: 2008,
        maker: "Apple’s App Store, followed by Google’s Android Market",
        origin: "United States",
        summary:
          "Online shops built into the phone, opened in 2008, that turned the smartphone into the most widely owned games machine.",
        context:
          "Apple’s App Store opened on 10 July 2008 and recorded ten million downloads in its first weekend. Games were cheap or free and needed no separate console. Angry Birds, made by the Finnish studio Rovio and released in December 2009, was among the first to reach a worldwide audience.",
        significance:
          "Mobile games brought in players far beyond the console market, particularly in Asia, Africa and Latin America, and popularised the ‘free-to-play’ model paid for by advertising and in-game purchases.",
        specs: {
          Processor: "The phone’s own ARM processor (412 MHz in the iPhone 3G)",
          Graphics: "The phone’s touchscreen (320 × 480 pixels on early iPhones)",
          Media: "Digital download",
          "Launch price": "Games free or from US$0.99",
          "Units sold": "—",
          "Defining game": "Angry Birds (2009)",
        },
        references: [
          {
            title: "iPhone 3G on Sale Tomorrow",
            publisher: "Apple",
            url: "https://www.apple.com/newsroom/2008/07/10iPhone-3G-on-Sale-Tomorrow/",
            kind: "primary",
          },
          {
            title: "iPhone App Store Downloads Top 10 Million in First Weekend",
            publisher: "Apple",
            url: "https://www.apple.com/newsroom/2008/07/14iPhone-App-Store-Downloads-Top-10-Million-in-First-Weekend/",
            kind: "primary",
          },
          {
            title: "Angry Birds",
            publisher: "The Strong National Museum of Play",
            url: "https://www.museumofplay.org/games/angry-birds/",
            kind: "museum",
          },
        ],
      },
      {
        id: "nintendo-switch",
        name: "Nintendo Switch",
        year: 2017,
        maker: "Nintendo",
        origin: "Japan",
        summary:
          "A hybrid console, released on 3 March 2017, that works both as a hand-held and, placed in a dock, as a home console on a television.",
        context:
          "The Switch joined Nintendo’s separate home and portable lines into one machine, built around a tablet-like screen with detachable controllers. It launched alongside The Legend of Zelda: Breath of the Wild.",
        significance:
          "It is among the best-selling games machines ever made, and it showed that a dedicated console could still thrive beside the smartphone.",
        specs: {
          Processor: "Custom Nvidia Tegra processor",
          Graphics: "6.2-inch touchscreen, 1280 × 720; up to 1080p on a television",
          Media: "Game cards and digital download",
          "Launch price": "US$299.99 (2017)",
          "Units sold": "More than 157 million (Nintendo’s figure to September 2026)",
          "Defining game": "The Legend of Zelda: Breath of the Wild (2017)",
        },
        references: [
          {
            title: "Dedicated Video Game Sales Units",
            publisher: "Nintendo Co., Ltd.",
            url: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html",
            kind: "primary",
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────── TRANSPORTATION
  {
    slug: "transportation",
    name: "Transportation",
    tagline: "How the twentieth century shrank the distance between places.",
    intro: [
      "In 1900 most people lived and died within a few days’ walk of where they were born. Powered flight, the affordable car, the jet airliner and the high-speed train changed the scale of ordinary life, and with it the shape of cities, the pattern of trade and the composition of the air.",
      "The seven machines here run from a wood-and-muslin aeroplane that flew for twelve seconds to an electric railway across the Horn of Africa.",
    ],
    specFields: ["Power", "Speed", "Capacity", "Range", "Numbers built", "Launch price"],
    items: [
      {
        id: "wright-flyer",
        name: "Wright Flyer",
        year: 1903,
        maker: "Wilbur and Orville Wright",
        origin: "United States",
        summary:
          "The aeroplane in which the Wright brothers made the first sustained, controlled, powered flights, at Kitty Hawk, North Carolina, on 17 December 1903.",
        context:
          "The Wrights, bicycle makers from Dayton, Ohio, spent four years on gliders and wind-tunnel tests before adding an engine. Orville’s first flight lasted 12 seconds and covered 36 metres; the fourth and longest, by Wilbur, covered 260 metres in 59 seconds.",
        significance:
          "The Wrights’ lasting contribution is generally held to be control: a pilot could steer and balance the machine in three dimensions, the basis of every aeroplane since.",
        specs: {
          Power: "12-horsepower four-cylinder petrol engine driving two propellers",
          Speed: "Roughly 30 mph (48 km/h) through the air",
          Capacity: "One pilot, lying prone",
          Range: "Longest flight 260 m (852 ft)",
          "Numbers built": "One",
          "Launch price": "Not documented",
        },
        references: [
          {
            title: "1903 Wright Flyer",
            publisher: "Smithsonian National Air and Space Museum",
            url: "https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000",
            kind: "museum",
          },
        ],
      },
      {
        id: "ford-model-t",
        name: "Ford Model T",
        year: 1908,
        maker: "Ford Motor Company",
        origin: "United States",
        summary:
          "A simple, sturdy car, introduced on 1 October 1908, that mass production made cheap enough for ordinary families.",
        context:
          "Early motor cars were hand-built luxuries. Ford designed the Model T for rough rural roads and easy repair, and from 1913 built it on a moving assembly line at Highland Park, Michigan. The price fell from US$850 to under US$300, and the car was assembled in many countries.",
        significance:
          "It is widely seen as the car that made motoring a mass habit and the assembly line the model for twentieth-century industry.",
        specs: {
          Power: "Four-cylinder petrol engine, about 20 horsepower",
          Speed: "About 40 mph (65 km/h)",
          Capacity: "Five people in the touring car",
          Range: "About 20 miles per US gallon",
          "Numbers built": "More than 15 million, 1908–27",
          "Launch price": "US$850 (1908)",
        },
        references: [
          {
            title: "Ford’s Model T: A Car for the Great Multitude",
            publisher: "The Henry Ford",
            url: "https://www.thehenryford.org/collections/explore/articles/fords-model-t",
            kind: "museum",
          },
          {
            title: "Model T",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/technology/Model-T",
            kind: "reference",
          },
        ],
      },
      {
        id: "de-havilland-comet",
        name: "de Havilland Comet",
        year: 1952,
        maker: "de Havilland Aircraft Company",
        origin: "United Kingdom",
        summary:
          "The first jet airliner to carry fare-paying passengers, which entered service between London and Johannesburg on 2 May 1952.",
        context:
          "The Comet flew higher and much faster than the propeller airliners of its day. That first service crossed Africa by way of Rome, Beirut, Khartoum, Entebbe and Livingstone. In 1954, after two aircraft broke up in flight, the fleet was grounded; investigators traced the cause to metal fatigue in the pressurised cabin.",
        significance:
          "It opened the jet age, and the inquiry into its failures shaped how every later airliner was designed and tested. Redesigned Comets returned to service in 1958, by which time the Boeing 707 was arriving.",
        specs: {
          Power: "Four de Havilland Ghost turbojet engines",
          Speed: "About 450–490 mph (725–790 km/h) cruising; sources vary",
          Capacity: "36 passengers (Comet 1)",
          Range: "About 1,500 miles (2,400 km); sources vary",
          "Numbers built": "Not documented",
          "Launch price": "Not documented",
        },
        references: [
          {
            title: "De Havilland Comet 1 & 2",
            publisher: "BAE Systems Heritage",
            url: "https://www.baesystems.com/en/heritage/de-havilland-comet-1---2",
            kind: "institution",
          },
        ],
      },
      {
        id: "shinkansen-0-series",
        name: "Tōkaidō Shinkansen (0 Series)",
        year: 1964,
        maker: "Japanese National Railways",
        origin: "Japan",
        summary:
          "The world’s first high-speed railway, opened between Tokyo and Osaka on 1 October 1964, days before the Tokyo Olympic Games.",
        context:
          "Japan’s main rail corridor was saturated, and many abroad thought railways a declining technology. Japanese National Railways built a new line of some 515 km with no level crossings, on which electric trains ran at up to 210 km/h. The World Bank lent part of the cost.",
        significance:
          "It showed that trains could compete with aircraft between cities, and it became the model for high-speed lines in France, Spain, China and elsewhere. The line reports no passenger deaths from train accidents in its history.",
        specs: {
          Power: "Electric, 25 kV AC overhead line; motors on every car",
          Speed: "210 km/h (130 mph) in service at opening",
          Capacity: "Twelve-car trains at opening",
          Range: "515 km route, Tokyo to Shin-Osaka",
          "Numbers built": "More than 3,000 cars of the 0 Series, 1960s–80s",
          "Launch price": "—",
        },
        references: [
          {
            title: "Shinkansen",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/topic/Shinkansen",
            kind: "reference",
          },
          {
            title: "About the Shinkansen",
            publisher: "Central Japan Railway Company",
            url: "https://global.jr-central.co.jp/en/company/about_shinkansen/",
            kind: "institution",
          },
        ],
      },
      {
        id: "boeing-747",
        name: "Boeing 747",
        year: 1970,
        maker: "Boeing",
        origin: "United States",
        summary:
          "The first wide-body ‘jumbo jet’, which entered service with Pan American World Airways on 22 January 1970.",
        context:
          "Pan Am ordered 25 of the aircraft in 1966 before it had been built, and Boeing constructed a new factory at Everett, Washington, to assemble it. With two aisles and more than twice the seats of earlier jets, it lowered the cost of carrying each passenger.",
        significance:
          "The 747 is widely credited with bringing long-distance air travel within reach of people of ordinary means. Production ended in 2022 after 1,574 aircraft.",
        specs: {
          Power: "Four Pratt & Whitney JT9D turbofan engines (747-100)",
          Speed: "About 900 km/h (roughly Mach 0.85) cruising",
          Capacity: "About 360–370 passengers in early mixed-class layouts",
          Range: "Roughly 8,500–9,800 km (747-100; sources vary)",
          "Numbers built": "1,574 of all versions, 1968–2022",
          "Launch price": "US$525 million for Pan Am’s launch order of 25 (1966)",
        },
        references: [
          {
            title:
              "Boeing, Atlas Air Celebrate Delivery of Final 747, an Airplane that Transformed Aviation and Global Air Travel",
            publisher: "Boeing",
            url: "https://investors.boeing.com/investors/news/press-release-details/2023/Boeing-Atlas-Air-Celebrate-Delivery-of-Final-747-an-Airplane-that-Transformed-Aviation-and-Global-Air-Travel/default.aspx",
            kind: "primary",
          },
          {
            title: "Up To Speed",
            publisher: "Smithsonian National Air and Space Museum",
            url: "https://airandspace.si.edu/air-and-space-quarterly/spring-2023/speed",
            kind: "museum",
          },
        ],
      },
      {
        id: "nissan-leaf",
        name: "Nissan Leaf",
        year: 2010,
        maker: "Nissan",
        origin: "Japan",
        summary:
          "A five-seat battery-electric family car sold in volume from December 2010.",
        context:
          "Electric cars were common around 1900 and then all but vanished. Lithium-ion batteries, whose inventors shared the 2019 Nobel Prize in Chemistry, made them practical again. The Leaf was designed from the outset as an electric car, and by 2020 Nissan had sold half a million.",
        significance:
          "It is often cited as the first modern electric car built for a mass market, ahead of the wider shift that followed. That shift has in turn raised demand for battery minerals, including cobalt mined in the Democratic Republic of the Congo.",
        specs: {
          Power: "80 kW electric motor; 24 kWh lithium-ion battery",
          Speed: "145 km/h (90 mph) top speed",
          Capacity: "Five people",
          Range: "200 km on Japan’s JC08 test cycle; less in everyday driving",
          "Numbers built": "More than 500,000 sold by late 2020",
          "Launch price": "¥3,764,250 in Japan, before subsidies (2010)",
        },
        references: [
          {
            title: "100% Electric Zero-emission Nissan LEAF Debuts in Japan",
            publisher: "Nissan Motor Corporation",
            url: "https://global.nissannews.com/en/releases/101203-01-e",
            kind: "primary",
          },
          {
            title: "A decade of innovation: the Nissan LEAF’s incredible journey",
            publisher: "Nissan Motor Corporation",
            url: "https://www.nissan-global.com/EN/STORIES/RELEASES/nissan-leaf-10years/",
            kind: "primary",
          },
          {
            title: "The Nobel Prize in Chemistry 2019",
            publisher: "Nobel Prize Outreach",
            url: "https://www.nobelprize.org/prizes/chemistry/2019/summary/",
            kind: "institution",
          },
        ],
      },
      {
        id: "addis-ababa-djibouti-railway",
        name: "Addis Ababa–Djibouti Railway",
        year: 2016,
        maker:
          "Ethiopian Railways Corporation and Djibouti’s national railway; built by China Railway Group and China Civil Engineering Construction Corporation",
        origin: "Ethiopia and Djibouti",
        summary:
          "A 753 km electrified standard-gauge railway linking landlocked Ethiopia’s capital to the port of Djibouti, inaugurated in October 2016.",
        context:
          "The line replaced a metre-gauge railway built under French direction in the early twentieth century, which had fallen into disuse. Chinese contractors built the new line and Chinese banks lent most of the cost. Full commercial operation began on 1 January 2018.",
        significance:
          "It links Ethiopia to the port through which most of its foreign trade passes, cutting a road journey of days to hours, and is frequently cited both as a model of new African infrastructure and in debates about the debts that paid for it.",
        specs: {
          Power: "Electric, 25 kV AC overhead line",
          Speed: "120 km/h for passenger trains; 80 km/h for freight",
          Capacity: "Not documented",
          Range: "753 km route, with 45 stations",
          "Numbers built": "—",
          "Launch price": "Project cost reported at between US$3.4 billion and US$5.1 billion",
        },
        references: [
          {
            title: "Addis Ababa–Djibouti Railway",
            publisher: "Global Infrastructure Hub (G20)",
            url: "https://www.gihub.org/connectivity-across-borders/case-studies/addis-ababa-djibouti-railway",
            kind: "institution",
          },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────── COMMUNICATION
  {
    slug: "communication",
    name: "Communication",
    tagline: "Voice, picture and money, sent faster than anyone could carry them.",
    intro: [
      "For most of history a message travelled no faster than a horse or a ship. The telegraph broke that limit in the nineteenth century, and each generation since has added something: the human voice, broadcasting to millions, live pictures across oceans, written messages that arrive in seconds.",
      "The most recent chapters were written as much in Nairobi and Lagos as in California. Mobile money, sent by text message on the simplest of phones, was proved in Kenya before it spread to the rest of the world.",
    ],
    specFields: [
      "Medium",
      "Signal",
      "Reach",
      "Speed",
      "Adoption milestone",
      "Cost to user",
    ],
    items: [
      {
        id: "telephone",
        name: "The telephone",
        year: 1876,
        maker: "Alexander Graham Bell, with Thomas Watson",
        origin: "United States",
        summary:
          "An instrument that carried the human voice along a wire, patented by Alexander Graham Bell on 7 March 1876.",
        context:
          "The electric telegraph had carried coded messages since the 1840s, and several inventors were working on the transmission of speech. Three days after his patent was granted, Bell spoke the first intelligible sentence by telephone to his assistant in the next room. Who deserves credit for the invention has been argued ever since: Elisha Gray filed a rival claim on the same day as Bell, and Antonio Meucci had filed notice of a voice-transmitting device in 1871.",
        significance:
          "The telephone made conversation at a distance an everyday act and created the wired networks over which much later communication, including the early internet, would travel.",
        specs: {
          Medium: "Copper wire",
          Signal: "Analogue electrical current varying with the voice",
          Reach: "Between rooms in 1876; across the United States by 1915",
          Speed: "Instant, two-way conversation",
          "Adoption milestone": "First transcontinental call in the United States, 1915",
          "Cost to user": "Not documented",
        },
        references: [
          {
            title: "Alexander Graham Bell Family Papers",
            publisher: "Library of Congress",
            url: "https://www.loc.gov/collections/alexander-graham-bell-papers/",
            kind: "archive",
          },
          {
            title: "Telephone",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/technology/telephone",
            kind: "reference",
          },
        ],
      },
      {
        id: "radio",
        name: "Radio",
        year: 1901,
        maker: "Guglielmo Marconi and many others",
        origin: "Italy and United Kingdom",
        summary:
          "Communication by radio waves without wires, which Guglielmo Marconi reported sending across the Atlantic in December 1901.",
        context:
          "Radio rested on the work of many hands, among them Heinrich Hertz in Germany and Jagadish Chandra Bose in Calcutta, who demonstrated short radio waves in 1895. Marconi turned it into a business, first for ships and telegrams. Broadcasting to the public began around 1920, and the BBC started daily transmissions in November 1922.",
        significance:
          "Radio was the first medium to reach a whole population at once, literate or not, and in much of Africa it remains the most widely used source of news.",
        specs: {
          Medium: "Radio waves through the air",
          Signal: "Morse code at first; voice and music from the 1920s",
          Reach: "Across the Atlantic by 1901, by Marconi’s account; worldwide on short wave by the 1930s",
          Speed: "Instant, one sender to many listeners",
          "Adoption milestone": "Regular public broadcasting from the early 1920s",
          "Cost to user": "Free to air once a receiver was bought",
        },
        references: [
          {
            title: "Guglielmo Marconi – Biographical",
            publisher: "Nobel Prize Outreach",
            url: "https://www.nobelprize.org/prizes/physics/1909/marconi/biographical/",
            kind: "institution",
          },
          {
            title: "Guglielmo Marconi",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/biography/Guglielmo-Marconi",
            kind: "reference",
          },
        ],
      },
      {
        id: "television",
        name: "Television",
        year: 1936,
        maker: "John Logie Baird, EMI, the BBC and many others",
        origin: "United Kingdom",
        summary:
          "Moving pictures broadcast to the home, offered as a regular public service by the BBC from Alexandra Palace in London on 2 November 1936.",
        context:
          "Television had no single inventor. John Logie Baird demonstrated a mechanical system in London in 1926; Kenjiro Takayanagi in Japan, and Philo Farnsworth and Vladimir Zworykin in the United States, developed electronic ones. In Africa, Western Nigeria Television began broadcasting from Ibadan on 31 October 1959, the first television service in tropical Africa.",
        significance:
          "Television became the dominant mass medium of the later twentieth century, shaping politics, advertising and shared national moments.",
        specs: {
          Medium: "Radio waves through the air; later cable and satellite",
          Signal: "Analogue picture of 405 lines on the BBC’s electronic system, with sound",
          Reach: "The London area at first",
          Speed: "Instant, one sender to many viewers",
          "Adoption milestone": "Western Nigeria Television on air from Ibadan, 1959",
          "Cost to user": "Not documented",
        },
        references: [
          {
            title: "The story of BBC Television",
            publisher: "BBC",
            url: "https://www.bbc.co.uk/historyofthebbc/research/story-of-bbc-television/",
            kind: "institution",
          },
          {
            title: "Gateway to Africa: The History of Television Service in Late Colonial Nigeria",
            publisher: "Cambridge University Press",
            url: "https://www.cambridge.org/core/journals/africa-bibliography/article/gateway-to-africa-the-history-of-television-service-in-late-colonial-nigeria/23A85015BEF39464C73FF9F10595BDE7",
            kind: "journal",
          },
          {
            title: "Television",
            publisher: "Encyclopaedia Britannica",
            url: "https://www.britannica.com/technology/television-technology",
            kind: "reference",
          },
        ],
      },
      {
        id: "telstar-1",
        name: "Telstar 1",
        year: 1962,
        maker: "American Telephone and Telegraph Company (Bell Telephone Laboratories); launched by NASA",
        origin: "United States",
        summary:
          "The first active communications satellite, launched on 10 July 1962, which relayed the first live television pictures across the Atlantic.",
        context:
          "Telstar received a signal from the ground, amplified it and sent it back down, linking stations in the United States, France and Britain. Because it circled the Earth in a low orbit it could be used for only part of each pass. Its electronics were damaged by radiation within months.",
        significance:
          "It demonstrated that satellites could carry telephone calls and television between continents, the basis of the global satellite networks that followed from 1965.",
        specs: {
          Medium: "Microwave radio relayed by satellite",
          Signal: "Analogue television or telephone channels",
          Reach: "North America to Western Europe",
          Speed: "Live, but only while the satellite was in view of both shores",
          "Adoption milestone": "First live transatlantic television, July 1962",
          "Cost to user": "—",
        },
        references: [
          {
            title: "Telstar",
            publisher: "Smithsonian National Air and Space Museum",
            url: "https://airandspace.si.edu/collection-objects/communications-satellite-telstar/nasm_A20070113000",
            kind: "museum",
          },
        ],
      },
      {
        id: "email",
        name: "Network email",
        year: 1971,
        maker: "Ray Tomlinson, Bolt Beranek and Newman",
        origin: "United States",
        summary:
          "Messages sent from a user of one computer to a user of another across a network, first achieved on the ARPANET in 1971.",
        context:
          "People sharing a single large computer could already leave notes for one another. Ray Tomlinson adapted such a programme to send a message between two machines, and chose the @ sign to separate the user’s name from the name of the computer.",
        significance:
          "Email quickly became the most used application on the early network, and it is still the common denominator of online communication.",
        specs: {
          Medium: "Computer networks",
          Signal: "Digital text",
          Reach: "Computers on the ARPANET at first; any internet address later",
          Speed: "Seconds to minutes",
          "Adoption milestone": "The leading use of the ARPANET within a few years",
          "Cost to user": "No charge per message for users at connected institutions",
        },
        references: [
          {
            title: "Raymond Tomlinson",
            publisher: "Internet Hall of Fame",
            url: "https://www.internethalloffame.org/inductee/raymond-tomlinson/",
            kind: "institution",
          },
          {
            title: "Timeline of Computer History: 1971",
            publisher: "Computer History Museum",
            url: "https://www.computerhistory.org/timeline/1971/",
            kind: "museum",
          },
        ],
      },
      {
        id: "sms",
        name: "SMS text messaging",
        year: 1992,
        maker: "GSM standards group; first message sent on the Vodafone network",
        origin: "United Kingdom",
        summary:
          "Short written messages between mobile phones, the first of which was sent in Britain on 3 December 1992.",
        context:
          "The Short Message Service was written into the GSM standard as a minor feature, limited to 160 characters. The engineer Neil Papworth sent the first message, ‘Merry Christmas’, from a computer to the phone of a Vodafone colleague, Richard Jarvis.",
        significance:
          "Texting became a principal means of everyday contact worldwide, and because it works on the most basic handset it became the channel for services such as mobile money across Africa.",
        specs: {
          Medium: "Mobile phone networks",
          Signal: "Digital text, up to 160 characters a message",
          Reach: "Any GSM handset",
          Speed: "Seconds",
          "Adoption milestone": "First message sent, 3 December 1992",
          "Cost to user": "Charged per message; price varied by operator",
        },
        references: [
          {
            title: "25th anniversary of the first text message",
            publisher: "Vodafone",
            url: "https://www.vodafone.com/news/newsroom/technology/25-anniversary-text-message",
            kind: "primary",
          },
        ],
      },
      {
        id: "m-pesa",
        name: "M-Pesa",
        year: 2007,
        maker: "Safaricom and Vodafone",
        origin: "Kenya",
        summary:
          "A service launched in Kenya in March 2007 that lets people store and send money using an ordinary mobile phone.",
        context:
          "Most Kenyans then had no bank account, but many had a phone. With M-Pesa (‘pesa’ is Swahili for money) a customer hands cash to a local agent, usually a shopkeeper, and can then send it from the phone’s menu to any other phone. The service worked on basic handsets and needed no internet connection.",
        significance:
          "M-Pesa is widely regarded as the most successful mobile-money system in the world and a case of a technology pioneered in Africa and then adopted elsewhere. By 2021 it had about 50 million active customers in seven African countries.",
        specs: {
          Medium: "Mobile phone networks, through a menu on the SIM card",
          Signal: "Digital transaction messages",
          Reach: "Kenya at launch; seven African countries by 2021",
          Speed: "Seconds",
          "Adoption milestone": "About 50 million monthly active customers, 2021",
          "Cost to user": "Small fees on transfers and withdrawals; no bank account needed",
        },
        references: [
          {
            title: "M-Pesa celebrates reaching 50 million customers",
            publisher: "Vodafone",
            url: "https://www.vodafone.com/news/newsroom/services/m-pesa-celebrates-reaching-50-million-customers",
            kind: "primary",
          },
          {
            title: "M-PESA",
            publisher: "Safaricom",
            url: "https://www.safaricom.co.ke/main-mpesa",
            kind: "primary",
          },
        ],
      },
      {
        id: "whatsapp",
        name: "WhatsApp",
        year: 2009,
        maker: "WhatsApp Inc. (Jan Koum and Brian Acton); owned by Meta since 2014",
        origin: "United States",
        summary:
          "A smartphone messaging application founded in 2009 that sends text, voice, pictures and calls over the internet instead of by SMS.",
        context:
          "By using a phone’s data connection, WhatsApp avoided per-message and international charges, which made it especially popular in Africa, South Asia, Latin America and Europe. Facebook, now Meta, bought the company in 2014. End-to-end encryption was applied to all messages in 2016.",
        significance:
          "With more than two billion users reported in 2020, it is among the most widely used communication tools ever built, serving families, small traders and political campaigns alike, and it is also a recurrent channel for rumour and misinformation.",
        specs: {
          Medium: "The internet, by mobile data or Wi-Fi",
          Signal: "Encrypted digital text, voice, images and video",
          Reach: "Any smartphone with an internet connection",
          Speed: "Seconds",
          "Adoption milestone": "More than two billion users, February 2020",
          "Cost to user": "Free of charge, apart from the cost of data",
        },
        references: [
          {
            title: "Two Billion Users — Connecting the World Privately",
            publisher: "Meta",
            url: "https://about.fb.com/news/2020/02/two-billion-users/",
            kind: "primary",
          },
          {
            title: "Facebook to Acquire WhatsApp",
            publisher: "Meta",
            url: "https://about.fb.com/news/2014/02/facebook-to-acquire-whatsapp/",
            kind: "primary",
          },
        ],
      },
    ],
  },
];
