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
    },
{
      "id": "u3-l1",
      "number": "Lesson 1",
      "title": "Measuring Length",
      "subtitle": "Units of length and converting between them",
      "concept": "Unit 3 - Concept 1: Metric Measurement",
      "parts": [
        {
          "id": "part-u3-1-1",
          "title": "Part 1: Units of Length",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Length is measured using several units; we choose the one that suits the object being measured:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">1) Kilometer (km)</h4><p class=\"text-xs text-sky-800\">Measures very long lengths and distances, like the length of a road or a bridge.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">2) Meter (m)</h4><p class=\"text-xs text-emerald-800\">Measures relatively long objects, like the height of a door or a tree.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">3) Decimeter (dm)</h4><p class=\"text-xs text-amber-800\">Measures medium-length objects, like the length of a window or an umbrella.</p></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">4) Centimeter (cm)</h4><p class=\"text-xs text-rose-800\">Measures short objects, like the length of a brush or a key.</p></div><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-3 shadow-sm md:col-span-2\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">5) Millimeter (mm)</h4><p class=\"text-xs text-violet-800\">Measures very short objects, like the length of a bee or the tip of a pen.</p></div></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 Vocabulary Box:</p><p class=\"text-xs text-blue-800 mt-1\">kilometer, meter, decimeter, centimeter, millimeter.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 91)",
            "problem": "Choose the suitable unit (km, m, cm, mm) to measure the length of each of the following:",
            "steps": [
              {
                "item": "Length of a pencil",
                "explanation": "Centimeter (cm) — a short object."
              },
              {
                "item": "Length of an ant",
                "explanation": "Millimeter (mm) — a very short object."
              },
              {
                "item": "Length of a swimming pool",
                "explanation": "Meter (m) — relatively long."
              },
              {
                "item": "Length of a paper clip",
                "explanation": "Millimeter (mm) — very small."
              },
              {
                "item": "Distance between Cairo and Alexandria",
                "explanation": "Kilometer (km) — a very long distance."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-1",
              "question": "The suitable unit to measure the length of the school fence is ..... ",
              "options": [
                "meter",
                "millimeter",
                "kilometer",
                "decimeter"
              ],
              "correctIndex": 0,
              "explanation": "A school fence is relatively long, so it is measured in meters."
            },
            {
              "id": "chk-u3-1-2",
              "question": "The suitable unit to measure the length of a pen tip is ..... ",
              "options": [
                "meter",
                "centimeter",
                "millimeter",
                "kilometer"
              ],
              "correctIndex": 2,
              "explanation": "A pen tip is very short, so it is measured in millimeters."
            }
          ]
        },
        {
          "id": "part-u3-1-2",
          "title": "Part 2: Converting Between Units of Length",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">The relationships between units of length:</p><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 km = 1,000 m &nbsp;•&nbsp; 1 m = 10 dm &nbsp;•&nbsp; 1 dm = 10 cm</p><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base mt-2\" dir=\"ltr\">1 cm = 10 mm &nbsp;•&nbsp; 1 m = 100 cm &nbsp;•&nbsp; 1 m = 1,000 mm</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">From larger to smaller ⬇️</p><p class=\"text-xs text-emerald-800\">We use <strong>multiplication</strong>.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">From smaller to larger ⬆️</p><p class=\"text-xs text-amber-800\">We use <strong>division</strong>.</p></div></div><div class=\"bg-rose-50 border-l-4 border-rose-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ Common mistake:</p><p class=\"text-xs text-rose-800 mt-1\">When converting between metric units of length, do not use division instead of multiplication or the other way around.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 2 (El Moasser p. 89)",
            "problem": "Complete the following:",
            "steps": [
              {
                "item": "3 km = ..... m",
                "explanation": "3 km = 3,000 m; because: 3 × 1,000 = 3,000 (larger to smaller: multiply)."
              },
              {
                "item": "16 m = ..... dm",
                "explanation": "16 m = 160 dm; because: 16 × 10 = 160."
              },
              {
                "item": "32 dm = ..... cm",
                "explanation": "32 dm = 320 cm; because: 32 × 10 = 320."
              },
              {
                "item": "25 m = ..... cm",
                "explanation": "25 m = 2,500 cm; because: 25 × 100 = 2,500."
              },
              {
                "item": "440 cm = ..... dm",
                "explanation": "440 cm = 44 dm; because: 440 ÷ 10 = 44 (smaller to larger: divide)."
              },
              {
                "item": "15,000 m = ..... km",
                "explanation": "15,000 m = 15 km; because: 15,000 ÷ 1,000 = 15."
              },
              {
                "item": "1,200 cm = ..... m",
                "explanation": "1,200 cm = 12 m; because: 1,200 ÷ 100 = 12."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-3",
              "question": "7 km = ..... m",
              "options": [
                "70",
                "700",
                "7,000",
                "70,000"
              ],
              "correctIndex": 2,
              "explanation": "7 × 1,000 = 7,000 m."
            },
            {
              "id": "chk-u3-1-4",
              "question": "900 cm = ..... m",
              "options": [
                "9",
                "90",
                "900",
                "9,000"
              ],
              "correctIndex": 0,
              "explanation": "900 ÷ 100 = 9 m."
            }
          ]
        },
        {
          "id": "part-u3-1-3",
          "title": "Part 3: Writing Length with Two Units, Comparing and Ordering",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">A single length can be written using two units by splitting the measurement into two parts:</p><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">349 cm = 300 cm + 49 cm = 3 m 49 cm</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">2,815 m = 2,000 m + 815 m = 2 km 815 m</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">5 m 98 cm = 500 cm + 98 cm = 598 cm</p></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Golden rule:</p><p class=\"text-xs text-blue-800 mt-1\">When comparing or ordering, convert all units to the same unit first.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 90)",
            "problem": "Order the following lengths ascendingly: 5 meters, 5,000 cm, 5 kilometers, 5 cm",
            "steps": [
              {
                "item": "Convert everything to the same unit (cm)",
                "explanation": "5 meters = 500 cm, 5 kilometers = 500,000 cm; 5,000 cm and 5 cm stay as they are."
              },
              {
                "item": "Compare",
                "explanation": "5 cm < 500 cm (5 meters) < 5,000 cm < 500,000 cm (5 kilometers)."
              },
              {
                "item": "Ascending order",
                "explanation": "5 cm, 5 meters, 5,000 cm, 5 kilometers."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-5",
              "question": "2 m, 6 cm = ..... cm",
              "options": [
                "26",
                "206",
                "260",
                "2,006"
              ],
              "correctIndex": 1,
              "explanation": "2 m = 200 cm; 200 + 6 = 206 cm."
            },
            {
              "id": "chk-u3-1-6",
              "question": "Complete using (> , < or =): 5 km ..... 4,000 m",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 0,
              "explanation": "5 km = 5,000 m, and 5,000 > 4,000."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 1 (Measuring Length)",
        "questions": [
          {
            "id": "fp-u3-1-1",
            "question": "The unit for measuring very long lengths and distances is the ..... ",
            "options": [
              "meter",
              "kilometer",
              "centimeter",
              "millimeter"
            ],
            "correctIndex": 1,
            "explanation": "The kilometer measures very long distances like the length of a road."
          },
          {
            "id": "fp-u3-1-2",
            "question": "1 m = ..... cm",
            "options": [
              "10",
              "100",
              "1,000",
              "60"
            ],
            "correctIndex": 1,
            "explanation": "One meter equals 100 centimeters."
          },
          {
            "id": "fp-u3-1-3",
            "question": "4 km, 300 m = ..... m",
            "options": [
              "700",
              "4,300",
              "43,000",
              "3,400"
            ],
            "correctIndex": 1,
            "explanation": "4 km = 4,000 m; 4,000 + 300 = 4,300 m."
          },
          {
            "id": "fp-u3-1-4",
            "question": "7,056 m = ..... km, ..... m",
            "options": [
              "7 km, 56 m",
              "70 km, 56 m",
              "7 km, 560 m",
              "705 km, 6 m"
            ],
            "correctIndex": 0,
            "explanation": "7,056 = 7,000 + 56 = 7 km and 56 m."
          },
          {
            "id": "fp-u3-1-5",
            "question": "When converting from a larger unit to a smaller unit we use ..... ",
            "options": [
              "division",
              "multiplication",
              "addition",
              "subtraction"
            ],
            "correctIndex": 1,
            "explanation": "From larger to smaller: multiply."
          },
          {
            "id": "fp-u3-1-6",
            "question": "98 cm = ..... mm",
            "options": [
              "9.8",
              "980",
              "9,800",
              "908"
            ],
            "correctIndex": 1,
            "explanation": "98 × 10 = 980 mm."
          },
          {
            "id": "fp-u3-1-7",
            "question": "17 m = ..... cm",
            "options": [
              "170",
              "1,700",
              "17,000",
              "107"
            ],
            "correctIndex": 1,
            "explanation": "17 × 100 = 1,700 cm."
          },
          {
            "id": "fp-u3-1-8",
            "question": "320 mm = ..... cm",
            "options": [
              "32",
              "3,200",
              "320",
              "3.2"
            ],
            "correctIndex": 0,
            "explanation": "From smaller to larger: divide; 320 ÷ 10 = 32 cm."
          },
          {
            "id": "fp-u3-1-9",
            "question": "A bird flew upward a distance of 412 cm. The distance in meters and centimeters together = ..... ",
            "options": [
              "41 m, 2 cm",
              "4 m, 12 cm",
              "4 m, 2 cm",
              "40 m, 12 cm"
            ],
            "correctIndex": 1,
            "explanation": "412 cm = 400 cm + 12 cm = 4 m and 12 cm."
          },
          {
            "id": "fp-u3-1-10",
            "question": "Nour needs a 20 cm wire and has 420 mm of wire. Is what she has enough?",
            "options": [
              "Not enough, she needs more wire",
              "Exactly enough",
              "Enough with 22 cm left over",
              "Enough with 2 cm left over"
            ],
            "correctIndex": 2,
            "explanation": "420 mm = 42 cm, and 42 > 20; enough with 42 - 20 = 22 cm left over."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 1 Quiz (Measuring Length)",
        "description": "Questions from governorate exams — El Moasser p. 93.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-1-1",
            "number": 1,
            "governorate": "Dakahlia 2026",
            "question": "7 km = ..... m",
            "options": [
              "700",
              "7,000",
              "70,000",
              "700,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "7 × 1,000 = 7,000 m."
          },
          {
            "id": "q-u3-1-2",
            "number": 2,
            "governorate": "Ismailia 2024",
            "question": "To write 50 mm in centimeters we ..... ",
            "options": [
              "multiply by 10",
              "divide by 10",
              "add 10",
              "subtract 10"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "From a smaller unit (mm) to a larger one (cm): divide by 10; 50 ÷ 10 = 5 cm."
          },
          {
            "id": "q-u3-1-3",
            "number": 3,
            "governorate": "Red Sea 2026",
            "question": "8 m, 46 cm = ..... cm",
            "options": [
              "846",
              "684",
              "648",
              "486"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 m = 800 cm; 800 + 46 = 846 cm."
          },
          {
            "id": "q-u3-1-4",
            "number": 4,
            "governorate": "Cairo 2026",
            "question": "6 kilometers, 65 meters = ..... meters",
            "options": [
              "566",
              "665",
              "6,000",
              "6,065"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "6 km = 6,000 m; 6,000 + 65 = 6,065 m."
          },
          {
            "id": "q-u3-1-5",
            "number": 5,
            "governorate": "Alexandria 2026",
            "question": "825 cm = ..... meters + 25 cm",
            "options": [
              "52",
              "10",
              "8",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "825 cm = 800 cm + 25 cm = 8 m + 25 cm."
          },
          {
            "id": "q-u3-1-6",
            "number": 6,
            "governorate": "Fayoum 2026",
            "question": "5,000 meters = ..... km",
            "options": [
              "50",
              "500",
              "5",
              "5,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "5,000 ÷ 1,000 = 5 km."
          },
          {
            "id": "q-u3-1-7",
            "number": 7,
            "governorate": "Luxor 2026",
            "question": "130 cm = ..... dm",
            "options": [
              "13",
              "130",
              "150",
              "300"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "130 ÷ 10 = 13 dm."
          },
          {
            "id": "q-u3-1-8",
            "number": 8,
            "governorate": "Suez 2026",
            "question": "How many centimeters are in 5 meters?",
            "options": [
              "50",
              "500",
              "5,000",
              "55"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "5 × 100 = 500 cm."
          },
          {
            "id": "q-u3-1-9",
            "number": 9,
            "governorate": "Assiut 2026",
            "question": "A building is 15 meters and 80 cm tall. What is its height in centimeters?",
            "options": [
              "1,580 cm",
              "15,080 cm",
              "1,508 cm",
              "158 cm"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "15 m = 1,500 cm; 1,500 + 80 = 1,580 cm."
          },
          {
            "id": "q-u3-1-10",
            "number": 10,
            "governorate": "Qalyubia 2026",
            "question": "Order ascendingly: 90 centimeters, 90 kilometers, 90 millimeters, 90 meters",
            "options": [
              "90 cm, 90 mm, 90 m, 90 km",
              "90 mm, 90 cm, 90 m, 90 km",
              "90 km, 90 m, 90 cm, 90 mm",
              "90 mm, 90 m, 90 cm, 90 km"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "With the same number 90, units ascending: mm, then cm, then m, then km."
          }
        ]
      }
    },
{
      "id": "u3-l2",
      "number": "Lesson 2",
      "title": "Measuring Mass",
      "subtitle": "Units of mass and converting between them",
      "concept": "Unit 3 - Concept 1: Metric Measurement",
      "parts": [
        {
          "id": "part-u3-2-1",
          "title": "Part 1: Units of Mass",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Mass is measured using several units:</p><div class=\"grid grid-cols-1 md:grid-cols-3 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">1) Ton</h4><p class=\"text-xs text-sky-800\">Measures the mass of very heavy things, like an elephant, a ship, or a wheat harvest.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">2) Kilogram (kg)</h4><p class=\"text-xs text-emerald-800\">Measures relatively heavy things, like a pupil's mass or a sack of rice.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">3) Gram (g)</h4><p class=\"text-xs text-amber-800\">Measures light things, like a gold ring or a pencil.</p></div></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 Vocabulary Box:</p><p class=\"text-xs text-blue-800 mt-1\">mass, ton, kilogram, gram.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 96)",
            "problem": "Write the suitable unit to measure the mass of each of the following:",
            "steps": [
              {
                "item": "A cat",
                "explanation": "Kilogram (kg)."
              },
              {
                "item": "A basket of vegetables",
                "explanation": "Kilogram (kg)."
              },
              {
                "item": "A gold ring",
                "explanation": "Gram (g)."
              },
              {
                "item": "A whale",
                "explanation": "Ton."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-1",
              "question": "The suitable unit to measure the mass of an elephant is the ..... ",
              "options": [
                "gram",
                "kilogram",
                "ton",
                "meter"
              ],
              "correctIndex": 2,
              "explanation": "An elephant is very heavy, so it is measured in tons."
            },
            {
              "id": "chk-u3-2-2",
              "question": "The suitable unit to measure the mass of a gold ring is the ..... ",
              "options": [
                "ton",
                "kilogram",
                "gram",
                "meter"
              ],
              "correctIndex": 2,
              "explanation": "A ring is light, so it is measured in grams."
            }
          ]
        },
        {
          "id": "part-u3-2-2",
          "title": "Part 2: Converting Between Units of Mass",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 ton = 1,000 kg &nbsp;•&nbsp; 1 kg = 1,000 g</p><p class=\"text-sky-800 text-xs mt-2\">(Extra fact: to convert from tons to grams, multiply by 1,000,000)</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">From larger to smaller ⬇️</p><p class=\"text-xs text-emerald-800\">Multiply by 1,000.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">From smaller to larger ⬆️</p><p class=\"text-xs text-amber-800\">Divide by 1,000.</p></div></div><div class=\"bg-rose-50 border-l-4 border-rose-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ Common mistake:</p><p class=\"text-xs text-rose-800 mt-1\">When converting 7 kg and 20 g to grams only, do not merge the digits directly. Remember that 1 kilogram = 1,000 grams: 7 kg and 20 g = 7,020 g, not 720 g.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 95)",
            "problem": "Complete the following:",
            "steps": [
              {
                "item": "7 kg = ..... g",
                "explanation": "7 kg = 7,000 g; because: 7 × 1,000 = 7,000."
              },
              {
                "item": "14 tons = ..... kg",
                "explanation": "14 tons = 14,000 kg; because: 14 × 1,000 = 14,000."
              },
              {
                "item": "90,000 g = ..... kg",
                "explanation": "90,000 g = 90 kg; because: 90,000 ÷ 1,000 = 90."
              },
              {
                "item": "34,000 kg = ..... tons",
                "explanation": "34,000 kg = 34 tons; because: 34,000 ÷ 1,000 = 34."
              },
              {
                "item": "Half a kg = ..... g",
                "explanation": "Half a kg = 500 g; because 1,000 ÷ 2 = 500."
              },
              {
                "item": "Quarter of a ton = ..... kg",
                "explanation": "Quarter of a ton = 250 kg; because 1,000 ÷ 4 = 250."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-3",
              "question": "9 kg = ..... g",
              "options": [
                "90",
                "900",
                "9,000",
                "90,000"
              ],
              "correctIndex": 2,
              "explanation": "9 × 1,000 = 9,000 g."
            },
            {
              "id": "chk-u3-2-4",
              "question": "12,000 g = ..... kg",
              "options": [
                "12",
                "120",
                "1,200",
                "12,000"
              ],
              "correctIndex": 0,
              "explanation": "12,000 ÷ 1,000 = 12 kg."
            }
          ]
        },
        {
          "id": "part-u3-2-3",
          "title": "Part 3: Adding, Subtracting and Comparing Masses",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Golden rule:</p><p class=\"text-xs text-blue-800 mt-1\">When adding, subtracting, comparing or ordering, convert all units to the same unit first.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">12 kg + 150 g = 12,000 g + 150 g = 12,150 g</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">3 tons - 570 kg = 3,000 kg - 570 kg = 2,430 kg</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 96)",
            "problem": "Iman bought 4 kilograms and 250 grams of strawberries. Rewrite this mass in grams.",
            "steps": [
              {
                "item": "Convert kilograms to grams",
                "explanation": "4 kg = 4 × 1,000 = 4,000 g."
              },
              {
                "item": "Add",
                "explanation": "4,000 + 250 = 4,250 g."
              },
              {
                "item": "Answer",
                "explanation": "4 kilograms and 250 grams = 4,250 g."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-5",
              "question": "Nour has two cats: the first has a mass of 3 kg and the second 2,700 g. Which cat is heavier?",
              "options": [
                "The first",
                "The second",
                "They are equal"
              ],
              "correctIndex": 0,
              "explanation": "3 kg = 3,000 g > 2,700 g, so the first cat is heavier."
            },
            {
              "id": "chk-u3-2-6",
              "question": "2 kg + 456 g = ..... ",
              "options": [
                "2,456 g",
                "458 g",
                "2,045 g",
                "24,056 g"
              ],
              "correctIndex": 0,
              "explanation": "2 kg = 2,000 g; 2,000 + 456 = 2,456 g."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 2 (Measuring Mass)",
        "questions": [
          {
            "id": "fp-u3-2-1",
            "question": "1 ton = ..... kg",
            "options": [
              "100",
              "1,000",
              "10",
              "10,000"
            ],
            "correctIndex": 1,
            "explanation": "One ton equals 1,000 kilograms."
          },
          {
            "id": "fp-u3-2-2",
            "question": "2 tons = ..... kg",
            "options": [
              "2",
              "20",
              "200",
              "2,000"
            ],
            "correctIndex": 3,
            "explanation": "2 × 1,000 = 2,000 kg."
          },
          {
            "id": "fp-u3-2-3",
            "question": "3 kg, 300 g = ..... g",
            "options": [
              "303",
              "330",
              "3,300",
              "300,300"
            ],
            "correctIndex": 2,
            "explanation": "3 kg = 3,000 g; 3,000 + 300 = 3,300 g."
          },
          {
            "id": "fp-u3-2-4",
            "question": "8,000 g = 7 kg + ..... ",
            "options": [
              "1 g",
              "1,000 g",
              "10 kg",
              "1,000 kg"
            ],
            "correctIndex": 1,
            "explanation": "8,000 - 7,000 = 1,000 g."
          },
          {
            "id": "fp-u3-2-5",
            "question": "A family consumes 2,500 grams of sugar weekly. The mass in kilograms and grams = ..... ",
            "options": [
              "2 kg, 500 g",
              "25 kg",
              "2 kg, 50 g",
              "250 kg"
            ],
            "correctIndex": 0,
            "explanation": "2,500 = 2,000 + 500 = 2 kg and 500 g."
          },
          {
            "id": "fp-u3-2-6",
            "question": "Complete using (> , < or =): 4 kg ..... 4,000 g",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 2,
            "explanation": "4 kg = 4 × 1,000 = 4,000 g."
          },
          {
            "id": "fp-u3-2-7",
            "question": "Complete using (> , < or =): 5 tons ..... 4,555 kg",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 0,
            "explanation": "5 tons = 5,000 kg > 4,555 kg."
          },
          {
            "id": "fp-u3-2-8",
            "question": "If: 5,000 g = 2 kg + x, then the value of x in grams = ..... ",
            "options": [
              "3,000",
              "2,000",
              "5,000",
              "300"
            ],
            "correctIndex": 0,
            "explanation": "x = 5,000 - 2,000 = 3,000 g."
          },
          {
            "id": "fp-u3-2-9",
            "question": "A grocer sold an amount of butter with a mass of 15 kilograms and 50 grams. The mass in grams = ..... ",
            "options": [
              "15,050 g",
              "1,550 g",
              "15,500 g",
              "150,050 g"
            ],
            "correctIndex": 0,
            "explanation": "15 kg = 15,000 g; 15,000 + 50 = 15,050 g."
          },
          {
            "id": "fp-u3-2-10",
            "question": "A cook needs 5,875 grams of rice and has 6 kg available. Is the available amount enough?",
            "options": [
              "Not enough",
              "Exactly enough",
              "Enough with 125 g left over",
              "Enough with 1,000 g left over"
            ],
            "correctIndex": 2,
            "explanation": "6 kg = 6,000 g, and 6,000 - 5,875 = 125 g left over."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 2 Quiz (Measuring Mass)",
        "description": "Questions from governorate exams — El Moasser p. 99.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-2-1",
            "number": 1,
            "governorate": "Assiut 2026",
            "question": "The suitable unit to measure the mass of a gold ring is the ..... ",
            "options": [
              "ton",
              "kilogram",
              "gram",
              "meter"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "A ring is light, so it is measured in grams."
          },
          {
            "id": "q-u3-2-2",
            "number": 2,
            "governorate": "Port Said 2026",
            "question": "45 tons = ..... kg",
            "options": [
              "45,000",
              "4,500",
              "450",
              "45"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "45 × 1,000 = 45,000 kg."
          },
          {
            "id": "q-u3-2-3",
            "number": 3,
            "governorate": "Cairo 2026",
            "question": "20 kg = ..... g",
            "options": [
              "200,000",
              "20,000",
              "2,000",
              "200"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "20 × 1,000 = 20,000 g."
          },
          {
            "id": "q-u3-2-4",
            "number": 4,
            "governorate": "Monufia 2026",
            "question": "8,000 g = ..... kg",
            "options": [
              "8",
              "80",
              "800",
              "1,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,000 ÷ 1,000 = 8 kg."
          },
          {
            "id": "q-u3-2-5",
            "number": 5,
            "governorate": "Qalyubia 2025",
            "question": "Complete using (> , < or =): 3,500 g ..... 3 kg",
            "options": [
              "=",
              ">",
              "<",
              "other"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 kg = 3,000 g, and 3,500 > 3,000."
          },
          {
            "id": "q-u3-2-6",
            "number": 6,
            "governorate": "Port Said 2026",
            "question": "3 kilograms - 1,500 grams = ..... grams",
            "options": [
              "1,500",
              "2,500",
              "3,000",
              "4,500"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 kg = 3,000 g; 3,000 - 1,500 = 1,500 g."
          },
          {
            "id": "q-u3-2-7",
            "number": 7,
            "governorate": "Cairo 2025",
            "question": "If: 8,000 g = 5 kg + x, then the value of x = ..... ",
            "options": [
              "3 g",
              "3,000 g",
              "3 kg",
              "13 kg"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "x = 8,000 - 5,000 = 3,000 g."
          },
          {
            "id": "q-u3-2-8",
            "number": 8,
            "governorate": "Luxor 2026",
            "question": "2 kilograms + 350 grams = ..... grams",
            "options": [
              "2,350",
              "3,250",
              "3,520",
              "5,203"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 kg = 2,000 g; 2,000 + 350 = 2,350 g."
          },
          {
            "id": "q-u3-2-9",
            "number": 9,
            "governorate": "Luxor 2026",
            "question": "5 kg + 9 g = ..... g",
            "options": [
              "509",
              "590",
              "5,009",
              "5,900"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "5 kg = 5,000 g; 5,000 + 9 = 5,009 g."
          },
          {
            "id": "q-u3-2-10",
            "number": 10,
            "governorate": "Qalyubia 2025",
            "question": "9 and a half kilograms = ..... g",
            "options": [
              "95",
              "950",
              "9,000",
              "9,500"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "9 kg = 9,000 g and half a kg = 500 g; 9,000 + 500 = 9,500 g."
          }
        ]
      }
    },
{
      "id": "u3-l3",
      "number": "Lesson 3",
      "title": "Units of Capacity",
      "subtitle": "The liter and the milliliter and converting between them",
      "concept": "Unit 3 - Concept 1: Metric Measurement",
      "parts": [
        {
          "id": "part-u3-3-1",
          "title": "Part 1: Capacity and Its Units",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">What is capacity?</h4><p class=\"text-sm text-sky-800\">It is the amount of liquid that a bottle, a cup, or a tube can hold.</p></div><p class=\"text-base text-gray-700 leading-relaxed\">Capacity is measured using several units:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">1) Liter (L)</h4><p class=\"text-xs text-emerald-800\">Measures the capacity of large containers, like a water bottle, a juice bottle, or a milk carton.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">2) Milliliter (mL)</h4><p class=\"text-xs text-amber-800\">Measures the capacity of small containers, like a medicine bottle, a coffee cup, or eye drops.</p></div></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 Vocabulary Box:</p><p class=\"text-xs text-blue-800 mt-1\">capacity, liter, milliliter.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 1 (El Moasser p. 100)",
            "problem": "Complete the following: (1 liter = 1,000 mL)",
            "steps": [
              {
                "item": "7 liters = ..... mL",
                "explanation": "7 liters = 7,000 mL; because: 7 × 1,000 = 7,000."
              },
              {
                "item": "25 liters = ..... mL",
                "explanation": "25 liters = 25,000 mL; because: 25 × 1,000 = 25,000."
              },
              {
                "item": "5,000 mL = ..... liters",
                "explanation": "5,000 mL = 5 liters; because: 5,000 ÷ 1,000 = 5."
              },
              {
                "item": "40,000 mL = ..... liters",
                "explanation": "40,000 mL = 40 liters; because: 40,000 ÷ 1,000 = 40."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-1",
              "question": "Capacity is the amount of ..... that a bottle or a cup can hold",
              "options": [
                "liquid",
                "solid",
                "gas",
                "air"
              ],
              "correctIndex": 0,
              "explanation": "Capacity is the amount of liquid that a bottle, cup, or tube can hold."
            },
            {
              "id": "chk-u3-3-2",
              "question": "The suitable unit to measure the capacity of eye drops is the ..... ",
              "options": [
                "liter",
                "milliliter",
                "kilogram",
                "meter"
              ],
              "correctIndex": 1,
              "explanation": "An eye-drop container is very small, so it is measured in milliliters."
            }
          ]
        },
        {
          "id": "part-u3-3-2",
          "title": "Part 2: Converting Between Liters and Milliliters",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-base\" dir=\"ltr\">1 L = 1,000 mL</p><p class=\"text-xs text-sky-800 mt-1\">From liters to milliliters we multiply by 1,000; from milliliters to liters we divide by 1,000.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">9,425 mL = 9,000 mL + 425 mL = 9 L 425 mL</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">quarter of a liter = 250 mL &nbsp;•&nbsp; half a liter = 500 mL</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 102)",
            "problem": "Complete the following:",
            "steps": [
              {
                "item": "9,425 mL = ..... liters and ..... mL",
                "explanation": "9,425 mL = 9,000 mL + 425 mL = 9 liters and 425 mL."
              },
              {
                "item": "15 and a half liters = ..... mL",
                "explanation": "15 liters = 15,000 mL and half a liter = 500 mL; 15,000 + 500 = 15,500 mL."
              },
              {
                "item": "4 liters, 234 mL = ..... mL",
                "explanation": "4 liters = 4,000 mL; 4,000 + 234 = 4,234 mL."
              },
              {
                "item": "90,000 mL = ..... liters",
                "explanation": "90,000 ÷ 1,000 = 90 liters."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-3",
              "question": "8 liters = ..... mL",
              "options": [
                "80",
                "800",
                "8,000",
                "80,000"
              ],
              "correctIndex": 2,
              "explanation": "8 × 1,000 = 8,000 mL."
            },
            {
              "id": "chk-u3-3-4",
              "question": "Quarter of a liter = ..... mL",
              "options": [
                "250",
                "500",
                "25",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "1,000 ÷ 4 = 250 mL."
            }
          ]
        },
        {
          "id": "part-u3-3-3",
          "title": "Part 3: Adding and Subtracting Capacities and Solving Problems",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Golden rule:</p><p class=\"text-xs text-blue-800 mt-1\">Convert all units to the same unit when adding, subtracting, comparing or ordering.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">(3 L 140 mL) + 900 mL = 3 L + 1,040 mL = 4 L 40 mL</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">(6 L 100 mL) - 600 mL = 6,100 - 600 = 5,500 mL = 5 L 500 mL</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 103)",
            "problem": "Lara drank 500 milliliters of orange juice at breakfast. If there were 3 liters of juice before breakfast, how much juice is left?",
            "steps": [
              {
                "item": "Convert to the same unit",
                "explanation": "3 liters = 3 × 1,000 = 3,000 mL."
              },
              {
                "item": "Subtract",
                "explanation": "3,000 - 500 = 2,500 mL."
              },
              {
                "item": "Answer",
                "explanation": "The remaining juice = 2,500 mL = 2 liters and 500 mL."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-5",
              "question": "A water barrel has a capacity of 35 liters. The amount of water in milliliters = ..... ",
              "options": [
                "3,500 mL",
                "35,000 mL",
                "350 mL",
                "350,000 mL"
              ],
              "correctIndex": 1,
              "explanation": "35 × 1,000 = 35,000 mL."
            },
            {
              "id": "chk-u3-3-6",
              "question": "A fuel tank holds 12 liters, and a machine consumes 2,000 mL per hour. Is the tank enough to run it for 5 hours?",
              "options": [
                "Not enough",
                "Exactly enough",
                "Enough with 2 liters left over",
                "Enough with 10 liters left over"
              ],
              "correctIndex": 2,
              "explanation": "Consumption: 5 × 2,000 = 10,000 mL = 10 liters; 12 - 10 = 2 liters left over, so it is enough."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 3 (Units of Capacity)",
        "questions": [
          {
            "id": "fp-u3-3-1",
            "question": "One of the units of capacity is the ..... ",
            "options": [
              "ton",
              "meter",
              "liter",
              "minute"
            ],
            "correctIndex": 2,
            "explanation": "The liter is a unit of capacity."
          },
          {
            "id": "fp-u3-3-2",
            "question": "1 liter = ..... mL",
            "options": [
              "10",
              "100",
              "1,000",
              "60"
            ],
            "correctIndex": 2,
            "explanation": "One liter equals 1,000 milliliters."
          },
          {
            "id": "fp-u3-3-3",
            "question": "7 liters + 620 mL = ..... mL",
            "options": [
              "7,020",
              "7,062",
              "7,620",
              "76,000"
            ],
            "correctIndex": 2,
            "explanation": "7 liters = 7,000 mL; 7,000 + 620 = 7,620 mL."
          },
          {
            "id": "fp-u3-3-4",
            "question": "9 liters - 3,000 mL = ..... mL",
            "options": [
              "6,000",
              "600",
              "160",
              "60"
            ],
            "correctIndex": 0,
            "explanation": "9 liters = 9,000 mL; 9,000 - 3,000 = 6,000 mL."
          },
          {
            "id": "fp-u3-3-5",
            "question": "Half a liter = ..... milliliters",
            "options": [
              "1,000",
              "500",
              "50",
              "100"
            ],
            "correctIndex": 1,
            "explanation": "1,000 ÷ 2 = 500 mL."
          },
          {
            "id": "fp-u3-3-6",
            "question": "10,230 mL = ..... liters, ..... mL",
            "options": [
              "10 liters, 230 mL",
              "1 liter, 230 mL",
              "102 liters, 30 mL",
              "10 liters, 23 mL"
            ],
            "correctIndex": 0,
            "explanation": "10,230 = 10,000 + 230 = 10 liters and 230 mL."
          },
          {
            "id": "fp-u3-3-7",
            "question": "3 liters + (2 liters, 500 mL) = ..... mL",
            "options": [
              "5,500",
              "3,500",
              "8,000",
              "5,050"
            ],
            "correctIndex": 0,
            "explanation": "3,000 + 2,000 + 500 = 5,500 mL."
          },
          {
            "id": "fp-u3-3-8",
            "question": "(7 liters, 150 mL) - 780 mL = ..... mL",
            "options": [
              "6,370",
              "6,930",
              "7,370",
              "370"
            ],
            "correctIndex": 0,
            "explanation": "7,150 - 780 = 6,370 mL."
          },
          {
            "id": "fp-u3-3-9",
            "question": "Order descendingly: 5,000 mL, 4 liters, 4,200 mL, 7 liters",
            "options": [
              "7 liters, 5,000 mL, 4,200 mL, 4 liters",
              "7 liters, 4 liters, 5,000 mL, 4,200 mL",
              "5,000 mL, 7 liters, 4,200 mL, 4 liters",
              "4 liters, 4,200 mL, 5,000 mL, 7 liters"
            ],
            "correctIndex": 0,
            "explanation": "In mL: 7,000 > 5,000 > 4,200 > 4,000 (4 liters)."
          },
          {
            "id": "fp-u3-3-10",
            "question": "A fish tank holds 5 liters and 245 milliliters of water, and it can hold 10 liters. The extra water needed to fill it = ..... ",
            "options": [
              "4,755 mL",
              "5,245 mL",
              "4,245 mL",
              "5,755 mL"
            ],
            "correctIndex": 0,
            "explanation": "10 liters = 10,000 mL; 10,000 - 5,245 = 4,755 mL."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 3 Quiz (Units of Capacity)",
        "description": "Questions from governorate exams — El Moasser p. 104.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-3-1",
            "number": 1,
            "governorate": "Qalyubia 2026",
            "question": "9 liters = ..... mL",
            "options": [
              "9,000",
              "900",
              "90",
              "9"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "9 × 1,000 = 9,000 mL."
          },
          {
            "id": "q-u3-3-2",
            "number": 2,
            "governorate": "Alexandria 2026",
            "question": "One of the units of capacity is the ..... ",
            "options": [
              "ton",
              "meter",
              "liter",
              "minute"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "The liter is a unit of capacity."
          },
          {
            "id": "q-u3-3-3",
            "number": 3,
            "governorate": "Assiut 2026",
            "question": "7 liters + 620 mL = ..... mL",
            "options": [
              "7,020",
              "7,062",
              "7,620",
              "76,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "7,000 + 620 = 7,620 mL."
          },
          {
            "id": "q-u3-3-4",
            "number": 4,
            "governorate": "Sohag 2026",
            "question": "9 liters - 3,000 mL = ..... mL",
            "options": [
              "6,000",
              "600",
              "160",
              "60"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "9,000 - 3,000 = 6,000 mL."
          },
          {
            "id": "q-u3-3-5",
            "number": 5,
            "governorate": "Fayoum 2026",
            "question": "3 liters and 68 milliliters = ..... mL",
            "options": [
              "3,707",
              "3,700",
              "3,068",
              "3,007"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 liters = 3,000 mL; 3,000 + 68 = 3,068 mL."
          },
          {
            "id": "q-u3-3-6",
            "number": 6,
            "governorate": "Cairo 2026",
            "question": "An oil bottle has a capacity of 1 liter and 500 mL. Its capacity in milliliters = ..... mL",
            "options": [
              "150",
              "1,150",
              "1,500",
              "15,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "1 liter = 1,000 mL; 1,000 + 500 = 1,500 mL."
          },
          {
            "id": "q-u3-3-7",
            "number": 7,
            "governorate": "Port Said 2026",
            "question": "Half a liter = ..... milliliters",
            "options": [
              "1,000",
              "500",
              "50",
              "100"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "1,000 ÷ 2 = 500 mL."
          },
          {
            "id": "q-u3-3-8",
            "number": 8,
            "governorate": "Beni Suef 2026",
            "question": "A juice box has a capacity of 4 liters. Its capacity in milliliters = ..... mL",
            "options": [
              "250",
              "1,000",
              "2,500",
              "4,000"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "4 × 1,000 = 4,000 mL."
          },
          {
            "id": "q-u3-3-9",
            "number": 9,
            "governorate": "Fayoum 2026",
            "question": "Waleed drinks 3 liters and 200 milliliters of water daily. How many milliliters does he drink per day?",
            "options": [
              "3,200",
              "320",
              "32,000",
              "3,020"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 liters = 3,000 mL; 3,000 + 200 = 3,200 mL."
          },
          {
            "id": "q-u3-3-10",
            "number": 10,
            "governorate": "Damietta 2026",
            "question": "Order ascendingly: 7,000 mL, 8 liters, 3,000 mL, 6 liters",
            "options": [
              "3,000 mL, 6 liters, 7,000 mL, 8 liters",
              "3,000 mL, 7,000 mL, 6 liters, 8 liters",
              "8 liters, 7,000 mL, 6 liters, 3,000 mL",
              "6 liters, 3,000 mL, 7,000 mL, 8 liters"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "In mL: 3,000 < 6,000 (6 liters) < 7,000 < 8,000 (8 liters)."
          }
        ]
      }
    },
{
      "id": "u3-l4",
      "number": "Lesson 4",
      "title": "Units of Time",
      "subtitle": "Reading the analog clock and the relationships between units of time",
      "concept": "Unit 3 - Concept 2: Measuring Time",
      "parts": [
        {
          "id": "part-u3-4-1",
          "title": "Part 1: Reading the Analog Clock",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">The Short Hand</h4><p class=\"text-xs text-sky-800\">Points to the <strong>hours</strong>.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">The Long Hand</h4><p class=\"text-xs text-emerald-800\">Points to the <strong>minutes</strong>.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><p class=\"text-sm font-bold text-amber-900 mb-1\">⏰ Important rule:</p><p class=\"text-xs text-amber-800\">The minute hand takes <strong>5 minutes</strong> to move between each two consecutive numbers, so we count by 5s starting from 12.</p></div><div class=\"bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 Vocabulary Box:</p><p class=\"text-xs text-blue-800 mt-1\">analog clock, elapsed time, number line.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 106)",
            "problem": "Read the time shown by the clock hands: the hour hand is between 4 and 5, and the minute hand points at 2.",
            "steps": [
              {
                "item": "Find the hours",
                "explanation": "The hour hand lies between 4 and 5, so we write the smaller number: 4."
              },
              {
                "item": "Count the minutes",
                "explanation": "Count by 5s starting from 12: the number 2 means 5 + 5 = 10 minutes."
              },
              {
                "item": "Read the time",
                "explanation": "It reads: ten minutes past four (4:10)."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-1",
              "question": "On an analog clock, the short hand points to the ..... ",
              "options": [
                "minutes",
                "hours",
                "seconds",
                "days"
              ],
              "correctIndex": 1,
              "explanation": "The short hand points to the hours."
            },
            {
              "id": "chk-u3-4-2",
              "question": "The minute hand takes ..... to move between each two consecutive numbers.",
              "options": [
                "1 minute",
                "5 minutes",
                "10 minutes",
                "15 minutes"
              ],
              "correctIndex": 1,
              "explanation": "There are 5 minutes between each two consecutive numbers."
            }
          ]
        },
        {
          "id": "part-u3-4-2",
          "title": "Part 2: Units of Time and Their Relationships",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Time is measured using several units, including: the week, the day, the hour, the minute, and the second.</p><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 week = 7 days &nbsp;•&nbsp; 1 day = 24 hours</p><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base mt-2\" dir=\"ltr\">1 hour = 60 minutes &nbsp;•&nbsp; 1 minute = 60 seconds</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">From larger to smaller ⬇️</p><p class=\"text-xs text-emerald-800\">We use <strong>multiplication</strong>.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">From smaller to larger ⬆️</p><p class=\"text-xs text-amber-800\">We use <strong>division</strong>.</p></div></div><div class=\"bg-rose-50 border-l-4 border-rose-500 p-3 rounded-r-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ Watch out:</p><p class=\"text-xs text-rose-800 mt-1\">Half an hour = 30 minutes, a third of an hour = 20 minutes, a quarter of an hour = 15 minutes.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 2 (El Moasser p. 107)",
            "problem": "Complete the following:",
            "steps": [
              {
                "item": "5 minutes = ..... seconds",
                "explanation": "5 minutes = 300 seconds; because: 5 × 60 = 300."
              },
              {
                "item": "3 days = ..... hours",
                "explanation": "3 days = 72 hours; because: 3 × 24 = 24 + 24 + 24 = 72."
              },
              {
                "item": "28 days = ..... weeks",
                "explanation": "28 days = 4 weeks; because: 28 ÷ 7 = 4."
              },
              {
                "item": "One hour and a third = ..... minutes",
                "explanation": "One hour and a third = 80 minutes; because: 60 + 20 = 80."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-3",
              "question": "3 hours = ..... minutes",
              "options": [
                "60",
                "120",
                "180",
                "300"
              ],
              "correctIndex": 2,
              "explanation": "3 × 60 = 180 minutes."
            },
            {
              "id": "chk-u3-4-4",
              "question": "120 minutes = ..... hours",
              "options": [
                "2",
                "12",
                "60",
                "1"
              ],
              "correctIndex": 0,
              "explanation": "120 ÷ 60 = 2 hours."
            }
          ]
        },
        {
          "id": "part-u3-4-3",
          "title": "Part 3: Converting Compound Units",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Golden rule:</p><p class=\"text-xs text-blue-800 mt-1\">When adding or subtracting, convert all units to the same unit first. To convert from the larger unit to the smaller we multiply, and from the smaller to the larger we divide.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 3 (El Moasser p. 107)",
            "problem": "Complete the following:",
            "steps": [
              {
                "item": "3 weeks, 5 days = ..... days",
                "explanation": "3 weeks = 3 × 7 = 21 days; 21 + 5 = 26 days."
              },
              {
                "item": "4 hours, 35 minutes = ..... minutes",
                "explanation": "4 hours = 4 × 60 = 240 minutes; 240 + 35 = 275 minutes."
              },
              {
                "item": "6 minutes, 20 seconds = ..... seconds",
                "explanation": "6 minutes = 6 × 60 = 360 seconds; 360 + 20 = 380 seconds."
              },
              {
                "item": "2 days, 5 hours = ..... hours",
                "explanation": "2 days = 2 × 24 = 48 hours; 48 + 5 = 53 hours."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-5",
              "question": "Two and a half hours = ..... minutes",
              "options": [
                "150",
                "120",
                "90",
                "250"
              ],
              "correctIndex": 0,
              "explanation": "2 hours = 120 minutes, and half an hour = 30 minutes; 120 + 30 = 150 minutes."
            },
            {
              "id": "chk-u3-4-6",
              "question": "One week and 2 days = ..... days",
              "options": [
                "9",
                "14",
                "7",
                "10"
              ],
              "correctIndex": 0,
              "explanation": "One week = 7 days; 7 + 2 = 9 days."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 4 (Units of Time)",
        "questions": [
          {
            "id": "fp-u3-4-1",
            "question": "1 week = ..... days",
            "options": [
              "5",
              "7",
              "24",
              "30"
            ],
            "correctIndex": 1,
            "explanation": "A week has 7 days."
          },
          {
            "id": "fp-u3-4-2",
            "question": "1 minute = ..... seconds",
            "options": [
              "60",
              "100",
              "24",
              "360"
            ],
            "correctIndex": 0,
            "explanation": "A minute has 60 seconds."
          },
          {
            "id": "fp-u3-4-3",
            "question": "2 days = ..... hours",
            "options": [
              "24",
              "48",
              "36",
              "72"
            ],
            "correctIndex": 1,
            "explanation": "2 × 24 = 48 hours."
          },
          {
            "id": "fp-u3-4-4",
            "question": "6 hours = ..... minutes",
            "options": [
              "360",
              "60",
              "600",
              "300"
            ],
            "correctIndex": 0,
            "explanation": "6 × 60 = 360 minutes."
          },
          {
            "id": "fp-u3-4-5",
            "question": "7 minutes = ..... seconds",
            "options": [
              "420",
              "70",
              "700",
              "360"
            ],
            "correctIndex": 0,
            "explanation": "7 × 60 = 420 seconds."
          },
          {
            "id": "fp-u3-4-6",
            "question": "48 hours = ..... days",
            "options": [
              "2",
              "4",
              "24",
              "48"
            ],
            "correctIndex": 0,
            "explanation": "48 ÷ 24 = 2 days."
          },
          {
            "id": "fp-u3-4-7",
            "question": "180 seconds = ..... minutes",
            "options": [
              "3",
              "60",
              "30",
              "18"
            ],
            "correctIndex": 0,
            "explanation": "180 ÷ 60 = 3 minutes."
          },
          {
            "id": "fp-u3-4-8",
            "question": "1 day, 6 hours = ..... hours",
            "options": [
              "30",
              "26",
              "36",
              "42"
            ],
            "correctIndex": 0,
            "explanation": "1 day = 24 hours; 24 + 6 = 30 hours."
          },
          {
            "id": "fp-u3-4-9",
            "question": "Complete using (> , < or =): 100 minutes ..... 2 hours",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 1,
            "explanation": "2 hours = 120 minutes, and 100 < 120."
          },
          {
            "id": "fp-u3-4-10",
            "question": "Complete using (> , < or =): 4 weeks, 2 days ..... 30 days",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 2,
            "explanation": "4 weeks = 28 days; 28 + 2 = 30 days, so they are equal."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 4 Quiz (Units of Time)",
        "description": "Questions from directorate exams — El Moasser pp. 113-119.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-4-1",
            "number": 1,
            "governorate": "Beni Suef 2026",
            "question": "A day and a half = ..... hours",
            "options": [
              "24",
              "30",
              "36",
              "48"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "1 day = 24 hours and half a day = 12 hours; 24 + 12 = 36 hours."
          },
          {
            "id": "q-u3-4-2",
            "number": 2,
            "governorate": "Sohag 2026",
            "question": "8 weeks and 4 days = ..... days",
            "options": [
              "48",
              "56",
              "60",
              "65"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 weeks = 56 days; 56 + 4 = 60 days."
          },
          {
            "id": "q-u3-4-3",
            "number": 3,
            "governorate": "Beni Suef 2026",
            "question": "A minute and a third = ..... seconds",
            "options": [
              "30",
              "45",
              "60",
              "80"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "1 minute = 60 seconds and a third of a minute = 20 seconds; 60 + 20 = 80 seconds."
          },
          {
            "id": "q-u3-4-4",
            "number": 4,
            "governorate": "Dakahlia 2026",
            "question": "How many minutes are there in 3 hours?",
            "options": [
              "60",
              "120",
              "180",
              "700"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 × 60 = 180 minutes."
          },
          {
            "id": "q-u3-4-5",
            "number": 5,
            "governorate": "Damietta 2026",
            "question": "2 days and 2 hours = ..... hours",
            "options": [
              "24",
              "48",
              "50",
              "60"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "2 days = 48 hours; 48 + 2 = 50 hours."
          },
          {
            "id": "q-u3-4-6",
            "number": 6,
            "governorate": "Qalyubia 2026",
            "question": "3 minutes and twenty seconds = ..... seconds",
            "options": [
              "20,000",
              "2,000",
              "200",
              "20"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 minutes = 180 seconds; 180 + 20 = 200 seconds."
          },
          {
            "id": "q-u3-4-7",
            "number": 7,
            "governorate": "Suez 2026",
            "question": "An hour and a half = ..... minutes",
            "options": [
              "60",
              "75",
              "90",
              "120"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "60 + 30 = 90 minutes."
          },
          {
            "id": "q-u3-4-8",
            "number": 8,
            "governorate": "Monufia 2026",
            "question": "2 weeks and 1 day = ..... days",
            "options": [
              "5",
              "7",
              "12",
              "15"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "2 weeks = 14 days; 14 + 1 = 15 days."
          },
          {
            "id": "q-u3-4-9",
            "number": 9,
            "governorate": "Giza 2026",
            "question": "190 minutes = 3 hours and ..... minutes",
            "options": [
              "10",
              "20",
              "30",
              "40"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 hours = 180 minutes; 190 - 180 = 10 minutes."
          },
          {
            "id": "q-u3-4-10",
            "number": 10,
            "governorate": "Qalyubia 2026",
            "question": "An hour and a quarter = ..... minutes",
            "options": [
              "30",
              "60",
              "75",
              "90"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "1 hour = 60 minutes and a quarter of an hour = 15 minutes; 60 + 15 = 75 minutes."
          }
        ]
      }
    },
{
      "id": "u3-l5",
      "number": "Lesson 5",
      "title": "Elapsed Time",
      "subtitle": "Finding the duration using the number line and conversion strategies",
      "concept": "Unit 3 - Concept 2: Measuring Time",
      "parts": [
        {
          "id": "part-u3-5-1",
          "title": "Part 1: What Is Elapsed Time?",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">Elapsed Time</h4><p class=\"text-sm text-sky-800\">It is the length of time from the start of an activity to its end.</p></div><p class=\"text-base text-gray-700 leading-relaxed\">To find the elapsed time we use one of two strategies:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">1) The Number Line Strategy</p><p class=\"text-xs text-emerald-800\">Draw a number line, start with the first duration, then add the second duration in suitable jumps, and add up the jumps.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">2) The Conversion Strategy</p><p class=\"text-xs text-amber-800\">Add the minutes first; if the total is more than 60, convert every 60 minutes into a whole hour, then add the hours.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example 4 (El Moasser p. 108)",
            "problem": "Reem studied Math for 1 hour and 30 minutes, and studied Science for 55 minutes. How long did Reem spend studying?",
            "steps": [
              {
                "item": "The number line strategy",
                "explanation": "Start at 1 hour and 30 minutes, then add 55 minutes in jumps: 30 minutes to reach exactly 2 hours, then 25 minutes. Total of the jumps: 55 minutes; so the duration = 2 hours and 25 minutes."
              },
              {
                "item": "The conversion strategy",
                "explanation": "Add the minutes: 30 + 55 = 85 minutes = 60 + 25 = 1 hour and 25 minutes, then add the resulting hour to the existing hour: 2 hours and 25 minutes."
              },
              {
                "item": "Answer",
                "explanation": "The time Reem spent studying: 2 hours and 25 minutes."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-1",
              "question": "Elapsed time is the length of time from the ..... of an activity to its ..... ",
              "options": [
                "start - end",
                "end - start",
                "middle - end",
                "start - middle"
              ],
              "correctIndex": 0,
              "explanation": "Elapsed time is the duration from the start of the activity to its end."
            },
            {
              "id": "chk-u3-5-2",
              "question": "Hager played in the garden for 1 hour and 8 minutes, then played video games for a quarter of an hour. Total playing time = ..... ",
              "options": [
                "1 hour and 23 minutes",
                "1 hour and 15 minutes",
                "1 hour and 30 minutes",
                "45 minutes"
              ],
              "correctIndex": 0,
              "explanation": "A quarter of an hour = 15 minutes; 8 + 15 = 23 minutes; the total is 1 hour and 23 minutes."
            }
          ]
        },
        {
          "id": "part-u3-5-2",
          "title": "Part 2: Finding the Elapsed Time Between Two Times",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ Watch out when subtracting time:</p><p class=\"text-xs text-rose-800 mt-1\">We do not borrow 1 as 10 like in ordinary arithmetic; we borrow <strong>1 hour = 60 minutes</strong>.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><p class=\"text-sm font-bold text-indigo-900 mb-2\">Important relationships:</p><p class=\"font-mono text-indigo-800 text-sm text-center\" dir=\"ltr\">Start = End − Elapsed time</p><p class=\"font-mono text-indigo-800 text-sm text-center mt-1\" dir=\"ltr\">End = Start + Elapsed time</p></div></div>",
          "workedExample": {
            "title": "Worked Example 5 (El Moasser p. 109)",
            "problem": "Nour started preparing food at 2:15 p.m. and finished at 3:07 p.m. How long did Nour spend preparing the food?",
            "steps": [
              {
                "item": "The number line strategy",
                "explanation": "Start from 2:15 and jump: +15 minutes to 2:30, then +30 minutes to 3:00, then +7 minutes to 3:07. Total of the jumps: 15 + 30 + 7 = 52 minutes."
              },
              {
                "item": "The conversion strategy",
                "explanation": "You cannot subtract 15 minutes from 7 minutes, so rename 3:07 as 2 hours and 67 minutes (we borrowed 1 hour = 60 minutes), then subtract: 2:67 − 2:15 = 0:52."
              },
              {
                "item": "Answer",
                "explanation": "The time Nour spent preparing the food: 52 minutes."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-3",
              "question": "The elapsed time from 3:20 a.m. to 5:05 a.m. = ..... ",
              "options": [
                "1:35",
                "1:45",
                "2:00",
                "2:05"
              ],
              "correctIndex": 1,
              "explanation": "From 3:20 to 5:20 is 2 hours, but the end is 5:05, which is 15 minutes less: 2 hours − 15 minutes = 1:45. Or by jumps: 40 minutes to 4:00 then 65 minutes to 5:05; 40 + 65 = 105 minutes = 1:45."
            },
            {
              "id": "chk-u3-5-4",
              "question": "The first half of a match started at 8:45 p.m. and ended at 9:33 p.m. The half lasted = ..... minutes",
              "options": [
                "42",
                "45",
                "48",
                "53"
              ],
              "correctIndex": 2,
              "explanation": "From 8:45 to 9:00 is 15 minutes, then 33 minutes; 15 + 33 = 48 minutes."
            }
          ]
        },
        {
          "id": "part-u3-5-3",
          "title": "Part 3: Adding and Subtracting Times",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">When adding times we add the minutes together and the hours together, and if the minutes exceed 60 we convert every 60 minutes into an hour. When subtracting, we borrow a whole hour (60 minutes) when needed.</p></div>",
          "workedExample": {
            "title": "Worked Example 6 (El Moasser p. 109)",
            "problem": "Find the result of each of the following:",
            "steps": [
              {
                "item": "3:12 + 7:20",
                "explanation": "Minutes: 12 + 20 = 32, hours: 3 + 7 = 10; the result is 10:32."
              },
              {
                "item": "3:25 + 45 minutes",
                "explanation": "Minutes: 25 + 45 = 70 minutes = 1 hour and 10 minutes; the result is 4:10."
              },
              {
                "item": "9:30 - 50 minutes",
                "explanation": "You cannot subtract 50 from 30; borrow an hour: 8:90 − 0:50 = 8:40."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-5",
              "question": "2:07 + 6:10 = ..... ",
              "options": [
                "8:17",
                "8:07",
                "9:17",
                "7:77"
              ],
              "correctIndex": 0,
              "explanation": "Minutes: 7 + 10 = 17, hours: 2 + 6 = 8; the result is 8:17."
            },
            {
              "id": "chk-u3-5-6",
              "question": "5:30 - 3:15 = ..... ",
              "options": [
                "2:45",
                "2:15",
                "3:15",
                "8:45"
              ],
              "correctIndex": 1,
              "explanation": "Minutes: 30 - 15 = 15, hours: 5 - 3 = 2; the result is 2:15."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 5 (Elapsed Time)",
        "questions": [
          {
            "id": "fp-u3-5-1",
            "question": "1:18 + 4:13 = ..... ",
            "options": [
              "5:31",
              "5:21",
              "6:31",
              "4:31"
            ],
            "correctIndex": 0,
            "explanation": "18 + 13 = 31 minutes, 1 + 4 = 5 hours."
          },
          {
            "id": "fp-u3-5-2",
            "question": "5:43 - 1:25 = ..... ",
            "options": [
              "4:18",
              "4:22",
              "6:18",
              "3:18"
            ],
            "correctIndex": 0,
            "explanation": "43 - 25 = 18 minutes, 5 - 1 = 4 hours."
          },
          {
            "id": "fp-u3-5-3",
            "question": "3:25 + 1:26 = ..... ",
            "options": [
              "4:51",
              "4:41",
              "5:51",
              "4:11"
            ],
            "correctIndex": 0,
            "explanation": "25 + 26 = 51 minutes, 3 + 1 = 4 hours."
          },
          {
            "id": "fp-u3-5-4",
            "question": "5:07 - 2:13 = ..... ",
            "options": [
              "3:06",
              "2:54",
              "2:06",
              "3:54"
            ],
            "correctIndex": 1,
            "explanation": "Borrow an hour: 4:67 − 2:13 = 2:54."
          },
          {
            "id": "fp-u3-5-5",
            "question": "8:00 - 16 minutes = ..... ",
            "options": [
              "7:44",
              "7:56",
              "8:16",
              "6:44"
            ],
            "correctIndex": 0,
            "explanation": "Borrow an hour: 7:60 − 0:16 = 7:44."
          },
          {
            "id": "fp-u3-5-6",
            "question": "A runner ran for 2 hours and 45 minutes. If he started running at 9:10 a.m., he finishes at ..... a.m.",
            "options": [
              "12:00",
              "11:55",
              "11:45",
              "10:55"
            ],
            "correctIndex": 1,
            "explanation": "End = Start + Elapsed: 9:10 + 2:45 = 11:55."
          },
          {
            "id": "fp-u3-5-7",
            "question": "Fady studied Math for 1 hour and 10 minutes and finished at 7:00 p.m. He started studying at ..... p.m.",
            "options": [
              "6:50",
              "6:40",
              "5:50",
              "5:10"
            ],
            "correctIndex": 2,
            "explanation": "Start = End − Elapsed: 7:00 − 1:10 = 5:50."
          },
          {
            "id": "fp-u3-5-8",
            "question": "Mariam read for 48 minutes in the morning, then continued reading in the evening for 1 hour and 30 minutes. The time she spent reading = ..... ",
            "options": [
              "2 hours and 18 minutes",
              "1 hour and 18 minutes",
              "2 hours and 30 minutes",
              "1 hour and 78 minutes"
            ],
            "correctIndex": 0,
            "explanation": "48 + 30 = 78 minutes = 1 hour and 18 minutes; + 1 hour = 2 hours and 18 minutes."
          },
          {
            "id": "fp-u3-5-9",
            "question": "Omar spent 10 minutes eating lunch. How many seconds did he spend?",
            "options": [
              "60",
              "100",
              "600",
              "1,000"
            ],
            "correctIndex": 2,
            "explanation": "10 × 60 = 600 seconds."
          },
          {
            "id": "fp-u3-5-10",
            "question": "A birthday party started at 6:12 p.m. and ended at 9:05 p.m. The party lasted = ..... ",
            "options": [
              "2:53",
              "3:07",
              "2:47",
              "3:53"
            ],
            "correctIndex": 0,
            "explanation": "From 6:12 to 9:05: borrow an hour → 8:65 − 6:12 = 2:53."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 5 Quiz (Elapsed Time)",
        "description": "Questions from directorate exams — El Moasser pp. 113-119.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-5-1",
            "number": 1,
            "governorate": "Fayoum 2024",
            "question": "3:12 + 2:27 = ..... ",
            "options": [
              "5:00",
              "5:39",
              "6:00",
              "6:30"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "12 + 27 = 39 minutes, 3 + 2 = 5 hours."
          },
          {
            "id": "q-u3-5-2",
            "number": 2,
            "governorate": "Qalyubia 2026",
            "question": "The elapsed time from 7:30 a.m. to 10:45 a.m. is ..... ",
            "options": [
              "3:00",
              "3:15",
              "3:30",
              "4:00"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "From 7:30 to 10:30 is three hours, then 15 minutes: 3:15."
          },
          {
            "id": "q-u3-5-3",
            "number": 3,
            "governorate": "Cairo 2024",
            "question": "A train left at 6:15 a.m. and arrived at the next station at 7:00 a.m. The time taken = ..... minutes",
            "options": [
              "30",
              "40",
              "45",
              "50"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "From 6:15 to 7:00 is forty-five minutes."
          },
          {
            "id": "q-u3-5-4",
            "number": 4,
            "governorate": "Sohag 2025",
            "question": "8:45 - 45 minutes = ..... ",
            "options": [
              "7:40",
              "8:00",
              "8:20",
              "8:55"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8:45 − 0:45 = 8:00."
          },
          {
            "id": "q-u3-5-5",
            "number": 5,
            "governorate": "Damietta 2026",
            "question": "The worker ants left the colony at 7:30 a.m. and returned at 9:15 a.m. The time taken = ..... ",
            "options": [
              "1 hour and 45 minutes",
              "2 hours and 15 minutes",
              "1 hour and 15 minutes",
              "2 hours and 45 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "From 7:30 to 9:15: 1 hour and 45 minutes."
          },
          {
            "id": "q-u3-5-6",
            "number": 6,
            "governorate": "Damietta 2026",
            "question": "Mariam started studying at 6:10 p.m. and finished at 11:45 p.m. How long did she spend studying?",
            "options": [
              "5 hours and 35 minutes",
              "5 hours and 25 minutes",
              "4 hours and 35 minutes",
              "6 hours and 35 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "From 6:10 to 11:10 is five hours, then 35 minutes: 5:35."
          },
          {
            "id": "q-u3-5-7",
            "number": 7,
            "governorate": "Qalyubia 2026",
            "question": "How many hours are there in 300 minutes?",
            "options": [
              "3",
              "5",
              "6",
              "30"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "300 ÷ 60 = 5 hours."
          },
          {
            "id": "q-u3-5-8",
            "number": 8,
            "governorate": "Sharqia 2024",
            "question": "Amira used the computer for 2 hours on Saturday, 4 hours on Sunday and 3 hours on Monday. The total in minutes = ..... ",
            "options": [
              "540",
              "480",
              "90",
              "9"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Total 9 hours; 9 × 60 = 540 minutes."
          },
          {
            "id": "q-u3-5-9",
            "number": 9,
            "governorate": "Assiut 2026",
            "question": "Reem read a story for 25 minutes in the morning and 48 minutes in the evening. The time she spent = ..... ",
            "options": [
              "73 minutes = 1 hour and 13 minutes",
              "63 minutes = 1 hour and 3 minutes",
              "1 hour and 23 minutes",
              "83 minutes = 1 hour and 23 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "25 + 48 = 73 minutes = 60 + 13 = 1 hour and 13 minutes."
          },
          {
            "id": "q-u3-5-10",
            "number": 10,
            "governorate": "Assiut 2025",
            "question": "The worker ants left at 6:30 a.m. searching for food and returned at 7:42 a.m. The time taken = ..... ",
            "options": [
              "1 hour and 12 minutes",
              "1 hour and 42 minutes",
              "42 minutes",
              "2 hours and 12 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "From 6:30 to 7:30 is one hour, then 12 minutes: 1 hour and 12 minutes."
          }
        ]
      }
    },
{
      "id": "u3-l6",
      "number": "Lesson 6",
      "title": "Measurement Applications 1",
      "subtitle": "Word problems on length, mass and capacity",
      "concept": "Unit 3 - Concept 2: Measuring Time",
      "parts": [
        {
          "id": "part-u3-6-1",
          "title": "Part 1: Applications on Length",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Solution steps:</p><p class=\"text-xs text-blue-800 mt-1\">Convert the measurement units to the same unit first, then compare, add, subtract or divide as required. Remember: 1 kilometer = 1,000 m, and 1 meter = 100 cm.</p></div></div>",
          "workedExample": {
            "title": "Worked Examples 1 & 2 (El Moasser p. 114)",
            "problem": "An ant from colony (A) walked 2 kilometers in one day, and another ant from colony (B) walked 3,000 meters in one day. Which ant walked the longer distance? And what is the sum of the two distances in kilometers?",
            "steps": [
              {
                "item": "Convert to the same unit",
                "explanation": "The ant from colony (A) walked 2 kilometers = 2,000 meters."
              },
              {
                "item": "Compare",
                "explanation": "3,000 m > 2,000 m; so the ant that walked the longer distance is the ant from colony (B)."
              },
              {
                "item": "Sum of the two distances",
                "explanation": "2,000 + 3,000 = 5,000 m = 5 km."
              },
              {
                "item": "Another example: Hany has a string 20 meters long and wants to divide it into 5 equal parts",
                "explanation": "Length of each part in meters: 20 ÷ 5 = 4 m; in centimeters: 4 × 100 = 400 cm."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-1",
              "question": "Ahmed has a piece of wood 12 meters long and wants to cut it into 3 equal lengths. The length of each piece = ..... ",
              "options": [
                "4 m = 400 cm",
                "3 m = 300 cm",
                "6 m = 600 cm",
                "36 m = 3,600 cm"
              ],
              "correctIndex": 0,
              "explanation": "12 ÷ 3 = 4 m, and 4 × 100 = 400 cm."
            },
            {
              "id": "chk-u3-6-2",
              "question": "A bird flew 25,000 meters equally over five days. The distance per day = ..... ",
              "options": [
                "5,000 m = 5 km",
                "2,500 m = 2.5 km",
                "50,000 m = 50 km",
                "500 m"
              ],
              "correctIndex": 0,
              "explanation": "25,000 ÷ 5 = 5,000 m = 5 km."
            }
          ]
        },
        {
          "id": "part-u3-6-2",
          "title": "Part 2: Applications on Mass",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">1 kilogram = 1,000 g, and 1 ton = 1,000 kg. Unify the units before calculating.</p></div></div>",
          "workedExample": {
            "title": "Worked Example 3 (El Moasser p. 114)",
            "problem": "Reham bought tomatoes with a mass of 3 kilograms and 750 grams, and bought cucumbers whose mass is 1,175 grams less than the mass of the tomatoes. Calculate the total mass of the tomatoes and the cucumbers.",
            "steps": [
              {
                "item": "Mass of the tomatoes in grams",
                "explanation": "3 kilograms and 750 grams = 3,750 g."
              },
              {
                "item": "Mass of the cucumbers",
                "explanation": "3,750 − 1,175 = 2,575 g."
              },
              {
                "item": "Answer",
                "explanation": "Total mass of the tomatoes and cucumbers = 3,750 + 2,575 = 6,325 g."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-3",
              "question": "Three masses of 950 g, 2 kg and 150 g. The sum of the three masses = ..... ",
              "options": [
                "3,100 g = 3 kg and 100 g",
                "1,102 g",
                "3,000 g",
                "2 kg and 250 g"
              ],
              "correctIndex": 0,
              "explanation": "2 kg = 2,000 g; 950 + 2,000 + 150 = 3,100 g = 3 kg and 100 g."
            },
            {
              "id": "chk-u3-6-4",
              "question": "A cat has a mass of 5 kilograms and its mass increases by 500 grams every week. Its mass after six weeks = ..... ",
              "options": [
                "8 kg = 8,000 g",
                "5 kg and 500 g",
                "3 kg = 3,000 g",
                "11 kg"
              ],
              "correctIndex": 0,
              "explanation": "The increase: 6 × 500 = 3,000 g = 3 kg; 5 + 3 = 8 kg = 8,000 g."
            }
          ]
        },
        {
          "id": "part-u3-6-3",
          "title": "Part 3: Applications on Capacity",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">1 liter = 1,000 mL. To find the amount missing to fill a container: total capacity − the amount already in it.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 115)",
            "problem": "A vessel has a capacity of 5 liters and 150 mL, and 2,000 mL of juice was poured into it. What amount must be added to fill the vessel completely?",
            "steps": [
              {
                "item": "Capacity of the vessel in milliliters",
                "explanation": "5 liters and 150 mL = 5,150 mL."
              },
              {
                "item": "The amount to be added",
                "explanation": "5,150 − 2,000 = 3,150 mL."
              },
              {
                "item": "Another example: a basin with a capacity of 100 liters had 40,000 mL of water poured into it",
                "explanation": "40,000 mL = 40 liters; the amount needed to fill the basin = 100 − 40 = 60 liters."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-5",
              "question": "A fish tank has a capacity of 90 liters, and 30,000 mL of water was poured into it. How many liters must be added to fill it completely?",
              "options": [
                "60 liters",
                "30 liters",
                "70 liters",
                "120 liters"
              ],
              "correctIndex": 0,
              "explanation": "30,000 mL = 30 liters; 90 − 30 = 60 liters."
            },
            {
              "id": "chk-u3-6-6",
              "question": "Mr. Emad bought 4 soda bottles, each with a capacity of 2 liters, and 2 liters and 829 mL were left at the end of the picnic. How many milliliters did the students drink?",
              "options": [
                "5,171 mL",
                "8,000 mL",
                "2,829 mL",
                "6,000 mL"
              ],
              "correctIndex": 0,
              "explanation": "Total: 4 × 2 = 8 liters = 8,000 mL; left: 2,829 mL; drunk: 8,000 − 2,829 = 5,171 mL."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 6 (Measurement Applications 1)",
        "questions": [
          {
            "id": "fp-u3-6-1",
            "question": "Two strips of cloth are 45 cm and 350 mm long. The difference between their lengths = ..... ",
            "options": [
              "10 cm",
              "100 mm",
              "395 cm",
              "305 mm"
            ],
            "correctIndex": 0,
            "explanation": "350 mm = 35 cm; 45 − 35 = 10 cm."
          },
          {
            "id": "fp-u3-6-2",
            "question": "Ahmed ran 2 km and 175 m on the first day, and 3 km and 450 m on the second day. The total distance = ..... ",
            "options": [
              "5 km and 625 m",
              "5,525 m",
              "6 km and 625 m",
              "5 km and 525 m"
            ],
            "correctIndex": 0,
            "explanation": "2,175 + 3,450 = 5,625 m = 5 km and 625 m."
          },
          {
            "id": "fp-u3-6-3",
            "question": "A 40-meter strip of cloth was divided into 5 equal pieces. The length of each piece in centimeters = ..... ",
            "options": [
              "800 cm",
              "80 cm",
              "8 cm",
              "8,000 cm"
            ],
            "correctIndex": 0,
            "explanation": "40 ÷ 5 = 8 m = 800 cm."
          },
          {
            "id": "fp-u3-6-4",
            "question": "The mass of one black ant colony is 3,493 grams. In kilograms and grams = ..... ",
            "options": [
              "3 kg and 493 g",
              "34 kg and 93 g",
              "3 kg and 49 g",
              "349 kg and 3 g"
            ],
            "correctIndex": 0,
            "explanation": "3,493 = 3,000 + 493 = 3 kg and 493 g."
          },
          {
            "id": "fp-u3-6-5",
            "question": "A quantity of oranges with a mass of 18 kilograms was packed equally into bags of 2,000 grams each. The number of bags = ..... ",
            "options": [
              "9",
              "18",
              "36",
              "90"
            ],
            "correctIndex": 0,
            "explanation": "18 kg = 18,000 g; 18,000 ÷ 2,000 = 9 bags."
          },
          {
            "id": "fp-u3-6-6",
            "question": "A vessel with a capacity of 5 liters and 150 mL contains 2,000 mL. The amount needed to fill it = ..... ",
            "options": [
              "3,150 mL",
              "3,000 mL",
              "7,150 mL",
              "5,150 mL"
            ],
            "correctIndex": 0,
            "explanation": "5,150 − 2,000 = 3,150 mL."
          },
          {
            "id": "fp-u3-6-7",
            "question": "One container holds 6 liters and 850 mL of oil, and another holds 11 liters. The amount of oil in both containers in milliliters = ..... ",
            "options": [
              "17,850 mL",
              "17,085 mL",
              "6,850 mL",
              "18,850 mL"
            ],
            "correctIndex": 0,
            "explanation": "6,850 + 11,000 = 17,850 mL."
          },
          {
            "id": "fp-u3-6-8",
            "question": "A baker needs 3 liters of milk to make a cake and has 1,458 mL. How many more milliliters does she need?",
            "options": [
              "1,542 mL",
              "1,652 mL",
              "2,458 mL",
              "1,000 mL"
            ],
            "correctIndex": 0,
            "explanation": "3 liters = 3,000 mL; 3,000 − 1,458 = 1,542 mL."
          },
          {
            "id": "fp-u3-6-9",
            "question": "Zeina bought 8 kg of sugar, 10 kg of flour, 500 grams of cocoa, 225 grams of nuts and 275 grams of coconut. The total mass in kilograms = ..... ",
            "options": [
              "19 kg",
              "18 kg and 500 g",
              "20 kg",
              "19 kg and 500 g"
            ],
            "correctIndex": 0,
            "explanation": "Grams: 500 + 225 + 275 = 1,000 g = 1 kg; 8 + 10 + 1 = 19 kg."
          },
          {
            "id": "fp-u3-6-10",
            "question": "An ant at the bottom of a 20-meter well climbs 4 meters each day and slips back 2 meters each night. The number of days needed to get out = ..... ",
            "options": [
              "9 days",
              "10 days",
              "8 days",
              "5 days"
            ],
            "correctIndex": 0,
            "explanation": "Net progress 2 m/day; after 8 days it reaches 16 m, and on day 9 it climbs 4 m to reach 20 m and get out."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 6 Quiz (Measurement Applications 1)",
        "description": "Questions from directorate exams — El Moasser pp. 118-121.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-6-1",
            "number": 1,
            "governorate": "Cairo 2025",
            "question": "Amr is 1 m and 55 cm tall, and Mohamed is 165 cm tall. Who is shorter and by how much?",
            "options": [
              "Amr is shorter by 10 cm",
              "Mohamed is shorter by 10 cm",
              "Amr is shorter by 100 cm",
              "They are equal"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Amr: 100 + 55 = 155 cm < 165 cm; the difference is 165 − 155 = 10 cm."
          },
          {
            "id": "q-u3-6-2",
            "number": 2,
            "governorate": "Qalyubia 2020",
            "question": "Khaled grew 8 cm in one year and is now 1 meter and 20 cm tall. His height a year ago = ..... ",
            "options": [
              "112 cm",
              "128 cm",
              "12 cm",
              "1,120 cm"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "1 meter and 20 cm = 120 cm; 120 − 8 = 112 cm."
          },
          {
            "id": "q-u3-6-3",
            "number": 3,
            "governorate": "Beheira 2024",
            "question": "The ant line in the first colony is 30 centimeters long and in the second 500 millimeters. The length of both lines together in centimeters = ..... ",
            "options": [
              "80 cm",
              "530 cm",
              "35 cm",
              "800 cm"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "500 mm = 50 cm; 30 + 50 = 80 cm."
          },
          {
            "id": "q-u3-6-4",
            "number": 4,
            "governorate": "Dakahlia 2026",
            "question": "Hossam bought 6 kilograms of oranges and 1,200 grams of strawberries. What he bought in grams = ..... ",
            "options": [
              "7,200 g",
              "6,200 g",
              "1,800 g",
              "72,000 g"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6 kg = 6,000 g; 6,000 + 1,200 = 7,200 g."
          },
          {
            "id": "q-u3-6-5",
            "number": 5,
            "governorate": "Assiut 2026",
            "question": "A fish tank has a capacity of 90 liters, and 30,000 mL of water was poured into it. How many liters must be added to fill it?",
            "options": [
              "60",
              "30",
              "70",
              "120"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30,000 mL = 30 liters; 90 − 30 = 60 liters."
          },
          {
            "id": "q-u3-6-6",
            "number": 6,
            "governorate": "Minya 2024",
            "question": "A baker needs 3 liters of milk to make a cake and has 1,458 mL. How many more milliliters does he need?",
            "options": [
              "1,542",
              "1,458",
              "2,542",
              "1,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3,000 − 1,458 = 1,542 mL."
          },
          {
            "id": "q-u3-6-7",
            "number": 7,
            "governorate": "Luxor 2026",
            "question": "Amira bought fruit with a mass of 6,500 grams and ate 3 kg of it. The mass of the remaining amount = ..... ",
            "options": [
              "3,500 g",
              "6,200 g",
              "3,000 g",
              "9,500 g"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 kg = 3,000 g; 6,500 − 3,000 = 3,500 g."
          },
          {
            "id": "q-u3-6-8",
            "number": 8,
            "governorate": "Fayoum 2026",
            "question": "Emad walks a distance of 2 kilometers and 500 meters every day. The daily distance in meters = ..... ",
            "options": [
              "2,500 m",
              "2,050 m",
              "250 m",
              "25,000 m"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 km = 2,000 m; 2,000 + 500 = 2,500 m."
          },
          {
            "id": "q-u3-6-9",
            "number": 9,
            "governorate": "Suez 2025",
            "question": "A 100-liter fish tank is to be emptied equally into 10 small tanks. The capacity of each small tank = ..... ",
            "options": [
              "10 liters",
              "1 liter",
              "100 liters",
              "50 liters"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "100 ÷ 10 = 10 liters."
          },
          {
            "id": "q-u3-6-10",
            "number": 10,
            "governorate": "Qalyubia 2026",
            "question": "Arrange the following masses in descending order: 50 grams, 50 tons, 90 kilograms",
            "options": [
              "50 tons, 90 kg, 50 g",
              "50 g, 90 kg, 50 tons",
              "50 tons, 50 g, 90 kg",
              "90 kg, 50 tons, 50 g"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "50 tons = 50,000 kg > 90 kg > 50 g (0.05 kg)."
          }
        ]
      }
    },
{
      "id": "u3-l7",
      "number": "Lesson 7",
      "title": "Measurement Applications 2",
      "subtitle": "Word problems on time and mixed problems",
      "concept": "Unit 3 - Concept 2: Measuring Time",
      "parts": [
        {
          "id": "part-u3-7-1",
          "title": "Part 1: Applications on Time",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 Remember:</p><p class=\"text-xs text-blue-800 mt-1\">1 hour = 60 minutes. Convert all durations to the same unit before adding, subtracting or comparing.</p></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 115)",
            "problem": "Amani practices swimming every day for half an hour. Calculate the number of minutes Amani spends swimming in 7 days.",
            "steps": [
              {
                "item": "Half an hour in minutes",
                "explanation": "Half an hour = 30 minutes."
              },
              {
                "item": "Answer",
                "explanation": "Number of minutes in 7 days = 7 × 30 = 210 minutes."
              },
              {
                "item": "Another example: Yasmin sleeps 8 hours daily; if she slept 5 hours and a quarter one day, how many minutes are left to complete her usual sleeping hours?",
                "explanation": "Daily sleep in minutes = 8 × 60 = 480 minutes; she slept 5 hours and a quarter = 300 + 15 = 315 minutes; remaining = 480 − 315 = 165 minutes."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-1",
              "question": "Worker ants work an average of 12 hours daily. The number of hours they work in 3 days = ..... ",
              "options": [
                "36 hours",
                "15 hours",
                "24 hours",
                "72 hours"
              ],
              "correctIndex": 0,
              "explanation": "12 × 3 = 36 hours."
            },
            {
              "id": "chk-u3-7-2",
              "question": "Hamza spends 40 hours working each week (5 working days). The number of hours per day = ..... ",
              "options": [
                "8 hours",
                "5 hours",
                "10 hours",
                "35 hours"
              ],
              "correctIndex": 0,
              "explanation": "40 ÷ 5 = 8 hours."
            }
          ]
        },
        {
          "id": "part-u3-7-2",
          "title": "Part 2: Mixed Problems on Units",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">In mixed problems we read the problem carefully, identify the units involved, then unify them before calculating.</p></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 116)",
            "problem": "Yasmin spent 42 days of the summer vacation in Alexandria, while Doaa spent 9 weeks. Who spent the shorter time? And what is the difference between the two durations?",
            "steps": [
              {
                "item": "Unify the units",
                "explanation": "9 weeks = 9 × 7 = 63 days."
              },
              {
                "item": "Compare",
                "explanation": "42 < 63; so Yasmin spent the shorter time."
              },
              {
                "item": "The difference",
                "explanation": "63 − 42 = 21 days."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-3",
              "question": "A worker ant takes naps of up to 250 minutes a day, and a queen ant can sleep up to 9 hours a day. Which sleeps longer?",
              "options": [
                "The queen ant",
                "The worker ant",
                "They are equal"
              ],
              "correctIndex": 0,
              "explanation": "9 hours = 540 minutes > 250 minutes."
            },
            {
              "id": "chk-u3-7-4",
              "question": "Ayman jogs and drinks 500 mL of water 4 times a day. How many liters does he drink in a week?",
              "options": [
                "14 liters",
                "2 liters",
                "28 liters",
                "7 liters"
              ],
              "correctIndex": 0,
              "explanation": "Daily: 4 × 500 = 2,000 mL = 2 liters; weekly: 7 × 2 = 14 liters."
            }
          ]
        },
        {
          "id": "part-u3-7-3",
          "title": "Part 3: Higher-Order Skills",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Higher-order problems need more than one step: convert the units, carry out the operations in order, then check that the answer makes sense.</p></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 112 - Higher-Order Skills)",
            "problem": "Ganna has 5 hours to watch three films: the first film lasts 1 hour and 22 minutes, the second 2 hours and 12 minutes, and the third 1 hour and 57 minutes. Does she have enough time? And if she decides to watch only the two shortest films and starts at 5:30 p.m., when will she finish?",
            "steps": [
              {
                "item": "Total duration of the three films",
                "explanation": "Minutes: 22 + 12 + 57 = 91 minutes = 1 hour and 31 minutes; hours: 1 + 2 + 1 = 4; total 5 hours and 31 minutes > 5 hours; so she does not have enough time."
              },
              {
                "item": "The two shortest films",
                "explanation": "The first (1:22) and the third (1:57): total 2 hours and 79 minutes = 3 hours and 19 minutes."
              },
              {
                "item": "Finishing time",
                "explanation": "End = Start + Elapsed: 5:30 + 3:19 = 8:49 p.m."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-5",
              "question": "Mohamed left home at 8:00 p.m. and returned at 10:20 p.m. The time he spent outside = ..... ",
              "options": [
                "2 hours and 20 minutes",
                "2 hours",
                "1 hour and 20 minutes",
                "3 hours"
              ],
              "correctIndex": 0,
              "explanation": "From 8:00 to 10:20 = 2 hours and 20 minutes."
            },
            {
              "id": "chk-u3-7-6",
              "question": "Nada visited the library for 4 hours and 45 minutes. The duration in minutes = ..... ",
              "options": [
                "285 minutes",
                "245 minutes",
                "490 minutes",
                "180 minutes"
              ],
              "correctIndex": 0,
              "explanation": "4 × 60 = 240; 240 + 45 = 285 minutes."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 7 (Measurement Applications 2)",
        "questions": [
          {
            "id": "fp-u3-7-1",
            "question": "Nabil finished his project in 3 weeks, while his friend Salim finished the same project in 23 days. Who took less time?",
            "options": [
              "Nabil",
              "Salim",
              "They are equal"
            ],
            "correctIndex": 0,
            "explanation": "3 weeks = 21 days < 23 days; Nabil took less time."
          },
          {
            "id": "fp-u3-7-2",
            "question": "Mahmoud started working on his farm at 8:06 a.m. and finished at 11:32 a.m. The duration = ..... ",
            "options": [
              "3 hours and 26 minutes",
              "3 hours and 38 minutes",
              "4 hours and 26 minutes",
              "2 hours and 26 minutes"
            ],
            "correctIndex": 0,
            "explanation": "From 8:06 to 11:06 is three hours, then 26 minutes."
          },
          {
            "id": "fp-u3-7-3",
            "question": "Worker ants take 240 naps a day, each nap lasting one minute. The number of hours they spend napping = ..... ",
            "options": [
              "4 hours",
              "24 hours",
              "2 hours",
              "6 hours"
            ],
            "correctIndex": 0,
            "explanation": "240 minutes ÷ 60 = 4 hours."
          },
          {
            "id": "fp-u3-7-4",
            "question": "8 kg + 8 g = ..... g",
            "options": [
              "8,008",
              "8,080",
              "8,800",
              "8,000"
            ],
            "correctIndex": 0,
            "explanation": "8 kg = 8,000 g; 8,000 + 8 = 8,008 g."
          },
          {
            "id": "fp-u3-7-5",
            "question": "3 meters and 45 cm = ..... cm",
            "options": [
              "345",
              "42",
              "453",
              "3,045"
            ],
            "correctIndex": 0,
            "explanation": "3 m = 300 cm; 300 + 45 = 345 cm."
          },
          {
            "id": "fp-u3-7-6",
            "question": "7 liters, 150 mL − 780 mL = ..... mL",
            "options": [
              "6,370",
              "6,000",
              "5,370",
              "370"
            ],
            "correctIndex": 0,
            "explanation": "7,150 − 780 = 6,370 mL."
          },
          {
            "id": "fp-u3-7-7",
            "question": "4,000 m = ..... km",
            "options": [
              "4",
              "40",
              "400",
              "4,000"
            ],
            "correctIndex": 0,
            "explanation": "4,000 ÷ 1,000 = 4 km."
          },
          {
            "id": "fp-u3-7-8",
            "question": "Complete using (> , < or =): 3 liters ..... 3,000 mL",
            "options": [
              ">",
              "<",
              "=",
              "other"
            ],
            "correctIndex": 2,
            "explanation": "3 liters = 3 × 1,000 = 3,000 mL."
          },
          {
            "id": "fp-u3-7-9",
            "question": "One minute + 10 seconds = ..... seconds",
            "options": [
              "70",
              "10",
              "61",
              "15"
            ],
            "correctIndex": 0,
            "explanation": "1 minute = 60 seconds; 60 + 10 = 70 seconds."
          },
          {
            "id": "fp-u3-7-10",
            "question": "The mass of an ant colony is estimated at 14 kg and 89 g. Writing this mass in grams = ..... ",
            "options": [
              "14,089 g",
              "14,890 g",
              "14,809 g",
              "1,489 g"
            ],
            "correctIndex": 0,
            "explanation": "14 kg = 14,000 g; 14,000 + 89 = 14,089 g."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 7 Quiz (Measurement Applications 2)",
        "description": "Questions from directorate exams — El Moasser pp. 118-121.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-7-1",
            "number": 1,
            "governorate": "Fayoum 2026",
            "question": "Mohamed left home at 8:00 p.m. and returned at 10:20 p.m. The time he spent outside = ..... ",
            "options": [
              "2 hours and 20 minutes",
              "1 hour and 20 minutes",
              "2 hours",
              "3 hours and 20 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "From 8:00 to 10:20 = 2 hours and 20 minutes."
          },
          {
            "id": "q-u3-7-2",
            "number": 2,
            "governorate": "Cairo 2026",
            "question": "Amani practices swimming and spends half an hour every day. The total minutes she spends in 4 days = ..... ",
            "options": [
              "120",
              "60",
              "200",
              "30"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4 × 30 = 120 minutes."
          },
          {
            "id": "q-u3-7-3",
            "number": 3,
            "governorate": "Cairo 2026",
            "question": "Worker ants work an average of 12 hours daily. The number of hours they work in 3 days = ..... ",
            "options": [
              "36",
              "15",
              "24",
              "48"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "12 × 3 = 36 hours."
          },
          {
            "id": "q-u3-7-4",
            "number": 4,
            "governorate": "Sohag 2026",
            "question": "Reem studied Math for 1 hour and 30 minutes, and studied Arabic for 55 minutes. The time she spent = ..... ",
            "options": [
              "2 hours and 25 minutes",
              "1 hour and 85 minutes",
              "2 hours and 5 minutes",
              "1 hour and 25 minutes"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 55 = 85 minutes = 1 hour and 25 minutes; + 1 hour = 2 hours and 25 minutes."
          },
          {
            "id": "q-u3-7-5",
            "number": 5,
            "governorate": "Giza 2026",
            "question": "8 kg + 8 g = ..... g",
            "options": [
              "8,000",
              "8,008",
              "8,080",
              "8,800"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8,000 + 8 = 8,008 g."
          },
          {
            "id": "q-u3-7-6",
            "number": 6,
            "governorate": "Damietta 2026",
            "question": "3 meters and 45 cm = ..... cm",
            "options": [
              "42",
              "104",
              "345",
              "453"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "300 + 45 = 345 cm."
          },
          {
            "id": "q-u3-7-7",
            "number": 7,
            "governorate": "Fayoum 2024",
            "question": "7 liters and 150 mL − 780 mL = ..... mL",
            "options": [
              "6,370",
              "6,000",
              "5,370",
              "370"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "7,150 − 780 = 6,370 mL."
          },
          {
            "id": "q-u3-7-8",
            "number": 8,
            "governorate": "Sohag 2026",
            "question": "4,000 m = ..... km",
            "options": [
              "4",
              "40",
              "400",
              "4,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4,000 ÷ 1,000 = 4 km."
          },
          {
            "id": "q-u3-7-9",
            "number": 9,
            "governorate": "Fayoum 2026",
            "question": "One minute + 10 seconds = ..... seconds",
            "options": [
              "10",
              "110",
              "61",
              "70"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "60 + 10 = 70 seconds."
          },
          {
            "id": "q-u3-7-10",
            "number": 10,
            "governorate": "Cairo 2026",
            "question": "The mass of an ant colony is estimated at 14 kg and 89 g. Writing this mass in grams = ..... g",
            "options": [
              "14,890",
              "14,809",
              "14,089",
              "1,489"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "14,000 + 89 = 14,089 g."
          }
        ]
      }
    },
{
      "id": "u4-l1",
      "number": "Lesson 1",
      "title": "Finding the Perimeter",
      "subtitle": "Perimeter of rectangles and squares, and real-life uses",
      "concept": "Unit 4 - Area and Perimeter",
      "parts": [
        {
          "id": "part-u4-1-1",
          "title": "Part 1: What Is Perimeter? Perimeter of a Rectangle",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">A rectangle is a four-sided shape in which each pair of opposite sides is equal in length. Ahmed has a rectangular garden 6 meters long and 4 meters wide, and he wants to build a fence around it. To find the length of the fence we measure the outer line that surrounds the garden. This is called the <b>perimeter</b>.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">Rectangle perimeter formulas (length = L, width = W)</h4><div class=\"text-sm text-sky-800\"><p>1) Perimeter = L + W + L + W</p><p>2) Perimeter = (L × 2) + (W × 2)</p><p>3) Perimeter = 2 × (L + W)</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">Example: Ahmed's garden</h4><div class=\"text-sm text-emerald-800\"><p>Perimeter = 2 × (4 + 6) = 2 × 10 = 20</p><p>So the fence Ahmed needs is 20 meters long.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Remember</h4><div class=\"text-sm text-amber-800\"><p>• The perimeter of any shape = the sum of the lengths of its sides.</p><p>• Perimeter is measured in units of length: km, m, dm, cm ...</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 126)",
            "problem": "A rectangle is 6 m long and 4 m wide. Find its perimeter.",
            "steps": [
              {
                "item": "Step 1",
                "explanation": "Write the formula: Perimeter = 2 × (length + width)."
              },
              {
                "item": "Step 2",
                "explanation": "Substitute: 2 × (6 + 4) = 2 × 10."
              },
              {
                "item": "Result",
                "explanation": "Perimeter = 20 m."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-1",
              "question": "A rectangle is 9 cm long and 4 cm wide. Its perimeter = ..... cm",
              "options": [
                "13",
                "26",
                "36",
                "18"
              ],
              "correctIndex": 1,
              "explanation": "2 × (9 + 4) = 2 × 13 = 26 cm."
            }
          ]
        },
        {
          "id": "part-u4-1-2",
          "title": "Part 2: Perimeter of a Square",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">A square is a rectangle whose four sides are equal, so it is a special case of a rectangle.</p><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">Square perimeter formula (side = S)</h4><div class=\"text-sm text-violet-800\"><p>Perimeter = S + S + S + S = S × 4</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">Examples</h4><div class=\"text-sm text-emerald-800\"><p>a) A square with side 3 dm: perimeter = 3 × 4 = 12 dm.</p><p>b) A square with side 5 m: perimeter = 5 × 4 = 20 m.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Note</h4><div class=\"text-sm text-amber-800\"><p>You can also use the rectangle formulas for a square. The answer is the same.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 127)",
            "problem": "Find the perimeter of a square with side 5 m.",
            "steps": [
              {
                "item": "Step 1",
                "explanation": "Write the formula: Perimeter = side × 4."
              },
              {
                "item": "Step 2",
                "explanation": "Substitute: 5 × 4."
              },
              {
                "item": "Result",
                "explanation": "Perimeter = 20 m."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-2",
              "question": "A square has side 11 cm. Its perimeter = ..... cm",
              "options": [
                "22",
                "33",
                "44",
                "121"
              ],
              "correctIndex": 2,
              "explanation": "11 × 4 = 44 cm."
            }
          ]
        },
        {
          "id": "part-u4-1-3",
          "title": "Part 3: Real-Life Uses of Perimeter",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">A rectangular playground</h4><div class=\"text-sm text-sky-800\"><p>The playground is 100 m long and 50 m wide. A player who runs one full lap around it covers: 2 × (50 + 100) = 2 × 150 = 300 meters.</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">A table with perimeter 12 meters</h4><div class=\"text-sm text-emerald-800\"><p>Half the perimeter = 12 ÷ 2 = 6 m. Choose two numbers that add up to 6 as the dimensions: 5 and 1, or 4 and 2, or 3 and 3 (a square).</p></div></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">A square window with side 3 meters</h4><div class=\"text-sm text-rose-800\"><p>Aluminum needed for the frame = 3 × 4 = 12 meters.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 128)",
            "problem": "A playground is 100 m long and 50 m wide. How many meters does a player cover running one full lap around it?",
            "steps": [
              {
                "item": "Idea",
                "explanation": "One full lap around the playground = its perimeter."
              },
              {
                "item": "Calculation",
                "explanation": "2 × (50 + 100) = 2 × 150 = 300."
              },
              {
                "item": "Result",
                "explanation": "The player covers 300 meters."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-3",
              "question": "A table is a rectangle with perimeter 12 m. Which dimensions are possible?",
              "options": [
                "5 m and 2 m",
                "4 m and 2 m",
                "6 m and 2 m",
                "3 m and 4 m"
              ],
              "correctIndex": 1,
              "explanation": "Half the perimeter = 6, and 4 + 2 = 6."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 1 (Finding the Perimeter)",
        "questions": [
          {
            "id": "fp-u4-1-1",
            "question": "The perimeter of any shape = ..... ",
            "options": [
              "the sum of the lengths of its sides",
              "the product of its sides",
              "the length of one side",
              "the space inside it"
            ],
            "correctIndex": 0,
            "explanation": "Perimeter is the sum of the lengths of the sides of a shape."
          },
          {
            "id": "fp-u4-1-2",
            "question": "A unit used to measure perimeter is ..... ",
            "options": [
              "centimeter",
              "square centimeter",
              "square meter",
              "square kilometer"
            ],
            "correctIndex": 0,
            "explanation": "Perimeter is measured in units of length, such as the centimeter."
          },
          {
            "id": "fp-u4-1-3",
            "question": "The perimeter of a rectangle = ..... ",
            "options": [
              "L × W",
              "2 × (L + W)",
              "L + W",
              "L × 4"
            ],
            "correctIndex": 1,
            "explanation": "Perimeter = 2 × (length + width)."
          },
          {
            "id": "fp-u4-1-4",
            "question": "The perimeter of a square = side length × ..... ",
            "options": [
              "2",
              "3",
              "4",
              "8"
            ],
            "correctIndex": 2,
            "explanation": "A square has four equal sides."
          },
          {
            "id": "fp-u4-1-5",
            "question": "A square has side 11 cm, so its perimeter = ..... cm",
            "options": [
              "22",
              "44",
              "121",
              "33"
            ],
            "correctIndex": 1,
            "explanation": "11 × 4 = 44 cm."
          },
          {
            "id": "fp-u4-1-6",
            "question": "A rectangle has dimensions 5 m and 2 m, so its perimeter = ..... m",
            "options": [
              "10",
              "7",
              "14",
              "20"
            ],
            "correctIndex": 2,
            "explanation": "2 × (5 + 2) = 14 m."
          },
          {
            "id": "fp-u4-1-7",
            "question": "A square garden has side 12 meters, so its perimeter = ..... m",
            "options": [
              "24",
              "36",
              "144",
              "48"
            ],
            "correctIndex": 3,
            "explanation": "12 × 4 = 48 m."
          },
          {
            "id": "fp-u4-1-8",
            "question": "Yassin drew a rectangular picture 9 cm long and 4 cm wide, so its perimeter = ..... cm",
            "options": [
              "13",
              "36",
              "26",
              "18"
            ],
            "correctIndex": 2,
            "explanation": "2 × (9 + 4) = 26 cm."
          },
          {
            "id": "fp-u4-1-9",
            "question": "Which is smaller: the perimeter of a square with side 8 cm, or the perimeter of a rectangle with dimensions 5 cm and 4 cm?",
            "options": [
              "The square (32 cm)",
              "The rectangle (18 cm)",
              "They are equal",
              "Cannot compare"
            ],
            "correctIndex": 1,
            "explanation": "The square's perimeter is 8 × 4 = 32 and the rectangle's is 2 × (5 + 4) = 18. The smaller one is the rectangle."
          },
          {
            "id": "fp-u4-1-10",
            "question": "Marwan said the perimeter of a rectangle 50 cm long and 40 cm wide is 90 cm. The correct perimeter = ..... cm",
            "options": [
              "90",
              "180",
              "2,000",
              "200"
            ],
            "correctIndex": 1,
            "explanation": "Marwan only added the length and width, which is half the perimeter. Perimeter = 2 × (50 + 40) = 180 cm."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 1 Quiz (Finding the Perimeter)",
        "description": "Questions from governorate exams — El Moasser p. 131.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-1-1",
            "number": 1,
            "governorate": "Qena 2026",
            "question": "A rectangle has length L and width W, so its perimeter = ..... ",
            "options": [
              "L + W",
              "L × W",
              "(L + W) × 2",
              "(L × 2) + W"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Perimeter of a rectangle = (L + W) × 2."
          },
          {
            "id": "q-u4-1-2",
            "number": 2,
            "governorate": "Giza 2026",
            "question": "The perimeter of a square with side (S) is ..... ",
            "options": [
              "S + S",
              "S × S",
              "S + 4",
              "S × 4"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "Perimeter of a square = side × 4."
          },
          {
            "id": "q-u4-1-3",
            "number": 3,
            "governorate": "Cairo 2026",
            "question": "A rectangle is 7 cm long and 5 cm wide, so its perimeter = ..... cm",
            "options": [
              "12",
              "24",
              "35",
              "70"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 × (7 + 5) = 24 cm."
          },
          {
            "id": "q-u4-1-4",
            "number": 4,
            "governorate": "Menoufia 2026",
            "question": "A square has side 5 cm, so its perimeter = ..... cm",
            "options": [
              "20",
              "28",
              "30",
              "35"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5 × 4 = 20 cm."
          },
          {
            "id": "q-u4-1-5",
            "number": 5,
            "governorate": "Port Said 2026",
            "question": "A rectangle has dimensions 40 cm and 10 cm, so its perimeter = ..... cm",
            "options": [
              "50",
              "100",
              "400",
              "402"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 × (40 + 10) = 100 cm."
          },
          {
            "id": "q-u4-1-6",
            "number": 6,
            "governorate": "Sharqia 2026",
            "question": "The perimeter of the rectangle with dimensions 5 cm and 3 cm = ..... cm",
            "options": [
              "16",
              "17",
              "18",
              "25"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 × (5 + 3) = 16 cm."
          },
          {
            "id": "q-u4-1-7",
            "number": 7,
            "governorate": "Luxor 2026",
            "question": "A square has side 8 units, so its perimeter = ..... units",
            "options": [
              "8 + 4",
              "8 × 8",
              "8 × 4",
              "8 − 4"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Perimeter of a square = 8 × 4."
          },
          {
            "id": "q-u4-1-8",
            "number": 8,
            "governorate": "Menoufia 2026",
            "question": "A rectangular plot is 6 m long and 4 m wide, so its perimeter = ..... m",
            "options": [
              "20",
              "30",
              "40",
              "50"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 × (6 + 4) = 20 m."
          },
          {
            "id": "q-u4-1-9",
            "number": 9,
            "governorate": "Ismailia 2026",
            "question": "A square garden has side 20 meters. The perimeter of the garden = ..... m",
            "options": [
              "40",
              "60",
              "80",
              "400"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "20 × 4 = 80 m."
          },
          {
            "id": "q-u4-1-10",
            "number": 10,
            "governorate": "Gharbia 2026",
            "question": "A rectangular sports hall is 7 meters long and 4 meters wide. Its perimeter = ..... m",
            "options": [
              "11",
              "28",
              "22",
              "44"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "2 × (7 + 4) = 22 m."
          }
        ]
      }
    },
{
      "id": "u4-l2",
      "number": "Lesson 2",
      "title": "Finding the Area",
      "subtitle": "Area of rectangles and squares, and the difference between perimeter and area",
      "concept": "Unit 4 - Area and Perimeter",
      "parts": [
        {
          "id": "part-u4-2-1",
          "title": "Part 1: What Is Area? Area of a Rectangle",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">Mahmoud tiled the floor of a room with square tiles, each with a side of one unit. The number of tiles he used is the <b>area</b>: the number of square units that cover the shape.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">Rectangle area formula (length = L, width = W)</h4><div class=\"text-sm text-sky-800\"><p>Area = length × width = L × W</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">Example: Mahmoud's room</h4><div class=\"text-sm text-emerald-800\"><p>Length 5 units and width 3 units: Area = 5 × 3 = 15 square units, so he used 15 tiles.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Remember</h4><div class=\"text-sm text-amber-800\"><p>Area is measured in square units such as: km², m², dm², cm².</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 132)",
            "problem": "A room is 5 units long and 3 units wide. How many square tiles (side 1 unit) cover its floor?",
            "steps": [
              {
                "item": "Idea",
                "explanation": "Number of tiles = area = length × width."
              },
              {
                "item": "Calculation",
                "explanation": "5 × 3 = 15."
              },
              {
                "item": "Result",
                "explanation": "Area = 15 square units, so 15 tiles."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-1",
              "question": "A rectangle is 9 cm long and 5 cm wide. Its area = ..... cm²",
              "options": [
                "14",
                "45",
                "36",
                "28"
              ],
              "correctIndex": 1,
              "explanation": "9 × 5 = 45 cm²."
            }
          ]
        },
        {
          "id": "part-u4-2-2",
          "title": "Part 2: Area of a Square",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">Square area formula (side = S)</h4><div class=\"text-sm text-violet-800\"><p>Area = side × itself = S × S</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">Examples</h4><div class=\"text-sm text-emerald-800\"><p>A square with side 3 units: Area = 3 × 3 = 9 square units.</p><p>A square with side 6 m: Area = 6 × 6 = 36 m².</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 133)",
            "problem": "Find the area of a square with side 6 m.",
            "steps": [
              {
                "item": "Formula",
                "explanation": "Area = side × itself."
              },
              {
                "item": "Calculation",
                "explanation": "6 × 6 = 36."
              },
              {
                "item": "Result",
                "explanation": "Area = 36 m²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-2",
              "question": "A square has side 5 dm. Its area = ..... dm²",
              "options": [
                "10",
                "20",
                "25",
                "15"
              ],
              "correctIndex": 2,
              "explanation": "5 × 5 = 25 dm²."
            }
          ]
        },
        {
          "id": "part-u4-2-3",
          "title": "Part 3: Perimeter or Area?",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">When do we find the perimeter?</h4><div class=\"text-sm text-rose-800\"><p>When we need the length of the outer border around a shape (a fence, a rope, a frame).</p></div></div><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">When do we find the area?</h4><div class=\"text-sm text-sky-800\"><p>When we need the space inside a shape (tiling, covering, painting).</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Do not forget the units</h4><div class=\"text-sm text-amber-800\"><p>Units of perimeter: km, m, dm, cm. Units of area: km², m², dm², cm².</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 133)",
            "problem": "A piece of cloth is a rectangle 9 m × 2 m. What are its perimeter and area?",
            "steps": [
              {
                "item": "Perimeter",
                "explanation": "2 × (9 + 2) = 22 m (the length of the outer border)."
              },
              {
                "item": "Area",
                "explanation": "9 × 2 = 18 m² (the space inside the shape)."
              },
              {
                "item": "Result",
                "explanation": "Perimeter 22 m, area 18 m²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-3",
              "question": "To find the length of the fence around a garden, we calculate the ..... ",
              "options": [
                "area",
                "perimeter",
                "volume",
                "mass"
              ],
              "correctIndex": 1,
              "explanation": "The length of the outer border is the perimeter."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 2 (Finding the Area)",
        "questions": [
          {
            "id": "fp-u4-2-1",
            "question": "Area is measured in ..... units",
            "options": [
              "length",
              "square",
              "mass",
              "time"
            ],
            "correctIndex": 1,
            "explanation": "Area is measured in square units such as cm²."
          },
          {
            "id": "fp-u4-2-2",
            "question": "The area of a rectangle = ..... ",
            "options": [
              "L + W",
              "2 × (L + W)",
              "L × W",
              "L × 4"
            ],
            "correctIndex": 2,
            "explanation": "Area = length × width."
          },
          {
            "id": "fp-u4-2-3",
            "question": "The area of a square with side 6 m = ..... m²",
            "options": [
              "24",
              "12",
              "36",
              "66"
            ],
            "correctIndex": 2,
            "explanation": "6 × 6 = 36 m²."
          },
          {
            "id": "fp-u4-2-4",
            "question": "The area of a rectangle 5 meters long and 3 meters wide = ..... m²",
            "options": [
              "8",
              "16",
              "15",
              "30"
            ],
            "correctIndex": 2,
            "explanation": "5 × 3 = 15 m²."
          },
          {
            "id": "fp-u4-2-5",
            "question": "A room has a square floor with side 4 meters. The area of its floor = ..... m²",
            "options": [
              "8",
              "16",
              "12",
              "20"
            ],
            "correctIndex": 1,
            "explanation": "4 × 4 = 16 m²."
          },
          {
            "id": "fp-u4-2-6",
            "question": "A square picture has side 8 cm. The area of the glass piece that covers it = ..... cm²",
            "options": [
              "32",
              "16",
              "64",
              "88"
            ],
            "correctIndex": 2,
            "explanation": "8 × 8 = 64 cm²."
          },
          {
            "id": "fp-u4-2-7",
            "question": "A table measures 8 meters by 6 meters. The area of the glass piece needed for it = ..... m²",
            "options": [
              "28",
              "48",
              "14",
              "42"
            ],
            "correctIndex": 1,
            "explanation": "8 × 6 = 48 m²."
          },
          {
            "id": "fp-u4-2-8",
            "question": "Rahaf's painting is a square with side 30 cm, and Mohamed's painting is a 40 cm × 20 cm rectangle. Which has the larger area?",
            "options": [
              "Rahaf's painting (900 cm²)",
              "Mohamed's painting (800 cm²)",
              "They are equal",
              "Cannot tell"
            ],
            "correctIndex": 0,
            "explanation": "Rahaf's area is 30 × 30 = 900 cm² and Mohamed's is 40 × 20 = 800 cm²."
          },
          {
            "id": "fp-u4-2-9",
            "question": "Ahmed said the area of a rectangle 20 m long and 10 m wide is 60 m². The correct area = ..... m²",
            "options": [
              "60",
              "200",
              "30",
              "400"
            ],
            "correctIndex": 1,
            "explanation": "Ahmed used the perimeter formula. Area = 20 × 10 = 200 m²."
          },
          {
            "id": "fp-u4-2-10",
            "question": "A rectangular paper is 15 cm long and 10 cm wide. Mahmoud cut out a square of area 64 cm². The area of the remaining part = ..... cm²",
            "options": [
              "86",
              "150",
              "214",
              "74"
            ],
            "correctIndex": 0,
            "explanation": "The paper's area is 15 × 10 = 150 cm², and the rest is 150 − 64 = 86 cm²."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 2 Quiz (Finding the Area)",
        "description": "Questions from governorate exams — El Moasser pp. 135-136.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-2-1",
            "number": 1,
            "governorate": "El Moasser p. 135",
            "question": "A unit used to measure area is ..... ",
            "options": [
              "centimeter",
              "square centimeter",
              "meter",
              "decimeter"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Area is measured in square units, such as the square centimeter."
          },
          {
            "id": "q-u4-2-2",
            "number": 2,
            "governorate": "Ismailia 2026",
            "question": "A rectangle has length L and width W, so its area = ..... ",
            "options": [
              "L + W",
              "L × W",
              "2 × (L + W)",
              "L + (2 × W)"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Area = length × width."
          },
          {
            "id": "q-u4-2-3",
            "number": 3,
            "governorate": "Suez 2026",
            "question": "A square has side 3 cm, so its area = ..... cm²",
            "options": [
              "6",
              "9",
              "12",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 × 3 = 9 cm²."
          },
          {
            "id": "q-u4-2-4",
            "number": 4,
            "governorate": "Cairo 2026",
            "question": "A rectangle is 8 cm long and 4 cm wide, so its area = ..... cm²",
            "options": [
              "24",
              "28",
              "32",
              "35"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 × 4 = 32 cm²."
          },
          {
            "id": "q-u4-2-5",
            "number": 5,
            "governorate": "Giza 2026",
            "question": "A square has side 7 meters, so its area = ..... m²",
            "options": [
              "10",
              "14",
              "28",
              "49"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "7 × 7 = 49 m²."
          },
          {
            "id": "q-u4-2-6",
            "number": 6,
            "governorate": "Red Sea 2026",
            "question": "A rectangle is 6 cm long and 2 cm wide, so its area = ..... cm²",
            "options": [
              "6 + (2 × 2)",
              "2 × (6 + 2)",
              "6 × 2",
              "6 + 2"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Area = 6 × 2 = 12 cm²."
          },
          {
            "id": "q-u4-2-7",
            "number": 7,
            "governorate": "Sohag 2026",
            "question": "A square has side 8 cm, so its area = ..... cm²",
            "options": [
              "16",
              "32",
              "64",
              "36"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 × 8 = 64 cm²."
          },
          {
            "id": "q-u4-2-8",
            "number": 8,
            "governorate": "Ismailia 2026",
            "question": "A rectangle is 7 m long and 5 m wide, so its area = ..... m²",
            "options": [
              "12",
              "24",
              "28",
              "35"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "7 × 5 = 35 m²."
          },
          {
            "id": "q-u4-2-9",
            "number": 9,
            "governorate": "El Moasser p. 135",
            "question": "A square has side L, so its area = ..... ",
            "options": [
              "2 × L",
              "L × L",
              "3 × L",
              "4 × L"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Area of a square = L × L."
          },
          {
            "id": "q-u4-2-10",
            "number": 10,
            "governorate": "El Moasser p. 135",
            "question": "A rectangle is 9 cm long and 5 cm wide, so its area = ..... cm²",
            "options": [
              "14",
              "28",
              "36",
              "45"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "9 × 5 = 45 cm²."
          }
        ]
      }
    },
{
      "id": "u4-l3",
      "number": "Lesson 3",
      "title": "Unknown Dimensions",
      "subtitle": "Finding an unknown side of a rectangle or square from its perimeter or area",
      "concept": "Unit 4 - Area and Perimeter",
      "parts": [
        {
          "id": "part-u4-3-1",
          "title": "Part 1: Finding an Unknown Dimension from the Perimeter",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">If the unknown dimension is the length (L)</h4><div class=\"text-sm text-sky-800\"><p>Half the perimeter = perimeter ÷ 2</p><p>Length = half the perimeter − width</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">If the unknown dimension is the width (W)</h4><div class=\"text-sm text-emerald-800\"><p>Width = half the perimeter − length</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Example</h4><div class=\"text-sm text-amber-800\"><p>A rectangle has perimeter 18 cm and width 3 cm. Half the perimeter = 18 ÷ 2 = 9 cm, and the length = 9 − 3 = 6 cm.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 138)",
            "problem": "A rectangle has perimeter 22 m and width 5 m. Find its length.",
            "steps": [
              {
                "item": "Half the perimeter",
                "explanation": "22 ÷ 2 = 11 m."
              },
              {
                "item": "Length",
                "explanation": "11 − 5 = 6 m."
              },
              {
                "item": "Check",
                "explanation": "2 × (6 + 5) = 22 m ✔"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-1",
              "question": "A rectangle has perimeter 24 cm and width 4 cm. Its length = ..... cm",
              "options": [
                "8",
                "20",
                "12",
                "6"
              ],
              "correctIndex": 0,
              "explanation": "Half the perimeter is 12, and the length is 12 − 4 = 8 cm."
            }
          ]
        },
        {
          "id": "part-u4-3-2",
          "title": "Part 2: Finding an Unknown Dimension from the Area",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">If the unknown dimension is the length</h4><div class=\"text-sm text-sky-800\"><p>Length = area ÷ width</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">If the unknown dimension is the width</h4><div class=\"text-sm text-emerald-800\"><p>Width = area ÷ length</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Example</h4><div class=\"text-sm text-amber-800\"><p>A rectangle has area 16 cm² and width 2 cm: Length = 16 ÷ 2 = 8 cm. A rectangle has area 18 m² and length 9 m: Width = 18 ÷ 9 = 2 m.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 138)",
            "problem": "A rectangle has area 30 cm² and width 5 cm. Find its length.",
            "steps": [
              {
                "item": "Formula",
                "explanation": "Length = area ÷ width."
              },
              {
                "item": "Calculation",
                "explanation": "30 ÷ 5 = 6."
              },
              {
                "item": "Result",
                "explanation": "Length = 6 cm."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-2",
              "question": "A rectangle has area 30 m² and length 6 m. Its width = ..... m",
              "options": [
                "24",
                "36",
                "5",
                "180"
              ],
              "correctIndex": 2,
              "explanation": "30 ÷ 6 = 5 m."
            }
          ]
        },
        {
          "id": "part-u4-3-3",
          "title": "Part 3: The Unknown Side of a Square",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">From the perimeter</h4><div class=\"text-sm text-violet-800\"><p>Side = perimeter ÷ 4. Example: a square has perimeter 12 cm, so its side = 12 ÷ 4 = 3 cm.</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">From the area</h4><div class=\"text-sm text-emerald-800\"><p>We look for a number that gives the area when multiplied by itself. Example: a square has area 25 cm², so its side is 5 cm because 5 × 5 = 25.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 139)",
            "problem": "A square has perimeter 36 cm. Find its side and its area.",
            "steps": [
              {
                "item": "Side",
                "explanation": "36 ÷ 4 = 9 cm."
              },
              {
                "item": "Area",
                "explanation": "9 × 9 = 81 cm²."
              },
              {
                "item": "Result",
                "explanation": "Side 9 cm and area 81 cm²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-3",
              "question": "A square has area 64 m². Its side = ..... m",
              "options": [
                "8",
                "16",
                "32",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "8 × 8 = 64."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 3 (Unknown Dimensions)",
        "questions": [
          {
            "id": "fp-u4-3-1",
            "question": "A rectangle has perimeter 18 cm and width 3 cm. Half the perimeter = ..... cm",
            "options": [
              "9",
              "6",
              "15",
              "36"
            ],
            "correctIndex": 0,
            "explanation": "Half the perimeter = 18 ÷ 2 = 9 cm."
          },
          {
            "id": "fp-u4-3-2",
            "question": "A rectangle has perimeter 18 cm and width 3 cm. Its length = ..... cm",
            "options": [
              "15",
              "6",
              "9",
              "27"
            ],
            "correctIndex": 1,
            "explanation": "Length = half the perimeter − width = 9 − 3 = 6 cm."
          },
          {
            "id": "fp-u4-3-3",
            "question": "A rectangle has area 16 cm² and width 2 cm. Its length = ..... cm",
            "options": [
              "14",
              "32",
              "8",
              "18"
            ],
            "correctIndex": 2,
            "explanation": "Length = area ÷ width = 16 ÷ 2 = 8 cm."
          },
          {
            "id": "fp-u4-3-4",
            "question": "A rectangle has area 18 m² and length 9 m. Its width = ..... m",
            "options": [
              "9",
              "2",
              "27",
              "162"
            ],
            "correctIndex": 1,
            "explanation": "Width = 18 ÷ 9 = 2 m."
          },
          {
            "id": "fp-u4-3-5",
            "question": "A square has perimeter 12 cm. Its side = ..... cm",
            "options": [
              "3",
              "4",
              "6",
              "8"
            ],
            "correctIndex": 0,
            "explanation": "Side = perimeter ÷ 4 = 12 ÷ 4 = 3 cm."
          },
          {
            "id": "fp-u4-3-6",
            "question": "A square has area 25 cm². Its side = ..... cm",
            "options": [
              "5",
              "12",
              "6",
              "10"
            ],
            "correctIndex": 0,
            "explanation": "5 × 5 = 25, so the side is 5 cm."
          },
          {
            "id": "fp-u4-3-7",
            "question": "A rectangle has area 28 cm² and width 4 cm. Its length and perimeter are ..... ",
            "options": [
              "7 cm and 22 cm",
              "7 cm and 11 cm",
              "24 cm and 56 cm",
              "32 cm and 72 cm"
            ],
            "correctIndex": 0,
            "explanation": "Length = 28 ÷ 4 = 7 cm, and perimeter = 2 × (4 + 7) = 22 cm."
          },
          {
            "id": "fp-u4-3-8",
            "question": "A square has perimeter 36 cm. Its side and area are ..... ",
            "options": [
              "9 cm and 81 cm²",
              "9 cm and 36 cm²",
              "8 cm and 64 cm²",
              "32 cm and 1,024 cm²"
            ],
            "correctIndex": 0,
            "explanation": "Side = 36 ÷ 4 = 9 cm, and area = 9 × 9 = 81 cm²."
          },
          {
            "id": "fp-u4-3-9",
            "question": "Ibrahim said a rectangle with area 24 cm² and length 6 cm has width 18 cm. The correct width = ..... cm",
            "options": [
              "4",
              "18",
              "30",
              "144"
            ],
            "correctIndex": 0,
            "explanation": "Width = area ÷ length = 24 ÷ 6 = 4 cm. Ibrahim subtracted instead of dividing."
          },
          {
            "id": "fp-u4-3-10",
            "question": "A rectangular garden has perimeter 116 meters and length 50 meters. Its width = ..... m",
            "options": [
              "8",
              "66",
              "58",
              "108"
            ],
            "correctIndex": 0,
            "explanation": "Half the perimeter = 58, and the width = 58 − 50 = 8 m."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 3 Quiz (Unknown Dimensions)",
        "description": "Questions from governorate exams — El Moasser pp. 141-143.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-3-1",
            "number": 1,
            "governorate": "Cairo 2026",
            "question": "A square has perimeter 36 cm, so its side = ..... cm",
            "options": [
              "6",
              "7",
              "8",
              "9"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "Side = 36 ÷ 4 = 9 cm."
          },
          {
            "id": "q-u4-3-2",
            "number": 2,
            "governorate": "Assiut 2026",
            "question": "A rectangle has area 54 cm² and length 9 cm, so its width = ..... cm",
            "options": [
              "8",
              "7",
              "6",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Width = 54 ÷ 9 = 6 cm."
          },
          {
            "id": "q-u4-3-3",
            "number": 3,
            "governorate": "Sohag 2026",
            "question": "A square has area 100 cm², so its side = ..... cm",
            "options": [
              "8",
              "9",
              "10",
              "20"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "10 × 10 = 100, so the side is 10 cm."
          },
          {
            "id": "q-u4-3-4",
            "number": 4,
            "governorate": "Alexandria 2025",
            "question": "A rectangle has perimeter 20 cm and width 4 cm, so its length = ..... cm",
            "options": [
              "5",
              "6",
              "9",
              "12"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Half the perimeter = 10, and the length = 10 − 4 = 6 cm."
          },
          {
            "id": "q-u4-3-5",
            "number": 5,
            "governorate": "Qena 2026",
            "question": "A square has perimeter 12 cm, so its area = ..... cm²",
            "options": [
              "3",
              "9",
              "48",
              "144"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "Side = 12 ÷ 4 = 3 cm, and area = 3 × 3 = 9 cm²."
          },
          {
            "id": "q-u4-3-6",
            "number": 6,
            "governorate": "Fayoum 2026",
            "question": "A square garden has perimeter 16 m, so its side = ..... m",
            "options": [
              "4",
              "8",
              "16",
              "18"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "16 ÷ 4 = 4 m."
          },
          {
            "id": "q-u4-3-7",
            "number": 7,
            "governorate": "Menoufia 2026",
            "question": "A rectangle has area 36 cm² and width 4 cm, so its length = ..... cm",
            "options": [
              "9",
              "8",
              "7",
              "6"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "Length = 36 ÷ 4 = 9 cm."
          },
          {
            "id": "q-u4-3-8",
            "number": 8,
            "governorate": "El Moasser p. 141",
            "question": "A square has perimeter 28 cm, so its side = ..... cm",
            "options": [
              "6",
              "7",
              "9",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "28 ÷ 4 = 7 cm."
          },
          {
            "id": "q-u4-3-9",
            "number": 9,
            "governorate": "El Moasser p. 141",
            "question": "A square has area 64 cm², so its side = ..... cm",
            "options": [
              "4",
              "8",
              "12",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8 × 8 = 64, so the side is 8 cm."
          },
          {
            "id": "q-u4-3-10",
            "number": 10,
            "governorate": "El Moasser p. 141",
            "question": "A rectangle has perimeter 24 m and width 4 m, so its length = ..... m",
            "options": [
              "12",
              "20",
              "8",
              "6"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "Half the perimeter = 12, and the length = 12 − 4 = 8 m."
          }
        ]
      }
    },
{
      "id": "u4-l4",
      "number": "Lesson 4",
      "title": "Composite Geometric Shapes",
      "subtitle": "Perimeter and area of composite shapes by splitting or subtracting",
      "concept": "Unit 4 - Area and Perimeter",
      "parts": [
        {
          "id": "part-u4-4-1",
          "title": "Part 1: Recognizing Composite Shapes",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><p class=\"text-base text-gray-700 leading-relaxed\">A <b>composite shape</b> is a shape made up of simple geometric shapes such as squares and rectangles.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">Perimeter of a composite shape</h4><div class=\"text-sm text-sky-800\"><p>Perimeter = the sum of the lengths of its sides. Example: Marwan's garden: 8 + 8 + 10 + 4 + 2 + 4 = 36 meters.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 144)",
            "problem": "Marwan's garden has sides 8, 8, 10, 4, 2 and 4 m. Find its perimeter.",
            "steps": [
              {
                "item": "Rule",
                "explanation": "The perimeter of any shape = the sum of the lengths of its sides."
              },
              {
                "item": "Calculation",
                "explanation": "8 + 8 + 10 + 4 + 2 + 4."
              },
              {
                "item": "Result",
                "explanation": "Perimeter = 36 m."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-1",
              "question": "The perimeter of a composite shape = ..... ",
              "options": [
                "the sum of the lengths of its outer sides",
                "its area",
                "twice its area",
                "its longest side"
              ],
              "correctIndex": 0,
              "explanation": "Perimeter is the sum of the lengths of the sides."
            }
          ]
        },
        {
          "id": "part-u4-4-2",
          "title": "Part 2: Area of a Composite Shape",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">Method 1: Splitting</h4><div class=\"text-sm text-emerald-800\"><p>Split the shape into a square and a rectangle, find the area of each, then add. Area of the square = 8 × 8 = 64 m², area of the rectangle = 4 × 2 = 8 m², so the area of the garden = 64 + 8 = 72 m².</p></div></div><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">Method 2: Subtracting</h4><div class=\"text-sm text-violet-800\"><p>Complete the shape into a large rectangle (8 × 10 = 80 m²), then subtract the small rectangle that was added (8 m²): 80 − 8 = 72 m².</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">Remember</h4><div class=\"text-sm text-amber-800\"><p>The area of a composite shape does not change when it is split in different ways.</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser pp. 144-145)",
            "problem": "Find the area of Marwan's garden by splitting.",
            "steps": [
              {
                "item": "Square",
                "explanation": "8 × 8 = 64 m²."
              },
              {
                "item": "Rectangle",
                "explanation": "4 × 2 = 8 m²."
              },
              {
                "item": "Result",
                "explanation": "72 m²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-2",
              "question": "A square has side 8 m and a rectangle is 4 m × 2 m. The sum of their areas = ..... m²",
              "options": [
                "72",
                "64",
                "80",
                "12"
              ],
              "correctIndex": 0,
              "explanation": "64 + 8 = 72 m²."
            }
          ]
        },
        {
          "id": "part-u4-4-3",
          "title": "Part 3: Combining Shapes and Applications",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"ltr\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">Combining two shapes</h4><div class=\"text-sm text-rose-800\"><p>Two shapes can be combined into one composite shape in more than one way. The area of the new shape = the sum of the areas of the two shapes.</p></div></div><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">Example</h4><div class=\"text-sm text-sky-800\"><p>Two shapes with areas 21 cm² and 10 cm²: area of the composite shape = 21 + 10 = 31 cm².</p></div></div></div>",
          "workedExample": {
            "title": "Worked Example (El Moasser p. 145)",
            "problem": "Two shapes with areas 21 cm² and 10 cm² are combined into one shape. What is the area of the composite shape?",
            "steps": [
              {
                "item": "Idea",
                "explanation": "Add the areas of the two shapes."
              },
              {
                "item": "Calculation",
                "explanation": "21 + 10."
              },
              {
                "item": "Result",
                "explanation": "31 cm²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-3",
              "question": "Two shapes have areas 27 m² and 5 m². The area of the composite shape = ..... m²",
              "options": [
                "22",
                "32",
                "135",
                "35"
              ],
              "correctIndex": 1,
              "explanation": "27 + 5 = 32 m²."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "Formative Practice: Lesson 4 (Composite Geometric Shapes)",
        "questions": [
          {
            "id": "fp-u4-4-1",
            "question": "A composite shape is made up of ..... ",
            "options": [
              "simple geometric shapes such as squares and rectangles",
              "a circle only",
              "a straight line",
              "a triangle only"
            ],
            "correctIndex": 0,
            "explanation": "A composite shape is made up of simple geometric shapes."
          },
          {
            "id": "fp-u4-4-2",
            "question": "Marwan's garden is made of a square with side 8 m and a 4 m × 2 m rectangle. Its area = ..... m²",
            "options": [
              "72",
              "64",
              "80",
              "12"
            ],
            "correctIndex": 0,
            "explanation": "64 + 8 = 72 m²."
          },
          {
            "id": "fp-u4-4-3",
            "question": "A large 8 m × 10 m rectangle has a smaller rectangle of area 8 m² removed. The area of the remaining shape = ..... m²",
            "options": [
              "80",
              "72",
              "88",
              "18"
            ],
            "correctIndex": 1,
            "explanation": "80 − 8 = 72 m²."
          },
          {
            "id": "fp-u4-4-4",
            "question": "The perimeter of a composite shape with sides 8, 9, 3, 7, 5 and 2 cm = ..... cm",
            "options": [
              "34",
              "28",
              "44",
              "24"
            ],
            "correctIndex": 0,
            "explanation": "Perimeter = sum of the sides = 8 + 9 + 3 + 7 + 5 + 2 = 34 cm."
          },
          {
            "id": "fp-u4-4-5",
            "question": "A large rectangle of area 72 m² has a small rectangle of area 35 m² removed. The area of the shape = ..... m²",
            "options": [
              "107",
              "37",
              "47",
              "27"
            ],
            "correctIndex": 1,
            "explanation": "72 − 35 = 37 m²."
          },
          {
            "id": "fp-u4-4-6",
            "question": "A composite shape is made of two rectangles with areas 21 cm² and 10 cm². Its area = ..... cm²",
            "options": [
              "31",
              "11",
              "210",
              "41"
            ],
            "correctIndex": 0,
            "explanation": "21 + 10 = 31 cm²."
          },
          {
            "id": "fp-u4-4-7",
            "question": "When a composite shape is split in different ways, its area ..... ",
            "options": [
              "does not change",
              "increases",
              "decreases",
              "doubles"
            ],
            "correctIndex": 0,
            "explanation": "The area of a composite shape does not change when it is split in a different way."
          },
          {
            "id": "fp-u4-4-8",
            "question": "Mona found the area of a shape to be 87 cm², and Ola found 66 cm² (45 + 21). Who is correct?",
            "options": [
              "Ola, because she split the shape correctly",
              "Mona",
              "Both",
              "Neither"
            ],
            "correctIndex": 0,
            "explanation": "Ola split the shape correctly. Mona made a mistake in the dimensions of the second rectangle."
          },
          {
            "id": "fp-u4-4-9",
            "question": "Two shapes with areas 27 m² and 5 m² are combined. The area of the new shape = ..... m²",
            "options": [
              "22",
              "135",
              "32",
              "31"
            ],
            "correctIndex": 2,
            "explanation": "27 + 5 = 32 m²."
          },
          {
            "id": "fp-u4-4-10",
            "question": "A composite shape is made of a square with side 3 cm and a 9 cm × 2 cm rectangle. Its area = ..... cm²",
            "options": [
              "27",
              "11",
              "54",
              "18"
            ],
            "correctIndex": 0,
            "explanation": "9 + 18 = 27 cm²."
          }
        ]
      },
      "gradedQuiz": {
        "title": "Lesson 4 Quiz (Composite Geometric Shapes)",
        "description": "Problems on composite shapes — El Moasser pp. 147-148.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-4-1",
            "number": 1,
            "governorate": "El Moasser pp. 147-148",
            "question": "A composite shape is made of a 10 cm × 3 cm rectangle and a 4 cm × 2 cm rectangle. Its area = ..... cm²",
            "options": [
              "38",
              "30",
              "14",
              "34"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 8 = 38 cm²."
          },
          {
            "id": "q-u4-4-2",
            "number": 2,
            "governorate": "El Moasser pp. 147-148",
            "question": "A composite shape is made of a 6 cm × 5 cm rectangle and a 3 cm × 1 cm rectangle. Its area = ..... cm²",
            "options": [
              "33",
              "30",
              "36",
              "39"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 3 = 33 cm²."
          },
          {
            "id": "q-u4-4-3",
            "number": 3,
            "governorate": "El Moasser pp. 147-148",
            "question": "A large 8 m × 10 m rectangle has a 3 m × 5 m rectangle removed. The area of the shape = ..... m²",
            "options": [
              "65",
              "80",
              "95",
              "15"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "80 − 15 = 65 m²."
          },
          {
            "id": "q-u4-4-4",
            "number": 4,
            "governorate": "El Moasser pp. 147-148",
            "question": "A composite shape is made of a 7 cm × 5 cm rectangle and a 3 cm × 2 cm rectangle. Its area = ..... cm²",
            "options": [
              "41",
              "35",
              "6",
              "29"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "35 + 6 = 41 cm²."
          },
          {
            "id": "q-u4-4-5",
            "number": 5,
            "governorate": "El Moasser pp. 147-148",
            "question": "The perimeter of Marwan's garden, with sides 8, 8, 10, 4, 2 and 4 m = ..... m",
            "options": [
              "36",
              "32",
              "40",
              "72"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 8 + 10 + 4 + 2 + 4 = 36 m."
          },
          {
            "id": "q-u4-4-6",
            "number": 6,
            "governorate": "El Moasser pp. 147-148",
            "question": "A large 8 cm × 9 cm rectangle has a part of area 12 cm² removed. The area of the remaining part = ..... cm²",
            "options": [
              "60",
              "84",
              "72",
              "20"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "72 − 12 = 60 cm²."
          },
          {
            "id": "q-u4-4-7",
            "number": 7,
            "governorate": "El Moasser pp. 147-148",
            "question": "Rami's room is 5 m × 4 m, and his father's room is 7 m × 4 m. The area of his father's room is larger than Rami's by ..... m²",
            "options": [
              "8",
              "2",
              "28",
              "20"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "28 − 20 = 8 m²."
          },
          {
            "id": "q-u4-4-8",
            "number": 8,
            "governorate": "El Moasser pp. 147-148",
            "question": "Sherif wants to put a fence around a plot with sides 8, 9, 6, 14, 15 and 6 m. The length of the fence = ..... m",
            "options": [
              "58",
              "52",
              "64",
              "42"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 9 + 6 + 14 + 15 + 6 = 58 m."
          },
          {
            "id": "q-u4-4-9",
            "number": 9,
            "governorate": "El Moasser pp. 147-148",
            "question": "A composite shape is made of a 4 cm × 2 cm rectangle and a 2 cm × 1 cm rectangle. Its area = ..... cm²",
            "options": [
              "10",
              "8",
              "12",
              "6"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 2 = 10 cm²."
          },
          {
            "id": "q-u4-4-10",
            "number": 10,
            "governorate": "El Moasser pp. 147-148",
            "question": "A composite shape is made of a 2 m × 3 m rectangle and a 2 m × 6 m rectangle. Its area = ..... m²",
            "options": [
              "18",
              "12",
              "6",
              "36"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6 + 12 = 18 m²."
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
  "unit3Assessment": {
    "id": "unit3Assessment",
    "title": "Unit 3 Test (Measurement Concepts)",
    "subtitle": "Comprehensive test on Unit 3 — from El Moasser tests pp. 118-124",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u3t-1",
        "number": 1,
        "governorate": "Qena 2026",
        "question": "12 liters + 150 mL = ..... mL",
        "options": [
          "11,150",
          "11,850",
          "12,150",
          "15,120"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "12 liters = 12,000 mL; 12,000 + 150 = 12,150 mL."
      },
      {
        "id": "u3t-2",
        "number": 2,
        "governorate": "Fayoum 2024",
        "question": "Which of the following masses is the greatest?",
        "options": [
          "900 g",
          "16 kg",
          "18 kg",
          "20,000 g"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "20,000 g = 20 kg, which is greater than 18 kg."
      },
      {
        "id": "u3t-3",
        "number": 3,
        "governorate": "Giza 2026",
        "question": "1 day and 4 hours = ..... hours",
        "options": [
          "24",
          "26",
          "28",
          "20"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "1 day = 24 hours; 24 + 4 = 28 hours."
      },
      {
        "id": "u3t-4",
        "number": 4,
        "question": "3 km = ..... m",
        "options": [
          "30",
          "300",
          "3,000",
          "30,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "3 × 1,000 = 3,000 m."
      },
      {
        "id": "u3t-5",
        "number": 5,
        "question": "4,200 mL = ..... liters, ..... mL",
        "options": [
          "4 liters, 200 mL",
          "42 liters",
          "4 liters, 20 mL",
          "400 liters, 2 mL"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "4,200 = 4,000 + 200 = 4 liters and 200 mL."
      },
      {
        "id": "u3t-6",
        "number": 6,
        "question": "The suitable unit for measuring the mass of a sack of rice is the ..... ",
        "options": [
          "gram",
          "kilogram",
          "ton",
          "liter"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "A sack of rice is relatively heavy; it is measured in kilograms."
      },
      {
        "id": "u3t-7",
        "number": 7,
        "question": "16 m = ..... dm",
        "options": [
          "1.6",
          "160",
          "1,600",
          "106"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "16 × 10 = 160 dm."
      },
      {
        "id": "u3t-8",
        "number": 8,
        "governorate": "Fayoum 2026",
        "question": "3 liters and 68 mL = ..... mL",
        "options": [
          "3,707",
          "3,700",
          "3,068",
          "3,007"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "3,000 + 68 = 3,068 mL."
      },
      {
        "id": "u3t-9",
        "number": 9,
        "question": "An hour and a half = ..... minutes",
        "options": [
          "60",
          "75",
          "90",
          "120"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "60 + 30 = 90 minutes."
      },
      {
        "id": "u3t-10",
        "number": 10,
        "question": "190 minutes = ..... hours, ..... minutes",
        "options": [
          "3 hours, 10 minutes",
          "1 hour, 90 minutes",
          "3 hours, 30 minutes",
          "19 hours"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "190 = 180 + 10 = 3 hours and 10 minutes."
      },
      {
        "id": "u3t-11",
        "number": 11,
        "question": "8:00 − 16 minutes = ..... ",
        "options": [
          "7:44",
          "7:56",
          "8:16",
          "6:44"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "Borrow an hour: 7:60 − 0:16 = 7:44."
      },
      {
        "id": "u3t-12",
        "number": 12,
        "governorate": "Assiut 2026",
        "question": "The mass of a watermelon is 11 kg and the mass of an orange is 250 g. The difference between the two masses in grams = ..... ",
        "options": [
          "10,750 g",
          "1,075 g",
          "11,250 g",
          "750 g"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "11,000 − 250 = 10,750 g."
      },
      {
        "id": "u3t-13",
        "number": 13,
        "question": "Arrange in ascending order: 90 meters, 90 millimeters, 90 kilometers, 90 centimeters",
        "options": [
          "90 mm, 90 cm, 90 m, 90 km",
          "90 cm, 90 mm, 90 m, 90 km",
          "90 km, 90 m, 90 cm, 90 mm",
          "90 mm, 90 m, 90 cm, 90 km"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "For the same number, the units in ascending order are: mm, cm, m, km."
      },
      {
        "id": "u3t-14",
        "number": 14,
        "governorate": "Monufia 2026",
        "question": "Ahmed studies 2 hours daily. How many hours does he study in 20 days?",
        "options": [
          "40",
          "20",
          "22",
          "400"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "2 × 20 = 40 hours."
      },
      {
        "id": "u3t-15",
        "number": 15,
        "governorate": "Beheira 2025",
        "question": "Eman bought a 2-liter juice carton and drank 1,200 mL of it. The amount of juice left in milliliters = ..... ",
        "options": [
          "800 mL",
          "1,200 mL",
          "2,200 mL",
          "80 mL"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "2 liters = 2,000 mL; 2,000 − 1,200 = 800 mL."
      }
    ]
  },
  "unit4Assessment": {
    "id": "unit4Assessment",
    "title": "Unit 4 Test (Area and Perimeter)",
    "subtitle": "Comprehensive test on Unit 4 — from El Moasser test pp. 150-151",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u4t-1",
        "number": 1,
        "governorate": "Menoufia 2026",
        "question": "The suitable unit for measuring the area of a house is ..... ",
        "options": [
          "cm",
          "kg",
          "m²",
          "mL"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "Area is measured in square units such as the square meter."
      },
      {
        "id": "u4t-2",
        "number": 2,
        "governorate": "Alexandria 2026",
        "question": "The perimeter of a square = side length × ..... ",
        "options": [
          "2",
          "4",
          "5",
          "6"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "A square has four equal sides."
      },
      {
        "id": "u4t-3",
        "number": 3,
        "governorate": "Sharqia 2026",
        "question": "A rectangle has dimensions 9 cm and 8 cm, so its area = ..... cm²",
        "options": [
          "39",
          "72",
          "210",
          "270"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "9 × 8 = 72 cm²."
      },
      {
        "id": "u4t-4",
        "number": 4,
        "governorate": "Qalyubia 2026",
        "question": "A rectangle has perimeter 20 cm and width 3 cm, so its length = ..... cm",
        "options": [
          "2",
          "3",
          "4",
          "7"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "Half the perimeter is 10, and the length = 10 − 3 = 7 cm."
      },
      {
        "id": "u4t-5",
        "number": 5,
        "governorate": "Giza 2026",
        "question": "A square has perimeter 44 cm, so its side = ..... cm",
        "options": [
          "4",
          "11",
          "22",
          "88"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "44 ÷ 4 = 11 cm."
      },
      {
        "id": "u4t-6",
        "number": 6,
        "governorate": "Dakahlia 2026",
        "question": "A rectangle has length (L) and width (W), so its perimeter = ..... ",
        "options": [
          "L × W",
          "L + W",
          "(L + W) + 2",
          "(L + W) × 2"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "Perimeter = (length + width) × 2."
      },
      {
        "id": "u4t-7",
        "number": 7,
        "governorate": "Menoufia 2025",
        "question": "A composite shape is made of a square with side 6 cm and a square with side 5 cm, so its area = ..... cm²",
        "options": [
          "64",
          "61",
          "42",
          "26"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "36 + 25 = 61 cm²."
      },
      {
        "id": "u4t-8",
        "number": 8,
        "governorate": "Cairo 2026",
        "question": "A square has side 4 cm, so its area = ..... cm²",
        "options": [
          "12",
          "16",
          "25",
          "40"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "4 × 4 = 16 cm²."
      },
      {
        "id": "u4t-9",
        "number": 9,
        "governorate": "Menoufia 2025",
        "question": "An L-shaped composite shape has a total horizontal side of 8 cm, and the vertical part is 2 cm wide. The unknown horizontal side opposite it = ..... cm",
        "options": [
          "6",
          "7",
          "10",
          "16"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "8 − 2 = 6 cm (the total length minus the width of the vertical part)."
      },
      {
        "id": "u4t-10",
        "number": 10,
        "governorate": "Ismailia 2026",
        "question": "A window is a square with side 40 cm. The perimeter of the window = ..... cm",
        "options": [
          "80",
          "120",
          "160",
          "1,600"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "40 × 4 = 160 cm."
      },
      {
        "id": "u4t-11",
        "number": 11,
        "governorate": "Sharqia 2026",
        "question": "A rectangle has area 30 cm² and length 10 cm, so its width = ..... cm",
        "options": [
          "3",
          "20",
          "40",
          "300"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "30 ÷ 10 = 3 cm."
      },
      {
        "id": "u4t-12",
        "number": 12,
        "governorate": "Ismailia 2026",
        "question": "A picture frame is a square with area 3,600 cm². The side of the frame = ..... cm",
        "options": [
          "6",
          "60",
          "600",
          "1,800"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "60 × 60 = 3,600, so the side is 60 cm."
      },
      {
        "id": "u4t-13",
        "number": 13,
        "governorate": "El Moasser p. 150",
        "question": "Which has the larger area: a 7 cm × 3 cm rectangle, or a square with side 5 cm?",
        "options": [
          "The rectangle (21 cm²)",
          "The square (25 cm²)",
          "They are equal",
          "Cannot tell"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "The rectangle's area is 21 cm² and the square's is 25 cm², so the square is larger."
      },
      {
        "id": "u4t-14",
        "number": 14,
        "governorate": "El Moasser p. 150",
        "question": "A rectangular paper has dimensions 5 cm and 11 cm. Its perimeter = ..... cm",
        "options": [
          "16",
          "32",
          "55",
          "27"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "2 × (5 + 11) = 32 cm."
      },
      {
        "id": "u4t-15",
        "number": 15,
        "governorate": "El Moasser p. 150",
        "question": "A rectangle has dimensions 8 cm and 6 cm. Its perimeter = ..... cm",
        "options": [
          "14",
          "28",
          "48",
          "24"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "2 × (8 + 6) = 28 cm."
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
    },
{
      "id": "cp-u3-concept-1",
      "title": "Concept 1 Checkpoint (Metric Measurement)",
      "subtitle": "Lessons 1 to 3: Measuring Length, Mass and Capacity",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u3-c1-1",
          "number": 1,
          "governorate": "Cairo 2025",
          "question": "2,500 m = ..... km and 500 m",
          "options": [
            "2,000",
            "200",
            "20",
            "2"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "2,500 = 2,000 + 500 = 2 km and 500 m."
        },
        {
          "id": "cp-u3-c1-2",
          "number": 2,
          "governorate": "Dakahlia 2026",
          "question": "7 liters and 125 mL = ..... mL",
          "options": [
            "77,500",
            "7,250",
            "7,125",
            "6,875"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "7 liters = 7,000 mL; 7,000 + 125 = 7,125 mL."
        },
        {
          "id": "cp-u3-c1-3",
          "number": 3,
          "governorate": "Giza 2026",
          "question": "The suitable unit for measuring the distance from Cairo to Alexandria is the ..... ",
          "options": [
            "millimeter",
            "centimeter",
            "meter",
            "kilometer"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "Very long distances are measured in kilometers."
        },
        {
          "id": "cp-u3-c1-4",
          "number": 4,
          "governorate": "Monufia 2026",
          "question": "235 cm = ..... meters + 35 cm",
          "options": [
            "20",
            "55",
            "10",
            "2"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "235 cm = 200 cm + 35 cm = 2 m + 35 cm."
        },
        {
          "id": "cp-u3-c1-5",
          "number": 5,
          "governorate": "Alexandria 2026",
          "question": "One of the units of mass is the ..... ",
          "options": [
            "ton",
            "meter",
            "liter",
            "minute"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "The ton is a unit of mass."
        },
        {
          "id": "cp-u3-c1-6",
          "number": 6,
          "governorate": "Dakahlia 2026",
          "question": "5 kilometers and 45 meters = ..... meters",
          "options": [
            "455",
            "545",
            "5,045",
            "5,450"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "5 km = 5,000 m; 5,000 + 45 = 5,045 m."
        },
        {
          "id": "cp-u3-c1-7",
          "number": 7,
          "governorate": "Qalyubia 2026",
          "question": "If an ant hill is 7 meters deep, how many centimeters deep is it?",
          "options": [
            "70",
            "700",
            "7,000",
            "7"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "7 × 100 = 700 cm."
        },
        {
          "id": "cp-u3-c1-8",
          "number": 8,
          "governorate": "Cairo 2026",
          "question": "A car's fuel tank contains 5 liters of fuel. The amount of fuel in milliliters = ..... ",
          "options": [
            "500",
            "5,000",
            "50",
            "50,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "5 × 1,000 = 5,000 mL."
        },
        {
          "id": "cp-u3-c1-9",
          "number": 9,
          "question": "1 m = ..... mm",
          "options": [
            "10",
            "100",
            "1,000",
            "10,000"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "1 meter = 1,000 millimeters."
        },
        {
          "id": "cp-u3-c1-10",
          "number": 10,
          "question": "4 m, 18 cm = ..... cm",
          "options": [
            "418",
            "4,018",
            "58",
            "4,180"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "4 m = 400 cm; 400 + 18 = 418 cm."
        },
        {
          "id": "cp-u3-c1-11",
          "number": 11,
          "question": "25 tons = ..... kg",
          "options": [
            "2,500",
            "25,000",
            "250",
            "250,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "25 × 1,000 = 25,000 kg."
        },
        {
          "id": "cp-u3-c1-12",
          "number": 12,
          "question": "2,654 g = ..... kg, ..... g",
          "options": [
            "2 kg, 654 g",
            "26 kg, 54 g",
            "2 kg, 65 g",
            "265 kg, 4 g"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "2,654 = 2,000 + 654 = 2 kg and 654 g."
        },
        {
          "id": "cp-u3-c1-13",
          "number": 13,
          "question": "Complete using (> , < or =): 840 dm ..... 84,000 cm",
          "options": [
            ">",
            "<",
            "="
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "840 dm = 8,400 cm < 84,000 cm."
        },
        {
          "id": "cp-u3-c1-14",
          "number": 14,
          "question": "A quarter of a liter = ..... mL",
          "options": [
            "500",
            "250",
            "25",
            "4,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "1,000 ÷ 4 = 250 mL."
        },
        {
          "id": "cp-u3-c1-15",
          "number": 15,
          "question": "6 liters + 100 mL = ..... mL",
          "options": [
            "6,100",
            "6,001",
            "610",
            "7,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "6,000 + 100 = 6,100 mL."
        }
      ]
    },
{
      "id": "cp-u3-concept-2",
      "title": "Concept 2 Checkpoint (Measuring Time & Measurement Applications)",
      "subtitle": "Lessons 4 to 7: Units of Time, Elapsed Time, Measurement Applications",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u3-c2-1",
          "number": 1,
          "governorate": "Cairo 2026",
          "question": "Nadia spends 6 hours at school; to calculate this in minutes we ..... ",
          "options": [
            "add 6 to 60",
            "multiply 6 by 60",
            "add 6 to 24",
            "multiply 6 by 24"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "1 hour = 60 minutes; 6 × 60 = 360 minutes."
        },
        {
          "id": "cp-u3-c2-2",
          "number": 2,
          "question": "3 weeks = ..... days",
          "options": [
            "10",
            "21",
            "24",
            "30"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "3 × 7 = 21 days."
        },
        {
          "id": "cp-u3-c2-3",
          "number": 3,
          "question": "5 hours = ..... minutes",
          "options": [
            "150",
            "200",
            "250",
            "300"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "5 × 60 = 300 minutes."
        },
        {
          "id": "cp-u3-c2-4",
          "number": 4,
          "question": "2 weeks and 6 days = ..... days",
          "options": [
            "9",
            "20",
            "48",
            "72"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "2 weeks = 14 days; 14 + 6 = 20 days."
        },
        {
          "id": "cp-u3-c2-5",
          "number": 5,
          "question": "5 minutes and 10 seconds = ..... seconds",
          "options": [
            "15",
            "50",
            "130",
            "310"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "5 minutes = 300 seconds; 300 + 10 = 310 seconds."
        },
        {
          "id": "cp-u3-c2-6",
          "number": 6,
          "question": "Complete using (> , < or =): 2 hours and 20 minutes ..... 140 minutes",
          "options": [
            ">",
            "<",
            "=",
            "other"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "2 hours = 120 minutes; 120 + 20 = 140 minutes."
        },
        {
          "id": "cp-u3-c2-7",
          "number": 7,
          "question": "The elapsed time from 3:20 a.m. to 5:05 a.m. = ..... ",
          "options": [
            "1:35",
            "1:45",
            "2:00",
            "2:05"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "40 minutes to 4:00 then 65 minutes to 5:05; total 105 minutes = 1:45."
        },
        {
          "id": "cp-u3-c2-8",
          "number": 8,
          "question": "The first half of a match started at 8:45 p.m. and ended at 9:33 p.m. The half lasted = ..... minutes",
          "options": [
            "42",
            "45",
            "48",
            "53"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "15 minutes to 9:00 then 33 minutes; 15 + 33 = 48 minutes."
        },
        {
          "id": "cp-u3-c2-9",
          "number": 9,
          "question": "6:17 + 2:45 = ..... ",
          "options": [
            "8:52",
            "9:02",
            "8:62",
            "9:52"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "17 + 45 = 62 minutes = 1 hour and 2 minutes; 6 + 2 + 1 = 9; the result is 9:02."
        },
        {
          "id": "cp-u3-c2-10",
          "number": 10,
          "question": "3:07 − 42 minutes = ..... ",
          "options": [
            "2:25",
            "2:35",
            "3:25",
            "2:49"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "Borrow an hour: 2:67 − 0:42 = 2:25."
        },
        {
          "id": "cp-u3-c2-11",
          "number": 11,
          "governorate": "Cairo 2026",
          "question": "A weightlifting champion trains daily by lifting 200 kg. The total he lifts after one week = ..... kg",
          "options": [
            "1,400",
            "200",
            "700",
            "14,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "200 × 7 = 1,400 kg."
        },
        {
          "id": "cp-u3-c2-12",
          "number": 12,
          "governorate": "Sharqia 2025",
          "question": "Doaa walks 800 meters every day for 10 days. The total she walks in kilometers = ..... ",
          "options": [
            "8 km",
            "80 km",
            "800 km",
            "4 km"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "800 × 10 = 8,000 m = 8 km."
        },
        {
          "id": "cp-u3-c2-13",
          "number": 13,
          "question": "A basin with a capacity of 100 liters had 40,000 mL of water poured into it. How many liters must be added to fill it?",
          "options": [
            "60",
            "40",
            "6",
            "140"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "40,000 mL = 40 liters; 100 − 40 = 60 liters."
        },
        {
          "id": "cp-u3-c2-14",
          "number": 14,
          "governorate": "Qalyubia 2024",
          "question": "Arrange in ascending order: 8,000 mL, 9 liters, 4,200 mL, 10 liters",
          "options": [
            "4,200 mL, 8,000 mL, 9 liters, 10 liters",
            "4,200 mL, 9 liters, 8,000 mL, 10 liters",
            "10 liters, 9 liters, 8,000 mL, 4,200 mL",
            "8,000 mL, 4,200 mL, 9 liters, 10 liters"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "In mL: 4,200 < 8,000 < 9,000 (9 liters) < 10,000 (10 liters)."
        },
        {
          "id": "cp-u3-c2-15",
          "number": 15,
          "question": "A watermelon has a mass of 11 kg and an orange has a mass of 250 g. The difference between the two masses in grams = ..... ",
          "options": [
            "10,750 g",
            "1,075 g",
            "11,250 g",
            "10,250 g"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "11 kg = 11,000 g; 11,000 − 250 = 10,750 g."
        }
      ]
    },
{
      "id": "cp-u4-concept-1",
      "title": "Concept Checkpoint (Area and Perimeter)",
      "subtitle": "Lessons 1 to 4: Perimeter, Area, Unknown Dimensions and Composite Shapes",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u4-c1-1",
          "number": 1,
          "governorate": "Cairo 2026",
          "question": "A square has perimeter 36 cm, so its side = ..... cm",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "36 ÷ 4 = 9 cm."
        },
        {
          "id": "cp-u4-c1-2",
          "number": 2,
          "governorate": "Qena 2026",
          "question": "A rectangle has length L and width W, so its perimeter = ..... ",
          "options": [
            "L + W",
            "L × W",
            "(L + W) × 2",
            "(L × 2) + W"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "Perimeter = (L + W) × 2."
        },
        {
          "id": "cp-u4-c1-3",
          "number": 3,
          "governorate": "Cairo 2026",
          "question": "A rectangle is 7 cm long and 5 cm wide, so its perimeter = ..... cm",
          "options": [
            "12",
            "24",
            "35",
            "70"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "2 × (7 + 5) = 24 cm."
        },
        {
          "id": "cp-u4-c1-4",
          "number": 4,
          "governorate": "Menoufia 2026",
          "question": "A square has side 5 cm, so its perimeter = ..... cm",
          "options": [
            "20",
            "28",
            "30",
            "35"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5 × 4 = 20 cm."
        },
        {
          "id": "cp-u4-c1-5",
          "number": 5,
          "governorate": "Cairo 2026",
          "question": "A rectangle is 8 cm long and 4 cm wide, so its area = ..... cm²",
          "options": [
            "24",
            "28",
            "32",
            "35"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "8 × 4 = 32 cm²."
        },
        {
          "id": "cp-u4-c1-6",
          "number": 6,
          "governorate": "Giza 2026",
          "question": "A square has side 7 meters, so its area = ..... m²",
          "options": [
            "10",
            "14",
            "28",
            "49"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "7 × 7 = 49 m²."
        },
        {
          "id": "cp-u4-c1-7",
          "number": 7,
          "governorate": "Sohag 2026",
          "question": "A square has side 8 cm, so its area = ..... cm²",
          "options": [
            "16",
            "32",
            "64",
            "36"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "8 × 8 = 64 cm²."
        },
        {
          "id": "cp-u4-c1-8",
          "number": 8,
          "governorate": "Ismailia 2026",
          "question": "A rectangle is 7 m long and 5 m wide, so its area = ..... m²",
          "options": [
            "12",
            "24",
            "28",
            "35"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "7 × 5 = 35 m²."
        },
        {
          "id": "cp-u4-c1-9",
          "number": 9,
          "governorate": "Assiut 2026",
          "question": "A rectangle has area 54 cm² and length 9 cm, so its width = ..... cm",
          "options": [
            "8",
            "7",
            "6",
            "5"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "54 ÷ 9 = 6 cm."
        },
        {
          "id": "cp-u4-c1-10",
          "number": 10,
          "governorate": "Sohag 2026",
          "question": "A square has area 100 cm², so its side = ..... cm",
          "options": [
            "8",
            "9",
            "10",
            "20"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "10 × 10 = 100."
        },
        {
          "id": "cp-u4-c1-11",
          "number": 11,
          "governorate": "Alexandria 2025",
          "question": "A rectangle has perimeter 20 cm and width 4 cm, so its length = ..... cm",
          "options": [
            "5",
            "6",
            "9",
            "12"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "10 − 4 = 6 cm."
        },
        {
          "id": "cp-u4-c1-12",
          "number": 12,
          "governorate": "Qena 2026",
          "question": "A square has perimeter 12 cm, so its area = ..... cm²",
          "options": [
            "3",
            "9",
            "48",
            "144"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "The side is 3 cm and the area is 9 cm²."
        },
        {
          "id": "cp-u4-c1-13",
          "number": 13,
          "governorate": "Fayoum 2026",
          "question": "A square garden has perimeter 16 m, so its side = ..... m",
          "options": [
            "4",
            "8",
            "16",
            "18"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "16 ÷ 4 = 4 m."
        },
        {
          "id": "cp-u4-c1-14",
          "number": 14,
          "governorate": "Menoufia 2026",
          "question": "A rectangle has area 36 cm² and width 4 cm, so its length = ..... cm",
          "options": [
            "9",
            "8",
            "7",
            "6"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "36 ÷ 4 = 9 cm."
        },
        {
          "id": "cp-u4-c1-15",
          "number": 15,
          "governorate": "El Moasser p. 145",
          "question": "A composite shape is made of two rectangles with areas 21 cm² and 10 cm². Its area = ..... cm²",
          "options": [
            "31",
            "11",
            "210",
            "41"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "21 + 10 = 31 cm²."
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
    },
{
      "id": "u3-l1",
      "number": "الدرس 1",
      "title": "قياس الطول",
      "subtitle": "وحدات قياس الطول والتحويل بينها",
      "concept": "الوحدة الثالثة - المفهوم الأول: القياس المتري",
      "parts": [
        {
          "id": "part-u3-1-1",
          "title": "الجزء 1: وحدات قياس الطول",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">يُقاس الطول بعدة وحدات، نختار منها ما يناسب طول الشيء الذي نقيسه:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">1) الكيلومتر (كم)</h4><p class=\"text-xs text-sky-800\">وحدة قياس الأطوال والمسافات الطويلة جدًا، مثل: طول الطريق، وطول الجسر.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">2) المتر (م)</h4><p class=\"text-xs text-emerald-800\">وحدة قياس أطوال الأشياء الطويلة نسبيًا، مثل: طول الباب، وارتفاع الشجرة.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">3) الديسيمتر (ديسم)</h4><p class=\"text-xs text-amber-800\">وحدة قياس أطوال الأشياء متوسطة الطول، مثل: طول النافذة، وطول الشمسية.</p></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">4) السنتيمتر (سم)</h4><p class=\"text-xs text-rose-800\">وحدة قياس أطوال الأشياء القصيرة، مثل: طول الفرشاة، وطول المفتاح.</p></div><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-3 shadow-sm md:col-span-2\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">5) الملليمتر (مم)</h4><p class=\"text-xs text-violet-800\">وحدة قياس أطوال الأشياء القصيرة جدًا، مثل: طول النحلة، وطول سن القلم.</p></div></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 صندوق المفردات:</p><p class=\"text-xs text-blue-800 mt-1\">الكيلومتر، المتر، الديسيمتر، السنتيمتر، الملليمتر.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 91)",
            "problem": "حدّد الوحدة المناسبة (كم، م، سم، مم) لقياس طول كل مما يلي:",
            "steps": [
              {
                "item": "طول قلم الرصاص",
                "explanation": "السنتيمتر (سم) — شيء قصير."
              },
              {
                "item": "طول النملة",
                "explanation": "الملليمتر (مم) — شيء قصير جدًا."
              },
              {
                "item": "طول حمام السباحة",
                "explanation": "المتر (م) — طويل نسبيًا."
              },
              {
                "item": "طول مشبك الورق",
                "explanation": "الملليمتر (مم) — صغير جدًا."
              },
              {
                "item": "طول المسافة بين القاهرة والإسكندرية",
                "explanation": "الكيلومتر (كم) — مسافة طويلة جدًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-1",
              "question": "الوحدة المناسبة لقياس طول سور المدرسة هي ..... ",
              "options": [
                "المتر",
                "الملليمتر",
                "الكيلومتر",
                "الديسيمتر"
              ],
              "correctIndex": 0,
              "explanation": "سور المدرسة طويل نسبيًا، فيُقاس بالمتر."
            },
            {
              "id": "chk-u3-1-2",
              "question": "الوحدة المناسبة لقياس طول سن القلم هي ..... ",
              "options": [
                "المتر",
                "السنتيمتر",
                "الملليمتر",
                "الكيلومتر"
              ],
              "correctIndex": 2,
              "explanation": "سن القلم شيء قصير جدًا، فيُقاس بالملليمتر."
            }
          ]
        },
        {
          "id": "part-u3-1-2",
          "title": "الجزء 2: التحويل بين وحدات قياس الطول",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">العلاقات بين وحدات قياس الطول:</p><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 km = 1,000 m &nbsp;•&nbsp; 1 m = 10 dm &nbsp;•&nbsp; 1 dm = 10 cm</p><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base mt-2\" dir=\"ltr\">1 cm = 10 mm &nbsp;•&nbsp; 1 m = 100 cm &nbsp;•&nbsp; 1 m = 1,000 mm</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">من الأكبر إلى الأصغر ⬇️</p><p class=\"text-xs text-emerald-800\">نستخدم عملية <strong>الضرب</strong>.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">من الأصغر إلى الأكبر ⬆️</p><p class=\"text-xs text-amber-800\">نستخدم عملية <strong>القسمة</strong>.</p></div></div><div class=\"bg-rose-50 border-r-4 border-rose-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ خطأ شائع:</p><p class=\"text-xs text-rose-800 mt-1\">عند التحويل بين الوحدات المترية لقياس الطول لا نستخدم القسمة بدلًا من الضرب أو العكس.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 2 (سلاح التلميذ ص 89)",
            "problem": "أكمل ما يلي:",
            "steps": [
              {
                "item": "3 كم = ..... م",
                "explanation": "3 كم = 3,000 م؛ لأن: 3 × 1,000 = 3,000 (من الأكبر للأصغر: ضرب)."
              },
              {
                "item": "16 م = ..... ديسم",
                "explanation": "16 م = 160 ديسم؛ لأن: 16 × 10 = 160."
              },
              {
                "item": "32 ديسم = ..... سم",
                "explanation": "32 ديسم = 320 سم؛ لأن: 32 × 10 = 320."
              },
              {
                "item": "25 م = ..... سم",
                "explanation": "25 م = 2,500 سم؛ لأن: 25 × 100 = 2,500."
              },
              {
                "item": "440 سم = ..... ديسم",
                "explanation": "440 سم = 44 ديسم؛ لأن: 440 ÷ 10 = 44 (من الأصغر للأكبر: قسمة)."
              },
              {
                "item": "15,000 م = ..... كم",
                "explanation": "15,000 م = 15 كم؛ لأن: 15,000 ÷ 1,000 = 15."
              },
              {
                "item": "1,200 سم = ..... م",
                "explanation": "1,200 سم = 12 م؛ لأن: 1,200 ÷ 100 = 12."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-3",
              "question": "7 كم = ..... م",
              "options": [
                "70",
                "700",
                "7,000",
                "70,000"
              ],
              "correctIndex": 2,
              "explanation": "7 × 1,000 = 7,000 م."
            },
            {
              "id": "chk-u3-1-4",
              "question": "900 سم = ..... م",
              "options": [
                "9",
                "90",
                "900",
                "9,000"
              ],
              "correctIndex": 0,
              "explanation": "900 ÷ 100 = 9 م."
            }
          ]
        },
        {
          "id": "part-u3-1-3",
          "title": "الجزء 3: كتابة الطول بوحدتين والمقارنة والترتيب",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">يمكن كتابة الطول الواحد بوحدتين معًا بتفكيك القياس إلى جزأين:</p><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">349 cm = 300 cm + 49 cm = 3 m 49 cm</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">2,815 m = 2,000 m + 815 m = 2 km 815 m</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">5 m 98 cm = 500 cm + 98 cm = 598 cm</p></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 قاعدة ذهبية:</p><p class=\"text-xs text-blue-800 mt-1\">عند المقارنة أو الترتيب يجب تحويل جميع الوحدات إلى نفس الوحدة أولًا.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 90)",
            "problem": "رتّب الأطوال التالية تصاعديًا: 5 أمتار، 5,000 سم، 5 كيلومترات، 5 سم",
            "steps": [
              {
                "item": "نحوّل الجميع إلى نفس الوحدة (السم)",
                "explanation": "5 أمتار = 500 سم، 5 كيلومترات = 500,000 سم، ويبقى 5,000 سم و5 سم كما هما."
              },
              {
                "item": "نقارن",
                "explanation": "5 سم < 500 سم (5 أمتار) < 5,000 سم < 500,000 سم (5 كيلومترات)."
              },
              {
                "item": "الترتيب التصاعدي",
                "explanation": "5 سم، 5 أمتار، 5,000 سم، 5 كيلومترات."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-1-5",
              "question": "2 م، 6 سم = ..... سم",
              "options": [
                "26",
                "206",
                "260",
                "2,006"
              ],
              "correctIndex": 1,
              "explanation": "2 م = 200 سم، 200 + 6 = 206 سم."
            },
            {
              "id": "chk-u3-1-6",
              "question": "أكمل باستخدام (> أو < أو =): 5 كم ..... 4,000 م",
              "options": [
                ">",
                "<",
                "="
              ],
              "correctIndex": 0,
              "explanation": "5 كم = 5,000 م، و 5,000 > 4,000."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 1 (قياس الطول)",
        "questions": [
          {
            "id": "fp-u3-1-1",
            "question": "وحدة قياس الأطوال والمسافات الطويلة جدًا هي ..... ",
            "options": [
              "المتر",
              "الكيلومتر",
              "السنتيمتر",
              "الملليمتر"
            ],
            "correctIndex": 1,
            "explanation": "الكيلومتر لقياس المسافات الطويلة جدًا مثل طول الطريق."
          },
          {
            "id": "fp-u3-1-2",
            "question": "1 م = ..... سم",
            "options": [
              "10",
              "100",
              "1,000",
              "60"
            ],
            "correctIndex": 1,
            "explanation": "المتر الواحد يساوي 100 سنتيمتر."
          },
          {
            "id": "fp-u3-1-3",
            "question": "4 كم، 300 م = ..... م",
            "options": [
              "700",
              "4,300",
              "43,000",
              "3,400"
            ],
            "correctIndex": 1,
            "explanation": "4 كم = 4,000 م، 4,000 + 300 = 4,300 م."
          },
          {
            "id": "fp-u3-1-4",
            "question": "7,056 م = ..... كم، ..... م",
            "options": [
              "7 كم، 56 م",
              "70 كم، 56 م",
              "7 كم، 560 م",
              "705 كم، 6 م"
            ],
            "correctIndex": 0,
            "explanation": "7,056 = 7,000 + 56 = 7 كم و56 م."
          },
          {
            "id": "fp-u3-1-5",
            "question": "عند التحويل من وحدة أكبر إلى وحدة أصغر نستخدم عملية ..... ",
            "options": [
              "القسمة",
              "الضرب",
              "الجمع",
              "الطرح"
            ],
            "correctIndex": 1,
            "explanation": "من الأكبر إلى الأصغر: ضرب."
          },
          {
            "id": "fp-u3-1-6",
            "question": "98 سم = ..... مم",
            "options": [
              "9.8",
              "980",
              "9,800",
              "908"
            ],
            "correctIndex": 1,
            "explanation": "98 × 10 = 980 مم."
          },
          {
            "id": "fp-u3-1-7",
            "question": "17 م = ..... سم",
            "options": [
              "170",
              "1,700",
              "17,000",
              "107"
            ],
            "correctIndex": 1,
            "explanation": "17 × 100 = 1,700 سم."
          },
          {
            "id": "fp-u3-1-8",
            "question": "320 مم = ..... سم",
            "options": [
              "32",
              "3,200",
              "320",
              "3.2"
            ],
            "correctIndex": 0,
            "explanation": "من وحدة أصغر إلى أكبر: قسمة؛ 320 ÷ 10 = 32 سم."
          },
          {
            "id": "fp-u3-1-9",
            "question": "طار عصفور لأعلى مسافة 412 سم. المسافة بالأمتار والسنتيمترات معًا = ..... ",
            "options": [
              "41 م، 2 سم",
              "4 م، 12 سم",
              "4 م، 2 سم",
              "40 م، 12 سم"
            ],
            "correctIndex": 1,
            "explanation": "412 سم = 400 سم + 12 سم = 4 م و12 سم."
          },
          {
            "id": "fp-u3-1-10",
            "question": "يحتاج نور سلكًا طوله 20 سم، ومعه 420 مم من السلك. هل ما معه يكفي؟",
            "options": [
              "لا يكفي، يحتاج سلكًا إضافيًا",
              "يكفي بالضبط",
              "يكفي ويزيد 22 سم",
              "يكفي ويزيد 2 سم"
            ],
            "correctIndex": 2,
            "explanation": "420 مم = 42 سم، و42 > 20؛ يكفي ويزيد 42 - 20 = 22 سم."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 1 (قياس الطول)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 93.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-1-1",
            "number": 1,
            "governorate": "الدقهلية 2026",
            "question": "7 كم = ..... م",
            "options": [
              "700",
              "7,000",
              "70,000",
              "700,000"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "7 × 1,000 = 7,000 م."
          },
          {
            "id": "q-u3-1-2",
            "number": 2,
            "governorate": "الإسماعيلية 2024",
            "question": "لكتابة 50 مم بالسنتيمترات ..... ",
            "options": [
              "نضرب في 10",
              "نقسم على 10",
              "نجمع 10",
              "نطرح 10"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "من وحدة أصغر (مم) إلى أكبر (سم): نقسم على 10؛ 50 ÷ 10 = 5 سم."
          },
          {
            "id": "q-u3-1-3",
            "number": 3,
            "governorate": "البحر الأحمر 2026",
            "question": "8 م، 46 سم = ..... سم",
            "options": [
              "846",
              "684",
              "648",
              "486"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 م = 800 سم، 800 + 46 = 846 سم."
          },
          {
            "id": "q-u3-1-4",
            "number": 4,
            "governorate": "القاهرة 2026",
            "question": "6 كيلومترات، 65 مترًا = ..... مترًا",
            "options": [
              "566",
              "665",
              "6,000",
              "6,065"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "6 كم = 6,000 م، 6,000 + 65 = 6,065 م."
          },
          {
            "id": "q-u3-1-5",
            "number": 5,
            "governorate": "الإسكندرية 2026",
            "question": "825 سم = ..... أمتار + 25 سم",
            "options": [
              "52",
              "10",
              "8",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "825 سم = 800 سم + 25 سم = 8 م + 25 سم."
          },
          {
            "id": "q-u3-1-6",
            "number": 6,
            "governorate": "الفيوم 2026",
            "question": "5,000 متر = ..... كم",
            "options": [
              "50",
              "500",
              "5",
              "5,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "5,000 ÷ 1,000 = 5 كم."
          },
          {
            "id": "q-u3-1-7",
            "number": 7,
            "governorate": "الأقصر 2026",
            "question": "130 سم = ..... ديسم",
            "options": [
              "13",
              "130",
              "150",
              "300"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "130 ÷ 10 = 13 ديسم."
          },
          {
            "id": "q-u3-1-8",
            "number": 8,
            "governorate": "السويس 2026",
            "question": "كم سنتيمترًا في 5 أمتار؟",
            "options": [
              "50",
              "500",
              "5,000",
              "55"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "5 × 100 = 500 سم."
          },
          {
            "id": "q-u3-1-9",
            "number": 9,
            "governorate": "أسيوط 2026",
            "question": "ارتفاع مبنى 15 مترًا و80 سم، فما ارتفاعه بالسنتيمترات؟",
            "options": [
              "1,580 سم",
              "15,080 سم",
              "1,508 سم",
              "158 سم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "15 م = 1,500 سم، 1,500 + 80 = 1,580 سم."
          },
          {
            "id": "q-u3-1-10",
            "number": 10,
            "governorate": "القليوبية 2026",
            "question": "رتّب تصاعديًا: 90 سنتيمترًا، 90 كيلومترًا، 90 ملليمترًا، 90 مترًا",
            "options": [
              "90 سم، 90 مم، 90 م، 90 كم",
              "90 مم، 90 سم، 90 م، 90 كم",
              "90 كم، 90 م، 90 سم، 90 مم",
              "90 مم، 90 م، 90 سم، 90 كم"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "بنفس العدد 90، الوحدات تصاعديًا: مم ثم سم ثم م ثم كم."
          }
        ]
      }
    },
{
      "id": "u3-l2",
      "number": "الدرس 2",
      "title": "قياس الكتلة",
      "subtitle": "وحدات قياس الكتلة والتحويل بينها",
      "concept": "الوحدة الثالثة - المفهوم الأول: القياس المتري",
      "parts": [
        {
          "id": "part-u3-2-1",
          "title": "الجزء 1: وحدات قياس الكتلة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">تُقاس الكتلة بعدة وحدات:</p><div class=\"grid grid-cols-1 md:grid-cols-3 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">1) الطن</h4><p class=\"text-xs text-sky-800\">وحدة قياس كتل الأشياء الثقيلة جدًا، مثل: كتلة الفيل، والسفينة، ومحصول القمح.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">2) الكيلوجرام (كجم)</h4><p class=\"text-xs text-emerald-800\">وحدة قياس كتل الأشياء الثقيلة نسبيًا، مثل: كتلة التلميذ، وشيكارة الأرز.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">3) الجرام (جم)</h4><p class=\"text-xs text-amber-800\">وحدة قياس كتل الأشياء الخفيفة، مثل: كتلة خاتم من الذهب، وقلم الرصاص.</p></div></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 صندوق المفردات:</p><p class=\"text-xs text-blue-800 mt-1\">الكتلة، الطن، الكيلوجرام، الجرام.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 96)",
            "problem": "اكتب الوحدة المناسبة لقياس كتلة كل مما يلي:",
            "steps": [
              {
                "item": "قط",
                "explanation": "الكيلوجرام (كجم)."
              },
              {
                "item": "سلة خضار",
                "explanation": "الكيلوجرام (كجم)."
              },
              {
                "item": "خاتم ذهب",
                "explanation": "الجرام (جم)."
              },
              {
                "item": "حوت",
                "explanation": "الطن."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-1",
              "question": "الوحدة المناسبة لقياس كتلة فيل هي ..... ",
              "options": [
                "الجرام",
                "الكيلوجرام",
                "الطن",
                "المتر"
              ],
              "correctIndex": 2,
              "explanation": "الفيل شيء ثقيل جدًا، فيُقاس بالطن."
            },
            {
              "id": "chk-u3-2-2",
              "question": "الوحدة المناسبة لقياس كتلة خاتم من الذهب هي ..... ",
              "options": [
                "الطن",
                "الكيلوجرام",
                "الجرام",
                "المتر"
              ],
              "correctIndex": 2,
              "explanation": "الخاتم شيء خفيف، فيُقاس بالجرام."
            }
          ]
        },
        {
          "id": "part-u3-2-2",
          "title": "الجزء 2: التحويل بين وحدات قياس الكتلة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 ton = 1,000 kg &nbsp;•&nbsp; 1 kg = 1,000 g</p><p class=\"font-mono text-sky-800 text-xs mt-2\" dir=\"rtl\">(معلومة إضافية: عند التحويل من الطن إلى الجرام نضرب في 1,000,000)</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">من الأكبر إلى الأصغر ⬇️</p><p class=\"text-xs text-emerald-800\">نضرب في 1,000.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">من الأصغر إلى الأكبر ⬆️</p><p class=\"text-xs text-amber-800\">نقسم على 1,000.</p></div></div><div class=\"bg-rose-50 border-r-4 border-rose-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ خطأ شائع:</p><p class=\"text-xs text-rose-800 mt-1\">عند تحويل 7 كجم و20 جم إلى جرامات فقط لا تدمج الأرقام مباشرة. تذكّر أن الكيلوجرام = 1,000 جرام: 7 كجم و20 جم = 7,020 جم وليس 720 جم.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 95)",
            "problem": "أكمل ما يلي:",
            "steps": [
              {
                "item": "7 كجم = ..... جم",
                "explanation": "7 كجم = 7,000 جم؛ لأن: 7 × 1,000 = 7,000."
              },
              {
                "item": "14 طنًا = ..... كجم",
                "explanation": "14 طنًا = 14,000 كجم؛ لأن: 14 × 1,000 = 14,000."
              },
              {
                "item": "90,000 جم = ..... كجم",
                "explanation": "90,000 جم = 90 كجم؛ لأن: 90,000 ÷ 1,000 = 90."
              },
              {
                "item": "34,000 كجم = ..... طنًا",
                "explanation": "34,000 كجم = 34 طنًا؛ لأن: 34,000 ÷ 1,000 = 34."
              },
              {
                "item": "نصف كجم = ..... جم",
                "explanation": "نصف كجم = 500 جم؛ لأن 1,000 ÷ 2 = 500."
              },
              {
                "item": "ربع طن = ..... كجم",
                "explanation": "ربع طن = 250 كجم؛ لأن 1,000 ÷ 4 = 250."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-3",
              "question": "9 كجم = ..... جم",
              "options": [
                "90",
                "900",
                "9,000",
                "90,000"
              ],
              "correctIndex": 2,
              "explanation": "9 × 1,000 = 9,000 جم."
            },
            {
              "id": "chk-u3-2-4",
              "question": "12,000 جم = ..... كجم",
              "options": [
                "12",
                "120",
                "1,200",
                "12,000"
              ],
              "correctIndex": 0,
              "explanation": "12,000 ÷ 1,000 = 12 كجم."
            }
          ]
        },
        {
          "id": "part-u3-2-3",
          "title": "الجزء 3: جمع الكتل وطرحها ومقارنتها",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 قاعدة ذهبية:</p><p class=\"text-xs text-blue-800 mt-1\">عند إجراء عملية الجمع أو الطرح أو المقارنة أو الترتيب يجب تحويل جميع الوحدات إلى نفس الوحدة أولًا.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">12 kg + 150 g = 12,000 g + 150 g = 12,150 g</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">3 tons - 570 kg = 3,000 kg - 570 kg = 2,430 kg</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 96)",
            "problem": "اشترت إيمان 4 كيلوجرامات و250 جرامًا من الفراولة. أعد كتابة هذه الكتلة بالجرامات.",
            "steps": [
              {
                "item": "نحوّل الكيلوجرامات إلى جرامات",
                "explanation": "4 كجم = 4 × 1,000 = 4,000 جم."
              },
              {
                "item": "نجمع",
                "explanation": "4,000 + 250 = 4,250 جم."
              },
              {
                "item": "الإجابة",
                "explanation": "4 كيلوجرامات و250 جرامًا = 4,250 جم."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-2-5",
              "question": "تمتلك نور قطتين: كتلة الأولى 3 كجم وكتلة الثانية 2,700 جم. أي القطتين أثقل؟",
              "options": [
                "الأولى",
                "الثانية",
                "متساويتان"
              ],
              "correctIndex": 0,
              "explanation": "3 كجم = 3,000 جم > 2,700 جم، فالقطة الأولى أثقل."
            },
            {
              "id": "chk-u3-2-6",
              "question": "2 كجم + 456 جم = ..... ",
              "options": [
                "2,456 جم",
                "458 جم",
                "2,045 جم",
                "24,056 جم"
              ],
              "correctIndex": 0,
              "explanation": "2 كجم = 2,000 جم، 2,000 + 456 = 2,456 جم."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 2 (قياس الكتلة)",
        "questions": [
          {
            "id": "fp-u3-2-1",
            "question": "1 طن = ..... كجم",
            "options": [
              "100",
              "1,000",
              "10",
              "10,000"
            ],
            "correctIndex": 1,
            "explanation": "الطن يساوي 1,000 كيلوجرام."
          },
          {
            "id": "fp-u3-2-2",
            "question": "2 طن = ..... كجم",
            "options": [
              "2",
              "20",
              "200",
              "2,000"
            ],
            "correctIndex": 3,
            "explanation": "2 × 1,000 = 2,000 كجم."
          },
          {
            "id": "fp-u3-2-3",
            "question": "3 كجم، 300 جم = ..... جم",
            "options": [
              "303",
              "330",
              "3,300",
              "300,300"
            ],
            "correctIndex": 2,
            "explanation": "3 كجم = 3,000 جم، 3,000 + 300 = 3,300 جم."
          },
          {
            "id": "fp-u3-2-4",
            "question": "8,000 جم = 7 كجم + ..... ",
            "options": [
              "1 جم",
              "1,000 جم",
              "10 كجم",
              "1,000 كجم"
            ],
            "correctIndex": 1,
            "explanation": "8,000 - 7,000 = 1,000 جم."
          },
          {
            "id": "fp-u3-2-5",
            "question": "تستهلك أسرة 2,500 جرام من السكر أسبوعيًا. الكتلة بالكيلوجرامات والجرامات = ..... ",
            "options": [
              "2 كجم، 500 جم",
              "25 كجم",
              "2 كجم، 50 جم",
              "250 كجم"
            ],
            "correctIndex": 0,
            "explanation": "2,500 = 2,000 + 500 = 2 كجم و500 جم."
          },
          {
            "id": "fp-u3-2-6",
            "question": "أكمل باستخدام (> أو < أو =): 4 كجم ..... 4,000 جم",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 2,
            "explanation": "4 كجم = 4 × 1,000 = 4,000 جم."
          },
          {
            "id": "fp-u3-2-7",
            "question": "أكمل باستخدام (> أو < أو =): 5 أطنان ..... 4,555 كجم",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 0,
            "explanation": "5 أطنان = 5,000 كجم > 4,555 كجم."
          },
          {
            "id": "fp-u3-2-8",
            "question": "إذا كان: 5,000 جم = 2 كجم + س، فإن قيمة س بالجرام = ..... ",
            "options": [
              "3,000",
              "2,000",
              "5,000",
              "300"
            ],
            "correctIndex": 0,
            "explanation": "س = 5,000 - 2,000 = 3,000 جم."
          },
          {
            "id": "fp-u3-2-9",
            "question": "باع بقال كمية من الزبد كتلتها 15 كيلوجرامًا و50 جرامًا. الكتلة بالجرامات = ..... ",
            "options": [
              "15,050 جم",
              "1,550 جم",
              "15,500 جم",
              "150,050 جم"
            ],
            "correctIndex": 0,
            "explanation": "15 كجم = 15,000 جم، 15,000 + 50 = 15,050 جم."
          },
          {
            "id": "fp-u3-2-10",
            "question": "يحتاج طباخ إلى 5,875 جرامًا من الأرز، ومتوفر لديه 6 كجم. هل تكفي الكمية المتوفرة؟",
            "options": [
              "لا تكفي",
              "تكفي بالضبط",
              "تكفي ويزيد 125 جم",
              "تكفي ويزيد 1,000 جم"
            ],
            "correctIndex": 2,
            "explanation": "6 كجم = 6,000 جم، و6,000 - 5,875 = 125 جم زيادة."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 2 (قياس الكتلة)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 99.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-2-1",
            "number": 1,
            "governorate": "أسيوط 2026",
            "question": "الوحدة المناسبة لقياس كتلة خاتم من الذهب هي ..... ",
            "options": [
              "الطن",
              "الكيلوجرام",
              "الجرام",
              "المتر"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "الخاتم خفيف، فيُقاس بالجرام."
          },
          {
            "id": "q-u3-2-2",
            "number": 2,
            "governorate": "بورسعيد 2026",
            "question": "45 طنًا = ..... كجم",
            "options": [
              "45,000",
              "4,500",
              "450",
              "45"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "45 × 1,000 = 45,000 كجم."
          },
          {
            "id": "q-u3-2-3",
            "number": 3,
            "governorate": "القاهرة 2026",
            "question": "20 كجم = ..... جم",
            "options": [
              "200,000",
              "20,000",
              "2,000",
              "200"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "20 × 1,000 = 20,000 جم."
          },
          {
            "id": "q-u3-2-4",
            "number": 4,
            "governorate": "المنوفية 2026",
            "question": "8,000 جم = ..... كجم",
            "options": [
              "8",
              "80",
              "800",
              "1,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8,000 ÷ 1,000 = 8 كجم."
          },
          {
            "id": "q-u3-2-5",
            "number": 5,
            "governorate": "القليوبية 2025",
            "question": "أكمل باستخدام (> أو < أو =): 3,500 جم ..... 3 كجم",
            "options": [
              "=",
              ">",
              "<",
              "غير ذلك"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 كجم = 3,000 جم، و3,500 > 3,000."
          },
          {
            "id": "q-u3-2-6",
            "number": 6,
            "governorate": "بورسعيد 2026",
            "question": "3 كيلوجرام - 1,500 جرام = ..... جرام",
            "options": [
              "1,500",
              "2,500",
              "3,000",
              "4,500"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 كجم = 3,000 جم، 3,000 - 1,500 = 1,500 جم."
          },
          {
            "id": "q-u3-2-7",
            "number": 7,
            "governorate": "القاهرة 2025",
            "question": "إذا كانت: 8,000 جم = 5 كجم + س، فإن قيمة س = ..... ",
            "options": [
              "3 جم",
              "3,000 جم",
              "3 كجم",
              "13 كجم"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "س = 8,000 - 5,000 = 3,000 جم."
          },
          {
            "id": "q-u3-2-8",
            "number": 8,
            "governorate": "الأقصر 2026",
            "question": "2 كيلوجرام + 350 جرامًا = ..... جرامًا",
            "options": [
              "2,350",
              "3,250",
              "3,520",
              "5,203"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 كجم = 2,000 جم، 2,000 + 350 = 2,350 جم."
          },
          {
            "id": "q-u3-2-9",
            "number": 9,
            "governorate": "الأقصر 2026",
            "question": "5 كجم + 9 جم = ..... جم",
            "options": [
              "509",
              "590",
              "5,009",
              "5,900"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "5 كجم = 5,000 جم، 5,000 + 9 = 5,009 جم."
          },
          {
            "id": "q-u3-2-10",
            "number": 10,
            "governorate": "القليوبية 2025",
            "question": "9 كيلوجرامات ونصف = ..... جم",
            "options": [
              "95",
              "950",
              "9,000",
              "9,500"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "9 كجم = 9,000 جم ونصف كجم = 500 جم؛ 9,000 + 500 = 9,500 جم."
          }
        ]
      }
    },
{
      "id": "u3-l3",
      "number": "الدرس 3",
      "title": "وحدات قياس السعة",
      "subtitle": "اللتر والملليلتر والتحويل بينهما",
      "concept": "الوحدة الثالثة - المفهوم الأول: القياس المتري",
      "parts": [
        {
          "id": "part-u3-3-1",
          "title": "الجزء 1: السعة ووحدات قياسها",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">ما السعة؟</h4><p class=\"text-sm text-sky-800\">هي مقدار ما تحتويه زجاجة أو كوب أو أنبوبة من سائل.</p></div><p class=\"text-base text-gray-700 leading-relaxed\">تُقاس السعة بعدة وحدات، وهي:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">1) اللتر (ل)</h4><p class=\"text-xs text-emerald-800\">وحدة قياس سعة الأوعية الكبيرة، مثل: قارورة الماء، وزجاجة العصير، وعلبة الحليب.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">2) الملليلتر (ملل)</h4><p class=\"text-xs text-amber-800\">وحدة قياس سعة الأوعية الصغيرة، مثل: زجاجة الدواء، وفنجان القهوة، وقطرة العين.</p></div></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 صندوق المفردات:</p><p class=\"text-xs text-blue-800 mt-1\">السعة، اللتر، الملليلتر.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 1 (سلاح التلميذ ص 100)",
            "problem": "أكمل ما يلي: (1 لتر = 1,000 ملل)",
            "steps": [
              {
                "item": "7 لترات = ..... ملل",
                "explanation": "7 لترات = 7,000 ملل؛ لأن: 7 × 1,000 = 7,000."
              },
              {
                "item": "25 لترًا = ..... ملل",
                "explanation": "25 لترًا = 25,000 ملل؛ لأن: 25 × 1,000 = 25,000."
              },
              {
                "item": "5,000 ملل = ..... لترات",
                "explanation": "5,000 ملل = 5 لترات؛ لأن: 5,000 ÷ 1,000 = 5."
              },
              {
                "item": "40,000 ملل = ..... لترًا",
                "explanation": "40,000 ملل = 40 لترًا؛ لأن: 40,000 ÷ 1,000 = 40."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-1",
              "question": "السعة هي مقدار ما تحتويه الزجاجة أو الكوب من ..... ",
              "options": [
                "سائل",
                "صلب",
                "غاز",
                "هواء"
              ],
              "correctIndex": 0,
              "explanation": "السعة هي مقدار ما تحتويه زجاجة أو كوب أو أنبوبة من سائل."
            },
            {
              "id": "chk-u3-3-2",
              "question": "الوحدة المناسبة لقياس سعة قطرة العين هي ..... ",
              "options": [
                "اللتر",
                "الملليلتر",
                "الكيلوجرام",
                "المتر"
              ],
              "correctIndex": 1,
              "explanation": "قطرة العين وعاء صغير جدًا، فيُقاس بالملليلتر."
            }
          ]
        },
        {
          "id": "part-u3-3-2",
          "title": "الجزء 2: التحويل بين اللتر والملليلتر",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-base\" dir=\"ltr\">1 L = 1,000 mL</p><p class=\"text-xs text-sky-800 mt-1\" dir=\"rtl\">من اللتر إلى الملليلتر نضرب في 1,000، ومن الملليلتر إلى اللتر نقسم على 1,000.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">9,425 mL = 9,000 mL + 425 mL = 9 L 425 mL</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">ربع لتر = 250 ملل &nbsp;•&nbsp; نصف لتر = 500 ملل</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 102)",
            "problem": "أكمل ما يلي:",
            "steps": [
              {
                "item": "9,425 ملل = ..... لترًا و ..... ملل",
                "explanation": "9,425 ملل = 9,000 ملل + 425 ملل = 9 لترات و425 ملل."
              },
              {
                "item": "15 لترًا ونصفًا = ..... ملل",
                "explanation": "15 لترًا = 15,000 ملل ونصف لتر = 500 ملل؛ 15,000 + 500 = 15,500 ملل."
              },
              {
                "item": "4 لترات، 234 ملل = ..... ملل",
                "explanation": "4 لترات = 4,000 ملل، 4,000 + 234 = 4,234 ملل."
              },
              {
                "item": "90,000 ملل = ..... لترًا",
                "explanation": "90,000 ÷ 1,000 = 90 لترًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-3",
              "question": "8 لترات = ..... ملل",
              "options": [
                "80",
                "800",
                "8,000",
                "80,000"
              ],
              "correctIndex": 2,
              "explanation": "8 × 1,000 = 8,000 ملل."
            },
            {
              "id": "chk-u3-3-4",
              "question": "ربع لتر = ..... ملل",
              "options": [
                "250",
                "500",
                "25",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "1,000 ÷ 4 = 250 ملل."
            }
          ]
        },
        {
          "id": "part-u3-3-3",
          "title": "الجزء 3: جمع السعات وطرحها وحل المسائل",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 قاعدة ذهبية:</p><p class=\"text-xs text-blue-800 mt-1\">يجب تحويل جميع الوحدات إلى نفس الوحدة عند الجمع أو الطرح أو المقارنة أو الترتيب.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 text-center shadow-sm space-y-1\"><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">(3 L 140 mL) + 900 mL = 3 L + 1,040 mL = 4 L 40 mL</p><p class=\"font-mono font-bold text-indigo-900 text-sm\" dir=\"ltr\">(6 L 100 mL) - 600 mL = 6,100 - 600 = 5,500 mL = 5 L 500 mL</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 103)",
            "problem": "شربت لارا 500 ملليلتر من عصير البرتقال في وجبة الإفطار. إذا كان هناك 3 لترات من العصير قبل الإفطار، فما مقدار العصير المتبقي؟",
            "steps": [
              {
                "item": "نحوّل إلى نفس الوحدة",
                "explanation": "3 لترات = 3 × 1,000 = 3,000 ملل."
              },
              {
                "item": "نطرح",
                "explanation": "3,000 - 500 = 2,500 ملل."
              },
              {
                "item": "الإجابة",
                "explanation": "مقدار العصير المتبقي = 2,500 ملل = 2 لتر و500 ملل."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-3-5",
              "question": "برميل ماء سعته 35 لترًا. كمية الماء بالملليلترات = ..... ",
              "options": [
                "3,500 ملل",
                "35,000 ملل",
                "350 ملل",
                "350,000 ملل"
              ],
              "correctIndex": 1,
              "explanation": "35 × 1,000 = 35,000 ملل."
            },
            {
              "id": "chk-u3-3-6",
              "question": "خزان وقود سعته 12 لترًا، وآلة تستهلك 2,000 ملل في الساعة. هل يكفي الخزان لتشغيلها 5 ساعات؟",
              "options": [
                "لا يكفي",
                "يكفي بالضبط",
                "يكفي ويزيد 2 لتر",
                "يكفي ويزيد 10 لترات"
              ],
              "correctIndex": 2,
              "explanation": "الاستهلاك: 5 × 2,000 = 10,000 ملل = 10 لترات؛ 12 - 10 = 2 لتر زيادة، فيكفي."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 3 (وحدات قياس السعة)",
        "questions": [
          {
            "id": "fp-u3-3-1",
            "question": "من وحدات قياس السعة ..... ",
            "options": [
              "الطن",
              "المتر",
              "اللتر",
              "الدقيقة"
            ],
            "correctIndex": 2,
            "explanation": "اللتر وحدة قياس سعة."
          },
          {
            "id": "fp-u3-3-2",
            "question": "1 لتر = ..... ملل",
            "options": [
              "10",
              "100",
              "1,000",
              "60"
            ],
            "correctIndex": 2,
            "explanation": "اللتر الواحد يساوي 1,000 ملليلتر."
          },
          {
            "id": "fp-u3-3-3",
            "question": "7 لترات + 620 ملل = ..... ملل",
            "options": [
              "7,020",
              "7,062",
              "7,620",
              "76,000"
            ],
            "correctIndex": 2,
            "explanation": "7 لترات = 7,000 ملل، 7,000 + 620 = 7,620 ملل."
          },
          {
            "id": "fp-u3-3-4",
            "question": "9 لترات - 3,000 ملل = ..... ملل",
            "options": [
              "6,000",
              "600",
              "160",
              "60"
            ],
            "correctIndex": 0,
            "explanation": "9 لترات = 9,000 ملل، 9,000 - 3,000 = 6,000 ملل."
          },
          {
            "id": "fp-u3-3-5",
            "question": "نصف لتر = ..... ملليلتر",
            "options": [
              "1,000",
              "500",
              "50",
              "100"
            ],
            "correctIndex": 1,
            "explanation": "1,000 ÷ 2 = 500 ملل."
          },
          {
            "id": "fp-u3-3-6",
            "question": "10,230 ملل = ..... لترات، ..... ملل",
            "options": [
              "10 لترات، 230 ملل",
              "1 لتر، 230 ملل",
              "102 لترًا، 30 ملل",
              "10 لترات، 23 ملل"
            ],
            "correctIndex": 0,
            "explanation": "10,230 = 10,000 + 230 = 10 لترات و230 ملل."
          },
          {
            "id": "fp-u3-3-7",
            "question": "3 لترات + (لتران، 500 ملل) = ..... ملل",
            "options": [
              "5,500",
              "3,500",
              "8,000",
              "5,050"
            ],
            "correctIndex": 0,
            "explanation": "3,000 + 2,000 + 500 = 5,500 ملل."
          },
          {
            "id": "fp-u3-3-8",
            "question": "(7 لترات، 150 ملل) - 780 ملل = ..... ملل",
            "options": [
              "6,370",
              "6,930",
              "7,370",
              "370"
            ],
            "correctIndex": 0,
            "explanation": "7,150 - 780 = 6,370 ملل."
          },
          {
            "id": "fp-u3-3-9",
            "question": "رتّب تنازليًا: 5,000 ملل، 4 لترات، 4,200 ملل، 7 لترات",
            "options": [
              "7 لترات، 5,000 ملل، 4,200 ملل، 4 لترات",
              "7 لترات، 4 لترات، 5,000 ملل، 4,200 ملل",
              "5,000 ملل، 7 لترات، 4,200 ملل، 4 لترات",
              "4 لترات، 4,200 ملل، 5,000 ملل، 7 لترات"
            ],
            "correctIndex": 0,
            "explanation": "بالملل: 7,000 > 5,000 > 4,200 > 4,000 (4 لترات)."
          },
          {
            "id": "fp-u3-3-10",
            "question": "يحتوي حوض سمك على 5 لترات و245 ملليلترًا من الماء، ويمكن أن يحتوي على 10 لترات. مقدار الماء الإضافي اللازم لملئه = ..... ",
            "options": [
              "4,755 ملل",
              "5,245 ملل",
              "4,245 ملل",
              "5,755 ملل"
            ],
            "correctIndex": 0,
            "explanation": "10 لترات = 10,000 ملل؛ 10,000 - 5,245 = 4,755 ملل."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 3 (وحدات قياس السعة)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 104.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-3-1",
            "number": 1,
            "governorate": "القليوبية 2026",
            "question": "9 لترات = ..... ملل",
            "options": [
              "9,000",
              "900",
              "90",
              "9"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "9 × 1,000 = 9,000 ملل."
          },
          {
            "id": "q-u3-3-2",
            "number": 2,
            "governorate": "الإسكندرية 2026",
            "question": "من وحدات قياس السعة ..... ",
            "options": [
              "الطن",
              "المتر",
              "اللتر",
              "الدقيقة"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "اللتر وحدة قياس السعة."
          },
          {
            "id": "q-u3-3-3",
            "number": 3,
            "governorate": "أسيوط 2026",
            "question": "7 لترات + 620 ملل = ..... ملل",
            "options": [
              "7,020",
              "7,062",
              "7,620",
              "76,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "7,000 + 620 = 7,620 ملل."
          },
          {
            "id": "q-u3-3-4",
            "number": 4,
            "governorate": "سوهاج 2026",
            "question": "9 لترات - 3,000 ملل = ..... ملل",
            "options": [
              "6,000",
              "600",
              "160",
              "60"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "9,000 - 3,000 = 6,000 ملل."
          },
          {
            "id": "q-u3-3-5",
            "number": 5,
            "governorate": "الفيوم 2026",
            "question": "3 لترات و68 ملليلترًا = ..... ملل",
            "options": [
              "3,707",
              "3,700",
              "3,068",
              "3,007"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 لترات = 3,000 ملل، 3,000 + 68 = 3,068 ملل."
          },
          {
            "id": "q-u3-3-6",
            "number": 6,
            "governorate": "القاهرة 2026",
            "question": "علبة زيت سعتها 1 لتر و500 ملل، فإن سعتها بالملليلترات = ..... ملل",
            "options": [
              "150",
              "1,150",
              "1,500",
              "15,000"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "1 لتر = 1,000 ملل، 1,000 + 500 = 1,500 ملل."
          },
          {
            "id": "q-u3-3-7",
            "number": 7,
            "governorate": "بورسعيد 2026",
            "question": "نصف لتر = ..... ملليلتر",
            "options": [
              "1,000",
              "500",
              "50",
              "100"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "1,000 ÷ 2 = 500 ملل."
          },
          {
            "id": "q-u3-3-8",
            "number": 8,
            "governorate": "بني سويف 2026",
            "question": "علبة عصير سعتها 4 لترات، فإن سعتها بالملليلتر = ..... ملل",
            "options": [
              "250",
              "1,000",
              "2,500",
              "4,000"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "4 × 1,000 = 4,000 ملل."
          },
          {
            "id": "q-u3-3-9",
            "number": 9,
            "governorate": "الفيوم 2026",
            "question": "يشرب وليد 3 لترات و200 ملليلتر من الماء يوميًا. كم ملليلترًا يشرب في اليوم؟",
            "options": [
              "3,200",
              "320",
              "32,000",
              "3,020"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 لترات = 3,000 ملل، 3,000 + 200 = 3,200 ملل."
          },
          {
            "id": "q-u3-3-10",
            "number": 10,
            "governorate": "دمياط 2026",
            "question": "رتّب تصاعديًا: 7,000 ملل، 8 لترات، 3,000 ملل، 6 لترات",
            "options": [
              "3,000 ملل، 6 لترات، 7,000 ملل، 8 لترات",
              "3,000 ملل، 7,000 ملل، 6 لترات، 8 لترات",
              "8 لترات، 7,000 ملل، 6 لترات، 3,000 ملل",
              "6 لترات، 3,000 ملل، 7,000 ملل، 8 لترات"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "بالملل: 3,000 < 6,000 (6 لترات) < 7,000 < 8,000 (8 لترات)."
          }
        ]
      }
    },
{
      "id": "u3-l4",
      "number": "الدرس 4",
      "title": "وحدات قياس الوقت",
      "subtitle": "قراءة الساعة ذات العقارب والعلاقة بين وحدات الوقت",
      "concept": "الوحدة الثالثة - المفهوم الثاني: قياس الوقت",
      "parts": [
        {
          "id": "part-u3-4-1",
          "title": "الجزء 1: قراءة الساعة ذات العقارب",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-3\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">العقرب القصير</h4><p class=\"text-xs text-sky-800\">يشير إلى <strong>الساعات</strong>.</p></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">العقرب الطويل</h4><p class=\"text-xs text-emerald-800\">يشير إلى <strong>الدقائق</strong>.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3 shadow-sm\"><p class=\"text-sm font-bold text-amber-900 mb-1\">⏰ قاعدة مهمة:</p><p class=\"text-xs text-amber-800\">يستغرق عقرب الدقائق للحركة بين كل عددين متتاليين <strong>5 دقائق</strong>؛ لذلك نعد بالقفز بمقدار 5 بدايةً من العدد 12.</p></div><div class=\"bg-blue-50 border-r-4 border-blue-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">📖 صندوق المفردات:</p><p class=\"text-xs text-blue-800 mt-1\">الساعة ذات العقارب، الوقت المنقضي (المستغرق)، خط الأعداد.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 106)",
            "problem": "اقرأ الوقت الذي تشير إليه عقارب الساعة: عقرب الساعات بين العددين 4 و5، وعقرب الدقائق عند العدد 2.",
            "steps": [
              {
                "item": "نحدد الساعات",
                "explanation": "يقع عقرب الساعات بين العددين 4 و5؛ لذا نكتب العدد الأصغر: 4."
              },
              {
                "item": "نعد الدقائق",
                "explanation": "نعد بالقفز بمقدار 5 بداية من العدد 12: العدد 2 يعني 5 + 5 = 10 دقائق."
              },
              {
                "item": "نقرأ الوقت",
                "explanation": "تُقرأ: الساعة الرابعة وعشر دقائق (4:10)."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-1",
              "question": "في الساعة ذات العقارب، يشير العقرب القصير إلى ..... ",
              "options": [
                "الدقائق",
                "الساعات",
                "الثواني",
                "الأيام"
              ],
              "correctIndex": 1,
              "explanation": "العقرب القصير يشير إلى الساعات."
            },
            {
              "id": "chk-u3-4-2",
              "question": "يستغرق عقرب الدقائق للحركة بين كل عددين متتاليين ..... ",
              "options": [
                "دقيقة واحدة",
                "5 دقائق",
                "10 دقائق",
                "15 دقيقة"
              ],
              "correctIndex": 1,
              "explanation": "بين كل عددين متتاليين 5 دقائق."
            }
          ]
        },
        {
          "id": "part-u3-4-2",
          "title": "الجزء 2: وحدات قياس الوقت والعلاقة بينها",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">يُقاس الوقت بعدة وحدات، منها: الأسبوع، واليوم، والساعة، والدقيقة، والثانية.</p><div class=\"bg-white border-2 border-sky-200 rounded-xl p-4 text-center shadow-sm\"><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base\" dir=\"ltr\">1 week = 7 days &nbsp;•&nbsp; 1 day = 24 hours</p><p class=\"font-mono font-bold text-sky-900 text-sm md:text-base mt-2\" dir=\"ltr\">1 hour = 60 minutes &nbsp;•&nbsp; 1 minute = 60 seconds</p></div><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">من الأكبر إلى الأصغر ⬇️</p><p class=\"text-xs text-emerald-800\">نستخدم عملية <strong>الضرب</strong>.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">من الأصغر إلى الأكبر ⬆️</p><p class=\"text-xs text-amber-800\">نستخدم عملية <strong>القسمة</strong>.</p></div></div><div class=\"bg-rose-50 border-r-4 border-rose-500 p-3 rounded-l-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ انتبه:</p><p class=\"text-xs text-rose-800 mt-1\">نصف الساعة = 30 دقيقة، ثلث الساعة = 20 دقيقة، ربع الساعة = 15 دقيقة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 2 (سلاح التلميذ ص 107)",
            "problem": "أكمل ما يلي:",
            "steps": [
              {
                "item": "5 دقائق = ..... ثانية",
                "explanation": "5 دقائق = 300 ثانية؛ لأن: 5 × 60 = 300."
              },
              {
                "item": "3 أيام = ..... ساعة",
                "explanation": "3 أيام = 72 ساعة؛ لأن: 3 × 24 = 24 + 24 + 24 = 72."
              },
              {
                "item": "28 يومًا = ..... أسابيع",
                "explanation": "28 يومًا = 4 أسابيع؛ لأن: 28 ÷ 7 = 4."
              },
              {
                "item": "ساعة وثلث = ..... دقيقة",
                "explanation": "ساعة وثلث = 80 دقيقة؛ لأن: 60 + 20 = 80."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-3",
              "question": "3 ساعات = ..... دقيقة",
              "options": [
                "60",
                "120",
                "180",
                "300"
              ],
              "correctIndex": 2,
              "explanation": "3 × 60 = 180 دقيقة."
            },
            {
              "id": "chk-u3-4-4",
              "question": "120 دقيقة = ..... ساعة",
              "options": [
                "2",
                "12",
                "60",
                "1"
              ],
              "correctIndex": 0,
              "explanation": "120 ÷ 60 = 2 ساعة."
            }
          ]
        },
        {
          "id": "part-u3-4-3",
          "title": "الجزء 3: التحويل من الوحدات المركبة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 قاعدة ذهبية:</p><p class=\"text-xs text-blue-800 mt-1\">عند الجمع أو الطرح يجب تحويل جميع الوحدات إلى نفس الوحدة أولًا. عند التحويل من الوحدة الأكبر إلى الأصغر نستخدم الضرب، ومن الأصغر إلى الأكبر نستخدم القسمة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 3 (سلاح التلميذ ص 107)",
            "problem": "أكمل ما يلي:",
            "steps": [
              {
                "item": "3 أسابيع، 5 أيام = ..... يومًا",
                "explanation": "3 أسابيع = 3 × 7 = 21 يومًا؛ 21 + 5 = 26 يومًا."
              },
              {
                "item": "4 ساعات، 35 دقيقة = ..... دقيقة",
                "explanation": "4 ساعات = 4 × 60 = 240 دقيقة؛ 240 + 35 = 275 دقيقة."
              },
              {
                "item": "6 دقائق، 20 ثانية = ..... ثانية",
                "explanation": "6 دقائق = 6 × 60 = 360 ثانية؛ 360 + 20 = 380 ثانية."
              },
              {
                "item": "يومان، 5 ساعات = ..... ساعة",
                "explanation": "يومان = 2 × 24 = 48 ساعة؛ 48 + 5 = 53 ساعة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-4-5",
              "question": "ساعتان ونصف = ..... دقيقة",
              "options": [
                "150",
                "120",
                "90",
                "250"
              ],
              "correctIndex": 0,
              "explanation": "ساعتان = 120 دقيقة، ونصف ساعة = 30 دقيقة؛ 120 + 30 = 150 دقيقة."
            },
            {
              "id": "chk-u3-4-6",
              "question": "أسبوع ويومان = ..... أيام",
              "options": [
                "9",
                "14",
                "7",
                "10"
              ],
              "correctIndex": 0,
              "explanation": "أسبوع = 7 أيام؛ 7 + 2 = 9 أيام."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 4 (وحدات قياس الوقت)",
        "questions": [
          {
            "id": "fp-u3-4-1",
            "question": "1 أسبوع = ..... أيام",
            "options": [
              "5",
              "7",
              "24",
              "30"
            ],
            "correctIndex": 1,
            "explanation": "الأسبوع 7 أيام."
          },
          {
            "id": "fp-u3-4-2",
            "question": "1 دقيقة = ..... ثانية",
            "options": [
              "60",
              "100",
              "24",
              "360"
            ],
            "correctIndex": 0,
            "explanation": "الدقيقة 60 ثانية."
          },
          {
            "id": "fp-u3-4-3",
            "question": "يومان = ..... ساعة",
            "options": [
              "24",
              "48",
              "36",
              "72"
            ],
            "correctIndex": 1,
            "explanation": "2 × 24 = 48 ساعة."
          },
          {
            "id": "fp-u3-4-4",
            "question": "6 ساعات = ..... دقيقة",
            "options": [
              "360",
              "60",
              "600",
              "300"
            ],
            "correctIndex": 0,
            "explanation": "6 × 60 = 360 دقيقة."
          },
          {
            "id": "fp-u3-4-5",
            "question": "7 دقائق = ..... ثانية",
            "options": [
              "420",
              "70",
              "700",
              "360"
            ],
            "correctIndex": 0,
            "explanation": "7 × 60 = 420 ثانية."
          },
          {
            "id": "fp-u3-4-6",
            "question": "48 ساعة = ..... يوم",
            "options": [
              "2",
              "4",
              "24",
              "48"
            ],
            "correctIndex": 0,
            "explanation": "48 ÷ 24 = 2 يوم."
          },
          {
            "id": "fp-u3-4-7",
            "question": "180 ثانية = ..... دقائق",
            "options": [
              "3",
              "60",
              "30",
              "18"
            ],
            "correctIndex": 0,
            "explanation": "180 ÷ 60 = 3 دقائق."
          },
          {
            "id": "fp-u3-4-8",
            "question": "يوم، 6 ساعات = ..... ساعة",
            "options": [
              "30",
              "26",
              "36",
              "42"
            ],
            "correctIndex": 0,
            "explanation": "يوم = 24 ساعة؛ 24 + 6 = 30 ساعة."
          },
          {
            "id": "fp-u3-4-9",
            "question": "أكمل باستخدام (> أو < أو =): 100 دقيقة ..... ساعتين",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 1,
            "explanation": "ساعتان = 120 دقيقة، و100 < 120."
          },
          {
            "id": "fp-u3-4-10",
            "question": "أكمل باستخدام (> أو < أو =): 4 أسابيع، يومان ..... 30 يومًا",
            "options": [
              ">",
              "<",
              "="
            ],
            "correctIndex": 2,
            "explanation": "4 أسابيع = 28 يومًا؛ 28 + 2 = 30 يومًا، فهما متساويان."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 4 (وحدات قياس الوقت)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 113-119.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-4-1",
            "number": 1,
            "governorate": "بني سويف 2026",
            "question": "يوم ونصف = ..... ساعة",
            "options": [
              "24",
              "30",
              "36",
              "48"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "يوم = 24 ساعة ونصف يوم = 12 ساعة؛ 24 + 12 = 36 ساعة."
          },
          {
            "id": "q-u3-4-2",
            "number": 2,
            "governorate": "سوهاج 2026",
            "question": "8 أسابيع و4 أيام = ..... يومًا",
            "options": [
              "48",
              "56",
              "60",
              "65"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 أسابيع = 56 يومًا؛ 56 + 4 = 60 يومًا."
          },
          {
            "id": "q-u3-4-3",
            "number": 3,
            "governorate": "بني سويف 2026",
            "question": "دقيقة وثلث = ..... ثانية",
            "options": [
              "30",
              "45",
              "60",
              "80"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "دقيقة = 60 ثانية وثلث دقيقة = 20 ثانية؛ 60 + 20 = 80 ثانية."
          },
          {
            "id": "q-u3-4-4",
            "number": 4,
            "governorate": "الدقهلية 2026",
            "question": "كم دقيقة في 3 ساعات؟",
            "options": [
              "60",
              "120",
              "180",
              "700"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 × 60 = 180 دقيقة."
          },
          {
            "id": "q-u3-4-5",
            "number": 5,
            "governorate": "دمياط 2026",
            "question": "يومان، وساعتان = ..... ساعة",
            "options": [
              "24",
              "48",
              "50",
              "60"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "يومان = 48 ساعة؛ 48 + 2 = 50 ساعة."
          },
          {
            "id": "q-u3-4-6",
            "number": 6,
            "governorate": "القليوبية 2026",
            "question": "3 دقائق، وعشرون ثانية = ..... ثانية",
            "options": [
              "20,000",
              "2,000",
              "200",
              "20"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "3 دقائق = 180 ثانية؛ 180 + 20 = 200 ثانية."
          },
          {
            "id": "q-u3-4-7",
            "number": 7,
            "governorate": "السويس 2026",
            "question": "ساعة ونصف ساعة = ..... دقيقة",
            "options": [
              "60",
              "75",
              "90",
              "120"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "60 + 30 = 90 دقيقة."
          },
          {
            "id": "q-u3-4-8",
            "number": 8,
            "governorate": "المنوفية 2026",
            "question": "أسبوعان ويوم = ..... يومًا",
            "options": [
              "5",
              "7",
              "12",
              "15"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "أسبوعان = 14 يومًا؛ 14 + 1 = 15 يومًا."
          },
          {
            "id": "q-u3-4-9",
            "number": 9,
            "governorate": "الجيزة 2026",
            "question": "190 دقيقة = 3 ساعات، و ..... دقائق",
            "options": [
              "10",
              "20",
              "30",
              "40"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 ساعات = 180 دقيقة؛ 190 - 180 = 10 دقائق."
          },
          {
            "id": "q-u3-4-10",
            "number": 10,
            "governorate": "القليوبية 2026",
            "question": "ساعة وربع = ..... دقيقة",
            "options": [
              "30",
              "60",
              "75",
              "90"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "ساعة = 60 دقيقة وربع ساعة = 15 دقيقة؛ 60 + 15 = 75 دقيقة."
          }
        ]
      }
    },
{
      "id": "u3-l5",
      "number": "الدرس 5",
      "title": "الوقت المنقضي",
      "subtitle": "إيجاد المدة الزمنية بإستراتيجيتي خط الأعداد والتحويل",
      "concept": "الوحدة الثالثة - المفهوم الثاني: قياس الوقت",
      "parts": [
        {
          "id": "part-u3-5-1",
          "title": "الجزء 1: ما الوقت المنقضي؟",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">الوقت المنقضي (المستغرق)</h4><p class=\"text-sm text-sky-800\">هو المدة الزمنية التي تكون من بداية النشاط إلى نهايته.</p></div><p class=\"text-base text-gray-700 leading-relaxed\">لإيجاد الوقت المنقضي نستخدم إحدى إستراتيجيتين:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-emerald-900 mb-1\">1) إستراتيجية خط الأعداد</p><p class=\"text-xs text-emerald-800\">نرسم خط أعداد ونبدأ بالمدة الأولى ثم نضيف المدة الثانية على قفزات مناسبة، ونجمع القفزات.</p></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-3\"><p class=\"text-sm font-bold text-amber-900 mb-1\">2) إستراتيجية التحويل</p><p class=\"text-xs text-amber-800\">نجمع الدقائق أولًا، وإذا زاد المجموع عن 60 نحوّل كل 60 دقيقة إلى ساعة كاملة، ثم نضيف الساعات.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول 4 (سلاح التلميذ ص 108)",
            "problem": "ذاكرت ريم مادة الرياضيات لمدة ساعة و30 دقيقة، وذاكرت مادة العلوم لمدة 55 دقيقة. ما المدة التي استغرقتها ريم في المذاكرة؟",
            "steps": [
              {
                "item": "إستراتيجية خط الأعداد",
                "explanation": "نبدأ بساعة و30 دقيقة، ثم نضيف 55 دقيقة على قفزات: 30 دقيقة لتصل إلى ساعتين كاملتين، ثم 25 دقيقة. مجموع القفزات: 55 دقيقة؛ فالمدة = ساعتان و25 دقيقة."
              },
              {
                "item": "إستراتيجية التحويل",
                "explanation": "نجمع الدقائق: 30 + 55 = 85 دقيقة = 60 + 25 = ساعة و25 دقيقة، ثم نضيف الساعة الناتجة إلى الساعة الموجودة: ساعتان و25 دقيقة."
              },
              {
                "item": "الإجابة",
                "explanation": "المدة التي استغرقتها ريم في المذاكرة: ساعتان و25 دقيقة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-1",
              "question": "الوقت المنقضي هو المدة الزمنية من ..... النشاط إلى ..... ",
              "options": [
                "بداية - نهاية",
                "نهاية - بداية",
                "منتصف - نهاية",
                "بداية - منتصف"
              ],
              "correctIndex": 0,
              "explanation": "الوقت المنقضي هو المدة من بداية النشاط إلى نهايته."
            },
            {
              "id": "chk-u3-5-2",
              "question": "لعبت هاجر في الحديقة ساعة و8 دقائق، ثم لعبت بألعاب الفيديو ربع ساعة. إجمالي مدة اللعب = ..... ",
              "options": [
                "ساعة و23 دقيقة",
                "ساعة و15 دقيقة",
                "ساعة و30 دقيقة",
                "45 دقيقة"
              ],
              "correctIndex": 0,
              "explanation": "ربع ساعة = 15 دقيقة؛ 8 + 15 = 23 دقيقة؛ الإجمالي ساعة و23 دقيقة."
            }
          ]
        },
        {
          "id": "part-u3-5-2",
          "title": "الجزء 2: إيجاد الوقت المنقضي بين وقتين",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-rose-50 border-r-4 border-rose-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-rose-900\">⚠️ انتبه عند طرح الوقت:</p><p class=\"text-xs text-rose-800 mt-1\">لا نستلف 1 بـ 10 كما في الحساب العادي؛ نستلف <strong>1 ساعة = 60 دقيقة</strong>.</p></div><div class=\"bg-white border-2 border-indigo-200 rounded-xl p-4 shadow-sm\"><p class=\"text-sm font-bold text-indigo-900 mb-2\">العلاقات المهمة:</p><p class=\"font-mono text-indigo-800 text-sm text-center\" dir=\"rtl\">البداية = النهاية − الوقت المنقضي</p><p class=\"font-mono text-indigo-800 text-sm text-center mt-1\" dir=\"rtl\">النهاية = البداية + الوقت المنقضي</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 5 (سلاح التلميذ ص 109)",
            "problem": "بدأت نور في إعداد الطعام الساعة 2:15 مساءً، وانتهت الساعة 3:07 مساءً. ما المدة التي استغرقتها نور في إعداد الطعام؟",
            "steps": [
              {
                "item": "إستراتيجية خط الأعداد",
                "explanation": "نبدأ من 2:15 ونقفز: +15 دقيقة إلى 2:30، ثم +30 دقيقة إلى 3:00، ثم +7 دقائق إلى 3:07. مجموع القفزات: 15 + 30 + 7 = 52 دقيقة."
              },
              {
                "item": "إستراتيجية التحويل",
                "explanation": "لا يمكن طرح 15 دقيقة من 7 دقائق؛ لذا نعيد تسمية 3:07 إلى ساعتين و67 دقيقة (استلفنا ساعة = 60 دقيقة)، ثم نطرح: 2:67 − 2:15 = 0:52."
              },
              {
                "item": "الإجابة",
                "explanation": "المدة التي استغرقتها نور في إعداد الطعام: 52 دقيقة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-3",
              "question": "الوقت المنقضي من الساعة 3:20 صباحًا حتى الساعة 5:05 صباحًا = ..... ",
              "options": [
                "1:35",
                "1:45",
                "2:00",
                "2:05"
              ],
              "correctIndex": 1,
              "explanation": "من 3:20 إلى 5:20 ساعتان، لكن النهاية 5:05 أي أقل بـ 15 دقيقة: ساعتان − 15 دقيقة = 1:45. أو بالقفز: 40 دقيقة إلى 4:00 ثم 65 دقيقة إلى 5:05؛ 40 + 65 = 105 دقيقة = 1:45."
            },
            {
              "id": "chk-u3-5-4",
              "question": "بدأ الشوط الأول من مباراة الساعة 8:45 مساءً وانتهى 9:33 مساءً. مدة الشوط = ..... دقيقة",
              "options": [
                "42",
                "45",
                "48",
                "53"
              ],
              "correctIndex": 2,
              "explanation": "من 8:45 إلى 9:00 خمس عشرة دقيقة، ثم 33 دقيقة؛ 15 + 33 = 48 دقيقة."
            }
          ]
        },
        {
          "id": "part-u3-5-3",
          "title": "الجزء 3: جمع الأزمنة وطرحها",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">عند جمع الأزمنة نجمع الدقائق معًا والساعات معًا، وإذا زادت الدقائق عن 60 حوّلنا كل 60 دقيقة إلى ساعة. وعند الطرح نستلف ساعة كاملة (60 دقيقة) عند الحاجة.</p></div>",
          "workedExample": {
            "title": "مثال محلول 6 (سلاح التلميذ ص 109)",
            "problem": "أوجد ناتج ما يلي:",
            "steps": [
              {
                "item": "3:12 + 7:20",
                "explanation": "الدقائق: 12 + 20 = 32، الساعات: 3 + 7 = 10؛ الناتج 10:32."
              },
              {
                "item": "3:25 + 45 دقيقة",
                "explanation": "الدقائق: 25 + 45 = 70 دقيقة = ساعة و10 دقائق؛ الناتج 4:10."
              },
              {
                "item": "9:30 - 50 دقيقة",
                "explanation": "لا يمكن طرح 50 من 30؛ نستلف ساعة: 8:90 − 0:50 = 8:40."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-5-5",
              "question": "2:07 + 6:10 = ..... ",
              "options": [
                "8:17",
                "8:07",
                "9:17",
                "7:77"
              ],
              "correctIndex": 0,
              "explanation": "الدقائق: 7 + 10 = 17، الساعات: 2 + 6 = 8؛ الناتج 8:17."
            },
            {
              "id": "chk-u3-5-6",
              "question": "5:30 - 3:15 = ..... ",
              "options": [
                "2:45",
                "2:15",
                "3:15",
                "8:45"
              ],
              "correctIndex": 1,
              "explanation": "الدقائق: 30 - 15 = 15، الساعات: 5 - 3 = 2؛ الناتج 2:15."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 5 (الوقت المنقضي)",
        "questions": [
          {
            "id": "fp-u3-5-1",
            "question": "1:18 + 4:13 = ..... ",
            "options": [
              "5:31",
              "5:21",
              "6:31",
              "4:31"
            ],
            "correctIndex": 0,
            "explanation": "18 + 13 = 31 دقيقة، 1 + 4 = 5 ساعات."
          },
          {
            "id": "fp-u3-5-2",
            "question": "5:43 - 1:25 = ..... ",
            "options": [
              "4:18",
              "4:22",
              "6:18",
              "3:18"
            ],
            "correctIndex": 0,
            "explanation": "43 - 25 = 18 دقيقة، 5 - 1 = 4 ساعات."
          },
          {
            "id": "fp-u3-5-3",
            "question": "3:25 + 1:26 = ..... ",
            "options": [
              "4:51",
              "4:41",
              "5:51",
              "4:11"
            ],
            "correctIndex": 0,
            "explanation": "25 + 26 = 51 دقيقة، 3 + 1 = 4 ساعات."
          },
          {
            "id": "fp-u3-5-4",
            "question": "5:07 - 2:13 = ..... ",
            "options": [
              "3:06",
              "2:54",
              "2:06",
              "3:54"
            ],
            "correctIndex": 1,
            "explanation": "نستلف ساعة: 4:67 − 2:13 = 2:54."
          },
          {
            "id": "fp-u3-5-5",
            "question": "8:00 - 16 دقيقة = ..... ",
            "options": [
              "7:44",
              "7:56",
              "8:16",
              "6:44"
            ],
            "correctIndex": 0,
            "explanation": "نستلف ساعة: 7:60 − 0:16 = 7:44."
          },
          {
            "id": "fp-u3-5-6",
            "question": "قام أحد المتسابقين بالجري لمدة ساعتين و45 دقيقة، فإذا بدأ الجري الساعة 9:10 صباحًا فإنه ينتهي الساعة ..... صباحًا",
            "options": [
              "12:00",
              "11:55",
              "11:45",
              "10:55"
            ],
            "correctIndex": 1,
            "explanation": "النهاية = البداية + المنقضي: 9:10 + 2:45 = 11:55."
          },
          {
            "id": "fp-u3-5-7",
            "question": "ذاكر فادي الرياضيات لمدة ساعة و10 دقائق وانتهى الساعة 7:00 مساءً. بدأ المذاكرة الساعة ..... مساءً",
            "options": [
              "6:50",
              "6:40",
              "5:50",
              "5:10"
            ],
            "correctIndex": 2,
            "explanation": "البداية = النهاية − المنقضي: 7:00 − 1:10 = 5:50."
          },
          {
            "id": "fp-u3-5-8",
            "question": "قرأت مريم 48 دقيقة في الصباح، ثم تابعت القراءة في المساء ساعة و30 دقيقة. المدة التي استغرقتها في القراءة = ..... ",
            "options": [
              "ساعتان و18 دقيقة",
              "ساعة و18 دقيقة",
              "ساعتان و30 دقيقة",
              "ساعة و78 دقيقة"
            ],
            "correctIndex": 0,
            "explanation": "48 + 30 = 78 دقيقة = ساعة و18 دقيقة؛ + ساعة = ساعتان و18 دقيقة."
          },
          {
            "id": "fp-u3-5-9",
            "question": "قضى عمر 10 دقائق في تناول الغداء. كم ثانية قضاها؟",
            "options": [
              "60",
              "100",
              "600",
              "1,000"
            ],
            "correctIndex": 2,
            "explanation": "10 × 60 = 600 ثانية."
          },
          {
            "id": "fp-u3-5-10",
            "question": "بدأت حفلة عيد ميلاد الساعة 6:12 مساءً وانتهت 9:05 مساءً. مدة الحفلة = ..... ",
            "options": [
              "2:53",
              "3:07",
              "2:47",
              "3:53"
            ],
            "correctIndex": 0,
            "explanation": "من 6:12 إلى 9:05: نستلف ساعة → 8:65 − 6:12 = 2:53."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 5 (الوقت المنقضي)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 113-119.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-5-1",
            "number": 1,
            "governorate": "الفيوم 2024",
            "question": "3:12 + 2:27 = ..... ",
            "options": [
              "5:00",
              "5:39",
              "6:00",
              "6:30"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "12 + 27 = 39 دقيقة، 3 + 2 = 5 ساعات."
          },
          {
            "id": "q-u3-5-2",
            "number": 2,
            "governorate": "القليوبية 2026",
            "question": "الوقت المنقضي من الساعة 7:30 صباحًا حتى الساعة 10:45 صباحًا هو ..... ",
            "options": [
              "3:00",
              "3:15",
              "3:30",
              "4:00"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "من 7:30 إلى 10:30 ثلاث ساعات، ثم 15 دقيقة: 3:15."
          },
          {
            "id": "q-u3-5-3",
            "number": 3,
            "governorate": "القاهرة 2024",
            "question": "تحرك قطار الساعة 6:15 صباحًا ووصل إلى المحطة التالية الساعة 7:00 صباحًا. الزمن المستغرق = ..... دقيقة",
            "options": [
              "30",
              "40",
              "45",
              "50"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "من 6:15 إلى 7:00 خمس وأربعون دقيقة."
          },
          {
            "id": "q-u3-5-4",
            "number": 4,
            "governorate": "سوهاج 2025",
            "question": "8:45 - 45 دقيقة = ..... ",
            "options": [
              "7:40",
              "8:00",
              "8:20",
              "8:55"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8:45 − 0:45 = 8:00."
          },
          {
            "id": "q-u3-5-5",
            "number": 5,
            "governorate": "دمياط 2026",
            "question": "غادرت عاملات النمل المستعمرة الساعة 7:30 صباحًا وعادت 9:15 صباحًا. المدة المستغرقة = ..... ",
            "options": [
              "ساعة و45 دقيقة",
              "ساعتان و15 دقيقة",
              "ساعة و15 دقيقة",
              "ساعتان و45 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "من 7:30 إلى 9:15: ساعة و45 دقيقة."
          },
          {
            "id": "q-u3-5-6",
            "number": 6,
            "governorate": "دمياط 2026",
            "question": "بدأت مريم مذاكرتها 6:10 مساءً وانتهت 11:45 مساءً. كم من الوقت قضت في المذاكرة؟",
            "options": [
              "5 ساعات و35 دقيقة",
              "5 ساعات و25 دقيقة",
              "4 ساعات و35 دقيقة",
              "6 ساعات و35 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "من 6:10 إلى 11:10 خمس ساعات، ثم 35 دقيقة: 5:35."
          },
          {
            "id": "q-u3-5-7",
            "number": 7,
            "governorate": "القليوبية 2026",
            "question": "كم عدد الساعات في 300 دقيقة؟",
            "options": [
              "3",
              "5",
              "6",
              "30"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "300 ÷ 60 = 5 ساعات."
          },
          {
            "id": "q-u3-5-8",
            "number": 8,
            "governorate": "الشرقية 2024",
            "question": "استخدمت أميرة جهاز الكمبيوتر ساعتين يوم السبت و4 ساعات يوم الأحد و3 ساعات يوم الاثنين. مجموع الدقائق = ..... ",
            "options": [
              "540",
              "480",
              "90",
              "9"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "المجموع 9 ساعات؛ 9 × 60 = 540 دقيقة."
          },
          {
            "id": "q-u3-5-9",
            "number": 9,
            "governorate": "أسيوط 2026",
            "question": "قرأت ريم قصة 25 دقيقة في الصباح و48 دقيقة في المساء. المدة التي استغرقتها = ..... ",
            "options": [
              "73 دقيقة = ساعة و13 دقيقة",
              "63 دقيقة = ساعة و3 دقائق",
              "ساعة و23 دقيقة",
              "83 دقيقة = ساعة و23 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "25 + 48 = 73 دقيقة = 60 + 13 = ساعة و13 دقيقة."
          },
          {
            "id": "q-u3-5-10",
            "number": 10,
            "governorate": "أسيوط 2025",
            "question": "غادرت عاملات النمل الساعة 6:30 صباحًا بحثًا عن طعام وعادت 7:42 صباحًا. المدة المستغرقة = ..... ",
            "options": [
              "ساعة و12 دقيقة",
              "ساعة و42 دقيقة",
              "42 دقيقة",
              "ساعتان و12 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "من 6:30 إلى 7:30 ساعة، ثم 12 دقيقة: ساعة و12 دقيقة."
          }
        ]
      }
    },
{
      "id": "u3-l6",
      "number": "الدرس 6",
      "title": "تطبيقات القياس 1",
      "subtitle": "مسائل تطبيقية على الطول والكتلة والسعة",
      "concept": "الوحدة الثالثة - المفهوم الثاني: قياس الوقت",
      "parts": [
        {
          "id": "part-u3-6-1",
          "title": "الجزء 1: تطبيقات على الطول",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 خطوات الحل:</p><p class=\"text-xs text-blue-800 mt-1\">حوّل وحدات القياس إلى نفس الوحدة أولًا، ثم قارن أو اجمع أو اطرح أو اقسم حسب المطلوب. تذكّر: الكيلومتر = 1,000 م، والمتر = 100 سم.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 1 و2 (سلاح التلميذ ص 114)",
            "problem": "سارت نملة من المستعمرة (أ) مسافة 2 كيلومتر في يوم واحد، وسارت نملة أخرى من المستعمرة (ب) مسافة 3,000 متر في يوم واحد. أي النملتين سارت مسافة أطول؟ وما مجموع المسافتين بالكيلومتر؟",
            "steps": [
              {
                "item": "نحوّل لنفس الوحدة",
                "explanation": "سارت نملة المستعمرة (أ) مسافة 2 كيلومتر = 2,000 متر."
              },
              {
                "item": "نقارن",
                "explanation": "3,000 م > 2,000 م؛ وبالتالي فإن النملة التي سارت مسافة أطول هي نملة المستعمرة (ب)."
              },
              {
                "item": "مجموع المسافتين",
                "explanation": "2,000 + 3,000 = 5,000 م = 5 كم."
              },
              {
                "item": "مثال آخر: مع هاني خيط طوله 20 مترًا يريد تقسيمه إلى 5 أجزاء متساوية",
                "explanation": "طول كل جزء بالمتر: 20 ÷ 5 = 4 م؛ وبالسنتيمتر: 4 × 100 = 400 سم."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-1",
              "question": "أحمد لديه قطعة خشب طولها 12 مترًا، يريد تقطيعها إلى 3 أطوال متساوية. طول كل قطعة = ..... ",
              "options": [
                "4 م = 400 سم",
                "3 م = 300 سم",
                "6 م = 600 سم",
                "36 م = 3,600 سم"
              ],
              "correctIndex": 0,
              "explanation": "12 ÷ 3 = 4 م، و4 × 100 = 400 سم."
            },
            {
              "id": "chk-u3-6-2",
              "question": "طار عصفور 25,000 متر بالتساوي خلال خمسة أيام. المسافة في اليوم الواحد = ..... ",
              "options": [
                "5,000 م = 5 كم",
                "2,500 م = 2 كم ونصف",
                "50,000 م = 50 كم",
                "500 م"
              ],
              "correctIndex": 0,
              "explanation": "25,000 ÷ 5 = 5,000 م = 5 كم."
            }
          ]
        },
        {
          "id": "part-u3-6-2",
          "title": "الجزء 2: تطبيقات على الكتلة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">الكيلوجرام = 1,000 جم، والطن = 1,000 كجم. وحّد الوحدات قبل الحساب.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول 3 (سلاح التلميذ ص 114)",
            "problem": "اشترت ريهام طماطم كتلتها 3 كيلوجرامات و750 جرامًا، واشترت خيارًا كتلته أقل من كتلة الطماطم بمقدار 1,175 جرامًا. احسب كتلتي الطماطم والخيار معًا.",
            "steps": [
              {
                "item": "كتلة الطماطم بالجرامات",
                "explanation": "3 كيلوجرامات و750 جرامًا = 3,750 جم."
              },
              {
                "item": "كتلة الخيار",
                "explanation": "3,750 − 1,175 = 2,575 جم."
              },
              {
                "item": "الإجابة",
                "explanation": "كتلتا الطماطم والخيار معًا = 3,750 + 2,575 = 6,325 جم."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-3",
              "question": "ثلاث كتل مقدارها 950 جم، 2 كجم، 150 جم. مجموع الكتل الثلاث = ..... ",
              "options": [
                "3,100 جم = 3 كجم و100 جم",
                "1,102 جم",
                "3,000 جم",
                "2 كجم و250 جم"
              ],
              "correctIndex": 0,
              "explanation": "2 كجم = 2,000 جم؛ 950 + 2,000 + 150 = 3,100 جم = 3 كجم و100 جم."
            },
            {
              "id": "chk-u3-6-4",
              "question": "قط كتلته 5 كيلوجرامات وتزداد كتلته 500 جرام كل أسبوع. كتلته بعد ستة أسابيع = ..... ",
              "options": [
                "8 كجم = 8,000 جم",
                "5 كجم و500 جم",
                "3 كجم = 3,000 جم",
                "11 كجم"
              ],
              "correctIndex": 0,
              "explanation": "الزيادة: 6 × 500 = 3,000 جم = 3 كجم؛ 5 + 3 = 8 كجم = 8,000 جم."
            }
          ]
        },
        {
          "id": "part-u3-6-3",
          "title": "الجزء 3: تطبيقات على السعة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">اللتر = 1,000 ملل. عند حساب الكمية الناقصة لملء وعاء: السعة الكلية − الكمية الموجودة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 115)",
            "problem": "إناء سعته 5 لترات و150 ملل، سُكب بداخله 2,000 ملل من العصير. ما الكمية التي يجب إضافتها ليمتلئ الإناء بالكامل؟",
            "steps": [
              {
                "item": "سعة الإناء بالملليلتر",
                "explanation": "5 لترات و150 ملل = 5,150 ملل."
              },
              {
                "item": "الكمية المطلوب إضافتها",
                "explanation": "5,150 − 2,000 = 3,150 ملل."
              },
              {
                "item": "مثال آخر: حوض سعته 100 لتر سُكب بداخله 40,000 ملليلتر من الماء",
                "explanation": "40,000 ملل = 40 لترًا؛ الكمية اللازمة لملء الحوض = 100 − 40 = 60 لترًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-6-5",
              "question": "حوض أسماك سعته 90 لترًا، سُكب بداخله 30,000 ملل من الماء. كم لترًا يجب استخدامه لامتلائه بالكامل؟",
              "options": [
                "60 لترًا",
                "30 لترًا",
                "70 لترًا",
                "120 لترًا"
              ],
              "correctIndex": 0,
              "explanation": "30,000 ملل = 30 لترًا؛ 90 − 30 = 60 لترًا."
            },
            {
              "id": "chk-u3-6-6",
              "question": "اشترى أستاذ عماد 4 زجاجات مياه غازية سعة كل واحدة 2 لتر، وتبقى لتران و829 ملليلترًا في نهاية النزهة. كم ملليلترًا شرب التلاميذ؟",
              "options": [
                "5,171 ملل",
                "8,000 ملل",
                "2,829 ملل",
                "6,000 ملل"
              ],
              "correctIndex": 0,
              "explanation": "الإجمالي: 4 × 2 = 8 لترات = 8,000 ملل؛ المتبقي 2,829 ملل؛ المشروب: 8,000 − 2,829 = 5,171 ملل."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 6 (تطبيقات القياس 1)",
        "questions": [
          {
            "id": "fp-u3-6-1",
            "question": "شريطان من القماش طولهما 45 سم و350 مم. الفرق بين طوليهما = ..... ",
            "options": [
              "10 سم",
              "100 مم",
              "395 سم",
              "305 مم"
            ],
            "correctIndex": 0,
            "explanation": "350 مم = 35 سم؛ 45 − 35 = 10 سم."
          },
          {
            "id": "fp-u3-6-2",
            "question": "جرى أحمد 2 كم و175 م في اليوم الأول، و3 كم و450 م في اليوم الثاني. إجمالي المسافة = ..... ",
            "options": [
              "5 كم و625 م",
              "5,525 م",
              "6 كم و625 م",
              "5 كم و525 م"
            ],
            "correctIndex": 0,
            "explanation": "2,175 + 3,450 = 5,625 م = 5 كم و625 م."
          },
          {
            "id": "fp-u3-6-3",
            "question": "شريط قماش طوله 40 مترًا قُسّم إلى 5 قطع متساوية. طول كل قطعة بالسنتيمتر = ..... ",
            "options": [
              "800 سم",
              "80 سم",
              "8 سم",
              "8,000 سم"
            ],
            "correctIndex": 0,
            "explanation": "40 ÷ 5 = 8 م = 800 سم."
          },
          {
            "id": "fp-u3-6-4",
            "question": "كتلة إحدى مستعمرات النمل الأسود 3,493 جرامًا. بالكيلوجرامات والجرامات = ..... ",
            "options": [
              "3 كجم و493 جم",
              "34 كجم و93 جم",
              "3 كجم و49 جم",
              "349 كجم و3 جم"
            ],
            "correctIndex": 0,
            "explanation": "3,493 = 3,000 + 493 = 3 كجم و493 جم."
          },
          {
            "id": "fp-u3-6-5",
            "question": "كمية برتقال كتلتها 18 كيلوجرامًا وُضعت بالتساوي في أكياس، كل كيس 2,000 جرام. عدد الأكياس = ..... ",
            "options": [
              "9",
              "18",
              "36",
              "90"
            ],
            "correctIndex": 0,
            "explanation": "18 كجم = 18,000 جم؛ 18,000 ÷ 2,000 = 9 أكياس."
          },
          {
            "id": "fp-u3-6-6",
            "question": "إناء سعته 5 لترات و150 ملل به 2,000 ملل. الكمية اللازمة لامتلائه = ..... ",
            "options": [
              "3,150 ملل",
              "3,000 ملل",
              "7,150 ملل",
              "5,150 ملل"
            ],
            "correctIndex": 0,
            "explanation": "5,150 − 2,000 = 3,150 ملل."
          },
          {
            "id": "fp-u3-6-7",
            "question": "عبوة بها 6 لترات و850 ملل من الزيت، وأخرى بها 11 لترًا. مقدار الزيت في العبوتين بالملليلترات = ..... ",
            "options": [
              "17,850 ملل",
              "17,085 ملل",
              "6,850 ملل",
              "18,850 ملل"
            ],
            "correctIndex": 0,
            "explanation": "6,850 + 11,000 = 17,850 ملل."
          },
          {
            "id": "fp-u3-6-8",
            "question": "تحتاج صاحبة مخبز 3 لترات حليب لعمل كيكة، ولديها 1,458 ملليلترًا. كم ملليلترًا إضافيًا تحتاج؟",
            "options": [
              "1,542 ملل",
              "1,652 ملل",
              "2,458 ملل",
              "1,000 ملل"
            ],
            "correctIndex": 0,
            "explanation": "3 لترات = 3,000 ملل؛ 3,000 − 1,458 = 1,542 ملل."
          },
          {
            "id": "fp-u3-6-9",
            "question": "اشترت زينة 8 كجم سكر و10 كجم دقيق و500 جرام كاكاو و225 جرامًا مكسرات و275 جرامًا جوز هند. مجموع الكتلة بالكيلوجرام = ..... ",
            "options": [
              "19 كجم",
              "18 كجم و500 جم",
              "20 كجم",
              "19 كجم و500 جم"
            ],
            "correctIndex": 0,
            "explanation": "الجرامات: 500 + 225 + 275 = 1,000 جم = 1 كجم؛ 8 + 10 + 1 = 19 كجم."
          },
          {
            "id": "fp-u3-6-10",
            "question": "نملة في قاع بئر عمقه 20 مترًا، تتسلق كل يوم 4 أمتار وتنزلق كل ليلة مترين. عدد الأيام اللازمة للخروج = ..... ",
            "options": [
              "9 أيام",
              "10 أيام",
              "8 أيام",
              "5 أيام"
            ],
            "correctIndex": 0,
            "explanation": "صافي التقدم 2 م/يوم؛ بعد 8 أيام تصل إلى 16 م، وفي اليوم التاسع تتسلق 4 م فتصل إلى 20 م وتخرج."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 6 (تطبيقات القياس 1)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 118-121.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-6-1",
            "number": 1,
            "governorate": "القاهرة 2025",
            "question": "طول عمرو 1 م و55 سم، وطول محمد 165 سم. أيهما أقصر وما الفرق؟",
            "options": [
              "عمرو أقصر بـ 10 سم",
              "محمد أقصر بـ 10 سم",
              "عمرو أقصر بـ 100 سم",
              "متساويان"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "عمرو: 100 + 55 = 155 سم < 165 سم؛ الفرق 165 − 155 = 10 سم."
          },
          {
            "id": "q-u3-6-2",
            "number": 2,
            "governorate": "القليوبية 2020",
            "question": "ازداد طول خالد 8 سم في السنة الواحدة، وطوله الآن متر و20 سم. كان طوله قبل سنة = ..... ",
            "options": [
              "112 سم",
              "128 سم",
              "12 سم",
              "1,120 سم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "متر و20 سم = 120 سم؛ 120 − 8 = 112 سم."
          },
          {
            "id": "q-u3-6-3",
            "number": 3,
            "governorate": "البحيرة 2024",
            "question": "طول صف النمل في المستعمرة الأولى 30 سنتيمترًا وفي الثانية 500 ملليمتر. طول الصفين معًا بالسنتيمتر = ..... ",
            "options": [
              "80 سم",
              "530 سم",
              "35 سم",
              "800 سم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "500 مم = 50 سم؛ 30 + 50 = 80 سم."
          },
          {
            "id": "q-u3-6-4",
            "number": 4,
            "governorate": "الدقهلية 2026",
            "question": "اشترى حسام 6 كيلوجرامات برتقال و1,200 جرام فراولة. ما اشتراه بالجرام = ..... ",
            "options": [
              "7,200 جم",
              "6,200 جم",
              "1,800 جم",
              "72,000 جم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6 كجم = 6,000 جم؛ 6,000 + 1,200 = 7,200 جم."
          },
          {
            "id": "q-u3-6-5",
            "number": 5,
            "governorate": "أسيوط 2026",
            "question": "حوض أسماك سعته 90 لترًا، سُكب بداخله 30,000 ملل من الماء. كم لترًا يجب إضافته لامتلائه؟",
            "options": [
              "60",
              "30",
              "70",
              "120"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30,000 ملل = 30 لترًا؛ 90 − 30 = 60 لترًا."
          },
          {
            "id": "q-u3-6-6",
            "number": 6,
            "governorate": "المنيا 2024",
            "question": "يحتاج صاحب مخبز 3 لترات حليب لعمل كيكة، ولديه 1,458 ملليلترًا. كم ملليلترًا إضافيًا يحتاج؟",
            "options": [
              "1,542",
              "1,458",
              "2,542",
              "1,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3,000 − 1,458 = 1,542 ملل."
          },
          {
            "id": "q-u3-6-7",
            "number": 7,
            "governorate": "الأقصر 2026",
            "question": "اشترت أميرة فاكهة كتلتها 6,500 جرام وأكلت منها 3 كجم. كتلة الكمية المتبقية = ..... ",
            "options": [
              "3,500 جم",
              "6,200 جم",
              "3,000 جم",
              "9,500 جم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "3 كجم = 3,000 جم؛ 6,500 − 3,000 = 3,500 جم."
          },
          {
            "id": "q-u3-6-8",
            "number": 8,
            "governorate": "الفيوم 2026",
            "question": "يمشي عماد مسافة 2 كيلومتر و500 متر كل يوم. المسافة يوميًا بالمتر = ..... ",
            "options": [
              "2,500 م",
              "2,050 م",
              "250 م",
              "25,000 م"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 كم = 2,000 م؛ 2,000 + 500 = 2,500 م."
          },
          {
            "id": "q-u3-6-9",
            "number": 9,
            "governorate": "السويس 2025",
            "question": "حوض سمك سعته 100 لتر يُراد تفريغه بالتساوي على 10 أحواض صغيرة. سعة كل حوض صغير = ..... ",
            "options": [
              "10 لترات",
              "1 لتر",
              "100 لتر",
              "50 لترًا"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "100 ÷ 10 = 10 لترات."
          },
          {
            "id": "q-u3-6-10",
            "number": 10,
            "governorate": "القليوبية 2026",
            "question": "رتّب الكتل التالية تنازليًا: 50 جرامًا، 50 طنًا، 90 كيلوجرامًا",
            "options": [
              "50 طنًا، 90 كجم، 50 جم",
              "50 جم، 90 كجم، 50 طنًا",
              "50 طنًا، 50 جم، 90 كجم",
              "90 كجم، 50 طنًا، 50 جم"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "50 طنًا = 50,000 كجم > 90 كجم > 50 جم (0.05 كجم)."
          }
        ]
      }
    },
{
      "id": "u3-l7",
      "number": "الدرس 7",
      "title": "تطبيقات القياس 2",
      "subtitle": "مسائل تطبيقية على الوقت ومسائل متنوعة",
      "concept": "الوحدة الثالثة - المفهوم الثاني: قياس الوقت",
      "parts": [
        {
          "id": "part-u3-7-1",
          "title": "الجزء 1: تطبيقات على الوقت",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-xl\"><p class=\"text-sm font-semibold text-blue-900\">💡 تذكّر:</p><p class=\"text-xs text-blue-800 mt-1\">الساعة = 60 دقيقة. حوّل كل المدد إلى نفس الوحدة قبل الجمع أو الطرح أو المقارنة.</p></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 115)",
            "problem": "تمارس أماني رياضة السباحة يوميًا لمدة نصف ساعة. احسب عدد الدقائق التي تقضيها أماني في السباحة في 7 أيام.",
            "steps": [
              {
                "item": "نصف ساعة بالدقائق",
                "explanation": "نصف ساعة = 30 دقيقة."
              },
              {
                "item": "الإجابة",
                "explanation": "عدد الدقائق في 7 أيام = 7 × 30 = 210 دقائق."
              },
              {
                "item": "مثال آخر: تنام ياسمين 8 ساعات يوميًا، فإذا نامت في أحد الأيام 5 ساعات وربعًا، فما عدد الدقائق المتبقية حتى تكمل عدد ساعات نومها؟",
                "explanation": "عدد دقائق النوم يوميًا = 8 × 60 = 480 دقيقة؛ نامت 5 ساعات وربعًا = 300 + 15 = 315 دقيقة؛ المتبقي = 480 − 315 = 165 دقيقة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-1",
              "question": "تعمل عاملات النمل في المتوسط 12 ساعة يوميًا. عدد الساعات التي تعملها خلال 3 أيام = ..... ",
              "options": [
                "36 ساعة",
                "15 ساعة",
                "24 ساعة",
                "72 ساعة"
              ],
              "correctIndex": 0,
              "explanation": "12 × 3 = 36 ساعة."
            },
            {
              "id": "chk-u3-7-2",
              "question": "يقضي حمزة 40 ساعة في العمل كل أسبوع (5 أيام عمل). عدد الساعات في اليوم الواحد = ..... ",
              "options": [
                "8 ساعات",
                "5 ساعات",
                "10 ساعات",
                "35 ساعة"
              ],
              "correctIndex": 0,
              "explanation": "40 ÷ 5 = 8 ساعات."
            }
          ]
        },
        {
          "id": "part-u3-7-2",
          "title": "الجزء 2: مسائل متنوعة على الوحدات",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">في المسائل المتنوعة نقرأ المسألة جيدًا، ونحدد الوحدات الموجودة، ثم نوحّدها قبل الحساب.</p></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 116)",
            "problem": "قضت ياسمين 42 يومًا من الإجازة الصيفية في الإسكندرية، بينما قضت دعاء 9 أسابيع. من التي قضت مدة أقصر؟ وما فرق المدة بينهما؟",
            "steps": [
              {
                "item": "نوحّد الوحدات",
                "explanation": "9 أسابيع = 9 × 7 = 63 يومًا."
              },
              {
                "item": "نقارن",
                "explanation": "42 < 63؛ إذن ياسمين قضت مدة أقصر."
              },
              {
                "item": "الفرق",
                "explanation": "63 − 42 = 21 يومًا."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-3",
              "question": "تأخذ النملة العاملة غفوات تصل إلى 250 دقيقة في اليوم، ويمكن أن تنام ملكة النمل حتى 9 ساعات في اليوم. أيهما تنام أطول؟",
              "options": [
                "ملكة النمل",
                "النملة العاملة",
                "متساويتان"
              ],
              "correctIndex": 0,
              "explanation": "9 ساعات = 540 دقيقة > 250 دقيقة."
            },
            {
              "id": "chk-u3-7-4",
              "question": "يمارس أيمن الجري ويشرب 500 ملليلتر من الماء 4 مرات في اليوم. كم لترًا يشرب خلال أسبوع؟",
              "options": [
                "14 لترًا",
                "2 لتر",
                "28 لترًا",
                "7 لترات"
              ],
              "correctIndex": 0,
              "explanation": "يوميًا: 4 × 500 = 2,000 ملل = 2 لتر؛ أسبوعيًا: 7 × 2 = 14 لترًا."
            }
          ]
        },
        {
          "id": "part-u3-7-3",
          "title": "الجزء 3: مهارات عليا",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">مسائل المهارات العليا تحتاج أكثر من خطوة: حوّل الوحدات، نفّذ العمليات بالترتيب، ثم تحقق من منطقية الإجابة.</p></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 112 - مهارات عليا)",
            "problem": "لدى جنى 5 ساعات لمشاهدة ثلاثة أفلام، مدة الفيلم الأول ساعة و22 دقيقة، والثاني ساعتان و12 دقيقة، والثالث ساعة و57 دقيقة. هل لديها الوقت الكافي؟ وإذا قررت مشاهدة أقصر فيلمين فقط وبدأت 5:30 مساءً، فمتى تنتهي؟",
            "steps": [
              {
                "item": "مجموع مدد الأفلام الثلاثة",
                "explanation": "الدقائق: 22 + 12 + 57 = 91 دقيقة = ساعة و31 دقيقة؛ الساعات: 1 + 2 + 1 = 4؛ الإجمالي 5 ساعات و31 دقيقة > 5 ساعات؛ فليس لديها الوقت الكافي."
              },
              {
                "item": "أقصر فيلمين",
                "explanation": "الأول (1:22) والثالث (1:57): المجموع 2 ساعة و79 دقيقة = 3 ساعات و19 دقيقة."
              },
              {
                "item": "وقت الانتهاء",
                "explanation": "النهاية = البداية + المنقضي: 5:30 + 3:19 = 8:49 مساءً."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u3-7-5",
              "question": "غادر محمد المنزل الساعة 8:00 مساءً وعاد الساعة 10:20 مساءً. المدة التي قضاها خارج المنزل = ..... ",
              "options": [
                "ساعتان و20 دقيقة",
                "ساعتان",
                "ساعة و20 دقيقة",
                "3 ساعات"
              ],
              "correctIndex": 0,
              "explanation": "من 8:00 إلى 10:20 = ساعتان و20 دقيقة."
            },
            {
              "id": "chk-u3-7-6",
              "question": "زارت ندى المكتبة لمدة 4 ساعات و45 دقيقة. المدة بالدقائق = ..... ",
              "options": [
                "285 دقيقة",
                "245 دقيقة",
                "490 دقيقة",
                "180 دقيقة"
              ],
              "correctIndex": 0,
              "explanation": "4 × 60 = 240؛ 240 + 45 = 285 دقيقة."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 7 (تطبيقات القياس 2)",
        "questions": [
          {
            "id": "fp-u3-7-1",
            "question": "أنهى نبيل مشروعه في 3 أسابيع، بينما أنهى صديقه سليم المشروع نفسه في 23 يومًا. أيهما استغرق وقتًا أقصر؟",
            "options": [
              "نبيل",
              "سليم",
              "تساويا"
            ],
            "correctIndex": 0,
            "explanation": "3 أسابيع = 21 يومًا < 23 يومًا؛ نبيل أقصر."
          },
          {
            "id": "fp-u3-7-2",
            "question": "بدأ محمود العمل في مزرعته 8:06 صباحًا وانتهى 11:32 صباحًا. المدة = ..... ",
            "options": [
              "3 ساعات و26 دقيقة",
              "3 ساعات و38 دقيقة",
              "4 ساعات و26 دقيقة",
              "2 ساعات و26 دقيقة"
            ],
            "correctIndex": 0,
            "explanation": "من 8:06 إلى 11:06 ثلاث ساعات، ثم 26 دقيقة."
          },
          {
            "id": "fp-u3-7-3",
            "question": "تأخذ عاملات النمل 240 غفوة في اليوم، تستمر كل غفوة دقيقة واحدة. عدد الساعات التي تستغرقها في الغفوات = ..... ",
            "options": [
              "4 ساعات",
              "24 ساعة",
              "2 ساعة",
              "6 ساعات"
            ],
            "correctIndex": 0,
            "explanation": "240 دقيقة ÷ 60 = 4 ساعات."
          },
          {
            "id": "fp-u3-7-4",
            "question": "8 كجم + 8 جم = ..... جم",
            "options": [
              "8,008",
              "8,080",
              "8,800",
              "8,000"
            ],
            "correctIndex": 0,
            "explanation": "8 كجم = 8,000 جم؛ 8,000 + 8 = 8,008 جم."
          },
          {
            "id": "fp-u3-7-5",
            "question": "3 أمتار و45 سم = ..... سم",
            "options": [
              "345",
              "42",
              "453",
              "3,045"
            ],
            "correctIndex": 0,
            "explanation": "3 م = 300 سم؛ 300 + 45 = 345 سم."
          },
          {
            "id": "fp-u3-7-6",
            "question": "7 لترات، 150 ملليلترًا − 780 ملليلترًا = ..... ملل",
            "options": [
              "6,370",
              "6,000",
              "5,370",
              "370"
            ],
            "correctIndex": 0,
            "explanation": "7,150 − 780 = 6,370 ملل."
          },
          {
            "id": "fp-u3-7-7",
            "question": "4,000 م = ..... كم",
            "options": [
              "4",
              "40",
              "400",
              "4,000"
            ],
            "correctIndex": 0,
            "explanation": "4,000 ÷ 1,000 = 4 كم."
          },
          {
            "id": "fp-u3-7-8",
            "question": "أكمل باستخدام (> أو < أو =): 3 لترات ..... 3,000 ملل",
            "options": [
              ">",
              "<",
              "=",
              "غير ذلك"
            ],
            "correctIndex": 2,
            "explanation": "3 لترات = 3 × 1,000 = 3,000 ملل."
          },
          {
            "id": "fp-u3-7-9",
            "question": "دقيقة واحدة + 10 ثوانٍ = ..... ثانية",
            "options": [
              "70",
              "10",
              "61",
              "15"
            ],
            "correctIndex": 0,
            "explanation": "دقيقة = 60 ثانية؛ 60 + 10 = 70 ثانية."
          },
          {
            "id": "fp-u3-7-10",
            "question": "تُقدّر كتلة مستعمرة نمل بـ 14 كجم و89 جم. كتابة هذه الكتلة بالجرامات = ..... ",
            "options": [
              "14,089 جم",
              "14,890 جم",
              "14,809 جم",
              "1,489 جم"
            ],
            "correctIndex": 0,
            "explanation": "14 كجم = 14,000 جم؛ 14,000 + 89 = 14,089 جم."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 7 (تطبيقات القياس 2)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 118-121.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u3-7-1",
            "number": 1,
            "governorate": "الفيوم 2026",
            "question": "غادر محمد المنزل الساعة 8:00 مساءً، ثم عاد إليه الساعة 10:20 مساءً. المدة التي قضاها خارج المنزل = ..... ",
            "options": [
              "ساعتان و20 دقيقة",
              "ساعة و20 دقيقة",
              "ساعتان",
              "3 ساعات و20 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "من 8:00 إلى 10:20 = ساعتان و20 دقيقة."
          },
          {
            "id": "q-u3-7-2",
            "number": 2,
            "governorate": "القاهرة 2026",
            "question": "تمارس أماني السباحة وتقضي نصف ساعة كل يوم. مجموع الدقائق التي تقضيها في 4 أيام = ..... ",
            "options": [
              "120",
              "60",
              "200",
              "30"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4 × 30 = 120 دقيقة."
          },
          {
            "id": "q-u3-7-3",
            "number": 3,
            "governorate": "القاهرة 2026",
            "question": "تعمل عاملات النمل في المتوسط 12 ساعة يوميًا. عدد الساعات التي تعملها خلال 3 أيام = ..... ",
            "options": [
              "36",
              "15",
              "24",
              "48"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "12 × 3 = 36 ساعة."
          },
          {
            "id": "q-u3-7-4",
            "number": 4,
            "governorate": "سوهاج 2026",
            "question": "ذاكرت ريم الرياضيات ساعة و30 دقيقة، وذاكرت اللغة العربية 55 دقيقة. المدة التي استغرقتها = ..... ",
            "options": [
              "ساعتان و25 دقيقة",
              "ساعة و85 دقيقة",
              "ساعتان و5 دقائق",
              "ساعة و25 دقيقة"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 55 = 85 دقيقة = ساعة و25 دقيقة؛ + ساعة = ساعتان و25 دقيقة."
          },
          {
            "id": "q-u3-7-5",
            "number": 5,
            "governorate": "الجيزة 2026",
            "question": "8 كجم + 8 جم = ..... جم",
            "options": [
              "8,000",
              "8,008",
              "8,080",
              "8,800"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8,000 + 8 = 8,008 جم."
          },
          {
            "id": "q-u3-7-6",
            "number": 6,
            "governorate": "دمياط 2026",
            "question": "3 أمتار و45 سم = ..... سم",
            "options": [
              "42",
              "104",
              "345",
              "453"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "300 + 45 = 345 سم."
          },
          {
            "id": "q-u3-7-7",
            "number": 7,
            "governorate": "الفيوم 2024",
            "question": "7 لترات و150 ملليلترًا − 780 ملليلترًا = ..... ملل",
            "options": [
              "6,370",
              "6,000",
              "5,370",
              "370"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "7,150 − 780 = 6,370 ملل."
          },
          {
            "id": "q-u3-7-8",
            "number": 8,
            "governorate": "سوهاج 2026",
            "question": "4,000 م = ..... كم",
            "options": [
              "4",
              "40",
              "400",
              "4,000"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "4,000 ÷ 1,000 = 4 كم."
          },
          {
            "id": "q-u3-7-9",
            "number": 9,
            "governorate": "الفيوم 2026",
            "question": "دقيقة واحدة + 10 ثوانٍ = ..... ثانية",
            "options": [
              "10",
              "110",
              "61",
              "70"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "60 + 10 = 70 ثانية."
          },
          {
            "id": "q-u3-7-10",
            "number": 10,
            "governorate": "القاهرة 2026",
            "question": "تُقدّر كتلة مستعمرة نمل بـ 14 كجم و89 جم. كتابة هذه الكتلة بالجرامات = ..... جم",
            "options": [
              "14,890",
              "14,809",
              "14,089",
              "1,489"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "14,000 + 89 = 14,089 جم."
          }
        ]
      }
    },
{
      "id": "u4-l1",
      "number": "الدرس 1",
      "title": "إيجاد المحيط",
      "subtitle": "محيط المستطيل والمربع وتطبيقاته الحياتية",
      "concept": "الوحدة الرابعة - المساحة والمحيط",
      "parts": [
        {
          "id": "part-u4-1-1",
          "title": "الجزء 1: ما هو المحيط؟ محيط المستطيل",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">المستطيل شكل رباعي كل ضلعين متقابلين فيه متساويان في الطول. لدى أحمد حديقة مستطيلة طولها 6 أمتار وعرضها 4 أمتار، ويريد بناء سور حولها. لإيجاد طول السور نحسب طول الخط الخارجي الذي يحد الحديقة، ويسمى <b>المحيط</b>.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">قوانين محيط المستطيل (الطول = ل، العرض = ع)</h4><div class=\"text-sm text-sky-800\"><p>1) المحيط = ل + ع + ل + ع</p><p>2) المحيط = (ل × 2) + (ع × 2)</p><p>3) المحيط = 2 × (ل + ع)</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">مثال: حديقة أحمد</h4><div class=\"text-sm text-emerald-800\"><p>المحيط = 2 × (4 + 6) = 2 × 10 = 20</p><p>إذن طول السور الذي يحتاجه أحمد = 20 مترًا.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">تذكر</h4><div class=\"text-sm text-amber-800\"><p>• محيط أي شكل = مجموع أطوال أضلاعه.</p><p>• يقاس المحيط بوحدات الطول: كم، م، ديسم، سم ...</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 126)",
            "problem": "مستطيل طوله 6 م وعرضه 4 م. احسب محيطه.",
            "steps": [
              {
                "item": "الخطوة 1",
                "explanation": "نكتب القانون: المحيط = 2 × (الطول + العرض)."
              },
              {
                "item": "الخطوة 2",
                "explanation": "نعوض: 2 × (6 + 4) = 2 × 10."
              },
              {
                "item": "الناتج",
                "explanation": "المحيط = 20 م."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-1",
              "question": "مستطيل طوله 9 سم وعرضه 4 سم. محيطه = ..... سم",
              "options": [
                "13",
                "26",
                "36",
                "18"
              ],
              "correctIndex": 1,
              "explanation": "2 × (9 + 4) = 2 × 13 = 26 سم."
            }
          ]
        },
        {
          "id": "part-u4-1-2",
          "title": "الجزء 2: محيط المربع",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">المربع مستطيل أضلاعه الأربعة متساوية في الطول، لذلك هو حالة خاصة من المستطيل.</p><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">قانون محيط المربع (طول الضلع = ض)</h4><div class=\"text-sm text-violet-800\"><p>المحيط = ض + ض + ض + ض = ض × 4</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">أمثلة</h4><div class=\"text-sm text-emerald-800\"><p>أ) مربع طول ضلعه 3 ديسم: المحيط = 3 × 4 = 12 ديسم.</p><p>ب) مربع طول ضلعه 5 م: المحيط = 5 × 4 = 20 م.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">ملاحظة</h4><div class=\"text-sm text-amber-800\"><p>يمكنك استخدام قوانين محيط المستطيل مع المربع أيضًا، والناتج واحد.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 127)",
            "problem": "احسب محيط مربع طول ضلعه 5 م.",
            "steps": [
              {
                "item": "الخطوة 1",
                "explanation": "نكتب القانون: المحيط = طول الضلع × 4."
              },
              {
                "item": "الخطوة 2",
                "explanation": "نعوض: 5 × 4."
              },
              {
                "item": "الناتج",
                "explanation": "المحيط = 20 م."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-2",
              "question": "مربع طول ضلعه 11 سم. محيطه = ..... سم",
              "options": [
                "22",
                "33",
                "44",
                "121"
              ],
              "correctIndex": 2,
              "explanation": "11 × 4 = 44 سم."
            }
          ]
        },
        {
          "id": "part-u4-1-3",
          "title": "الجزء 3: تطبيقات حياتية على المحيط",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">ملعب مستطيل</h4><div class=\"text-sm text-sky-800\"><p>طول الملعب 100 م وعرضه 50 م. اللاعب الذي يجري دورة كاملة حوله يقطع: 2 × (50 + 100) = 2 × 150 = 300 مترًا.</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">منضدة محيطها 12 مترًا</h4><div class=\"text-sm text-emerald-800\"><p>نصف المحيط = 12 ÷ 2 = 6 م. نختار عددين مجموعهما 6 فيكونان بعدي المستطيل: 5 و1، أو 4 و2، أو 3 و3 (مربع).</p></div></div><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">شباك مربع طول ضلعه 3 أمتار</h4><div class=\"text-sm text-rose-800\"><p>الألومنيوم اللازم للإطار = 3 × 4 = 12 مترًا.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 128)",
            "problem": "ملعب مستطيل طوله 100 م وعرضه 50 م. كم مترًا يقطعها اللاعب إذا جرى حوله دورة كاملة؟",
            "steps": [
              {
                "item": "الفكرة",
                "explanation": "دورة كاملة حول الملعب = محيط الملعب."
              },
              {
                "item": "الحساب",
                "explanation": "2 × (50 + 100) = 2 × 150 = 300."
              },
              {
                "item": "الناتج",
                "explanation": "يقطع اللاعب 300 متر."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-1-3",
              "question": "منضدة مستطيلة محيطها 12 م. أي الأبعاد الآتية ممكنة؟",
              "options": [
                "5 م و2 م",
                "4 م و2 م",
                "6 م و2 م",
                "3 م و4 م"
              ],
              "correctIndex": 1,
              "explanation": "نصف المحيط = 6، و4 + 2 = 6."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 1 (إيجاد المحيط)",
        "questions": [
          {
            "id": "fp-u4-1-1",
            "question": "محيط أي شكل = ..... ",
            "options": [
              "مجموع أطوال أضلاعه",
              "حاصل ضرب أضلاعه",
              "طول ضلع واحد",
              "الفراغ داخله"
            ],
            "correctIndex": 0,
            "explanation": "المحيط هو مجموع أطوال أضلاع الشكل."
          },
          {
            "id": "fp-u4-1-2",
            "question": "من وحدات قياس المحيط ..... ",
            "options": [
              "السنتيمتر",
              "السنتيمتر المربع",
              "المتر المربع",
              "الكيلومتر المربع"
            ],
            "correctIndex": 0,
            "explanation": "المحيط يقاس بوحدات الطول مثل السنتيمتر."
          },
          {
            "id": "fp-u4-1-3",
            "question": "محيط المستطيل = ..... ",
            "options": [
              "ل × ع",
              "2 × (ل + ع)",
              "ل + ع",
              "ل × 4"
            ],
            "correctIndex": 1,
            "explanation": "المحيط = 2 × (الطول + العرض)."
          },
          {
            "id": "fp-u4-1-4",
            "question": "محيط المربع = طول الضلع × ..... ",
            "options": [
              "2",
              "3",
              "4",
              "8"
            ],
            "correctIndex": 2,
            "explanation": "للمربع أربعة أضلاع متساوية."
          },
          {
            "id": "fp-u4-1-5",
            "question": "مربع طول ضلعه 11 سم، فإن محيطه = ..... سم",
            "options": [
              "22",
              "44",
              "121",
              "33"
            ],
            "correctIndex": 1,
            "explanation": "11 × 4 = 44 سم."
          },
          {
            "id": "fp-u4-1-6",
            "question": "مستطيل بعداه 5 م و2 م، فإن محيطه = ..... م",
            "options": [
              "10",
              "7",
              "14",
              "20"
            ],
            "correctIndex": 2,
            "explanation": "2 × (5 + 2) = 14 م."
          },
          {
            "id": "fp-u4-1-7",
            "question": "حديقة مربعة طول ضلعها 12 مترًا، فإن محيطها = ..... م",
            "options": [
              "24",
              "36",
              "144",
              "48"
            ],
            "correctIndex": 3,
            "explanation": "12 × 4 = 48 م."
          },
          {
            "id": "fp-u4-1-8",
            "question": "رسم ياسين صورة مستطيلة طولها 9 سم وعرضها 4 سم، فإن محيطها = ..... سم",
            "options": [
              "13",
              "36",
              "26",
              "18"
            ],
            "correctIndex": 2,
            "explanation": "2 × (9 + 4) = 26 سم."
          },
          {
            "id": "fp-u4-1-9",
            "question": "أيهما أصغر: محيط مربع طول ضلعه 8 سم، أم محيط مستطيل بعداه 5 سم و4 سم؟",
            "options": [
              "المربع (32 سم)",
              "المستطيل (18 سم)",
              "متساويان",
              "لا يمكن المقارنة"
            ],
            "correctIndex": 1,
            "explanation": "محيط المربع 8 × 4 = 32، ومحيط المستطيل 2 × (5 + 4) = 18، والأصغر هو المستطيل."
          },
          {
            "id": "fp-u4-1-10",
            "question": "قال مروان: محيط مستطيل طوله 50 سم وعرضه 40 سم يساوي 90 سم. الصواب أن المحيط = ..... سم",
            "options": [
              "90",
              "180",
              "2,000",
              "200"
            ],
            "correctIndex": 1,
            "explanation": "مروان جمع الطول والعرض فقط وهذا نصف المحيط. المحيط = 2 × (50 + 40) = 180 سم."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 1 (إيجاد المحيط)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 131.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-1-1",
            "number": 1,
            "governorate": "قنا 2026",
            "question": "مستطيل طوله L وعرضه W، فإن محيطه = ..... ",
            "options": [
              "L + W",
              "L × W",
              "(L + W) × 2",
              "(L × 2) + W"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "محيط المستطيل = (الطول + العرض) × 2."
          },
          {
            "id": "q-u4-1-2",
            "number": 2,
            "governorate": "الجيزة 2026",
            "question": "محيط المربع الذي طول ضلعه (S) هو ..... ",
            "options": [
              "S + S",
              "S × S",
              "S + 4",
              "S × 4"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "محيط المربع = طول الضلع × 4."
          },
          {
            "id": "q-u4-1-3",
            "number": 3,
            "governorate": "القاهرة 2026",
            "question": "مستطيل طوله 7 سم وعرضه 5 سم، فإن محيطه = ..... سم",
            "options": [
              "12",
              "24",
              "35",
              "70"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 × (7 + 5) = 24 سم."
          },
          {
            "id": "q-u4-1-4",
            "number": 4,
            "governorate": "المنوفية 2026",
            "question": "مربع طول ضلعه 5 سم، فإن محيطه = ..... سم",
            "options": [
              "20",
              "28",
              "30",
              "35"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "5 × 4 = 20 سم."
          },
          {
            "id": "q-u4-1-5",
            "number": 5,
            "governorate": "بورسعيد 2026",
            "question": "مستطيل أبعاده 40 سم و10 سم، فإن محيطه = ..... سم",
            "options": [
              "50",
              "100",
              "400",
              "402"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "2 × (40 + 10) = 100 سم."
          },
          {
            "id": "q-u4-1-6",
            "number": 6,
            "governorate": "الشرقية 2026",
            "question": "محيط المستطيل الذي بعداه 5 سم و3 سم = ..... سم",
            "options": [
              "16",
              "17",
              "18",
              "25"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 × (5 + 3) = 16 سم."
          },
          {
            "id": "q-u4-1-7",
            "number": 7,
            "governorate": "الأقصر 2026",
            "question": "مربع طول ضلعه 8 وحدات، فإن محيطه = ..... وحدة",
            "options": [
              "8 + 4",
              "8 × 8",
              "8 × 4",
              "8 − 4"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "محيط المربع = 8 × 4."
          },
          {
            "id": "q-u4-1-8",
            "number": 8,
            "governorate": "المنوفية 2026",
            "question": "قطعة أرض مستطيلة طولها 6 م وعرضها 4 م، فإن محيطها = ..... م",
            "options": [
              "20",
              "30",
              "40",
              "50"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "2 × (6 + 4) = 20 م."
          },
          {
            "id": "q-u4-1-9",
            "number": 9,
            "governorate": "الإسماعيلية 2026",
            "question": "حديقة مربعة طول ضلعها 20 مترًا. محيط الحديقة = ..... م",
            "options": [
              "40",
              "60",
              "80",
              "400"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "20 × 4 = 80 م."
          },
          {
            "id": "q-u4-1-10",
            "number": 10,
            "governorate": "الغربية 2026",
            "question": "صالة ألعاب رياضية مستطيلة طولها 7 أمتار وعرضها 4 أمتار. محيطها = ..... م",
            "options": [
              "11",
              "28",
              "22",
              "44"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "2 × (7 + 4) = 22 م."
          }
        ]
      }
    },
{
      "id": "u4-l2",
      "number": "الدرس 2",
      "title": "إيجاد المساحة",
      "subtitle": "مساحة المستطيل والمربع، والفرق بين المحيط والمساحة",
      "concept": "الوحدة الرابعة - المساحة والمحيط",
      "parts": [
        {
          "id": "part-u4-2-1",
          "title": "الجزء 1: ما هي المساحة؟ مساحة المستطيل",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\">قام محمود بتبليط أرضية غرفة ببلاطات مربعة طول ضلع كل منها وحدة واحدة. عدد البلاطات التي استخدمها يساوي <b>المساحة</b>، أي عدد الوحدات المربعة التي تغطي الشكل.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">قانون مساحة المستطيل (الطول = ل، العرض = ع)</h4><div class=\"text-sm text-sky-800\"><p>المساحة = الطول × العرض = ل × ع</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">مثال: غرفة محمود</h4><div class=\"text-sm text-emerald-800\"><p>الطول 5 وحدات والعرض 3 وحدات: المساحة = 5 × 3 = 15 وحدة مربعة، أي استخدم 15 بلاطة.</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">تذكر</h4><div class=\"text-sm text-amber-800\"><p>تقاس المساحة بالوحدات المربعة مثل: كم²، م²، ديسم²، سم².</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 132)",
            "problem": "غرفة طولها 5 وحدات وعرضها 3 وحدات. كم بلاطة مربعة (ضلعها وحدة) تغطي أرضيتها؟",
            "steps": [
              {
                "item": "الفكرة",
                "explanation": "عدد البلاطات = المساحة = الطول × العرض."
              },
              {
                "item": "الحساب",
                "explanation": "5 × 3 = 15."
              },
              {
                "item": "الناتج",
                "explanation": "المساحة = 15 وحدة مربعة، أي 15 بلاطة."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-1",
              "question": "مستطيل طوله 9 سم وعرضه 5 سم. مساحته = ..... سم²",
              "options": [
                "14",
                "45",
                "36",
                "28"
              ],
              "correctIndex": 1,
              "explanation": "9 × 5 = 45 سم²."
            }
          ]
        },
        {
          "id": "part-u4-2-2",
          "title": "الجزء 2: مساحة المربع",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">قانون مساحة المربع (طول الضلع = ض)</h4><div class=\"text-sm text-violet-800\"><p>المساحة = طول الضلع × نفسه = ض × ض</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">أمثلة</h4><div class=\"text-sm text-emerald-800\"><p>مربع طول ضلعه 3 وحدات: المساحة = 3 × 3 = 9 وحدات مربعة.</p><p>مربع طول ضلعه 6 م: المساحة = 6 × 6 = 36 م².</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 133)",
            "problem": "احسب مساحة مربع طول ضلعه 6 م.",
            "steps": [
              {
                "item": "القانون",
                "explanation": "المساحة = طول الضلع × نفسه."
              },
              {
                "item": "الحساب",
                "explanation": "6 × 6 = 36."
              },
              {
                "item": "الناتج",
                "explanation": "المساحة = 36 م²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-2",
              "question": "مربع طول ضلعه 5 دم. مساحته = ..... دم²",
              "options": [
                "10",
                "20",
                "25",
                "15"
              ],
              "correctIndex": 2,
              "explanation": "5 × 5 = 25 ديسم²."
            }
          ]
        },
        {
          "id": "part-u4-2-3",
          "title": "الجزء 3: المحيط أم المساحة؟",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">متى نحسب المحيط؟</h4><div class=\"text-sm text-rose-800\"><p>عندما نحتاج طول الإطار الخارجي حول الشكل (سور، حبل، إطار).</p></div></div><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">متى نحسب المساحة؟</h4><div class=\"text-sm text-sky-800\"><p>عندما نحتاج الفراغ داخل الشكل (تبليط، تغطية، تلوين).</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">لا تنسَ الوحدات</h4><div class=\"text-sm text-amber-800\"><p>وحدات المحيط: كم، م، ديسم، سم. أما وحدات المساحة فهي: كم²، م²، ديسم²، سم².</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 133)",
            "problem": "قطعة قماش مستطيلة 9 م × 2 م. ما محيطها وما مساحتها؟",
            "steps": [
              {
                "item": "المحيط",
                "explanation": "2 × (9 + 2) = 22 م (طول الإطار الخارجي)."
              },
              {
                "item": "المساحة",
                "explanation": "9 × 2 = 18 م² (الفراغ داخل الشكل)."
              },
              {
                "item": "الناتج",
                "explanation": "المحيط 22 م، والمساحة 18 م²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-2-3",
              "question": "نحتاج لمعرفة طول السور الذي يحيط بحديقة، فنحسب ..... ",
              "options": [
                "المساحة",
                "المحيط",
                "الحجم",
                "الكتلة"
              ],
              "correctIndex": 1,
              "explanation": "طول الإطار الخارجي هو المحيط."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 2 (إيجاد المساحة)",
        "questions": [
          {
            "id": "fp-u4-2-1",
            "question": "تقاس المساحة بوحدات ..... ",
            "options": [
              "الطول",
              "مربعة",
              "الكتلة",
              "الزمن"
            ],
            "correctIndex": 1,
            "explanation": "المساحة تقاس بالوحدات المربعة مثل سم²."
          },
          {
            "id": "fp-u4-2-2",
            "question": "مساحة المستطيل = ..... ",
            "options": [
              "ل + ع",
              "2 × (ل + ع)",
              "ل × ع",
              "ل × 4"
            ],
            "correctIndex": 2,
            "explanation": "المساحة = الطول × العرض."
          },
          {
            "id": "fp-u4-2-3",
            "question": "مساحة مربع طول ضلعه 6 م = ..... م²",
            "options": [
              "24",
              "12",
              "36",
              "66"
            ],
            "correctIndex": 2,
            "explanation": "6 × 6 = 36 م²."
          },
          {
            "id": "fp-u4-2-4",
            "question": "مساحة مستطيل طوله 5 أمتار وعرضه 3 أمتار = ..... م²",
            "options": [
              "8",
              "16",
              "15",
              "30"
            ],
            "correctIndex": 2,
            "explanation": "5 × 3 = 15 م²."
          },
          {
            "id": "fp-u4-2-5",
            "question": "غرفة أرضيتها مربعة الشكل طول ضلعها 4 أمتار. مساحة أرضيتها = ..... م²",
            "options": [
              "8",
              "16",
              "12",
              "20"
            ],
            "correctIndex": 1,
            "explanation": "4 × 4 = 16 م²."
          },
          {
            "id": "fp-u4-2-6",
            "question": "صورة مربعة طول ضلعها 8 سم. مساحة قطعة الزجاج التي تغطيها = ..... سم²",
            "options": [
              "32",
              "16",
              "64",
              "88"
            ],
            "correctIndex": 2,
            "explanation": "8 × 8 = 64 سم²."
          },
          {
            "id": "fp-u4-2-7",
            "question": "طاولة قياسها 8 أمتار في 6 أمتار. مساحة قطعة الزجاج اللازمة لها = ..... م²",
            "options": [
              "28",
              "48",
              "14",
              "42"
            ],
            "correctIndex": 1,
            "explanation": "8 × 6 = 48 م²."
          },
          {
            "id": "fp-u4-2-8",
            "question": "لوحة رهف مربعة طول ضلعها 30 سم، ولوحة محمد مستطيلة 40 سم × 20 سم. أيهما أكبر مساحة؟",
            "options": [
              "لوحة رهف (900 سم²)",
              "لوحة محمد (800 سم²)",
              "متساويتان",
              "لا يمكن المعرفة"
            ],
            "correctIndex": 0,
            "explanation": "مساحة لوحة رهف 30 × 30 = 900 سم²، ومساحة لوحة محمد 40 × 20 = 800 سم²."
          },
          {
            "id": "fp-u4-2-9",
            "question": "قال أحمد: مساحة مستطيل طوله 20 م وعرضه 10 م تساوي 60 م². الصواب أن المساحة = ..... م²",
            "options": [
              "60",
              "200",
              "30",
              "400"
            ],
            "correctIndex": 1,
            "explanation": "أحمد استخدم قانون المحيط. المساحة = 20 × 10 = 200 م²."
          },
          {
            "id": "fp-u4-2-10",
            "question": "ورقة مستطيلة طولها 15 سم وعرضها 10 سم، قص منها محمود مربعًا مساحته 64 سم². مساحة الجزء المتبقي = ..... سم²",
            "options": [
              "86",
              "150",
              "214",
              "74"
            ],
            "correctIndex": 0,
            "explanation": "مساحة الورقة 15 × 10 = 150 سم²، والمتبقي 150 − 64 = 86 سم²."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 2 (إيجاد المساحة)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 135-136.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-2-1",
            "number": 1,
            "governorate": "سلاح التلميذ ص 135",
            "question": "من وحدات قياس المساحة ..... ",
            "options": [
              "السنتيمتر",
              "السنتيمتر المربع",
              "المتر",
              "الديسيمتر"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "المساحة تقاس بالوحدات المربعة، مثل السنتيمتر المربع."
          },
          {
            "id": "q-u4-2-2",
            "number": 2,
            "governorate": "الإسماعيلية 2026",
            "question": "مستطيل طوله L وعرضه W، فإن مساحته = ..... ",
            "options": [
              "L + W",
              "L × W",
              "2 × (L + W)",
              "L + (2 × W)"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "المساحة = الطول × العرض."
          },
          {
            "id": "q-u4-2-3",
            "number": 3,
            "governorate": "السويس 2026",
            "question": "مربع طول ضلعه 3 سم، فإن مساحته = ..... سم²",
            "options": [
              "6",
              "9",
              "12",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "3 × 3 = 9 سم²."
          },
          {
            "id": "q-u4-2-4",
            "number": 4,
            "governorate": "القاهرة 2026",
            "question": "مستطيل طوله 8 سم وعرضه 4 سم، فإن مساحته = ..... سم²",
            "options": [
              "24",
              "28",
              "32",
              "35"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 × 4 = 32 سم²."
          },
          {
            "id": "q-u4-2-5",
            "number": 5,
            "governorate": "الجيزة 2026",
            "question": "مربع طول ضلعه 7 أمتار، فإن مساحته = ..... م²",
            "options": [
              "10",
              "14",
              "28",
              "49"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "7 × 7 = 49 م²."
          },
          {
            "id": "q-u4-2-6",
            "number": 6,
            "governorate": "البحر الأحمر 2026",
            "question": "مستطيل طوله 6 سم وعرضه 2 سم، فإن مساحته = ..... سم²",
            "options": [
              "6 + (2 × 2)",
              "2 × (6 + 2)",
              "6 × 2",
              "6 + 2"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "المساحة = 6 × 2 = 12 سم²."
          },
          {
            "id": "q-u4-2-7",
            "number": 7,
            "governorate": "سوهاج 2026",
            "question": "مربع طول ضلعه 8 سم، فإن مساحته = ..... سم²",
            "options": [
              "16",
              "32",
              "64",
              "36"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "8 × 8 = 64 سم²."
          },
          {
            "id": "q-u4-2-8",
            "number": 8,
            "governorate": "الإسماعيلية 2026",
            "question": "مستطيل طوله 7 م وعرضه 5 م، فإن مساحته = ..... م²",
            "options": [
              "12",
              "24",
              "28",
              "35"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "7 × 5 = 35 م²."
          },
          {
            "id": "q-u4-2-9",
            "number": 9,
            "governorate": "سلاح التلميذ ص 135",
            "question": "مربع طول ضلعه L، فإن مساحته = ..... ",
            "options": [
              "2 × L",
              "L × L",
              "3 × L",
              "4 × L"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "مساحة المربع = L × L."
          },
          {
            "id": "q-u4-2-10",
            "number": 10,
            "governorate": "سلاح التلميذ ص 135",
            "question": "مستطيل طوله 9 سم وعرضه 5 سم، فإن مساحته = ..... سم²",
            "options": [
              "14",
              "28",
              "36",
              "45"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "9 × 5 = 45 سم²."
          }
        ]
      }
    },
{
      "id": "u4-l3",
      "number": "الدرس 3",
      "title": "أبعاد مجهولة",
      "subtitle": "إيجاد البعد المجهول للمستطيل والمربع بمعلومية المحيط أو المساحة",
      "concept": "الوحدة الرابعة - المساحة والمحيط",
      "parts": [
        {
          "id": "part-u4-3-1",
          "title": "الجزء 1: إيجاد البعد المجهول بمعلومية المحيط",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">إذا كان البعد المجهول هو الطول ل</h4><div class=\"text-sm text-sky-800\"><p>نصف المحيط = المحيط ÷ 2</p><p>الطول = نصف المحيط − العرض</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">إذا كان البعد المجهول هو العرض ع</h4><div class=\"text-sm text-emerald-800\"><p>العرض = نصف المحيط − الطول</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">مثال</h4><div class=\"text-sm text-amber-800\"><p>مستطيل محيطه 18 سم وعرضه 3 سم. نصف المحيط = 18 ÷ 2 = 9 سم، والطول = 9 − 3 = 6 سم.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 138)",
            "problem": "مستطيل محيطه 22 م وعرضه 5 م. أوجد طوله.",
            "steps": [
              {
                "item": "نصف المحيط",
                "explanation": "22 ÷ 2 = 11 م."
              },
              {
                "item": "الطول",
                "explanation": "11 − 5 = 6 م."
              },
              {
                "item": "التحقق",
                "explanation": "2 × (6 + 5) = 22 م ✔"
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-1",
              "question": "مستطيل محيطه 24 سم وعرضه 4 سم. طوله = ..... سم",
              "options": [
                "8",
                "20",
                "12",
                "6"
              ],
              "correctIndex": 0,
              "explanation": "نصف المحيط 12، والطول 12 − 4 = 8 سم."
            }
          ]
        },
        {
          "id": "part-u4-3-2",
          "title": "الجزء 2: إيجاد البعد المجهول بمعلومية المساحة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">إذا كان البعد المجهول هو الطول</h4><div class=\"text-sm text-sky-800\"><p>الطول = المساحة ÷ العرض</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">إذا كان البعد المجهول هو العرض</h4><div class=\"text-sm text-emerald-800\"><p>العرض = المساحة ÷ الطول</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">مثال</h4><div class=\"text-sm text-amber-800\"><p>مستطيل مساحته 16 سم² وعرضه 2 سم: الطول = 16 ÷ 2 = 8 سم. ومستطيل مساحته 18 م² وطوله 9 م: العرض = 18 ÷ 9 = 2 م.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 138)",
            "problem": "مستطيل مساحته 30 سم² وعرضه 5 سم. أوجد طوله.",
            "steps": [
              {
                "item": "القانون",
                "explanation": "الطول = المساحة ÷ العرض."
              },
              {
                "item": "الحساب",
                "explanation": "30 ÷ 5 = 6."
              },
              {
                "item": "الناتج",
                "explanation": "الطول = 6 سم."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-2",
              "question": "مستطيل مساحته 30 م² وطوله 6 م. عرضه = ..... م",
              "options": [
                "24",
                "36",
                "5",
                "180"
              ],
              "correctIndex": 2,
              "explanation": "30 ÷ 6 = 5 م."
            }
          ]
        },
        {
          "id": "part-u4-3-3",
          "title": "الجزء 3: طول ضلع المربع المجهول",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">بمعلومية المحيط</h4><div class=\"text-sm text-violet-800\"><p>طول الضلع = المحيط ÷ 4. مثال: مربع محيطه 12 سم، ضلعه = 12 ÷ 4 = 3 سم.</p></div></div><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">بمعلومية المساحة</h4><div class=\"text-sm text-emerald-800\"><p>نبحث عن عدد إذا ضربناه في نفسه كان الناتج المساحة. مثال: مساحة المربع 25 سم²، فالضلع 5 سم لأن 5 × 5 = 25.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 139)",
            "problem": "مربع محيطه 36 سم. أوجد طول ضلعه ومساحته.",
            "steps": [
              {
                "item": "الضلع",
                "explanation": "36 ÷ 4 = 9 سم."
              },
              {
                "item": "المساحة",
                "explanation": "9 × 9 = 81 سم²."
              },
              {
                "item": "الناتج",
                "explanation": "الضلع 9 سم والمساحة 81 سم²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-3-3",
              "question": "مربع مساحته 64 م². طول ضلعه = ..... م",
              "options": [
                "8",
                "16",
                "32",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "8 × 8 = 64."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 3 (أبعاد مجهولة)",
        "questions": [
          {
            "id": "fp-u4-3-1",
            "question": "مستطيل محيطه 18 سم وعرضه 3 سم. نصف المحيط = ..... سم",
            "options": [
              "9",
              "6",
              "15",
              "36"
            ],
            "correctIndex": 0,
            "explanation": "نصف المحيط = 18 ÷ 2 = 9 سم."
          },
          {
            "id": "fp-u4-3-2",
            "question": "مستطيل محيطه 18 سم وعرضه 3 سم. طوله = ..... سم",
            "options": [
              "15",
              "6",
              "9",
              "27"
            ],
            "correctIndex": 1,
            "explanation": "الطول = نصف المحيط − العرض = 9 − 3 = 6 سم."
          },
          {
            "id": "fp-u4-3-3",
            "question": "مستطيل مساحته 16 سم² وعرضه 2 سم. طوله = ..... سم",
            "options": [
              "14",
              "32",
              "8",
              "18"
            ],
            "correctIndex": 2,
            "explanation": "الطول = المساحة ÷ العرض = 16 ÷ 2 = 8 سم."
          },
          {
            "id": "fp-u4-3-4",
            "question": "مستطيل مساحته 18 م² وطوله 9 م. عرضه = ..... م",
            "options": [
              "9",
              "2",
              "27",
              "162"
            ],
            "correctIndex": 1,
            "explanation": "العرض = 18 ÷ 9 = 2 م."
          },
          {
            "id": "fp-u4-3-5",
            "question": "مربع محيطه 12 سم. طول ضلعه = ..... سم",
            "options": [
              "3",
              "4",
              "6",
              "8"
            ],
            "correctIndex": 0,
            "explanation": "طول الضلع = المحيط ÷ 4 = 12 ÷ 4 = 3 سم."
          },
          {
            "id": "fp-u4-3-6",
            "question": "مربع مساحته 25 سم². طول ضلعه = ..... سم",
            "options": [
              "5",
              "12",
              "6",
              "10"
            ],
            "correctIndex": 0,
            "explanation": "5 × 5 = 25، إذن طول الضلع 5 سم."
          },
          {
            "id": "fp-u4-3-7",
            "question": "مستطيل مساحته 28 سم² وعرضه 4 سم. طوله ومحيطه هما ..... ",
            "options": [
              "7 سم و22 سم",
              "7 سم و11 سم",
              "24 سم و56 سم",
              "32 سم و72 سم"
            ],
            "correctIndex": 0,
            "explanation": "الطول = 28 ÷ 4 = 7 سم، والمحيط = 2 × (4 + 7) = 22 سم."
          },
          {
            "id": "fp-u4-3-8",
            "question": "مربع محيطه 36 سم. طول ضلعه ومساحته هما ..... ",
            "options": [
              "9 سم و81 سم²",
              "9 سم و36 سم²",
              "8 سم و64 سم²",
              "32 سم و1,024 سم²"
            ],
            "correctIndex": 0,
            "explanation": "الضلع = 36 ÷ 4 = 9 سم، والمساحة = 9 × 9 = 81 سم²."
          },
          {
            "id": "fp-u4-3-9",
            "question": "قال إبراهيم: مستطيل مساحته 24 سم² وطوله 6 سم، فعرضه 18 سم. الصواب أن العرض = ..... سم",
            "options": [
              "4",
              "18",
              "30",
              "144"
            ],
            "correctIndex": 0,
            "explanation": "العرض = المساحة ÷ الطول = 24 ÷ 6 = 4 سم. إبراهيم طرح بدل أن يقسم."
          },
          {
            "id": "fp-u4-3-10",
            "question": "حديقة مستطيلة محيطها 116 مترًا وطولها 50 مترًا. عرضها = ..... م",
            "options": [
              "8",
              "66",
              "58",
              "108"
            ],
            "correctIndex": 0,
            "explanation": "نصف المحيط = 58، والعرض = 58 − 50 = 8 م."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 3 (أبعاد مجهولة)",
        "description": "أسئلة من امتحانات الإدارات — سلاح التلميذ ص 141-143.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-3-1",
            "number": 1,
            "governorate": "القاهرة 2026",
            "question": "مربع محيطه 36 سم، فإن طول ضلعه = ..... سم",
            "options": [
              "6",
              "7",
              "8",
              "9"
            ],
            "correctIndex": 3,
            "points": 1,
            "explanation": "طول الضلع = 36 ÷ 4 = 9 سم."
          },
          {
            "id": "q-u4-3-2",
            "number": 2,
            "governorate": "أسيوط 2026",
            "question": "مستطيل مساحته 54 سم² وطوله 9 سم، فإن عرضه = ..... سم",
            "options": [
              "8",
              "7",
              "6",
              "5"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "العرض = 54 ÷ 9 = 6 سم."
          },
          {
            "id": "q-u4-3-3",
            "number": 3,
            "governorate": "سوهاج 2026",
            "question": "مربع مساحته 100 سم²، فإن طول ضلعه = ..... سم",
            "options": [
              "8",
              "9",
              "10",
              "20"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "10 × 10 = 100، إذن الضلع 10 سم."
          },
          {
            "id": "q-u4-3-4",
            "number": 4,
            "governorate": "الإسكندرية 2025",
            "question": "مستطيل محيطه 20 سم وعرضه 4 سم، فإن طوله = ..... سم",
            "options": [
              "5",
              "6",
              "9",
              "12"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "نصف المحيط = 10، والطول = 10 − 4 = 6 سم."
          },
          {
            "id": "q-u4-3-5",
            "number": 5,
            "governorate": "قنا 2026",
            "question": "مربع محيطه 12 سم، فإن مساحته = ..... سم²",
            "options": [
              "3",
              "9",
              "48",
              "144"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "الضلع = 12 ÷ 4 = 3 سم، والمساحة = 3 × 3 = 9 سم²."
          },
          {
            "id": "q-u4-3-6",
            "number": 6,
            "governorate": "الفيوم 2026",
            "question": "حديقة مربعة الشكل محيطها 16 م، فإن طول ضلعها = ..... م",
            "options": [
              "4",
              "8",
              "16",
              "18"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "16 ÷ 4 = 4 م."
          },
          {
            "id": "q-u4-3-7",
            "number": 7,
            "governorate": "المنوفية 2026",
            "question": "مستطيل مساحته 36 سم² وعرضه 4 سم، فإن طوله = ..... سم",
            "options": [
              "9",
              "8",
              "7",
              "6"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "الطول = 36 ÷ 4 = 9 سم."
          },
          {
            "id": "q-u4-3-8",
            "number": 8,
            "governorate": "سلاح التلميذ ص 141",
            "question": "مربع محيطه 28 سم، فإن طول ضلعه = ..... سم",
            "options": [
              "6",
              "7",
              "9",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "28 ÷ 4 = 7 سم."
          },
          {
            "id": "q-u4-3-9",
            "number": 9,
            "governorate": "سلاح التلميذ ص 141",
            "question": "مربع مساحته 64 سم²، فإن طول ضلعه = ..... سم",
            "options": [
              "4",
              "8",
              "12",
              "16"
            ],
            "correctIndex": 1,
            "points": 1,
            "explanation": "8 × 8 = 64، إذن الضلع 8 سم."
          },
          {
            "id": "q-u4-3-10",
            "number": 10,
            "governorate": "سلاح التلميذ ص 141",
            "question": "مستطيل محيطه 24 م وعرضه 4 م، فإن طوله = ..... م",
            "options": [
              "12",
              "20",
              "8",
              "6"
            ],
            "correctIndex": 2,
            "points": 1,
            "explanation": "نصف المحيط = 12، والطول = 12 − 4 = 8 م."
          }
        ]
      }
    },
{
      "id": "u4-l4",
      "number": "الدرس 4",
      "title": "الأشكال الهندسية المركبة",
      "subtitle": "محيط ومساحة الأشكال المركبة بالتقسيم أو الطرح",
      "concept": "الوحدة الرابعة - المساحة والمحيط",
      "parts": [
        {
          "id": "part-u4-4-1",
          "title": "الجزء 1: التعرف على الأشكال المركبة",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><p class=\"text-base text-gray-700 leading-relaxed\"><b>الشكل المركب</b> هو شكل يتكون من أشكال هندسية بسيطة مثل المربعات والمستطيلات.</p><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">محيط الشكل المركب</h4><div class=\"text-sm text-sky-800\"><p>المحيط = مجموع أطوال أضلاعه. مثال: حديقة مروان: 8 + 8 + 10 + 4 + 2 + 4 = 36 مترًا.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 144)",
            "problem": "حديقة مروان أضلاعها 8 و8 و10 و4 و2 و4 م. أوجد محيطها.",
            "steps": [
              {
                "item": "القاعدة",
                "explanation": "محيط أي شكل = مجموع أطوال أضلاعه."
              },
              {
                "item": "الحساب",
                "explanation": "8 + 8 + 10 + 4 + 2 + 4."
              },
              {
                "item": "الناتج",
                "explanation": "المحيط = 36 م."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-1",
              "question": "محيط الشكل المركب = ..... ",
              "options": [
                "مجموع أطوال أضلاعه الخارجية",
                "مساحته",
                "ضعف مساحته",
                "ضلعه الأكبر"
              ],
              "correctIndex": 0,
              "explanation": "المحيط هو مجموع أطوال الأضلاع."
            }
          ]
        },
        {
          "id": "part-u4-4-2",
          "title": "الجزء 2: مساحة الشكل المركب",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-emerald-900 text-base mb-1\">الطريقة الأولى: التقسيم</h4><div class=\"text-sm text-emerald-800\"><p>نقسم الشكل إلى مربع ومستطيل، ونحسب مساحة كل شكل، ثم نجمع. مساحة المربع 8 × 8 = 64 م²، ومساحة المستطيل 4 × 2 = 8 م²، فتكون مساحة الحديقة 64 + 8 = 72 م².</p></div></div><div class=\"bg-violet-50 border-2 border-violet-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-violet-900 text-base mb-1\">الطريقة الثانية: الطرح</h4><div class=\"text-sm text-violet-800\"><p>نكمل الشكل ليصبح مستطيلًا كبيرًا (8 × 10 = 80 م²)، ثم نطرح المستطيل الصغير المضاف (8 م²): 80 − 8 = 72 م².</p></div></div><div class=\"bg-amber-50 border-2 border-amber-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-amber-900 text-base mb-1\">تذكر</h4><div class=\"text-sm text-amber-800\"><p>مساحة الشكل المركب لا تتغير عند تقسيمه بطرق مختلفة.</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 144-145)",
            "problem": "أوجد مساحة حديقة مروان بالتقسيم.",
            "steps": [
              {
                "item": "المربع",
                "explanation": "8 × 8 = 64 م²."
              },
              {
                "item": "المستطيل",
                "explanation": "4 × 2 = 8 م²."
              },
              {
                "item": "الناتج",
                "explanation": "72 م²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-2",
              "question": "مربع ضلعه 8 م ومستطيل 4 م × 2 م. مجموع مساحتيهما = ..... م²",
              "options": [
                "72",
                "64",
                "80",
                "12"
              ],
              "correctIndex": 0,
              "explanation": "64 + 8 = 72 م²."
            }
          ]
        },
        {
          "id": "part-u4-4-3",
          "title": "الجزء 3: دمج الأشكال والتطبيقات",
          "conceptExplanation": "<div class=\"space-y-4\" dir=\"rtl\"><div class=\"bg-rose-50 border-2 border-rose-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-rose-900 text-base mb-1\">دمج شكلين</h4><div class=\"text-sm text-rose-800\"><p>يمكن دمج شكلين لتكوين شكل مركب واحد بأكثر من طريقة. مساحة الشكل الناتج = مجموع مساحتي الشكلين.</p></div></div><div class=\"bg-sky-50 border-2 border-sky-200 rounded-xl p-4 shadow-sm\"><h4 class=\"font-bold text-sky-900 text-base mb-1\">مثال</h4><div class=\"text-sm text-sky-800\"><p>شكلان مساحتاهما 21 سم² و10 سم²: مساحة الشكل المركب = 21 + 10 = 31 سم².</p></div></div></div>",
          "workedExample": {
            "title": "مثال محلول (سلاح التلميذ ص 145)",
            "problem": "شكلان مساحتاهما 21 سم² و10 سم² دُمجا في شكل واحد. ما مساحة الشكل المركب؟",
            "steps": [
              {
                "item": "الفكرة",
                "explanation": "نجمع مساحتي الشكلين."
              },
              {
                "item": "الحساب",
                "explanation": "21 + 10."
              },
              {
                "item": "الناتج",
                "explanation": "31 سم²."
              }
            ]
          },
          "immediateCheck": [
            {
              "id": "chk-u4-4-3",
              "question": "شكلان مساحتاهما 27 م² و5 م². مساحة الشكل المركب = ..... م²",
              "options": [
                "22",
                "32",
                "135",
                "35"
              ],
              "correctIndex": 1,
              "explanation": "27 + 5 = 32 م²."
            }
          ]
        }
      ],
      "formativePractice": {
        "title": "تدريب تكويني: الدرس 4 (الأشكال الهندسية المركبة)",
        "questions": [
          {
            "id": "fp-u4-4-1",
            "question": "الشكل المركب هو شكل يتكون من ..... ",
            "options": [
              "أشكال هندسية بسيطة مثل المربعات والمستطيلات",
              "دائرة فقط",
              "خط مستقيم",
              "مثلث فقط"
            ],
            "correctIndex": 0,
            "explanation": "الشكل المركب يتكون من أشكال هندسية بسيطة."
          },
          {
            "id": "fp-u4-4-2",
            "question": "حديقة مروان تتكون من مربع ضلعه 8 م ومستطيل 4 م × 2 م. مساحتها = ..... م²",
            "options": [
              "72",
              "64",
              "80",
              "12"
            ],
            "correctIndex": 0,
            "explanation": "64 + 8 = 72 م²."
          },
          {
            "id": "fp-u4-4-3",
            "question": "مستطيل كبير 8 م × 10 م أُزيل منه مستطيل صغير مساحته 8 م². مساحة الشكل المتبقي = ..... م²",
            "options": [
              "80",
              "72",
              "88",
              "18"
            ],
            "correctIndex": 1,
            "explanation": "80 − 8 = 72 م²."
          },
          {
            "id": "fp-u4-4-4",
            "question": "محيط شكل مركب أطوال أضلاعه 8 و9 و3 و7 و5 و2 سم = ..... سم",
            "options": [
              "34",
              "28",
              "44",
              "24"
            ],
            "correctIndex": 0,
            "explanation": "المحيط = مجموع الأضلاع = 8 + 9 + 3 + 7 + 5 + 2 = 34 سم."
          },
          {
            "id": "fp-u4-4-5",
            "question": "شكل مركب: مستطيل كبير مساحته 72 م² أُزيل منه مستطيل صغير مساحته 35 م². مساحة الشكل = ..... م²",
            "options": [
              "107",
              "37",
              "47",
              "27"
            ],
            "correctIndex": 1,
            "explanation": "72 − 35 = 37 م²."
          },
          {
            "id": "fp-u4-4-6",
            "question": "شكل مركب من مستطيلين مساحتاهما 21 سم² و10 سم². مساحته = ..... سم²",
            "options": [
              "31",
              "11",
              "210",
              "41"
            ],
            "correctIndex": 0,
            "explanation": "21 + 10 = 31 سم²."
          },
          {
            "id": "fp-u4-4-7",
            "question": "عند تقسيم الشكل المركب بطرق مختلفة، فإن مساحته ..... ",
            "options": [
              "لا تتغير",
              "تزيد",
              "تنقص",
              "تتضاعف"
            ],
            "correctIndex": 0,
            "explanation": "مساحة الشكل المركب لا تتغير بتغير طريقة التقسيم."
          },
          {
            "id": "fp-u4-4-8",
            "question": "حسبت منى مساحة شكل 87 سم²، وحسبت علا 66 سم² (45 + 21). أيهما على صواب؟",
            "options": [
              "علا، لأنها قسمت الشكل بصورة صحيحة",
              "منى",
              "كلتاهما",
              "لا أحد منهما"
            ],
            "correctIndex": 0,
            "explanation": "علا قسمت الشكل صحيحًا، ومنى أخطأت في تحديد أبعاد المستطيل الثاني."
          },
          {
            "id": "fp-u4-4-9",
            "question": "دمجنا شكلين مساحتاهما 27 م² و5 م². مساحة الشكل الناتج = ..... م²",
            "options": [
              "22",
              "135",
              "32",
              "31"
            ],
            "correctIndex": 2,
            "explanation": "27 + 5 = 32 م²."
          },
          {
            "id": "fp-u4-4-10",
            "question": "شكل مركب من مربع ضلعه 3 سم ومستطيل 9 سم × 2 سم. مساحته = ..... سم²",
            "options": [
              "27",
              "11",
              "54",
              "18"
            ],
            "correctIndex": 0,
            "explanation": "9 + 18 = 27 سم²."
          }
        ]
      },
      "gradedQuiz": {
        "title": "اختبار الدرس 4 (الأشكال الهندسية المركبة)",
        "description": "مسائل على الأشكال المركبة — سلاح التلميذ ص 147-148.",
        "timeLimitMinutes": 10,
        "totalPoints": 10,
        "questions": [
          {
            "id": "q-u4-4-1",
            "number": 1,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "شكل مركب من مستطيل 10 سم × 3 سم ومستطيل 4 سم × 2 سم. مساحته = ..... سم²",
            "options": [
              "38",
              "30",
              "14",
              "34"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 8 = 38 سم²."
          },
          {
            "id": "q-u4-4-2",
            "number": 2,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "شكل مركب من مستطيل 6 سم × 5 سم ومستطيل 3 سم × 1 سم. مساحته = ..... سم²",
            "options": [
              "33",
              "30",
              "36",
              "39"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "30 + 3 = 33 سم²."
          },
          {
            "id": "q-u4-4-3",
            "number": 3,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "مستطيل كبير 8 م × 10 م أُزيل منه مستطيل صغير 3 م × 5 م. مساحة الشكل = ..... م²",
            "options": [
              "65",
              "80",
              "95",
              "15"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "80 − 15 = 65 م²."
          },
          {
            "id": "q-u4-4-4",
            "number": 4,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "شكل مركب من مستطيل 7 سم × 5 سم ومستطيل 3 سم × 2 سم. مساحته = ..... سم²",
            "options": [
              "41",
              "35",
              "6",
              "29"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "35 + 6 = 41 سم²."
          },
          {
            "id": "q-u4-4-5",
            "number": 5,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "محيط حديقة مروان التي أطوال أضلاعها 8 و8 و10 و4 و2 و4 م = ..... م",
            "options": [
              "36",
              "32",
              "40",
              "72"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 8 + 10 + 4 + 2 + 4 = 36 م."
          },
          {
            "id": "q-u4-4-6",
            "number": 6,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "مستطيل كبير 8 سم × 9 سم أُزيل منه جزء مساحته 12 سم². مساحة الجزء المتبقي = ..... سم²",
            "options": [
              "60",
              "84",
              "72",
              "20"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "72 − 12 = 60 سم²."
          },
          {
            "id": "q-u4-4-7",
            "number": 7,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "غرفة رامي 5 م × 4 م، وغرفة والده 7 م × 4 م. تزيد مساحة غرفة الوالد على غرفة رامي بمقدار ..... م²",
            "options": [
              "8",
              "2",
              "28",
              "20"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "28 − 20 = 8 م²."
          },
          {
            "id": "q-u4-4-8",
            "number": 8,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "أراد شريف إحاطة قطعة أرض أطوال أضلاعها 8 و9 و6 و14 و15 و6 م بسور. طول السور = ..... م",
            "options": [
              "58",
              "52",
              "64",
              "42"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 9 + 6 + 14 + 15 + 6 = 58 م."
          },
          {
            "id": "q-u4-4-9",
            "number": 9,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "شكل مركب من مستطيل 4 سم × 2 سم ومستطيل 2 سم × 1 سم. مساحته = ..... سم²",
            "options": [
              "10",
              "8",
              "12",
              "6"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "8 + 2 = 10 سم²."
          },
          {
            "id": "q-u4-4-10",
            "number": 10,
            "governorate": "سلاح التلميذ ص 147-148",
            "question": "شكل مركب من مستطيل 2 م × 3 م ومستطيل 2 م × 6 م. مساحته = ..... م²",
            "options": [
              "18",
              "12",
              "6",
              "36"
            ],
            "correctIndex": 0,
            "points": 1,
            "explanation": "6 + 12 = 18 م²."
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
  "unit3Assessment": {
    "id": "unit3Assessment",
    "title": "اختبار الوحدة الثالثة (مفاهيم القياس)",
    "subtitle": "اختبار شامل على الوحدة الثالثة — من اختبارات سلاح التلميذ ص 118-124",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u3t-1",
        "number": 1,
        "governorate": "قنا 2026",
        "question": "12 لترًا + 150 ملل = ..... ملل",
        "options": [
          "11,150",
          "11,850",
          "12,150",
          "15,120"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "12 لترًا = 12,000 ملل؛ 12,000 + 150 = 12,150 ملل."
      },
      {
        "id": "u3t-2",
        "number": 2,
        "governorate": "الفيوم 2024",
        "question": "أي الكتل التالية هي الأكبر؟",
        "options": [
          "900 جم",
          "16 كجم",
          "18 كجم",
          "20,000 جم"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "20,000 جم = 20 كجم، وهي أكبر من 18 كجم."
      },
      {
        "id": "u3t-3",
        "number": 3,
        "governorate": "الجيزة 2026",
        "question": "يوم، و4 ساعات = ..... ساعة",
        "options": [
          "24",
          "26",
          "28",
          "20"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "يوم = 24 ساعة؛ 24 + 4 = 28 ساعة."
      },
      {
        "id": "u3t-4",
        "number": 4,
        "question": "3 كم = ..... م",
        "options": [
          "30",
          "300",
          "3,000",
          "30,000"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "3 × 1,000 = 3,000 م."
      },
      {
        "id": "u3t-5",
        "number": 5,
        "question": "4,200 ملل = ..... لترات، ..... ملل",
        "options": [
          "4 لترات، 200 ملل",
          "42 لترًا",
          "4 لترات، 20 ملل",
          "400 لتر، 2 ملل"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "4,200 = 4,000 + 200 = 4 لترات و200 ملل."
      },
      {
        "id": "u3t-6",
        "number": 6,
        "question": "الوحدة المناسبة لقياس كتلة شيكارة أرز هي ..... ",
        "options": [
          "الجرام",
          "الكيلوجرام",
          "الطن",
          "اللتر"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "شيكارة الأرز ثقيلة نسبيًا، تُقاس بالكيلوجرام."
      },
      {
        "id": "u3t-7",
        "number": 7,
        "question": "16 م = ..... ديسم",
        "options": [
          "1.6",
          "160",
          "1,600",
          "106"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "16 × 10 = 160 ديسم."
      },
      {
        "id": "u3t-8",
        "number": 8,
        "governorate": "الفيوم 2026",
        "question": "3 لترات و68 ملليلترًا = ..... ملل",
        "options": [
          "3,707",
          "3,700",
          "3,068",
          "3,007"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "3,000 + 68 = 3,068 ملل."
      },
      {
        "id": "u3t-9",
        "number": 9,
        "question": "ساعة ونصف = ..... دقيقة",
        "options": [
          "60",
          "75",
          "90",
          "120"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "60 + 30 = 90 دقيقة."
      },
      {
        "id": "u3t-10",
        "number": 10,
        "question": "190 دقيقة = ..... ساعات، ..... دقائق",
        "options": [
          "3 ساعات، 10 دقائق",
          "1 ساعة، 90 دقيقة",
          "3 ساعات، 30 دقيقة",
          "19 ساعة"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "190 = 180 + 10 = 3 ساعات و10 دقائق."
      },
      {
        "id": "u3t-11",
        "number": 11,
        "question": "8:00 − 16 دقيقة = ..... ",
        "options": [
          "7:44",
          "7:56",
          "8:16",
          "6:44"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "نستلف ساعة: 7:60 − 0:16 = 7:44."
      },
      {
        "id": "u3t-12",
        "number": 12,
        "governorate": "أسيوط 2026",
        "question": "كتلة بطيخة 11 كجم، وكتلة برتقالة 250 جم. الفرق بين الكتلتين بالجرام = ..... ",
        "options": [
          "10,750 جم",
          "1,075 جم",
          "11,250 جم",
          "750 جم"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "11,000 − 250 = 10,750 جم."
      },
      {
        "id": "u3t-13",
        "number": 13,
        "question": "رتّب تصاعديًا: 90 مترًا، 90 ملليمترًا، 90 كيلومترًا، 90 سنتيمترًا",
        "options": [
          "90 مم، 90 سم، 90 م، 90 كم",
          "90 سم، 90 مم، 90 م، 90 كم",
          "90 كم، 90 م، 90 سم، 90 مم",
          "90 مم، 90 م، 90 سم، 90 كم"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "بنفس العدد، الوحدات تصاعديًا: مم، سم، م، كم."
      },
      {
        "id": "u3t-14",
        "number": 14,
        "governorate": "المنوفية 2026",
        "question": "يذاكر أحمد ساعتين يوميًا. كم ساعة يذاكرها في 20 يومًا؟",
        "options": [
          "40",
          "20",
          "22",
          "400"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "2 × 20 = 40 ساعة."
      },
      {
        "id": "u3t-15",
        "number": 15,
        "governorate": "البحيرة 2025",
        "question": "اشترت إيمان عبوة عصير سعتها لتران، شربت منها 1,200 ملليلتر. كمية العصير المتبقية بالملليلترات = ..... ",
        "options": [
          "800 ملل",
          "1,200 ملل",
          "2,200 ملل",
          "80 ملل"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "لتران = 2,000 ملل؛ 2,000 − 1,200 = 800 ملل."
      }
    ]
  },
  "unit4Assessment": {
    "id": "unit4Assessment",
    "title": "اختبار الوحدة الرابعة (المساحة والمحيط)",
    "subtitle": "اختبار شامل على الوحدة الرابعة — من اختبار سلاح التلميذ ص 150-151",
    "timeLimitMinutes": 20,
    "totalPoints": 15,
    "questions": [
      {
        "id": "u4t-1",
        "number": 1,
        "governorate": "المنوفية 2026",
        "question": "الوحدة المناسبة لقياس مساحة المنزل هي ..... ",
        "options": [
          "سم",
          "كجم",
          "م²",
          "ملل"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "المساحة تقاس بالوحدات المربعة مثل المتر المربع."
      },
      {
        "id": "u4t-2",
        "number": 2,
        "governorate": "الإسكندرية 2026",
        "question": "محيط المربع = طول الضلع × ..... ",
        "options": [
          "2",
          "4",
          "5",
          "6"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "للمربع أربعة أضلاع متساوية."
      },
      {
        "id": "u4t-3",
        "number": 3,
        "governorate": "الشرقية 2026",
        "question": "مستطيل أبعاده 9 سم و8 سم، فإن مساحته = ..... سم²",
        "options": [
          "39",
          "72",
          "210",
          "270"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "9 × 8 = 72 سم²."
      },
      {
        "id": "u4t-4",
        "number": 4,
        "governorate": "القليوبية 2026",
        "question": "مستطيل محيطه 20 سم وعرضه 3 سم، فإن طوله = ..... سم",
        "options": [
          "2",
          "3",
          "4",
          "7"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "نصف المحيط 10، والطول = 10 − 3 = 7 سم."
      },
      {
        "id": "u4t-5",
        "number": 5,
        "governorate": "الجيزة 2026",
        "question": "مربع محيطه 44 سم، فإن طول ضلعه = ..... سم",
        "options": [
          "4",
          "11",
          "22",
          "88"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "44 ÷ 4 = 11 سم."
      },
      {
        "id": "u4t-6",
        "number": 6,
        "governorate": "الدقهلية 2026",
        "question": "مستطيل طوله (L) وعرضه (W)، فإن محيطه = ..... ",
        "options": [
          "L × W",
          "L + W",
          "(L + W) + 2",
          "(L + W) × 2"
        ],
        "correctIndex": 3,
        "points": 1,
        "explanation": "المحيط = (الطول + العرض) × 2."
      },
      {
        "id": "u4t-7",
        "number": 7,
        "governorate": "المنوفية 2025",
        "question": "شكل مركب من مربع ضلعه 6 سم ومربع ضلعه 5 سم، فإن مساحته = ..... سم²",
        "options": [
          "64",
          "61",
          "42",
          "26"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "36 + 25 = 61 سم²."
      },
      {
        "id": "u4t-8",
        "number": 8,
        "governorate": "القاهرة 2026",
        "question": "مربع طول ضلعه 4 سم، فإن مساحته = ..... سم²",
        "options": [
          "12",
          "16",
          "25",
          "40"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "4 × 4 = 16 سم²."
      },
      {
        "id": "u4t-9",
        "number": 9,
        "governorate": "المنوفية 2025",
        "question": "شكل مركب على هيئة حرف L، طول ضلعه الأفقي الكلي 8 سم، وعرض الجزء الرأسي 2 سم. طول الضلع الأفقي المجهول المقابل له = ..... سم",
        "options": [
          "6",
          "7",
          "10",
          "16"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "8 − 2 = 6 سم (الطول الكلي ناقص عرض الجزء الرأسي)."
      },
      {
        "id": "u4t-10",
        "number": 10,
        "governorate": "الإسماعيلية 2026",
        "question": "شباك على شكل مربع طول ضلعه 40 سم. محيط الشباك = ..... سم",
        "options": [
          "80",
          "120",
          "160",
          "1,600"
        ],
        "correctIndex": 2,
        "points": 1,
        "explanation": "40 × 4 = 160 سم."
      },
      {
        "id": "u4t-11",
        "number": 11,
        "governorate": "الشرقية 2026",
        "question": "مستطيل مساحته 30 سم² وطوله 10 سم، فإن عرضه = ..... سم",
        "options": [
          "3",
          "20",
          "40",
          "300"
        ],
        "correctIndex": 0,
        "points": 1,
        "explanation": "30 ÷ 10 = 3 سم."
      },
      {
        "id": "u4t-12",
        "number": 12,
        "governorate": "الإسماعيلية 2026",
        "question": "برواز على شكل مربع مساحته 3,600 سم². طول ضلع البرواز = ..... سم",
        "options": [
          "6",
          "60",
          "600",
          "1,800"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "60 × 60 = 3,600، إذن الضلع 60 سم."
      },
      {
        "id": "u4t-13",
        "number": 13,
        "governorate": "سلاح التلميذ ص 150",
        "question": "أيهما أكبر مساحة: مستطيل 7 سم × 3 سم، أم مربع طول ضلعه 5 سم؟",
        "options": [
          "المستطيل (21 سم²)",
          "المربع (25 سم²)",
          "متساويان",
          "لا يمكن المعرفة"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "مساحة المستطيل 21 سم² ومساحة المربع 25 سم²، والأكبر هو المربع."
      },
      {
        "id": "u4t-14",
        "number": 14,
        "governorate": "سلاح التلميذ ص 150",
        "question": "ورقة مستطيلة بعداها 5 سم و11 سم. محيطها = ..... سم",
        "options": [
          "16",
          "32",
          "55",
          "27"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "2 × (5 + 11) = 32 سم."
      },
      {
        "id": "u4t-15",
        "number": 15,
        "governorate": "سلاح التلميذ ص 150",
        "question": "مستطيل بعداه 8 سم و6 سم. محيطه = ..... سم",
        "options": [
          "14",
          "28",
          "48",
          "24"
        ],
        "correctIndex": 1,
        "points": 1,
        "explanation": "2 × (8 + 6) = 28 سم."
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
    },
{
      "id": "cp-u3-concept-1",
      "title": "تقييم المفهوم الأول (القياس المتري)",
      "subtitle": "الدروس 1 إلى 3: قياس الطول والكتلة والسعة",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u3-c1-1",
          "number": 1,
          "governorate": "القاهرة 2025",
          "question": "2,500 م = ..... كم، و500 م",
          "options": [
            "2,000",
            "200",
            "20",
            "2"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "2,500 = 2,000 + 500 = 2 كم و500 م."
        },
        {
          "id": "cp-u3-c1-2",
          "number": 2,
          "governorate": "الدقهلية 2026",
          "question": "7 لترات، و125 ملل = ..... ملل",
          "options": [
            "77,500",
            "7,250",
            "7,125",
            "6,875"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "7 لترات = 7,000 ملل؛ 7,000 + 125 = 7,125 ملل."
        },
        {
          "id": "cp-u3-c1-3",
          "number": 3,
          "governorate": "الجيزة 2026",
          "question": "الوحدة المناسبة لقياس المسافة من القاهرة إلى الإسكندرية هي ..... ",
          "options": [
            "الملليمتر",
            "السنتيمتر",
            "المتر",
            "الكيلومتر"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "المسافات الطويلة جدًا تُقاس بالكيلومتر."
        },
        {
          "id": "cp-u3-c1-4",
          "number": 4,
          "governorate": "المنوفية 2026",
          "question": "235 سم = ..... متر + 35 سم",
          "options": [
            "20",
            "55",
            "10",
            "2"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "235 سم = 200 سم + 35 سم = 2 م + 35 سم."
        },
        {
          "id": "cp-u3-c1-5",
          "number": 5,
          "governorate": "الإسكندرية 2026",
          "question": "من وحدات قياس الكتلة هي ..... ",
          "options": [
            "الطن",
            "المتر",
            "اللتر",
            "الدقيقة"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "الطن وحدة قياس كتلة."
        },
        {
          "id": "cp-u3-c1-6",
          "number": 6,
          "governorate": "الدقهلية 2026",
          "question": "5 كيلومترات و45 مترًا = ..... مترًا",
          "options": [
            "455",
            "545",
            "5,045",
            "5,450"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "5 كم = 5,000 م؛ 5,000 + 45 = 5,045 م."
        },
        {
          "id": "cp-u3-c1-7",
          "number": 7,
          "governorate": "القليوبية 2026",
          "question": "إذا كان عمق تل النمل يبلغ 7 أمتار، فكم سنتيمترًا يبلغ عمقه؟",
          "options": [
            "70",
            "700",
            "7,000",
            "7"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "7 × 100 = 700 سم."
        },
        {
          "id": "cp-u3-c1-8",
          "number": 8,
          "governorate": "القاهرة 2026",
          "question": "يوجد بخزان وقود للسيارة 5 لترات من الوقود. كمية الوقود بالملليلتر = ..... ",
          "options": [
            "500",
            "5,000",
            "50",
            "50,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "5 × 1,000 = 5,000 ملل."
        },
        {
          "id": "cp-u3-c1-9",
          "number": 9,
          "question": "1 م = ..... مم",
          "options": [
            "10",
            "100",
            "1,000",
            "10,000"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "المتر = 1,000 ملليمتر."
        },
        {
          "id": "cp-u3-c1-10",
          "number": 10,
          "question": "4 م، 18 سم = ..... سم",
          "options": [
            "418",
            "4,018",
            "58",
            "4,180"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "4 م = 400 سم؛ 400 + 18 = 418 سم."
        },
        {
          "id": "cp-u3-c1-11",
          "number": 11,
          "question": "25 طنًا = ..... كجم",
          "options": [
            "2,500",
            "25,000",
            "250",
            "250,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "25 × 1,000 = 25,000 كجم."
        },
        {
          "id": "cp-u3-c1-12",
          "number": 12,
          "question": "2,654 جم = ..... كجم، ..... جم",
          "options": [
            "2 كجم، 654 جم",
            "26 كجم، 54 جم",
            "2 كجم، 65 جم",
            "265 كجم، 4 جم"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "2,654 = 2,000 + 654 = 2 كجم و654 جم."
        },
        {
          "id": "cp-u3-c1-13",
          "number": 13,
          "question": "أكمل باستخدام (> أو < أو =): 840 ديسم ..... 84,000 سم",
          "options": [
            ">",
            "<",
            "="
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "840 ديسم = 8,400 سم < 84,000 سم."
        },
        {
          "id": "cp-u3-c1-14",
          "number": 14,
          "question": "ربع لتر = ..... ملل",
          "options": [
            "500",
            "250",
            "25",
            "4,000"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "1,000 ÷ 4 = 250 ملل."
        },
        {
          "id": "cp-u3-c1-15",
          "number": 15,
          "question": "6 لترات + 100 ملل = ..... ملل",
          "options": [
            "6,100",
            "6,001",
            "610",
            "7,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "6,000 + 100 = 6,100 ملل."
        }
      ]
    },
{
      "id": "cp-u3-concept-2",
      "title": "تقييم المفهوم الثاني (قياس الوقت وتطبيقات القياس)",
      "subtitle": "الدروس 4 إلى 7: وحدات الوقت، الوقت المنقضي، تطبيقات القياس",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u3-c2-1",
          "number": 1,
          "governorate": "القاهرة 2026",
          "question": "تقضي نادية 6 ساعات في المدرسة؛ إذا أردنا حساب ذلك بالدقائق ..... ",
          "options": [
            "نجمع 6 مع 60",
            "نضرب 6 في 60",
            "نجمع 6 مع 24",
            "نضرب 6 في 24"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "الساعة = 60 دقيقة؛ 6 × 60 = 360 دقيقة."
        },
        {
          "id": "cp-u3-c2-2",
          "number": 2,
          "question": "3 أسابيع = ..... يومًا",
          "options": [
            "10",
            "21",
            "24",
            "30"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "3 × 7 = 21 يومًا."
        },
        {
          "id": "cp-u3-c2-3",
          "number": 3,
          "question": "5 ساعات = ..... دقيقة",
          "options": [
            "150",
            "200",
            "250",
            "300"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "5 × 60 = 300 دقيقة."
        },
        {
          "id": "cp-u3-c2-4",
          "number": 4,
          "question": "أسبوعان، و6 أيام = ..... يومًا",
          "options": [
            "9",
            "20",
            "48",
            "72"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "أسبوعان = 14 يومًا؛ 14 + 6 = 20 يومًا."
        },
        {
          "id": "cp-u3-c2-5",
          "number": 5,
          "question": "5 دقائق، و10 ثوانٍ = ..... ثوانٍ",
          "options": [
            "15",
            "50",
            "130",
            "310"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "5 دقائق = 300 ثانية؛ 300 + 10 = 310 ثوانٍ."
        },
        {
          "id": "cp-u3-c2-6",
          "number": 6,
          "question": "أكمل باستخدام (> أو < أو =): ساعتان و20 دقيقة ..... 140 دقيقة",
          "options": [
            ">",
            "<",
            "=",
            "غير ذلك"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "ساعتان = 120 دقيقة؛ 120 + 20 = 140 دقيقة."
        },
        {
          "id": "cp-u3-c2-7",
          "number": 7,
          "question": "الوقت المنقضي من الساعة 3:20 صباحًا حتى الساعة 5:05 صباحًا = ..... ",
          "options": [
            "1:35",
            "1:45",
            "2:00",
            "2:05"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "40 دقيقة إلى 4:00 ثم 65 دقيقة إلى 5:05؛ المجموع 105 دقيقة = 1:45."
        },
        {
          "id": "cp-u3-c2-8",
          "number": 8,
          "question": "بدأ الشوط الأول من مباراة 8:45 مساءً وانتهى 9:33 مساءً. مدة الشوط = ..... دقيقة",
          "options": [
            "42",
            "45",
            "48",
            "53"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "15 دقيقة إلى 9:00 ثم 33 دقيقة؛ 15 + 33 = 48 دقيقة."
        },
        {
          "id": "cp-u3-c2-9",
          "number": 9,
          "question": "6:17 + 2:45 = ..... ",
          "options": [
            "8:52",
            "9:02",
            "8:62",
            "9:52"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "17 + 45 = 62 دقيقة = ساعة ودقيقتان؛ 6 + 2 + 1 = 9؛ الناتج 9:02."
        },
        {
          "id": "cp-u3-c2-10",
          "number": 10,
          "question": "3:07 − 42 دقيقة = ..... ",
          "options": [
            "2:25",
            "2:35",
            "3:25",
            "2:49"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "نستلف ساعة: 2:67 − 0:42 = 2:25."
        },
        {
          "id": "cp-u3-c2-11",
          "number": 11,
          "governorate": "القاهرة 2026",
          "question": "بطل في رفع الأثقال يتدرب يوميًا برفع 200 كجم. إجمالي ما يرفعه بعد أسبوع = ..... كجم",
          "options": [
            "1,400",
            "200",
            "700",
            "14,000"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "200 × 7 = 1,400 كجم."
        },
        {
          "id": "cp-u3-c2-12",
          "number": 12,
          "governorate": "الشرقية 2025",
          "question": "تمشي دعاء كل يوم 800 متر لمدة 10 أيام. إجمالي ما مشته بالكيلومترات = ..... ",
          "options": [
            "8 كم",
            "80 كم",
            "800 كم",
            "4 كم"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "800 × 10 = 8,000 م = 8 كم."
        },
        {
          "id": "cp-u3-c2-13",
          "number": 13,
          "question": "حوض سعته 100 لتر، سُكب بداخله 40,000 ملل من الماء. كم لترًا يجب إضافته ليمتلئ؟",
          "options": [
            "60",
            "40",
            "6",
            "140"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "40,000 ملل = 40 لترًا؛ 100 − 40 = 60 لترًا."
        },
        {
          "id": "cp-u3-c2-14",
          "number": 14,
          "governorate": "القليوبية 2024",
          "question": "رتّب تصاعديًا: 8,000 ملليلتر، 9 لترات، 4,200 ملليلتر، 10 لترات",
          "options": [
            "4,200 ملل، 8,000 ملل، 9 لترات، 10 لترات",
            "4,200 ملل، 9 لترات، 8,000 ملل، 10 لترات",
            "10 لترات، 9 لترات، 8,000 ملل، 4,200 ملل",
            "8,000 ملل، 4,200 ملل، 9 لترات، 10 لترات"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "بالملل: 4,200 < 8,000 < 9,000 (9 لترات) < 10,000 (10 لترات)."
        },
        {
          "id": "cp-u3-c2-15",
          "number": 15,
          "question": "بطيخة كتلتها 11 كجم وبرتقالة كتلتها 250 جم. الفرق بين الكتلتين بالجرام = ..... ",
          "options": [
            "10,750 جم",
            "1,075 جم",
            "11,250 جم",
            "10,250 جم"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "11 كجم = 11,000 جم؛ 11,000 − 250 = 10,750 جم."
        }
      ]
    },
{
      "id": "cp-u4-concept-1",
      "title": "تقييم المفهوم (المساحة والمحيط)",
      "subtitle": "الدروس 1 إلى 4: المحيط والمساحة والأبعاد المجهولة والأشكال المركبة",
      "timeLimitMinutes": 15,
      "totalPoints": 15,
      "questions": [
        {
          "id": "cp-u4-c1-1",
          "number": 1,
          "governorate": "القاهرة 2026",
          "question": "مربع محيطه 36 سم، فإن طول ضلعه = ..... سم",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "36 ÷ 4 = 9 سم."
        },
        {
          "id": "cp-u4-c1-2",
          "number": 2,
          "governorate": "قنا 2026",
          "question": "مستطيل طوله L وعرضه W، فإن محيطه = ..... ",
          "options": [
            "L + W",
            "L × W",
            "(L + W) × 2",
            "(L × 2) + W"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "المحيط = (L + W) × 2."
        },
        {
          "id": "cp-u4-c1-3",
          "number": 3,
          "governorate": "القاهرة 2026",
          "question": "مستطيل طوله 7 سم وعرضه 5 سم، فإن محيطه = ..... سم",
          "options": [
            "12",
            "24",
            "35",
            "70"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "2 × (7 + 5) = 24 سم."
        },
        {
          "id": "cp-u4-c1-4",
          "number": 4,
          "governorate": "المنوفية 2026",
          "question": "مربع طول ضلعه 5 سم، فإن محيطه = ..... سم",
          "options": [
            "20",
            "28",
            "30",
            "35"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "5 × 4 = 20 سم."
        },
        {
          "id": "cp-u4-c1-5",
          "number": 5,
          "governorate": "القاهرة 2026",
          "question": "مستطيل طوله 8 سم وعرضه 4 سم، فإن مساحته = ..... سم²",
          "options": [
            "24",
            "28",
            "32",
            "35"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "8 × 4 = 32 سم²."
        },
        {
          "id": "cp-u4-c1-6",
          "number": 6,
          "governorate": "الجيزة 2026",
          "question": "مربع طول ضلعه 7 أمتار، فإن مساحته = ..... م²",
          "options": [
            "10",
            "14",
            "28",
            "49"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "7 × 7 = 49 م²."
        },
        {
          "id": "cp-u4-c1-7",
          "number": 7,
          "governorate": "سوهاج 2026",
          "question": "مربع طول ضلعه 8 سم، فإن مساحته = ..... سم²",
          "options": [
            "16",
            "32",
            "64",
            "36"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "8 × 8 = 64 سم²."
        },
        {
          "id": "cp-u4-c1-8",
          "number": 8,
          "governorate": "الإسماعيلية 2026",
          "question": "مستطيل طوله 7 م وعرضه 5 م، فإن مساحته = ..... م²",
          "options": [
            "12",
            "24",
            "28",
            "35"
          ],
          "correctIndex": 3,
          "points": 1,
          "explanation": "7 × 5 = 35 م²."
        },
        {
          "id": "cp-u4-c1-9",
          "number": 9,
          "governorate": "أسيوط 2026",
          "question": "مستطيل مساحته 54 سم² وطوله 9 سم، فإن عرضه = ..... سم",
          "options": [
            "8",
            "7",
            "6",
            "5"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "54 ÷ 9 = 6 سم."
        },
        {
          "id": "cp-u4-c1-10",
          "number": 10,
          "governorate": "سوهاج 2026",
          "question": "مربع مساحته 100 سم²، فإن طول ضلعه = ..... سم",
          "options": [
            "8",
            "9",
            "10",
            "20"
          ],
          "correctIndex": 2,
          "points": 1,
          "explanation": "10 × 10 = 100."
        },
        {
          "id": "cp-u4-c1-11",
          "number": 11,
          "governorate": "الإسكندرية 2025",
          "question": "مستطيل محيطه 20 سم وعرضه 4 سم، فإن طوله = ..... سم",
          "options": [
            "5",
            "6",
            "9",
            "12"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "10 − 4 = 6 سم."
        },
        {
          "id": "cp-u4-c1-12",
          "number": 12,
          "governorate": "قنا 2026",
          "question": "مربع محيطه 12 سم، فإن مساحته = ..... سم²",
          "options": [
            "3",
            "9",
            "48",
            "144"
          ],
          "correctIndex": 1,
          "points": 1,
          "explanation": "الضلع 3 سم، المساحة 9 سم²."
        },
        {
          "id": "cp-u4-c1-13",
          "number": 13,
          "governorate": "الفيوم 2026",
          "question": "حديقة مربعة محيطها 16 م، فإن طول ضلعها = ..... م",
          "options": [
            "4",
            "8",
            "16",
            "18"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "16 ÷ 4 = 4 م."
        },
        {
          "id": "cp-u4-c1-14",
          "number": 14,
          "governorate": "المنوفية 2026",
          "question": "مستطيل مساحته 36 سم² وعرضه 4 سم، فإن طوله = ..... سم",
          "options": [
            "9",
            "8",
            "7",
            "6"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "36 ÷ 4 = 9 سم."
        },
        {
          "id": "cp-u4-c1-15",
          "number": 15,
          "governorate": "سلاح التلميذ ص 145",
          "question": "شكل مركب من مستطيلين مساحتاهما 21 سم² و10 سم². مساحته = ..... سم²",
          "options": [
            "31",
            "11",
            "210",
            "41"
          ],
          "correctIndex": 0,
          "points": 1,
          "explanation": "21 + 10 = 31 سم²."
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

