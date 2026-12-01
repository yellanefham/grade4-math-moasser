/**
 * Complete Official Grade 4 Math Term 1 Curriculum Data Store
 * Includes El Moasser Math (English) & Selah El Telmeez (Arabic)
 * Unit 1: Reinforcing & Using Place Value (All 8 Lessons)
 * Formative Practice (10 Qs each), Graded Quizzes (10 Qs each),
 * Concept 1 & 2 Checkpoints (15 Qs each), and 30-Question Unit Assessment (30 Min).
 */

window.CURRICULUM_DATA_EN = {
  "metadata": {
    "title": "El Moasser Math - Grade 4 (Term 1 2027)",
    "book": "El Moasser Math Grade 4",
    "teacherEmail": "nabila.fakhry@gmail.com",
    "grade": "Grade 4",
    "term": "Term 1"
  },
  "lessons": [
    {
      "id": "u1-l1-2",
      "number": "Lessons 1 & 2",
      "title": "Big Numbers & Changing Values",
      "subtitle": "Digits, Numerals, Numbers, Millions, Milliards, and the 10x Relationship",
      "concept": "Concept 1: Reinforcing Place Value",
      "parts": [
        {
          "id": "part-1-1",
          "title": "Part 1: Digit, Numeral, and Number",
          "image": "assets/img/digit_numeral_number.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                In mathematics, we distinguish between three fundamental terms: \n                                <span class=\"font-bold text-indigo-700\">Digit</span>, \n                                <span class=\"font-bold text-emerald-700\">Numeral</span>, and \n                                <span class=\"font-bold text-amber-700\">Number</span>.\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-3 gap-4 my-3\">\n                                <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\">\n                                    <div class=\"flex items-center gap-2 mb-2\">\n                                        <span class=\"w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm\">1</span>\n                                        <h4 class=\"font-bold text-indigo-900 text-lg\">Digit</h4>\n                                    </div>\n                                    <p class=\"text-xs text-indigo-700 mb-2 font-medium\">A single symbol used to write numbers.</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-indigo-800 text-sm border border-indigo-100\">\n                                        0, 1, 2, 3, 4, 5, 6, 7, 8, 9\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">There are exactly 10 digits in our number system.</p>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\">\n                                    <div class=\"flex items-center gap-2 mb-2\">\n                                        <span class=\"w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm\">2</span>\n                                        <h4 class=\"font-bold text-emerald-900 text-lg\">Numeral</h4>\n                                    </div>\n                                    <p class=\"text-xs text-emerald-700 mb-2 font-medium\">Any representation or symbol used to express a number.</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-emerald-800 text-sm border border-emerald-100\">\n                                        7, 45, 382, \"Seven\", \"VI\"\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">Numerals can be written in digits or in word form!</p>\n                                </div>\n                                <div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\">\n                                    <div class=\"flex items-center gap-2 mb-2\">\n                                        <span class=\"w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm\">3</span>\n                                        <h4 class=\"font-bold text-amber-900 text-lg\">Number</h4>\n                                    </div>\n                                    <p class=\"text-xs text-amber-700 mb-2 font-medium\">An idea expressing an amount or quantity of something.</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-amber-800 text-sm border border-amber-100\">\n                                        5, 78, 1,420, 5,000,000\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">A number tells \"how many\" items we have.</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\">\n                                <p class=\"text-sm font-semibold text-blue-900\">💡 Important Book Rule:</p>\n                                <ul class=\"list-disc list-inside text-xs text-blue-800 mt-1 space-y-1\">\n                                    <li>Every <strong>digit</strong> is also a numeral and a number (e.g. <strong>8</strong> is a digit, numeral, and number).</li>\n                                    <li>Multi-digit expressions like <strong>654</strong> are numerals and numbers, but <em>NOT</em> digits.</li>\n                                    <li>Word forms like <strong>\"Seven\"</strong> are numerals, but not digits.</li>\n                                </ul>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example 1 (El Moasser p. 11)",
            "problem": "Classify the following items into Digits, Numerals, and Numbers: [ 475 , 8 , seven , 654 , 0 ]",
            "steps": [
              {
                "item": "8",
                "explanation": "Single symbol (0-9) expressing an amount. It is a Digit, Numeral, and Number."
              },
              {
                "item": "0",
                "explanation": "Single symbol (0-9) expressing zero quantity. It is a Digit, Numeral, and Number."
              },
              {
                "item": "475",
                "explanation": "Made of three digits (4, 7, 5). It is a Numeral and Number, but NOT a single digit."
              },
              {
                "item": "654",
                "explanation": "Made of 3 digits. It is a Numeral and a Number."
              },
              {
                "item": "seven",
                "explanation": "Word form expressing a numeral representation. Numeral only."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-1-1",
              "question": "Which of the following is classified as a DIGIT?",
              "options": [
                "54",
                "7",
                "Seventy",
                "300"
              ],
              "correctIndex": 1,
              "explanation": "7 is a single symbol from 0 to 9, so it is a digit. 54 and 300 have multiple digits."
            },
            {
              "id": "chk-1-2",
              "question": "Is the number 9,842 considered a digit?",
              "options": [
                "Yes, because it is written in numbers",
                "No, because it has 4 digits"
              ],
              "correctIndex": 1,
              "explanation": "A digit is only a single character (0-9). 9,842 is a 4-digit number."
            }
          ]
        },
        {
          "id": "part-1-2",
          "title": "Part 2: Big Numbers & Place Value Periods",
          "image": "assets/img/world_population_milliards.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                To read big numbers easily, we group the digits into families called \n                                <span class=\"font-bold text-purple-700\">Periods</span>. \n                                Each period contains three places: \n                                <span class=\"text-amber-700 font-semibold\">Ones (O)</span>, \n                                <span class=\"text-emerald-700 font-semibold\">Tens (T)</span>, and \n                                <span class=\"text-blue-700 font-semibold\">Hundreds (H)</span>.\n                                We separate each period with a comma ( , ).\n                            </p>\n                            <div class=\"overflow-x-auto my-4 rounded-xl border-2 border-indigo-200 shadow-md\">\n                                <table class=\"w-full text-center border-collapse text-xs md:text-sm\">\n                                    <thead>\n                                        <tr class=\"bg-indigo-900 text-white\">\n                                            <th colspan=\"1\" class=\"py-2.5 px-3 border-r border-indigo-700 bg-purple-800\">Milliards (Billions)</th>\n                                            <th colspan=\"3\" class=\"py-2.5 px-3 border-r border-indigo-700 bg-blue-800\">Millions Period</th>\n                                            <th colspan=\"3\" class=\"py-2.5 px-3 border-r border-indigo-700 bg-emerald-800\">Thousands Period</th>\n                                            <th colspan=\"3\" class=\"py-2.5 px-3 bg-amber-800\">Ones Period (Units)</th>\n                                        </tr>\n                                        <tr class=\"bg-gray-100 text-gray-800 font-semibold text-xs\">\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">Milliards</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">H-Millions</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">T-Millions</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">Millions</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">H-Thousands</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">T-Thousands</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">Thousands</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">Hundreds</th>\n                                            <th class=\"py-2 px-1 border-r border-gray-300\">Tens</th>\n                                            <th class=\"py-2 px-1\">Ones</th>\n                                        </tr>\n                                    </thead>\n                                    <tbody class=\"font-mono text-sm md:text-base bg-white divide-y divide-gray-200\">\n                                        <tr class=\"hover:bg-indigo-50 font-bold\">\n                                            <td class=\"py-3 text-purple-700 border-r border-gray-200\">7</td>\n                                            <td class=\"py-3 text-blue-700 border-r border-gray-200\">7</td>\n                                            <td class=\"py-3 text-blue-700 border-r border-gray-200\">9</td>\n                                            <td class=\"py-3 text-blue-700 border-r border-gray-200\">4</td>\n                                            <td class=\"py-3 text-emerald-700 border-r border-gray-200\">7</td>\n                                            <td class=\"py-3 text-emerald-700 border-r border-gray-200\">9</td>\n                                            <td class=\"py-3 text-emerald-700 border-r border-gray-200\">8</td>\n                                            <td class=\"py-3 text-amber-700 border-r border-gray-200\">7</td>\n                                            <td class=\"py-3 text-amber-700 border-r border-gray-200\">3</td>\n                                            <td class=\"py-3 text-amber-700\">9</td>\n                                        </tr>\n                                    </tbody>\n                                </table>\n                            </div>\n                            <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl text-xs text-amber-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">⭐ Key Facts to Remember:</p>\n                                <p>• <strong>1 Million (1,000,000)</strong> is the smallest <strong>7-digit</strong> number.</p>\n                                <p>• <strong>1 Milliard (1,000,000,000)</strong> is the smallest <strong>10-digit</strong> number (1 Billion).</p>\n                                <p>• <strong>9,999,999</strong> is the greatest 7-digit number.</p>\n                                <p>• <strong>9,999,999,999</strong> is the greatest 10-digit number.</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example 2: Place Value vs Value (El Moasser p. 15)",
            "problem": "In the number 8,421,793,650, find the Place Value and Value of digits: 8, 2, and 6.",
            "steps": [
              {
                "digit": "8",
                "placeValue": "Milliards",
                "value": "8,000,000,000",
                "reason": "8 is in the 10th position from the right. Its value has 9 zeros."
              },
              {
                "digit": "2",
                "placeValue": "Ten Millions",
                "value": "20,000,000",
                "reason": "2 is in Ten Millions position. Its value has 7 zeros."
              },
              {
                "digit": "6",
                "placeValue": "Hundreds",
                "value": "600",
                "reason": "6 is in the Hundreds position of the Ones period. Its value has 2 zeros."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-2-1",
              "question": "What is the place value of digit 5 in 254,109,832?",
              "options": [
                "Millions",
                "Ten Millions",
                "Hundred Millions",
                "Thousands"
              ],
              "correctIndex": 1,
              "explanation": "5 is in the Ten Millions position (50,000,000)."
            }
          ]
        },
        {
          "id": "part-1-3",
          "title": "Part 3: Changing Values (10 Times Greater Rule)",
          "image": "assets/img/changing_values_chart.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                When a digit moves <strong>one place to the left</strong> on the place value chart, its value is \n                                <span class=\"font-bold text-indigo-700\">multiplied by 10</span>.\n                            </p>\n                            <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-3 my-3\">\n                                <div class=\"p-3 bg-white rounded-xl border border-gray-200 text-center shadow-xs\">\n                                    <p class=\"text-xs text-gray-500 font-semibold\">Digit 3 in Ones Place</p>\n                                    <p class=\"text-xl font-bold font-mono text-indigo-600 my-1\">3</p>\n                                    <p class=\"text-[11px] text-gray-500\">Value = 3</p>\n                                </div>\n                                <div class=\"p-3 bg-white rounded-xl border border-gray-200 text-center shadow-xs\">\n                                    <p class=\"text-xs text-gray-500 font-semibold\">Digit 3 in Tens Place</p>\n                                    <p class=\"text-xl font-bold font-mono text-emerald-600 my-1\">30</p>\n                                    <p class=\"text-[11px] text-gray-500\">10 × 3 = 30</p>\n                                </div>\n                                <div class=\"p-3 bg-white rounded-xl border border-gray-200 text-center shadow-xs\">\n                                    <p class=\"text-xs text-gray-500 font-semibold\">Digit 3 in Hundreds Place</p>\n                                    <p class=\"text-xl font-bold font-mono text-amber-600 my-1\">300</p>\n                                    <p class=\"text-[11px] text-gray-500\">10 × 30 = 300</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-xl text-xs text-indigo-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">💡 Quick Conversion Formulas:</p>\n                                <p>• To find <strong>Tens</strong>: remove 1 zero (divide by 10) or multiply by 10.</p>\n                                <p>• To find <strong>Hundreds</strong>: remove 2 zeros or multiply by 100.</p>\n                                <p>• To find <strong>Thousands</strong>: remove 3 zeros or multiply by 1,000.</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example 3: Changing Values (El Moasser p. 22)",
            "problem": "Complete: (1) 50 tens = ______, (2) 4 thousands = ______ hundreds, (3) 10 times greater than 45 = ______",
            "steps": [
              {
                "q": "50 tens",
                "ans": "500",
                "reason": "50 × 10 = 500"
              },
              {
                "q": "4 thousands = ___ hundreds",
                "ans": "40",
                "reason": "4 thousands = 4,000. 4,000 ÷ 100 = 40 hundreds"
              },
              {
                "q": "10 times 45",
                "ans": "450",
                "reason": "45 × 10 = 450"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-3-1",
              "question": "70 tens is equal to:",
              "options": [
                "7",
                "70",
                "700",
                "7,000"
              ],
              "correctIndex": 2,
              "explanation": "70 tens = 70 × 10 = 700."
            }
          ]
        },
        {
          "id": "part-1-4",
          "title": "Part 4: Forming Greatest & Smallest Numbers",
          "image": "assets/img/digit_cards.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                When given a set of digit cards (for example: <span class=\"font-bold text-indigo-700\">7, 1, 5, 2, 9, 3</span>), \n                                we can form the <strong>greatest</strong> and <strong>smallest</strong> numbers using specific ordering rules.\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-blue-50 border-2 border-blue-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-blue-900 text-base mb-2\">👑 Forming the GREATEST Number</h4>\n                                    <p class=\"text-xs text-blue-800 mb-2\">Arrange the digits from <strong>greatest to smallest</strong> from left to right:</p>\n                                    <div class=\"bg-white p-3 rounded-lg border border-blue-100 text-center font-mono text-xl font-bold text-blue-700\">\n                                        975,321\n                                    </div>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-2\">🌱 Forming the SMALLEST Number</h4>\n                                    <p class=\"text-xs text-emerald-800 mb-2\">Arrange the digits from <strong>smallest to greatest</strong> from left to right:</p>\n                                    <div class=\"bg-white p-3 rounded-lg border border-emerald-100 text-center font-mono text-xl font-bold text-emerald-700\">\n                                        123,579\n                                    </div>\n                                </div>\n                            </div>\n                            <div class=\"bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl text-xs text-rose-900\">\n                                <strong>⚠️ Rule for Zero:</strong> A number cannot begin with 0 on the left! Place the next smallest digit first, then place 0 in the second position (e.g. with digits 5, 0, 7, 2 -> <strong>2,057</strong>).\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example 4: Forming Numbers (El Moasser p. 18)",
            "problem": "Use digits [ 4, 0, 9, 2, 7, 5, 1 ] to form: (1) Greatest 7-digit number, (2) Smallest 7-digit number.",
            "steps": [
              {
                "type": "Greatest",
                "result": "9,754,210",
                "explanation": "Digits descending: 9 > 7 > 5 > 4 > 2 > 1 > 0."
              },
              {
                "type": "Smallest",
                "result": "1,024,579",
                "explanation": "Ascending: 0, 1, 2, 4, 5, 7, 9. 0 cannot be on the left, so 1 goes first: 1,024,579."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-4-1",
              "question": "What is the smallest 6-digit number formed from: 5, 0, 7, 2, 8, 3?",
              "options": [
                "023,578",
                "203,578",
                "230,578",
                "235,780"
              ],
              "correctIndex": 1,
              "explanation": "0 cannot be on the left, so 2 is first, followed by 0 -> 203,578."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lessons 1 & 2",
        "description": "Encouraging practice covering digits, place value periods, 10x relationship, and forming numbers. Scores here do not penalize your final standing!",
        "questions": [
          {
            "id": "fp-1-1",
            "question": "Which of the following is a numeral but NOT a digit?",
            "options": [
              "5",
              "8",
              "65",
              "0"
            ],
            "correctIndex": 2,
            "hint": "Digits are single symbols 0 through 9 only.",
            "explanation": "65 consists of two digits (6 and 5). It is a numeral and a number, but NOT a single digit."
          },
          {
            "id": "fp-1-2",
            "question": "The digit 7 in the number 5,742,109 is in which place value?",
            "options": [
              "Ten Thousands",
              "Hundred Thousands",
              "Millions",
              "Thousands"
            ],
            "correctIndex": 1,
            "hint": "Look at the Thousands period: 7 is the third digit in that period.",
            "explanation": "In 5,742,109, 7 is in the Hundred Thousands place."
          },
          {
            "id": "fp-1-3",
            "question": "What is the value of the digit 4 in the number 42,800,150?",
            "options": [
              "4,000,000",
              "40,000,000",
              "400,000",
              "40,000"
            ],
            "correctIndex": 1,
            "hint": "4 is in the Ten Millions place.",
            "explanation": "The place value is Ten Millions, so the value of 4 is 40,000,000."
          },
          {
            "id": "fp-1-4",
            "question": "The smallest 7-digit number is:",
            "options": [
              "1,000,000",
              "9,999,999",
              "1,000,001",
              "7,000,000"
            ],
            "correctIndex": 0,
            "hint": "A 1 followed by six zeros.",
            "explanation": "One million (1,000,000) is the smallest 7-digit number."
          },
          {
            "id": "fp-1-5",
            "question": "The smallest 10-digit number is:",
            "options": [
              "100,000,000",
              "1,000,000,000 (1 Milliard)",
              "9,999,999,999",
              "10,000,000,000"
            ],
            "correctIndex": 1,
            "hint": "A 1 followed by nine zeros (1 milliard or 1 billion).",
            "explanation": "1,000,000,000 (1 milliard) has exactly 10 digits and is the smallest 10-digit number."
          },
          {
            "id": "fp-1-6",
            "question": "10 times 70,000 equals:",
            "options": [
              "7,000",
              "700,000",
              "7,000,000",
              "70,0000"
            ],
            "correctIndex": 1,
            "hint": "Multiplying by 10 moves the digits one place to the left, adding one zero.",
            "explanation": "10 × 70,000 = 700,000 (Seven hundred thousand)."
          },
          {
            "id": "fp-1-7",
            "question": "If an anthill has 85 ants, and another colony is 10 times larger, how many ants are in the larger colony?",
            "options": [
              "850 ants",
              "805 ants",
              "8,500 ants",
              "75 ants"
            ],
            "correctIndex": 0,
            "hint": "Multiply 85 by 10.",
            "explanation": "85 × 10 = 850 ants."
          },
          {
            "id": "fp-1-8",
            "question": "What is the value of the digit 0 in 704,912?",
            "options": [
              "0",
              "10,000",
              "1,000",
              "00,000"
            ],
            "correctIndex": 0,
            "hint": "The value of zero in any place value is always the same.",
            "explanation": "The value of 0 in ANY place value is always 0."
          },
          {
            "id": "fp-1-9",
            "question": "Using the digits [ 2, 8, 0, 5, 3, 9 ], the greatest number is:",
            "options": [
              "985,320",
              "985,302",
              "983,520",
              "895,320"
            ],
            "correctIndex": 0,
            "hint": "Arrange the digits in descending order from left to right: 9, 8, 5, 3, 2, 0.",
            "explanation": "Descending order gives 985,320."
          },
          {
            "id": "fp-1-10",
            "question": "Using the digits [ 2, 8, 0, 5, 3, 9 ], the smallest number is:",
            "options": [
              "023,589",
              "203,589",
              "230,589",
              "203,598"
            ],
            "correctIndex": 1,
            "hint": "A number cannot start with 0 on the left! Start with the smallest non-zero digit, then place 0 second.",
            "explanation": "203,589 is the smallest 6-digit number formed by these digits."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "Graded Quiz: Lessons 1 & 2 (Big Numbers & Changing Values)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-1-1",
            "question": "The value of the digit 9 in 9,142,300 is: [Cairo 2024]",
            "options": [
              "900,000",
              "9,000,000",
              "90,000,000",
              "9,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "9 is in the Millions place, so its value is 9,000,000."
          },
          {
            "id": "qz-1-2",
            "question": "The place value of digit 3 in 234,510,987 is: [Giza 2024]",
            "options": [
              "Millions",
              "Ten Millions",
              "Hundred Millions",
              "Thousands"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "In 234,510,987, the millions period is 234: 4 is millions, 3 is Ten Millions."
          },
          {
            "id": "qz-1-3",
            "question": "Which statement is true? [Alexandria 2024]",
            "options": [
              "Every numeral is a digit",
              "Every digit is a numeral",
              "350 is a digit",
              "Digits can have multiple symbols"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Every single digit (0-9) is also a numeral and a number. But not all numerals are digits."
          },
          {
            "id": "qz-1-4",
            "question": "How many digits are in one milliard (1,000,000,000)? [Qalyubia 2024]",
            "options": [
              "9 digits",
              "10 digits",
              "8 digits",
              "7 digits"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "1 followed by 9 zeros equals 10 digits in total."
          },
          {
            "id": "qz-1-5",
            "question": "40 tens = ___ [Dakahlia 2024]",
            "options": [
              "40",
              "400",
              "4,000",
              "40,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "40 × 10 = 400."
          },
          {
            "id": "qz-1-6",
            "question": "600 hundreds = ___ [Sharqia 2024]",
            "options": [
              "6,000",
              "60,000",
              "600,000",
              "600"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "600 × 100 = 60,000."
          },
          {
            "id": "qz-1-7",
            "question": "50 banknotes of 100 Egyptian pounds equals: [Gharbia 2024]",
            "options": [
              "500 pounds",
              "5,000 pounds",
              "50,000 pounds",
              "500,000 pounds"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "50 × 100 = 5,000 pounds."
          },
          {
            "id": "qz-1-8",
            "question": "The digit 5 in 53,000 is ___ times the digit 5 in 5,300: [Port Said 2024]",
            "options": [
              "10",
              "100",
              "1,000",
              "Equal"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "50,000 ÷ 5,000 = 10 times."
          },
          {
            "id": "qz-1-9",
            "question": "The greatest 7-digit number formed from different digits is: [Suez 2024]",
            "options": [
              "9,999,999",
              "9,876,543",
              "1,234,567",
              "9,876,540"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "To form the greatest number using different digits, use the largest digits in descending order: 9,876,543."
          },
          {
            "id": "qz-1-10",
            "question": "The smallest 7-digit number formed from different digits is: [Sohag 2024]",
            "options": [
              "1,023,456",
              "1,234,567",
              "0,123,456",
              "1,000,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Cannot start with 0. Start with 1, then 0, then 2, 3, 4, 5, 6: 1,023,456."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l3-4",
      "number": "Lessons 3 & 4",
      "title": "Many Forms to Write Numbers & Composing / Decomposing",
      "subtitle": "Standard Form, Expanded Form, Word Form, and Analytical Decomposition",
      "concept": "Concept 1: Reinforcing Place Value",
      "parts": [
        {
          "id": "part-3-1",
          "title": "Part 1: Forms of Writing Numbers",
          "image": "assets/img/moasser_forms_of_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                In Grade 4, we write numbers in <strong>four different forms</strong>:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"p-4 bg-indigo-50 border border-indigo-200 rounded-xl\">\n                                    <h4 class=\"font-bold text-indigo-900 text-sm mb-1\">1. Standard Form (الرمزية / القياسية)</h4>\n                                    <p class=\"text-xs text-indigo-700 mb-2\">Writing the number using standard digits separated by commas every 3 digits.</p>\n                                    <div class=\"bg-white p-2 text-center font-mono font-bold text-indigo-800 rounded border border-indigo-100\">\n                                        5,420,136\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-emerald-50 border border-emerald-200 rounded-xl\">\n                                    <h4 class=\"font-bold text-emerald-900 text-sm mb-1\">2. Expanded Form (الصيغة الممتدة)</h4>\n                                    <p class=\"text-xs text-emerald-700 mb-2\">Writing the number as the sum of the values of each of its digits (ignoring zeros).</p>\n                                    <div class=\"bg-white p-2 text-center font-mono font-bold text-emerald-800 rounded border border-emerald-100 text-xs\">\n                                        5,000,000 + 400,000 + 20,000 + 100 + 30 + 6\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-purple-50 border border-purple-200 rounded-xl\">\n                                    <h4 class=\"font-bold text-purple-900 text-sm mb-1\">3. Word Form (الصيغة اللفظية)</h4>\n                                    <p class=\"text-xs text-purple-700 mb-2\">Writing the number completely in words, period by period from left to right.</p>\n                                    <div class=\"bg-white p-2 text-center font-medium text-purple-900 rounded border border-purple-100 text-xs italic\">\n                                        \"Five million, four hundred twenty thousand, one hundred thirty-six\"\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-amber-50 border border-amber-200 rounded-xl\">\n                                    <h4 class=\"font-bold text-amber-900 text-sm mb-1\">4. Short Word Form (الصيغة اللفظية المختصرة)</h4>\n                                    <p class=\"text-xs text-amber-700 mb-2\">Combining numerals with period words.</p>\n                                    <div class=\"bg-white p-2 text-center font-bold text-amber-900 rounded border border-amber-100 text-xs\">\n                                        5 million, 420 thousand, 136\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Writing in Forms (El Moasser p. 28)",
            "problem": "Write the number 7,204,530 in: (1) Expanded Form, (2) Word Form.",
            "steps": [
              {
                "item": "Expanded Form",
                "explanation": "7,000,000 + 200,000 + 4,000 + 500 + 30 (zero places are omitted)."
              },
              {
                "item": "Word Form",
                "explanation": "Seven million, two hundred four thousand, five hundred thirty."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-form-1",
              "question": "Which represents 3,000,000 + 40,000 + 500 + 2 in standard form?",
              "options": [
                "3,400,502",
                "3,040,502",
                "3,405,002",
                "304,502"
              ],
              "correctIndex": 1,
              "explanation": "3 millions + 0 hundred thousands + 4 ten thousands + 0 thousands + 5 hundreds + 0 tens + 2 ones = 3,040,502."
            }
          ]
        },
        {
          "id": "part-3-2",
          "title": "Part 2: Composing and Decomposing Numbers (Analytical Form)",
          "image": "assets/img/moasser_composing_decomposing.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                <strong>Composing (تكوين الأعداد):</strong> Putting digits together to form a number in standard form.<br>\n                                <strong>Decomposing (تحليل الأعداد):</strong> Breaking a number down into its parts using multiplication by place values (<strong>Analytical Form</strong>).\n                            </p>\n                            <div class=\"bg-white p-4 rounded-xl border-2 border-indigo-200 shadow-sm font-mono text-xs text-indigo-950 space-y-2\">\n                                <p class=\"font-bold text-sm text-indigo-800\">Analytical Form Example for 624,315:</p>\n                                <p>(6 × 100,000) + (2 × 10,000) + (4 × 1,000) + (3 × 100) + (1 × 10) + (5 × 1)</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Analytical Form (El Moasser p. 32)",
            "problem": "Decompose 805,420 into Analytical Form using place value factors.",
            "steps": [
              {
                "item": "Step 1",
                "explanation": "8 is in Hundred Thousands: (8 × 100,000)"
              },
              {
                "item": "Step 2",
                "explanation": "5 is in Thousands: (5 × 1,000)"
              },
              {
                "item": "Step 3",
                "explanation": "4 is in Hundreds: (4 × 100)"
              },
              {
                "item": "Step 4",
                "explanation": "2 is in Tens: (2 × 10)"
              },
              {
                "item": "Result",
                "explanation": "(8 × 100,000) + (5 × 1,000) + (4 × 100) + (2 × 10)"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-decomp-1",
              "question": "The number (7 × 1,000,000) + (3 × 10,000) + (2 × 100) + (5 × 1) in standard form is:",
              "options": [
                "7,030,205",
                "7,300,250",
                "7,030,250",
                "7,302,005"
              ],
              "correctIndex": 0,
              "explanation": "7 millions, 0 hundred thousands, 3 ten thousands, 0 thousands, 2 hundreds, 0 tens, 5 ones = 7,030,205."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lessons 3 & 4",
        "description": "Practice converting between standard, expanded, word, and analytical forms with immediate feedback!",
        "questions": [
          {
            "id": "fp-3-1",
            "question": "What is the standard form of: (5 × 1,000,000) + (4 × 10,000) + (3 × 100) + (7 × 1)?",
            "options": [
              "5,400,307",
              "5,040,307",
              "5,430,700",
              "5,043,007"
            ],
            "correctIndex": 1,
            "hint": "Check each place value: Millions=5, Hundred Thousands=0, Ten Thousands=4, Thousands=0, Hundreds=3, Tens=0, Ones=7.",
            "explanation": "Putting zeros in the missing places gives 5,040,307."
          },
          {
            "id": "fp-3-2",
            "question": "The expanded form of 3,205,040 is:",
            "options": [
              "3,000,000 + 200,000 + 5,000 + 40",
              "3,000,000 + 20,000 + 5,000 + 40",
              "3,000,000 + 200,000 + 50,000 + 400",
              "3,000,000 + 2,000 + 500 + 40"
            ],
            "correctIndex": 0,
            "hint": "Write the value of each non-zero digit separated by plus signs.",
            "explanation": "3,000,000 + 200,000 + 5,000 + 40."
          },
          {
            "id": "fp-3-3",
            "question": "7 million, 250 thousand, and 14 in standard form is:",
            "options": [
              "7,250,140",
              "7,250,014",
              "7,025,014",
              "72,500,014"
            ],
            "correctIndex": 1,
            "hint": "In the ones period, 14 has 0 hundreds, 1 ten, and 4 ones (014).",
            "explanation": "Every period must have 3 digits (except the leftmost): 7,250,014."
          },
          {
            "id": "fp-3-4",
            "question": "4,800,000 = ___ thousands:",
            "options": [
              "48",
              "480",
              "4,800",
              "48,000"
            ],
            "correctIndex": 2,
            "hint": "Divide by 1,000 (remove three zeros).",
            "explanation": "4,800,000 ÷ 1,000 = 4,800 thousands."
          },
          {
            "id": "fp-3-5",
            "question": "Decompose 45,600 using analytical (multiplication) form:",
            "options": [
              "(4 × 10,000) + (5 × 1,000) + (6 × 100)",
              "(4 × 1,000) + (5 × 100) + (6 × 10)",
              "(4 × 100,000) + (5 × 10,000) + (6 × 1,000)",
              "40,000 + 5,000 + 600"
            ],
            "correctIndex": 0,
            "hint": "Analytical form expresses each digit multiplied by its place value weight.",
            "explanation": "(4 × 10,000) + (5 × 1,000) + (6 × 100)."
          },
          {
            "id": "fp-3-6",
            "question": "Which of the following is the SHORT WORD form of 65,400,000?",
            "options": [
              "65 million, 400 thousand",
              "Sixty-five million, four hundred thousand",
              "60,000,000 + 5,000,000 + 400,000",
              "654 hundred thousands"
            ],
            "correctIndex": 0,
            "hint": "Short word form uses numerals for the digits and words for the period names.",
            "explanation": "65 million, 400 thousand is the short word form."
          },
          {
            "id": "fp-3-7",
            "question": "90 hundreds is equal to:",
            "options": [
              "900",
              "9,000",
              "90,000",
              "90"
            ],
            "correctIndex": 1,
            "hint": "Multiply 90 by 100.",
            "explanation": "90 × 100 = 9,000."
          },
          {
            "id": "fp-3-8",
            "question": "Compose the number: 6 millions + 8 thousands + 3 tens + 5 ones:",
            "options": [
              "6,008,035",
              "6,800,035",
              "6,080,350",
              "6,008,350"
            ],
            "correctIndex": 0,
            "hint": "Millions=6, Thousands period=008, Units period=035.",
            "explanation": "6,008,035."
          },
          {
            "id": "fp-3-9",
            "question": "What is the word form of 1,000,000,000?",
            "options": [
              "One Million",
              "One Thousand",
              "One Milliard (One Billion)",
              "Ten Million"
            ],
            "correctIndex": 2,
            "hint": "In Grade 4 Egyptian curriculum, 1 followed by 9 zeros is One Milliard.",
            "explanation": "One milliard (or one billion)."
          },
          {
            "id": "fp-3-10",
            "question": "In the number 8,070,500, what is the decomposed expanded form?",
            "options": [
              "8,000,000 + 70,000 + 500",
              "8,000,000 + 700,000 + 500",
              "8,000,000 + 7,000 + 500",
              "800,000 + 70,000 + 500"
            ],
            "correctIndex": 0,
            "hint": "Zero digits have no value in expanded form.",
            "explanation": "8,000,000 + 70,000 + 500."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "Graded Quiz: Lessons 3 & 4 (Forms of Numbers & Composing / Decomposing)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-3-1",
            "question": "The standard form of: 700,000 + 50,000 + 300 + 9 is: [Cairo 2024]",
            "options": [
              "750,309",
              "753,009",
              "705,309",
              "750,039"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "700,000 + 50,000 = 750,000; Thousands digit=0; Hundreds=3; Tens=0; Ones=9 -> 750,309."
          },
          {
            "id": "qz-3-2",
            "question": "5 millions + 40 thousands + 6 = ___ [Giza 2024]",
            "options": [
              "5,400,006",
              "5,040,006",
              "5,040,600",
              "50,400,006"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "5 in millions, 040 in thousands, 006 in units -> 5,040,006."
          },
          {
            "id": "qz-3-3",
            "question": "The analytical form (3 × 1,000,000) + (5 × 1,000) + (2 × 10) in standard form is: [Alexandria 2024]",
            "options": [
              "3,500,020",
              "3,005,020",
              "3,050,020",
              "3,520,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 in Millions, 5 in Thousands, 2 in Tens, zeros in all other places: 3,005,020."
          },
          {
            "id": "qz-3-4",
            "question": "250 tens = ___ [Monufia 2024]",
            "options": [
              "25",
              "2,500",
              "25,000",
              "250"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "250 × 10 = 2,500."
          },
          {
            "id": "qz-3-5",
            "question": "Which of the following represents 17 million, 400 thousand in expanded form? [Qalyubia 2024]",
            "options": [
              "10,000,000 + 7,000,000 + 400,000",
              "17,000,000 + 4,000",
              "10,000,000 + 700,000 + 40,000",
              "1,000,000 + 7,000,000 + 400,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "10,000,000 + 7,000,000 + 400,000."
          },
          {
            "id": "qz-3-6",
            "question": "How do you write 'two milliard, five hundred million' in standard form? [Dakahlia 2024]",
            "options": [
              "2,050,000,000",
              "2,500,000,000",
              "2,500,000",
              "25,000,000,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 in Milliards period, 500 in Millions period, 000 in Thousands, 000 in Ones: 2,500,000,000."
          },
          {
            "id": "qz-3-7",
            "question": "3,600,000 = ___ hundreds: [Ismailia 2024]",
            "options": [
              "360",
              "3,600",
              "36,000",
              "360,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3,600,000 ÷ 100 = 36,000."
          },
          {
            "id": "qz-3-8",
            "question": "What is the word form of 9,000,090? [Suez 2024]",
            "options": [
              "Nine million, ninety",
              "Nine million, nine hundred",
              "Nine million, nine thousand",
              "Nine hundred thousand, ninety"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "9 million in the millions period, and 90 in the ones period: Nine million, ninety."
          },
          {
            "id": "qz-3-9",
            "question": "Which number equals (4 × 100,000) + (9 × 100)? [Fayoum 2024]",
            "options": [
              "400,900",
              "409,000",
              "490,000",
              "40,900"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "400,000 + 900 = 400,900."
          },
          {
            "id": "qz-3-10",
            "question": "The number 6,402,015 decomposed into periods is: [Beni Suef 2024]",
            "options": [
              "6 millions, 402 thousands, 15 ones",
              "60 millions, 402 thousands, 15 ones",
              "6 millions, 42 thousands, 15 ones",
              "6 millions, 402 hundreds, 15 ones"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Millions=6, Thousands=402, Ones=15."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l5-6",
      "number": "Lessons 5 & 6",
      "title": "Comparing Big Numbers in Multiple Forms",
      "subtitle": "Comparing Standard, Expanded, and Word Forms Using >, <, =",
      "concept": "Concept 2: Using Place Value",
      "parts": [
        {
          "id": "part-5-1",
          "title": "Part 1: The Two Golden Rules of Comparing Big Numbers",
          "image": "assets/img/moasser_comparing_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                To compare any two big numbers, follow these <strong>Two Golden Rules</strong>:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\">\n                                    <div class=\"flex items-center gap-2 mb-2\">\n                                        <span class=\"w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs\">Rule 1</span>\n                                        <h4 class=\"font-bold text-indigo-900 text-base\">Count the Digits</h4>\n                                    </div>\n                                    <p class=\"text-xs text-indigo-800\">The number with <strong>more digits</strong> is ALWAYS the greater number!</p>\n                                    <div class=\"bg-white p-2.5 rounded-lg border border-indigo-100 text-center font-mono text-sm font-bold text-indigo-700 mt-2\">\n                                        1,024,500 (7 digits) > 984,320 (6 digits)\n                                    </div>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\">\n                                    <div class=\"flex items-center gap-2 mb-2\">\n                                        <span class=\"w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs\">Rule 2</span>\n                                        <h4 class=\"font-bold text-emerald-900 text-base\">Same Digits? Compare from Left</h4>\n                                    </div>\n                                    <p class=\"text-xs text-emerald-800\">If both numbers have the same number of digits, compare corresponding digits starting from the <strong>highest place value (far left)</strong>.</p>\n                                    <div class=\"bg-white p-2.5 rounded-lg border border-emerald-100 text-center font-mono text-sm font-bold text-emerald-700 mt-2\">\n                                        5,482,100 < 5,491,000 (8 < 9 in ten-thousands)\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Comparing Numbers (El Moasser p. 37)",
            "problem": "Compare using >, < or =: (1) 8,421,900 [ ? ] 8,423,100, (2) 1,000,000,000 [ ? ] 999,999,999",
            "steps": [
              {
                "item": "Problem 1",
                "explanation": "Both have 7 digits. Comparing from left: 8=8, 4=4, 2=2, but 1 < 3 in thousands. So 8,421,900 < 8,423,100."
              },
              {
                "item": "Problem 2",
                "explanation": "1,000,000,000 has 10 digits while 999,999,999 has 9 digits. 10 digits > 9 digits! So 1,000,000,000 > 999,999,999."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-comp-1",
              "question": "Compare: 4,520,314 [ ? ] 4,520,341",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 1,
              "explanation": "In tens place: 1 < 4, so 4,520,314 < 4,520,341."
            }
          ]
        },
        {
          "id": "part-5-2",
          "title": "Part 2: Comparing Numbers in Different Forms",
          "image": "assets/img/selah_comparing_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                When numbers are given in different forms (e.g., expanded vs word form), always \n                                <span class=\"font-bold text-indigo-700\">convert both numbers into Standard Form first</span>, then apply the comparison rules!\n                            </p>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Different Forms (El Moasser p. 39)",
            "problem": "Compare: 4 millions, 500 thousands [ ? ] 4,000,000 + 50,000",
            "steps": [
              {
                "item": "Convert Left",
                "explanation": "4 millions, 500 thousands = 4,500,000"
              },
              {
                "item": "Convert Right",
                "explanation": "4,000,000 + 50,000 = 4,050,000"
              },
              {
                "item": "Compare",
                "explanation": "4,500,000 > 4,050,000"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-comp-2",
              "question": "Compare: 5 milliards [ ? ] 5,000,000,000",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 2,
              "explanation": "5 milliards = 5,000,000,000. They are equal."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lessons 5 & 6",
        "description": "Master comparing big numbers across standard, expanded, and word forms.",
        "questions": [
          {
            "id": "fp-5-1",
            "question": "Compare: 34,600,719 ___ 234,060,719",
            "options": [
              "<",
              ">",
              "=",
              "Cannot compare"
            ],
            "correctIndex": 0,
            "hint": "Count digits first! 34,600,719 has 8 digits, while 234,060,719 has 9 digits.",
            "explanation": "The number with fewer digits is always smaller. 8 digits < 9 digits."
          },
          {
            "id": "fp-5-2",
            "question": "Compare: 8,421,090 ___ 8,421,900",
            "options": [
              ">",
              "<",
              "=",
              "≈"
            ],
            "correctIndex": 1,
            "hint": "Both have 7 digits. Compare from left to right: 8=8, 4=4, 2=2, 1=1, then in Hundreds 0 < 9.",
            "explanation": "0 hundreds < 9 hundreds, so 8,421,090 < 8,421,900."
          },
          {
            "id": "fp-5-3",
            "question": "Compare: (5 × 1,000,000) + (3 × 1,000) ___ 5,003,000",
            "options": [
              "<",
              ">",
              "=",
              "≠"
            ],
            "correctIndex": 2,
            "hint": "Convert to standard form: 5,000,000 + 3,000 = 5,003,000.",
            "explanation": "Both sides equal 5,003,000, so they are equal (=)."
          },
          {
            "id": "fp-5-4",
            "question": "Compare: 7 million ___ 7,000 hundred",
            "options": [
              ">",
              "<",
              "=",
              "None"
            ],
            "correctIndex": 0,
            "hint": "7,000 hundred = 7,000 × 100 = 700,000. Compare 7,000,000 with 700,000.",
            "explanation": "7,000,000 > 700,000."
          },
          {
            "id": "fp-5-5",
            "question": "Which of the following statements is FALSE?",
            "options": [
              "45,000 < 54,000",
              "1,000,000 > 999,999",
              "500 tens = 5,000",
              "8,020,000 > 8,200,000"
            ],
            "correctIndex": 3,
            "hint": "Compare 8,020,000 with 8,200,000: 0 hundred thousands < 2 hundred thousands.",
            "explanation": "8,020,000 is LESS than 8,200,000, so that statement is FALSE."
          },
          {
            "id": "fp-5-6",
            "question": "Which number is greater than 6,540,200?",
            "options": [
              "6,540,199",
              "6,539,999",
              "6,541,000",
              "6,500,000"
            ],
            "correctIndex": 2,
            "hint": "Look at the Thousands place: 41 thousands > 40 thousands.",
            "explanation": "6,541,000 > 6,540,200."
          },
          {
            "id": "fp-5-7",
            "question": "Compare: 1 milliard ___ 999,999,999",
            "options": [
              ">",
              "<",
              "=",
              "≈"
            ],
            "correctIndex": 0,
            "hint": "1 milliard has 10 digits; 999,999,999 has 9 digits.",
            "explanation": "10 digits > 9 digits. 1,000,000,000 > 999,999,999."
          },
          {
            "id": "fp-5-8",
            "question": "Compare: 300 thousands ___ 3 millions",
            "options": [
              "<",
              ">",
              "=",
              "≠"
            ],
            "correctIndex": 0,
            "hint": "300 thousands = 300,000 (6 digits), while 3 millions = 3,000,000 (7 digits).",
            "explanation": "300,000 < 3,000,000."
          },
          {
            "id": "fp-5-9",
            "question": "Which symbol makes 9,870,450 ___ 9,870,540 true?",
            "options": [
              "<",
              ">",
              "=",
              "≥"
            ],
            "correctIndex": 0,
            "hint": "Hundreds place: 4 < 5.",
            "explanation": "450 < 540, so < is correct."
          },
          {
            "id": "fp-5-10",
            "question": "Compare: 40,000 + 8,000 + 50 ___ 48,500",
            "options": [
              "<",
              ">",
              "=",
              "None"
            ],
            "correctIndex": 0,
            "hint": "40,000 + 8,000 + 50 = 48,050. Now compare 48,050 with 48,500.",
            "explanation": "48,050 < 48,500."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "Graded Quiz: Lessons 5 & 6 (Comparing Big Numbers)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-5-1",
            "question": "Which of the following is correct? [Cairo 2024]",
            "options": [
              "6,750,000 > 6,755,000",
              "4,320,000 < 4,319,999",
              "9,000,000 = 9 millions",
              "500,000 > 1,000,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "9,000,000 is identical to 9 millions in word form."
          },
          {
            "id": "qz-5-2",
            "question": "Compare: 5 milliard ___ 5,000,000,000 [Giza 2024]",
            "options": [
              "=",
              "<",
              ">",
              "≈"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5 milliard in standard form is exactly 5,000,000,000."
          },
          {
            "id": "qz-5-3",
            "question": "Which number is strictly between 450,200 and 450,300? [Alexandria 2024]",
            "options": [
              "450,199",
              "450,250",
              "450,305",
              "450,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "450,250 lies between 450,200 and 450,300."
          },
          {
            "id": "qz-5-4",
            "question": "Compare: (8 × 100,000) + (4 × 1,000) ___ 840,000 [Qalyubia 2024]",
            "options": [
              "<",
              ">",
              "=",
              "None"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "800,000 + 4,000 = 804,000. 804,000 < 840,000."
          },
          {
            "id": "qz-5-5",
            "question": "The smallest number among the following is: [Dakahlia 2024]",
            "options": [
              "3,450,000",
              "3,405,000",
              "3,045,000",
              "3,540,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Compare Hundred Thousands: 0 in 3,045,000 is the smallest."
          },
          {
            "id": "qz-5-6",
            "question": "The greatest number among the following is: [Gharbia 2024]",
            "options": [
              "8,900,123",
              "8,901,000",
              "8,899,999",
              "8,910,000"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "Compare Ten Thousands: 8,910,000 has 1 ten thousand, which is larger than 0 in the others."
          },
          {
            "id": "qz-5-7",
            "question": "Compare: 80 million ___ 800 hundred thousand [Sharqia 2024]",
            "options": [
              "=",
              ">",
              "<",
              "≠"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "800 hundred thousand = 800 × 100,000 = 80,000,000 = 80 million. They are equal."
          },
          {
            "id": "qz-5-8",
            "question": "Which expression makes the comparison TRUE: 742,000 > ___? [Port Said 2024]",
            "options": [
              "742,500",
              "741,999",
              "743,000",
              "750,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "742,000 > 741,999 is true."
          },
          {
            "id": "qz-5-9",
            "question": "Compare: 6 million, 40 thousand ___ 6,400,000 [Ismailia 2024]",
            "options": [
              "<",
              ">",
              "=",
              "≈"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6,040,000 < 6,400,000."
          },
          {
            "id": "qz-5-10",
            "question": "How many digits in 72,000,000 compared to 8,000,000? [Suez 2024]",
            "options": [
              "8 digits vs 7 digits (so 72,000,000 is greater)",
              "Both have 7 digits",
              "8,000,000 is greater",
              "Cannot tell"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "72,000,000 has 8 digits, while 8,000,000 has 7 digits. More digits means greater value."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l7",
      "number": "Lesson 7",
      "title": "Descending and Ascending Numbers",
      "subtitle": "Ordering Big Numbers and Population Statistics",
      "concept": "Concept 2: Using Place Value",
      "parts": [
        {
          "id": "part-7-1",
          "title": "Part 1: Ascending and Descending Strategies",
          "image": "assets/img/moasser_ordering_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                Ordering numbers is an extension of comparing:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-1\">🌱 Ascending Order (تصاعدياً)</h4>\n                                    <p class=\"text-xs text-emerald-800 mb-2\">From the <strong>SMALLEST</strong> to the <strong>GREATEST</strong> (going up the stairs).</p>\n                                    <div class=\"bg-white p-2 rounded border border-emerald-100 text-center font-mono font-bold text-emerald-700 text-xs\">\n                                        12,000 < 15,400 < 18,900 < 25,000\n                                    </div>\n                                </div>\n                                <div class=\"bg-blue-50 border-2 border-blue-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-blue-900 text-base mb-1\">🌊 Descending Order (تنازلياً)</h4>\n                                    <p class=\"text-xs text-blue-800 mb-2\">From the <strong>GREATEST</strong> to the <strong>SMALLEST</strong> (going down the stairs).</p>\n                                    <div class=\"bg-white p-2 rounded border border-blue-100 text-center font-mono font-bold text-blue-700 text-xs\">\n                                        25,000 > 18,900 > 15,400 > 12,000\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Ordering Numbers (El Moasser p. 43)",
            "problem": "Arrange in ASCENDING order: [ 3,452,100 ; 3,542,000 ; 3,425,999 ; 3,452,099 ]",
            "steps": [
              {
                "item": "Step 1",
                "explanation": "All numbers have 7 digits and start with 3 millions."
              },
              {
                "item": "Step 2",
                "explanation": "Compare hundred-thousands: 3,4xx,xxx vs 3,542,000 (3,542,000 is greatest)."
              },
              {
                "item": "Step 3",
                "explanation": "Among the 3,4xx,xxx numbers: ten-thousands are 2, 5, 5 -> 3,425,999 is smallest."
              },
              {
                "item": "Step 4",
                "explanation": "Between 3,452,100 and 3,452,099: hundreds are 1 vs 0 -> 3,452,099 < 3,452,100."
              },
              {
                "item": "Final Order",
                "explanation": "3,425,999 < 3,452,099 < 3,452,100 < 3,542,000"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-order-1",
              "question": "Arrange in DESCENDING order: [ 75,400 ; 75,040 ; 74,500 ]",
              "options": [
                "75,400 > 75,040 > 74,500",
                "74,500 > 75,040 > 75,400",
                "75,040 > 75,400 > 74,500"
              ],
              "correctIndex": 0,
              "explanation": "Descending means from greatest to smallest: 75,400 > 75,040 > 74,500."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 7",
        "description": "Practice sorting numbers in ascending and descending order.",
        "questions": [
          {
            "id": "fp-7-1",
            "question": "What does 'Ascending Order' mean?",
            "options": [
              "Arranging from least to greatest",
              "Arranging from greatest to least",
              "Arranging by number of letters",
              "Arranging in random order"
            ],
            "correctIndex": 0,
            "hint": "Think of climbing UP a mountain: starting from the bottom (least) to the top (greatest).",
            "explanation": "Ascending order means from smallest (least) to largest (greatest)."
          },
          {
            "id": "fp-7-2",
            "question": "What does 'Descending Order' mean?",
            "options": [
              "Arranging from greatest to least",
              "Arranging from least to greatest",
              "Rounding to nearest ten",
              "Multiplying by 10"
            ],
            "correctIndex": 0,
            "hint": "Think of going DOWN a slide: starting from the top (greatest) to the bottom (least).",
            "explanation": "Descending order means from largest (greatest) to smallest (least)."
          },
          {
            "id": "fp-7-3",
            "question": "Arrange in ascending order: [ 450,000 , 54,000 , 405,000 ]",
            "options": [
              "54,000 , 405,000 , 450,000",
              "450,000 , 405,000 , 54,000",
              "405,000 , 54,000 , 450,000",
              "54,000 , 450,000 , 405,000"
            ],
            "correctIndex": 0,
            "hint": "54,000 has 5 digits (smallest). Between 405,000 and 450,000, 405,000 < 450,000.",
            "explanation": "54,000 < 405,000 < 450,000."
          },
          {
            "id": "fp-7-4",
            "question": "Arrange in descending order: [ 1,200,000 , 950,000 , 1,020,000 ]",
            "options": [
              "1,200,000 , 1,020,000 , 950,000",
              "950,000 , 1,020,000 , 1,200,000",
              "1,020,000 , 1,200,000 , 950,000",
              "1,200,000 , 950,000 , 1,020,000"
            ],
            "correctIndex": 0,
            "hint": "Descending is from greatest to least. 1,200,000 is largest, 950,000 is smallest.",
            "explanation": "1,200,000 > 1,020,000 > 950,000."
          },
          {
            "id": "fp-7-5",
            "question": "Before ordering numbers written in word form, expanded form, and standard form, what is the best strategy?",
            "options": [
              "Convert all numbers to standard form first",
              "Count the words in each number",
              "Round all numbers to nearest ten",
              "Guess based on the first word"
            ],
            "correctIndex": 0,
            "hint": "Converting all items to standard form (digits) allows easy digit counting and place-by-place comparison.",
            "explanation": "Golden Rule: Always convert all numbers to Standard Form first!"
          },
          {
            "id": "fp-7-6",
            "question": "Which list is arranged in ASCENDING order?",
            "options": [
              "2,100,000 ; 2,350,000 ; 3,000,000",
              "3,000,000 ; 2,350,000 ; 2,100,000",
              "2,350,000 ; 2,100,000 ; 3,000,000",
              "3,000,000 ; 2,100,000 ; 2,350,000"
            ],
            "correctIndex": 0,
            "hint": "Ascending goes up: smallest to largest.",
            "explanation": "2,100,000 < 2,350,000 < 3,000,000."
          },
          {
            "id": "fp-7-7",
            "question": "Which list is arranged in DESCENDING order?",
            "options": [
              "8,500,000 ; 8,450,000 ; 8,400,000",
              "8,400,000 ; 8,450,000 ; 8,500,000",
              "8,450,000 ; 8,500,000 ; 8,400,000",
              "8,400,000 ; 8,500,000 ; 8,450,000"
            ],
            "correctIndex": 0,
            "hint": "Descending goes down: largest to smallest.",
            "explanation": "8,500,000 > 8,450,000 > 8,400,000."
          },
          {
            "id": "fp-7-8",
            "question": "Order these populations from least to greatest: City A (1,450,000), City B (980,000), City C (2,100,000):",
            "options": [
              "City B, City A, City C",
              "City C, City A, City B",
              "City A, City B, City C",
              "City B, City C, City A"
            ],
            "correctIndex": 0,
            "hint": "980,000 (6 digits) < 1,450,000 (7 digits) < 2,100,000 (7 digits).",
            "explanation": "City B (980,000) < City A (1,450,000) < City C (2,100,000)."
          },
          {
            "id": "fp-7-9",
            "question": "Which number would fit in the blank for ascending order: 4,200,000 ; ___ ; 4,500,000?",
            "options": [
              "4,150,000",
              "4,350,000",
              "4,550,000",
              "4,600,000"
            ],
            "correctIndex": 1,
            "hint": "Find the number between 4,200,000 and 4,500,000.",
            "explanation": "4,350,000 is between 4,200,000 and 4,500,000."
          },
          {
            "id": "fp-7-10",
            "question": "Which number would fit in the blank for descending order: 9,000,000 ; ___ ; 8,000,000?",
            "options": [
              "9,500,000",
              "8,500,000",
              "7,900,000",
              "7,500,000"
            ],
            "correctIndex": 1,
            "hint": "The number must be less than 9,000,000 and greater than 8,000,000.",
            "explanation": "8,500,000 is between 9,000,000 and 8,000,000."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "Graded Quiz: Lesson 7 (Descending and Ascending Numbers)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-7-1",
            "question": "Which of the following is arranged in ascending order? [Cairo 2024]",
            "options": [
              "534,210 ; 543,210 ; 553,210",
              "553,210 ; 543,210 ; 534,210",
              "543,210 ; 534,210 ; 553,210",
              "534,210 ; 553,210 ; 543,210"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "534,210 < 543,210 < 553,210 is strictly ascending."
          },
          {
            "id": "qz-7-2",
            "question": "Arrange in descending order: 8 millions, 800 thousands, 80 thousands: [Giza 2024]",
            "options": [
              "8,000,000 ; 800,000 ; 80,000",
              "80,000 ; 800,000 ; 8,000,000",
              "800,000 ; 8,000,000 ; 80,000",
              "8,000,000 ; 80,000 ; 800,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Descending means greatest to least: 8,000,000 > 800,000 > 80,000."
          },
          {
            "id": "qz-7-3",
            "question": "Which number is the smallest in: [ 7,040,000 , 7,400,000 , 7,004,000 , 7,404,000 ]? [Alexandria 2024]",
            "options": [
              "7,004,000",
              "7,040,000",
              "7,400,000",
              "7,404,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "7,004,000 has 0 in Hundred Thousands and 4 in Thousands."
          },
          {
            "id": "qz-7-4",
            "question": "Which number is the greatest in: [ 5,230,100 , 5,320,100 , 5,203,100 ]? [Qalyubia 2024]",
            "options": [
              "5,320,100",
              "5,230,100",
              "5,203,100",
              "All are equal"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,320,100 has 3 in the Hundred Thousands place."
          },
          {
            "id": "qz-7-5",
            "question": "Put in ascending order: [ 1 milliard , 900 million , 950 million ]: [Dakahlia 2024]",
            "options": [
              "900 million , 950 million , 1 milliard",
              "1 milliard , 950 million , 900 million",
              "950 million , 900 million , 1 milliard",
              "900 million , 1 milliard , 950 million"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "900,000,000 < 950,000,000 < 1,000,000,000."
          },
          {
            "id": "qz-7-6",
            "question": "If 4 numbers are arranged in descending order, the FIRST number must be: [Sharqia 2024]",
            "options": [
              "The greatest",
              "The smallest",
              "Zero",
              "Any number"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Descending order begins with the greatest number."
          },
          {
            "id": "qz-7-7",
            "question": "If 4 numbers are arranged in ascending order, the LAST number must be: [Monufia 2024]",
            "options": [
              "The greatest",
              "The smallest",
              "The middle",
              "Zero"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Ascending order ends with the greatest number."
          },
          {
            "id": "qz-7-8",
            "question": "Arrange: 60,000 + 400 , 64,000 , 60,400 in descending order: [Port Said 2024]",
            "options": [
              "64,000 ; 60,400 ; 60,400 (two equal)",
              "64,000 ; 60,400",
              "60,400 ; 64,000",
              "None"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "60,000 + 400 = 60,400. So 64,000 is greatest, followed by 60,400."
          },
          {
            "id": "qz-7-9",
            "question": "Order from greatest to least: [ 45,670 , 45,760 , 45,076 ]: [Sohag 2024]",
            "options": [
              "45,760 ; 45,670 ; 45,076",
              "45,076 ; 45,670 ; 45,760",
              "45,670 ; 45,760 ; 45,076",
              "45,760 ; 45,076 ; 45,670"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "45,760 > 45,670 > 45,076."
          },
          {
            "id": "qz-7-10",
            "question": "What is the third number in ascending order: [ 500,000 , 120,000 , 750,000 , 300,000 ]? [Assiut 2024]",
            "options": [
              "500,000",
              "300,000",
              "750,000",
              "120,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Ascending order: 120,000 (1st) < 300,000 (2nd) < 500,000 (3rd) < 750,000 (4th)."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l8",
      "number": "Lesson 8",
      "title": "Rounding Rules & Midpoint Strategy",
      "subtitle": "Midpoint Strategy, Rich / Poor Digits, Rounding to 10, 100, 1,000, 10,000, 100,000, and Millions",
      "concept": "Concept 2: Using Place Value",
      "parts": [
        {
          "id": "part-8-1",
          "title": "Part 1: The Midpoint Strategy (استراتيجية نقطة المنتصف)",
          "image": "assets/img/selah_rounding_midpoint.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                <strong>Rounding (التقريب):</strong> Replacing a number with another number that is close to it and easier to work with.\n                            </p>\n                            <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\">\n                                <h4 class=\"font-bold text-indigo-900 text-base mb-2\">📍 Midpoint Strategy Steps:</h4>\n                                <ol class=\"list-decimal list-inside text-xs text-indigo-800 space-y-1.5\">\n                                    <li>Determine the two benchmarks on the vertical number line (lower benchmark and upper benchmark).</li>\n                                    <li>Find the <strong>midpoint (نقطة المنتصف)</strong> halfway between the two benchmarks.</li>\n                                    <li>Plot the number:\n                                        <ul class=\"list-disc list-inside ml-4 mt-1 text-gray-700\">\n                                            <li>If the number is <strong>at or above the midpoint</strong>, round UP to the upper benchmark.</li>\n                                            <li>If the number is <strong>below the midpoint</strong>, round DOWN to the lower benchmark.</li>\n                                        </ul>\n                                    </li>\n                                </ol>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Midpoint Strategy (El Moasser p. 49)",
            "problem": "Round 6,700 to the nearest THOUSAND using the Midpoint Strategy.",
            "steps": [
              {
                "item": "Benchmarks",
                "explanation": "Lower benchmark is 6,000; Upper benchmark is 7,000."
              },
              {
                "item": "Midpoint",
                "explanation": "The midpoint halfway between 6,000 and 7,000 is 6,500."
              },
              {
                "item": "Plot & Compare",
                "explanation": "6,700 is greater than 6,500 (above the midpoint)."
              },
              {
                "item": "Conclusion",
                "explanation": "6,700 rounds UP to 7,000."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-round-1",
              "question": "What is the midpoint between 40,000 and 50,000?",
              "options": [
                "42,500",
                "45,000",
                "47,500",
                "40,500"
              ],
              "correctIndex": 1,
              "explanation": "The midpoint is 45,000."
            }
          ]
        },
        {
          "id": "part-8-2",
          "title": "Part 2: Rounding Rule (Rich & Poor Digits)",
          "image": "assets/img/moasser_rounding_rules.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                The <strong>Rounding Rule</strong> classifies digits into two groups:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-rose-900 text-base mb-1\">🍂 Poor / Miserly Digits (الأرقام البخيلة)</h4>\n                                    <div class=\"font-mono font-bold text-rose-700 text-lg bg-white p-2 rounded text-center border my-2\">\n                                        0, 1, 2, 3, 4\n                                    </div>\n                                    <p class=\"text-xs text-rose-800\">Do NOT add anything! The rounding digit stays the same.</p>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-1\">🎁 Rich / Generous Digits (الأرقام الكريمة)</h4>\n                                    <div class=\"font-mono font-bold text-emerald-700 text-lg bg-white p-2 rounded text-center border my-2\">\n                                        5, 6, 7, 8, 9\n                                    </div>\n                                    <p class=\"text-xs text-emerald-800\">ADD 1 to the rounding digit!</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl text-xs text-amber-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">Four Steps to Round Any Number:</p>\n                                <p>1. Underline the digit in the place you are rounding to.</p>\n                                <p>2. Circle the digit immediately to its right.</p>\n                                <p>3. If circled digit is rich (5-9), add 1 to the underlined digit. If poor (0-4), leave it unchanged.</p>\n                                <p>4. Change all digits to the right into zeros.</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "Worked Example: Rounding Rules (El Moasser p. 51)",
            "problem": "Round 7,486,215 to: (1) Nearest Hundred Thousand, (2) Nearest Million.",
            "steps": [
              {
                "item": "Nearest 100,000",
                "explanation": "Hundred thousands digit is 4. Look right: 8 is rich! Add 1 to 4 -> 5. Result: 7,500,000."
              },
              {
                "item": "Nearest Million",
                "explanation": "Millions digit is 7. Look right: 4 is poor! 7 stays 7. Result: 7,000,000."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-round-2",
              "question": "Round 53,820 to the nearest THOUSAND:",
              "options": [
                "53,000",
                "54,000",
                "50,000",
                "53,800"
              ],
              "correctIndex": 1,
              "explanation": "Thousands digit is 3. Right neighbor is 8 (rich) -> 3 becomes 4 -> 54,000."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 8",
        "description": "Practice rounding to nearest 10, 100, 1,000, 10,000, 100,000, and Million.",
        "questions": [
          {
            "id": "fp-8-1",
            "question": "Round 7,682 to the nearest THOUSAND:",
            "options": [
              "7,000",
              "8,000",
              "7,600",
              "7,700"
            ],
            "correctIndex": 1,
            "hint": "Underline the Thousands digit (7). Look at the digit to the right (6). Since 6 is rich (≥ 5), add 1 to 7.",
            "explanation": "6 is a rich digit, so 7 becomes 8, and the rest turn to zeros: 8,000."
          },
          {
            "id": "fp-8-2",
            "question": "Round 43,219 to the nearest TEN THOUSAND:",
            "options": [
              "40,000",
              "50,000",
              "43,000",
              "44,000"
            ],
            "correctIndex": 0,
            "hint": "Ten thousands digit is 4. Next digit is 3 (poor, < 5). Keep 4.",
            "explanation": "3 is poor, so 4 stays 4, giving 40,000."
          },
          {
            "id": "fp-8-3",
            "question": "What is the midpoint between 6,000 and 7,000?",
            "options": [
              "6,500",
              "6,100",
              "6,900",
              "6,250"
            ],
            "correctIndex": 0,
            "hint": "Halfway between 6,000 and 7,000 is 6,000 + 500.",
            "explanation": "6,500 is the exact midpoint."
          },
          {
            "id": "fp-8-4",
            "question": "Using the midpoint strategy, round 6,800 to the nearest thousand:",
            "options": [
              "7,000",
              "6,000",
              "6,500",
              "6,800"
            ],
            "correctIndex": 0,
            "hint": "The midpoint is 6,500. 6,800 is ABOVE the midpoint, so round up to the top benchmark.",
            "explanation": "6,800 is greater than the midpoint (6,500), so it rounds up to 7,000."
          },
          {
            "id": "fp-8-5",
            "question": "Which digits are considered 'Poor' (or 'Lean') in rounding?",
            "options": [
              "0, 1, 2, 3, 4",
              "5, 6, 7, 8, 9",
              "1, 3, 5, 7, 9",
              "0, 2, 4, 6, 8"
            ],
            "correctIndex": 0,
            "hint": "Poor digits do NOT add anything to the rounded digit.",
            "explanation": "0, 1, 2, 3, and 4 do not give anything to the target digit."
          },
          {
            "id": "fp-8-6",
            "question": "Which digits are considered 'Rich' (or 'Generous') in rounding?",
            "options": [
              "5, 6, 7, 8, 9",
              "0, 1, 2, 3, 4",
              "0, 5",
              "1, 2, 3, 4, 5"
            ],
            "correctIndex": 0,
            "hint": "Rich digits add +1 to the rounded digit.",
            "explanation": "5, 6, 7, 8, and 9 add 1 to the target digit."
          },
          {
            "id": "fp-8-7",
            "question": "Round 5,499,999 to the nearest MILLION:",
            "options": [
              "5,000,000",
              "6,000,000",
              "5,500,000",
              "5,400,000"
            ],
            "correctIndex": 0,
            "hint": "Millions digit is 5. Next digit is 4 (poor). Keep 5.",
            "explanation": "4 is a poor digit, so 5 stays 5: 5,000,000."
          },
          {
            "id": "fp-8-8",
            "question": "Round 734,901 to the nearest HUNDRED THOUSAND:",
            "options": [
              "700,000",
              "800,000",
              "730,000",
              "735,000"
            ],
            "correctIndex": 0,
            "hint": "Hundred thousands digit is 7. Look at Ten Thousands digit: 3 (poor).",
            "explanation": "3 is poor, so 7 stays 7: 700,000."
          },
          {
            "id": "fp-8-9",
            "question": "What is the midpoint between 30,000 and 40,000?",
            "options": [
              "35,000",
              "30,500",
              "31,000",
              "39,000"
            ],
            "correctIndex": 0,
            "hint": "Halfway between 30,000 and 40,000.",
            "explanation": "35,000 is the midpoint."
          },
          {
            "id": "fp-8-10",
            "question": "The number 4,750 rounded to the nearest HUNDRED is:",
            "options": [
              "4,800",
              "4,700",
              "5,000",
              "4,750"
            ],
            "correctIndex": 0,
            "hint": "Hundreds digit is 7. Tens digit is 5 (rich). 7 + 1 = 8.",
            "explanation": "5 is rich, so 7 rounds up to 8: 4,800."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "Graded Quiz: Lesson 8 (Rounding Rules & Midpoint Strategy)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-8-1",
            "question": "Round 2,357 to the nearest THOUSAND: [Cairo 2024]",
            "options": [
              "2,000",
              "3,000",
              "2,400",
              "2,300"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Hundreds digit is 3 (poor), so 2 stays 2: 2,000."
          },
          {
            "id": "qz-8-2",
            "question": "6,842 ≈ 6,800 is rounded to the nearest: [Giza 2024]",
            "options": [
              "Hundred",
              "Ten",
              "Thousand",
              "Ten Thousand"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "The change occurs at the hundreds place (last two digits are zeroed): nearest hundred."
          },
          {
            "id": "qz-8-3",
            "question": "Round 3,529,600 to the nearest MILLION: [Alexandria 2024]",
            "options": [
              "4,000,000",
              "3,000,000",
              "3,500,000",
              "3,600,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Millions digit is 3. Hundred Thousands digit is 5 (rich), so 3 + 1 = 4 million."
          },
          {
            "id": "qz-8-4",
            "question": "Which of the following numbers rounds to 2,500 to the nearest hundred? [Qalyubia 2024]",
            "options": [
              "2,485",
              "2,560",
              "2,420",
              "2,590"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "In 2,485, the tens digit is 8 (rich), so 4 rounds up to 5: 2,500."
          },
          {
            "id": "qz-8-5",
            "question": "The smallest whole number that rounds to 1,000 to the nearest thousand is: [Dakahlia 2024]",
            "options": [
              "500",
              "950",
              "999",
              "1,001"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "500 has 5 in hundreds (rich), rounding up to 1,000."
          },
          {
            "id": "qz-8-6",
            "question": "Round 532,876 to the nearest TEN THOUSAND: [Monufia 2024]",
            "options": [
              "530,000",
              "540,000",
              "533,000",
              "500,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Ten Thousands is 3; Thousands digit is 2 (poor) -> 530,000."
          },
          {
            "id": "qz-8-7",
            "question": "What is the midpoint between 700,000 and 800,000? [Sharqia 2024]",
            "options": [
              "750,000",
              "705,000",
              "790,000",
              "725,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "750,000 is exactly halfway."
          },
          {
            "id": "qz-8-8",
            "question": "Round 19,999 to the nearest THOUSAND: [Gharbia 2024]",
            "options": [
              "20,000",
              "19,000",
              "21,000",
              "19,900"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Thousands is 9, next digit is 9 (rich). 19 + 1 = 20 -> 20,000."
          },
          {
            "id": "qz-8-9",
            "question": "Which number rounded to nearest ten gives 80? [Port Said 2024]",
            "options": [
              "84",
              "86",
              "73",
              "88"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4 is poor, so 84 rounds to 80."
          },
          {
            "id": "qz-8-10",
            "question": "Round 9,876,543,210 to the nearest MILLIARD: [Cairo 2024]",
            "options": [
              "10,000,000,000",
              "9,000,000,000",
              "9,900,000,000",
              "1,000,000,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Milliard digit is 9. Millions digit is 8 (rich). 9 + 1 = 10 milliard (10,000,000,000)."
          }
        ],
        "totalQuestions": 10
      }
    },
{
      "id": "u2-l1",
      "number": "Lesson 1",
      "title": "Properties of Addition",
      "subtitle": "Commutative Property, Associative Property, and the Additive Identity",
      "concept": "Unit 2 - Concept 1: Using Addition and Subtraction Strategies",
      "parts": [
        {
          "id": "part-u2-1-1",
          "title": "Part 1: The Three Properties of Addition",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Addition has three important properties that help us calculate quickly and accurately:</p><div class=\"grid grid-cols-1 md:grid-cols-3 gap-4 my-3\"><div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-indigo-900 text-lg mb-2\">1) Commutative Property</h4><p class=\"text-xs text-indigo-700 mb-2\">Changing the order of two addends does not change the sum.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-indigo-800 text-sm border border-indigo-100\" dir=\"ltr\">12 + 8 = 8 + 12 = 20</div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-lg mb-2\">2) Associative Property</h4><p class=\"text-xs text-emerald-700 mb-2\">Changing the grouping (parentheses) of three addends does not change the sum.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-emerald-800 text-sm border border-emerald-100\" dir=\"ltr\">(10 + 8) + 5 = 10 + (8 + 5) = 23</div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-lg mb-2\">3) Additive Identity Property</h4><p class=\"text-xs text-amber-700 mb-2\">Adding zero to any number gives the same number. The additive identity is zero.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-amber-800 text-sm border border-amber-100\" dir=\"ltr\">12 + 0 = 12</div></div></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">Always perform the operations inside parentheses first.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 1 (El Moasser p. 50)",
            "problem": "Complete with the missing numbers, then write the name of the property used:",
            "steps": [
              {
                "item": "32 + 41 = ..... + 32",
                "explanation": "The missing number is 41 — property: Commutative."
              },
              {
                "item": "98 + ..... = 98",
                "explanation": "The missing number is 0 — property: Additive Identity."
              },
              {
                "item": "(6 + .....) + 24 = 6 + (16 + 24)",
                "explanation": "The missing number is 16 — property: Associative."
              },
              {
                "item": "22 + 0 = ..... ",
                "explanation": "The result is 22 — property: Additive Identity."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-1",
              "question": "Complete: 64 + ..... = 24 + 64",
              "options": [
                "24",
                "64",
                "0",
                "88"
              ],
              "correctIndex": 0,
              "explanation": "By the Commutative Property, the missing number is 24."
            },
            {
              "id": "chk-u2-1-2",
              "question": "Complete: 35 + 0 = ..... ",
              "options": [
                "0",
                "35",
                "350",
                "305"
              ],
              "correctIndex": 1,
              "explanation": "By the Additive Identity Property, adding zero keeps the number: 35."
            }
          ]
        },
        {
          "id": "part-u2-1-2",
          "title": "Part 2: Using the Properties to Find Sums Smartly",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">When you use the Associative Property, always look for <span class=\"font-bold text-indigo-700\">\"friendly numbers\"</span> that are easy to add inside the parentheses (like pairs that make 10 or 100) to reach the sum quickly and accurately.</p></div>",
          "workedExample": {
            "title": "Worked Example 2 (El Moasser p. 51)",
            "problem": "Using the properties of addition, find the result and name the property used:",
            "steps": [
              {
                "item": "8 + 55 + 12",
                "explanation": "= 8 + 12 + 55 (Commutative) = (8 + 12) + 55 (Associative) = 20 + 55 = 75"
              },
              {
                "item": "85 + 3 + 15 + 7",
                "explanation": "= 85 + 15 + 3 + 7 (Commutative) = (85 + 15) + (3 + 7) (Associative) = 100 + 10 = 110"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-3",
              "question": "Use the properties to find: 7 + 30 + 13",
              "options": [
                "40",
                "43",
                "50",
                "53"
              ],
              "correctIndex": 2,
              "explanation": "= 7 + 13 + 30 (Commutative) = (7 + 13) + 30 (Associative) = 20 + 30 = 50"
            },
            {
              "id": "chk-u2-1-4",
              "question": "Use the properties to find: 56 + 21 + 44 + 9",
              "options": [
                "120",
                "130",
                "129",
                "140"
              ],
              "correctIndex": 1,
              "explanation": "= (56 + 44) + (21 + 9) = 100 + 30 = 130"
            }
          ]
        },
        {
          "id": "part-u2-1-3",
          "title": "Part 3: Do the Addition Properties Apply to Subtraction?",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-2\">❌ The addition properties do NOT apply to subtraction!</h4><ul class=\"list-disc list-inside text-xs text-rose-800 space-y-2\"><li><strong>Commutative:</strong> <span dir=\"ltr\" class=\"font-mono\">4 - 2 = 2</span> but <span dir=\"ltr\" class=\"font-mono\">2 - 4</span> is less than zero (you will study numbers less than zero in later years) — so subtraction is <strong>not commutative</strong>.</li><li><strong>Associative:</strong> <span dir=\"ltr\" class=\"font-mono\">(12 - 5) - 4 = 7 - 4 = 3</span> but <span dir=\"ltr\" class=\"font-mono\">12 - (5 - 4) = 12 - 1 = 11</span> — so subtraction is <strong>not associative</strong>.</li><li><strong>Identity:</strong> <span dir=\"ltr\" class=\"font-mono\">3 - 0 = 3</span> but <span dir=\"ltr\" class=\"font-mono\">0 - 3</span> is less than zero — so subtraction <strong>has no identity element</strong>.</li></ul></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 51)",
            "problem": "Is subtraction commutative? Is it associative?",
            "steps": [
              {
                "item": "Commutative",
                "explanation": "Notice: 2 - 4 ≠ 4 - 2, so subtraction is not commutative."
              },
              {
                "item": "Associative",
                "explanation": "Notice: (12 - 5) - 4 ≠ 12 - (5 - 4), so subtraction is not associative."
              },
              {
                "item": "Identity",
                "explanation": "Notice: 3 - 0 ≠ 0 - 3, so subtraction has no identity element."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-5",
              "question": "Which addition properties do NOT apply to subtraction?",
              "options": [
                "Commutative only",
                "Associative only",
                "Identity only",
                "All three properties"
              ],
              "correctIndex": 3,
              "explanation": "All three addition properties (Commutative, Associative, Identity) do not apply to subtraction."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 1 (Properties of Addition)",
        "description": "Practice on the properties of addition — from the El Moasser Lesson 1 exercises.",
        "questions": [
          {
            "id": "fp-u2-1-1",
            "question": "The additive identity is ..... ",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "correctIndex": 0,
            "explanation": "The additive identity is zero."
          },
          {
            "id": "fp-u2-1-2",
            "question": "79 + 16 = 16 + 79 is called the ..... property.",
            "options": [
              "Associative",
              "Commutative",
              "Additive Identity",
              "Other"
            ],
            "correctIndex": 1,
            "explanation": "Switching the order of the addends = Commutative Property."
          },
          {
            "id": "fp-u2-1-3",
            "question": "5 + (45 + 10) = (5 + 45) + 10 is called the ..... property.",
            "options": [
              "Associative",
              "Commutative",
              "Additive Identity",
              "Other"
            ],
            "correctIndex": 0,
            "explanation": "Changing the grouping = Associative Property."
          },
          {
            "id": "fp-u2-1-4",
            "question": "34 + 66 = ..... + 34",
            "options": [
              "66",
              "43",
              "34",
              "32"
            ],
            "correctIndex": 0,
            "explanation": "By the Commutative Property, the missing number is 66."
          },
          {
            "id": "fp-u2-1-5",
            "question": "(9 + .....) + 23 = 9 + (15 + 23)",
            "options": [
              "38",
              "32",
              "24",
              "15"
            ],
            "correctIndex": 3,
            "explanation": "By the Associative Property, the missing number is 15."
          },
          {
            "id": "fp-u2-1-6",
            "question": "All of the following are properties of addition EXCEPT ..... ",
            "options": [
              "Commutative",
              "Associative",
              "Additive Identity",
              "Distributive"
            ],
            "correctIndex": 3,
            "explanation": "The Distributive Property is not an addition property."
          },
          {
            "id": "fp-u2-1-7",
            "question": "The additive identity plus 6 equals ..... ",
            "options": [
              "5",
              "6",
              "7",
              "16"
            ],
            "correctIndex": 1,
            "explanation": "0 + 6 = 6."
          },
          {
            "id": "fp-u2-1-8",
            "question": "Which of the following shows the Additive Identity Property?",
            "options": [
              "800 + 67 = 67 + 800",
              "867 = 1 + 866",
              "867 = 67 + (300 + 500)",
              "867 = 0 + 867"
            ],
            "correctIndex": 3,
            "explanation": "Adding zero to a number gives the same number."
          },
          {
            "id": "fp-u2-1-9",
            "question": "Complete and name the property: 2,345 + 0 = ..... ",
            "options": [
              "0",
              "2,345",
              "2,346",
              "23,450"
            ],
            "correctIndex": 1,
            "explanation": "By the Additive Identity Property, the result is 2,345."
          },
          {
            "id": "fp-u2-1-10",
            "question": "Complete: 23 + (153 + 67) = (23 + .....) + 67",
            "options": [
              "23",
              "67",
              "153",
              "220"
            ],
            "correctIndex": 2,
            "explanation": "By the Associative Property, the missing number is 153."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 1 Quiz (Properties of Addition)",
        "description": "Governorate exam questions — El Moasser pp. 54-55.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-1-1",
            "number": 1,
            "governorate": "Suez 2026",
            "question": "The additive identity is ..... ",
            "options": [
              "0",
              "1",
              "2",
              "5"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "The additive identity is zero."
          },
          {
            "id": "q-u2-1-2",
            "number": 2,
            "governorate": "Damietta 2026",
            "question": "316 + 8 = 8 + 316 is called the ..... property.",
            "options": [
              "Commutative",
              "Associative",
              "Distributive",
              "Additive Identity"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Switching the order = Commutative."
          },
          {
            "id": "q-u2-1-3",
            "number": 3,
            "governorate": "Assiut 2025",
            "question": "All of the following are properties of addition EXCEPT ..... ",
            "options": [
              "Associative",
              "Commutative",
              "Additive Identity",
              "Distributive"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "Distributive is not an addition property."
          },
          {
            "id": "q-u2-1-4",
            "number": 4,
            "governorate": "Qalyubia 2026",
            "question": "15 + 0 = 15 uses the property called ..... ",
            "options": [
              "Distributive",
              "Additive Identity",
              "Commutative",
              "Associative"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Adding zero = Additive Identity."
          },
          {
            "id": "q-u2-1-5",
            "number": 5,
            "governorate": "Port Said 2026",
            "question": "(7 + 5) + 2 = 7 + (5 + 2) uses the ..... property.",
            "options": [
              "Commutative",
              "Associative",
              "Distributive",
              "Additive Identity"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Changing the grouping = Associative."
          },
          {
            "id": "q-u2-1-6",
            "number": 6,
            "governorate": "Assiut 2026",
            "question": "24 + 77 = 77 + ..... ",
            "options": [
              "77",
              "43",
              "34",
              "24"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "By the Commutative Property, the missing number is 24."
          },
          {
            "id": "q-u2-1-7",
            "number": 7,
            "governorate": "Dakahlia 2026",
            "question": "0 + 95 = ..... ",
            "options": [
              "950",
              "590",
              "95",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "By the Additive Identity: 0 + 95 = 95."
          },
          {
            "id": "q-u2-1-8",
            "number": 8,
            "governorate": "Cairo 2026",
            "question": "142 + (..... + 253) = (142 + 226) + 253",
            "options": [
              "368",
              "253",
              "226",
              "142"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "By the Associative Property, the missing number is 226."
          },
          {
            "id": "q-u2-1-9",
            "number": 9,
            "governorate": "Minya 2026",
            "question": "The additive identity + 100 = ..... ",
            "options": [
              "101",
              "100",
              "99",
              "90"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "0 + 100 = 100."
          },
          {
            "id": "q-u2-1-10",
            "number": 10,
            "governorate": "Ismailia 2026",
            "question": "Use the properties to find: 19 + 45 + 11",
            "options": [
              "65",
              "75",
              "85",
              "74"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "= (19 + 11) + 45 = 30 + 45 = 75."
          }
        ]
      }
    },
{
      "id": "u2-l2",
      "number": "Lesson 2",
      "title": "Addition with Renaming",
      "subtitle": "Vertical addition with regrouping and estimating sums by rounding",
      "concept": "Unit 2 - Concept 1: Using Addition and Subtraction Strategies",
      "parts": [
        {
          "id": "part-u2-2-1",
          "title": "Part 1: Adding with Renaming (Regrouping)",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">To add large numbers we use <strong>vertical addition</strong>: line up the digits so ones are under ones, tens under tens, and so on. Add each column, and when a column's sum is 10 or more we rename (write the ones digit and carry the tens to the next column).</p><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">Always start adding from the ones place and move left, column by column.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser pp. 56-57)",
            "problem": "Find the sum: 3,269 + 1,925",
            "steps": [
              {
                "item": "Step 1: Add the ones",
                "explanation": "9 + 5 = 14 ones = 1 ten and 4 ones. Write 4, carry 1."
              },
              {
                "item": "Step 2: Add the tens",
                "explanation": "1 + 6 + 2 = 9 tens. Write 9."
              },
              {
                "item": "Step 3: Add the hundreds",
                "explanation": "2 + 9 = 11 hundreds = 1 thousand and 1 hundred. Write 1, carry 1."
              },
              {
                "item": "Step 4: Add the thousands",
                "explanation": "1 + 3 + 1 = 5 thousands."
              },
              {
                "item": "The result",
                "explanation": "3,269 + 1,925 = 5,194"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-2-1",
              "question": "Find the sum: 4,861 + 3,728",
              "options": [
                "8,589",
                "7,589",
                "8,489",
                "7,133"
              ],
              "correctIndex": 0,
              "explanation": "Ones: 1+8=9, tens: 6+2=8, hundreds: 8+7=15 (carry 1), thousands: 1+4+3=8 → 8,589"
            },
            {
              "id": "chk-u2-2-2",
              "question": "Find the sum: 22,654 + 7,346",
              "options": [
                "29,900",
                "30,000",
                "30,010",
                "29,000"
              ],
              "correctIndex": 1,
              "explanation": "Each column carries 1 → 30,000"
            }
          ]
        },
        {
          "id": "part-u2-2-2",
          "title": "Part 2: Estimating Sums by Rounding",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">To estimate a sum we use <strong>rounding</strong>: round both numbers to the same place (nearest ten, hundred, thousand...) then add.</p><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><p class=\"text-sm font-bold text-amber-900\">⚠️ Very important:</p><p class=\"text-xs text-amber-800 mt-1\">When estimating a sum, <strong>round both numbers to the same place</strong> (for example, both to the nearest hundred).</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser pp. 57-58)",
            "problem": "Estimate the sum: 3,728 + 4,861",
            "steps": [
              {
                "item": "Round to the nearest hundred",
                "explanation": "3,728 ≈ 3,700 and 4,861 ≈ 4,900"
              },
              {
                "item": "Add",
                "explanation": "3,700 + 4,900 = 8,600, so the estimate is 8,600"
              },
              {
                "item": "Check reasonableness",
                "explanation": "The actual sum 8,589 is close to the estimate 8,600, so the answer is reasonable."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-2-3",
              "question": "Estimate 293 + 566 by rounding to the nearest hundred:",
              "options": [
                "800",
                "860",
                "900",
                "1,000"
              ],
              "correctIndex": 2,
              "explanation": "293 ≈ 300 and 566 ≈ 600 → 300 + 600 = 900"
            },
            {
              "id": "chk-u2-2-4",
              "question": "Estimate 1,684 + 23,178 by rounding to the nearest thousand:",
              "options": [
                "24,000",
                "25,000",
                "26,000",
                "24,900"
              ],
              "correctIndex": 1,
              "explanation": "1,684 ≈ 2,000 and 23,178 ≈ 23,000 → 2,000 + 23,000 = 25,000"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 2 (Addition with Renaming)",
        "description": "Practice on vertical addition and estimation — from the El Moasser Lesson 2 exercises.",
        "questions": [
          {
            "id": "fp-u2-2-1",
            "question": "Find the sum: 3,429 + 15,630",
            "options": [
              "19,059",
              "18,959",
              "19,159",
              "18,059"
            ],
            "correctIndex": 0,
            "explanation": "3,429 + 15,630 = 19,059"
          },
          {
            "id": "fp-u2-2-2",
            "question": "Find the sum: 16,523 + 38,372",
            "options": [
              "54,795",
              "54,895",
              "55,895",
              "44,895"
            ],
            "correctIndex": 1,
            "explanation": "16,523 + 38,372 = 54,895"
          },
          {
            "id": "fp-u2-2-3",
            "question": "Find the sum: 68,325 + 45,812",
            "options": [
              "114,137",
              "113,137",
              "104,137",
              "114,037"
            ],
            "correctIndex": 0,
            "explanation": "68,325 + 45,812 = 114,137"
          },
          {
            "id": "fp-u2-2-4",
            "question": "Find the sum: 358,000 + 342,000",
            "options": [
              "690,000",
              "600,000",
              "700,000",
              "701,000"
            ],
            "correctIndex": 2,
            "explanation": "358,000 + 342,000 = 700,000"
          },
          {
            "id": "fp-u2-2-5",
            "question": "Find the sum: 235,461 + 104,523",
            "options": [
              "339,984",
              "340,984",
              "339,884",
              "329,984"
            ],
            "correctIndex": 0,
            "explanation": "235,461 + 104,523 = 339,984"
          },
          {
            "id": "fp-u2-2-6",
            "question": "Find the sum: 311,579 + 285,324",
            "options": [
              "596,803",
              "597,903",
              "596,993",
              "596,903"
            ],
            "correctIndex": 3,
            "explanation": "311,579 + 285,324 = 596,903"
          },
          {
            "id": "fp-u2-2-7",
            "question": "Estimate 379 + 435 by rounding to the nearest ten:",
            "options": [
              "800",
              "810",
              "820",
              "830"
            ],
            "correctIndex": 2,
            "explanation": "379 ≈ 380 and 435 ≈ 440 → 380 + 440 = 820"
          },
          {
            "id": "fp-u2-2-8",
            "question": "Estimate 6,049 + 4,199 by rounding to the nearest hundred:",
            "options": [
              "10,000",
              "10,100",
              "10,200",
              "10,300"
            ],
            "correctIndex": 2,
            "explanation": "6,049 ≈ 6,000 and 4,199 ≈ 4,200 → 6,000 + 4,200 = 10,200"
          },
          {
            "id": "fp-u2-2-9",
            "question": "6,892 + 157 = ..... ",
            "options": [
              "7,049",
              "8,462",
              "7,139",
              "6,949"
            ],
            "correctIndex": 0,
            "explanation": "Ones: 2+7=9, tens: 9+5=14 (carry 1), hundreds: 1+8+1=10 (carry 1), thousands: 1+6=7 → 7,049"
          },
          {
            "id": "fp-u2-2-10",
            "question": "Hoda has 31,200 pounds and her father gave her 8,950 pounds. How much does she have now?",
            "options": [
              "40,150",
              "39,150",
              "40,050",
              "41,150"
            ],
            "correctIndex": 0,
            "explanation": "31,200 + 8,950 = 40,150 pounds"
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 2 Quiz (Addition with Renaming)",
        "description": "Governorate exam questions — El Moasser pp. 59-61.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-2-1",
            "number": 1,
            "governorate": "Sohag 2026",
            "question": "1,234 + 8,643 = ..... ",
            "options": [
              "9,877",
              "8,977",
              "9,767",
              "9,787"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,234 + 8,643 = 9,877"
          },
          {
            "id": "q-u2-2-2",
            "number": 2,
            "governorate": "Giza 2026",
            "question": "67,548 + 84,329 = ..... ",
            "options": [
              "141,877",
              "151,877",
              "152,877",
              "151,777"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "67,548 + 84,329 = 151,877"
          },
          {
            "id": "q-u2-2-3",
            "number": 3,
            "governorate": "Ismailia 2026",
            "question": "Estimate 235 + 174 by rounding to the nearest hundred:",
            "options": [
              "300",
              "400",
              "500",
              "410"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "235 ≈ 200 and 174 ≈ 200 → 400"
          },
          {
            "id": "q-u2-2-4",
            "number": 4,
            "governorate": "Menoufia 2026",
            "question": "Estimate 6,194 + 8,049 by rounding to the nearest thousand:",
            "options": [
              "14,000",
              "15,000",
              "13,000",
              "14,100"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6,194 ≈ 6,000 and 8,049 ≈ 8,000 → 14,000"
          },
          {
            "id": "q-u2-2-5",
            "number": 5,
            "governorate": "Dakahlia 2026",
            "question": "126 + 745 = ..... ",
            "options": [
              "861",
              "871",
              "971",
              "771"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "126 + 745 = 871"
          },
          {
            "id": "q-u2-2-6",
            "number": 6,
            "governorate": "Luxor 2026",
            "question": "2,063 + 4,851 = ..... ",
            "options": [
              "6,814",
              "6,914",
              "7,914",
              "6,924"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2,063 + 4,851 = 6,914"
          },
          {
            "id": "q-u2-2-7",
            "number": 7,
            "governorate": "Alexandria 2026",
            "question": "22,168 + 14,308 = ..... ",
            "options": [
              "36,476",
              "36,466",
              "37,476",
              "36,576"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "22,168 + 14,308 = 36,476"
          },
          {
            "id": "q-u2-2-8",
            "number": 8,
            "governorate": "Assiut 2026",
            "question": "553,101 + 423,444 = ..... ",
            "options": [
              "976,545",
              "976,445",
              "977,545",
              "966,545"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "553,101 + 423,444 = 976,545"
          },
          {
            "id": "q-u2-2-9",
            "number": 9,
            "governorate": "Cairo 2026",
            "question": "642 + 257 = ..... ",
            "options": [
              "889",
              "899",
              "999",
              "790"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "642 + 257 = 899"
          },
          {
            "id": "q-u2-2-10",
            "number": 10,
            "governorate": "Kafr El-Sheikh 2026",
            "question": "26,356 + 34,901 = ..... ",
            "options": [
              "61,257",
              "60,257",
              "61,157",
              "51,257"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "26,356 + 34,901 = 61,257"
          }
        ]
      }
    },
{
      "id": "u2-l3",
      "number": "Lesson 3",
      "title": "Subtraction with Renaming",
      "subtitle": "Vertical subtraction with regrouping and estimating differences by rounding",
      "concept": "Unit 2 - Concept 1: Using Addition and Subtraction Strategies",
      "parts": [
        {
          "id": "part-u2-3-1",
          "title": "Part 1: Subtracting with Renaming (Regrouping)",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">To subtract large numbers we use <strong>vertical subtraction</strong>: line up the digits by place value and start from the ones. If the digit being subtracted is larger than the digit above it, we borrow 1 from the next column and rename it as 10 in the current column.</p><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">Check a subtraction by adding: minuend = subtrahend + difference.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser pp. 63-64)",
            "problem": "Find the difference: 9,515 - 5,281",
            "steps": [
              {
                "item": "Step 1: Subtract the ones",
                "explanation": "5 - 1 = 4 ones."
              },
              {
                "item": "Step 2: Subtract the tens",
                "explanation": "1 is smaller than 8, so borrow 1 hundred and rename it as 10 tens: 11 - 8 = 3 tens."
              },
              {
                "item": "Step 3: Subtract the hundreds",
                "explanation": "4 hundreds remain (after borrowing), 4 - 2 = 2 hundreds."
              },
              {
                "item": "Step 4: Subtract the thousands",
                "explanation": "9 - 5 = 4 thousands."
              },
              {
                "item": "The result",
                "explanation": "9,515 - 5,281 = 4,234"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-3-1",
              "question": "Find the difference: 6,421 - 5,381",
              "options": [
                "1,040",
                "1,140",
                "140",
                "960"
              ],
              "correctIndex": 0,
              "explanation": "6,421 - 5,381 = 1,040"
            },
            {
              "id": "chk-u2-3-2",
              "question": "Find the difference: 56,224 - 12,240",
              "options": [
                "44,084",
                "43,984",
                "43,884",
                "53,984"
              ],
              "correctIndex": 1,
              "explanation": "56,224 - 12,240 = 43,984"
            }
          ]
        },
        {
          "id": "part-u2-3-2",
          "title": "Part 2: Estimating Differences by Rounding",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">To estimate a difference, round both numbers <strong>to the same place</strong> (nearest ten, hundred, thousand...) then subtract. Estimating helps us check that the actual answer is reasonable.</p></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 64)",
            "problem": "Estimate 8,415 - 2,282 by rounding to the nearest ten",
            "steps": [
              {
                "item": "Round",
                "explanation": "8,415 ≈ 8,420 and 2,282 ≈ 2,280"
              },
              {
                "item": "Subtract",
                "explanation": "8,420 - 2,280 = 6,140, so the estimate is 6,140"
              },
              {
                "item": "Real-life example",
                "explanation": "199,854 fans attended a football match, 23,235 of them Al-Ahly fans. Estimate: 200,000 - 20,000 = 180,000; actual: 199,854 - 23,235 = 176,619 fans of the other teams."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-3-3",
              "question": "Find the difference: 5,673 - 2,735",
              "options": [
                "2,938",
                "2,838",
                "3,938",
                "2,948"
              ],
              "correctIndex": 0,
              "explanation": "5,673 - 2,735 = 2,938"
            },
            {
              "id": "chk-u2-3-4",
              "question": "Find the difference: 65,001 - 14,570",
              "options": [
                "50,431",
                "51,431",
                "50,331",
                "49,431"
              ],
              "correctIndex": 0,
              "explanation": "65,001 - 14,570 = 50,431"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 3 (Subtraction with Renaming)",
        "description": "Practice on vertical subtraction and estimation — from the El Moasser Lesson 3 exercises.",
        "questions": [
          {
            "id": "fp-u2-3-1",
            "question": "Find the difference: 1,816 - 1,066",
            "options": [
              "750",
              "850",
              "760",
              "650"
            ],
            "correctIndex": 0,
            "explanation": "1,816 - 1,066 = 750"
          },
          {
            "id": "fp-u2-3-2",
            "question": "Find the difference: 5,921 - 3,088",
            "options": [
              "2,833",
              "2,933",
              "3,833",
              "2,843"
            ],
            "correctIndex": 0,
            "explanation": "5,921 - 3,088 = 2,833"
          },
          {
            "id": "fp-u2-3-3",
            "question": "Find the difference: 13,526 - 2,834",
            "options": [
              "10,692",
              "11,692",
              "10,682",
              "10,792"
            ],
            "correctIndex": 0,
            "explanation": "13,526 - 2,834 = 10,692"
          },
          {
            "id": "fp-u2-3-4",
            "question": "Find the difference: 49,659 - 28,284",
            "options": [
              "21,375",
              "21,475",
              "22,375",
              "21,365"
            ],
            "correctIndex": 0,
            "explanation": "49,659 - 28,284 = 21,375"
          },
          {
            "id": "fp-u2-3-5",
            "question": "Find the difference: 685,371 - 469,291",
            "options": [
              "216,080",
              "216,180",
              "226,080",
              "215,080"
            ],
            "correctIndex": 0,
            "explanation": "685,371 - 469,291 = 216,080"
          },
          {
            "id": "fp-u2-3-6",
            "question": "Find the difference: 842,338 - 725,321",
            "options": [
              "117,017",
              "127,017",
              "117,107",
              "116,917"
            ],
            "correctIndex": 0,
            "explanation": "842,338 - 725,321 = 117,017"
          },
          {
            "id": "fp-u2-3-7",
            "question": "7,325 - 2,276 = ..... ",
            "options": [
              "9,405",
              "9,045",
              "5,409",
              "5,049"
            ],
            "correctIndex": 3,
            "explanation": "7,325 - 2,276 = 5,049"
          },
          {
            "id": "fp-u2-3-8",
            "question": "The difference between 4,592 and 3,428 is ..... ",
            "options": [
              "1,164",
              "1,174",
              "1,264",
              "1,064"
            ],
            "correctIndex": 0,
            "explanation": "4,592 - 3,428 = 1,164"
          },
          {
            "id": "fp-u2-3-9",
            "question": "Estimate 832 - 387 by rounding to the nearest ten:",
            "options": [
              "430",
              "440",
              "450",
              "420"
            ],
            "correctIndex": 1,
            "explanation": "832 ≈ 830 and 387 ≈ 390 → 830 - 390 = 440"
          },
          {
            "id": "fp-u2-3-10",
            "question": "Estimate 6,399 - 2,849 by rounding to the nearest hundred:",
            "options": [
              "3,400",
              "3,500",
              "3,600",
              "3,700"
            ],
            "correctIndex": 2,
            "explanation": "6,399 ≈ 6,400 and 2,849 ≈ 2,800 → 6,400 - 2,800 = 3,600"
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 3 Quiz (Subtraction with Renaming)",
        "description": "Governorate exam questions — El Moasser pp. 66-68.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-3-1",
            "number": 1,
            "governorate": "Giza 2024",
            "question": "5,682 - 2,647 = ..... ",
            "options": [
              "3,035",
              "3,045",
              "2,935",
              "3,135"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,682 - 2,647 = 3,035"
          },
          {
            "id": "q-u2-3-2",
            "number": 2,
            "governorate": "Luxor 2026",
            "question": "8,875 - 3,672 = ..... ",
            "options": [
              "5,203",
              "5,213",
              "5,103",
              "4,203"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,875 - 3,672 = 5,203"
          },
          {
            "id": "q-u2-3-3",
            "number": 3,
            "governorate": "Cairo 2024",
            "question": "2,617 - 1,716 = ..... ",
            "options": [
              "901",
              "911",
              "801",
              "991"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,617 - 1,716 = 901"
          },
          {
            "id": "q-u2-3-4",
            "number": 4,
            "governorate": "Suez 2024",
            "question": "142,344 - 43,302 = ..... ",
            "options": [
              "99,042",
              "98,042",
              "99,142",
              "99,032"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "142,344 - 43,302 = 99,042"
          },
          {
            "id": "q-u2-3-5",
            "number": 5,
            "governorate": "Cairo 2024",
            "question": "708,611 - 208,411 = ..... ",
            "options": [
              "500,200",
              "500,100",
              "510,200",
              "500,210"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "708,611 - 208,411 = 500,200"
          },
          {
            "id": "q-u2-3-6",
            "number": 6,
            "governorate": "Dakahlia 2026",
            "question": "675 - 239 = ..... ",
            "options": [
              "436",
              "446",
              "434",
              "426"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "675 - 239 = 436"
          },
          {
            "id": "q-u2-3-7",
            "number": 7,
            "governorate": "Cairo 2026",
            "question": "5,415 - 1,223 = ..... ",
            "options": [
              "4,192",
              "4,182",
              "4,292",
              "3,192"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,415 - 1,223 = 4,192"
          },
          {
            "id": "q-u2-3-8",
            "number": 8,
            "governorate": "Dakahlia 2026",
            "question": "5,128 - 1,200 = ..... ",
            "options": [
              "3,928",
              "3,828",
              "4,928",
              "3,918"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,128 - 1,200 = 3,928"
          },
          {
            "id": "q-u2-3-9",
            "number": 9,
            "governorate": "Giza 2026",
            "question": "2,600 - 1,859 = ..... ",
            "options": [
              "741",
              "751",
              "641",
              "739"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,600 - 1,859 = 741"
          },
          {
            "id": "q-u2-3-10",
            "number": 10,
            "governorate": "Qalyubia 2024",
            "question": "85,340 - 59,000 = ..... ",
            "options": [
              "26,340",
              "26,440",
              "25,340",
              "36,340"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "85,340 - 59,000 = 26,340"
          }
        ]
      }
    },
{
      "id": "u2-l4",
      "number": "Lesson 4",
      "title": "Tape Diagrams and Variables",
      "subtitle": "Representing addition and subtraction problems with tape diagrams and finding the value of a variable",
      "concept": "Unit 2 - Concept 2: Using Tape Diagrams to Solve Addition and Subtraction Problems",
      "parts": [
        {
          "id": "part-u2-4-1",
          "title": "Part 1: Building a Tape Diagram",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">A <strong>tape diagram</strong> is a drawing that shows the relationship between the parts and the whole in an addition or subtraction problem:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\"><div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-indigo-900 text-base mb-2\">The Basic Rule</h4><div class=\"bg-white rounded-lg p-3 text-center font-bold text-indigo-800 border border-indigo-100\">Whole = Part + Part</div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-2\">Where is the whole?</h4><ul class=\"list-disc list-inside text-xs text-emerald-800 space-y-1\"><li>In <strong>addition</strong> problems: the sum is the <strong>whole</strong>.</li><li>In <strong>subtraction</strong> problems: the minuend (starting number) is the <strong>whole</strong>.</li></ul></div></div><p class=\"text-xs text-gray-600\">We use a <strong>variable</strong> (a letter like x, y, m) to represent the unknown number in the problem.</p></div>",
          "workedExample": {
            "title": "Worked Example 1 (El Moasser p. 71)",
            "problem": "There are 180 animals in the zoo: 120 lions and the rest are tigers. How many tigers are there?",
            "steps": [
              {
                "item": "Understand",
                "explanation": "Whole = 180 animals, known part = 120 lions, unknown part = tigers (call it x)."
              },
              {
                "item": "Draw the tape diagram",
                "explanation": "One long bar for the whole (180) split into two parts: 120 and x."
              },
              {
                "item": "Write the equation",
                "explanation": "120 + x = 180"
              },
              {
                "item": "Solve",
                "explanation": "x = 180 - 120 = 60 tigers."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-1",
              "question": "In the equation m + 200 = 300, what is m?",
              "options": [
                "100",
                "200",
                "500",
                "300"
              ],
              "correctIndex": 0,
              "explanation": "m = 300 - 200 = 100"
            },
            {
              "id": "chk-u2-4-2",
              "question": "In the equation 1,530 = 530 + x, what is x?",
              "options": [
                "1,000",
                "900",
                "2,060",
                "1,060"
              ],
              "correctIndex": 0,
              "explanation": "x = 1,530 - 530 = 1,000"
            }
          ]
        },
        {
          "id": "part-u2-4-2",
          "title": "Part 2: Solving Equations with Tape Diagrams",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Draw the tape diagram to decide where the variable is: is it the <strong>whole</strong> or <strong>one of the parts</strong>?</p><div class=\"bg-teal-50 border-2 border-teal-200 rounded-xl p-4 shadow-sm\"><ul class=\"list-disc list-inside text-xs text-teal-900 space-y-1\"><li>If the variable is the <strong>whole</strong> → add the two parts.</li><li>If the variable is <strong>one part</strong> → subtract the known part from the whole.</li></ul></div></div>",
          "workedExample": {
            "title": "Worked Example 2 (El Moasser pp. 72-73)",
            "problem": "Find the value of the variable in each equation:",
            "steps": [
              {
                "item": "x + 300 = 500",
                "explanation": "x is a part → x = 500 - 300 = 200"
              },
              {
                "item": "y - 200 = 400",
                "explanation": "y is the minuend (the whole) → y = 400 + 200 = 600"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-3",
              "question": "In the equation b + 2,519 = 5,736, what is b?",
              "options": [
                "3,217",
                "3,117",
                "8,255",
                "3,227"
              ],
              "correctIndex": 0,
              "explanation": "b = 5,736 - 2,519 = 3,217"
            },
            {
              "id": "chk-u2-4-4",
              "question": "In the equation l + 4,310 = 7,620, what is l?",
              "options": [
                "3,310",
                "3,210",
                "11,930",
                "3,410"
              ],
              "correctIndex": 0,
              "explanation": "l = 7,620 - 4,310 = 3,310"
            }
          ]
        },
        {
          "id": "part-u2-4-3",
          "title": "Part 3: Solving Real-Life Problems with Tape Diagrams",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Steps: <strong>Understand</strong> the problem and identify the whole and parts → <strong>draw</strong> the tape diagram → <strong>write</strong> the equation → <strong>solve</strong> for the variable → <strong>check</strong> your answer.</p></div>",
          "workedExample": {
            "title": "Worked Example 3 (El Moasser p. 74)",
            "problem": "Ahmed has 7,932 pounds. He bought a mobile phone for 5,420 pounds and a camera. How much did the camera cost?",
            "steps": [
              {
                "item": "Understand",
                "explanation": "Whole = 7,932 pounds, known part = 5,420 (the phone), unknown part = camera price (c)."
              },
              {
                "item": "Equation",
                "explanation": "5,420 + c = 7,932"
              },
              {
                "item": "Solve",
                "explanation": "c = 7,932 - 5,420 = 2,512 pounds for the camera."
              },
              {
                "item": "Another example",
                "explanation": "A school has 425 girls and 618 boys. Total students = 425 + 618 = 1,043 (the sum is the whole)."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-5",
              "question": "Omar bought shoes for 317 pounds and had 508 pounds left. How much did he have at first?",
              "options": [
                "825",
                "191",
                "915",
                "725"
              ],
              "correctIndex": 0,
              "explanation": "The unknown is the whole (minuend): 508 + 317 = 825 pounds"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 4 (Tape Diagrams and Variables)",
        "description": "Practice on tape diagrams and solving equations — from the El Moasser Lesson 4 exercises.",
        "questions": [
          {
            "id": "fp-u2-4-1",
            "question": "In the equation a + 506 = 912, a = ..... ",
            "options": [
              "406",
              "416",
              "1,418",
              "306"
            ],
            "correctIndex": 0,
            "explanation": "a = 912 - 506 = 406"
          },
          {
            "id": "fp-u2-4-2",
            "question": "If m = 5,053 - 2,348, then m = ..... ",
            "options": [
              "2,705",
              "2,715",
              "7,401",
              "2,605"
            ],
            "correctIndex": 0,
            "explanation": "5,053 - 2,348 = 2,705"
          },
          {
            "id": "fp-u2-4-3",
            "question": "In the equation m + 6,000 = 14,000, m = ..... ",
            "options": [
              "8,000",
              "20,000",
              "7,000",
              "9,000"
            ],
            "correctIndex": 0,
            "explanation": "m = 14,000 - 6,000 = 8,000"
          },
          {
            "id": "fp-u2-4-4",
            "question": "In the equation m = 15,000 - 425, m = ..... ",
            "options": [
              "14,575",
              "14,675",
              "15,425",
              "14,525"
            ],
            "correctIndex": 0,
            "explanation": "15,000 - 425 = 14,575"
          },
          {
            "id": "fp-u2-4-5",
            "question": "In the equation m = 75,200 - 53,500, m = ..... ",
            "options": [
              "21,700",
              "22,700",
              "21,600",
              "128,700"
            ],
            "correctIndex": 0,
            "explanation": "75,200 - 53,500 = 21,700"
          },
          {
            "id": "fp-u2-4-6",
            "question": "In the equation 935,075 - 725,625 = x, x = ..... ",
            "options": [
              "209,450",
              "210,450",
              "209,350",
              "199,450"
            ],
            "correctIndex": 0,
            "explanation": "935,075 - 725,625 = 209,450"
          },
          {
            "id": "fp-u2-4-7",
            "question": "In the equation m + 2,000 = 5,050, m = ..... ",
            "options": [
              "3,050",
              "7,050",
              "3,150",
              "3,000"
            ],
            "correctIndex": 0,
            "explanation": "m = 5,050 - 2,000 = 3,050"
          },
          {
            "id": "fp-u2-4-8",
            "question": "Sarah has 544 pounds and Mazen has 367 pounds. How much do they have together?",
            "options": [
              "911",
              "901",
              "177",
              "921"
            ],
            "correctIndex": 0,
            "explanation": "544 + 367 = 911 pounds (the whole is the sum of the parts)"
          },
          {
            "id": "fp-u2-4-9",
            "question": "A shop had 1,619 lamps and sold 179. How many lamps are left?",
            "options": [
              "1,440",
              "1,798",
              "1,450",
              "1,540"
            ],
            "correctIndex": 0,
            "explanation": "1,619 - 179 = 1,440 lamps"
          },
          {
            "id": "fp-u2-4-10",
            "question": "Adel computed 5,000 - 4,800 and wrote 9,880. What mistake did he make?",
            "options": [
              "He added instead of subtracting",
              "He used the wrong place",
              "He forgot to regroup",
              "He rounded the numbers"
            ],
            "correctIndex": 0,
            "explanation": "The correct result is 200; he added the numbers instead of subtracting."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 4 Quiz (Tape Diagrams and Variables)",
        "description": "Governorate exam questions — El Moasser pp. 75-77.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-4-1",
            "number": 1,
            "governorate": "Dakahlia 2026",
            "question": "In the equation a - 3,400 = 1,600, a = ..... ",
            "options": [
              "1,800",
              "4,000",
              "5,000",
              "6,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "The variable is the whole (minuend): a = 3,400 + 1,600 = 5,000"
          },
          {
            "id": "q-u2-4-2",
            "number": 2,
            "governorate": "Assiut 2026",
            "question": "In the equation x + 125 = 300, x = ..... ",
            "options": [
              "175",
              "425",
              "185",
              "125"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "x = 300 - 125 = 175"
          },
          {
            "id": "q-u2-4-3",
            "number": 3,
            "governorate": "Ismailia 2026",
            "question": "In the equation 900 - y = 500, y = ..... ",
            "options": [
              "1,400",
              "400",
              "500",
              "300"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "y = 900 - 500 = 400"
          },
          {
            "id": "q-u2-4-4",
            "number": 4,
            "governorate": "Qalyubia 2025",
            "question": "In the equation 950 - l = 750, l = ..... ",
            "options": [
              "200",
              "1,700",
              "300",
              "250"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "l = 950 - 750 = 200"
          },
          {
            "id": "q-u2-4-5",
            "number": 5,
            "governorate": "Menoufia 2025",
            "question": "Which equation matches a tape diagram with whole 730 and parts x and 300?",
            "options": [
              "730 + x = 300",
              "x - 300 = 730",
              "x + 300 = 730",
              "730 - x = 730"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Whole = part + part: x + 300 = 730"
          },
          {
            "id": "q-u2-4-6",
            "number": 6,
            "governorate": "Dakahlia 2026",
            "question": "In the equation k - 450 = 300, k = ..... ",
            "options": [
              "150",
              "250",
              "500",
              "750"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "The variable is the whole (minuend): k = 450 + 300 = 750"
          },
          {
            "id": "q-u2-4-7",
            "number": 7,
            "governorate": "Giza 2025",
            "question": "Marwa had 15,300 pounds and bought a gift for 6,400 pounds. How much is left?",
            "options": [
              "8,900",
              "9,900",
              "21,700",
              "8,800"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "15,300 - 6,400 = 8,900 pounds"
          },
          {
            "id": "q-u2-4-8",
            "number": 8,
            "governorate": "Cairo 2025",
            "question": "In a tape diagram for a subtraction problem, the minuend represents ..... ",
            "options": [
              "the known part",
              "the unknown part",
              "the whole",
              "always the variable"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "In subtraction problems, the minuend is the whole."
          },
          {
            "id": "q-u2-4-9",
            "number": 9,
            "governorate": "Sharqia 2025",
            "question": "In the equation 16,925 - 14,243 = x, x = ..... ",
            "options": [
              "2,682",
              "2,582",
              "31,168",
              "2,782"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "16,925 - 14,243 = 2,682"
          },
          {
            "id": "q-u2-4-10",
            "number": 10,
            "governorate": "Fayoum 2026",
            "question": "A farmer harvested 332,403 kg of wheat one month and 345,600 kg the next. How much did he harvest in both months?",
            "options": [
              "678,003",
              "677,903",
              "688,003",
              "13,197"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "332,403 + 345,600 = 678,003 kg"
          }
        ]
      }
    },
{
      "id": "u2-l5",
      "number": "Lesson 5",
      "title": "Multi-Step Word Problems",
      "subtitle": "Solving real-life problems in two or more steps using addition and subtraction",
      "concept": "Unit 2 - Concept 2: Solving Multi-Step Problems",
      "parts": [
        {
          "id": "part-u2-5-1",
          "title": "Part 1: Solving in Two Steps",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Some problems cannot be solved with a single operation. They need <strong>two or more steps</strong>: decide what to find first (Step 1), then use its result in Step 2.</p><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Steps to solve:</p><p class=\"text-xs text-blue-800 mt-1\">Understand → Plan (choose the operations and their order) → Solve step by step → Check that the answer is reasonable.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 78)",
            "problem": "A library has 8,921 books: 1,500 science books and 2,350 story books, and the rest are Arabic books. How many Arabic books are there?",
            "steps": [
              {
                "item": "Step 1",
                "explanation": "Science and story books together = 1,500 + 2,350 = 3,850 books."
              },
              {
                "item": "Step 2",
                "explanation": "Arabic books = 8,921 - 3,850 = 5,071 books."
              },
              {
                "item": "Another example",
                "explanation": "A warehouse had 15,600 kg of rice; 6,400 kg were given out, then 8,200 kg arrived. Amount now = 15,600 - 6,400 + 8,200 = 17,400 kg."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-5-1",
              "question": "A train carried 3,680 passengers; 1,300 got off at the first station and 586 at the second. How many passengers remained?",
              "options": [
                "1,794",
                "2,380",
                "1,894",
                "5,566"
              ],
              "correctIndex": 0,
              "explanation": "3,680 - 1,300 - 586 = 1,794 passengers"
            }
          ]
        },
        {
          "id": "part-u2-5-2",
          "title": "Part 2: Words That Tell You to Add or Subtract",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Certain words in a problem help you choose the right operation:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-2\">Words for addition ➕</h4><p class=\"text-xs text-emerald-800\">total, sum, together, in all, added, increased, arrived</p></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-2\">Words for subtraction ➖</h4><p class=\"text-xs text-rose-800\">remaining, left, more than, less than, difference, got off, spent, sold</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 79)",
            "problem": "The school library had 345 books; 128 books were added, then 77 books were borrowed. How many books are in the library now?",
            "steps": [
              {
                "item": "Step 1 (add)",
                "explanation": "After adding: 345 + 128 = 473 books."
              },
              {
                "item": "Step 2 (subtract)",
                "explanation": "After borrowing: 473 - 77 = 396 books."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-5-2",
              "question": "A poultry farm had 415 chickens; 238 chicks hatched, then 512 birds were sold. How many birds remain?",
              "options": [
                "141",
                "653",
                "131",
                "1,165"
              ],
              "correctIndex": 0,
              "explanation": "415 + 238 - 512 = 141 birds"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 5 (Multi-Step Word Problems)",
        "description": "Two-step problems from the El Moasser Lesson 5 exercises.",
        "questions": [
          {
            "id": "fp-u2-5-1",
            "question": "A farmer planted 4,300 trees; 800 died, then he planted 1,200 more. How many trees does he have now?",
            "options": [
              "4,700",
              "3,500",
              "6,300",
              "4,600"
            ],
            "correctIndex": 0,
            "explanation": "4,300 - 800 + 1,200 = 4,700 trees"
          },
          {
            "id": "fp-u2-5-2",
            "question": "An ant colony had 173,500 ants; 27,385 left, then 6,890 more left. How many ants remain?",
            "options": [
              "139,225",
              "146,115",
              "138,225",
              "140,225"
            ],
            "correctIndex": 0,
            "explanation": "173,500 - 27,385 - 6,890 = 139,225 ants"
          },
          {
            "id": "fp-u2-5-3",
            "question": "A city had 429,999 people; 108,951 babies were born and 256,088 people moved away. What is the population now?",
            "options": [
              "282,862",
              "538,950",
              "173,911",
              "282,762"
            ],
            "correctIndex": 0,
            "explanation": "429,999 + 108,951 - 256,088 = 282,862 people"
          },
          {
            "id": "fp-u2-5-4",
            "question": "A contractor had 48,000 pounds; he paid 17,500 pounds in wages and bought 3 bags of cement at 6,500 pounds each. How much is left?",
            "options": [
              "11,000",
              "30,500",
              "10,000",
              "24,000"
            ],
            "correctIndex": 0,
            "explanation": "Cement = 3 × 6,500 = 19,500; left = 48,000 - 17,500 - 19,500 = 11,000 pounds"
          },
          {
            "id": "fp-u2-5-5",
            "question": "Anas collected 250 stamps, his brother gave him 120, then he bought 190 more. How many stamps does he have now?",
            "options": [
              "560",
              "370",
              "440",
              "660"
            ],
            "correctIndex": 0,
            "explanation": "250 + 120 + 190 = 560 stamps"
          },
          {
            "id": "fp-u2-5-6",
            "question": "Hoor had 6,850 pounds; she bought a bag for 5,450 pounds and shoes for 550 pounds. How much is left?",
            "options": [
              "850",
              "1,400",
              "950",
              "750"
            ],
            "correctIndex": 0,
            "explanation": "6,850 - 5,450 - 550 = 850 pounds"
          },
          {
            "id": "fp-u2-5-7",
            "question": "Ahmed had 7,000 pounds; he bought a TV for 3,250 pounds and a washing machine for 1,750 pounds. How much is left?",
            "options": [
              "2,000",
              "3,750",
              "1,000",
              "2,250"
            ],
            "correctIndex": 0,
            "explanation": "7,000 - 3,250 - 1,750 = 2,000 pounds"
          },
          {
            "id": "fp-u2-5-8",
            "question": "Salma's piggy bank had 3,500 pounds; she took 750 pounds, then 720 pounds. How much remains?",
            "options": [
              "2,030",
              "2,750",
              "2,130",
              "1,030"
            ],
            "correctIndex": 0,
            "explanation": "3,500 - 750 - 720 = 2,030 pounds"
          },
          {
            "id": "fp-u2-5-9",
            "question": "Hamza scored 4,450 points in a game; his brother scored 3,600 points more than him. How many points did they score together?",
            "options": [
              "12,500",
              "8,050",
              "12,400",
              "8,100"
            ],
            "correctIndex": 0,
            "explanation": "Brother = 4,450 + 3,600 = 8,050; together = 4,450 + 8,050 = 12,500 points"
          },
          {
            "id": "fp-u2-5-10",
            "question": "Maha saved 14,000 pounds a month for two months, then added a 56,000-pound bonus. What are her total savings?",
            "options": [
              "84,000",
              "70,000",
              "28,000",
              "70,500"
            ],
            "correctIndex": 0,
            "explanation": "14,000 + 14,000 + 56,000 = 84,000 pounds"
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 5 Quiz (Multi-Step Word Problems)",
        "description": "Governorate exam questions — El Moasser pp. 79-80.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-5-1",
            "number": 1,
            "governorate": "Cairo 2026",
            "question": "A bus carried 2,350 passengers; 875 got off and 1,200 got on. How many passengers are on the bus now?",
            "options": [
              "2,675",
              "1,475",
              "2,765",
              "3,550"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,350 - 875 + 1,200 = 2,675 passengers"
          },
          {
            "id": "q-u2-5-2",
            "number": 2,
            "governorate": "Giza 2026",
            "question": "A factory had 1,619 workers; 519 left and 350 new workers were hired. How many workers are there now?",
            "options": [
              "1,450",
              "1,100",
              "1,550",
              "1,350"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,619 - 519 + 350 = 1,450 workers"
          },
          {
            "id": "q-u2-5-3",
            "number": 3,
            "governorate": "Alexandria 2026",
            "question": "The word “remaining” in a problem usually tells you to use ..... ",
            "options": [
              "addition",
              "subtraction",
              "multiplication",
              "division"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "“Remaining” is a subtraction word."
          },
          {
            "id": "q-u2-5-4",
            "number": 4,
            "governorate": "Dakahlia 2026",
            "question": "The word “total” in a problem usually tells you to use ..... ",
            "options": [
              "addition",
              "subtraction",
              "comparison",
              "rounding"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "“Total” is an addition word."
          },
          {
            "id": "q-u2-5-5",
            "number": 5,
            "governorate": "Minya 2026",
            "question": "An exhibition had 5,400 visitors in the morning and 2,750 in the evening; 3,600 left. How many visitors remained?",
            "options": [
              "4,550",
              "8,150",
              "4,650",
              "5,550"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,400 + 2,750 - 3,600 = 4,550 visitors"
          },
          {
            "id": "q-u2-5-6",
            "number": 6,
            "governorate": "Port Said 2026",
            "question": "Khaled had 950 pounds; he bought a ball for 275 pounds and a net for 180 pounds. How much is left?",
            "options": [
              "495",
              "675",
              "595",
              "500"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "950 - 275 - 180 = 495 pounds"
          },
          {
            "id": "q-u2-5-7",
            "number": 7,
            "governorate": "Suez 2026",
            "question": "A factory made 12,000 toys; 2,500 were defective and 7,000 good toys were sold. How many good toys remain?",
            "options": [
              "2,500",
              "9,500",
              "5,000",
              "2,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "12,000 - 2,500 - 7,000 = 2,500 toys"
          },
          {
            "id": "q-u2-5-8",
            "number": 8,
            "governorate": "Assiut 2026",
            "question": "Sara read 145 pages on Saturday and 168 pages on Sunday; 87 pages remain. How many pages are in the book?",
            "options": [
              "400",
              "313",
              "226",
              "410"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "145 + 168 + 87 = 400 pages"
          },
          {
            "id": "q-u2-5-9",
            "number": 9,
            "governorate": "Qalyubia 2026",
            "question": "A tank held 8,000 liters of water; 3,450 liters were drained, then 2,100 liters were added. How many liters are in the tank now?",
            "options": [
              "6,650",
              "4,550",
              "6,550",
              "7,650"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,000 - 3,450 + 2,100 = 6,650 liters"
          },
          {
            "id": "q-u2-5-10",
            "number": 10,
            "governorate": "Sharqia 2026",
            "question": "A team collected 1,275 kg of paper for recycling in week one and 1,580 kg in week two; 2,000 kg were sent to the factory. How much is left?",
            "options": [
              "855",
              "2,855",
              "755",
              "4,855"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,275 + 1,580 - 2,000 = 855 kg"
          }
        ]
      }
    }
  ],
  "unit1Assessment": {
    "title": "Unit 1 Comprehensive Assessment: Place Value",
    "description": "Full official 30-question assessment covering all Unit 1 lessons (Concepts 1 & 2). 30-minute time limit.",
    "timeLimitMinutes": 30,
    "totalQuestions": 30,
    "questions": [
      {
        "id": "u1-q1",
        "part": "Part 1: Concept 1 - Big Numbers",
        "number": 1,
        "governorate": "Cairo Governorate Exam",
        "question": "Which of the following represents a DIGIT?",
        "options": [
          "8",
          "85",
          "Eight",
          "800"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "A digit is a single symbol from 0 to 9. 8 is a digit."
      },
      {
        "id": "u1-q2",
        "part": "Part 1: Concept 1 - Big Numbers",
        "number": 2,
        "governorate": "Giza Governorate Exam",
        "question": "The smallest 7-digit number is:",
        "options": [
          "1,000,000",
          "1,000,000,000",
          "9,999,999",
          "100,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "1,000,000 (1 Million) has 7 digits."
      },
      {
        "id": "u1-q3",
        "part": "Part 1: Concept 1 - Big Numbers",
        "number": 3,
        "governorate": "Alexandria Governorate Exam",
        "question": "The place value of digit 6 in 6,245,100,900 is:",
        "options": [
          "Millions",
          "Hundred Millions",
          "Milliards",
          "Thousands"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "6 is in the Milliards (Billions) place."
      },
      {
        "id": "u1-q4",
        "part": "Part 1: Concept 1 - Big Numbers",
        "number": 4,
        "governorate": "Dakahlia Governorate Exam",
        "question": "The value of digit 4 in 54,230,100 is:",
        "options": [
          "40,000",
          "400,000",
          "4,000,000",
          "40,000,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "4 is in the Millions place, so its value is 4,000,000."
      },
      {
        "id": "u1-q5",
        "part": "Part 1: Concept 1 - Changing Values",
        "number": 5,
        "governorate": "Sharqia Governorate Exam",
        "question": "60 tens = _______",
        "options": [
          "6",
          "60",
          "600",
          "6,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "60 tens = 60 × 10 = 600."
      },
      {
        "id": "u1-q6",
        "part": "Part 1: Concept 1 - Changing Values",
        "number": 6,
        "governorate": "Qalyubia Governorate Exam",
        "question": "30 hundreds = _______ thousands",
        "options": [
          "3",
          "30",
          "300",
          "3,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "30 hundreds = 3,000 = 3 thousands."
      },
      {
        "id": "u1-q7",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 7,
        "governorate": "Gharbia Governorate Exam",
        "question": "Write in standard form: 5 millions, 230 thousands, 412:",
        "options": [
          "5,230,412",
          "5,023,412",
          "5,234,012",
          "52,304,012"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "5 in millions, 230 in thousands, 412 in units = 5,230,412."
      },
      {
        "id": "u1-q8",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 8,
        "governorate": "Menoufia Governorate Exam",
        "question": "What is the expanded form of 4,025,100?",
        "options": [
          "4,000,000 + 20,000 + 5,000 + 100",
          "4,000,000 + 200,000 + 5,000 + 100",
          "4,000,000 + 2,000 + 500 + 100",
          "400,000 + 20,000 + 5,000 + 100"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Values are: 4,000,000 + 20,000 + 5,000 + 100."
      },
      {
        "id": "u1-q9",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 9,
        "governorate": "Beheira Governorate Exam",
        "question": "(7 × 1,000,000) + (5 × 10,000) + (3 × 100) + (2 × 1) in standard form is:",
        "options": [
          "7,050,302",
          "7,500,302",
          "7,053,002",
          "7,503,200"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7 millions, 0 hundred-thousands, 5 ten-thousands, 0 thousands, 3 hundreds, 0 tens, 2 ones = 7,050,302."
      },
      {
        "id": "u1-q10",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 10,
        "governorate": "Kafr El Sheikh Governorate Exam",
        "question": "The number 7,000,000 + 400,000 + 60,000 + 5 in standard form is:",
        "options": [
          "7,460,005",
          "7,046,005",
          "7,406,005",
          "7,465,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7,460,005."
      },
      {
        "id": "u1-q11",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 11,
        "governorate": "Damietta Governorate Exam",
        "question": "Write 'Nine million, six hundred thousand, twenty' in standard form:",
        "options": [
          "9,600,020",
          "9,060,020",
          "9,620,000",
          "9,006,020"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "9,600,020."
      },
      {
        "id": "u1-q12",
        "part": "Part 2: Forms of Numbers & Composing",
        "number": 12,
        "governorate": "Port Said Governorate Exam",
        "question": "Decomposing 42,000 into Analytical Form using place value is:",
        "options": [
          "(4 × 10,000) + (2 × 1,000)",
          "(4 × 1,000) + (2 × 100)",
          "(4 × 100,000) + (2 × 10,000)",
          "(4 × 10,000) + (2 × 100)"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "4 ten-thousands + 2 thousands = (4 × 10,000) + (2 × 1,000)."
      },
      {
        "id": "u1-q13",
        "part": "Part 3: Comparing Big Numbers",
        "number": 13,
        "governorate": "Ismailia Governorate Exam",
        "question": "Compare: 8,421,500 [ ? ] 8,421,550",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "In tens place: 0 < 5, so 8,421,500 < 8,421,550."
      },
      {
        "id": "u1-q14",
        "part": "Part 3: Comparing Big Numbers",
        "number": 14,
        "governorate": "Suez Governorate Exam",
        "question": "Compare: 1 milliard [ ? ] 999,999,999",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "1 milliard has 10 digits while 999,999,999 has 9 digits. 10 digits > 9 digits."
      },
      {
        "id": "u1-q15",
        "part": "Part 3: Comparing Big Numbers",
        "number": 15,
        "governorate": "Fayoum Governorate Exam",
        "question": "Compare: 3 millions, 400 thousands [ ? ] 3,000,000 + 40,000",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "3,400,000 > 3,040,000."
      },
      {
        "id": "u1-q16",
        "part": "Part 3: Comparing Big Numbers",
        "number": 16,
        "governorate": "Beni Suef Governorate Exam",
        "question": "Which comparison is CORRECT?",
        "options": [
          "5,420,100 < 5,420,099",
          "7,000,000 > 6,999,999",
          "1,234,567 = 1,234,657",
          "89,999 > 100,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "7,000,000 > 6,999,999."
      },
      {
        "id": "u1-q17",
        "part": "Part 3: Comparing Big Numbers",
        "number": 17,
        "governorate": "Minya Governorate Exam",
        "question": "Compare: (5 × 100,000) + (3 × 1,000) [ ? ] 530,000",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "503,000 < 530,000."
      },
      {
        "id": "u1-q18",
        "part": "Part 3: Comparing Big Numbers",
        "number": 18,
        "governorate": "Asyut Governorate Exam",
        "question": "Which number is strictly LESS than 2,500,000?",
        "options": [
          "2,500,001",
          "2,501,000",
          "2,499,999",
          "3,000,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "2,499,999 < 2,500,000."
      },
      {
        "id": "u1-q19",
        "part": "Part 4: Ascending and Descending Order",
        "number": 19,
        "governorate": "Sohag Governorate Exam",
        "question": "Arrange in ASCENDING order: [ 45,000 ; 40,500 ; 54,000 ]",
        "options": [
          "40,500 < 45,000 < 54,000",
          "54,000 < 45,000 < 40,500",
          "45,000 < 40,500 < 54,000",
          "40,500 < 54,000 < 45,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Ascending order: 40,500 < 45,000 < 54,000."
      },
      {
        "id": "u1-q20",
        "part": "Part 4: Ascending and Descending Order",
        "number": 20,
        "governorate": "Qena Governorate Exam",
        "question": "Arrange in DESCENDING order: [ 1,200,000 ; 980,000 ; 1,020,000 ]",
        "options": [
          "1,200,000 > 1,020,000 > 980,000",
          "980,000 > 1,020,000 > 1,200,000",
          "1,020,000 > 1,200,000 > 980,000",
          "1,200,000 > 980,000 > 1,020,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Descending order: 1,200,000 > 1,020,000 > 980,000."
      },
      {
        "id": "u1-q21",
        "part": "Part 4: Ascending and Descending Order",
        "number": 21,
        "governorate": "Luxor Governorate Exam",
        "question": "The smallest number among the following is:",
        "options": [
          "7,452,100",
          "7,425,999",
          "7,452,099",
          "7,542,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "Comparing ten-thousands: 2 < 5, so 7,425,999 is smallest."
      },
      {
        "id": "u1-q22",
        "part": "Part 4: Ascending and Descending Order",
        "number": 22,
        "governorate": "Aswan Governorate Exam",
        "question": "The greatest number formed from the digits 3, 8, 1, 0, 5, 9 is:",
        "options": [
          "985,310",
          "985,301",
          "103,589",
          "987,654"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Descending digits: 9, 8, 5, 3, 1, 0 -> 985,310."
      },
      {
        "id": "u1-q23",
        "part": "Part 4: Ascending and Descending Order",
        "number": 23,
        "governorate": "Red Sea Governorate Exam",
        "question": "The smallest 7-digit number formed from digits [ 4, 0, 9, 2, 7, 5, 1 ] is:",
        "options": [
          "1,024,579",
          "0,124,579",
          "1,204,579",
          "1,024,759"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Zero cannot lead, so 1 is first, followed by 0 -> 1,024,579."
      },
      {
        "id": "u1-q24",
        "part": "Part 4: Ascending and Descending Order",
        "number": 24,
        "governorate": "New Valley Governorate Exam",
        "question": "Which number lies strictly between 3,500,000 and 3,600,000?",
        "options": [
          "3,490,000",
          "3,550,000",
          "3,610,000",
          "3,400,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "3,500,000 < 3,550,000 < 3,600,000."
      },
      {
        "id": "u1-q25",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 25,
        "governorate": "Matrouh Governorate Exam",
        "question": "Round 7,864,250 to the nearest THOUSAND:",
        "options": [
          "7,864,000",
          "7,865,000",
          "7,860,000",
          "7,900,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Thousands digit is 4. Right neighbor is 2 (poor) -> 7,864,000."
      },
      {
        "id": "u1-q26",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 26,
        "governorate": "North Sinai Governorate Exam",
        "question": "Round 1,485,320 to the nearest HUNDRED THOUSAND:",
        "options": [
          "1,500,000",
          "1,400,000",
          "1,490,000",
          "2,000,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Hundred-thousands digit is 4. Right neighbor is 8 (rich) -> 4 becomes 5 -> 1,500,000."
      },
      {
        "id": "u1-q27",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 27,
        "governorate": "South Sinai Governorate Exam",
        "question": "What is the midpoint between 70,000 and 80,000 on a number line?",
        "options": [
          "72,500",
          "75,000",
          "77,500",
          "70,500"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "Midpoint = 75,000."
      },
      {
        "id": "u1-q28",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 28,
        "governorate": "Cairo Governorate Exam",
        "question": "Round 4,521 to the nearest HUNDRED:",
        "options": [
          "4,500",
          "4,600",
          "5,000",
          "4,520"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Hundreds digit is 5. Right digit is 2 (poor) -> 4,500."
      },
      {
        "id": "u1-q29",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 29,
        "governorate": "Giza Governorate Exam",
        "question": "Round 9,642,800 to the nearest MILLION:",
        "options": [
          "9,000,000",
          "10,000,000",
          "9,600,000",
          "9,500,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "Millions digit is 9. Right digit is 6 (rich) -> 9 + 1 = 10 -> 10,000,000."
      },
      {
        "id": "u1-q30",
        "part": "Part 5: Rounding Rules & Midpoint",
        "number": 30,
        "governorate": "Alexandria Governorate Exam",
        "question": "Ahmed has 50 ten-pound banknotes. How much money does Ahmed have in total?",
        "options": [
          "500 pounds",
          "50 pounds",
          "5,000 pounds",
          "5 pounds"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "50 × 10 pounds = 500 pounds."
      }
    ]
  },
  "unit2Assessment": {
    "id": "unit2Assessment",
    "title": "Unit 2 Assessment (Addition & Subtraction Strategies)",
    "subtitle": "Full Unit 2 test — from the El Moasser unit tests, pp. 82-83",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u2t-1",
        "number": 1,
        "governorate": "Damietta 2026",
        "question": "12,368 + 17,184 = ..... ",
        "options": [
          "29,552",
          "29,452",
          "29,542",
          "19,552"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "12,368 + 17,184 = 29,552"
      },
      {
        "id": "u2t-2",
        "number": 2,
        "governorate": "Luxor 2026",
        "question": "9,789 - 4,654 = ..... ",
        "options": [
          "5,135",
          "5,235",
          "5,035",
          "4,135"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "9,789 - 4,654 = 5,135"
      },
      {
        "id": "u2t-3",
        "number": 3,
        "governorate": "Damietta 2026",
        "question": "In the equation m = 35,000 - 34,000, m = ..... ",
        "options": [
          "1,000",
          "10,000",
          "100",
          "69,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "m = 35,000 - 34,000 = 1,000"
      },
      {
        "id": "u2t-4",
        "number": 4,
        "question": "A factory has 1,619 workers; 519 workers left. How many remain?",
        "options": [
          "1,100",
          "1,000",
          "1,200",
          "2,138"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "1,619 - 519 = 1,100 workers"
      },
      {
        "id": "u2t-5",
        "number": 5,
        "question": "Estimate 25,355 + 36,183 by rounding to the nearest thousand:",
        "options": [
          "61,000",
          "62,000",
          "60,000",
          "61,500"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "25,355 ≈ 25,000 and 36,183 ≈ 36,000 → 61,000 (actual 61,538 is reasonable)"
      },
      {
        "id": "u2t-6",
        "number": 6,
        "question": "Ahmed had 5,850 pounds; he bought a phone for 4,250 pounds and headphones for 500 pounds. How much is left?",
        "options": [
          "1,100",
          "1,600",
          "1,000",
          "2,100"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "5,850 - 4,250 - 500 = 1,100 pounds"
      },
      {
        "id": "u2t-7",
        "number": 7,
        "question": "54 + 46 = 46 + 54 is called the ..... property.",
        "options": [
          "Commutative",
          "Associative",
          "Additive Identity",
          "Distributive"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Switching the order = Commutative."
      },
      {
        "id": "u2t-8",
        "number": 8,
        "question": "The additive identity + 78 = ..... ",
        "options": [
          "78",
          "0",
          "87",
          "780"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "0 + 78 = 78"
      },
      {
        "id": "u2t-9",
        "number": 9,
        "question": "In the equation x + 250 = 700, x = ..... ",
        "options": [
          "450",
          "950",
          "350",
          "550"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "x = 700 - 250 = 450"
      },
      {
        "id": "u2t-10",
        "number": 10,
        "question": "In the equation y - 1,200 = 3,400, y = ..... ",
        "options": [
          "4,600",
          "2,200",
          "4,500",
          "3,600"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "y = 3,400 + 1,200 = 4,600"
      },
      {
        "id": "u2t-11",
        "number": 11,
        "question": "7,000 - 3,456 = ..... ",
        "options": [
          "3,544",
          "3,654",
          "3,444",
          "4,544"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7,000 - 3,456 = 3,544"
      },
      {
        "id": "u2t-12",
        "number": 12,
        "question": "Estimate 8,325 - 4,710 by rounding to the nearest hundred:",
        "options": [
          "3,600",
          "3,700",
          "3,500",
          "4,600"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "8,325 ≈ 8,300 and 4,710 ≈ 4,700 → 8,300 - 4,700 = 3,600"
      },
      {
        "id": "u2t-13",
        "number": 13,
        "question": "In a subtraction problem, the minuend represents ..... in the tape diagram.",
        "options": [
          "the whole",
          "the known part",
          "the unknown part",
          "the difference"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "In subtraction, the minuend is the whole."
      },
      {
        "id": "u2t-14",
        "number": 14,
        "question": "A warehouse had 15,600 kg of rice; 6,400 kg were given out, then 8,200 kg arrived. How many kg are there now?",
        "options": [
          "17,400",
          "9,200",
          "30,200",
          "16,400"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "15,600 - 6,400 + 8,200 = 17,400 kg"
      },
      {
        "id": "u2t-15",
        "number": 15,
        "question": "Which addition property also applies to subtraction?",
        "options": [
          "None of them",
          "Commutative",
          "Associative",
          "Identity"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "None of the three addition properties apply to subtraction."
      }
    ]
  },
  "checkpoints": [
    {
      "id": "cp-concept-1",
      "title": "Concept 1 Checkpoint Assessment (Reinforcing Place Value)",
      "subtitle": "Lessons 1 to 4: Big Numbers, Changing Values, Forms & Decomposing",
      "timeLimitMinutes": 20,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp1-1",
          "number": 1,
          "question": "The digit 6 in 6,450,210 is in which place? [Cairo 2024]",
          "options": [
            "Millions",
            "Hundred Thousands",
            "Ten Thousands",
            "Milliards"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "6 is in the Millions place."
        },
        {
          "id": "cp1-2",
          "number": 2,
          "question": "What is the value of digit 3 in 534,921? [Giza 2024]",
          "options": [
            "30,000",
            "3,000",
            "300,000",
            "300"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3 is in Ten Thousands, so its value is 30,000."
        },
        {
          "id": "cp1-3",
          "number": 3,
          "question": "Which of the following is a DIGIT? [Alexandria 2024]",
          "options": [
            "9",
            "99",
            "Nine",
            "900"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "9 is a single digit symbol."
        },
        {
          "id": "cp1-4",
          "number": 4,
          "question": "The smallest 10-digit number is: [Qalyubia 2024]",
          "options": [
            "1,000,000,000",
            "100,000,000",
            "9,999,999,999",
            "10,000,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "1 milliard (1,000,000,000) is the smallest 10-digit number."
        },
        {
          "id": "cp1-5",
          "number": 5,
          "question": "10 times 45,000 = ___ [Dakahlia 2024]",
          "options": [
            "450,000",
            "45,000",
            "4,500,000",
            "4,500"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "45,000 × 10 = 450,000."
        },
        {
          "id": "cp1-6",
          "number": 6,
          "question": "80 hundreds = ___ [Monufia 2024]",
          "options": [
            "8,000",
            "800",
            "80,000",
            "80"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "80 × 100 = 8,000."
        },
        {
          "id": "cp1-7",
          "number": 7,
          "question": "The standard form of: 5,000,000 + 40,000 + 700 + 3 is: [Sharqia 2024]",
          "options": [
            "5,040,703",
            "5,400,703",
            "5,047,003",
            "5,470,003"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,000,000 + 40,000 + 700 + 3 = 5,040,703."
        },
        {
          "id": "cp1-8",
          "number": 8,
          "question": "How is 14 million, 250 thousand, 90 written in standard form? [Gharbia 2024]",
          "options": [
            "14,250,090",
            "14,250,900",
            "14,025,090",
            "140,250,090"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "14,250,090."
        },
        {
          "id": "cp1-9",
          "number": 9,
          "question": "The analytical form (6 × 100,000) + (8 × 1,000) + (4 × 10) in standard form is: [Port Said 2024]",
          "options": [
            "608,040",
            "680,040",
            "608,400",
            "68,040"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "600,000 + 8,000 + 40 = 608,040."
        },
        {
          "id": "cp1-10",
          "number": 10,
          "question": "The greatest number formed by [ 4, 0, 7, 2, 9 ] is: [Ismailia 2024]",
          "options": [
            "97,420",
            "97,402",
            "94,720",
            "79,420"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Descending digits: 97,420."
        },
        {
          "id": "cp1-11",
          "number": 11,
          "question": "The smallest 5-digit number formed by [ 4, 0, 7, 2, 9 ] is: [Suez 2024]",
          "options": [
            "20,479",
            "02,479",
            "20,497",
            "24,079"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Cannot start with 0. Start with 2, then 0: 20,479."
        },
        {
          "id": "cp1-12",
          "number": 12,
          "question": "3,500,000 = ___ thousands: [Fayoum 2024]",
          "options": [
            "3,500",
            "350",
            "35,000",
            "35"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,500,000 ÷ 1,000 = 3,500."
        },
        {
          "id": "cp1-13",
          "number": 13,
          "question": "The digit 4 in 40,000 is ___ times the digit 4 in 4,000: [Beni Suef 2024]",
          "options": [
            "10",
            "100",
            "1,000",
            "Equal"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "40,000 ÷ 4,000 = 10 times."
        },
        {
          "id": "cp1-14",
          "number": 14,
          "question": "What is the short word form of 52,000,000? [Minya 2024]",
          "options": [
            "52 million",
            "Fifty-two million",
            "520 hundred thousands",
            "5,200 thousands"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "52 million is short word form."
        },
        {
          "id": "cp1-15",
          "number": 15,
          "question": "Which statement is true? [Assiut 2024]",
          "options": [
            "The value of digit 0 is always 0 in any place value",
            "The value of digit 0 changes in millions",
            "0 is not a numeral",
            "A number cannot contain zero"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "The value of 0 is always 0 no matter its place."
        }
      ]
    },
    {
      "id": "cp-concept-2",
      "title": "Concept 2 Checkpoint Assessment (Using Place Value)",
      "subtitle": "Lessons 5 to 8: Comparing, Ordering, and Rounding Strategies",
      "timeLimitMinutes": 20,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp2-1",
          "number": 1,
          "question": "Compare: 4,560,000 ___ 456,000 [Cairo 2024]",
          "options": [
            ">",
            "<",
            "=",
            "≈"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7 digits > 6 digits."
        },
        {
          "id": "cp2-2",
          "number": 2,
          "question": "Compare: 8 million, 400 thousand ___ 8,400,000 [Giza 2024]",
          "options": [
            "=",
            ">",
            "<",
            "≠"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Both represent 8,400,000."
        },
        {
          "id": "cp2-3",
          "number": 3,
          "question": "Compare: (9 × 10,000) + (5 × 100) ___ 95,000 [Alexandria 2024]",
          "options": [
            "<",
            ">",
            "=",
            "None"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "90,500 < 95,000."
        },
        {
          "id": "cp2-4",
          "number": 4,
          "question": "Which number is strictly between 620,000 and 630,000? [Qalyubia 2024]",
          "options": [
            "625,000",
            "619,000",
            "635,000",
            "602,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "625,000 lies between 620,000 and 630,000."
        },
        {
          "id": "cp2-5",
          "number": 5,
          "question": "Arrange ascending: [ 3,450,000 ; 950,000 ; 3,540,000 ] [Dakahlia 2024]",
          "options": [
            "950,000 ; 3,450,000 ; 3,540,000",
            "3,540,000 ; 3,450,000 ; 950,000",
            "3,450,000 ; 950,000 ; 3,540,000",
            "950,000 ; 3,540,000 ; 3,450,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "950,000 (6 digits) < 3,450,000 < 3,540,000."
        },
        {
          "id": "cp2-6",
          "number": 6,
          "question": "Arrange descending: [ 1 milliard , 999 million , 100 million ] [Sharqia 2024]",
          "options": [
            "1 milliard , 999 million , 100 million",
            "100 million , 999 million , 1 milliard",
            "999 million , 1 milliard , 100 million",
            "1 milliard , 100 million , 999 million"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "1,000,000,000 > 999,000,000 > 100,000,000."
        },
        {
          "id": "cp2-7",
          "number": 7,
          "question": "Round 4,785 to the nearest THOUSAND: [Monufia 2024]",
          "options": [
            "5,000",
            "4,000",
            "4,800",
            "4,700"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7 is rich, so 4 rounds up to 5: 5,000."
        },
        {
          "id": "cp2-8",
          "number": 8,
          "question": "Round 784,320 to the nearest HUNDRED THOUSAND: [Gharbia 2024]",
          "options": [
            "800,000",
            "700,000",
            "780,000",
            "784,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "8 is rich, so 7 rounds up to 8: 800,000."
        },
        {
          "id": "cp2-9",
          "number": 9,
          "question": "What is the midpoint between 5,000 and 6,000? [Port Said 2024]",
          "options": [
            "5,500",
            "5,100",
            "5,250",
            "5,900"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,500 is halfway."
        },
        {
          "id": "cp2-10",
          "number": 10,
          "question": "Using midpoint strategy, 5,420 rounds to nearest thousand as: [Ismailia 2024]",
          "options": [
            "5,000",
            "6,000",
            "5,500",
            "5,400"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,420 is BELOW midpoint 5,500, so round down to 5,000."
        },
        {
          "id": "cp2-11",
          "number": 11,
          "question": "Which of the following numbers rounds to 3,000 to the nearest thousand? [Suez 2024]",
          "options": [
            "3,420",
            "3,650",
            "2,350",
            "3,700"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "In 3,420, 4 is poor, so it rounds to 3,000."
        },
        {
          "id": "cp2-12",
          "number": 12,
          "question": "Round 9,995 to the nearest TEN: [Fayoum 2024]",
          "options": [
            "10,000",
            "9,990",
            "9,900",
            "10,010"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5 is rich, 99 tens + 1 = 100 tens = 10,000."
        },
        {
          "id": "cp2-13",
          "number": 13,
          "question": "The greatest 5-digit number that rounds to 50,000 to nearest ten thousand is: [Beni Suef 2024]",
          "options": [
            "54,999",
            "49,999",
            "55,000",
            "59,999"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "54,999 has 4 in thousands (poor), rounding to 50,000."
        },
        {
          "id": "cp2-14",
          "number": 14,
          "question": "Compare: 600,000 + 50,000 ___ 65,000 [Assiut 2024]",
          "options": [
            ">",
            "<",
            "=",
            "≈"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "650,000 > 65,000."
        },
        {
          "id": "cp2-15",
          "number": 15,
          "question": "In descending order, if the first number is 9,000,000, the next numbers must be: [Sohag 2024]",
          "options": [
            "Less than or equal to 9,000,000",
            "Greater than 9,000,000",
            "Equal to 10,000,000",
            "Any arbitrary number"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Descending decreases from greatest to least."
        }
      ]
    },
{
      "id": "cp-u2-concept-1",
      "title": "Concept 1 Checkpoint (Addition & Subtraction Strategies)",
      "subtitle": "Lessons 1 to 3: Properties of Addition, Addition and Subtraction with Renaming & Estimation",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u2-c1-1",
          "number": 1,
          "question": "25 + 75 = 75 + 25 is called the ..... property.",
          "options": [
            "Commutative",
            "Associative",
            "Additive Identity",
            "Distributive"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Switching the order = Commutative."
        },
        {
          "id": "cp-u2-c1-2",
          "number": 2,
          "question": "0 + 450 = 450 is called the ..... property.",
          "options": [
            "Commutative",
            "Associative",
            "Additive Identity",
            "Distributive"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "Adding zero = Additive Identity."
        },
        {
          "id": "cp-u2-c1-3",
          "number": 3,
          "question": "18 + (22 + 35) = (18 + 22) + 35 is called the ..... property.",
          "options": [
            "Commutative",
            "Associative",
            "Additive Identity",
            "Distributive"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "Changing the grouping = Associative."
        },
        {
          "id": "cp-u2-c1-4",
          "number": 4,
          "question": "The number that, when added to any number, gives that same number is ..... ",
          "options": [
            "1",
            "0",
            "10",
            "100"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "The additive identity is zero."
        },
        {
          "id": "cp-u2-c1-5",
          "number": 5,
          "question": "Which addition properties apply to subtraction?",
          "options": [
            "Commutative",
            "Associative",
            "Identity",
            "None of them"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "The addition properties do not apply to subtraction."
        },
        {
          "id": "cp-u2-c1-6",
          "number": 6,
          "governorate": "Cairo 2026",
          "question": "3,456 + 2,175 = ..... ",
          "options": [
            "5,631",
            "5,521",
            "5,621",
            "4,631"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,456 + 2,175 = 5,631"
        },
        {
          "id": "cp-u2-c1-7",
          "number": 7,
          "question": "48,253 + 6,947 = ..... ",
          "options": [
            "55,200",
            "55,190",
            "54,200",
            "55,210"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "48,253 + 6,947 = 55,200"
        },
        {
          "id": "cp-u2-c1-8",
          "number": 8,
          "question": "Estimate 4,563 + 2,148 by rounding to the nearest thousand:",
          "options": [
            "6,000",
            "7,000",
            "6,700",
            "5,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "4,563 ≈ 5,000 and 2,148 ≈ 2,000 → 7,000"
        },
        {
          "id": "cp-u2-c1-9",
          "number": 9,
          "question": "7,204 - 3,618 = ..... ",
          "options": [
            "3,586",
            "3,596",
            "3,486",
            "4,586"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7,204 - 3,618 = 3,586"
        },
        {
          "id": "cp-u2-c1-10",
          "number": 10,
          "question": "60,000 - 24,375 = ..... ",
          "options": [
            "35,625",
            "36,625",
            "35,725",
            "44,375"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "60,000 - 24,375 = 35,625"
        },
        {
          "id": "cp-u2-c1-11",
          "number": 11,
          "question": "Estimate 5,741 - 2,356 by rounding to the nearest thousand:",
          "options": [
            "3,000",
            "4,000",
            "3,400",
            "2,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "5,741 ≈ 6,000 and 2,356 ≈ 2,000 → 4,000"
        },
        {
          "id": "cp-u2-c1-12",
          "number": 12,
          "governorate": "Giza 2026",
          "question": "36,815 + 10,525 = ..... ",
          "options": [
            "47,340",
            "47,240",
            "46,340",
            "47,330"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "36,815 + 10,525 = 47,340"
        },
        {
          "id": "cp-u2-c1-13",
          "number": 13,
          "question": "6,069 - 3,182 = ..... ",
          "options": [
            "2,887",
            "2,977",
            "2,787",
            "3,887"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "6,069 - 3,182 = 2,887"
        },
        {
          "id": "cp-u2-c1-14",
          "number": 14,
          "question": "886,009 - 153,672 = ..... ",
          "options": [
            "732,337",
            "733,337",
            "732,237",
            "731,337"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "886,009 - 153,672 = 732,337"
        },
        {
          "id": "cp-u2-c1-15",
          "number": 15,
          "question": "Use the properties to find: 80 + 12 + 20",
          "options": [
            "112",
            "102",
            "110",
            "92"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "= (80 + 20) + 12 = 100 + 12 = 112"
        }
      ]
    },
{
      "id": "cp-u2-concept-2",
      "title": "Concept 2 Checkpoint (Tape Diagrams & Multi-Step Problems)",
      "subtitle": "Lessons 4 and 5: Tape Diagrams and Variables, Multi-Step Word Problems",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u2-c2-1",
          "number": 1,
          "question": "In addition problems, the sum is the ..... ",
          "options": [
            "part",
            "whole",
            "always the variable",
            "minuend"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "The sum is the whole."
        },
        {
          "id": "cp-u2-c2-2",
          "number": 2,
          "question": "In subtraction problems, the minuend is the ..... ",
          "options": [
            "part",
            "whole",
            "difference",
            "always the variable"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "The minuend is the whole."
        },
        {
          "id": "cp-u2-c2-3",
          "number": 3,
          "question": "In the equation x + 400 = 900, x = ..... ",
          "options": [
            "500",
            "1,300",
            "400",
            "600"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "x = 900 - 400 = 500"
        },
        {
          "id": "cp-u2-c2-4",
          "number": 4,
          "question": "In the equation y - 350 = 250, y = ..... ",
          "options": [
            "100",
            "600",
            "500",
            "150"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "y = 250 + 350 = 600"
        },
        {
          "id": "cp-u2-c2-5",
          "number": 5,
          "question": "In the equation 1,000 - m = 650, m = ..... ",
          "options": [
            "350",
            "1,650",
            "450",
            "250"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "m = 1,000 - 650 = 350"
        },
        {
          "id": "cp-u2-c2-6",
          "number": 6,
          "governorate": "Dakahlia 2026",
          "question": "In the equation a - 3,400 = 1,600, a = ..... ",
          "options": [
            "1,800",
            "4,000",
            "5,000",
            "6,000"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "a = 3,400 + 1,600 = 5,000"
        },
        {
          "id": "cp-u2-c2-7",
          "number": 7,
          "question": "Samir had 900 pounds and bought a toy for 375 pounds. How much is left?",
          "options": [
            "525",
            "625",
            "1,275",
            "475"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "900 - 375 = 525 pounds"
        },
        {
          "id": "cp-u2-c2-8",
          "number": 8,
          "question": "A class has 28 boys and 24 girls; 5 students were absent today. How many attended?",
          "options": [
            "47",
            "52",
            "57",
            "42"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "28 + 24 - 5 = 47 students"
        },
        {
          "id": "cp-u2-c2-9",
          "number": 9,
          "question": "Rania had 2,400 pounds; her mother gave her 800 pounds, then she bought shoes for 1,250 pounds. How much is left?",
          "options": [
            "1,950",
            "3,200",
            "2,050",
            "1,850"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "2,400 + 800 - 1,250 = 1,950 pounds"
        },
        {
          "id": "cp-u2-c2-10",
          "number": 10,
          "question": "In the equation b + 2,519 = 5,736, b = ..... ",
          "options": [
            "3,217",
            "8,255",
            "3,117",
            "3,227"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "b = 5,736 - 2,519 = 3,217"
        },
        {
          "id": "cp-u2-c2-11",
          "number": 11,
          "question": "A train carried 3,680 passengers; 1,300 got off, then 586 got off. How many remained?",
          "options": [
            "1,794",
            "2,380",
            "1,894",
            "5,566"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,680 - 1,300 - 586 = 1,794 passengers"
        },
        {
          "id": "cp-u2-c2-12",
          "number": 12,
          "question": "The phrase \"the difference between\" in a problem usually tells you to use ..... ",
          "options": [
            "addition",
            "subtraction",
            "add then subtract",
            "rounding"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "\"Difference\" is a subtraction word."
        },
        {
          "id": "cp-u2-c2-13",
          "number": 13,
          "question": "A library has 8,921 books: 1,500 science and 2,350 story books; the rest are Arabic. How many Arabic books?",
          "options": [
            "5,071",
            "7,421",
            "3,850",
            "6,571"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "8,921 - (1,500 + 2,350) = 5,071 books"
        },
        {
          "id": "cp-u2-c2-14",
          "number": 14,
          "question": "In the equation 950 - l = 750, l = ..... ",
          "options": [
            "200",
            "1,700",
            "300",
            "250"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "l = 950 - 750 = 200"
        },
        {
          "id": "cp-u2-c2-15",
          "number": 15,
          "question": "Marwa had 15,300 pounds and bought a gift for 6,400 pounds. How much is left?",
          "options": [
            "8,900",
            "9,900",
            "21,700",
            "8,800"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "15,300 - 6,400 = 8,900 pounds"
        }
      ]
    }
  ]
};

window.CURRICULUM_DATA_AR = {
  "metadata": {
    "title": "سلاح التلميذ رياضيات - الصف الرابع الابتدائي (الترم الأول 2027)",
    "book": "سلاح التلميذ رياضيات الصف الرابع",
    "teacherEmail": "nabila.fakhry@gmail.com",
    "grade": "الصف الرابع",
    "term": "الترم الأول"
  },
  "lessons": [
    {
      "id": "u1-l1-2",
      "number": "الدرسان 1 و 2",
      "title": "الأعداد الكبيرة وتغيير القيم المكانية",
      "subtitle": "الرقم، الصيغة العددية، العدد، الملايين، المليارات، وعلاقة الضرب في 10",
      "concept": "المفهوم الأول: تعزيز القيمة المكانية",
      "parts": [
        {
          "id": "part-1-1",
          "title": "الجزء 1: الرقم، الصيغة العددية، والعدد",
          "image": "assets/img/selah_unit1_intro.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                في الرياضيات، نفرق بدقة بين ثلاثة مفاهيم أساسية: \n                                <span class=\"font-bold text-indigo-700\">الرقم</span>، \n                                <span class=\"font-bold text-emerald-700\">الصيغة العددية</span>، و \n                                <span class=\"font-bold text-amber-700\">العدد</span>.\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-3 gap-4 my-3\">\n                                <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <div class=\"flex items-center justify-end gap-2 mb-2\">\n                                        <h4 class=\"font-bold text-indigo-900 text-lg\">الرقم</h4>\n                                        <span class=\"w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm\">1</span>\n                                    </div>\n                                    <p class=\"text-xs text-indigo-700 mb-2 font-medium\">رمز واحد يُستخدم لكتابة الأعداد (يتكون من خانة واحدة فقط).</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-indigo-800 text-sm border border-indigo-100\">\n                                        0 ، 1 ، 2 ، 3 ، 4 ، 5 ، 6 ، 7 ، 8 ، 9\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">يوجد 10 أرقام فقط في نظامنا العددي!</p>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <div class=\"flex items-center justify-end gap-2 mb-2\">\n                                        <h4 class=\"font-bold text-emerald-900 text-lg\">الصيغة العددية</h4>\n                                        <span class=\"w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm\">2</span>\n                                    </div>\n                                    <p class=\"text-xs text-emerald-700 mb-2 font-medium\">أي طريقة أو شكل يُعبّر بها عن العدد (بالأرقام أو بالكلمات أو بالرموز).</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-emerald-800 text-sm border border-emerald-100\">\n                                        7 ، 45 ، 382 ، \"سبعة\" ، \"مائة وخمسون\"\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">الصيغة العددية تشمل الأرقام والأعداد والكلمات!</p>\n                                </div>\n                                <div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <div class=\"flex items-center justify-end gap-2 mb-2\">\n                                        <h4 class=\"font-bold text-amber-900 text-lg\">العدد</h4>\n                                        <span class=\"w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm\">3</span>\n                                    </div>\n                                    <p class=\"text-xs text-amber-700 mb-2 font-medium\">مقدار أو كمية يتكون من رقم واحد أو أكثر من رقم.</p>\n                                    <div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-amber-800 text-sm border border-amber-100\">\n                                        5 ، 78 ، 1,420 ، 5,000,000\n                                    </div>\n                                    <p class=\"text-xs text-gray-500 mt-2 italic\">العدد يوضح \"كمية الأشياء\".</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl text-right\">\n                                <p class=\"text-sm font-semibold text-blue-900\">💡 قاعدة ذهبية من كتاب سلاح التلميذ:</p>\n                                <ul class=\"list-disc list-inside text-xs text-blue-800 mt-1 space-y-1\">\n                                    <li>كل <strong>رقم</strong> هو صيغة عددية وهو أيضاً عدد (مثال: الرقم <strong>8</strong> هو رقم وعدد وصيغة عددية).</li>\n                                    <li>الأعداد متعددة الأرقام مثل <strong>654</strong> هي عدد وصيغة عددية، ولكنها <em>ليست رقماً</em>.</li>\n                                    <li>الصيغة اللفظية المكتوبة بالحروف مثل <strong>\"سبعة\"</strong> هي صيغة عددية فقط وليست رقماً.</li>\n                                </ul>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول 1 (سلاح التلميذ ص 13)",
            "problem": "صنّف العناصر الآتية إلى (رقم ، عدد ، صيغة عددية): [ 475 ، 8 ، \"سبعة\" ، 654 ، 0 ]",
            "steps": [
              {
                "item": "8",
                "explanation": "رمز واحد من (0-9): يمثل رقماً وعدداً وصيغة عددية."
              },
              {
                "item": "0",
                "explanation": "رمز واحد: رقم وعدد وصيغة عددية."
              },
              {
                "item": "475",
                "explanation": "يتكون من 3 أرقام: يمثل عدداً وصيغة عددية، وليس رقماً مفردًا."
              },
              {
                "item": "654",
                "explanation": "يتكون من 3 أرقام: عدد وصيغة عددية."
              },
              {
                "item": "\"سبعة\"",
                "explanation": "مكتوب بالحروف: صيغة عددية فقط (وليس رقماً)."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-1-1",
              "question": "أي مما يلي يُعد رَقَماً؟",
              "options": [
                "54",
                "7",
                "سبعون",
                "300"
              ],
              "correctIndex": 1,
              "explanation": "الرقم 7 هو رمز واحد فقط من خانة واحدة (0-9)."
            },
            {
              "id": "chk-ar-1-2",
              "question": "هل العدد 9,842 يُعتبر رقماً؟",
              "options": [
                "نعم، لأنه مكتوب بالأرقام",
                "لا، لأنه يتكون من 4 أرقام"
              ],
              "correctIndex": 1,
              "explanation": "الرقم خانة واحدة فقط، بينما 9,842 عدد مكوّن من 4 أرقام."
            }
          ]
        },
        {
          "id": "part-1-2",
          "title": "الجزء 2: الأعداد الكبيرة وجدول القيمة المكانية",
          "image": "assets/img/selah_place_value_table.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                لتسهيل قراءة وكتابة الأعداد الكبيرة، نقسم أرقام العدد إلى مجموعات تُسمى كل مجموعة \n                                <span class=\"font-bold text-purple-700\">عائلة أو طبق (Period)</span>.\n                                وكل عائلة تتكون من ثلاث خانات: \n                                <span class=\"text-amber-700 font-semibold\">آحاد</span>، \n                                <span class=\"text-emerald-700 font-semibold\">عشرات</span>، و \n                                <span class=\"text-blue-700 font-semibold\">مئات</span>.\n                                ونفصل بين كل عائلة وأخرى بفاصلة ( , ).\n                            </p>\n                            <div class=\"bg-amber-50 border-r-4 border-amber-500 p-4 rounded-l-xl text-xs text-amber-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">⭐ حقائق هامة جداً للحفظ:</p>\n                                <p>• <strong>المليون (1,000,000)</strong> هو أصغر عدد مكون من <strong>7 أرقام</strong> (واحد وأمامه 6 أصفار).</p>\n                                <p>• <strong>المليار (1,000,000,000)</strong> هو أصغر عدد مكون من <strong>10 أرقام</strong> (واحد وأمامه 9 أصفار).</p>\n                                <p>• <strong>9,999,999</strong> هو أكبر عدد مكون من 7 أرقام.</p>\n                                <p>• <strong>9,999,999,999</strong> هو أكبر عدد مكون من 10 أرقام.</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول 2: القيمة المكانية وقيمة الرقم (سلاح التلميذ ص 16)",
            "problem": "في العدد 8,421,793,650، أوجد القيمة المكانية وقيمة كل من الأرقام: 8 ، 2 ، 6.",
            "steps": [
              {
                "digit": "8",
                "placeValue": "عائلة المليارات (آحاد المليار)",
                "value": "8,000,000,000",
                "reason": "الرقم 8 يقع في الخانة العاشرة (المليارات)، وقيمته أمامها 9 أصفار."
              },
              {
                "digit": "2",
                "placeValue": "عشرات الملايين",
                "value": "20,000,000",
                "reason": "الرقم 2 في عشرات الملايين وقيمته أمامها 7 أصفار."
              },
              {
                "digit": "6",
                "placeValue": "مئات عائلة الوحدات",
                "value": "600",
                "reason": "الرقم 6 في المئات وقيمته 600."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-2-1",
              "question": "ما القيمة المكانية للرقم 5 في العدد 254,109,832؟",
              "options": [
                "الملايين",
                "عشرات الملايين",
                "مئات الملايين",
                "الألوف"
              ],
              "correctIndex": 1,
              "explanation": "الرقم 5 يقع في خانة عشرات الملايين (50,000,000)."
            }
          ]
        },
        {
          "id": "part-1-3",
          "title": "الجزء 3: تغيير القيم المكانية (علاقة الضرب في 10)",
          "image": "assets/img/selah_changing_values.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                عندما يتحرك الرقم <strong>خانة واحدة جهة اليسار</strong>، فإن قيمته \n                                <span class=\"font-bold text-indigo-700\">تتضاعف 10 مرات (تُضرب في 10)</span>.\n                            </p>\n                            <div class=\"bg-indigo-50 border-r-4 border-indigo-500 p-4 rounded-l-xl text-xs text-indigo-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">💡 قواعد سريعة للتحويل:</p>\n                                <p>• عند إيجاد كلمة <strong>عشرات</strong>: نحذف صفراً واحداً (نقسم على 10).</p>\n                                <p>• عند إيجاد كلمة <strong>مئات</strong>: نحذف صفرين (نقسم على 100).</p>\n                                <p>• عند إيجاد كلمة <strong>ألوف</strong>: نحذف ثلاثة أصفار (نقسم على 1000).</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول 3: تغيير القيم (سلاح التلميذ ص 18)",
            "problem": "أكمل: (1) 50 عشرة = ______ ، (2) 4 آلاف = ______ مائة ، (3) العدد الذي يساوي 10 أضعاف العدد 45 = ______",
            "steps": [
              {
                "q": "50 عشرة",
                "ans": "500",
                "reason": "50 × 10 = 500"
              },
              {
                "q": "4 آلاف = ___ مائة",
                "ans": "40",
                "reason": "4 آلاف = 4,000. 4000 ÷ 100 = 40 مائة"
              },
              {
                "q": "10 أضعاف العدد 45",
                "ans": "450",
                "reason": "45 × 10 = 450"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-3-1",
              "question": "70 عشرة تساوي:",
              "options": [
                "7",
                "70",
                "700",
                "7,000"
              ],
              "correctIndex": 2,
              "explanation": "70 عشرة = 70 × 10 = 700."
            }
          ]
        },
        {
          "id": "part-1-4",
          "title": "الجزء 4: تكوين أكبر وأصغر عدد ودور الصفر",
          "image": "assets/img/digit_cards.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                عند إعطائك بطاقات أرقام، نكون أكبر وأصغر عدد بالقواعد الآتية:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-blue-50 border-2 border-blue-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-blue-900 text-base mb-2\">👑 تكوين أكبر عدد</h4>\n                                    <p class=\"text-xs text-blue-800 mb-2\">رتب الأرقام من <strong>الأكبر إلى الأصغر من جهة اليسار</strong>.</p>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-2\">🌱 تكوين أصغر عدد</h4>\n                                    <p class=\"text-xs text-emerald-800 mb-2\">رتب الأرقام من <strong>الأصغر إلى الأكبر من جهة اليسار</strong>.</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-rose-50 border-r-4 border-rose-500 p-4 rounded-l-xl text-xs text-rose-900 text-right\">\n                                <strong>⚠️ ملاحظة هامة جداً عن الصفر (0):</strong> الصفر على الشمال ليس له قيمة! لذلك عند تكوين أصغر عدد به صفر، نضع أصغر رقم غير صفري أولاً على اليسار، ثم نضع الصفر في الخانة الثانية مباشرة (مثال: 5، 0، 7، 2 -> أصغر عدد هو 2,057 وليس 0257).\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول 4: تكوين الأعداد (سلاح التلميذ ص 19)",
            "problem": "استخدم الأرقام [ 4 ، 0 ، 9 ، 2 ، 7 ، 5 ، 1 ] لتكوين: (1) أكبر عدد ، (2) أصغر عدد.",
            "steps": [
              {
                "type": "أكبر عدد",
                "result": "9,754,210",
                "explanation": "ترتيب تنازلي من اليسار: 9 > 7 > 5 > 4 > 2 > 1 > 0."
              },
              {
                "type": "أصغر عدد",
                "result": "1,024,579",
                "explanation": "الصفر لا يبدأ على اليسار، لذا نضع 1 ثم 0: 1,024,579."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-4-1",
              "question": "أصغر عدد مكون من 6 أرقام من الأرقام: 5 ، 0 ، 7 ، 2 ، 8 ، 3 هو:",
              "options": [
                "023,578",
                "203,578",
                "230,578",
                "235,780"
              ],
              "correctIndex": 1,
              "explanation": "الصفر في الخانة الثانية على الشمال: 203,578."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرسان 1 و 2",
        "description": "تدريب مشجع يشمل التمييز بين الرقم والعدد، عائلات القيمة المكانية، والضرب في 10. درجات هذا التدريب لا تُحسب ضد تقييمك النهائي!",
        "questions": [
          {
            "id": "fp-1-1-ar",
            "question": "أي مما يلي يمثل صيغة عددية ولكنه ليس رقماً؟",
            "options": [
              "5",
              "8",
              "65",
              "0"
            ],
            "correctIndex": 2,
            "hint": "الأرقام هي الرموز المفردة فقط من 0 إلى 9.",
            "explanation": "العدد 65 يتكون من رقمين (5 و 6)، فهو صيغة عددية وعدد، ولكنه ليس رقماً مفرداً."
          },
          {
            "id": "fp-1-2-ar",
            "question": "القيمة المكانية للرقم 7 في العدد 5,742,109 هي:",
            "options": [
              "عشرات الألوف",
              "مئات الألوف",
              "الملايين",
              "الألوف"
            ],
            "correctIndex": 1,
            "hint": "انظر إلى عائلة الألوف: الرقم 7 هو الرقم الثالث فيها.",
            "explanation": "الرقم 7 يقع في خانة مئات الألوف."
          },
          {
            "id": "fp-1-3-ar",
            "question": "قيمة الرقم 4 في العدد 42,800,150 هي:",
            "options": [
              "4,000,000",
              "40,000,000",
              "400,000",
              "40,000"
            ],
            "correctIndex": 1,
            "hint": "الرقم 4 يقع في خانة عشرات الملايين.",
            "explanation": "قيمته 40,000,000 (أربعون مليوناً)."
          },
          {
            "id": "fp-1-4-ar",
            "question": "أصغر عدد مكون من 7 أرقام هو:",
            "options": [
              "1,000,000 (المليون)",
              "9,999,999",
              "1,000,001",
              "7,000,000"
            ],
            "correctIndex": 0,
            "hint": "واحد وأمامه 6 أصفار.",
            "explanation": "المليون (1,000,000) هو أصغر عدد مكون من 7 أرقام."
          },
          {
            "id": "fp-1-5-ar",
            "question": "أصغر عدد مكون من 10 أرقام هو:",
            "options": [
              "100,000,000",
              "1,000,000,000 (المليار)",
              "9,999,999,999",
              "10,000,000,000"
            ],
            "correctIndex": 1,
            "hint": "واحد وأمامه 9 أصفار.",
            "explanation": "المليار (1,000,000,000) هو أصغر عدد مكون من 10 أرقام."
          },
          {
            "id": "fp-1-6-ar",
            "question": "10 أمثال العدد 70,000 يساوي:",
            "options": [
              "7,000",
              "700,000",
              "7,000,000",
              "70,0000"
            ],
            "correctIndex": 1,
            "hint": "الضرب في 10 يحرك الخانات خانة واحدة لليسار بإضافة صفر.",
            "explanation": "10 × 70,000 = 700,000 (سبعمائة ألف)."
          },
          {
            "id": "fp-1-7-ar",
            "question": "إذا كان تل النمل يحتوي على 85 نملة، ومستعمرة أخرى تحتوي على 10 أمثال هذا العدد، فكم نملة في المستعمرة؟",
            "options": [
              "850 نملة",
              "805 نملة",
              "8,500 نملة",
              "75 نملة"
            ],
            "correctIndex": 0,
            "hint": "اضرب 85 في 10.",
            "explanation": "85 × 10 = 850 نملة."
          },
          {
            "id": "fp-1-8-ar",
            "question": "قيمة الرقم 0 في العدد 704,912 هي:",
            "options": [
              "0",
              "10,000",
              "1,000",
              "لا توجد قيمة"
            ],
            "correctIndex": 0,
            "hint": "قيمة الصفر في أي خانة أو مكان تظل دائماً ثابتة.",
            "explanation": "قيمة الصفر في أي مكان دائماً 0."
          },
          {
            "id": "fp-1-9-ar",
            "question": "باستخدام الأرقام [ 2, 8, 0, 5, 3, 9 ]، أكبر عدد هو:",
            "options": [
              "985,320",
              "985,302",
              "983,520",
              "895,320"
            ],
            "correctIndex": 0,
            "hint": "رتب الأرقام تنازلياً من اليسار إلى اليمين.",
            "explanation": "985,320 هو أكبر عدد."
          },
          {
            "id": "fp-1-10-ar",
            "question": "باستخدام الأرقام [ 2, 8, 0, 5, 3, 9 ]، أصغر عدد هو:",
            "options": [
              "023,589",
              "203,589",
              "230,589",
              "203,598"
            ],
            "correctIndex": 1,
            "hint": "لا يمكن كتابة الصفر على أقصى اليسار. نبدأ بالرقم 2 ثم الصفر ثانياً.",
            "explanation": "203,589 هو أصغر عدد مكون من هذه الأرقام."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "اختبار الدرسين 1 و 2 (الأعداد الكبيرة وتغيير القيم)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-1-1-ar",
            "question": "قيمة الرقم 9 في العدد 9,142,300 هي: [امتحان القاهرة 2024]",
            "options": [
              "900,000",
              "9,000,000",
              "90,000,000",
              "9,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "الرقم 9 في خانة الملايين، لذا قيمته 9,000,000."
          },
          {
            "id": "qz-1-2-ar",
            "question": "القيمة المكانية للرقم 3 في العدد 234,510,987 هي: [امتحان الجيزة 2024]",
            "options": [
              "الملايين",
              "عشرات الملايين",
              "مئات الملايين",
              "الألوف"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "عائلة الملايين هي 234: الرقم 3 في خانة عشرات الملايين."
          },
          {
            "id": "qz-1-3-ar",
            "question": "أي العبارات الآتية صحيحة دائماً؟ [امتحان الإسكندرية 2024]",
            "options": [
              "كل صيغة عددية هي رقم",
              "كل رقم هو صيغة عددية وعدد",
              "العدد 350 يمثل رقماً",
              "الأرقام تتكون من أكثر من رمز"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "كل رقم من الأرقام (0-9) هو صيغة عددية وعدد أيضاً."
          },
          {
            "id": "qz-1-4-ar",
            "question": "كم رقماً في العدد مليار (1,000,000,000)؟ [امتحان القليوبية 2024]",
            "options": [
              "9 أرقام",
              "10 أرقام",
              "8 أرقام",
              "7 أرقام"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "الرقم 1 وأمامه 9 أصفار، فيكون المجموع 10 أرقام."
          },
          {
            "id": "qz-1-5-ar",
            "question": "40 عشرة = ___ [امتحان الدقهلية 2024]",
            "options": [
              "40",
              "400",
              "4,000",
              "40,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "40 × 10 = 400."
          },
          {
            "id": "qz-1-6-ar",
            "question": "600 مائة = ___ [امتحان الشرقية 2024]",
            "options": [
              "6,000",
              "60,000",
              "600,000",
              "600"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "600 × 100 = 60,000."
          },
          {
            "id": "qz-1-7-ar",
            "question": "مع أحمد 50 ورقة مالية من فئة 100 جنيه، فما المبلغ الإجمالي معه؟ [امتحان الغربية 2024]",
            "options": [
              "500 جنيه",
              "5,000 جنيه",
              "50,000 جنيه",
              "500,000 جنيه"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "50 × 100 = 5,000 جنيه."
          },
          {
            "id": "qz-1-8-ar",
            "question": "قيمة الرقم 5 في العدد 53,000 تساوي ___ ضعفاً لقيمة الرقم 5 في 5,300: [امتحان بورسعيد 2024]",
            "options": [
              "10",
              "100",
              "1,000",
              "متساويان"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "50,000 ÷ 5,000 = 10 أضعاف."
          },
          {
            "id": "qz-1-9-ar",
            "question": "أكبر عدد مكون من 7 أرقام مختلفة هو: [امتحان السويس 2024]",
            "options": [
              "9,999,999",
              "9,876,543",
              "1,234,567",
              "9,876,540"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "نرتب أكبر الأرقام المختلفة تنازلياً: 9,876,543."
          },
          {
            "id": "qz-1-10-ar",
            "question": "أصغر عدد مكون من 7 أرقام مختلفة هو: [امتحان سوهاج 2024]",
            "options": [
              "1,023,456",
              "1,234,567",
              "0,123,456",
              "1,000,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "نبدأ بـ 1 ثم 0 ثم باقي الأرقام تصاعدياً: 1,023,456."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l3-4",
      "number": "الدرسان 3 و 4",
      "title": "صيغ متنوعة لكتابة الأعداد وتكوين وتحليل الأعداد",
      "subtitle": "الصيغة القياسية (الرمزية)، الصيغة الممتدة، الصيغة اللفظية، والصيغة التحليلية",
      "concept": "المفهوم الأول: تعزيز القيمة المكانية",
      "parts": [
        {
          "id": "part-3-1",
          "title": "الجزء 1: صيغ كتابة الأعداد المتنوعة",
          "image": "assets/img/selah_forms_of_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                نكتب الأعداد بأربع صيغ رئيسية:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-right\">\n                                    <h4 class=\"font-bold text-indigo-900 text-sm mb-1\">1. الصيغة القياسية (الرمزية)</h4>\n                                    <p class=\"text-xs text-indigo-700 mb-2\">كتابة العدد باستخدام الأرقام فقط وتفصل بين كل 3 أرقام فاصلة.</p>\n                                    <div class=\"bg-white p-2 text-center font-mono font-bold text-indigo-800 rounded border text-sm\">\n                                        5,420,136\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-right\">\n                                    <h4 class=\"font-bold text-emerald-900 text-sm mb-1\">2. الصيغة الممتدة</h4>\n                                    <p class=\"text-xs text-emerald-700 mb-2\">كتابة مجموع قيم كل رقم في العدد (مع إهمال الأصفار).</p>\n                                    <div class=\"bg-white p-2 text-center font-mono font-bold text-emerald-800 rounded border text-xs\">\n                                        5,000,000 + 400,000 + 20,000 + 100 + 30 + 6\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-purple-50 border border-purple-200 rounded-xl text-right\">\n                                    <h4 class=\"font-bold text-purple-900 text-sm mb-1\">3. الصيغة اللفظية (بالكلمات)</h4>\n                                    <p class=\"text-xs text-purple-700 mb-2\">كتابة العدد باللغة العربية طبقاً لعائلات القيمة المكانية من اليسار.</p>\n                                    <div class=\"bg-white p-2 text-center font-medium text-purple-900 rounded border text-xs\">\n                                        خمسة ملايين وأربعمائة وعشرون ألفاً ومائة وستة وثلاثون\n                                    </div>\n                                </div>\n                                <div class=\"p-4 bg-amber-50 border border-amber-200 rounded-xl text-right\">\n                                    <h4 class=\"font-bold text-amber-900 text-sm mb-1\">4. الصيغة التحليلية</h4>\n                                    <p class=\"text-xs text-amber-700 mb-2\">تحليل كل رقم بضربه في قيمة خانته (قوى 10).</p>\n                                    <div class=\"bg-white p-2 text-center font-mono font-bold text-amber-900 rounded border text-xs\">\n                                        (5 × 1,000,000) + (4 × 100,000) + (2 × 10,000) + ...\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: التحويل بين الصيغ (سلاح التلميذ ص 23)",
            "problem": "اكتب العدد 7,204,530 بالصيغة الممتدة والصيغة اللفظية.",
            "steps": [
              {
                "item": "الصيغة الممتدة",
                "explanation": "7,000,000 + 200,000 + 4,000 + 500 + 30"
              },
              {
                "item": "الصيغة اللفظية",
                "explanation": "سبعة ملايين ومائتان وأربعة آلاف وخمسمائة وثلاثون."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-form-1",
              "question": "أي مما يلي يمثل 3,000,000 + 40,000 + 500 + 2 بالصيغة القياسية؟",
              "options": [
                "3,400,502",
                "3,040,502",
                "3,405,002",
                "304,502"
              ],
              "correctIndex": 1,
              "explanation": "3 ملايين + 40 ألفاً + 500 + 2 = 3,040,502."
            }
          ]
        },
        {
          "id": "part-3-2",
          "title": "الجزء 2: تكوين الأعداد وتحليلها (الصيغة التحليلية)",
          "image": "assets/img/moasser_composing_decomposing.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                <strong>تكوين العدد (Composing):</strong> تجميع أجزاء العدد معاً للحصول على الصيغة القياسية.<br>\n                                <strong>تحليل العدد (Decomposing):</strong> تفكيك العدد إلى أجزائه باستخدام عملية الضرب في قوى 10 (الآحاد × 1، العشرات × 10، المئات × 100، الألوف × 1000، وهكذا).\n                            </p>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: الصيغة التحليلية (سلاح التلميذ ص 25)",
            "problem": "حلل العدد 805,420 إلى الصيغة التحليلية.",
            "steps": [
              {
                "item": "الخطوة 1",
                "explanation": "الرقم 8 في مئات الألوف: (8 × 100,000)"
              },
              {
                "item": "الخطوة 2",
                "explanation": "الرقم 5 في الألوف: (5 × 1,000)"
              },
              {
                "item": "الخطوة 3",
                "explanation": "الرقم 4 في المئات: (4 × 100)"
              },
              {
                "item": "الخطوة 4",
                "explanation": "الرقم 2 في العشرات: (2 × 10)"
              },
              {
                "item": "الناتج",
                "explanation": "(8 × 100,000) + (5 × 1,000) + (4 × 100) + (2 × 10)"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-decomp-1",
              "question": "العدد (7 × 1,000,000) + (3 × 10,000) + (2 × 100) + (5 × 1) يساوي بالصيغة القياسية:",
              "options": [
                "7,030,205",
                "7,300,250",
                "7,030,250",
                "7,302,005"
              ],
              "correctIndex": 0,
              "explanation": "7 ملايين و 30 ألفاً و 205 = 7,030,205."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرسان 3 و 4",
        "description": "تدرب على التحويل بين الصيغ القياسية، الممتدة، اللفظية، والتحليلية بكل ثقة!",
        "questions": [
          {
            "id": "fp-3-1-ar",
            "question": "الصيغة القياسية للعدد: (5 × 1,000,000) + (4 × 10,000) + (3 × 100) + (7 × 1) هي:",
            "options": [
              "5,400,307",
              "5,040,307",
              "5,430,700",
              "5,043,007"
            ],
            "correctIndex": 1,
            "hint": "الملايين=5، مئات الألوف=0، عشرات الألوف=4، الألوف=0، المئات=3، العشرات=0، الآحاد=7.",
            "explanation": "بوضع أصفار في الخانات غير الموجودة: 5,040,307."
          },
          {
            "id": "fp-3-2-ar",
            "question": "الصيغة الممتدة للعدد 3,205,040 هي:",
            "options": [
              "3,000,000 + 200,000 + 5,000 + 40",
              "3,000,000 + 20,000 + 5,000 + 40",
              "3,000,000 + 200,000 + 50,000 + 400",
              "3,000,000 + 2,000 + 500 + 40"
            ],
            "correctIndex": 0,
            "hint": "اكتب قيمة كل رقم غير صفري مفصولاً بعلامة +.",
            "explanation": "3,000,000 + 200,000 + 5,000 + 40."
          },
          {
            "id": "fp-3-3-ar",
            "question": "العدد سبعة ملايين ومائتان وخمسون ألفاً وأربعة عشر بالصيغة القياسية هو:",
            "options": [
              "7,250,140",
              "7,250,014",
              "7,025,014",
              "72,500,014"
            ],
            "correctIndex": 1,
            "hint": "في عائلة الوحدات، 14 تكتب 014 (صفر في المئات).",
            "explanation": "7,250,014."
          },
          {
            "id": "fp-3-4-ar",
            "question": "4,800,000 = ___ ألفاً:",
            "options": [
              "48",
              "480",
              "4,800",
              "48,000"
            ],
            "correctIndex": 2,
            "hint": "اقسم على 1,000 (احذف ثلاثة أصفار).",
            "explanation": "4,800,000 ÷ 1,000 = 4,800 ألف."
          },
          {
            "id": "fp-3-5-ar",
            "question": "تحليل العدد 45,600 بالصيغة التحليلية (صيغة الضرب) هو:",
            "options": [
              "(4 × 10,000) + (5 × 1,000) + (6 × 100)",
              "(4 × 1,000) + (5 × 100) + (6 × 10)",
              "(4 × 100,000) + (5 × 10,000) + (6 × 1,000)",
              "40,000 + 5,000 + 600"
            ],
            "correctIndex": 0,
            "hint": "ضرب كل رقم في قيمة خانته المكانية.",
            "explanation": "(4 × 10,000) + (5 × 1,000) + (6 × 100)."
          },
          {
            "id": "fp-3-6-ar",
            "question": "أي مما يلي يمثل الصيغة اللفظية المختصرة للعدد 65,400,000؟",
            "options": [
              "65 مليوناً و 400 ألف",
              "خمسة وستون مليوناً وأربعمائة ألف",
              "60,000,000 + 5,000,000 + 400,000",
              "654 مائة ألف"
            ],
            "correctIndex": 0,
            "hint": "الصيغة اللفظية المختصرة تكتب الأرقام بالأعداد وأسماء العائلات بالكلمات.",
            "explanation": "65 مليوناً و 400 ألف."
          },
          {
            "id": "fp-3-7-ar",
            "question": "90 مائة تساوي:",
            "options": [
              "900",
              "9,000",
              "90,000",
              "90"
            ],
            "correctIndex": 1,
            "hint": "اضرب 90 في 100.",
            "explanation": "90 × 100 = 9,000."
          },
          {
            "id": "fp-3-8-ar",
            "question": "تكوين العدد: 6 ملايين + 8 آلاف + 3 عشرات + 5 آحاد يعطي:",
            "options": [
              "6,008,035",
              "6,800,035",
              "6,080,350",
              "6,008,350"
            ],
            "correctIndex": 0,
            "hint": "الملايين=6، الألوف=008، الوحدات=035.",
            "explanation": "6,008,035."
          },
          {
            "id": "fp-3-9-ar",
            "question": "الصيغة اللفظية للعدد 1,000,000,000 هي:",
            "options": [
              "مليون",
              "ألف",
              "مليار (واحد مليار)",
              "عشرة ملايين"
            ],
            "correctIndex": 2,
            "hint": "واحد وأمامه 9 أصفار.",
            "explanation": "مليار."
          },
          {
            "id": "fp-3-10-ar",
            "question": "في العدد 8,070,500 الصيغة الممتدة الصحيحة هي:",
            "options": [
              "8,000,000 + 70,000 + 500",
              "8,000,000 + 700,000 + 500",
              "8,000,000 + 7,000 + 500",
              "800,000 + 70,000 + 500"
            ],
            "correctIndex": 0,
            "hint": "الأصفار لا تكتب في الصيغة الممتدة.",
            "explanation": "8,000,000 + 70,000 + 500."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "اختبار الدرسين 3 و 4 (صيغ الأعداد وتكوينها وتحليلها)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-3-1-ar",
            "question": "الصيغة القياسية للعدد: 700,000 + 50,000 + 300 + 9 هي: [امتحان القاهرة 2024]",
            "options": [
              "750,309",
              "753,009",
              "705,309",
              "750,039"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "700,000 + 50,000 = 750,000، والمئات 3 والآحاد 9: 750,309."
          },
          {
            "id": "qz-3-2-ar",
            "question": "5 ملايين + 40 ألفاً + 6 = ___ [امتحان الجيزة 2024]",
            "options": [
              "5,400,006",
              "5,040,006",
              "5,040,600",
              "50,400,006"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "5 في الملايين، 040 في الألوف، 006 في الوحدات -> 5,040,006."
          },
          {
            "id": "qz-3-3-ar",
            "question": "الصيغة القياسية لـ (3 × 1,000,000) + (5 × 1,000) + (2 × 10) هي: [امتحان الإسكندرية 2024]",
            "options": [
              "3,500,020",
              "3,005,020",
              "3,050,020",
              "3,520,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 في الملايين، 5 في الألوف، 2 في العشرات: 3,005,020."
          },
          {
            "id": "qz-3-4-ar",
            "question": "250 عشرة = ___ [امتحان المنوفية 2024]",
            "options": [
              "25",
              "2,500",
              "25,000",
              "250"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "250 × 10 = 2,500."
          },
          {
            "id": "qz-3-5-ar",
            "question": "أي مما يلي يمثل العدد 17 مليوناً و 400 ألف بالصيغة الممتدة؟ [امتحان القليوبية 2024]",
            "options": [
              "10,000,000 + 7,000,000 + 400,000",
              "17,000,000 + 4,000",
              "10,000,000 + 700,000 + 40,000",
              "1,000,000 + 7,000,000 + 400,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "10,000,000 + 7,000,000 + 400,000."
          },
          {
            "id": "qz-3-6-ar",
            "question": "العدد 'ملياران وخمسمائة مليون' يكتب بالصيغة القياسية: [امتحان الدقهلية 2024]",
            "options": [
              "2,050,000,000",
              "2,500,000,000",
              "2,500,000",
              "25,000,000,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 في خانة المليارات و 500 في الملايين: 2,500,000,000."
          },
          {
            "id": "qz-3-7-ar",
            "question": "3,600,000 = ___ مائة: [امتحان الإسماعيلية 2024]",
            "options": [
              "360",
              "3,600",
              "36,000",
              "360,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3,600,000 ÷ 100 = 36,000."
          },
          {
            "id": "qz-3-8-ar",
            "question": "الصيغة اللفظية للعدد 9,000,090 هي: [امتحان السويس 2024]",
            "options": [
              "تسعة ملايين وتسعون",
              "تسعة ملايين وتسعمائة",
              "تسعة ملايين وتسعة آلاف",
              "تسعمائة ألف وتسعون"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "تسعة ملايين وتسعون."
          },
          {
            "id": "qz-3-9-ar",
            "question": "العدد الذي يساوي (4 × 100,000) + (9 × 100) هو: [امتحان الفيوم 2024]",
            "options": [
              "400,900",
              "409,000",
              "490,000",
              "40,900"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "400,000 + 900 = 400,900."
          },
          {
            "id": "qz-3-10-ar",
            "question": "تفكيك العدد 6,402,015 حسب العائلات (الوحدات): [امتحان بني سويف 2024]",
            "options": [
              "6 ملايين و 402 ألف و 15",
              "60 مليوناً و 402 ألف و 15",
              "6 ملايين و 42 ألفاً و 15",
              "6 ملايين و 402 مائة و 15"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6 ملايين، 402 ألف، 15."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l5-6",
      "number": "الدرسان 5 و 6",
      "title": "مقارنة الأعداد الكبيرة في صيغ مختلفة",
      "subtitle": "استخدام علامات (> ، < ، =) ومقارنة الصيغ القياسية والممتدة واللفظية",
      "concept": "المفهوم الثاني: استخدام مفهوم القيمة المكانية",
      "parts": [
        {
          "id": "part-5-1",
          "title": "الجزء 1: القاعدتان الذهبيتان لمقارنة الأعداد الكبيرة",
          "image": "assets/img/selah_comparing_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                لمقارنة أي عددين كبيرين، نتبع <strong>القاعدتين الذهبيتين</strong>:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <div class=\"flex items-center justify-end gap-2 mb-2\">\n                                        <h4 class=\"font-bold text-indigo-900 text-base\">القاعدة 1: عَدّ الأرقام</h4>\n                                        <span class=\"w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs\">1</span>\n                                    </div>\n                                    <p class=\"text-xs text-indigo-800\">العدد الذي يحتوي على <strong>عدد أرقام أكثر</strong> هو دائماً العدد الأكبر!</p>\n                                    <div class=\"bg-white p-2.5 rounded-lg border text-center font-mono text-sm font-bold text-indigo-700 mt-2\">\n                                        1,024,500 (7 أرقام) > 984,320 (6 أرقام)\n                                    </div>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <div class=\"flex items-center justify-end gap-2 mb-2\">\n                                        <h4 class=\"font-bold text-emerald-900 text-base\">القاعدة 2: المقارنة من اليسار</h4>\n                                        <span class=\"w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs\">2</span>\n                                    </div>\n                                    <p class=\"text-xs text-emerald-800\">إذا تساوى عدد الأرقام في العددين، نبدأ بالمقارنة من خانة <strong>أعلى قيمة مكانية (أقصى اليسار)</strong>.</p>\n                                    <div class=\"bg-white p-2.5 rounded-lg border text-center font-mono text-sm font-bold text-emerald-700 mt-2\">\n                                        5,482,100 < 5,491,000 (لأن 8 < 9 في عشرات الألوف)\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: مقارنة الأعداد (سلاح التلميذ ص 31)",
            "problem": "قارن باستخدام (> ، < ، =): (1) 8,421,900 [ ? ] 8,423,100 ، (2) 1,000,000,000 [ ? ] 999,999,999",
            "steps": [
              {
                "item": "المسألة 1",
                "explanation": "العددان 7 أرقام. بالمقارنة من اليسار: 8=8، 4=4، 2=2، لكن 1 < 3 في خانة الألوف. إذن: 8,421,900 < 8,423,100."
              },
              {
                "item": "المسألة 2",
                "explanation": "المليار 10 أرقام بينما 999,999,999 تسعة أرقام فقط. 10 أرقام > 9 أرقام. إذن: 1,000,000,000 > 999,999,999."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-comp-1",
              "question": "قارن: 4,520,314 [ ? ] 4,520,341",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 1,
              "explanation": "في خانة العشرات: 1 < 4، إذن: 4,520,314 < 4,520,341."
            }
          ]
        },
        {
          "id": "part-5-2",
          "title": "الجزء 2: مقارنة الأعداد في صيغ مختلفة",
          "image": "assets/img/moasser_comparing_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                عندما يُعطى العددان في صيغ مختلفة (مثل الصيغة الممتدة والصيغة اللفظية)، \n                                <span class=\"font-bold text-indigo-700\">حوّل كِلا العددين إلى الصيغة القياسية أولاً</span>، ثم قارن بينهما بسهولة!\n                            </p>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: صيغ مختلفة (سلاح التلميذ ص 33)",
            "problem": "قارن: 4 ملايين و 500 ألف [ ? ] 4,000,000 + 50,000",
            "steps": [
              {
                "item": "الطرف الأيمن",
                "explanation": "4 ملايين و 500 ألف = 4,500,000"
              },
              {
                "item": "الطرف الأيسر",
                "explanation": "4,000,000 + 50,000 = 4,050,000"
              },
              {
                "item": "المقارنة",
                "explanation": "4,500,000 > 4,050,000"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-comp-2",
              "question": "قارن: 5 مليارات [ ? ] 5,000,000,000",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 2,
              "explanation": "5 مليارات = 5,000,000,000. القيمتان متساويتان (=)."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرسان 5 و 6",
        "description": "مارس المقارنة بين الأعداد الكبيرة في مختلف الصيغ والأنماط.",
        "questions": [
          {
            "id": "fp-5-1-ar",
            "question": "قارن: 34,600,719 ___ 234,060,719",
            "options": [
              "<",
              ">",
              "=",
              "لا يمكن المقارنة"
            ],
            "correctIndex": 0,
            "hint": "عد الأرقام أولاً! العدد الأول مكون من 8 أرقام والثاني من 9 أرقام.",
            "explanation": "العدد ذو الأرقام الأقل أصغر دائماً. 8 أرقام < 9 أرقام."
          },
          {
            "id": "fp-5-2-ar",
            "question": "قارن: 8,421,090 ___ 8,421,900",
            "options": [
              ">",
              "<",
              "=",
              "≈"
            ],
            "correctIndex": 1,
            "hint": "كلاهما من 7 أرقام. قارن من اليسار: 8=8، 4=4، 2=2، 1=1، وفي المئات 0 < 9.",
            "explanation": "0 مئات < 9 مئات، إذن 8,421,090 < 8,421,900."
          },
          {
            "id": "fp-5-3-ar",
            "question": "قارن: (5 × 1,000,000) + (3 × 1,000) ___ 5,003,000",
            "options": [
              "<",
              ">",
              "=",
              "≠"
            ],
            "correctIndex": 2,
            "hint": "حول إلى الصيغة القياسية: 5,000,000 + 3,000 = 5,003,000.",
            "explanation": "الطرفان متساويان تماماً (=)."
          },
          {
            "id": "fp-5-4-ar",
            "question": "قارن: 7 ملايين ___ 7,000 مائة",
            "options": [
              ">",
              "<",
              "=",
              "لا شيء مما سبق"
            ],
            "correctIndex": 0,
            "hint": "7,000 مائة = 7,000 × 100 = 700,000. قارن 7,000,000 بـ 700,000.",
            "explanation": "7,000,000 > 700,000."
          },
          {
            "id": "fp-5-5-ar",
            "question": "أي العبارات الآتية خاطئة؟",
            "options": [
              "45,000 < 54,000",
              "1,000,000 > 999,999",
              "500 عشرة = 5,000",
              "8,020,000 > 8,200,000"
            ],
            "correctIndex": 3,
            "hint": "قارن 8,020,000 مع 8,200,000: في خانة مئات الألوف 0 < 2.",
            "explanation": "8,020,000 أصغر من 8,200,000، لذا هذه العبارة خاطئة."
          },
          {
            "id": "fp-5-6-ar",
            "question": "أي الأعداد الآتية أكبر من 6,540,200؟",
            "options": [
              "6,540,199",
              "6,539,999",
              "6,541,000",
              "6,500,000"
            ],
            "correctIndex": 2,
            "hint": "انظر إلى خانة الألوف: 41 ألفاً أكبر من 40 ألفاً.",
            "explanation": "6,541,000 > 6,540,200."
          },
          {
            "id": "fp-5-7-ar",
            "question": "قارن: 1 مليار ___ 999,999,999",
            "options": [
              ">",
              "<",
              "=",
              "≈"
            ],
            "correctIndex": 0,
            "hint": "المليار يتكون من 10 أرقام، بينما 999,999,999 يتكون من 9 أرقام.",
            "explanation": "10 أرقام > 9 أرقام. 1,000,000,000 > 999,999,999."
          },
          {
            "id": "fp-5-8-ar",
            "question": "قارن: 300 ألف ___ 3 ملايين",
            "options": [
              "<",
              ">",
              "=",
              "≠"
            ],
            "correctIndex": 0,
            "hint": "300 ألف = 300,000 (6 أرقام)، بينما 3 ملايين = 3,000,000 (7 أرقام).",
            "explanation": "300,000 < 3,000,000."
          },
          {
            "id": "fp-5-9-ar",
            "question": "الرمز المناسب لمقارنة: 9,870,450 ___ 9,870,540 هو:",
            "options": [
              "<",
              ">",
              "=",
              "≥"
            ],
            "correctIndex": 0,
            "hint": "في خانة المئات: 4 < 5.",
            "explanation": "450 < 540، إذن الرمز < صحيح."
          },
          {
            "id": "fp-5-10-ar",
            "question": "قارن: 40,000 + 8,000 + 50 ___ 48,500",
            "options": [
              "<",
              ">",
              "=",
              "لا شيء"
            ],
            "correctIndex": 0,
            "hint": "الطرف الأيمن 48,050. قارن 48,050 مع 48,500.",
            "explanation": "48,050 < 48,500."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "اختبار الدرسين 5 و 6 (مقارنة الأعداد الكبيرة)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-5-1-ar",
            "question": "أي من المقارنات الآتية صحيحة؟ [امتحان القاهرة 2024]",
            "options": [
              "6,750,000 > 6,755,000",
              "4,320,000 < 4,319,999",
              "9,000,000 = 9 ملايين",
              "500,000 > 1,000,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "9,000,000 مطابقة تماماً لـ 9 ملايين."
          },
          {
            "id": "qz-5-2-ar",
            "question": "قارن: 5 مليارات ___ 5,000,000,000 [امتحان الجيزة 2024]",
            "options": [
              "=",
              "<",
              ">",
              "≈"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5 مليارات بالصيغة القياسية هي 5,000,000,000."
          },
          {
            "id": "qz-5-3-ar",
            "question": "أي الأعداد الآتية يقع تماماً بين 450,200 و 450,300؟ [امتحان الإسكندرية 2024]",
            "options": [
              "450,199",
              "450,250",
              "450,305",
              "450,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "450,250 يقع بين 450,200 و 450,300."
          },
          {
            "id": "qz-5-4-ar",
            "question": "قارن: (8 × 100,000) + (4 × 1,000) ___ 840,000 [امتحان القليوبية 2024]",
            "options": [
              "<",
              ">",
              "=",
              "لا شيء"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "800,000 + 4,000 = 804,000. 804,000 < 840,000."
          },
          {
            "id": "qz-5-5-ar",
            "question": "أصغر عدد بين الأعداد الآتية هو: [امتحان الدقهلية 2024]",
            "options": [
              "3,450,000",
              "3,405,000",
              "3,045,000",
              "3,540,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "في خانة مئات الألوف: 0 في 3,045,000 هو الأصغر."
          },
          {
            "id": "qz-5-6-ar",
            "question": "أكبر عدد بين الأعداد الآتية هو: [امتحان الغربية 2024]",
            "options": [
              "8,900,123",
              "8,901,000",
              "8,899,999",
              "8,910,000"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "في خانة عشرات الألوف: 8,910,000 لديه 1 وهو الأكبر."
          },
          {
            "id": "qz-5-7-ar",
            "question": "قارن: 80 مليوناً ___ 800 مائة ألف [امتحان الشرقية 2024]",
            "options": [
              "=",
              ">",
              "<",
              "≠"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "800 مائة ألف = 800 × 100,000 = 80,000,000 = 80 مليوناً. متساويان."
          },
          {
            "id": "qz-5-8-ar",
            "question": "أي قيمة تجعل المقارنة صحيحة: 742,000 > ___؟ [امتحان بورسعيد 2024]",
            "options": [
              "742,500",
              "741,999",
              "743,000",
              "750,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "742,000 > 741,999 عبارة صحيحة."
          },
          {
            "id": "qz-5-9-ar",
            "question": "قارن: 6 ملايين و 40 ألفاً ___ 6,400,000 [امتحان الإسماعيلية 2024]",
            "options": [
              "<",
              ">",
              "=",
              "≈"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6,040,000 < 6,400,000."
          },
          {
            "id": "qz-5-10-ar",
            "question": "كم عدد الأرقام في 72,000,000 مقارنة بـ 8,000,000؟ [امتحان السويس 2024]",
            "options": [
              "8 أرقام مقابل 7 أرقام (إذن 72,000,000 أكبر)",
              "كلاهما 7 أرقام",
              "8,000,000 أكبر",
              "لا يمكن التحديد"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "العدد 72,000,000 يتكون من 8 أرقام بينما 8,000,000 يتكون من 7 أرقام."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l7",
      "number": "الدرس 7",
      "title": "ترتيب الأعداد تنازلياً وتصاعدياً",
      "subtitle": "الترتيب التصاعدي والتنازلي وتطبيقات إحصاءات سكان المحافظات المصرية",
      "concept": "المفهوم الثاني: استخدام مفهوم القيمة المكانية",
      "parts": [
        {
          "id": "part-7-1",
          "title": "الجزء 1: استراتيجيات الترتيب التصاعدي والتنازلي",
          "image": "assets/img/moasser_ordering_numbers.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                ترتيب الأعداد هو امتداد طبيعي للمقارنة:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-1\">🌱 الترتيب التصاعدي</h4>\n                                    <p class=\"text-xs text-emerald-800 mb-2\">الترتيب من <strong>الأصغر إلى الأكبر</strong> (مثل صعود السلم).</p>\n                                    <div class=\"bg-white p-2 rounded border text-center font-mono font-bold text-emerald-700 text-xs\">\n                                        12,000 < 15,400 < 18,900 < 25,000\n                                    </div>\n                                </div>\n                                <div class=\"bg-blue-50 border-2 border-blue-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-blue-900 text-base mb-1\">🌊 الترتيب التنازلي</h4>\n                                    <p class=\"text-xs text-blue-800 mb-2\">الترتيب من <strong>الأكبر إلى الأصغر</strong> (مثل النزول من السلم).</p>\n                                    <div class=\"bg-white p-2 rounded border text-center font-mono font-bold text-blue-700 text-xs\">\n                                        25,000 > 18,900 > 15,400 > 12,000\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: ترتيب الأعداد (سلاح التلميذ ص 36)",
            "problem": "رتب تصاعدياً: [ 3,452,100 ؛ 3,542,000 ؛ 3,425,999 ؛ 3,452,099 ]",
            "steps": [
              {
                "item": "الخطوة 1",
                "explanation": "كل الأعداد مكونة من 7 أرقام وتبدأ بـ 3 ملايين."
              },
              {
                "item": "الخطوة 2",
                "explanation": "بالمقارنة: 3,425,999 هو الأصغر لوجود 2 في عشرات الألوف."
              },
              {
                "item": "الخطوة 3",
                "explanation": "ثم 3,452,099 أصغر من 3,452,100 لوجود 0 في المئات."
              },
              {
                "item": "الخطوة 4",
                "explanation": "3,542,000 هو الأكبر لوجود 5 في مئات الألوف."
              },
              {
                "item": "الترتيب النهائي",
                "explanation": "3,425,999 < 3,452,099 < 3,452,100 < 3,542,000"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-order-1",
              "question": "رتب تنازلياً: [ 75,400 ؛ 75,040 ؛ 74,500 ]",
              "options": [
                "75,400 > 75,040 > 74,500",
                "74,500 > 75,040 > 75,400",
                "75,040 > 75,400 > 74,500"
              ],
              "correctIndex": 0,
              "explanation": "الترتيب التنازلي من الأكبر للأصغر: 75,400 > 75,040 > 74,500."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 7",
        "description": "تدرب على ترتيب الأعداد الكبيرة تصاعدياً وتنازلياً.",
        "questions": [
          {
            "id": "fp-7-1-ar",
            "question": "ماذا يعني 'الترتيب التصاعدي' للأعداد؟",
            "options": [
              "الترتيب من الأصغر إلى الأكبر",
              "الترتيب من الأكبر إلى الأصغر",
              "الترتيب حسب عدد الحروف",
              "ترتيب عشوائي"
            ],
            "correctIndex": 0,
            "hint": "تخيل أنك تصعد سلماً: تبدأ من الدرجة الصغرى نحو الدرجة الكبرى.",
            "explanation": "الترتيب التصاعدي يعني من الأصغر إلى الأكبر."
          },
          {
            "id": "fp-7-2-ar",
            "question": "ماذا يعني 'الترتيب التنازلي' للأعداد؟",
            "options": [
              "الترتيب من الأكبر إلى الأصغر",
              "الترتيب من الأصغر إلى الأكبر",
              "تقريب الأعداد",
              "ضرب الأعداد في 10"
            ],
            "correctIndex": 0,
            "hint": "تخيل أنك تنزل من قمة الجبل: تبدأ من الأعلى (الأكبر) نحو الأسفل (الأصغر).",
            "explanation": "الترتيب التنازلي يعني من الأكبر إلى الأصغر."
          },
          {
            "id": "fp-7-3-ar",
            "question": "رتب تصاعدياً: [ 450,000 ، 54,000 ، 405,000 ]",
            "options": [
              "54,000 ، 405,000 ، 450,000",
              "450,000 ، 405,000 ، 54,000",
              "405,000 ، 54,000 ، 450,000",
              "54,000 ، 450,000 ، 405,000"
            ],
            "correctIndex": 0,
            "hint": "54,000 مكون من 5 أرقام (الأصغر). ثم 405,000 < 450,000.",
            "explanation": "54,000 < 405,000 < 450,000."
          },
          {
            "id": "fp-7-4-ar",
            "question": "رتب تنازلياً: [ 1,200,000 ، 950,000 ، 1,020,000 ]",
            "options": [
              "1,200,000 ، 1,020,000 ، 950,000",
              "950,000 ، 1,020,000 ، 1,200,000",
              "1,020,000 ، 1,200,000 ، 950,000",
              "1,200,000 ، 950,000 ، 1,020,000"
            ],
            "correctIndex": 0,
            "hint": "التنازلي من الأكبر إلى الأصغر. 1,200,000 هو الأكبر و 950,000 هو الأصغر.",
            "explanation": "1,200,000 > 1,020,000 > 950,000."
          },
          {
            "id": "fp-7-5-ar",
            "question": "قبل ترتيب أعداد مكتوبة بصيغ مختلفة (لفظية، ممتدة، قياسية)، ما أفضل خطوة أولى؟",
            "options": [
              "تحويل جميع الأعداد إلى الصيغة القياسية أولاً",
              "عد الكلمات في كل صيغة",
              "تقريب الأعداد",
              "التخمين السريع"
            ],
            "correctIndex": 0,
            "hint": "القاعدة الذهبية: حول جميع الأعداد إلى الصيغة القياسية (بالأرقام) ليسهل عد أرقامها والمقارنة.",
            "explanation": "القاعدة الذهبية: نحول جميع الأعداد إلى الصيغة القياسية أولاً."
          },
          {
            "id": "fp-7-6-ar",
            "question": "أي المجموعات الآتية مرتبة ترتيباً تصاعدياً صحيحاً؟",
            "options": [
              "2,100,000 ؛ 2,350,000 ؛ 3,000,000",
              "3,000,000 ؛ 2,350,000 ؛ 2,100,000",
              "2,350,000 ؛ 2,100,000 ؛ 3,000,000",
              "3,000,000 ؛ 2,100,000 ؛ 2,350,000"
            ],
            "correctIndex": 0,
            "hint": "التصاعدي يبدأ بالأصغر ويزداد تدريجياً.",
            "explanation": "2,100,000 < 2,350,000 < 3,000,000."
          },
          {
            "id": "fp-7-7-ar",
            "question": "أي المجموعات الآتية مرتبة ترتيباً تنازلياً صحيحاً؟",
            "options": [
              "8,500,000 ؛ 8,450,000 ؛ 8,400,000",
              "8,400,000 ؛ 8,450,000 ؛ 8,500,000",
              "8,450,000 ؛ 8,500,000 ؛ 8,400,000",
              "8,400,000 ؛ 8,500,000 ؛ 8,450,000"
            ],
            "correctIndex": 0,
            "hint": "التنازلي يبدأ بالأكبر ويتناقص تدريجياً.",
            "explanation": "8,500,000 > 8,450,000 > 8,400,000."
          },
          {
            "id": "fp-7-8-ar",
            "question": "رتب سكان المدن تصاعدياً: مدينة (أ) 1,450,000 ، مدينة (ب) 980,000 ، مدينة (ج) 2,100,000:",
            "options": [
              "مدينة (ب) ، مدينة (أ) ، مدينة (ج)",
              "مدينة (ج) ، مدينة (أ) ، مدينة (ب)",
              "مدينة (أ) ، مدينة (ب) ، مدينة (ج)",
              "مدينة (ب) ، مدينة (ج) ، مدينة (أ)"
            ],
            "correctIndex": 0,
            "hint": "980,000 (6 أرقام) أصغر، ثم 1,450,000 ثم 2,100,000.",
            "explanation": "الترتيب: ب ، أ ، ج."
          },
          {
            "id": "fp-7-9-ar",
            "question": "أي الأعداد يوضع في الفراغ للترتيب التصاعدي: 4,200,000 ؛ ___ ؛ 4,500,000؟",
            "options": [
              "4,150,000",
              "4,350,000",
              "4,550,000",
              "4,600,000"
            ],
            "correctIndex": 1,
            "hint": "ابحث عن عدد يقع بين 4,200,000 و 4,500,000.",
            "explanation": "4,350,000 يقع بينهما."
          },
          {
            "id": "fp-7-10-ar",
            "question": "أي الأعداد يوضع في الفراغ للترتيب التنازلي: 9,000,000 ؛ ___ ؛ 8,000,000؟",
            "options": [
              "9,500,000",
              "8,500,000",
              "7,900,000",
              "7,500,000"
            ],
            "correctIndex": 1,
            "hint": "العدد يجب أن يكون أصغر من 9 ملايين وأكبر من 8 ملايين.",
            "explanation": "8,500,000 يقع بين 9 ملايين و 8 ملايين."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 7 (ترتيب الأعداد تنازلياً وتصاعدياً)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-7-1-ar",
            "question": "أي مما يلي مرتب ترتيباً تصاعدياً؟ [امتحان القاهرة 2024]",
            "options": [
              "534,210 ؛ 543,210 ؛ 553,210",
              "553,210 ؛ 543,210 ؛ 534,210",
              "543,210 ؛ 534,210 ؛ 553,210",
              "534,210 ؛ 553,210 ؛ 543,210"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "534,210 < 543,210 < 553,210."
          },
          {
            "id": "qz-7-2-ar",
            "question": "رتب تنازلياً: 8 ملايين ، 800 ألف ، 80 ألفاً: [امتحان الجيزة 2024]",
            "options": [
              "8,000,000 ؛ 800,000 ؛ 80,000",
              "80,000 ؛ 800,000 ؛ 8,000,000",
              "800,000 ؛ 8,000,000 ؛ 80,000",
              "8,000,000 ؛ 80,000 ؛ 800,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "التنازلي من الأكبر إلى الأصغر: 8,000,000 > 800,000 > 80,000."
          },
          {
            "id": "qz-7-3-ar",
            "question": "أصغر عدد في المجموعة: [ 7,040,000 ، 7,400,000 ، 7,004,000 ، 7,404,000 ] هو: [امتحان الإسكندرية 2024]",
            "options": [
              "7,004,000",
              "7,040,000",
              "7,400,000",
              "7,404,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "7,004,000 فيه 0 في مئات الألوف و 4 في الآحاد."
          },
          {
            "id": "qz-7-4-ar",
            "question": "أكبر عدد في المجموعة: [ 5,230,100 ، 5,320,100 ، 5,203,100 ] هو: [امتحان القليوبية 2024]",
            "options": [
              "5,320,100",
              "5,230,100",
              "5,203,100",
              "جميعها متساوية"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,320,100 يحتوي على 3 في خانة مئات الألوف."
          },
          {
            "id": "qz-7-5-ar",
            "question": "رتب تصاعدياً: [ 1 مليار ، 900 مليون ، 950 مليون ]: [امتحان الدقهلية 2024]",
            "options": [
              "900 مليون ، 950 مليون ، 1 مليار",
              "1 مليار ، 950 مليون ، 900 مليون",
              "950 مليون ، 900 مليون ، 1 مليار",
              "900 مليون ، 1 مليار ، 950 مليون"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "900,000,000 < 950,000,000 < 1,000,000,000."
          },
          {
            "id": "qz-7-6-ar",
            "question": "إذا رتبنا 4 أعداد تنازلياً، فإن العدد الأول يجب أن يكون: [امتحان الشرقية 2024]",
            "options": [
              "العدد الأكبر",
              "العدد الأصغر",
              "الصفر",
              "أي عدد"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الترتيب التنازلي يبدأ دائماً بالعدد الأكبر."
          },
          {
            "id": "qz-7-7-ar",
            "question": "إذا رتبنا 4 أعداد تصاعدياً، فإن العدد الأخير يجب أن يكون: [امتحان المنوفية 2024]",
            "options": [
              "العدد الأكبر",
              "العدد الأصغر",
              "العدد الأوسط",
              "الصفر"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الترتيب التصاعدي ينتهي دائماً بالعدد الأكبر."
          },
          {
            "id": "qz-7-8-ar",
            "question": "رتب تنازلياً: 60,000 + 400 ، 64,000 ، 60,400: [امتحان بورسعيد 2024]",
            "options": [
              "64,000 ؛ 60,400",
              "60,400 ؛ 64,000",
              "60,000 ؛ 64,000",
              "لا يمكن الترتيب"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "60,000 + 400 = 60,400. فيكون 64,000 هو الأكبر ثم 60,400."
          },
          {
            "id": "qz-7-9-ar",
            "question": "رتب من الأكبر إلى الأصغر: [ 45,670 ، 45,760 ، 45,076 ]: [امتحان سوهاج 2024]",
            "options": [
              "45,760 ؛ 45,670 ؛ 45,076",
              "45,076 ؛ 45,670 ؛ 45,760",
              "45,670 ؛ 45,760 ؛ 45,076",
              "45,760 ؛ 45,076 ؛ 45,670"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "45,760 > 45,670 > 45,076."
          },
          {
            "id": "qz-7-10-ar",
            "question": "ما هو العدد الثالث في الترتيب التصاعدي للأعداد: [ 500,000 ، 120,000 ، 750,000 ، 300,000 ]؟ [امتحان أسيوط 2024]",
            "options": [
              "500,000",
              "300,000",
              "750,000",
              "120,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الترتيب التصاعدي: 120,000 (الأول)، 300,000 (الثاني)، 500,000 (الثالث)، 750,000 (الرابع)."
          }
        ],
        "totalQuestions": 10
      }
    },
    {
      "id": "u1-l8",
      "number": "الدرس 8",
      "title": "قواعد التقريب واستراتيجية نقطة المنتصف",
      "subtitle": "استراتيجية خط الأعداد، الأرقام البخيلة والكريمة، والتقريب لأقرب 10، 100، 1000، 10000، 100000، ومليون",
      "concept": "المفهوم الثاني: استخدام مفهوم القيمة المكانية",
      "parts": [
        {
          "id": "part-8-1",
          "title": "الجزء 1: استراتيجية نقطة المنتصف (Midpoint Strategy)",
          "image": "assets/img/selah_rounding_midpoint.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                <strong>التقريب:</strong> هو استبدال العدد بعدد آخر قريب منه وأسهل في الحساب.\n                            </p>\n                            <div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm text-right\">\n                                <h4 class=\"font-bold text-indigo-900 text-base mb-2\">📍 خطوات استراتيجية نقطة المنتصف:</h4>\n                                <ol class=\"list-decimal list-inside text-xs text-indigo-800 space-y-1.5\">\n                                    <li>نحدد العددين المرجعيين (الحد الأدنى والحد الأعلى) على خط الأعداد الرأسي.</li>\n                                    <li>نحدد <strong>نقطة المنتصف</strong> الواقعة تماماً في منتصف المسافة.</li>\n                                    <li>نحدد موضع العدد المطلوب تقريبه:\n                                        <ul class=\"list-disc list-inside mr-4 mt-1 text-gray-700\">\n                                            <li>إذا كان العدد <strong>عند نقطة المنتصف أو أعلاها</strong>، يُقرّب للأعلى (للحد الأعلى).</li>\n                                            <li>إذا كان العدد <strong>أسفل نقطة المنتصف</strong>، يُقرّب للأسفل (للحد الأدنى).</li>\n                                        </ul>\n                                    </li>\n                                </ol>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: نقطة المنتصف (سلاح التلميذ ص 41)",
            "problem": "قرب العدد 6,700 لأقرب ألف باستخدام استراتيجية نقطة المنتصف.",
            "steps": [
              {
                "item": "العددان المرجعيان",
                "explanation": "الحد الأدنى 6,000 والحد الأعلى 7,000."
              },
              {
                "item": "نقطة المنتصف",
                "explanation": "نقطة المنتصف بينهما هي 6,500."
              },
              {
                "item": "موضع العدد",
                "explanation": "العدد 6,700 يقع أعلى نقطة المنتصف 6,500."
              },
              {
                "item": "النتيجة",
                "explanation": "يُقرب العدد للأعلى ليصبح 7,000."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-round-1",
              "question": "ما نقطة المنتصف بين 40,000 و 50,000؟",
              "options": [
                "42,500",
                "45,000",
                "47,500",
                "40,500"
              ],
              "correctIndex": 1,
              "explanation": "نقطة المنتصف هي 45,000."
            }
          ]
        },
        {
          "id": "part-8-2",
          "title": "الجزء 2: قاعدة التقريب (الأرقام البخيلة والأرقام الكريمة)",
          "image": "assets/img/selah_rounding_rule.png",
          "conceptExplanation": "\n                        <div class=\"space-y-4 font-arabic text-right\">\n                            <p class=\"text-base text-gray-700 leading-relaxed\">\n                                تُصنّف الأرقام في قاعدة التقريب إلى نوعين:\n                            </p>\n                            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\">\n                                <div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-rose-900 text-base mb-1\">🍂 الأرقام البخيلة (الفقيرة)</h4>\n                                    <div class=\"font-mono font-bold text-rose-700 text-lg bg-white p-2 rounded text-center border my-2\">\n                                        0 ، 1 ، 2 ، 3 ، 4\n                                    </div>\n                                    <p class=\"text-xs text-rose-800\">لا تعطي شيئاً! يبقى رقم خانة التقريب كما هو دون زيادة.</p>\n                                </div>\n                                <div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm text-right\">\n                                    <h4 class=\"font-bold text-emerald-900 text-base mb-1\">🎁 الأرقام الكريمة (الغنية)</h4>\n                                    <div class=\"font-mono font-bold text-emerald-700 text-lg bg-white p-2 rounded text-center border my-2\">\n                                        5 ، 6 ، 7 ، 8 ، 9\n                                    </div>\n                                    <p class=\"text-xs text-emerald-800\">تُعطي 1! نضيف 1 إلى رقم خانة التقريب.</p>\n                                </div>\n                            </div>\n                            <div class=\"bg-amber-50 border-r-4 border-amber-500 p-4 rounded-l-xl text-xs text-amber-900 space-y-1\">\n                                <p class=\"font-bold text-sm\">الخطوات الأربع لتقريب أي عدد:</p>\n                                <p>1. نضع خطاً تحت الرقم في الخانة المطلوب التقريب إليها.</p>\n                                <p>2. ننظر إلى الرقم الموجود على يمينه مباشرة.</p>\n                                <p>3. إذا كان كريماً (5-9) نضيف 1 إلى الرقم المحدد، وإذا كان بخيلاً (0-4) يبقى الرقم كما هو.</p>\n                                <p>4. نحول جميع الأرقام على يمين الخانة إلى أصفار.</p>\n                            </div>\n                        </div>\n                    ",
          "workedExample": {
            "title": "مثال محلول: قواعد التقريب (سلاح التلميذ ص 43)",
            "problem": "قرب العدد 7,486,215 إلى: (1) أقرب مائة ألف ، (2) أقرب مليون.",
            "steps": [
              {
                "item": "أقرب مائة ألف",
                "explanation": "رقم مئات الألوف هو 4، على يمينه 8 (كريم) يعطيه 1 ليصبح 5 -> 7,500,000."
              },
              {
                "item": "أقرب مليون",
                "explanation": "رقم الملايين هو 7، على يمينه 4 (بخيل) لا يعطيه شيئاً فيبقى 7 -> 7,000,000."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-ar-round-2",
              "question": "قرب 53,820 لأقرب ألف:",
              "options": [
                "53,000",
                "54,000",
                "50,000",
                "53,800"
              ],
              "correctIndex": 1,
              "explanation": "رقم الألوف 3 وعلى يمينه 8 (كريم) فيصبح 4 -> 54,000."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 8",
        "description": "تدرب على التقريب لأقرب عشرة ومائة وألف وعشرات الألوف ومئات الألوف ومليون.",
        "questions": [
          {
            "id": "fp-8-1-ar",
            "question": "قرب العدد 7,682 لأقرب ألف:",
            "options": [
              "7,000",
              "8,000",
              "7,600",
              "7,700"
            ],
            "correctIndex": 1,
            "hint": "حدد خانة الآلاف (7). انظر للرقم الذي يسبقها (6). بما أن 6 رقم غني (كريم ≥ 5)، أضف 1 إلى 7.",
            "explanation": "6 رقم كريم، فتصبح الـ 7 ثمانية وتتحول باقي الأرقام لأصفار: 8,000."
          },
          {
            "id": "fp-8-2-ar",
            "question": "قرب العدد 43,219 لأقرب عشرة آلاف:",
            "options": [
              "40,000",
              "50,000",
              "43,000",
              "44,000"
            ],
            "correctIndex": 0,
            "hint": "خانة عشرات الألوف 4. الرقم الذي قبله 3 (رقم فقير/بخيل < 5). تبقى 4 كما هي.",
            "explanation": "3 بخيل، فتبقى الـ 4 كما هي: 40,000."
          },
          {
            "id": "fp-8-3-ar",
            "question": "نقطة المنتصف بين 6,000 و 7,000 هي:",
            "options": [
              "6,500",
              "6,100",
              "6,900",
              "6,250"
            ],
            "correctIndex": 0,
            "hint": "في منتصف المسافة تماماً بين 6,000 و 7,000.",
            "explanation": "6,500 هي نقطة المنتصف."
          },
          {
            "id": "fp-8-4-ar",
            "question": "باستخدام استراتيجية نقطة المنتصف، تقريب العدد 6,800 لأقرب ألف هو:",
            "options": [
              "7,000",
              "6,000",
              "6,500",
              "6,800"
            ],
            "correctIndex": 0,
            "hint": "نقطة المنتصف هي 6,500. العدد 6,800 يقع فوق نقطة المنتصف، فيقرب للحد الأعلى.",
            "explanation": "6,800 أكبر من نقطة المنتصف 6,500، فيقرب إلى 7,000."
          },
          {
            "id": "fp-8-5-ar",
            "question": "أي من الأرقام الآتية تعتبر أرقاماً فقيرة (بخيلة) لا تضيف شيئاً؟",
            "options": [
              "0, 1, 2, 3, 4",
              "5, 6, 7, 8, 9",
              "1, 3, 5, 7, 9",
              "0, 2, 4, 6, 8"
            ],
            "correctIndex": 0,
            "hint": "الأرقام الأصغر من 5.",
            "explanation": "0، 1، 2، 3، 4 أرقام بخيلة لا تزيد الخانة المقربة."
          },
          {
            "id": "fp-8-6-ar",
            "question": "أي من الأرقام الآتية تعتبر أرقاماً غنية (كريمة) تزيد الخانة +1؟",
            "options": [
              "5, 6, 7, 8, 9",
              "0, 1, 2, 3, 4",
              "0, 5",
              "1, 2, 3, 4, 5"
            ],
            "correctIndex": 0,
            "hint": "الأرقام من 5 إلى 9.",
            "explanation": "5، 6، 7، 8، 9 أرقام كريمة تضيف 1."
          },
          {
            "id": "fp-8-7-ar",
            "question": "قرب العدد 5,499,999 لأقرب مليون:",
            "options": [
              "5,000,000",
              "6,000,000",
              "5,500,000",
              "5,400,000"
            ],
            "correctIndex": 0,
            "hint": "خانة الملايين 5، يسبقها 4 في مئات الألوف (بخيل).",
            "explanation": "4 رقم بخيل، فتبقى الـ 5 كما هي: 5,000,000."
          },
          {
            "id": "fp-8-8-ar",
            "question": "قرب العدد 734,901 لأقرب مائة ألف:",
            "options": [
              "700,000",
              "800,000",
              "730,000",
              "735,000"
            ],
            "correctIndex": 0,
            "hint": "خانة مئات الألوف 7، يسبقها 3 في عشرات الألوف (بخيل).",
            "explanation": "3 بخيل، فتبقى الـ 7 كما هي: 700,000."
          },
          {
            "id": "fp-8-9-ar",
            "question": "نقطة المنتصف بين 30,000 و 40,000 هي:",
            "options": [
              "35,000",
              "30,500",
              "31,000",
              "39,000"
            ],
            "correctIndex": 0,
            "hint": "منتصف المسافة بين 30 ألفاً و 40 ألفاً.",
            "explanation": "35,000."
          },
          {
            "id": "fp-8-10-ar",
            "question": "العدد 4,750 مقرباً لأقرب مائة يساوي:",
            "options": [
              "4,800",
              "4,700",
              "5,000",
              "4,750"
            ],
            "correctIndex": 0,
            "hint": "المئات 7، تسبقها 5 في العشرات (كريم). 7 + 1 = 8.",
            "explanation": "5 رقم كريم، يقرب إلى 4,800."
          }
        ],
        "totalQuestions": 10
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 8 (قواعد التقريب ونقطة المنتصف)",
        "timeLimitMinutes": 15,
        "totalPoints": 10,
        "questions": [
          {
            "id": "qz-8-1-ar",
            "question": "قرب العدد 2,357 لأقرب ألف: [امتحان القاهرة 2024]",
            "options": [
              "2,000",
              "3,000",
              "2,400",
              "2,300"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الرقم في خانة المئات 3 (بخيل)، فتبقى 2 كما هي: 2,000."
          },
          {
            "id": "qz-8-2-ar",
            "question": "العدد 6,842 ≈ 6,800 مقرب لأقرب: [امتحان الجيزة 2024]",
            "options": [
              "مائة",
              "عشرة",
              "ألف",
              "عشرة آلاف"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "تحول الرقمان الأخيران لصفرين وثبتت خانة المئات: لأقرب مائة."
          },
          {
            "id": "qz-8-3-ar",
            "question": "قرب العدد 3,529,600 لأقرب مليون: [امتحان الإسكندرية 2024]",
            "options": [
              "4,000,000",
              "3,000,000",
              "3,500,000",
              "3,600,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "خانة الملايين 3 ويسبقها 5 في مئات الألوف (كريم): 3 + 1 = 4 ملايين."
          },
          {
            "id": "qz-8-4-ar",
            "question": "أي الأعداد الآتية يقرب إلى 2,500 لأقرب مائة؟ [امتحان القليوبية 2024]",
            "options": [
              "2,485",
              "2,560",
              "2,420",
              "2,590"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "في 2,485، الرقم 8 في العشرات كريم، فيزيد الـ 4 إلى 5: 2,500."
          },
          {
            "id": "qz-8-5-ar",
            "question": "أصغر عدد صحيح يقرب إلى 1,000 لأقرب ألف هو: [امتحان الدقهلية 2024]",
            "options": [
              "500",
              "950",
              "999",
              "1,001"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "العدد 500 يسبقه 5 في المئات (كريم) فيقرب لأعلى إلى 1,000."
          },
          {
            "id": "qz-8-6-ar",
            "question": "قرب العدد 532,876 لأقرب عشرة آلاف: [امتحان المنوفية 2024]",
            "options": [
              "530,000",
              "540,000",
              "533,000",
              "500,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "خانة عشرات الألوف 3، يسبقها 2 (بخيل): 530,000."
          },
          {
            "id": "qz-8-7-ar",
            "question": "نقطة المنتصف بين 700,000 و 800,000 هي: [امتحان الشرقية 2024]",
            "options": [
              "750,000",
              "705,000",
              "790,000",
              "725,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "750,000 هي نقطة المنتصف."
          },
          {
            "id": "qz-8-8-ar",
            "question": "قرب العدد 19,999 لأقرب ألف: [امتحان الغربية 2024]",
            "options": [
              "20,000",
              "19,000",
              "21,000",
              "19,900"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الآلاف 9 يسبقها 9 (كريم): 19 + 1 = 20 ألفاً (20,000)."
          },
          {
            "id": "qz-8-9-ar",
            "question": "أي الأعداد الآتية مقرباً لأقرب عشرة يعطي 80؟ [امتحان بورسعيد 2024]",
            "options": [
              "84",
              "86",
              "73",
              "88"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4 رقم بخيل، فيقرب 84 إلى 80."
          },
          {
            "id": "qz-8-10-ar",
            "question": "قرب العدد 9,876,543,210 لأقرب مليار: [امتحان القاهرة 2024]",
            "options": [
              "10,000,000,000",
              "9,000,000,000",
              "9,900,000,000",
              "1,000,000,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "خانة المليارات 9 ويسبقها 8 في مئات الملايين (كريم): 9 + 1 = 10 مليارات."
          }
        ],
        "totalQuestions": 10
      }
    },
{
      "id": "u2-l1",
      "number": "الدرس 1",
      "title": "خواص عملية الجمع",
      "subtitle": "خاصية الإبدال، خاصية الدمج، وخاصية العنصر المحايد الجمعي",
      "concept": "الوحدة الثانية - المفهوم الأول: استخدام إستراتيجيات عمليتي الجمع والطرح",
      "parts": [
        {
          "id": "part-u2-1-1",
          "title": "الجزء 1: خواص الجمع الثلاث",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">لعملية الجمع ثلاث خواص مهمة تساعدنا على الحساب بسرعة ودقة:</p><div class=\"grid grid-cols-1 md:grid-cols-3 gap-4 my-3\"><div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-indigo-900 text-lg mb-2\">1) خاصية الإبدال</h4><p class=\"text-xs text-indigo-700 mb-2\">عند جمع عددين بأي ترتيب، فإن ناتج الجمع لا يتغير.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-indigo-800 text-sm border border-indigo-100\" dir=\"ltr\">12 + 8 = 8 + 12 = 20</div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-lg mb-2\">2) خاصية الدمج</h4><p class=\"text-xs text-emerald-700 mb-2\">عند جمع أي 3 أعداد، فإن ناتج الجمع لا يتغير بتغيير مكان الأقواس.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-emerald-800 text-sm border border-emerald-100\" dir=\"ltr\">(10 + 8) + 5 = 10 + (8 + 5) = 23</div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-lg mb-2\">3) خاصية العنصر المحايد الجمعي</h4><p class=\"text-xs text-amber-700 mb-2\">عندما نجمع الصفر مع أي عدد، فإن ناتج الجمع يكون هو نفس العدد. العنصر المحايد الجمعي هو الصفر.</p><div class=\"bg-white rounded-lg p-2 text-center font-mono font-bold text-amber-800 text-sm border border-amber-100\" dir=\"ltr\">12 + 0 = 12</div></div></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">ابدأ دائمًا بإجراء العمليات الحسابية الموجودة داخل الأقواس أولًا.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 1 (سلاح التلميذ ص 50)",
            "problem": "أكمل بكتابة الأعداد الناقصة، ثم اكتب اسم الخاصية المستخدمة:",
            "steps": [
              {
                "item": "32 + 41 = ..... + 32",
                "explanation": "العدد الناقص 41 — اسم الخاصية: الإبدال."
              },
              {
                "item": "98 + ..... = 98",
                "explanation": "العدد الناقص 0 — اسم الخاصية: العنصر المحايد الجمعي."
              },
              {
                "item": "(6 + .....) + 24 = 6 + (16 + 24)",
                "explanation": "العدد الناقص 16 — اسم الخاصية: الدمج."
              },
              {
                "item": "22 + 0 = ..... ",
                "explanation": "الناتج 22 — اسم الخاصية: العنصر المحايد الجمعي."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-1",
              "question": "أكمل: 64 + ..... = 24 + 64",
              "options": [
                "24",
                "64",
                "0",
                "88"
              ],
              "correctIndex": 0,
              "explanation": "بخاصية الإبدال: العدد الناقص هو 24."
            },
            {
              "id": "chk-u2-1-2",
              "question": "أكمل: 35 + 0 = ..... ",
              "options": [
                "0",
                "35",
                "350",
                "305"
              ],
              "correctIndex": 1,
              "explanation": "بخاصية العنصر المحايد الجمعي: جمع الصفر لا يغيّر العدد، فالناتج 35."
            }
          ]
        },
        {
          "id": "part-u2-1-2",
          "title": "الجزء 2: استخدام الخواص لإيجاد الناتج بذكاء",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">عند استخدام خاصية الدمج ابحث دائمًا عن الأعداد <span class=\"font-bold text-indigo-700\">\"المتناغمة\"</span> التي يسهل جمعها معًا داخل الأقواس (مثل الأعداد التي ناتجها 10 أو 100) لتصل للناتج بسهولة ودقة.</p></div>",
          "workedExample": {
            "title": "مثال محلول 2 (سلاح التلميذ ص 51)",
            "problem": "باستخدام خواص عملية الجمع، أوجد الناتج مع ذكر اسم الخاصية المستخدمة:",
            "steps": [
              {
                "item": "8 + 55 + 12",
                "explanation": "= 8 + 12 + 55 (خاصية الإبدال) = (8 + 12) + 55 (خاصية الدمج) = 20 + 55 = 75"
              },
              {
                "item": "85 + 3 + 15 + 7",
                "explanation": "= 85 + 15 + 3 + 7 (خاصية الإبدال) = (85 + 15) + (3 + 7) (خاصية الدمج) = 100 + 10 = 110"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-3",
              "question": "استخدم الخواص لإيجاد ناتج: 7 + 30 + 13",
              "options": [
                "40",
                "43",
                "50",
                "53"
              ],
              "correctIndex": 2,
              "explanation": "= 7 + 13 + 30 (إبدال) = (7 + 13) + 30 (دمج) = 20 + 30 = 50"
            },
            {
              "id": "chk-u2-1-4",
              "question": "استخدم الخواص لإيجاد ناتج: 56 + 21 + 44 + 9",
              "options": [
                "120",
                "130",
                "129",
                "140"
              ],
              "correctIndex": 1,
              "explanation": "= (56 + 44) + (21 + 9) = 100 + 30 = 130"
            }
          ]
        },
        {
          "id": "part-u2-1-3",
          "title": "الجزء 3: هل تنطبق خواص الجمع على عملية الطرح؟",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-2\">❌ خواص الجمع لا تنطبق على الطرح!</h4><ul class=\"list-disc list-inside text-xs text-rose-800 space-y-2\"><li><strong>الإبدال:</strong> <span dir=\"ltr\" class=\"font-mono\">4 - 2 = 2</span> لكن <span dir=\"ltr\" class=\"font-mono\">2 - 4</span> عدد أصغر من صفر (سندرس الأعداد الأقل من صفر في السنوات القادمة) — إذن الطرح <strong>ليست إبدالية</strong>.</li><li><strong>الدمج:</strong> <span dir=\"ltr\" class=\"font-mono\">(12 - 5) - 4 = 7 - 4 = 3</span> لكن <span dir=\"ltr\" class=\"font-mono\">12 - (5 - 4) = 12 - 1 = 11</span> — إذن الطرح <strong>ليست دامجة</strong>.</li><li><strong>المحايد:</strong> <span dir=\"ltr\" class=\"font-mono\">3 - 0 = 3</span> لكن <span dir=\"ltr\" class=\"font-mono\">0 - 3</span> عدد أصغر من صفر — إذن الطرح <strong>ليس لها عنصر محايد</strong>.</li></ul></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 51)",
            "problem": "هل عملية الطرح إبدالية؟ وهل هي دامجة؟",
            "steps": [
              {
                "item": "الإبدال",
                "explanation": "نلاحظ أن: 2 - 4 ≠ 4 - 2، وبالتالي فإن عملية الطرح ليست إبدالية."
              },
              {
                "item": "الدمج",
                "explanation": "نلاحظ أن: (12 - 5) - 4 ≠ 12 - (5 - 4)، وبالتالي فإن عملية الطرح ليست دامجة."
              },
              {
                "item": "العنصر المحايد",
                "explanation": "نلاحظ أن: 3 - 0 ≠ 0 - 3، وبالتالي فإن عملية الطرح ليس لها عنصر محايد."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-1-5",
              "question": "أي خاصية من خواص الجمع لا تنطبق على عملية الطرح؟",
              "options": [
                "الإبدال فقط",
                "الدمج فقط",
                "العنصر المحايد فقط",
                "كل الخواص الثلاث"
              ],
              "correctIndex": 3,
              "explanation": "خواص الجمع الثلاث (الإبدال والدمج والعنصر المحايد) لا تنطبق على عملية الطرح."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 1 (خواص عملية الجمع)",
        "description": "تدريبات على خواص الجمع — من تدريبات سلاح التلميذ على الدرس 1.",
        "questions": [
          {
            "id": "fp-u2-1-1",
            "question": "العنصر المحايد الجمعي هو ..... ",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "correctIndex": 0,
            "explanation": "العنصر المحايد الجمعي هو الصفر."
          },
          {
            "id": "fp-u2-1-2",
            "question": "79 + 16 = 16 + 79 تُسمّى خاصية ..... ",
            "options": [
              "الدمج",
              "الإبدال",
              "العنصر المحايد الجمعي",
              "غير ذلك"
            ],
            "correctIndex": 1,
            "explanation": "تبادل مكان العددين = خاصية الإبدال."
          },
          {
            "id": "fp-u2-1-3",
            "question": "5 + (45 + 10) = (5 + 45) + 10 تُسمّى خاصية ..... ",
            "options": [
              "الدمج",
              "الإبدال",
              "العنصر المحايد الجمعي",
              "غير ذلك"
            ],
            "correctIndex": 0,
            "explanation": "تغيير مكان الأقواس = خاصية الدمج."
          },
          {
            "id": "fp-u2-1-4",
            "question": "34 + 66 = ..... + 34",
            "options": [
              "66",
              "43",
              "34",
              "32"
            ],
            "correctIndex": 0,
            "explanation": "بخاصية الإبدال: العدد الناقص 66."
          },
          {
            "id": "fp-u2-1-5",
            "question": "(9 + .....) + 23 = 9 + (15 + 23)",
            "options": [
              "38",
              "32",
              "24",
              "15"
            ],
            "correctIndex": 3,
            "explanation": "بخاصية الدمج: العدد الناقص 15."
          },
          {
            "id": "fp-u2-1-6",
            "question": "كل مما يلي من خواص عملية الجمع، ما عدا ..... ",
            "options": [
              "الإبدال",
              "الدمج",
              "العنصر المحايد الجمعي",
              "التوزيع"
            ],
            "correctIndex": 3,
            "explanation": "التوزيع ليس من خواص الجمع."
          },
          {
            "id": "fp-u2-1-7",
            "question": "العنصر المحايد الجمعي مضافًا إليه 6 يساوي ..... ",
            "options": [
              "5",
              "6",
              "7",
              "16"
            ],
            "correctIndex": 1,
            "explanation": "0 + 6 = 6."
          },
          {
            "id": "fp-u2-1-8",
            "question": "أي مما يلي يمثل خاصية العنصر المحايد الجمعي؟",
            "options": [
              "800 + 67 = 67 + 800",
              "867 = 1 + 866",
              "867 = 67 + (300 + 500)",
              "867 = 0 + 867"
            ],
            "correctIndex": 3,
            "explanation": "جمع الصفر مع العدد يعطي نفس العدد."
          },
          {
            "id": "fp-u2-1-9",
            "question": "أكمل مع ذكر الخاصية: 2,345 + 0 = ..... ",
            "options": [
              "0",
              "2,345",
              "2,346",
              "23,450"
            ],
            "correctIndex": 1,
            "explanation": "بخاصية العنصر المحايد الجمعي: الناتج 2,345."
          },
          {
            "id": "fp-u2-1-10",
            "question": "أكمل: 23 + (153 + 67) = (23 + .....) + 67",
            "options": [
              "23",
              "67",
              "153",
              "220"
            ],
            "correctIndex": 2,
            "explanation": "بخاصية الدمج: العدد الناقص 153."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 1 (خواص عملية الجمع)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 54-55.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-1-1",
            "number": 1,
            "governorate": "السويس 2026",
            "question": "العنصر المحايد الجمعي هو ..... ",
            "options": [
              "0",
              "1",
              "2",
              "5"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "العنصر المحايد الجمعي هو الصفر."
          },
          {
            "id": "q-u2-1-2",
            "number": 2,
            "governorate": "دمياط 2026",
            "question": "316 + 8 = 8 + 316 تُسمّى خاصية ..... ",
            "options": [
              "الإبدال",
              "الدمج",
              "التوزيع",
              "العنصر المحايد الجمعي"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "تبادل مكان العددين = الإبدال."
          },
          {
            "id": "q-u2-1-3",
            "number": 3,
            "governorate": "أسيوط 2025",
            "question": "كل مما يلي من خواص عملية الجمع، ما عدا ..... ",
            "options": [
              "الدمج",
              "الإبدال",
              "العنصر المحايد الجمعي",
              "التوزيع"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "التوزيع ليس من خواص الجمع."
          },
          {
            "id": "q-u2-1-4",
            "number": 4,
            "governorate": "القليوبية 2026",
            "question": "15 + 0 = 15 الخاصية المستخدمة تُسمّى ..... ",
            "options": [
              "التوزيع",
              "العنصر المحايد الجمعي",
              "الإبدال",
              "الدمج"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "جمع الصفر = العنصر المحايد الجمعي."
          },
          {
            "id": "q-u2-1-5",
            "number": 5,
            "governorate": "بورسعيد 2026",
            "question": "(7 + 5) + 2 = 7 + (5 + 2) الخاصية المستخدمة هي ..... ",
            "options": [
              "الإبدال",
              "الدمج",
              "التوزيع",
              "العنصر المحايد الجمعي"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "تغيير مكان الأقواس = الدمج."
          },
          {
            "id": "q-u2-1-6",
            "number": 6,
            "governorate": "أسيوط 2026",
            "question": "24 + 77 = 77 + ..... ",
            "options": [
              "77",
              "43",
              "34",
              "24"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "بخاصية الإبدال: العدد الناقص 24."
          },
          {
            "id": "q-u2-1-7",
            "number": 7,
            "governorate": "الدقهلية 2026",
            "question": "0 + 95 = ..... ",
            "options": [
              "950",
              "590",
              "95",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "بالعنصر المحايد الجمعي: 0 + 95 = 95."
          },
          {
            "id": "q-u2-1-8",
            "number": 8,
            "governorate": "القاهرة 2026",
            "question": "142 + (..... + 253) = (142 + 226) + 253",
            "options": [
              "368",
              "253",
              "226",
              "142"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "بخاصية الدمج: العدد الناقص 226."
          },
          {
            "id": "q-u2-1-9",
            "number": 9,
            "governorate": "المنيا 2026",
            "question": "العنصر المحايد الجمعي + 100 = ..... ",
            "options": [
              "101",
              "100",
              "99",
              "90"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "0 + 100 = 100."
          },
          {
            "id": "q-u2-1-10",
            "number": 10,
            "governorate": "الإسماعيلية 2026",
            "question": "استخدم الخواص لإيجاد ناتج: 19 + 45 + 11",
            "options": [
              "65",
              "75",
              "85",
              "74"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "= (19 + 11) + 45 = 30 + 45 = 75."
          }
        ]
      }
    },
{
      "id": "u2-l2",
      "number": "الدرس 2",
      "title": "الجمع مع إعادة التسمية",
      "subtitle": "الجمع الرأسي بإعادة التسمية وتقدير ناتج الجمع بالتقريب",
      "concept": "الوحدة الثانية - المفهوم الأول: استخدام إستراتيجيات عمليتي الجمع والطرح",
      "parts": [
        {
          "id": "part-u2-2-1",
          "title": "الجزء 1: الجمع بإعادة التسمية",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">عند جمع الأعداد الكبيرة نستخدم <strong>الجمع الرأسي</strong>: نرتّب العددين بحيث تكون الآحاد تحت الآحاد والعشرات تحت العشرات... ثم نجمع كل خانة، وعندما يكون ناتج جمع الخانة 10 أو أكثر نعيد التسمية (نكتب الآحاد ونرفع العشرات للخانة التالية).</p><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">ابدأ الجمع من خانة الآحاد دائمًا، وتحرّك إلى اليسار خانة بخانة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 56-57)",
            "problem": "أوجد ناتج جمع: 3,269 + 1,925",
            "steps": [
              {
                "item": "الخطوة 1: جمع الآحاد",
                "explanation": "9 + 5 = 14 آحاد = 1 عشرات و 4 آحاد. نكتب 4 ونرفع 1 للعشرات."
              },
              {
                "item": "الخطوة 2: جمع العشرات",
                "explanation": "1 + 6 + 2 = 9 عشرات. نكتب 9."
              },
              {
                "item": "الخطوة 3: جمع المئات",
                "explanation": "2 + 9 = 11 مئة = 1 ألف و 1 مئة. نكتب 1 ونرفع 1 للألوف."
              },
              {
                "item": "الخطوة 4: جمع الألوف",
                "explanation": "1 + 3 + 1 = 5 ألوف."
              },
              {
                "item": "الناتج",
                "explanation": "3,269 + 1,925 = 5,194"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-2-1",
              "question": "أوجد ناتج: 4,861 + 3,728",
              "options": [
                "8,589",
                "7,589",
                "8,489",
                "7,133"
              ],
              "correctIndex": 0,
              "explanation": "الآحاد: 1+8=9، العشرات: 6+2=8، المئات: 8+7=15 (نرفع 1)، الألوف: 1+4+3=8 → 8,589"
            },
            {
              "id": "chk-u2-2-2",
              "question": "أوجد ناتج: 22,654 + 7,346",
              "options": [
                "29,900",
                "30,000",
                "30,010",
                "29,000"
              ],
              "correctIndex": 1,
              "explanation": "الآحاد: 4+6=10 (نرفع 1)، العشرات: 1+5+4=10 (نرفع 1)، المئات: 1+6+3=10 (نرفع 1)، الألوف: 1+2+7=10 (نرفع 1)، عشرات الألوف: 1+2=3 → 30,000"
            }
          ]
        },
        {
          "id": "part-u2-2-2",
          "title": "الجزء 2: تقدير ناتج الجمع بالتقريب",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">لتقدير ناتج الجمع نستخدم <strong>التقريب</strong>: نقرّب كل عدد لنفس الخانة (أقرب عشرة، أقرب مئة، أقرب ألف...) ثم نجمع.</p><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><p class=\"text-sm font-bold text-amber-900\">⚠️ مهم جدًا:</p><p class=\"text-xs text-amber-800 mt-1\">عند تقدير ناتج جمع عددين بالتقريب يجب <strong>توحيد نوع التقريب</strong>: نقرّب العددين لنفس الخانة (مثلًا كلاهما لأقرب مئة).</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 57-58)",
            "problem": "قدّر ناتج جمع: 3,728 + 4,861",
            "steps": [
              {
                "item": "التقريب لأقرب مئة",
                "explanation": "3,728 ≈ 3,700 و 4,861 ≈ 4,900"
              },
              {
                "item": "الجمع",
                "explanation": "3,700 + 4,900 = 8,600، إذن التقدير 8,600"
              },
              {
                "item": "التحقق من المعقولية",
                "explanation": "الناتج الفعلي 8,589 قريب من التقدير 8,600، فالإجابة معقولة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-2-3",
              "question": "قدّر ناتج جمع 293 + 566 بالتقريب لأقرب مئة:",
              "options": [
                "800",
                "860",
                "900",
                "1,000"
              ],
              "correctIndex": 2,
              "explanation": "293 ≈ 300 و 566 ≈ 600 → 300 + 600 = 900"
            },
            {
              "id": "chk-u2-2-4",
              "question": "قدّر ناتج جمع 1,684 + 23,178 بالتقريب لأقرب ألف:",
              "options": [
                "24,000",
                "25,000",
                "26,000",
                "24,900"
              ],
              "correctIndex": 1,
              "explanation": "1,684 ≈ 2,000 و 23,178 ≈ 23,000 → 2,000 + 23,000 = 25,000"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 2 (الجمع مع إعادة التسمية)",
        "description": "تدريبات على الجمع الرأسي والتقدير — من تدريبات سلاح التلميذ على الدرس 2.",
        "questions": [
          {
            "id": "fp-u2-2-1",
            "question": "أوجد ناتج: 3,429 + 15,630",
            "options": [
              "19,059",
              "18,959",
              "19,159",
              "18,059"
            ],
            "correctIndex": 0,
            "explanation": "3,429 + 15,630 = 19,059"
          },
          {
            "id": "fp-u2-2-2",
            "question": "أوجد ناتج: 16,523 + 38,372",
            "options": [
              "54,795",
              "54,895",
              "55,895",
              "44,895"
            ],
            "correctIndex": 1,
            "explanation": "16,523 + 38,372 = 54,895"
          },
          {
            "id": "fp-u2-2-3",
            "question": "أوجد ناتج: 68,325 + 45,812",
            "options": [
              "114,137",
              "113,137",
              "104,137",
              "114,037"
            ],
            "correctIndex": 0,
            "explanation": "68,325 + 45,812 = 114,137"
          },
          {
            "id": "fp-u2-2-4",
            "question": "أوجد ناتج: 358,000 + 342,000",
            "options": [
              "690,000",
              "600,000",
              "700,000",
              "701,000"
            ],
            "correctIndex": 2,
            "explanation": "358,000 + 342,000 = 700,000"
          },
          {
            "id": "fp-u2-2-5",
            "question": "أوجد ناتج: 235,461 + 104,523",
            "options": [
              "339,984",
              "340,984",
              "339,884",
              "329,984"
            ],
            "correctIndex": 0,
            "explanation": "235,461 + 104,523 = 339,984"
          },
          {
            "id": "fp-u2-2-6",
            "question": "أوجد ناتج: 311,579 + 285,324",
            "options": [
              "596,803",
              "597,903",
              "596,993",
              "596,903"
            ],
            "correctIndex": 3,
            "explanation": "311,579 + 285,324 = 596,903"
          },
          {
            "id": "fp-u2-2-7",
            "question": "قدّر ناتج جمع 379 + 435 بالتقريب لأقرب عشرة:",
            "options": [
              "800",
              "810",
              "820",
              "830"
            ],
            "correctIndex": 2,
            "explanation": "379 ≈ 380 و 435 ≈ 440 → 380 + 440 = 820"
          },
          {
            "id": "fp-u2-2-8",
            "question": "قدّر ناتج جمع 6,049 + 4,199 بالتقريب لأقرب مئة:",
            "options": [
              "10,000",
              "10,100",
              "10,200",
              "10,300"
            ],
            "correctIndex": 2,
            "explanation": "6,049 ≈ 6,000 و 4,199 ≈ 4,200 → 6,000 + 4,200 = 10,200"
          },
          {
            "id": "fp-u2-2-9",
            "question": "ناتج جمع 6,892 + 157 = ..... ",
            "options": [
              "7,049",
              "8,462",
              "7,139",
              "6,949"
            ],
            "correctIndex": 0,
            "explanation": "الآحاد: 2+7=9، العشرات: 9+5=14 (نرفع 1)، المئات: 1+8+1=10 (نرفع 1)، الألوف: 1+6=7 → 7,049"
          },
          {
            "id": "fp-u2-2-10",
            "question": "مع هدى 31,200 جنيه وأعطاها أبوها 8,950 جنيهًا. كم جنيهًا معها الآن؟",
            "options": [
              "40,150",
              "39,150",
              "40,050",
              "41,150"
            ],
            "correctIndex": 0,
            "explanation": "31,200 + 8,950 = 40,150 جنيه"
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 2 (الجمع مع إعادة التسمية)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 59-61.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-2-1",
            "number": 1,
            "governorate": "سوهاج 2026",
            "question": "1,234 + 8,643 = ..... ",
            "options": [
              "9,877",
              "8,977",
              "9,767",
              "9,787"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,234 + 8,643 = 9,877"
          },
          {
            "id": "q-u2-2-2",
            "number": 2,
            "governorate": "الجيزة 2026",
            "question": "67,548 + 84,329 = ..... ",
            "options": [
              "141,877",
              "151,877",
              "152,877",
              "151,777"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "67,548 + 84,329 = 151,877"
          },
          {
            "id": "q-u2-2-3",
            "number": 3,
            "governorate": "الإسماعيلية 2026",
            "question": "قدّر ناتج جمع 235 + 174 بالتقريب لأقرب مئة:",
            "options": [
              "300",
              "400",
              "500",
              "410"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "235 ≈ 200 و 174 ≈ 200 → 400"
          },
          {
            "id": "q-u2-2-4",
            "number": 4,
            "governorate": "المنوفية 2026",
            "question": "قدّر ناتج جمع 6,194 + 8,049 بالتقريب لأقرب ألف:",
            "options": [
              "14,000",
              "15,000",
              "13,000",
              "14,100"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6,194 ≈ 6,000 و 8,049 ≈ 8,000 → 14,000"
          },
          {
            "id": "q-u2-2-5",
            "number": 5,
            "governorate": "الدقهلية 2026",
            "question": "126 + 745 = ..... ",
            "options": [
              "861",
              "871",
              "971",
              "771"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "126 + 745 = 871"
          },
          {
            "id": "q-u2-2-6",
            "number": 6,
            "governorate": "الأقصر 2026",
            "question": "2,063 + 4,851 = ..... ",
            "options": [
              "6,814",
              "6,914",
              "7,914",
              "6,924"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2,063 + 4,851 = 6,914"
          },
          {
            "id": "q-u2-2-7",
            "number": 7,
            "governorate": "الإسكندرية 2026",
            "question": "22,168 + 14,308 = ..... ",
            "options": [
              "36,476",
              "36,466",
              "37,476",
              "36,576"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "22,168 + 14,308 = 36,476"
          },
          {
            "id": "q-u2-2-8",
            "number": 8,
            "governorate": "أسيوط 2026",
            "question": "553,101 + 423,444 = ..... ",
            "options": [
              "976,545",
              "976,445",
              "977,545",
              "966,545"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "553,101 + 423,444 = 976,545"
          },
          {
            "id": "q-u2-2-9",
            "number": 9,
            "governorate": "القاهرة 2026",
            "question": "642 + 257 = ..... ",
            "options": [
              "889",
              "899",
              "999",
              "790"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "642 + 257 = 899"
          },
          {
            "id": "q-u2-2-10",
            "number": 10,
            "governorate": "كفر الشيخ 2026",
            "question": "26,356 + 34,901 = ..... ",
            "options": [
              "61,257",
              "60,257",
              "61,157",
              "51,257"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "26,356 + 34,901 = 61,257"
          }
        ]
      }
    },
{
      "id": "u2-l3",
      "number": "الدرس 3",
      "title": "الطرح مع إعادة التسمية",
      "subtitle": "الطرح الرأسي بإعادة التسمية وتقدير ناتج الطرح بالتقريب",
      "concept": "الوحدة الثانية - المفهوم الأول: استخدام إستراتيجيات عمليتي الجمع والطرح",
      "parts": [
        {
          "id": "part-u2-3-1",
          "title": "الجزء 1: الطرح بإعادة التسمية",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">عند طرح الأعداد الكبيرة نستخدم <strong>الطرح الرأسي</strong>: نرتّب العددين بمحاذاة الخانات، ونبدأ من الآحاد. إذا كان رقم العدد المطروح في خانة أكبر من رقم العدد المطروح منه، نستلف 1 من الخانة التالية ونعيد تسميته (10 في الخانة الحالية).</p><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">يمكن التحقق من ناتج الطرح بالجمع: المطروح منه = المطروح + ناتج الطرح.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 63-64)",
            "problem": "أوجد ناتج طرح: 9,515 - 5,281",
            "steps": [
              {
                "item": "الخطوة 1: طرح الآحاد",
                "explanation": "5 - 1 = 4 آحاد."
              },
              {
                "item": "الخطوة 2: طرح العشرات",
                "explanation": "1 أصغر من 8، فنستلف 1 مئة ونعيد تسميتها 10 عشرات: 11 - 8 = 3 عشرات."
              },
              {
                "item": "الخطوة 3: طرح المئات",
                "explanation": "بقي 4 مئات (بعد الاستلاف)، 4 - 2 = 2 مئة."
              },
              {
                "item": "الخطوة 4: طرح الألوف",
                "explanation": "9 - 5 = 4 ألوف."
              },
              {
                "item": "الناتج",
                "explanation": "9,515 - 5,281 = 4,234"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-3-1",
              "question": "أوجد ناتج: 6,421 - 5,381",
              "options": [
                "1,040",
                "1,140",
                "140",
                "960"
              ],
              "correctIndex": 0,
              "explanation": "6,421 - 5,381 = 1,040"
            },
            {
              "id": "chk-u2-3-2",
              "question": "أوجد ناتج: 56,224 - 12,240",
              "options": [
                "44,084",
                "43,984",
                "43,884",
                "53,984"
              ],
              "correctIndex": 1,
              "explanation": "56,224 - 12,240 = 43,984"
            }
          ]
        },
        {
          "id": "part-u2-3-2",
          "title": "الجزء 2: تقدير ناتج الطرح بالتقريب",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">لتقدير ناتج الطرح نقرّب العددين <strong>لنفس الخانة</strong> (أقرب عشرة، أقرب مئة، أقرب ألف...) ثم نطرح. التقدير يساعدنا على التحقق من معقولية الإجابة الفعلية.</p></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 64)",
            "problem": "قدّر ناتج طرح: 8,415 - 2,282 بالتقريب لأقرب عشرة",
            "steps": [
              {
                "item": "التقريب",
                "explanation": "8,415 ≈ 8,420 و 2,282 ≈ 2,280"
              },
              {
                "item": "الطرح",
                "explanation": "8,420 - 2,280 = 6,140، إذن التقدير 6,140"
              },
              {
                "item": "مثال واقعي",
                "explanation": "حضر مباراة كرة قدم 199,854 مشجعًا، منهم 23,235 من مشجعي فريق الأهلي. التقدير: 200,000 - 20,000 = 180,000، والناتج الفعلي: 199,854 - 23,235 = 176,619 مشجعًا من باقي الفرق."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-3-3",
              "question": "أوجد ناتج: 5,673 - 2,735",
              "options": [
                "2,938",
                "2,838",
                "3,938",
                "2,948"
              ],
              "correctIndex": 0,
              "explanation": "5,673 - 2,735 = 2,938"
            },
            {
              "id": "chk-u2-3-4",
              "question": "أوجد ناتج: 65,001 - 14,570",
              "options": [
                "50,431",
                "51,431",
                "50,331",
                "49,431"
              ],
              "correctIndex": 0,
              "explanation": "65,001 - 14,570 = 50,431"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 3 (الطرح مع إعادة التسمية)",
        "description": "تدريبات على الطرح الرأسي والتقدير — من تدريبات سلاح التلميذ على الدرس 3.",
        "questions": [
          {
            "id": "fp-u2-3-1",
            "question": "أوجد ناتج: 1,816 - 1,066",
            "options": [
              "750",
              "850",
              "760",
              "650"
            ],
            "correctIndex": 0,
            "explanation": "1,816 - 1,066 = 750"
          },
          {
            "id": "fp-u2-3-2",
            "question": "أوجد ناتج: 5,921 - 3,088",
            "options": [
              "2,833",
              "2,933",
              "3,833",
              "2,843"
            ],
            "correctIndex": 0,
            "explanation": "5,921 - 3,088 = 2,833"
          },
          {
            "id": "fp-u2-3-3",
            "question": "أوجد ناتج: 13,526 - 2,834",
            "options": [
              "10,692",
              "11,692",
              "10,682",
              "10,792"
            ],
            "correctIndex": 0,
            "explanation": "13,526 - 2,834 = 10,692"
          },
          {
            "id": "fp-u2-3-4",
            "question": "أوجد ناتج: 49,659 - 28,284",
            "options": [
              "21,375",
              "21,475",
              "22,375",
              "21,365"
            ],
            "correctIndex": 0,
            "explanation": "49,659 - 28,284 = 21,375"
          },
          {
            "id": "fp-u2-3-5",
            "question": "أوجد ناتج: 685,371 - 469,291",
            "options": [
              "216,080",
              "216,180",
              "226,080",
              "215,080"
            ],
            "correctIndex": 0,
            "explanation": "685,371 - 469,291 = 216,080"
          },
          {
            "id": "fp-u2-3-6",
            "question": "أوجد ناتج: 842,338 - 725,321",
            "options": [
              "117,017",
              "127,017",
              "117,017",
              "116,917"
            ],
            "correctIndex": 0,
            "explanation": "842,338 - 725,321 = 117,017"
          },
          {
            "id": "fp-u2-3-7",
            "question": "7,325 - 2,276 = ..... ",
            "options": [
              "9,405",
              "9,045",
              "5,409",
              "5,049"
            ],
            "correctIndex": 3,
            "explanation": "7,325 - 2,276 = 5,049"
          },
          {
            "id": "fp-u2-3-8",
            "question": "الفرق بين العددين 4,592 و 3,428 هو ..... ",
            "options": [
              "1,164",
              "1,174",
              "1,164",
              "1,064"
            ],
            "correctIndex": 0,
            "explanation": "4,592 - 3,428 = 1,164"
          },
          {
            "id": "fp-u2-3-9",
            "question": "قدّر ناتج طرح 832 - 387 بالتقريب لأقرب عشرة:",
            "options": [
              "430",
              "440",
              "450",
              "420"
            ],
            "correctIndex": 1,
            "explanation": "832 ≈ 830 و 387 ≈ 390 → 830 - 390 = 440"
          },
          {
            "id": "fp-u2-3-10",
            "question": "قدّر ناتج طرح 6,399 - 2,849 بالتقريب لأقرب مئة:",
            "options": [
              "3,400",
              "3,500",
              "3,600",
              "3,700"
            ],
            "correctIndex": 2,
            "explanation": "6,399 ≈ 6,400 و 2,849 ≈ 2,800 → 6,400 - 2,800 = 3,600"
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 3 (الطرح مع إعادة التسمية)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 66-68.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-3-1",
            "number": 1,
            "governorate": "الجيزة 2024",
            "question": "5,682 - 2,647 = ..... ",
            "options": [
              "3,035",
              "3,045",
              "2,935",
              "3,135"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,682 - 2,647 = 3,035"
          },
          {
            "id": "q-u2-3-2",
            "number": 2,
            "governorate": "الأقصر 2026",
            "question": "8,875 - 3,672 = ..... ",
            "options": [
              "5,203",
              "5,213",
              "5,103",
              "4,203"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,875 - 3,672 = 5,203"
          },
          {
            "id": "q-u2-3-3",
            "number": 3,
            "governorate": "القاهرة 2024",
            "question": "2,617 - 1,716 = ..... ",
            "options": [
              "901",
              "911",
              "801",
              "991"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,617 - 1,716 = 901"
          },
          {
            "id": "q-u2-3-4",
            "number": 4,
            "governorate": "السويس 2024",
            "question": "142,344 - 43,302 = ..... ",
            "options": [
              "99,042",
              "98,042",
              "99,142",
              "99,032"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "142,344 - 43,302 = 99,042"
          },
          {
            "id": "q-u2-3-5",
            "number": 5,
            "governorate": "القاهرة 2024",
            "question": "708,611 - 208,411 = ..... ",
            "options": [
              "500,200",
              "500,100",
              "510,200",
              "500,210"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "708,611 - 208,411 = 500,200"
          },
          {
            "id": "q-u2-3-6",
            "number": 6,
            "governorate": "الدقهلية 2026",
            "question": "675 - 239 = ..... ",
            "options": [
              "436",
              "446",
              "434",
              "426"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "675 - 239 = 436"
          },
          {
            "id": "q-u2-3-7",
            "number": 7,
            "governorate": "القاهرة 2026",
            "question": "5,415 - 1,223 = ..... ",
            "options": [
              "4,192",
              "4,182",
              "4,292",
              "3,192"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,415 - 1,223 = 4,192"
          },
          {
            "id": "q-u2-3-8",
            "number": 8,
            "governorate": "الدقهلية 2026",
            "question": "5,128 - 1,200 = ..... ",
            "options": [
              "3,928",
              "3,828",
              "4,928",
              "3,918"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,128 - 1,200 = 3,928"
          },
          {
            "id": "q-u2-3-9",
            "number": 9,
            "governorate": "الجيزة 2026",
            "question": "2,600 - 1,859 = ..... ",
            "options": [
              "741",
              "751",
              "641",
              "739"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,600 - 1,859 = 741"
          },
          {
            "id": "q-u2-3-10",
            "number": 10,
            "governorate": "القليوبية 2024",
            "question": "85,340 - 59,000 = ..... ",
            "options": [
              "26,340",
              "26,440",
              "25,340",
              "36,340"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "85,340 - 59,000 = 26,340"
          }
        ]
      }
    },
{
      "id": "u2-l4",
      "number": "الدرس 4",
      "title": "النماذج الشريطية والمتغيرات",
      "subtitle": "تمثيل مسائل الجمع والطرح بالنموذج الشريطي وإيجاد قيمة المتغير",
      "concept": "الوحدة الثانية - المفهوم الثاني: استخدام النماذج الشريطية لحل مسائل الجمع والطرح",
      "parts": [
        {
          "id": "part-u2-4-1",
          "title": "الجزء 1: تكوين النموذج الشريطي",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\"><strong>النموذج الشريطي</strong> رسم يوضّح العلاقة بين الأجزاء والكل في مسألة جمع أو طرح:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\"><div class=\"bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-indigo-900 text-base mb-2\">القاعدة الأساسية</h4><div class=\"bg-white rounded-lg p-3 text-center font-bold text-indigo-800 border border-indigo-100\">الكل = الجزء + الجزء</div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-2\">أين يكون الكل؟</h4><ul class=\"list-disc list-inside text-xs text-emerald-800 space-y-1\"><li>في مسائل <strong>الجمع</strong>: ناتج الجمع هو <strong>الكل</strong>.</li><li>في مسائل <strong>الطرح</strong>: المطروح منه هو <strong>الكل</strong>.</li></ul></div></div><p class=\"text-xs text-gray-600\">نستخدم <strong>المتغير</strong> (رمز مثل س، ص، م، x، y) لتمثيل العدد المجهول في المسألة.</p></div>",
          "workedExample": {
            "title": "مثال محلول 1 (سلاح التلميذ ص 71)",
            "problem": "في حديقة الحيوانات 180 حيوانًا، منها 120 أسدًا والباقي نمور. كم عدد النمور؟",
            "steps": [
              {
                "item": "فهم المسألة",
                "explanation": "الكل = 180 حيوانًا، الجزء المعلوم = 120 أسدًا، الجزء المجهول = عدد النمور (نرمز له بالرمز س)."
              },
              {
                "item": "رسم النموذج الشريطي",
                "explanation": "شريط كبير يمثل الكل (180) مقسّم إلى جزأين: 120 و س."
              },
              {
                "item": "كتابة المعادلة",
                "explanation": "120 + س = 180"
              },
              {
                "item": "الحل",
                "explanation": "س = 180 - 120 = 60 نمرًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-1",
              "question": "في المعادلة م + 200 = 300، ما قيمة م؟",
              "options": [
                "100",
                "200",
                "500",
                "300"
              ],
              "correctIndex": 0,
              "explanation": "م = 300 - 200 = 100"
            },
            {
              "id": "chk-u2-4-2",
              "question": "في المعادلة 1,530 = 530 + س، ما قيمة س؟",
              "options": [
                "1,000",
                "900",
                "2,060",
                "1,060"
              ],
              "correctIndex": 0,
              "explanation": "س = 1,530 - 530 = 1,000"
            }
          ]
        },
        {
          "id": "part-u2-4-2",
          "title": "الجزء 2: حل المعادلات باستخدام النموذج الشريطي",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">نرسم النموذج الشريطي لتحديد مكان المتغير: هل هو <strong>الكل</strong> أم <strong>أحد الأجزاء</strong>؟</p><div class=\"bg-teal-50 border-2 border-teal-200 rounded-xl p-4 shadow-sm\"><ul class=\"list-disc list-inside text-xs text-teal-900 space-y-1\"><li>إذا كان المتغير هو <strong>الكل</strong> → نجمع الجزأين.</li><li>إذا كان المتغير <strong>أحد الأجزاء</strong> → نطرح الجزء المعلوم من الكل.</li></ul></div></div>",
          "workedExample": {
            "title": "مثال محلول 2 (سلاح التلميذ ص 72-73)",
            "problem": "أوجد قيمة المتغير في كل مما يلي:",
            "steps": [
              {
                "item": "س + 300 = 500",
                "explanation": "المتغير س جزء → س = 500 - 300 = 200"
              },
              {
                "item": "ص - 200 = 400",
                "explanation": "المتغير ص هو المطروح منه (الكل) → ص = 400 + 200 = 600"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-3",
              "question": "في المعادلة ب + 2,519 = 5,736، ما قيمة ب؟",
              "options": [
                "3,217",
                "3,217",
                "8,255",
                "3,227"
              ],
              "correctIndex": 0,
              "explanation": "ب = 5,736 - 2,519 = 3,217"
            },
            {
              "id": "chk-u2-4-4",
              "question": "في المعادلة ل + 4,310 = 7,620، ما قيمة ل؟",
              "options": [
                "3,310",
                "3,210",
                "11,930",
                "3,410"
              ],
              "correctIndex": 0,
              "explanation": "ل = 7,620 - 4,310 = 3,310"
            }
          ]
        },
        {
          "id": "part-u2-4-3",
          "title": "الجزء 3: حل مسائل واقعية بالنموذج الشريطي",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">خطوات الحل: <strong>افهم</strong> المسألة وحدد الكل والأجزاء → <strong>ارسم</strong> النموذج الشريطي → <strong>اكتب</strong> المعادلة → <strong>حُلّ</strong> لتجد قيمة المتغير → <strong>تحقق</strong> من الإجابة.</p></div>",
          "workedExample": {
            "title": "مثال محلول 3 (سلاح التلميذ ص 74)",
            "problem": "مع أحمد 7,932 جنيهًا، اشترى موبايلًا بـ 5,420 جنيهًا وكاميرا. كم جنيهًا ثمن الكاميرا؟",
            "steps": [
              {
                "item": "فهم المسألة",
                "explanation": "الكل = 7,932 جنيهًا، الجزء المعلوم = 5,420 (الموبايل)، الجزء المجهول = ثمن الكاميرا (ك)."
              },
              {
                "item": "المعادلة",
                "explanation": "5,420 + ك = 7,932"
              },
              {
                "item": "الحل",
                "explanation": "ك = 7,932 - 5,420 = 2,512 جنيهًا ثمن الكاميرا."
              },
              {
                "item": "مثال آخر",
                "explanation": "في مدرسة 425 بنتًا و 618 ولدًا. إجمالي التلاميذ = 425 + 618 = 1,043 تلميذًا (المجموع هو الكل)."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-4-5",
              "question": "اشترى عمر حذاءً بـ 317 جنيهًا، وتبقّى معه 508 جنيهات. كم كان معه في البداية؟",
              "options": [
                "825",
                "191",
                "915",
                "725"
              ],
              "correctIndex": 0,
              "explanation": "المجهول هو الكل (المطروح منه): 508 + 317 = 825 جنيهًا"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 4 (النماذج الشريطية والمتغيرات)",
        "description": "تدريبات على النماذج الشريطية وحل المعادلات — من تدريبات سلاح التلميذ على الدرس 4.",
        "questions": [
          {
            "id": "fp-u2-4-1",
            "question": "في المعادلة ا + 506 = 912، قيمة ا = ..... ",
            "options": [
              "406",
              "416",
              "1,418",
              "306"
            ],
            "correctIndex": 0,
            "explanation": "ا = 912 - 506 = 406"
          },
          {
            "id": "fp-u2-4-2",
            "question": "إذا كان م = 5,053 - 2,348، فإن م = ..... ",
            "options": [
              "2,705",
              "2,715",
              "7,401",
              "2,605"
            ],
            "correctIndex": 0,
            "explanation": "5,053 - 2,348 = 2,705"
          },
          {
            "id": "fp-u2-4-3",
            "question": "في المعادلة م + 6,000 = 14,000، قيمة م = ..... ",
            "options": [
              "8,000",
              "20,000",
              "7,000",
              "9,000"
            ],
            "correctIndex": 0,
            "explanation": "م = 14,000 - 6,000 = 8,000"
          },
          {
            "id": "fp-u2-4-4",
            "question": "في المعادلة م = 15,000 - 425، قيمة م = ..... ",
            "options": [
              "14,575",
              "14,675",
              "15,425",
              "14,525"
            ],
            "correctIndex": 0,
            "explanation": "15,000 - 425 = 14,575"
          },
          {
            "id": "fp-u2-4-5",
            "question": "في المعادلة م = 75,200 - 53,500، قيمة م = ..... ",
            "options": [
              "21,700",
              "22,700",
              "21,600",
              "128,700"
            ],
            "correctIndex": 0,
            "explanation": "75,200 - 53,500 = 21,700"
          },
          {
            "id": "fp-u2-4-6",
            "question": "في المعادلة 935,075 - 725,625 = س، قيمة س = ..... ",
            "options": [
              "209,450",
              "210,450",
              "209,350",
              "199,450"
            ],
            "correctIndex": 0,
            "explanation": "935,075 - 725,625 = 209,450"
          },
          {
            "id": "fp-u2-4-7",
            "question": "في المعادلة م + 2,000 = 5,050، قيمة م = ..... ",
            "options": [
              "3,050",
              "7,050",
              "3,150",
              "3,000"
            ],
            "correctIndex": 0,
            "explanation": "م = 5,050 - 2,000 = 3,050"
          },
          {
            "id": "fp-u2-4-8",
            "question": "مع سارة 544 جنيهًا ومع مازن 367 جنيهًا. كم جنيهًا معهما معًا؟",
            "options": [
              "911",
              "901",
              "177",
              "921"
            ],
            "correctIndex": 0,
            "explanation": "544 + 367 = 911 جنيهًا (الكل = مجموع الجزأين)"
          },
          {
            "id": "fp-u2-4-9",
            "question": "في محل 1,619 مصباحًا، بيع 179 مصباحًا. كم مصباحًا تبقّى؟",
            "options": [
              "1,440",
              "1,798",
              "1,450",
              "1,540"
            ],
            "correctIndex": 0,
            "explanation": "1,619 - 179 = 1,440 مصباحًا"
          },
          {
            "id": "fp-u2-4-10",
            "question": "حسّب عادل ناتج 5,000 - 4,800 فكتب 9,880. ما الخطأ الذي وقع فيه؟",
            "options": [
              "جمع بدل أن يطرح",
              "طرح من الخانة الخطأ",
              "نسي إعادة التسمية",
              "قرّب الأعداد"
            ],
            "correctIndex": 0,
            "explanation": "الناتج الصحيح 200؛ لقد جمع العددين بدلًا من طرحهما."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 4 (النماذج الشريطية والمتغيرات)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 75-77.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-4-1",
            "number": 1,
            "governorate": "الدقهلية 2026",
            "question": "في المعادلة ع - 3,400 = 1,600، قيمة ع = ..... ",
            "options": [
              "1,800",
              "4,000",
              "5,000",
              "6,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "المتغير هو الكل (المطروح منه): ع = 3,400 + 1,600 = 5,000"
          },
          {
            "id": "q-u2-4-2",
            "number": 2,
            "governorate": "أسيوط 2026",
            "question": "في المعادلة س + 125 = 300، قيمة س = ..... ",
            "options": [
              "175",
              "425",
              "185",
              "125"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "س = 300 - 125 = 175"
          },
          {
            "id": "q-u2-4-3",
            "number": 3,
            "governorate": "الإسماعيلية 2026",
            "question": "في المعادلة 900 - ص = 500، قيمة ص = ..... ",
            "options": [
              "1,400",
              "400",
              "500",
              "300"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "ص = 900 - 500 = 400"
          },
          {
            "id": "q-u2-4-4",
            "number": 4,
            "governorate": "القليوبية 2025",
            "question": "في المعادلة 950 - ل = 750، قيمة ل = ..... ",
            "options": [
              "200",
              "1,700",
              "300",
              "250"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "ل = 950 - 750 = 200"
          },
          {
            "id": "q-u2-4-5",
            "number": 5,
            "governorate": "المنوفية 2025",
            "question": "أي معادلة تعبّر عن نموذج شريطي فيه الكل 730 والجزء المجهول س والجزء الآخر 300؟",
            "options": [
              "730 + س = 300",
              "س - 300 = 730",
              "س + 300 = 730",
              "730 - س = 730"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "الكل = الجزء + الجزء: س + 300 = 730"
          },
          {
            "id": "q-u2-4-6",
            "number": 6,
            "governorate": "الدقهلية 2026",
            "question": "في المعادلة ك - 450 = 300، قيمة ك = ..... ",
            "options": [
              "150",
              "250",
              "500",
              "750"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "المتغير هو الكل (المطروح منه): ك = 450 + 300 = 750"
          },
          {
            "id": "q-u2-4-7",
            "number": 7,
            "governorate": "الجيزة 2025",
            "question": "مع مروة 15,300 جنيهًا اشترت هدية بـ 6,400 جنيه. كم جنيهًا بقي معها؟",
            "options": [
              "8,900",
              "9,900",
              "21,700",
              "8,800"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "15,300 - 6,400 = 8,900 جنيه"
          },
          {
            "id": "q-u2-4-8",
            "number": 8,
            "governorate": "القاهرة 2025",
            "question": "في نموذج شريطي لمسألة طرح، يمثل المطروح منه ..... ",
            "options": [
              "الجزء المعلوم",
              "الجزء المجهول",
              "الكل",
              "المتغير دائمًا"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "في مسائل الطرح: المطروح منه هو الكل."
          },
          {
            "id": "q-u2-4-9",
            "number": 9,
            "governorate": "الشرقية 2025",
            "question": "في المعادلة 16,925 - 14,243 = س، قيمة س = ..... ",
            "options": [
              "2,682",
              "2,682",
              "31,168",
              "2,782"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "16,925 - 14,243 = 2,682"
          },
          {
            "id": "q-u2-4-10",
            "number": 10,
            "governorate": "الفيوم 2026",
            "question": "جمع مزارع 332,403 كجم قمحًا في شهر و 345,600 كجم في الشهر التالي. كم كجم جمع في الشهرين؟",
            "options": [
              "678,003",
              "677,903",
              "678,003",
              "13,197"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "332,403 + 345,600 = 678,003 كجم"
          }
        ]
      }
    },
{
      "id": "u2-l5",
      "number": "الدرس 5",
      "title": "مسائل متعددة الخطوات",
      "subtitle": "حل مسائل واقعية بخطوتين أو أكثر باستخدام الجمع والطرح",
      "concept": "الوحدة الثانية - المفهوم الثاني: حل مسائل متعددة الخطوات",
      "parts": [
        {
          "id": "part-u2-5-1",
          "title": "الجزء 1: الحل بخطوتين",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">بعض المسائل لا تُحل بعملية واحدة، بل تحتاج <strong>خطوتين أو أكثر</strong>: نحدد ما نجده أولًا (الخطوة الأولى) ثم نستخدم ناتجها في الخطوة الثانية.</p><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 خطوات الحل:</p><p class=\"text-xs text-blue-800 mt-1\">افهم → خطط (حدد العمليات وترتيبها) → حُلّ خطوة بخطوة → تحقق من معقولية الإجابة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 78)",
            "problem": "في مكتبة 8,921 كتابًا، منها 1,500 كتاب علوم و 2,350 كتاب قصص، والباقي كتب لغة عربية. كم عدد كتب اللغة العربية؟",
            "steps": [
              {
                "item": "الخطوة 1",
                "explanation": "عدد كتب العلوم والقصص معًا = 1,500 + 2,350 = 3,850 كتابًا."
              },
              {
                "item": "الخطوة 2",
                "explanation": "كتب اللغة العربية = 8,921 - 3,850 = 5,071 كتابًا."
              },
              {
                "item": "مثال آخر",
                "explanation": "في مخزن 15,600 كجم أرز، صُرف 6,400 كجم ثم ورد 8,200 كجم. الكمية الآن = 15,600 - 6,400 + 8,200 = 17,400 كجم."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-5-1",
              "question": "ركب قطارًا 3,680 راكبًا، نزل منهم 1,300 في المحطة الأولى و 586 في المحطة الثانية. كم راكبًا بقي في القطار؟",
              "options": [
                "1,794",
                "2,380",
                "1,894",
                "5,566"
              ],
              "correctIndex": 0,
              "explanation": "3,680 - 1,300 - 586 = 1,794 راكبًا"
            }
          ]
        },
        {
          "id": "part-u2-5-2",
          "title": "الجزء 2: الكلمات الدالة على الجمع والطرح",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">تساعدك بعض الكلمات في المسألة على اختيار العملية المناسبة:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-4 my-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-2\">كلمات تدل على الجمع ➕</h4><p class=\"text-xs text-emerald-800\">إجمالي، مجموع، معًا، إضافية، زاد، أُضيف، ورد</p></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-2\">كلمات تدل على الطرح ➖</h4><p class=\"text-xs text-rose-800\">متبقية، الباقي، يزيد عن، يقل عن، الفرق، نزل، صُرف، بيع</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 79)",
            "problem": "في مكتبة المدرسة 345 كتابًا، أُضيف إليها 128 كتابًا، ثم استعير 77 كتابًا. كم كتابًا في المكتبة الآن؟",
            "steps": [
              {
                "item": "الخطوة 1 (جمع)",
                "explanation": "بعد الإضافة: 345 + 128 = 473 كتابًا."
              },
              {
                "item": "الخطوة 2 (طرح)",
                "explanation": "بعد الاستعارة: 473 - 77 = 396 كتابًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u2-5-2",
              "question": "في مزرعة دواجن 415 دجاجة، وُلد 238 كتكوتًا، ثم بيع 512 طائرًا. كم طائرًا بقي؟",
              "options": [
                "141",
                "653",
                "131",
                "1,165"
              ],
              "correctIndex": 0,
              "explanation": "415 + 238 - 512 = 141 طائرًا"
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 5 (مسائل متعددة الخطوات)",
        "description": "مسائل بخطوتين من تدريبات سلاح التلميذ على الدرس 5.",
        "questions": [
          {
            "id": "fp-u2-5-1",
            "question": "زرع فلاح 4,300 شجرة، مات منها 800، ثم زرع 1,200 شجرة أخرى. كم شجرة لديه الآن؟",
            "options": [
              "4,700",
              "3,500",
              "6,300",
              "4,600"
            ],
            "correctIndex": 0,
            "explanation": "4,300 - 800 + 1,200 = 4,700 شجرة"
          },
          {
            "id": "fp-u2-5-2",
            "question": "في مستعمرة نمل 173,500 نملة، خرج 27,385 ثم خرج 6,890 أخرى. كم نملة بقيت؟",
            "options": [
              "139,225",
              "146,115",
              "138,225",
              "140,225"
            ],
            "correctIndex": 0,
            "explanation": "173,500 - 27,385 - 6,890 = 139,225 نملة"
          },
          {
            "id": "fp-u2-5-3",
            "question": "عدد سكان مدينة 429,999 نسمة، وُلد 108,951 مولودًا ورحل 256,088 شخصًا. كم عدد السكان الآن؟",
            "options": [
              "282,862",
              "538,950",
              "173,911",
              "282,762"
            ],
            "correctIndex": 0,
            "explanation": "429,999 + 108,951 - 256,088 = 282,862 نسمة"
          },
          {
            "id": "fp-u2-5-4",
            "question": "مع مقاول 48,000 جنيه، دفع 17,500 جنيه أجورًا واشترى 3 أكياس أسمنت بـ 6,500 جنيه للكيس. كم بقي معه؟",
            "options": [
              "11,000",
              "30,500",
              "10,000",
              "24,000"
            ],
            "correctIndex": 0,
            "explanation": "ثمن الأسمنت = 3 × 6,500 = 19,500؛ الباقي = 48,000 - 17,500 - 19,500 = 11,000 جنيه"
          },
          {
            "id": "fp-u2-5-5",
            "question": "جمع أنس 250 طابعًا، وأعطاه أخوه 120 طابعًا، ثم اشترى 190 طابعًا. كم طابعًا معه الآن؟",
            "options": [
              "560",
              "370",
              "440",
              "660"
            ],
            "correctIndex": 0,
            "explanation": "250 + 120 + 190 = 560 طابعًا"
          },
          {
            "id": "fp-u2-5-6",
            "question": "مع حور 6,850 جنيهًا، اشترت حقيبة بـ 5,450 جنيهًا وحذاءً بـ 550 جنيهًا. كم بقي معها؟",
            "options": [
              "850",
              "1,400",
              "950",
              "750"
            ],
            "correctIndex": 0,
            "explanation": "6,850 - 5,450 - 550 = 850 جنيهًا"
          },
          {
            "id": "fp-u2-5-7",
            "question": "مع أحمد 7,000 جنيه، اشترى تليفزيونًا بـ 3,250 جنيهًا وغسالة بـ 1,750 جنيهًا. كم بقي معه؟",
            "options": [
              "2,000",
              "3,750",
              "1,000",
              "2,250"
            ],
            "correctIndex": 0,
            "explanation": "7,000 - 3,250 - 1,750 = 2,000 جنيه"
          },
          {
            "id": "fp-u2-5-8",
            "question": "في حصالة سلمى 3,500 جنيه، أخذت 750 جنيهًا ثم 720 جنيهًا. كم بقي في الحصالة؟",
            "options": [
              "2,030",
              "2,750",
              "2,130",
              "1,030"
            ],
            "correctIndex": 0,
            "explanation": "3,500 - 750 - 720 = 2,030 جنيهًا"
          },
          {
            "id": "fp-u2-5-9",
            "question": "جمع حمزة 4,450 نقطة في لعبة، وجمع أخوه 3,600 نقطة أكثر منه. كم نقطة جمعا معًا؟",
            "options": [
              "12,500",
              "8,050",
              "12,400",
              "8,100"
            ],
            "correctIndex": 0,
            "explanation": "نقاط الأخ = 4,450 + 3,600 = 8,050؛ المجموع = 4,450 + 8,050 = 12,500 نقطة"
          },
          {
            "id": "fp-u2-5-10",
            "question": "ادّخرت مها 14,000 جنيه شهريًا لمدة شهرين، ثم أضافت 56,000 جنيهًا من مكافأتها. كم إجمالي مدخراتها؟",
            "options": [
              "84,000",
              "70,000",
              "28,000",
              "70,500"
            ],
            "correctIndex": 0,
            "explanation": "14,000 + 14,000 + 56,000 = 84,000 جنيه"
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 5 (مسائل متعددة الخطوات)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 79-80.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u2-5-1",
            "number": 1,
            "governorate": "القاهرة 2026",
            "question": "ركب حافلة 2,350 راكبًا، نزل 875 ثم ركب 1,200. كم راكبًا في الحافلة الآن؟",
            "options": [
              "2,675",
              "1,475",
              "2,765",
              "3,550"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2,350 - 875 + 1,200 = 2,675 راكبًا"
          },
          {
            "id": "q-u2-5-2",
            "number": 2,
            "governorate": "الجيزة 2026",
            "question": "في مصنع 1,619 عاملًا، استقال 519 وعُيّن 350 جديدًا. كم عاملًا الآن؟",
            "options": [
              "1,450",
              "1,100",
              "1,550",
              "1,350"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,619 - 519 + 350 = 1,450 عاملًا"
          },
          {
            "id": "q-u2-5-3",
            "number": 3,
            "governorate": "الإسكندرية 2026",
            "question": "كلمة «الباقي» في المسألة تدل غالبًا على عملية ..... ",
            "options": [
              "الجمع",
              "الطرح",
              "الضرب",
              "القسمة"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "«الباقي» من الكلمات الدالة على الطرح."
          },
          {
            "id": "q-u2-5-4",
            "number": 4,
            "governorate": "الدقهلية 2026",
            "question": "كلمة «إجمالي» في المسألة تدل غالبًا على عملية ..... ",
            "options": [
              "الجمع",
              "الطرح",
              "المقارنة",
              "التقريب"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "«إجمالي» من الكلمات الدالة على الجمع."
          },
          {
            "id": "q-u2-5-5",
            "number": 5,
            "governorate": "المنيا 2026",
            "question": "في معرض 5,400 زائر صباحًا و 2,750 زائرًا مساءً، غادر منهم 3,600. كم زائرًا بقي؟",
            "options": [
              "4,550",
              "8,150",
              "4,650",
              "5,550"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5,400 + 2,750 - 3,600 = 4,550 زائرًا"
          },
          {
            "id": "q-u2-5-6",
            "number": 6,
            "governorate": "بورسعيد 2026",
            "question": "مع خالد 950 جنيهًا، اشترى كرة بـ 275 جنيهًا وشبكة بـ 180 جنيهًا. كم بقي معه؟",
            "options": [
              "495",
              "675",
              "595",
              "500"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "950 - 275 - 180 = 495 جنيهًا"
          },
          {
            "id": "q-u2-5-7",
            "number": 7,
            "governorate": "السويس 2026",
            "question": "أنتج مصنع 12,000 لعبة، تبين أن 2,500 منها معيبة وبِيع 7,000 لعبة سليمة. كم لعبة سليمة بقيت؟",
            "options": [
              "2,500",
              "9,500",
              "5,000",
              "2,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "12,000 - 2,500 - 7,000 = 2,500 لعبة"
          },
          {
            "id": "q-u2-5-8",
            "number": 8,
            "governorate": "أسيوط 2026",
            "question": "قرأت سارة 145 صفحة من كتاب يوم السبت و 168 صفحة يوم الأحد، وبقي 87 صفحة. كم صفحة في الكتاب؟",
            "options": [
              "400",
              "313",
              "226",
              "410"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "145 + 168 + 87 = 400 صفحة"
          },
          {
            "id": "q-u2-5-9",
            "number": 9,
            "governorate": "القليوبية 2026",
            "question": "في خزان 8,000 لتر ماء، صُرف 3,450 لترًا ثم أُضيف 2,100 لتر. كم لترًا في الخزان الآن؟",
            "options": [
              "6,650",
              "4,550",
              "6,550",
              "7,650"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,000 - 3,450 + 2,100 = 6,650 لترًا"
          },
          {
            "id": "q-u2-5-10",
            "number": 10,
            "governorate": "الشرقية 2026",
            "question": "جمع فريق 1,275 كجم ورقًا للتدوير في الأسبوع الأول و 1,580 كجم في الثاني، وأُرسل للمصنع 2,000 كجم. كم بقي؟",
            "options": [
              "855",
              "2,855",
              "755",
              "4,855"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1,275 + 1,580 - 2,000 = 855 كجم"
          }
        ]
      }
    }
  ],
  "unit1Assessment": {
    "title": "التقييم الشامل للوحدة الأولى: القيمة المكانية",
    "description": "الامتحان الرسمي الشامل لجميع دروس الوحدة الأولى (المفهومان الأول والثاني) مكوّن من 30 سؤالاً في 30 دقيقة.",
    "timeLimitMinutes": 30,
    "totalQuestions": 30,
    "questions": [
      {
        "id": "u1-ar-q1",
        "part": "الجزء 1: الأعداد الكبيرة",
        "number": 1,
        "governorate": "امتحان محافظة القاهرة",
        "question": "أي مما يلي يُعد رَقَماً؟",
        "options": [
          "8",
          "85",
          "ثمانية",
          "800"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "الرقم هو رمز واحد فقط من خانة واحدة من 0 إلى 9."
      },
      {
        "id": "u1-ar-q2",
        "part": "الجزء 1: الأعداد الكبيرة",
        "number": 2,
        "governorate": "امتحان محافظة الجيزة",
        "question": "أصغر عدد مكون من 7 أرقام هو:",
        "options": [
          "المليون",
          "المليار",
          "9,999,999",
          "100,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "المليون (1,000,000) هو أصغر عدد مكوّن من 7 أرقام."
      },
      {
        "id": "u1-ar-q3",
        "part": "الجزء 1: الأعداد الكبيرة",
        "number": 3,
        "governorate": "امتحان محافظة الإسكندرية",
        "question": "القيمة المكانية للرقم 6 في العدد 6,245,100,900 هي:",
        "options": [
          "الملايين",
          "مئات الملايين",
          "المليارات",
          "الألوف"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "الرقم 6 يقع في خانة المليارات."
      },
      {
        "id": "u1-ar-q4",
        "part": "الجزء 1: الأعداد الكبيرة",
        "number": 4,
        "governorate": "امتحان محافظة الدقهلية",
        "question": "قيمة الرقم 4 في العدد 54,230,100 هي:",
        "options": [
          "40,000",
          "400,000",
          "4,000,000",
          "40,000,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "الرقم 4 في خانة الملايين وقيمته 4,000,000."
      },
      {
        "id": "u1-ar-q5",
        "part": "الجزء 1: تغيير القيم",
        "number": 5,
        "governorate": "امتحان محافظة الشرقية",
        "question": "60 عشرة = _______",
        "options": [
          "6",
          "60",
          "600",
          "6,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "60 عشرة = 60 × 10 = 600."
      },
      {
        "id": "u1-ar-q6",
        "part": "الجزء 1: تغيير القيم",
        "number": 6,
        "governorate": "امتحان محافظة القليوبية",
        "question": "30 مائة = _______ ألفاً",
        "options": [
          "3",
          "30",
          "300",
          "3,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "30 مائة = 3,000 = 3 آلاف."
      },
      {
        "id": "u1-ar-q7",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 7,
        "governorate": "امتحان محافظة الغربية",
        "question": "اكتب بالصيغة القياسية: 5 ملايين و 230 ألفاً و 412:",
        "options": [
          "5,230,412",
          "5,023,412",
          "5,234,012",
          "52,304,012"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "5,230,412."
      },
      {
        "id": "u1-ar-q8",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 8,
        "governorate": "امتحان محافظة المنوفية",
        "question": "الصيغة الممتدة للعدد 4,025,100 هي:",
        "options": [
          "4,000,000 + 20,000 + 5,000 + 100",
          "4,000,000 + 200,000 + 5,000 + 100",
          "4,000,000 + 2,000 + 500 + 100",
          "400,000 + 20,000 + 5,000 + 100"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "4,000,000 + 20,000 + 5,000 + 100."
      },
      {
        "id": "u1-ar-q9",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 9,
        "governorate": "امتحان محافظة البحيرة",
        "question": "(7 × 1,000,000) + (5 × 10,000) + (3 × 100) + (2 × 1) بالصيغة القياسية هو:",
        "options": [
          "7,050,302",
          "7,500,302",
          "7,053,002",
          "7,503,200"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7 ملايين و 50 ألفاً و 302 = 7,050,302."
      },
      {
        "id": "u1-ar-q10",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 10,
        "governorate": "امتحان محافظة كفر الشيخ",
        "question": "العدد 7,000,000 + 400,000 + 60,000 + 5 بالصيغة القياسية هو:",
        "options": [
          "7,460,005",
          "7,046,005",
          "7,406,005",
          "7,465,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7,460,005."
      },
      {
        "id": "u1-ar-q11",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 11,
        "governorate": "امتحان محافظة دمياط",
        "question": "اكتب 'تسعة ملايين وستمائة ألف وعشرون' بالصيغة القياسية:",
        "options": [
          "9,600,020",
          "9,060,020",
          "9,620,000",
          "9,006,020"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "9,600,020."
      },
      {
        "id": "u1-ar-q12",
        "part": "الجزء 2: صيغ الأعداد وتكوينها",
        "number": 12,
        "governorate": "امتحان محافظة بورسعيد",
        "question": "تحليل العدد 42,000 إلى الصيغة التحليلية هو:",
        "options": [
          "(4 × 10,000) + (2 × 1,000)",
          "(4 × 1,000) + (2 × 100)",
          "(4 × 100,000) + (2 × 10,000)",
          "(4 × 10,000) + (2 × 100)"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "(4 × 10,000) + (2 × 1,000)."
      },
      {
        "id": "u1-ar-q13",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 13,
        "governorate": "امتحان محافظة الإسماعيلية",
        "question": "قارن: 8,421,500 [ ? ] 8,421,550",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "في خانة العشرات 0 < 5، إذن 8,421,500 < 8,421,550."
      },
      {
        "id": "u1-ar-q14",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 14,
        "governorate": "امتحان محافظة السويس",
        "question": "قارن: 1 مليار [ ? ] 999,999,999",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "المليار 10 أرقام بينما 999,999,999 تسعة أرقام. إذن: 1 مليار > 999,999,999."
      },
      {
        "id": "u1-ar-q15",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 15,
        "governorate": "امتحان محافظة الفيوم",
        "question": "قارن: 3 ملايين و 400 ألف [ ? ] 3,000,000 + 40,000",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "3,400,000 > 3,040,000."
      },
      {
        "id": "u1-ar-q16",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 16,
        "governorate": "امتحان محافظة بني سويف",
        "question": "أي المقارنات الآتية صحيحة؟",
        "options": [
          "5,420,100 < 5,420,099",
          "7,000,000 > 6,999,999",
          "1,234,567 = 1,234,657",
          "89,999 > 100,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "7,000,000 > 6,999,999."
      },
      {
        "id": "u1-ar-q17",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 17,
        "governorate": "امتحان محافظة المنيا",
        "question": "قارن: (5 × 100,000) + (3 × 1,000) [ ? ] 530,000",
        "options": [
          ">",
          "<",
          "="
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "503,000 < 530,000."
      },
      {
        "id": "u1-ar-q18",
        "part": "الجزء 3: مقارنة الأعداد الكبيرة",
        "number": 18,
        "governorate": "امتحان محافظة أسيوط",
        "question": "أي الأعداد الآتية أصغر تماماً من 2,500,000؟",
        "options": [
          "2,500,001",
          "2,501,000",
          "2,499,999",
          "3,000,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "2,499,999 < 2,500,000."
      },
      {
        "id": "u1-ar-q19",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 19,
        "governorate": "امتحان محافظة سوهاج",
        "question": "رتب تصاعدياً: [ 45,000 ؛ 40,500 ؛ 54,000 ]",
        "options": [
          "40,500 < 45,000 < 54,000",
          "54,000 < 45,000 < 40,500",
          "45,000 < 40,500 < 54,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "الترتيب التصاعدي: 40,500 < 45,000 < 54,000."
      },
      {
        "id": "u1-ar-q20",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 20,
        "governorate": "امتحان محافظة قنا",
        "question": "رتب تنازلياً: [ 1,200,000 ؛ 980,000 ؛ 1,020,000 ]",
        "options": [
          "1,200,000 > 1,020,000 > 980,000",
          "980,000 > 1,020,000 > 1,200,000",
          "1,020,000 > 1,200,000 > 980,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "الترتيب التنازلي: 1,200,000 > 1,020,000 > 980,000."
      },
      {
        "id": "u1-ar-q21",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 21,
        "governorate": "امتحان محافظة الأقصر",
        "question": "أصغر عدد بين الأعداد الآتية هو:",
        "options": [
          "7,452,100",
          "7,425,999",
          "7,452,099",
          "7,542,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "7,425,999 به 2 في عشرات الألوف فهو الأصغر."
      },
      {
        "id": "u1-ar-q22",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 22,
        "governorate": "امتحان محافظة أسوان",
        "question": "أكبر عدد يمكن تكوينه من الأرقام 3 ، 8 ، 1 ، 0 ، 5 ، 9 هو:",
        "options": [
          "985,310",
          "985,301",
          "103,589",
          "987,654"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "الترتيب التنازلي: 985,310."
      },
      {
        "id": "u1-ar-q23",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 23,
        "governorate": "امتحان محافظة البحر الأحمر",
        "question": "أصغر عدد مكوّن من 7 أرقام من البطاقات [ 4 ، 0 ، 9 ، 2 ، 7 ، 5 ، 1 ] هو:",
        "options": [
          "1,024,579",
          "0,124,579",
          "1,204,579",
          "1,024,759"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "الصفر لا يبدأ على اليسار، لذا نضع 1 ثم 0: 1,024,579."
      },
      {
        "id": "u1-ar-q24",
        "part": "الجزء 4: الترتيب التصاعدي والتنازلي",
        "number": 24,
        "governorate": "امتحان محافظة الوادي الجديد",
        "question": "أي الأعداد الآتية يقع بين 3,500,000 و 3,600,000؟",
        "options": [
          "3,490,000",
          "3,550,000",
          "3,610,000",
          "3,400,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "3,500,000 < 3,550,000 < 3,600,000."
      },
      {
        "id": "u1-ar-q25",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 25,
        "governorate": "امتحان محافظة مطروح",
        "question": "قرب العدد 7,864,250 لأقرب ألف:",
        "options": [
          "7,864,000",
          "7,865,000",
          "7,860,000",
          "7,900,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "رقم الألوف 4 وعلى يمينه 2 (بخيل) -> 7,864,000."
      },
      {
        "id": "u1-ar-q26",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 26,
        "governorate": "امتحان محافظة شمال سيناء",
        "question": "قرب العدد 1,485,320 لأقرب مائة ألف:",
        "options": [
          "1,500,000",
          "1,400,000",
          "1,490,000",
          "2,000,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "رقم مئات الألوف 4 وعلى يمينه 8 (كريم) يعطيه 1 فيصبح 5 -> 1,500,000."
      },
      {
        "id": "u1-ar-q27",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 27,
        "governorate": "امتحان محافظة جنوب سيناء",
        "question": "ما نقطة المنتصف بين 70,000 و 80,000 على خط الأعداد؟",
        "options": [
          "72,500",
          "75,000",
          "77,500",
          "70,500"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "نقطة المنتصف هي 75,000."
      },
      {
        "id": "u1-ar-q28",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 28,
        "governorate": "امتحان محافظة القاهرة",
        "question": "قرب العدد 4,521 لأقرب مائة:",
        "options": [
          "4,500",
          "4,600",
          "5,000",
          "4,520"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "رقم المئات 5 وعلى يمينه 2 (بخيل) -> 4,500."
      },
      {
        "id": "u1-ar-q29",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 29,
        "governorate": "امتحان محافظة الجيزة",
        "question": "قرب العدد 9,642,800 لأقرب مليون:",
        "options": [
          "9,000,000",
          "10,000,000",
          "9,600,000",
          "9,500,000"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "رقم الملايين 9 وعلى يمينه 6 (كريم) فيصبح 10 -> 10,000,000."
      },
      {
        "id": "u1-ar-q30",
        "part": "الجزء 5: قواعد التقريب ونقطة المنتصف",
        "number": 30,
        "governorate": "امتحان محافظة الإسكندرية",
        "question": "مع أحمد 50 ورقة نقدية من فئة 10 جنيهات. ما إجمالي المبلغ مع أحمد؟",
        "options": [
          "500 جنيه",
          "50 جنيهاً",
          "5,000 جنيه",
          "5 جنيهات"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "50 × 10 جنيهات = 500 جنيه."
      }
    ]
  },
  "unit2Assessment": {
    "id": "unit2Assessment",
    "title": "اختبار الوحدة الثانية (إستراتيجيات عمليتي الجمع والطرح)",
    "subtitle": "اختبار شامل على الوحدة الثانية — من اختبارات سلاح التلميذ ص 82-83",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u2t-1",
        "number": 1,
        "governorate": "دمياط 2026",
        "question": "12,368 + 17,184 = ..... ",
        "options": [
          "29,552",
          "29,452",
          "29,542",
          "19,552"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "12,368 + 17,184 = 29,552"
      },
      {
        "id": "u2t-2",
        "number": 2,
        "governorate": "الأقصر 2026",
        "question": "9,789 - 4,654 = ..... ",
        "options": [
          "5,135",
          "5,235",
          "5,035",
          "4,135"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "9,789 - 4,654 = 5,135"
      },
      {
        "id": "u2t-3",
        "number": 3,
        "governorate": "دمياط 2026",
        "question": "في المعادلة م = 35,000 - 34,000، قيمة م = ..... ",
        "options": [
          "1,000",
          "10,000",
          "100",
          "69,000"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "م = 35,000 - 34,000 = 1,000"
      },
      {
        "id": "u2t-4",
        "number": 4,
        "question": "مصنع به 1,619 عاملًا، ترك 519 عاملًا. كم عاملًا بقي؟",
        "options": [
          "1,100",
          "1,000",
          "1,200",
          "2,138"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "1,619 - 519 = 1,100 عامل"
      },
      {
        "id": "u2t-5",
        "number": 5,
        "question": "قدّر ناتج 25,355 + 36,183 بالتقريب لأقرب ألف:",
        "options": [
          "61,000",
          "62,000",
          "60,000",
          "61,500"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "25,355 ≈ 25,000 و 36,183 ≈ 36,000 → 61,000 (الناتج الفعلي 61,538 معقول)"
      },
      {
        "id": "u2t-6",
        "number": 6,
        "question": "مع أحمد 5,850 جنيهًا، اشترى موبايلًا بـ 4,250 جنيهًا وسماعة بـ 500 جنيه. كم بقي معه؟",
        "options": [
          "1,100",
          "1,600",
          "1,000",
          "2,100"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "5,850 - 4,250 - 500 = 1,100 جنيه"
      },
      {
        "id": "u2t-7",
        "number": 7,
        "question": "54 + 46 = 46 + 54 تُسمّى خاصية ..... ",
        "options": [
          "الإبدال",
          "الدمج",
          "العنصر المحايد الجمعي",
          "التوزيع"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "تبادل مكان العددين = الإبدال."
      },
      {
        "id": "u2t-8",
        "number": 8,
        "question": "العنصر المحايد الجمعي + 78 = ..... ",
        "options": [
          "78",
          "0",
          "87",
          "780"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "0 + 78 = 78"
      },
      {
        "id": "u2t-9",
        "number": 9,
        "question": "في المعادلة س + 250 = 700، قيمة س = ..... ",
        "options": [
          "450",
          "950",
          "350",
          "550"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "س = 700 - 250 = 450"
      },
      {
        "id": "u2t-10",
        "number": 10,
        "question": "في المعادلة ص - 1,200 = 3,400، قيمة ص = ..... ",
        "options": [
          "4,600",
          "2,200",
          "4,500",
          "3,600"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "ص = 3,400 + 1,200 = 4,600"
      },
      {
        "id": "u2t-11",
        "number": 11,
        "question": "ناتج 7,000 - 3,456 = ..... ",
        "options": [
          "3,544",
          "3,654",
          "3,444",
          "4,544"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "7,000 - 3,456 = 3,544"
      },
      {
        "id": "u2t-12",
        "number": 12,
        "question": "قدّر ناتج 8,325 - 4,710 بالتقريب لأقرب مئة:",
        "options": [
          "3,600",
          "3,700",
          "3,500",
          "4,600"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "8,325 ≈ 8,300 و 4,710 ≈ 4,700 → 8,300 - 4,700 = 3,600"
      },
      {
        "id": "u2t-13",
        "number": 13,
        "question": "في مسألة طرح، المطروح منه يمثل في النموذج الشريطي ..... ",
        "options": [
          "الكل",
          "الجزء المعلوم",
          "الجزء المجهول",
          "ناتج الطرح"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "في الطرح: المطروح منه هو الكل."
      },
      {
        "id": "u2t-14",
        "number": 14,
        "question": "مخزن به 15,600 كجم أرز، صُرف 6,400 كجم ثم ورد 8,200 كجم. كم كجم في المخزن الآن؟",
        "options": [
          "17,400",
          "9,200",
          "30,200",
          "16,400"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "15,600 - 6,400 + 8,200 = 17,400 كجم"
      },
      {
        "id": "u2t-15",
        "number": 15,
        "question": "أي خاصية من خواص الجمع تنطبق أيضًا على عملية الطرح؟",
        "options": [
          "لا شيء منها",
          "الإبدال",
          "الدمج",
          "العنصر المحايد"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "خواص الجمع الثلاث لا تنطبق على الطرح."
      }
    ]
  },
  "checkpoints": [
    {
      "id": "cp-concept-1-ar",
      "title": "تقييم المفهوم الأول: تعزيز القيمة المكانية",
      "subtitle": "الدروس 1 إلى 4: الأعداد الكبيرة وتغيير القيم، الصيغ المتنوعة وتكوين وتحليل الأعداد",
      "timeLimitMinutes": 20,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp1-1-ar",
          "number": 1,
          "question": "الرقم 6 في العدد 6,450,210 يقع في خانة: [امتحان القاهرة 2024]",
          "options": [
            "الملايين",
            "مئات الألوف",
            "عشرات الألوف",
            "المليارات"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "الرقم 6 في خانة الملايين."
        },
        {
          "id": "cp1-2-ar",
          "number": 2,
          "question": "قيمة الرقم 3 في العدد 534,921 هي: [امتحان الجيزة 2024]",
          "options": [
            "30,000",
            "3,000",
            "300,000",
            "300"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3 في خانة عشرات الألوف، قيمتها 30,000."
        },
        {
          "id": "cp1-3-ar",
          "number": 3,
          "question": "أي مما يلي يمثل رقماً؟ [امتحان الإسكندرية 2024]",
          "options": [
            "9",
            "99",
            "تسعة",
            "900"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "9 هو رمز رقمي مفرد."
        },
        {
          "id": "cp1-4-ar",
          "number": 4,
          "question": "أصغر عدد مكون من 10 أرقام هو: [امتحان القليوبية 2024]",
          "options": [
            "1,000,000,000",
            "100,000,000",
            "9,999,999,999",
            "10,000,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "المليار (1,000,000,000) يتكون من 10 أرقام."
        },
        {
          "id": "cp1-5-ar",
          "number": 5,
          "question": "10 أمثال العدد 45,000 = ___ [امتحان الدقهلية 2024]",
          "options": [
            "450,000",
            "45,000",
            "4,500,000",
            "4,500"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "45,000 × 10 = 450,000."
        },
        {
          "id": "cp1-6-ar",
          "number": 6,
          "question": "80 مائة = ___ [امتحان المنوفية 2024]",
          "options": [
            "8,000",
            "800",
            "80,000",
            "80"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "80 × 100 = 8,000."
        },
        {
          "id": "cp1-7-ar",
          "number": 7,
          "question": "الصيغة القياسية للعدد: 5,000,000 + 40,000 + 700 + 3 هي: [امتحان الشرقية 2024]",
          "options": [
            "5,040,703",
            "5,400,703",
            "5,047,003",
            "5,470,003"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,040,703."
        },
        {
          "id": "cp1-8-ar",
          "number": 8,
          "question": "العدد 14 مليوناً و 250 ألفاً و 90 بالصيغة القياسية: [امتحان الغربية 2024]",
          "options": [
            "14,250,090",
            "14,250,900",
            "14,025,090",
            "140,250,090"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "14,250,090."
        },
        {
          "id": "cp1-9-ar",
          "number": 9,
          "question": "الصيغة التحليلية (6 × 100,000) + (8 × 1,000) + (4 × 10) تساوي: [امتحان بورسعيد 2024]",
          "options": [
            "608,040",
            "680,040",
            "608,400",
            "68,040"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "600,000 + 8,000 + 40 = 608,040."
        },
        {
          "id": "cp1-10-ar",
          "number": 10,
          "question": "أكبر عدد يمكن تكوينه من الأرقام [ 4, 0, 7, 2, 9 ] هو: [امتحان الإسماعيلية 2024]",
          "options": [
            "97,420",
            "97,402",
            "94,720",
            "79,420"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "ترتيب الأرقام تنازلياً: 97,420."
        },
        {
          "id": "cp1-11-ar",
          "number": 11,
          "question": "أصغر عدد مكون من 5 أرقام من الأرقام [ 4, 0, 7, 2, 9 ] هو: [امتحان السويس 2024]",
          "options": [
            "20,479",
            "02,479",
            "20,497",
            "24,079"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "نبدأ بـ 2 ثم 0: 20,479."
        },
        {
          "id": "cp1-12-ar",
          "number": 12,
          "question": "3,500,000 = ___ ألفاً: [امتحان الفيوم 2024]",
          "options": [
            "3,500",
            "350",
            "35,000",
            "35"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,500,000 ÷ 1,000 = 3,500."
        },
        {
          "id": "cp1-13-ar",
          "number": 13,
          "question": "قيمة الرقم 4 في 40,000 تساوي ___ ضعفاً لقيمته في 4,000: [امتحان بني سويف 2024]",
          "options": [
            "10",
            "100",
            "1,000",
            "متساويان"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "40,000 ÷ 4,000 = 10 أضعاف."
        },
        {
          "id": "cp1-14-ar",
          "number": 14,
          "question": "الصيغة اللفظية المختصرة للعدد 52,000,000 هي: [امتحان المنيا 2024]",
          "options": [
            "52 مليوناً",
            "اثنان وخمسون مليوناً",
            "520 مائة ألف",
            "5,200 ألف"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "52 مليوناً هي الصيغة اللفظية المختصرة."
        },
        {
          "id": "cp1-15-ar",
          "number": 15,
          "question": "أي عبارة مما يلي صحيحة؟ [امتحان أسيوط 2024]",
          "options": [
            "قيمة الرقم 0 هي دائماً صفر في أي خانة",
            "قيمة الرقم 0 تصبح مليوناً في خانة الملايين",
            "الصفر ليس صيغة عددية",
            "لا يمكن كتابة الصفر في أي عدد"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "قيمة الرقم 0 دائماً صفر أينما وُجد."
        }
      ]
    },
    {
      "id": "cp-concept-2-ar",
      "title": "تقييم المفهوم الثاني: استخدام مفهوم القيمة المكانية",
      "subtitle": "الدروس 5 إلى 8: المقارنة، الترتيب التصاعدي والتنازلي، وقواعد واستراتيجيات التقريب",
      "timeLimitMinutes": 20,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp2-1-ar",
          "number": 1,
          "question": "قارن: 4,560,000 ___ 456,000 [امتحان القاهرة 2024]",
          "options": [
            ">",
            "<",
            "=",
            "≈"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7 أرقام > 6 أرقام."
        },
        {
          "id": "cp2-2-ar",
          "number": 2,
          "question": "قارن: 8 ملايين و 400 ألف ___ 8,400,000 [امتحان الجيزة 2024]",
          "options": [
            "=",
            ">",
            "<",
            "≠"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "الطرفان متطابقان تماماً."
        },
        {
          "id": "cp2-3-ar",
          "number": 3,
          "question": "قارن: (9 × 10,000) + (5 × 100) ___ 95,000 [امتحان الإسكندرية 2024]",
          "options": [
            "<",
            ">",
            "=",
            "لا شيء"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "90,500 < 95,000."
        },
        {
          "id": "cp2-4-ar",
          "number": 4,
          "question": "أي الأعداد الآتية يقع تماماً بين 620,000 و 630,000؟ [امتحان القليوبية 2024]",
          "options": [
            "625,000",
            "619,000",
            "635,000",
            "602,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "625,000 يقع بينهما."
        },
        {
          "id": "cp2-5-ar",
          "number": 5,
          "question": "رتب تصاعدياً: [ 3,450,000 ؛ 950,000 ؛ 3,540,000 ] [امتحان الدقهلية 2024]",
          "options": [
            "950,000 ؛ 3,450,000 ؛ 3,540,000",
            "3,540,000 ؛ 3,450,000 ؛ 950,000",
            "3,450,000 ؛ 950,000 ؛ 3,540,000",
            "950,000 ؛ 3,540,000 ؛ 3,450,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "950,000 (6 أرقام) < 3,450,000 < 3,540,000."
        },
        {
          "id": "cp2-6-ar",
          "number": 6,
          "question": "رتب تنازلياً: [ 1 مليار ، 999 مليون ، 100 مليون ] [امتحان الشرقية 2024]",
          "options": [
            "1 مليار ، 999 مليون ، 100 مليون",
            "100 مليون ، 999 مليون ، 1 مليار",
            "999 مليون ، 1 مليار ، 100 مليون",
            "1 مليار ، 100 مليون ، 999 مليون"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "1,000,000,000 > 999,000,000 > 100,000,000."
        },
        {
          "id": "cp2-7-ar",
          "number": 7,
          "question": "قرب العدد 4,785 لأقرب ألف: [امتحان المنوفية 2024]",
          "options": [
            "5,000",
            "4,000",
            "4,800",
            "4,700"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7 رقم كريم، 4 + 1 = 5 آلاف: 5,000."
        },
        {
          "id": "cp2-8-ar",
          "number": 8,
          "question": "قرب العدد 784,320 لأقرب مائة ألف: [امتحان الغربية 2024]",
          "options": [
            "800,000",
            "700,000",
            "780,000",
            "784,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "8 كريم، فيزيد الـ 7 إلى 8: 800,000."
        },
        {
          "id": "cp2-9-ar",
          "number": 9,
          "question": "نقطة المنتصف بين 5,000 و 6,000 هي: [امتحان بورسعيد 2024]",
          "options": [
            "5,500",
            "5,100",
            "5,250",
            "5,900"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,500 في المنتصف."
        },
        {
          "id": "cp2-10-ar",
          "number": 10,
          "question": "باستخدام استراتيجية نقطة المنتصف، تقريب 5,420 لأقرب ألف هو: [امتحان الإسماعيلية 2024]",
          "options": [
            "5,000",
            "6,000",
            "5,500",
            "5,400"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5,420 يقع أسفل نقطة المنتصف 5,500، فيقرب لـ 5,000."
        },
        {
          "id": "cp2-11-ar",
          "number": 11,
          "question": "أي الأعداد الآتية يقرب إلى 3,000 لأقرب ألف؟ [امتحان السويس 2024]",
          "options": [
            "3,420",
            "3,650",
            "2,350",
            "3,700"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "في 3,420 الرقم 4 بخيل، فيقرب إلى 3,000."
        },
        {
          "id": "cp2-12-ar",
          "number": 12,
          "question": "قرب العدد 9,995 لأقرب عشرة: [امتحان الفيوم 2024]",
          "options": [
            "10,000",
            "9,990",
            "9,900",
            "10,010"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5 كريم، فيزيد 99 عشرة بمقدار 1 فتصبح 100 عشرة = 10,000."
        },
        {
          "id": "cp2-13-ar",
          "number": 13,
          "question": "أكبر عدد مكون من 5 أرقام يقرب إلى 50,000 لأقرب عشرة آلاف هو: [امتحان بني سويف 2024]",
          "options": [
            "54,999",
            "49,999",
            "55,000",
            "59,999"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "الرقم 4 في 54,999 بخيل فيقرب إلى 50,000."
        },
        {
          "id": "cp2-14-ar",
          "number": 14,
          "question": "قارن: 600,000 + 50,000 ___ 65,000 [امتحان أسيوط 2024]",
          "options": [
            ">",
            "<",
            "=",
            "≈"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "650,000 > 65,000."
        },
        {
          "id": "cp2-15-ar",
          "number": 15,
          "question": "في الترتيب التنازلي، إذا كان العدد الأول 9,000,000، فإن الأعداد التالية يجب أن تكون: [امتحان سوهاج 2024]",
          "options": [
            "أصغر من أو تساوي 9,000,000",
            "أكبر من 9,000,000",
            "تساوي 10,000,000",
            "أي عدد"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "التنازلي يبدأ بالأكبر وينخفض."
        }
      ]
    },
{
      "id": "cp-u2-concept-1",
      "title": "تقييم المفهوم الأول (إستراتيجيات الجمع والطرح)",
      "subtitle": "الدروس 1 إلى 3: خواص الجمع، الجمع والطرح مع إعادة التسمية والتقدير",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u2-c1-1",
          "number": 1,
          "question": "25 + 75 = 75 + 25 تُسمّى خاصية ..... ",
          "options": [
            "الإبدال",
            "الدمج",
            "العنصر المحايد الجمعي",
            "التوزيع"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "تبادل مكان العددين = الإبدال."
        },
        {
          "id": "cp-u2-c1-2",
          "number": 2,
          "question": "0 + 450 = 450 تُسمّى خاصية ..... ",
          "options": [
            "الإبدال",
            "الدمج",
            "العنصر المحايد الجمعي",
            "التوزيع"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "جمع الصفر = العنصر المحايد الجمعي."
        },
        {
          "id": "cp-u2-c1-3",
          "number": 3,
          "question": "18 + (22 + 35) = (18 + 22) + 35 تُسمّى خاصية ..... ",
          "options": [
            "الإبدال",
            "الدمج",
            "العنصر المحايد الجمعي",
            "التوزيع"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "تغيير مكان الأقواس = الدمج."
        },
        {
          "id": "cp-u2-c1-4",
          "number": 4,
          "question": "العدد الذي إذا أُضيف إلى أي عدد كان الناتج العدد نفسه هو ..... ",
          "options": [
            "1",
            "0",
            "10",
            "100"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "العنصر المحايد الجمعي هو الصفر."
        },
        {
          "id": "cp-u2-c1-5",
          "number": 5,
          "question": "أي خواص الجمع التالية تنطبق على عملية الطرح؟",
          "options": [
            "الإبدال",
            "الدمج",
            "العنصر المحايد",
            "لا شيء منها"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "خواص الجمع لا تنطبق على الطرح."
        },
        {
          "id": "cp-u2-c1-6",
          "number": 6,
          "governorate": "القاهرة 2026",
          "question": "3,456 + 2,175 = ..... ",
          "options": [
            "5,631",
            "5,521",
            "5,621",
            "4,631"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,456 + 2,175 = 5,631"
        },
        {
          "id": "cp-u2-c1-7",
          "number": 7,
          "question": "48,253 + 6,947 = ..... ",
          "options": [
            "55,200",
            "55,190",
            "54,200",
            "55,210"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "48,253 + 6,947 = 55,200"
        },
        {
          "id": "cp-u2-c1-8",
          "number": 8,
          "question": "قدّر ناتج 4,563 + 2,148 بالتقريب لأقرب ألف:",
          "options": [
            "6,000",
            "7,000",
            "6,700",
            "5,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "4,563 ≈ 5,000 و 2,148 ≈ 2,000 → 7,000"
        },
        {
          "id": "cp-u2-c1-9",
          "number": 9,
          "question": "7,204 - 3,618 = ..... ",
          "options": [
            "3,586",
            "3,596",
            "3,486",
            "4,586"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "7,204 - 3,618 = 3,586"
        },
        {
          "id": "cp-u2-c1-10",
          "number": 10,
          "question": "60,000 - 24,375 = ..... ",
          "options": [
            "35,625",
            "36,625",
            "35,725",
            "44,375"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "60,000 - 24,375 = 35,625"
        },
        {
          "id": "cp-u2-c1-11",
          "number": 11,
          "question": "قدّر ناتج 5,741 - 2,356 بالتقريب لأقرب ألف:",
          "options": [
            "3,000",
            "4,000",
            "3,400",
            "2,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "5,741 ≈ 6,000 و 2,356 ≈ 2,000 → 4,000"
        },
        {
          "id": "cp-u2-c1-12",
          "number": 12,
          "governorate": "الجيزة 2026",
          "question": "ناتج 36,815 + 10,525 = ..... ",
          "options": [
            "47,340",
            "47,240",
            "46,340",
            "47,330"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "36,815 + 10,525 = 47,340"
        },
        {
          "id": "cp-u2-c1-13",
          "number": 13,
          "question": "ناتج 6,069 - 3,182 = ..... ",
          "options": [
            "2,887",
            "2,977",
            "2,787",
            "3,887"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "6,069 - 3,182 = 2,887"
        },
        {
          "id": "cp-u2-c1-14",
          "number": 14,
          "question": "ناتج 886,009 - 153,672 = ..... ",
          "options": [
            "732,337",
            "733,337",
            "732,237",
            "731,337"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "886,009 - 153,672 = 732,337"
        },
        {
          "id": "cp-u2-c1-15",
          "number": 15,
          "question": "استخدم الخواص لإيجاد ناتج: 80 + 12 + 20",
          "options": [
            "112",
            "102",
            "110",
            "92"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "= (80 + 20) + 12 = 100 + 12 = 112"
        }
      ]
    },
{
      "id": "cp-u2-concept-2",
      "title": "تقييم المفهوم الثاني (النماذج الشريطية والمسائل متعددة الخطوات)",
      "subtitle": "الدروس 4 و 5: النماذج الشريطية والمتغيرات، مسائل متعددة الخطوات",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u2-c2-1",
          "number": 1,
          "question": "في مسائل الجمع، يكون ناتج الجمع هو ..... ",
          "options": [
            "الجزء",
            "الكل",
            "المتغير دائمًا",
            "المطروح منه"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "ناتج الجمع هو الكل."
        },
        {
          "id": "cp-u2-c2-2",
          "number": 2,
          "question": "في مسائل الطرح، يكون المطروح منه هو ..... ",
          "options": [
            "الجزء",
            "الكل",
            "ناتج الطرح",
            "المتغير دائمًا"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "المطروح منه هو الكل."
        },
        {
          "id": "cp-u2-c2-3",
          "number": 3,
          "question": "في المعادلة س + 400 = 900، قيمة س = ..... ",
          "options": [
            "500",
            "1,300",
            "400",
            "600"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "س = 900 - 400 = 500"
        },
        {
          "id": "cp-u2-c2-4",
          "number": 4,
          "question": "في المعادلة ص - 350 = 250، قيمة ص = ..... ",
          "options": [
            "100",
            "600",
            "500",
            "150"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "ص = 250 + 350 = 600"
        },
        {
          "id": "cp-u2-c2-5",
          "number": 5,
          "question": "في المعادلة 1,000 - م = 650، قيمة م = ..... ",
          "options": [
            "350",
            "1,650",
            "450",
            "250"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "م = 1,000 - 650 = 350"
        },
        {
          "id": "cp-u2-c2-6",
          "number": 6,
          "governorate": "الدقهلية 2026",
          "question": "في المعادلة ع - 3,400 = 1,600، قيمة ع = ..... ",
          "options": [
            "1,800",
            "4,000",
            "5,000",
            "6,000"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "ع = 3,400 + 1,600 = 5,000"
        },
        {
          "id": "cp-u2-c2-7",
          "number": 7,
          "question": "مع سمير 900 جنيه اشترى لعبة بـ 375 جنيهًا. كم بقي معه؟",
          "options": [
            "525",
            "625",
            "1,275",
            "475"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "900 - 375 = 525 جنيهًا"
        },
        {
          "id": "cp-u2-c2-8",
          "number": 8,
          "question": "في فصل 28 ولدًا و 24 بنتًا، غاب اليوم 5 تلاميذ. كم تلميذًا حضر؟",
          "options": [
            "47",
            "52",
            "57",
            "42"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "28 + 24 - 5 = 47 تلميذًا"
        },
        {
          "id": "cp-u2-c2-9",
          "number": 9,
          "question": "مع رانيا 2,400 جنيه، أعطتها أمها 800 جنيه، ثم اشترت حذاءً بـ 1,250 جنيهًا. كم بقي معها؟",
          "options": [
            "1,950",
            "3,200",
            "2,050",
            "1,850"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "2,400 + 800 - 1,250 = 1,950 جنيهًا"
        },
        {
          "id": "cp-u2-c2-10",
          "number": 10,
          "question": "في المعادلة ب + 2,519 = 5,736، قيمة ب = ..... ",
          "options": [
            "3,217",
            "8,255",
            "3,117",
            "3,227"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "ب = 5,736 - 2,519 = 3,217"
        },
        {
          "id": "cp-u2-c2-11",
          "number": 11,
          "question": "قطار به 3,680 راكبًا، نزل 1,300 ثم نزل 586. كم راكبًا بقي؟",
          "options": [
            "1,794",
            "2,380",
            "1,894",
            "5,566"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "3,680 - 1,300 - 586 = 1,794 راكبًا"
        },
        {
          "id": "cp-u2-c2-12",
          "number": 12,
          "question": "كلمة «الفرق بين» في المسألة تدل غالبًا على عملية ..... ",
          "options": [
            "الجمع",
            "الطرح",
            "الجمع ثم الطرح",
            "التقريب"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "«الفرق» من الكلمات الدالة على الطرح."
        },
        {
          "id": "cp-u2-c2-13",
          "number": 13,
          "question": "مكتبة بها 8,921 كتابًا، منها 1,500 علوم و 2,350 قصص والباقي لغة عربية. كم كتاب لغة عربية؟",
          "options": [
            "5,071",
            "7,421",
            "3,850",
            "6,571"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "8,921 - (1,500 + 2,350) = 5,071 كتابًا"
        },
        {
          "id": "cp-u2-c2-14",
          "number": 14,
          "question": "في المعادلة 950 - ل = 750، قيمة ل = ..... ",
          "options": [
            "200",
            "1,700",
            "300",
            "250"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "ل = 950 - 750 = 200"
        },
        {
          "id": "cp-u2-c2-15",
          "number": 15,
          "question": "مع مروة 15,300 جنيه اشترت هدية بـ 6,400 جنيه. كم بقي معها؟",
          "options": [
            "8,900",
            "9,900",
            "21,700",
            "8,800"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "15,300 - 6,400 = 8,900 جنيه"
        }
      ]
    }
  ]
};

window.CURRICULUM_DATA = window.CURRICULUM_DATA_EN;

window.getCurriculumData = function(lang, subject) {
  const s = subject || (window.state && window.state.currentSubject) || (typeof state !== 'undefined' && state.currentSubject) || 'math';
  if (s === 'science') {
    return (lang === 'ar' && window.SCIENCE_DATA_AR) ? window.SCIENCE_DATA_AR : (window.SCIENCE_DATA_EN || window.CURRICULUM_DATA_EN);
  }
  if (s === 'english') {
    return (lang === 'ar' && window.ENGLISH_DATA_AR) ? window.ENGLISH_DATA_AR : (window.ENGLISH_DATA_EN || window.CURRICULUM_DATA_EN);
  }
  if (lang === 'ar') {
    return window.CURRICULUM_DATA_AR;
  }
  return window.CURRICULUM_DATA_EN;
};

