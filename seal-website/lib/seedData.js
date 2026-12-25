import { withBasePath } from "./basePath";

export const FACULTY = [
  {
    name: "Prof. Debdeep Mukhopadhyay",
    title: "Professor",
    department: "Department of Computer Science & Engineering",
    institute: "IIT Kharagpur",
    email: "debdeep@cse.iitkgp.ac.in",
    profileUrl: "http://cse.iitkgp.ac.in/~debdeep/",
    researchAreas: ["Hardware Security", "Cryptographic Hardware", "Side-Channel Attacks", "PUFs"],
    photo: withBasePath("/images/faculty/debdeep-mukhopadhyay.jpg"),
  },
  {
    name: "Prof. Sarani Bhattacharya",
    title: "Assistant Professor Grade-I",
    department: "Department of Computer Science & Engineering",
    institute: "IIT Kharagpur",
    email: "sarani@cse.iitkgp.ac.in",
    profileUrl: "https://www.iitkgp.ac.in/department/CS/faculty/cs-sarani",
    researchAreas: ["Micro-architectural Security", "Computer Architecture", "Computer Security", "Side-Channel Attacks"],
    photo: withBasePath("/images/faculty/sarani-bhattacharya.jpg"),
  },
];

// Not a sheet-backed section - this is a single, hand-maintained entry for
// the lab's own coordinator, rendered in its own section on the People page
// right after Faculty.
export const LAB_COORDINATOR = {
  name: "Joydeep Chowdhury",
  title: "Lab In-Charge",
  blurb: "SEAL's uptime is Joydeep Da's full-time job.",
  photo: withBasePath("/images/faculty/joydeep-chowdhury.jpg"),
};

