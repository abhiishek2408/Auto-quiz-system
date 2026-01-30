const QUESTION_BANK = [
  // Math - Easy (5)
  {
    category: "Math",
    difficulty: "easy",
    question: "What is 1 + 2?",
    options: ["1", "2", "3", "4"],
    answer: "3"
  },
  {
    category: "Math",
    difficulty: "easy",
    question: "What is 5 + 5?",
    options: ["8", "9", "10", "11"],
    answer: "10"
  },
  {
    category: "Math",
    difficulty: "easy",
    question: "What is 7 - 4?",
    options: ["2", "3", "4", "5"],
    answer: "3"
  },
  {
    category: "Math",
    difficulty: "easy",
    question: "What is 6 x 2?",
    options: ["8", "10", "12", "14"],
    answer: "12"
  },
  {
    category: "Math",
    difficulty: "easy",
    question: "What is 9 / 3?",
    options: ["2", "3", "4", "5"],
    answer: "3"
  },

  // Math - Medium (5)
  {
    category: "Math",
    difficulty: "medium",
    question: "What is 12 / 3?",
    options: ["2", "3", "4", "5"],
    answer: "4"
  },
  {
    category: "Math",
    difficulty: "medium",
    question: "What is 15 x 3?",
    options: ["35", "40", "45", "50"],
    answer: "45"
  },
  {
    category: "Math",
    difficulty: "medium",
    question: "What is 48 ÷ 6?",
    options: ["6", "7", "8", "9"],
    answer: "8"
  },
  {
    category: "Math",
    difficulty: "medium",
    question: "What is 25 - 9?",
    options: ["14", "15", "16", "17"],
    answer: "16"
  },
  {
    category: "Math",
    difficulty: "medium",
    question: "What is 14 + 27?",
    options: ["39", "40", "41", "42"],
    answer: "41"
  },

  // Math - Hard (5)
  {
    category: "Math",
    difficulty: "hard",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: "12"
  },
  {
    category: "Math",
    difficulty: "hard",
    question: "What is 7^2 + 1?",
    options: ["48", "49", "50", "51"],
    answer: "50"
  },
  {
    category: "Math",
    difficulty: "hard",
    question: "What is 13 x 13?",
    options: ["156", "167", "169", "176"],
    answer: "169"
  },
  {
    category: "Math",
    difficulty: "hard",
    question: "What is 81 ÷ 9?",
    options: ["7", "8", "9", "10"],
    answer: "9"
  },
  {
    category: "Math",
    difficulty: "hard",
    question: "What is 64 ÷ 8?",
    options: ["6", "7", "8", "9"],
    answer: "8"
  },

  // Science - Easy (5)
  {
    category: "Science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars"
  },
  {
    category: "Science",
    difficulty: "easy",
    question: "What do humans breathe in to survive?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
    answer: "Oxygen"
  },
  {
    category: "Science",
    difficulty: "easy",
    question: "How many legs does an insect have?",
    options: ["4", "6", "8", "10"],
    answer: "6"
  },
  {
    category: "Science",
    difficulty: "easy",
    question: "Which part of the plant is usually green?",
    options: ["Roots", "Stem", "Leaves", "Flower"],
    answer: "Leaves"
  },
  {
    category: "Science",
    difficulty: "easy",
    question: "What is water made of?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    answer: "H2O"
  },

  // Science - Medium (5)
  {
    category: "Science",
    difficulty: "medium",
    question: "What gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "Which organ pumps blood through the human body?",
    options: ["Lungs", "Heart", "Liver", "Kidney"],
    answer: "Heart"
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    answer: "100°C"
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "Which vitamin is produced when skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
    answer: "Vitamin D"
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "What is the process of water turning into vapor called?",
    options: ["Condensation", "Evaporation", "Precipitation", "Sublimation"],
    answer: "Evaporation"
  },

  // Science - Hard (5)
  {
    category: "Science",
    difficulty: "hard",
    question: "What is the chemical symbol for Gold?",
    options: ["Ag", "Au", "Fe", "Ga"],
    answer: "Au"
  },
  {
    category: "Science",
    difficulty: "hard",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
    answer: "Mitochondria"
  },
  {
    category: "Science",
    difficulty: "hard",
    question: "What is the chemical symbol for Sodium?",
    options: ["S", "Na", "So", "Sn"],
    answer: "Na"
  },
  {
    category: "Science",
    difficulty: "hard",
    question: "Which part of the atom has a positive charge?",
    options: ["Electron", "Proton", "Neutron", "Quark"],
    answer: "Proton"
  },
  {
    category: "Science",
    difficulty: "hard",
    question: "Which blood type is known as the universal donor?",
    options: ["A", "B", "AB", "O-"],
    answer: "O-"
  },

  // History - Easy (5)
  {
    category: "History",
    difficulty: "easy",
    question: "Who was the first President of the United States?",
    options: ["George Washington", "Abraham Lincoln", "John Adams", "Thomas Jefferson"],
    answer: "George Washington"
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Which ancient civilization built the pyramids?",
    options: ["Romans", "Greeks", "Egyptians", "Aztecs"],
    answer: "Egyptians"
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Who discovered America in 1492?",
    options: ["Christopher Columbus", "Marco Polo", "Vasco da Gama", "Ferdinand Magellan"],
    answer: "Christopher Columbus"
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Which country is known for the Great Wall?",
    options: ["India", "China", "Japan", "Korea"],
    answer: "China"
  },
  {
    category: "History",
    difficulty: "easy",
    question: "Which city is home to the Eiffel Tower?",
    options: ["Rome", "Paris", "Berlin", "Madrid"],
    answer: "Paris"
  },

  // History - Medium (5)
  {
    category: "History",
    difficulty: "medium",
    question: "In which year did World War II end?",
    options: ["1939", "1942", "1945", "1950"],
    answer: "1945"
  },
  {
    category: "History",
    difficulty: "medium",
    question: "Which war was fought between the North and South regions in the U.S.?",
    options: ["Revolutionary War", "Civil War", "World War I", "Vietnam War"],
    answer: "Civil War"
  },
  {
    category: "History",
    difficulty: "medium",
    question: "Who was the British Prime Minister during most of World War II?",
    options: ["Winston Churchill", "Neville Chamberlain", "Margaret Thatcher", "Tony Blair"],
    answer: "Winston Churchill"
  },
  {
    category: "History",
    difficulty: "medium",
    question: "Which empire was ruled by Julius Caesar?",
    options: ["Roman", "Ottoman", "Persian", "Mongol"],
    answer: "Roman"
  },
  {
    category: "History",
    difficulty: "medium",
    question: "The Renaissance began in which country?",
    options: ["France", "Italy", "Spain", "Germany"],
    answer: "Italy"
  },

  // History - Hard (5)
  {
    category: "History",
    difficulty: "hard",
    question: "Which empire built the Colosseum?",
    options: ["Greek", "Roman", "Ottoman", "Persian"],
    answer: "Roman"
  },
  {
    category: "History",
    difficulty: "hard",
    question: "In which year did the Berlin Wall fall?",
    options: ["1987", "1989", "1991", "1993"],
    answer: "1989"
  },
  {
    category: "History",
    difficulty: "hard",
    question: "Who was the first emperor of the Roman Empire?",
    options: ["Julius Caesar", "Augustus", "Nero", "Tiberius"],
    answer: "Augustus"
  },
  {
    category: "History",
    difficulty: "hard",
    question: "The Magna Carta was signed in which year?",
    options: ["1066", "1215", "1492", "1776"],
    answer: "1215"
  },
  {
    category: "History",
    difficulty: "hard",
    question: "Which explorer first circumnavigated the globe?",
    options: ["Columbus", "Magellan", "Cook", "Da Gama"],
    answer: "Magellan"
  },

  // Technology - Easy (5)
  {
    category: "Technology",
    difficulty: "easy",
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTool Multi Language",
      "Hyperlinking Text Marking Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    category: "Technology",
    difficulty: "easy",
    question: "Which device is used to move the cursor on a computer?",
    options: ["Keyboard", "Mouse", "Monitor", "Printer"],
    answer: "Mouse"
  },
  {
    category: "Technology",
    difficulty: "easy",
    question: "What does Wi-Fi allow you to do?",
    options: ["Print documents", "Connect to the internet wirelessly", "Charge devices", "Scan photos"],
    answer: "Connect to the internet wirelessly"
  },
  {
    category: "Technology",
    difficulty: "easy",
    question: "Which icon usually represents the internet browser?",
    options: ["Folder", "Globe", "Trash", "Camera"],
    answer: "Globe"
  },
  {
    category: "Technology",
    difficulty: "easy",
    question: "What is the main function of a computer's CPU?",
    options: ["Store files", "Process instructions", "Display images", "Play sound"],
    answer: "Process instructions"
  },

  // Technology - Medium (5)
  {
    category: "Technology",
    difficulty: "medium",
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "What does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Text Protocol",
      "Hyperlink Transfer Procedure",
      "Host Transfer Text Process"
    ],
    answer: "HyperText Transfer Protocol"
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "Which storage unit is larger?",
    options: ["KB", "MB", "GB", "MB"],
    answer: "GB"
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "What does RAM stand for?",
    options: [
      "Random Access Memory",
      "Rapid Access Module",
      "Read Access Memory",
      "Random Allocation Machine"
    ],
    answer: "Random Access Memory"
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "Which company develops the Windows operating system?",
    options: ["Apple", "Google", "Microsoft", "IBM"],
    answer: "Microsoft"
  },

  // Technology - Hard (5)
  {
    category: "Technology",
    difficulty: "hard",
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Applied Program Interaction",
      "Advanced Protocol Integration",
      "Application Process Identification"
    ],
    answer: "Application Programming Interface"
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "Which port is used by HTTPS by default?",
    options: ["21", "53", "80", "443"],
    answer: "443"
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "System Query Language",
      "Standard Queue Language",
      "Sequential Query Logic"
    ],
    answer: "Structured Query Language"
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "Which encryption algorithm is symmetric?",
    options: ["RSA", "ECC", "AES", "DSA"],
    answer: "AES"
  },
  {
    category: "Technology",
    difficulty: "hard",
    question: "What does DNS do?",
    options: [
      "Converts domain names to IP addresses",
      "Encrypts network traffic",
      "Stores website files",
      "Filters spam emails"
    ],
    answer: "Converts domain names to IP addresses"
  }
];