export const CURRENT_STUDENTS = [
  { name: "Balija V. Sreekanth", degree: "PhD", researchArea: "VLSI Design for Hardware Security" },
  { name: "Rijoy Mukherjee", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Akashdeep Saha", degree: "PhD", researchArea: "Hardware Obfuscation" },
  { name: "Soumyadyuti Ghosh", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Kuheli Pratihar", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Suvadeep Hazra", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Chandan Kumar Chaudhari", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Debadrita Talapatra", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Ayushi Rastogi", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Sayani Sinha", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Animesh Singh", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Shubhi Shukla", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Bhuvnesh Chaturvedi", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Soumi Chatterjee", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Smita Das", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Tishya Sharma Sarkar", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Nimish Mishra", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Siddhartha Chowdhury", degree: "PhD", researchArea: "Lightweight Elliptic Curve Cryptography" },
  { name: "Sivappriya M", degree: "PhD", researchArea: "Hardware Security" },
  { name: "Suparnakanti Das", degree: "Sponsored PhD", researchArea: "Hardware Security" },
  { name: "Y. Raghuvamshi", degree: "Sponsored PhD", researchArea: "Hardware Security" },
  { name: "Subhrangshu Sekhar Das", degree: "Sponsored PhD", researchArea: "Hardware Security" },
  { name: "Souvik Sonar", degree: "Sponsored PhD", researchArea: "Hardware Security" },
  { name: "Poulami Das", degree: "MS", researchArea: "Hardware Security" },
  { name: "Abhishek Chakraborty", degree: "MS", researchArea: "Hardware Security" },
  { name: "Vidya Govindan", degree: "MS", researchArea: "Hardware Security" },
  { name: "Pallabi Ghosh", degree: "MS", researchArea: "Hardware Security" },
  { name: "Aniket Roy", degree: "MS", researchArea: "Hardware Security" },
  { name: "Pallavi Anand", degree: "MS", researchArea: "Hardware Security" },
  { name: "Anupam Mandal", degree: "MS", researchArea: "Hardware Security" },
  { name: "Yash Shrivasatava", degree: "MTech", researchArea: "Hardware Security" },
  { name: "Tanujay Saha", degree: "MTech", researchArea: "Hardware Security" },
  { name: "Aditya Kumar Chaudhary", degree: "MTech", researchArea: "Hardware Security" },
  { name: "Boopal Sridhar", degree: "MTech", researchArea: "Hardware Security" },
  { name: "Anvar Khan", degree: "MTech", researchArea: "Hardware Security" },
];

export const ALUMNI = [
  { name: "Santosh Ghosh", degree: "PhD" },
  { name: "Sk. Subidh Ali", degree: "PhD" },
  { name: "Chester Rebeiro", degree: "PhD" },
  { name: "Ruchira Naskar", degree: "PhD" },
  { name: "Anju P. Johnson", degree: "PhD" },
  { name: "Bodhisatwa Mazumdar", degree: "PhD" },
  { name: "Durga Prasad Sahoo", degree: "PhD" },
  { name: "Sikhar Patranabis", degree: "PhD" },
  { name: "Debapriya Basu Roy", degree: "PhD" },
  { name: "Urbi Chatterjee", degree: "PhD" },
  { name: "Manaar Alam", degree: "PhD" },
  { name: "Sayandeep Saha", degree: "PhD" },
  { name: "Mainak Mandal", degree: "MS" },
  { name: "Sujoy Sinha Roy", degree: "MS" },
  { name: "Souvik Kolay", degree: "MS" },
  { name: "Suvadeep Hajra", degree: "MS" },
  { name: "Indrasish Saha", degree: "MS" },
  { name: "Ayan Palchaudhuri", degree: "MS" },
  { name: "Praveen Kumar Vadnala", degree: "PostDoc" },
  { name: "Phuong Ha Nguyen", degree: "PostDoc" },
  { name: "Radhamanjari Samanta", degree: "PostDoc" },
  { name: "Nilanjan Datta", degree: "PostDoc" },
  { name: "Prabhat Kumar Khushwaha", degree: "PostDoc" },
  { name: "Aswini Kumar Patra", degree: "MTech" },
  { name: "Harshal Tupsamudre", degree: "MTech" },
  { name: "Shikha Bisht", degree: "MTech" },
];

export const PAPERS = [
  // 2018 Journals
  { title: "Customized Instructions for Protection Against Memory Integrity Attacks", authors: "Debapriya Basu Roy, Manaar Alam, Sarani Bhattacharya, Vidya Govindan, Francesco Regazzoni, Debdeep Mukhopadhyay", venue: "IEEE", year: 2018, type: "journal" },
  { title: "Building PUF based Authentication and Key Exchange Protocol for IoT without Explicit CRPs in Verifier Database", authors: "Urbi Chatterjee, Vidya Govindan, Rajat Sadhukhan, Debdeep Mukhopadhyay, Debashis Mahata, Mukesh M. Prabhu", venue: "IEEE", year: 2018, type: "journal" },
  { title: "ExpFault: An Automated Framework for Exploitable Fault Characterization in Block Ciphers", authors: "Sayandeep Saha, Debdeep Mukhopadhyay, Pallab Dasgupta", venue: "IACR Trans. Cryptogr. Hardw. Embed. Syst.", year: 2018, type: "journal" },
  { title: "Lightweight and Side-channel Secure 4×4 S-Boxes from Cellular Automata Rules", authors: "Ashrujit Ghoshal, Rajat Sadhukhan, Sikhar Patranabis, Nilanjan Datta, Stjepan Picek, Debdeep Mukhopadhyay", venue: "IACR", year: 2018, type: "journal" },
  { title: "A Hardware Trojan Attack on FPGA-Based Cryptographic Key Generation: Impact and Detection", authors: "V Govindan, P Santikellur, AK Chaudhary", venue: "IEEE", year: 2018, type: "journal" },
  // 2017 Journals
  { title: "A PUF-Based Secure Communication Protocol for IoT", authors: "Urbi Chatterjee, Debdeep Mukhopadhyay", venue: "ACM Trans. Embedded Comput. Syst.", year: 2017, type: "journal" },
  { title: "Provably Secure Key-Aggregate Cryptosystems with Broadcast Aggregate Keys for Online Data Sharing on the Cloud", authors: "Sikhar Patranabis, Yash Shrivastava, Debdeep Mukhopadhyay", venue: "IEEE Trans. Computers", year: 2017, type: "journal" },
  { title: "Construction of Rotation Symmetric S-Boxes with High Nonlinearity and Improved DPA Resistivity", authors: "Bodhisatwa Mazumdar, Debdeep Mukhopadhyay", venue: "IEEE Trans. Computers", year: 2017, type: "journal" },
  { title: "Fault Space Transformation: A Generic Approach to Counter Differential Fault Analysis on AES-Like Block Ciphers", authors: "Sikhar Patranabis, Abhishek Chakraborty, Debdeep Mukhopadhyay, Partha Pratim Chakrabarti", venue: "IEEE Trans. Information Forensics and Security", year: 2017, type: "journal" },
  { title: "An Improved DCM-Based Tunable True Random Number Generator for Xilinx FPGA", authors: "Anju P. Johnson, Debdeep Mukhopadhyay", venue: "IEEE Trans. on Circuits and Systems", year: 2017, type: "journal" },
  // 2016
  { title: "PUFs as Promising Tools for Security in Internet of Things", authors: "Debdeep Mukhopadhyay", venue: "IEEE Design & Test", year: 2016, type: "journal" },
  { title: "Theory and Application of Delay Constraints in Arbiter PUF", authors: "Urbi Chatterjee, Hitesh Kapoor, Debdeep Mukhopadhyay", venue: "ACM Trans. Embedded Comput. Syst.", year: 2016, type: "journal" },
  // 2015 Conferences
  { title: "Who Watches the Watchmen?: Utilizing Performance Monitors for Compromising Keys of RSA on Intel Platforms", authors: "Sarani Bhattacharya, Debdeep Mukhopadhyay", venue: "CHES", year: 2015, type: "conference" },
  { title: "Improved Test Pattern Generation for Hardware Trojan Detection Using Genetic Algorithm and Boolean Satisfiability", authors: "Sayandeep Saha, Srinivasa Shashank Nuthakki, Debdeep Mukhopadhyay", venue: "CHES", year: 2015, type: "conference" },
  { title: "A Biased Fault Attack on the Time Redundancy Countermeasure for AES", authors: "Sikhar Patranabis, Abhishek Chakraborty, Phuong Ha Nguyen, Debdeep Mukhopadhyay", venue: "COSADE", year: 2015, type: "conference" },
  { title: "A Case of Lightweight PUF Constructions: Cryptanalysis and Machine Learning Attacks", authors: "Durga Prasad Sahoo, Phuong Ha Nguyen, Debdeep Mukhopadhyay", venue: "IEEE Trans. Comput. Aided Des.", year: 2015, type: "journal" },
  { title: "A PUF-Enabled Secure Architecture for FPGA-Based IoT Applications", authors: "Anju P. Johnson, Debdeep Mukhopadhyay", venue: "IEEE Trans. Multi Scale Comput. Syst.", year: 2015, type: "journal" },
  // 2012 Conferences
  { title: "Pushing the Limits of High-Speed GF(2^m) Elliptic Curve Scalar Multiplication on FPGAs", authors: "Chester Rebeiro, Sujoy Sinha Roy, Debdeep Mukhopadhyay", venue: "CHES", year: 2012, type: "conference" },
  { title: "Hardware Prefetchers Leak: A Revisit of SVF for Cache-Timing Attacks", authors: "Sarani Bhattacharya, Chester Rebeiro, Debdeep Mukhopadhyay", venue: "MICRO", year: 2012, type: "conference" },
  // 2010
  { title: "Self-referencing: a Scalable Side-channel Approach for Hardware Trojan Detection", authors: "Dongdong Du, Seetharam Narasimhan, Swarup Bhunia", venue: "CHES", year: 2010, type: "conference" },
  { title: "MERO: A Statistical Approach for Hardware Trojan Detection Using Logic Testing", authors: "F. Wolff, S. Paul, C. Papachristou, S. Bhunia", venue: "CHES", year: 2009, type: "conference" },
  // 2013 Journal
  { title: "Secure Dual-Core Cryptoprocessor for Pairings Over Barreto-Naehrig Curves on FPGA Platform", authors: "Santosh Ghosh, Debdeep Mukhopadhyay, Dipanwita RoyChowdhury", venue: "IEEE Transactions on VLSI Systems", year: 2013, type: "journal" },
  { title: "Hardware Trojan Detection by Multiple-Parameter Side-Channel Analysis", authors: "Seetharam Narasimhan, Dongdong Du, Somnath Paul, Francis Wolff, Christos Papachristou, Kaushik Roy, Swarup Bhunia", venue: "IEEE Transactions on Computers", year: 2013, type: "journal" },
  { title: "Hardware Trojan Insertion by Direct Modification of FPGA Configuration Bitstream", authors: "Indrasish Saha, Ayan Palchaudhuri, Gowtham Kumar Naik", venue: "IEEE Design & Test of Computers", year: 2013, type: "journal" },
];

export const PATENTS = [
  { title: "Architecture specific high-speed block cipher implementation", inventors: "Debdeep Mukhopadhyay", patentNumber: "RFI-110125", year: "", status: "Filed" },
  { title: "Cache Timing Attack resistant Prefetching Architecture", inventors: "Debdeep Mukhopadhyay", patentNumber: "", year: "", status: "Submitted" },
];

export const PROJECTS = [
  { title: "Information Security Education and Awareness (ISEA) Phase-II", description: "National program for information security education and awareness.", fundingAgency: "IIP", duration: "2016-2022", status: "Ongoing" },
  { title: "Next-Generation Secured IoT", description: "Research on security frameworks for next-generation IoT devices.", fundingAgency: "GTI (Swarnajayanti Fellowship)", duration: "2017-2022", status: "Ongoing" },
  { title: "Formal Method For Physical Security Verification Against Fault Attacks", description: "Formal verification methods to ensure physical security.", fundingAgency: "LPI-1", duration: "2019-2022", status: "Ongoing" },
  { title: "Secure Resource-Constrained Communication for Tactical Networks Using PUFs", description: "PUF-based security for resource-constrained tactical network devices.", fundingAgency: "NUS", duration: "2017-2022", status: "Ongoing" },
  { title: "Cyber Security Research in CPS", description: "Cybersecurity research for Cyber-Physical Systems.", fundingAgency: "CYR", duration: "2018-2023", status: "Ongoing" },
  { title: "Hall-OS Security Features Verification", description: "Security verification of operating system features for HAL.", fundingAgency: "Hindustan Aeronautics Limited", duration: "2017-present", status: "Ongoing" },
  { title: "Encryption/Decryption Unit Design", description: "Design and verification of hardware encryption units.", fundingAgency: "Consultancy", duration: "2015-2018", status: "Completed" },
];

export const NEWS = [
  { date: "2018", headline: "HackDAC - DAC 2018 Hardware Security Contest", description: "SEAL participated in the DAC 2018 Hardware Security Contest.", link: "" },
];

export const RESEARCH_AREAS = [
{ title: "Side-Channel Attacks", description: "Power, fault, and cache timing analysis attacks and countermeasures.", icon: "zap" },
  { title: "Cryptographic Hardware Design", description: "Hardware design of complex cryptographic systems including Elliptic Curves and Pairings on FPGAs.", icon: "cpu" },
  { title: "Physically Unclonable Functions", description: "Design and analysis of PUFs for hardware authentication and IoT security.", icon: "fingerprint" },
  { title: "Hardware Trojans", description: "Detection and protection against malicious hardware modifications.", icon: "shield" },
  { title: "Lightweight Cryptography", description: "Efficient cryptographic implementations for resource-constrained devices.", icon: "lock" },
  { title: "Boolean Functions for Cryptography", description: "Mathematical foundations of cryptographic Boolean functions.", icon: "binary" },
  { title: "Micro-architectural Attacks", description: "Security vulnerabilities in processor micro-architectures.", icon: "cpu" },
  { title: "IoT Security", description: "Next-generation security frameworks for Internet of Things devices.", icon: "wifi" },
];

export const TOOLS = [
  {
    name: "Shesha",
    tagline: "Multi-head Microarchitectural Leakage Discovery",
    description: "Discovers and demonstrates novel microarchitectural leakage channels in 11th & 12th Gen Intel processors, including FMA data leakage and speculative execution vulnerabilities.",
    url: "https://github.com/SEAL-IIT-KGP/shesha",
    paper: "USENIX Security 2024",
    paperUrl: "",
    language: "C",
    langColor: "#555555",
    stars: 7,
    category: "Microarchitecture",
    featured: true,
  },
  {
    name: "randomized_caches",
    tagline: "Systematic Evaluation of Randomized Cache Designs",
    description: "Evaluates CEASER, MIRAGE, SCATTER-CACHE and other randomized cache architectures against cache occupancy attacks using gem5 simulation.",
    url: "https://github.com/SEAL-IIT-KGP/randomized_caches",
    paper: "USENIX Security 2025",
    paperUrl: "",
    language: "C++",
    langColor: "#f34b7d",
    stars: 1,
    category: "Cache Security",
    featured: true,
  },
  {
    name: "NETLAM",
    tagline: "LLM-Driven Hardware Trojan Framework",
    description: "Automated LLM framework for hardware Trojan vulnerability identification, injection at gate-level netlists, and functional equivalence verification using Yosys.",
    url: "https://github.com/SEAL-IIT-KGP/NETLAM",
    paper: "",
    paperUrl: "",
    language: "Verilog",
    langColor: "#b2b7f8",
    stars: 0,
    category: "Hardware Trojans",
    featured: true,
  },
  {
    name: "TWINSSE",
    tagline: "Fast Searchable Symmetric Encryption",
    description: "TWo-IN-one-SSE: Fast, scalable, and storage-efficient searchable symmetric encryption scheme with forward and backward privacy guarantees.",
    url: "https://github.com/SEAL-IIT-KGP/TWINSSE",
    paper: "",
    paperUrl: "",
    language: "Assembly",
    langColor: "#6e4c13",
    stars: 2,
    category: "Cryptography",
    featured: false,
  },
  {
    name: "The-SRAM-PUF-Calibration-Chronicles",
    tagline: "SRAM PUF Calibration Research",
    description: "Research tools and datasets for SRAM Physical Unclonable Function calibration and reliability analysis.",
    url: "https://github.com/SEAL-IIT-KGP/The-SRAM-PUF-Calibration-Chronicles",
    paper: "",
    paperUrl: "",
    language: "Python",
    langColor: "#3572A5",
    stars: 2,
    category: "PUFs",
    featured: false,
  },
  {
    name: "IND-CPA-C_PQCrypto",
    tagline: "Post-Quantum Cryptography Analysis",
    description: "Security analysis framework for IND-CPA-C security notion in post-quantum cryptographic schemes. Presented at PQCrypto 2025.",
    url: "https://github.com/SEAL-IIT-KGP/IND-CPA-C_PQCrypto_2025",
    paper: "PQCrypto 2025",
    paperUrl: "",
    language: "C++",
    langColor: "#f34b7d",
    stars: 0,
    category: "Post-Quantum",
    featured: false,
  },
  {
    name: "cache_based_pocs",
    tagline: "Cache Side-Channel Proof of Concepts",
    description: "Collection of proof-of-concept exploits demonstrating cache-based side-channel attacks for research and educational purposes.",
    url: "https://github.com/SEAL-IIT-KGP/cache_based_pocs",
    paper: "",
    paperUrl: "",
    language: "C",
    langColor: "#555555",
    stars: 0,
    category: "Side-Channel",
    featured: false,
  },
  {
    name: "randCache",
    tagline: "Formal Analysis of Randomized-Partitioned Caches",
    description: "Are randomized caches truly random? Formal verification framework questioning security claims of randomized cache partitioning schemes.",
    url: "https://github.com/SEAL-IIT-KGP/randCache",
    paper: "",
    paperUrl: "",
    language: "Python",
    langColor: "#3572A5",
    stars: 1,
    category: "Cache Security",
    featured: false,
  },
];

// Flags are derived from `country` at render time (see countryToFlag in lib/fields.js)
// rather than stored per row, so there's only one source of truth to keep in sync.
export const COLLABORATORS = [
  // Industry
  { name: "Intel",          type: "industry", country: "USA",     area: "Microarchitecture Security",  icon: "⬡" },
  { name: "General Motors", type: "industry", country: "USA",     area: "Automotive Cyber Security",   icon: "◈" },
  { name: "NTT Labs",       type: "industry", country: "Japan",   area: "Cryptanalysis & Security",    icon: "◉" },
  { name: "Qualcomm",       type: "industry", country: "USA",     area: "Mobile Hardware Security",    icon: "⬟" },
  { name: "Synopsys",       type: "industry", country: "USA",     area: "EDA Security Tools",         icon: "◎" },

  // Government / Defence
  { name: "DRDO / CAIR",   type: "govt",     country: "India",   area: "Defence Electronics",        icon: "◆" },
  { name: "ISRO",           type: "govt",     country: "India",   area: "Space Systems Security",     icon: "◇" },
  { name: "DIT, India",     type: "govt",     country: "India",   area: "Information Security",       icon: "⬢" },

  // Academia
  { name: "University of Bristol",          type: "academia", country: "UK",          area: "Cryptography & Hardware Security", icon: "△" },
  { name: "New York University",            type: "academia", country: "USA",          area: "Hardware Security",               icon: "▽" },
  { name: "Télécom Paris",                  type: "academia", country: "France",       area: "Side-Channel Analysis",           icon: "○" },
  { name: "KU Leuven",                      type: "academia", country: "Belgium",      area: "Cryptography",                    icon: "□" },
  { name: "Case Western Reserve Univ.",     type: "academia", country: "USA",          area: "Hardware Trojan Detection",       icon: "◇" },
  { name: "NUS Singapore",                  type: "academia", country: "Singapore",    area: "PUF Research & IoT Security",     icon: "⬡" },
  { name: "SRC (Semiconductor Research)",  type: "academia", country: "USA",          area: "VLSI & Embedded Security",        icon: "⬟" },
];
