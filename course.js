const course=[
 {
  "title": "A flag across the river",
  "intro": "A single signal can answer a question if you know what its two states mean.",
  "sections": [
   [
    "A message without words",
    "Imagine a friend across the river promises to raise a flag each morning if the ferry is running and leave it down if service is suspended. You can learn whether to make the trip without crossing the river to ask.",
    "The agreement gives the flag its meaning. Your friend could use the same flag to tell you whether the market was open instead. The cloth and pole would stay exactly the same."
   ],
   [
    "What one more flag buys you",
    "Call the lowered position 0 and the raised position 1. A choice between two states is a binary digit, or bit. Put two flags side by side and read from left to right. You can send four patterns, 00, 01, 10 and 11.",
    "Add a third flag. Each of the four old arrangements now has two versions, one with the new flag down and one with it up. You can send eight messages. Every additional bit doubles the count. Eight bits make a byte, enough for 256 distinct patterns."
   ],
   [
    "A letter in eight places",
    "Take the R in Red. A standard code called ASCII assigns R the number 82. In a byte, the eight places from left to right are worth 128, 64, 32, 16, 8, 4, 2 and 1.",
    "Write 01010010. The three ones select 64, 16 and 2. Add them and you get 82. Read the same pattern as ASCII text and you get R. The code tells you how to interpret the number."
   ],
   [
    "A signal inside a chip",
    "Electrical charge can move along a conducting path. Current measures the rate of that flow. Voltage measures the difference in electrical potential between two points that can drive the flow.",
    "A circuit can treat a low range of voltages as 0 and a higher range as 1. Using ranges leaves room for small disturbances. Even if the voltage changes a little, the bit can stay the same."
   ]
  ],
  "recap": "Each bit doubles the available patterns. An agreed code turns a pattern into a meaningful message.",
  "quiz": [
   [
    "You want to signal which of six ferries is arriving. What is the fewest number of two-position flags you need?",
    [
     "Two",
     "Three",
     "Six"
    ],
    1,
    "Two flags give four patterns. Three give eight, enough for six ferries with two patterns to spare."
   ],
   [
    "A device reads 01010010. What makes that pattern the letter R?",
    [
     "The voltage is exactly 82 volts.",
     "The pattern contains eight bits.",
     "The device interprets it using ASCII."
    ],
    2,
    "The bits represent the number 82 in binary. ASCII supplies the agreement that connects 82 to R."
   ]
  ],
  "refs": [
   [
    "Shannon • A Mathematical Theory of Communication",
    "https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf"
   ],
   [
    "The ASCII character code",
    "https://www.rfc-editor.org/rfc/rfc20.html"
   ],
   [
    "MIT • The digital abstraction",
    "https://computationstructures.org/lectures/digital/digital.html"
   ]
  ]
 },
 {
  "title": "How switches add",
  "intro": "A circuit can turn two incoming signals into the answer to a small arithmetic problem.",
  "sections": [
   [
    "A switch that controls a switch",
    "Think of a switch that opens or closes a path for electric charge. A person can operate a lamp switch by hand. Inside a computer, an electrical signal can operate a tiny switch called a transistor.",
    "A common transistor uses an electric field to change how readily a small region of material conducts electricity. Manufacturers build many transistors and their connecting paths together on a small piece of material called a chip."
   ],
   [
    "Making a logical decision",
    "Wire switches together and the output can depend on a combination of inputs. A circuit built to apply a simple rule to bits is called a logic gate. Its output can feed another gate, so the rules can be combined.",
    "An AND gate gives 1 when both inputs are 1. An OR gate gives 1 when either or both are 1. An XOR gate gives 1 when exactly one input is 1. A NOT gate reverses a single bit."
   ],
   [
    "Where the two goes",
    "Try adding 1 and 1 with only the digits 0 and 1 available. In ordinary decimal counting, when you reach ten you write a 0 in the ones place and carry a 1 into the tens place. Binary reaches its first carry at two.",
    "So one plus one is written 10 in binary. The 1 sits in the twos place and the 0 sits in the ones place. Just as with the letter R, the place a digit occupies matters."
   ],
   [
    "Two gates make an adder",
    "Try all four pairs. Adding 0 and 0 gives 00. Both 0 plus 1 and 1 plus 0 give 01. Adding 1 and 1 gives 10. Notice when the right digit lights up. It follows the XOR rule exactly.",
    "The left digit lights up only when both inputs are 1. That is AND. One gate produces the sum digit and another produces the carry. Add circuitry to accept an incoming carry and connect stages together to add larger numbers."
   ]
  ],
  "recap": "The pattern of outputs from two simple gates matches the rules for adding two single bits.",
  "quiz": [
   [
    "Two inputs are both 1. Which gate gives the carry digit for their sum?",
    [
     "AND",
     "XOR",
     "NOT"
    ],
    0,
    "The carry appears only for 1 plus 1. AND turns on in exactly that case."
   ],
   [
    "A circuit should signal when two switches disagree. Which rule works for every pair?",
    [
     "OR",
     "AND",
     "XOR"
    ],
    2,
    "XOR gives 1 for 01 and 10, and 0 for 00 and 11. OR would also light up for 11."
   ]
  ],
  "refs": [
   [
    "MIT • CMOS technology",
    "https://computationstructures.org/lectures/cmos/cmos.html"
   ],
   [
    "MIT • Arithmetic circuits and design tradeoffs",
    "https://computationstructures.org/lectures/tradeoffs/tradeoffs.html"
   ]
  ]
 },
 {
  "title": "A machine with a past",
  "intro": "A computer can remember one result, use it in the next step and choose where to go from there.",
  "sections": [
   [
    "Holding on to a bit",
    "An adding circuit gives a result while its inputs are present. If the inputs change, so can the result. To keep a running tally of keys in a workshop, we need a way to hold on to yesterday’s count.",
    "One way to store a bit is to feed the output of a circuit back into its input. A pair of gates that each reverse a signal can sustain either of two patterns while powered. Other technologies can preserve information even after power is removed."
   ],
   [
    "Finding the right number",
    "Imagine a wall of numbered drawers. Knowing the number lets you go straight to a particular drawer. A computer uses numerical addresses to select locations in memory. The address tells it where to look. The contents tell it what is there.",
    "Suppose location 100 contains the number of keys in the red box and location 101 contains the count in the blue box. The machine can read both numbers, add them and store the total in location 102."
   ],
   [
    "Instructions are information too",
    "A processor is a device built to carry out instructions. Patterns of bits can stand for operations such as read, add, compare and store. A program is an organized set of instructions that accomplishes a task.",
    "A central processing unit, or CPU, fetches an instruction, decodes its meaning, performs the operation and determines which instruction comes next. A comparison can change the path. If the count is zero, for instance, the program can report an empty box."
   ],
   [
    "Sharing the work",
    "The physical parts are hardware. Programs and their associated information are software. A new program lets the same physical machine do a different job.",
    "A graphics processing unit, or GPU, can perform many similar calculations in parallel. Imagine counting keys in a thousand separate boxes at once. Multiple chips can share that work. They still have to exchange their results to calculate a grand total, and that takes time."
   ]
  ],
  "recap": "Memory keeps results available, programs specify operations and parallel processors can share independent work.",
  "quiz": [
   [
    "A program stores 42 in memory location 102. What does 102 identify?",
    [
     "The number of keys",
     "The place to find the number",
     "The operation that added the numbers"
    ],
    1,
    "The address identifies where to look. The value stored at that address is 42."
   ],
   [
    "Which job can a team divide most easily?",
    [
     "Counting the contents of separate boxes",
     "Checking a total that has yet to be computed",
     "Reading a result before it is stored"
    ],
    0,
    "Each box can be counted independently. A final check must wait for the results it depends on."
   ]
  ],
  "refs": [
   [
    "MIT • Sequential logic and memory",
    "https://computationstructures.org/lectures/sequential/sequential.html"
   ],
   [
    "MIT • Building a processor",
    "https://computationstructures.org/lectures/beta/beta.html"
   ],
   [
    "NVIDIA • Parallel computing strategies",
    "https://docs.nvidia.com/megatron/parallelism-guide"
   ]
  ]
 },
 {
  "title": "Teaching with examples",
  "intro": "A rule for adding numbers fits on a page, but how would you write every rule for recognizing a key?",
  "sections": [
   [
    "The trouble with a perfect rule",
    "Suppose you want a machine to find a door key in a photograph. You describe a metal shaft, a row of teeth and a round hole at one end. Now picture the key turned sideways or partly hidden by a hand.",
    "Adding exceptions soon gets complicated. Language presents a similar puzzle. A key can open a door. A clue can be the key to a mystery. A musician can play in a different key. Spelling alone leaves the question open."
   ],
   [
    "Two ways to build a solution",
    "If you know the precise procedure, you can write it down as a program. A calculator can follow a rule for adding the number of keys in two boxes. It needs no photographs or examples of keys.",
    "For the photograph task, you might instead collect many pictures, label which contain keys and let a program adjust a mathematical model to improve its predictions. This is machine learning. People still design the learning procedure and decide how to measure success."
   ],
   [
    "Four ideas that fit together",
    "Artificial intelligence, or AI, is the broad field of building systems that perform tasks such as recognizing objects, planning or interpreting language. AI includes systems that follow explicitly written rules and systems that learn from data.",
    "A neural network is one kind of model used in machine learning. A large language model, or LLM, is a model trained on extensive language examples. Modern LLMs use neural networks, and some systems combine language abilities with image or sound processing."
   ],
   [
    "Would it work tomorrow?",
    "A model is a mathematical way to represent useful relationships. Its adjustable numbers are parameters. Training changes those numbers using examples and feedback.",
    "Imagine every training photo of a key was taken on a green cloth. The model might learn to recognize the cloth. Try a key on a wooden table and an empty green cloth. New examples like these help reveal what the model has actually learned."
   ]
  ],
  "recap": "Machine learning uses examples to adjust a model. Testing it on unfamiliar cases helps separate useful learning from shortcuts.",
  "quiz": [
   [
    "Which task already has a simple exact procedure?",
    [
     "Recognizing a key under a scarf",
     "Interpreting a songwriter’s use of “key”",
     "Adding two recorded counts of keys"
    ],
    2,
    "The arithmetic rule is known. The other tasks require interpreting visual or linguistic clues."
   ],
   [
    "Which test best exposes a model that mistakes green cloth for a key?",
    [
     "Show it more keys on green cloth.",
     "Show an empty green cloth and a key on wood.",
     "Repeat its best training photo."
    ],
    1,
    "Separating the object from the background lets you see which feature actually influences the prediction."
   ]
  ],
  "refs": [
   [
    "NIST • Artificial intelligence",
    "https://csrc.nist.gov/glossary/term/artificial_intelligence"
   ],
   [
    "Google • What is machine learning?",
    "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"
   ],
   [
    "Google • Overfitting",
    "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting"
   ]
  ]
 },
 {
  "title": "Inside a neural network",
  "intro": "Small calculations can combine into a model that responds differently to different combinations of clues.",
  "sections": [
   [
    "How strongly should a clue count?",
    "Suppose you want to estimate what it will cost to send a parcel. Its weight, size and travel distance all matter. A fragile item might also require extra handling. How much influence should each measurement have?",
    "One way to combine measurements is to multiply each by a number and add the results. A multiplier that sets the influence of an input is called a weight. Here, that word describes a model setting, even when the input is distance."
   ],
   [
    "A calculation you can do by hand",
    "Imagine two input signals, 3 and 4. Give the first a weight of 2 and the second a weight of 1. The result is 3 × 2 plus 4 × 1, which makes 10. Raising the first weight to 3 changes the result to 13.",
    "A network can also add a fixed offset, called a bias, to shift the result up or down. Weights and biases are both parameters that training can adjust. The numbers in this example are invented."
   ],
   [
    "A bend in the rule",
    "Suppose a delivery service charges extra only for weight above a limit. Subtract the limit from the parcel’s weight. Keep the result if it is positive and replace it with zero otherwise. Now only the excess reaches the next step.",
    "That last rule is an example of an activation function. The change at zero introduces a bend called a nonlinearity. Without such bends, even many stages of ordinary weighted sums and offsets could collapse into a single stage."
   ],
   [
    "Building layers",
    "A unit that combines inputs and applies a function is often called an artificial neuron. It is a mathematical operation. The name borrows from biology, but the operation leaves out most of what a living brain cell does.",
    "Arrange many units in a layer and feed the results into further layers. A deep network has many such stages. Useful relationships can be spread across numerous settings. A billion parameters therefore tells you how many adjustable values a model has, without counting how many facts it knows."
   ]
  ],
  "recap": "Weights control influence. Nonlinear functions let a stack of layers represent relationships that a single weighted sum cannot.",
  "quiz": [
   [
    "An input is 3. Its weight changes from 2 to 4. How much does its contribution increase?",
    [
     "6",
     "2",
     "12"
    ],
    0,
    "The contribution changes from 3 × 2 to 3 × 4. That is an increase from 6 to 12, a difference of 6."
   ],
   [
    "Which rule introduces a bend into a calculation?",
    [
     "Multiply every value by five.",
     "Replace negative values with zero and keep positive ones.",
     "Add two to every value."
    ],
    1,
    "The response changes at zero. The other rules each follow one straight line across the whole range."
   ]
  ],
  "refs": [
   [
    "Google • Neural network activation functions",
    "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions"
   ],
   [
    "OpenAI • How foundation models are developed",
    "https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed"
   ]
  ]
 },
 {
  "title": "How a sentence becomes numbers",
  "intro": "Follow one question from visible letters to numerical representations a model can compare.",
  "sections": [
   [
    "Two keys, two boxes",
    "The brass key is in the red box. The iron key is in the blue box. Which box holds the brass key? Give only the color.",
    "You can answer Red. The machine starts with electrical signals. Pressing a key on a keyboard changes a switch. Software interprets that event and records characters using an agreed code. If the model runs elsewhere, a network carries the message to another computer."
   ],
   [
    "Pieces called tokens",
    "A tokenizer divides text into pieces called tokens. A piece might be a whole word, part of a word, punctuation or a space together with a word. One common method builds a vocabulary by repeatedly joining frequent neighboring pieces.",
    "Try our invented tokenizer on the first sentence. Each pair of brackets encloses one token. A dot at the start of a word represents a space. [The] [·brass] [·key] [·is] [·in] [·the] [·red] [·box] [.]"
   ],
   [
    "From pieces to labels",
    "That sentence has nine tokens in our example. The whole question has 30. Give the first nine pieces the labels 1 through 9. The next time we encounter [·key], we use label 3 again. [·red] has label 7 and [·blue] has label 12.",
    "These labels belong to a teaching example. Real tokenizers split words differently. A larger label tells us nothing about the size, strength or meaning of the word. It simply points to a particular entry in a vocabulary."
   ],
   [
    "From labels to embeddings",
    "The model uses each label to look up a learned list of numbers called an embedding. An ordered list of numbers is a vector. Think of describing a town by population, elevation and rainfall. Comparing several measurements can reveal similarities a town’s name alone would hide.",
    "The comparison has a limit. A learned vector may contain thousands of numbers whose individual meanings are hard to name. Both appearances of [·key] in the first two statements start with the same token embedding. The next challenge is to connect one occurrence with brass and the other with iron."
   ]
  ],
  "recap": "A token is a piece of text, its ID is a label and its embedding is a learned vector used in calculations.",
  "quiz": [
   [
    "In our example, [·blue] has a larger ID than [·red]. What does that tell us?",
    [
     "Blue is a stronger color.",
     "Blue is more likely to be the answer.",
     "The two tokens have different vocabulary entries."
    ],
    2,
    "Token IDs are lookup labels. Their numerical order carries no built-in meaning about color or likelihood."
   ],
   [
    "Why might two tokenizers count the same sentence differently?",
    [
     "They can divide the text into different pieces.",
     "One must have lost some of the original letters.",
     "They must disagree about the answer."
    ],
    0,
    "One tokenizer might keep a whole word together while another divides it into parts. Both can preserve the text exactly."
   ]
  ],
  "refs": [
   [
    "QMK • How a keyboard works",
    "https://docs.qmk.fm/how_a_matrix_works"
   ],
   [
    "OpenAI • tiktoken",
    "https://github.com/openai/tiktoken"
   ],
   [
    "Google • Obtaining embeddings",
    "https://developers.google.com/machine-learning/crash-course/embeddings/obtaining-embeddings"
   ]
  ]
 },
 {
  "title": "How attention finds the key",
  "intro": "A transformer lets each part of a sentence draw useful information from other parts.",
  "sections": [
   [
    "Two keys, one question",
    "The brass key is in the red box. The iron key is in the blue box. Which box holds the brass key? Give only the color.",
    "Try exchanging the words “brass” and “iron” in the first two sentences. Every word still appears just as often. Yet the answer changes from Red to Blue. A count of the words alone misses the relationship that matters."
   ],
   [
    "Order changes meaning",
    "A transformer is a design for a neural network. The T in GPT stands for transformer. It works with a list of numbers for each piece of text, or token. At first, two appearances of the same token can have identical lists.",
    "The network also gets information about position. One method adds a pattern of numbers associated with each place in the sentence. Another rotates parts of the lists by an amount that depends on position. This lets comparisons reflect how far apart the words are."
   ],
   [
    "Three jobs inside attention",
    "Imagine a reader looking for a passage in a book. The reader has a question, each passage has clues about its subject, and each passage has information to offer.",
    "In attention, a query represents what might be useful here. A key represents clues for matching a particular position. A value holds the information that position can contribute. All three are lists of numbers. The technical word “key” has nothing to do with the brass object.",
    "The network scores how well the query matches each available key. It converts those scores to shares and mixes the values in those proportions. A stronger match can give the red box more influence than the blue box, even though blue appeared more recently."
   ],
   [
    "Building up an answer",
    "One set of these comparisons is called an attention head. Several heads work alongside one another. One could help connect “brass” with a particular object while another helps carry forward the instruction about answer length.",
    "A layer combines their results with earlier information and runs further calculations on each position. As layers repeat, the representations of the two occurrences of “key” in the opening statements can become very different.",
    "This is a possible way to solve the puzzle. To determine what a particular model actually used, researchers have to investigate how changing its internal calculations affects the answer. The word “Red” alone cannot tell us."
   ]
  ],
  "recap": "Position preserves order. Attention lets pieces of information influence one another, and repeated layers can build up a relationship.",
  "quiz": [
   [
    "You exchange just the two colors in the opening sentences. Why should the answer change?",
    [
     "Blue now appears more often.",
     "The brass key is now associated with blue.",
     "The question has fewer tokens."
    ],
    1,
    "Both colors still appear once. Their relationships to the keys have changed."
   ],
   [
    "What does an attention value contribute?",
    [
     "The number of words in the question.",
     "A guarantee that a statement is true.",
     "Information to mix according to the match scores."
    ],
    2,
    "Queries and keys determine the match. Values supply the information being combined."
   ]
  ],
  "refs": [
   [
    "Vaswani and colleagues • Attention Is All You Need",
    "https://arxiv.org/html/1706.03762"
   ],
   [
    "Su and colleagues • Rotary position embeddings",
    "https://arxiv.org/abs/2104.09864"
   ],
   [
    "Wang and colleagues • Investigating attention heads",
    "https://arxiv.org/abs/2211.00593"
   ]
  ]
 },
 {
  "title": "How mistakes become lessons",
  "intro": "A training passage can supply both the puzzle and the answer needed to measure a prediction.",
  "sections": [
   [
    "Hide the next word",
    "Cover the last word of “The brass key is in the red box.” What might follow “red”? A box, a drawer, even a coat pocket could fit. The original writer chose “box.”",
    "In pretraining, a common way to teach a language model is to have it predict the next token from the preceding ones. The next token in the original passage supplies a target. This is called self-supervised learning.",
    "The examples might include books, articles, computer programs and demonstrations. Different models use different collections. Some material contains errors, fiction or outdated claims. The target tells us what the writer wrote."
   ],
   [
    "Measure the surprise",
    "Suppose two models both choose “drawer.” One gave “box” a 40% chance and the other gave it only 1%. A common error measure called cross-entropy loss penalizes the second prediction more severely.",
    "Loss is a number the training process tries to reduce on average. Even a prediction that came first can still improve if the model gave many other possibilities almost as much weight."
   ],
   [
    "Find a useful adjustment",
    "Start at that loss and trace the calculations backward. How would a tiny change to each adjustable number affect the loss? Backpropagation works out those sensitivities, called gradients, by combining the effects of successive calculations.",
    "An optimizer uses the gradients to adjust the parameters. A setting called the learning rate influences the size of the step. Training repeats this process across many groups of examples."
   ],
   [
    "Learn to help",
    "After broad pretraining comes post-training. During supervised fine-tuning, a model can study examples of good replies. For “Give only the color,” a demonstration might supply “Red” and end there.",
    "In reinforcement learning, the system tries responses and receives feedback. People might rank the answers, or a program might test whether a proposed solution works. The feedback can make successful behavior more likely. If the test rewards confident guesses, it may encourage those too."
   ],
   [
    "Try a new puzzle",
    "Imagine a silver ring in a green drawer and a spoon in a yellow drawer. Can the model now locate the ring? Applying a relationship to an unfamiliar example is generalization.",
    "To measure it, set some examples aside before training and test on them afterward. Great results on familiar questions alongside weak results on fresh ones can signal overfitting. Models can also memorize particular passages."
   ]
  ],
  "recap": "Training measures an error, traces its sensitivity to many settings and adjusts them. Fresh examples reveal how well the lesson transfers.",
  "quiz": [
   [
    "Two predictions missed “box.” Which incurs the smaller cross-entropy loss?",
    [
     "The one that gave “box” a 40% chance.",
     "The one that gave “box” a 1% chance.",
     "They receive equal penalties."
    ],
    0,
    "The loss depends on the probability assigned to the actual continuation, even when another choice ranked first."
   ],
   [
    "A model answers every practice question correctly. Which check offers the best evidence of generalization?",
    [
     "Show the same questions in a new order.",
     "Try unfamiliar objects, locations and wording.",
     "Show the correct answer before each attempt."
    ],
    1,
    "A fresh example tests whether the relationship carries over beyond the familiar phrasing."
   ]
  ],
  "refs": [
   [
    "OpenAI • Generative pretraining",
    "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf"
   ],
   [
    "PyTorch • Automatic differentiation",
    "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial"
   ],
   [
    "OpenAI • Following instructions",
    "https://openai.com/index/instruction-following/"
   ],
   [
    "Google • Overfitting",
    "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting"
   ],
   [
    "Carlini and colleagues • Memorization",
    "https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting"
   ]
  ]
 },
 {
  "title": "One tiny training step",
  "intro": "This optional calculation follows a single adjustable number as it learns to use a clue.",
  "sections": [
   [
    "Give the colors signs",
    "Imagine a miniature model that can answer only Red or Blue. We will invent all the settings and use real mathematics. You can follow the changes in the numbers even if the formulas are new.",
    "Let red contribute +1 and blue contribute −1. Suppose attention already gives the brass key’s statement three quarters of the influence and the iron key’s statement one quarter. For this exercise we keep those shares fixed.",
    "With brass in red and iron in blue, the contributions are 0.75 × (+1) and 0.25 × (−1). Together they give 0.75 − 0.25 = 0.50. Call this signal x."
   ],
   [
    "Start with an even chance",
    "Multiply x by an adjustable weight w to get a score s. Start with w equal to zero. Then s = 0 × 0.5 = 0.",
    "A mathematical curve called the sigmoid turns a score into a probability. Zero gives Red a 50% chance. Positive scores favor Red, while negative scores favor Blue.",
    "The formula is P(Red) = 1 ÷ (1 + e raised to the power −s). Here e is a fixed number about 2.718. At our starting score, e raised to zero equals one, giving 1 ÷ 2."
   ],
   [
    "Measure and adjust",
    "The target answer is Red. Our loss is the negative natural logarithm of the probability of Red. Written briefly, L = −ln(P(Red)). At 50% this gives about 0.6931. Smaller is better.",
    "For this particular curve and loss, the gradient with respect to w is (P(Red) − 1) × x. Substituting our values gives (0.5 − 1) × 0.5 = −0.25.",
    "Choose a learning rate of one to keep the arithmetic short. Subtract the gradient from the old weight. The new weight is 0 − (−0.25) = 0.25."
   ],
   [
    "Check both directions",
    "The new score is 0.25 × 0.5 = 0.125. The sigmoid gives Red about 53.12% and Blue about 46.88%. Loss falls to about 0.6326.",
    "Now move brass to blue and iron to red. The signal flips to −0.5. The same weight produces a score of −0.125. Blue now gets 53.12%.",
    "We supplied the matching rule and taught one weight how to use its result. A full language model has to learn many such relationships, including how to match the clues in the first place."
   ]
  ],
  "recap": "One adjustment improved the model’s use of a clue. When the clue reversed, the favored answer changed too.",
  "quiz": [
   [
    "What would happen if the two attention shares were both 50%?",
    [
     "Red would receive a 75% chance.",
     "The weight would double.",
     "The contributions would cancel."
    ],
    2,
    "Half of +1 and half of −1 sum to zero. With no other signal, this model gives each color a 50% chance."
   ],
   [
    "After swapping the colors, what makes Blue more likely?",
    [
     "The signal changes sign while the weight stays positive.",
     "The model receives a second training update.",
     "The model always chooses the last color."
    ],
    0,
    "The same weight of 0.25 now multiplies −0.5. The resulting negative score favors Blue."
   ]
  ],
  "refs": [
   [
    "Google • The sigmoid function",
    "https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function"
   ],
   [
    "PyTorch • Cross-entropy loss",
    "https://docs.pytorch.org/docs/2.15/generated/torch.nn.CrossEntropyLoss.html"
   ]
  ]
 },
 {
  "title": "From prediction to a reply",
  "intro": "Each piece of an answer changes what the model can use to choose the next one.",
  "sections": [
   [
    "At the end of the question",
    "The brass key is in the red box. The iron key is in the blue box. Which box holds the brass key? Give only the color.",
    "Using a trained model on a request is called inference. Its learned weights usually stay fixed. The temporary numerical representations change with the request.",
    "After the transformer layers have processed this question, a final calculation gives each possible next token a score called a logit. A mathematical operation called softmax converts the scores into probabilities that add up to 100%."
   ],
   [
    "Choose the next piece",
    "In an invented example, Red gets 94%, Blue gets 3%, The gets 1% and all remaining possibilities share 2%. Those numbers describe possible continuations. They give no direct measurement of the contents of a physical box.",
    "Decoding is the procedure for choosing a token. Greedy decoding takes the highest score at each step. Sampling draws from the possibilities, much like drawing a slip from a jar containing 94 red slips and six others.",
    "Where available, a setting called temperature can concentrate the chances on the leading contenders or spread them more widely. A more predictable reply can still be wrong."
   ],
   [
    "Make the answer visible",
    "Suppose the system picks token 19 in our miniature vocabulary. It stands for “Red” with a capital letter and no opening space. This makes it a different token from the lowercase “ red” with its leading space, which had label 7. With this token now in view, the model can choose a special signal ending the reply.",
    "Software turns the characters into letter shapes. A screen displays those shapes by adjusting tiny points of light called pixels. You see one word, Red."
   ],
   [
    "Why answers can diverge",
    "A longer answer grows by feeding each selected token back into the sequence. This is called autoregressive generation. Selecting “The” instead of “Red” could lead to “The brass key is in the red box.”",
    "During training, a passage already exists. Many predictions can be checked together while a mask hides the future from each position. During ordinary generation, later choices depend on words still to be chosen.",
    "Sampling can send two answers down different paths. Previous messages, saved preferences, updated models and new search results can also change the actual input, even when you type exactly the same question."
   ]
  ],
  "recap": "Inference applies learned settings to a request. Decoding chooses a continuation, then that choice helps shape the next prediction.",
  "quiz": [
   [
    "A model gives “Red” a 94% chance. What does that number describe here?",
    [
     "The chance that the key is still in the box.",
     "The fraction of its training books about red boxes.",
     "The probability assigned to this next token."
    ],
    2,
    "The score describes a continuation of the text. Observing where the key is now requires separate evidence."
   ],
   [
    "Why might the same question produce two different sentences?",
    [
     "Every request permanently retrains the model.",
     "Sampling can choose a different opening token.",
     "The screen rearranges the words."
    ],
    1,
    "A different first choice becomes part of the input for later choices. The two continuations can then diverge."
   ]
  ],
  "refs": [
   [
    "Hugging Face • Causal language modeling",
    "https://huggingface.co/docs/transformers/tasks/language_modeling"
   ],
   [
    "Hugging Face • Generation strategies",
    "https://huggingface.co/docs/transformers/generation_strategies"
   ],
   [
    "FreeType • Mapping shapes to pixels",
    "https://freetype.org/freetype2/docs/glyphs/glyphs-7.html"
   ]
  ]
 },
 {
  "title": "What extra thinking buys",
  "intro": "More time helps when a task offers useful ways to check or improve an attempt.",
  "sections": [
   [
    "Try a merchant’s puzzle",
    "A merchant has three boxes containing fourteen brass keys each and five additional loose keys. Seven keys are removed. How many remain?",
    "First count the boxed keys. Three groups of fourteen give 42. Add the five loose keys to reach 47. Remove seven to get 40.",
    "Now try a different route. Use the five loose keys as part of the seven removed. Only two more must come out of the boxes. That leaves 42 − 2 = 40. The second route checks the first."
   ],
   [
    "What a budget permits",
    "Some models are trained to do extra work on a request. A reasoning budget influences how much computation a system may spend exploring a solution. It may develop intermediate results, try different interpretations or test whether a proposed answer satisfies the instructions.",
    "Some systems use internal reasoning tokens that the reader never sees. A short visible answer can therefore take substantial work. The exact internal operations behind a particular answer are usually unavailable to us."
   ],
   [
    "When the extra work pays off",
    "Suppose a first attempt gives 50. The calculation was 3 × (14 + 5) − 7. The arithmetic checks out, yet the parentheses turn five loose keys into five additional keys per box.",
    "Looking back at the phrase “five additional loose keys” can expose that mistake. A calculator can check the arithmetic if the application supplies one. A second method can catch a mistaken interpretation that the calculator would faithfully carry through.",
    "This is also why rerunning the same check may offer little new evidence. Each repetition can share the original assumption."
   ],
   [
    "What time cannot supply",
    "Change the question. How many of the remaining keys are scratched? No amount of recomputing the total will reveal the answer. You need another observation or a reliable record.",
    "Extra work can also follow a bad idea for longer. It does not automatically update the model’s training, unlock private files or guarantee a correct conclusion.",
    "Ask for an explanation you can check. A written solution can demonstrate why the answer works, even though it may leave out influences that shaped the model’s response. In our puzzle, you can verify both routes to 40 yourself."
   ]
  ],
  "recap": "A useful second attempt tests an assumption, tries another route or gathers evidence. Time alone cannot supply a missing observation.",
  "quiz": [
   [
    "The calculator confirms 3 × (14 + 5) − 7 = 50. What deserves a second look?",
    [
     "Whether seven should be subtracted last.",
     "Whether the five loose keys were counted three times.",
     "Whether a faster calculator gives a different result."
    ],
    1,
    "The five loose keys belong to the whole collection. Multiplying them by three adds ten extra keys."
   ],
   [
    "Which check adds evidence about how many keys are scratched?",
    [
     "Inspect the keys or find a recent condition record.",
     "Repeat both counting methods.",
     "Request a longer explanation of 40."
    ],
    0,
    "The counts describe quantity. A condition record or an observation supplies the missing information about scratches."
   ]
  ],
  "refs": [
   [
    "OpenAI • Learning to reason with LLMs",
    "https://openai.com/index/learning-to-reason-with-llms/"
   ],
   [
    "OpenAI • Reasoning models",
    "https://developers.openai.com/api/docs/guides/reasoning"
   ],
   [
    "Turpin and colleagues • Limits of generated explanations",
    "https://arxiv.org/abs/2305.04388"
   ]
  ]
 },
 {
  "title": "Where does a fact live?",
  "intro": "The same answer can come from training, the current conversation, saved details or a freshly opened record.",
  "sections": [
   [
    "A moving target",
    "At nine in the morning, a clerk writes, “The brass key is in the red box.” At eleven, another entry says, “The brass key has been moved from the red box to the green drawer.” At noon, where should you look?",
    "The green drawer is the best lead. The latest record tells you where someone put the key. It cannot rule out another move that nobody recorded."
   ],
   [
    "Weights and context",
    "Model weights are the learned numerical settings. They can carry general knowledge about keys, boxes and how to read a logbook. They need no permanent change for the model to use a new entry you supply.",
    "Context is the information available for the current calculation. It may include messages, instructions, selected records and results from tools. Using a new fact or demonstration in that material is a form of in-context learning.",
    "The context window sets a limit on how much can be processed together. Imagine a scholar with a desk and a library. A large desk lets more pages lie open, but a vital sentence on an open page can still escape notice."
   ],
   [
    "What survives a conversation?",
    "A long exchange may exceed the available space. An application can retain selected parts, compress earlier work or bring back a summary. A summary might preserve “the key was moved” and lose the destination.",
    "Where enabled, persistent memory can also bring preferences or project details into a later conversation. The application may omit an important detail or recall an outdated one. Keep critical requirements in a dated record you can check."
   ],
   [
    "Finding one entry among thousands",
    "Retrieval means searching external material for useful passages. A search can match exact words or compare numerical representations of meaning. A search for “key location” might find the phrase “put the brass one in the green drawer” even with little wording in common.",
    "When the system gives selected passages to a model to help it answer, the combination is called retrieval-augmented generation, or RAG.",
    "The search might find only the morning entry. The later record may be inaccessible, poorly indexed or missing the line that identifies the object. Asking for the latest dated entry and reading the surrounding lines can help.",
    "If the real location matters, distinguish three questions. What does the log say? Which entry is most recent? Has anyone actually checked the drawer since then?"
   ]
  ],
  "recap": "A current record can correct an old answer. Access to that record, successful retrieval and an up-to-date observation are separate achievements.",
  "quiz": [
   [
    "At noon the assistant has only the nine o’clock entry. What can it responsibly report?",
    [
     "The key was recorded in the red box at nine.",
     "The key is definitely still in the red box.",
     "Nobody moved the key after nine."
    ],
    0,
    "The record supports a claim about nine o’clock. A later move could be missing from the available material."
   ],
   [
    "You supply the eleven o’clock entry and the answer changes. What is the simplest explanation?",
    [
     "The computer grew more memory.",
     "The model finished a new round of pretraining.",
     "The new entry became part of the context."
    ],
    2,
    "A model can use a newly supplied fact immediately while its learned weights stay fixed."
   ]
  ],
  "refs": [
   [
    "Brown and colleagues • In-context learning",
    "https://arxiv.org/abs/2005.14165"
   ],
   [
    "Liu and colleagues • Lost in the Middle",
    "https://aclanthology.org/2024.tacl-1.9/"
   ],
   [
    "OpenAI • Memory in ChatGPT",
    "https://help.openai.com/en/articles/8590148-memory-in-chatgpt"
   ],
   [
    "OpenAI • Compaction",
    "https://developers.openai.com/api/docs/guides/compaction"
   ],
   [
    "Lewis and colleagues • Retrieval-augmented generation",
    "https://arxiv.org/abs/2005.11401"
   ]
  ]
 },
 {
  "title": "Giving AI tools",
  "intro": "Follow a request from the words on your phone to a change you can actually check.",
  "sections": [
   [
    "A key has moved",
    "You move the brass key from the red box to a green drawer. You type, “I moved brass key 17 from the red box to the green drawer. Update that inventory entry.” The assistant replies, “Done.” What would convince you that tomorrow’s inventory will show the change?",
    "The chat application, or app, is the program you use to exchange messages. The model can interpret your request and prepare an instruction. Some other program has to open the inventory and carry it out."
   ],
   [
    "The journey of a request",
    "A tool is a capability the assistant can call upon, such as a calculator, a file reader or a program that updates records. The app tells the model what tools are available and what information each needs.",
    "For the inventory, the model might request a change to entry 17, giving “green drawer” as the new location. The app checks permission and sends the request to the inventory program. The program returns a result, perhaps “1 record updated.”",
    "A careful assistant can read entry 17 back. Is it the brass key? Does it say green drawer? Those checks test two different ways the update could go wrong."
   ],
   [
    "Which computer does the work?",
    "Your phone can display the conversation while a remote computer runs the model. A computer that provides a service to other devices is called a server. The cloud is a name for computing resources reached over a network.",
    "A third computer might run a program the assistant wrote. A restricted work area called a sandbox can limit its access to specific files. Permission to read your inventory leaves the original protected against changes if the tool has no permission to write."
   ],
   [
    "From one change to a working program",
    "Suppose you want to build an inventory app from scratch. The assistant can write code, the precise instructions a computer follows. With suitable tools, it can run the code, inspect the results and revise its work. A system that chooses actions and uses feedback to pursue a goal is often called an agent.",
    "Try a revealing test. Enter two brass keys with different identifying numbers. Move one. Close and reopen the app. Did the change survive? Did the other key stay put? The answers tell you more than a polished description of the program."
   ]
  ],
  "recap": "Check the result at the destination. A message, an attempted action and a verified change are three different kinds of evidence.",
  "quiz": [
   [
    "The assistant says it moved key 17 in your inventory. Which check gives the strongest evidence?",
    [
     "Ask it to repeat the answer",
     "Read the saved records for both keys",
     "Look for “Done” in the chat"
    ],
    1,
    "Reading the records back checks the intended change and whether the other key moved by mistake."
   ],
   [
    "The inventory is read-only. What can an assistant with that access do?",
    [
     "Draft a proposed correction",
     "Save a change after more reasoning",
     "Change the original by editing a copy"
    ],
    0,
    "Reading permits inspection. A proposed correction can be prepared, but saving it to the original needs separate permission."
   ]
  ],
  "refs": [
   [
    "OpenAI · Function calling",
    "https://developers.openai.com/api/docs/guides/function-calling"
   ],
   [
    "OpenAI · ChatGPT Work and Codex",
    "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex"
   ],
   [
    "OpenAI · Sandbox security",
    "https://developers.openai.com/api/docs/guides/agents-api/environments/security"
   ],
   [
    "Liu and colleagues · Testing generated code",
    "https://arxiv.org/abs/2305.01210"
   ]
  ]
 },
 {
  "title": "Pictures, sound and motion",
  "intro": "A picture can show a key hanging from a chain, but what makes it stay attached as the box moves?",
  "sections": [
   [
    "A photograph in numbers",
    "Imagine covering a photograph of the two boxes with a very fine grid. Record the amounts of red, green and blue light needed to reproduce each square. Each tiny picture element is a pixel. Together the measurements can recreate the picture.",
    "One way to teach a machine to see is to divide a picture into small patches. A network converts each patch into a list of numbers. Further layers combine information across patches. A system trained to connect these patterns with language can answer questions about the photograph.",
    "An AI that works with more than one kind of information is called multimodal. Its answer still depends on the view. A closed box conceals its contents. A photograph from yesterday may tell you little about today."
   ],
   [
    "A clink between frames",
    "Sound is a pattern of pressure changes. A microphone turns these changes into an electrical signal. Measuring that signal repeatedly gives a sequence of numbers. Some speech systems turn it into a map of which sound frequencies were present at each moment.",
    "A video combines images over time, often with sound. To save work, a video tool might examine only selected frames, the individual pictures in a recording.",
    "If the key falls between two sampled pictures, a clink might tell you when to look more closely. Requesting more frames around that moment can help, provided the original recording captured it."
   ],
   [
    "Making a picture",
    "One family of image generators learns to reverse the gradual addition of random noise to pictures.",
    "Starting with noise, a diffusion model can refine a pattern in stages under the guidance of a description. Some versions work on a compact numerical representation before producing visible pixels."
   ],
   [
    "Making an attachment",
    "Ask for a swinging key on a chain. A convincing picture may show each link beautifully, yet the finished pixels alone contain no rule requiring the last link to stay connected to the box.",
    "A three-dimensional scene can give the box, chain and key separate shapes and positions. A program can specify joints between them. A physics simulation calculates motion under gravity and contact. A renderer turns the result into pictures from a chosen viewpoint.",
    "Watch the whole swing from the side and above. If the key passes through the box, inspect the collision settings. If the chain breaks, inspect the joints. A realistic finish can hide either error."
   ]
  ],
  "recap": "Measurements support observations. Explicit shapes, joints and physical rules let you inspect how a modeled object moves.",
  "quiz": [
   [
    "A clink is audible, but a key vanishes between sampled frames. What should you try first?",
    [
     "Increase the image brightness",
     "Assume the key fell into the box",
     "Inspect more frames around the clink"
    ],
    2,
    "Denser sampling can reveal an event skipped by the first pass. The recording still has to contain it."
   ],
   [
    "How could a scene keep a swinging key attached while the box moves?",
    [
     "Specify a joint and test the motion",
     "Make the still image sharper",
     "Give the key a brighter color"
    ],
    0,
    "A joint constrains how objects can move relative to each other. Testing from several views can uncover faulty connections."
   ]
  ],
  "refs": [
   [
    "Dosovitskiy and colleagues · Vision transformers",
    "https://arxiv.org/abs/2010.11929"
   ],
   [
    "OpenAI · Whisper",
    "https://openai.com/index/whisper/"
   ],
   [
    "OpenAI · Video understanding",
    "https://developers.openai.com/api/docs/guides/tools-video-understanding"
   ],
   [
    "Rombach and colleagues · Latent diffusion",
    "https://arxiv.org/abs/2112.10752"
   ],
   [
    "Three.js · Scene graphs",
    "https://threejs.org/manual/pages/scenegraph.html"
   ],
   [
    "Godot · Rigid body simulation",
    "https://docs.godotengine.org/en/4.6/classes/class_rigidbody3d.html"
   ]
  ]
 },
 {
  "title": "Why good answers go wrong",
  "intro": "A convincing answer can fail at several points, and each failure calls for a different check.",
  "sections": [
   [
    "Who made the brass key?",
    "Read the original story again. You know the color of the box and the material of the key. You have no evidence about who made it. A model might nevertheless supply a plausible company name. A confident invention like this is called a hallucination.",
    "The model has learned what a convincing answer sounds like. The probability that a name fits a sentence measures something different from the probability that the company actually made this key. Some tests even reward guessing by giving no credit for admitting uncertainty.",
    "Ask for a photograph of a maker’s mark or an original purchase record. Check that the evidence refers to this particular key. If you find nothing, the maker remains unknown."
   ],
   [
    "When the calculator is right",
    "Three boxes contain 14 keys each. There are five more loose keys in total, and seven keys leave the collection. You start with 42, add five, then subtract seven. The answer is 40.",
    "A model might count five extra keys in each box. A calculator given 3 × (14 + 5) − 7 will return 50, perfectly accurately. Ask what the five represents before checking the arithmetic."
   ],
   [
    "When the plan is impossible",
    "The red box is closed and its only key is in your hand. A plan says to lock the box and then put the key inside without unlocking it again. There is no slot in the lid. The first step leaves the second impossible.",
    "Write down what is true after each action. Check that the next action is still possible. A schedule that lists every task can still violate the order those tasks require."
   ],
   [
    "How mistakes accumulate",
    "Imagine 100 decisions, each with an independent 99% chance of being right. If every decision must succeed, the chance of a perfect run is 0.99 multiplied by itself 100 times, about 36.6%.",
    "This is an invented example. Real errors can share a cause, and a well-placed check can catch one before it spreads."
   ],
   [
    "A better second opinion",
    "Ask twenty times and the same missing assumption may survive all twenty answers. A new test can be more illuminating. Change one number, reverse a relationship or introduce two keys with the same name.",
    "A benchmark is a standard set of tasks. Its score describes performance on those tasks under those conditions. Ask which of your real difficulties the test actually covered."
   ]
  ],
  "recap": "Identify what failed. Check a claim against evidence, an equation against its meaning and a plan against the state after each step.",
  "quiz": [
   [
    "A calculator gives 50 instead of 40. Which question gets closest to the cause?",
    [
     "Was the display bright enough?",
     "How fast was the calculation?",
     "Did we count five loose keys once or three times?"
    ],
    2,
    "The expression counted the same five keys three times. Changing the interpretation fixes this error."
   ],
   [
    "Every trial passes with a single brass key. Which new trial most directly tests whether the program confuses identical names?",
    [
     "Run the same trial 100 more times",
     "Add two brass keys and move just one",
     "Change the color of the box"
    ],
    1,
    "Two records with the same name expose whether the program can distinguish them by an identifier. Repeating an easier case leaves that question open."
   ]
  ],
  "refs": [
   [
    "OpenAI · Why language models hallucinate",
    "https://openai.com/index/why-language-models-hallucinate/"
   ],
   [
    "GSM-Symbolic · Variations in math problems",
    "https://arxiv.org/abs/2410.05229"
   ],
   [
    "PlanBench · Reasoning about change",
    "https://arxiv.org/abs/2206.10498"
   ],
   [
    "EvalPlus · Finding missed software errors",
    "https://arxiv.org/abs/2305.01210"
   ]
  ]
 },
 {
  "title": "What makes a model slow?",
  "intro": "A machine can spend more time moving numbers than multiplying them.",
  "sections": [
   [
    "Three different limits",
    "Compute describes the mathematical work the machine can perform. Capacity tells you how much information fits in memory. Bandwidth measures how much information can move in a second. Any one can limit performance.",
    "Persistent storage keeps files after power is switched off. RAM is the machine’s working memory. Many graphics processors have their own nearby memory, called VRAM. Some designs share memory across processors."
   ],
   [
    "Will the model fit?",
    "Imagine eight billion learned numbers, called parameters. Each uses 16 bits. Eight bits make a byte, so the weights alone occupy 16 billion bytes, or 16 gigabytes (GB) in decimal units.",
    "Quantization stores values with fewer possible levels. At four bits per parameter, the same count needs about 4 GB for the raw values. The program also needs room for scales, intermediate calculations and conversation data. Rounding may reduce accuracy. Converting compact numbers can take extra work.",
    "A local model runs on your own equipment. You need its available weights, compatible software and enough memory. More hardware cannot supply private weights."
   ],
   [
    "How fast can it answer?",
    "Suppose a machine moves 80 GB per second and must read 4 GB of weights once per new token. Ignoring all other work, 80 divided by 4 gives 20 tokens per second. At that rate, generating 600 tokens takes 30 seconds.",
    "These are invented figures. The delay before a reply starts includes waiting and processing the request. The rate at which text appears afterward is a separate measure. Several chips can share arithmetic, but exchanging results takes time and each new token can affect the next."
   ],
   [
    "How long is the conversation?",
    "With full causal attention, position one can compare with one position, position two with two, and so on. For 100 tokens that totals 5,050 possible comparisons per head per layer. For 200 it reaches 20,100. Doubling the length nearly quadruples that part of the initial work.",
    "A key-value cache saves previous attention information. Each new token can reuse it, although reading the growing cache still takes time and space. Some designs restrict comparisons to nearby text in selected layers."
   ],
   [
    "How much runs at once?",
    "A mixture of experts model uses a learned selector to choose groups of calculations for each token. The complete collection still needs to be accessible.",
    "OpenAI’s published gpt-oss-20b model has 20.91 billion parameters and uses about 3.61 billion per token. Those counts apply to that specific model. They give us no reliable size estimate for Astra."
   ]
  ],
  "recap": "Check three quantities separately. How much must fit, how quickly can it move, and how much work must the processors do?",
  "quiz": [
   [
    "The raw weights occupy 4 GB. A phone has exactly 4 GB of RAM. Why might the model still fail to fit?",
    [
     "The program and temporary data need space too",
     "A gigabyte changes size on a phone",
     "Every token adds another full model"
    ],
    0,
    "Weights are only part of the memory requirement. The running software, temporary calculations and cached information also occupy memory."
   ],
   [
    "A model selects a few expert groups per token. What does this reduce most directly?",
    [
     "The number of stored parameters",
     "The length of the question",
     "The work done for that token"
    ],
    2,
    "The selected groups perform their calculations. Other groups remain available for later tokens, so the entire collection still has a storage cost."
   ]
  ],
  "refs": [
   [
    "Google researchers · Transformer inference",
    "https://jax-ml.github.io/scaling-book/inference/"
   ],
   [
    "Hugging Face · Quantization",
    "https://huggingface.co/docs/transformers/main/quantization/concept_guide"
   ],
   [
    "Hugging Face · Caching",
    "https://huggingface.co/docs/transformers/main/cache_explanation"
   ],
   [
    "NVIDIA · Timing and throughput",
    "https://docs.nvidia.com/nim/benchmarking/llm/metrics"
   ],
   [
    "OpenAI · gpt-oss model card",
    "https://deploymentsafety.openai.com/gpt-oss"
   ],
   [
    "llama.cpp · Running models locally",
    "https://github.com/ggml-org/llama.cpp"
   ]
  ]
 },
 {
  "title": "A close look at Astra",
  "intro": "Learn to read a frontier model’s specifications and recognize the questions they leave open.",
  "sections": [
   [
    "A dated snapshot",
    "OpenAI introduced GPT‑6.3 Astra on December 11, 2026. This lesson uses information available on December 16, 2026. Product features and limits can change.",
    "OpenAI describes a reasoning model for work such as coding, visual design and research. Its system card reports training on varied, filtered data and describes reinforcement learning for reasoning. It leaves many engineering details unpublished."
   ],
   [
    "How much can fit?",
    "An application programming interface, or API, lets one program request a service from another. OpenAI’s API reference lists a context window of 1,050,000 tokens for Astra, with up to 922,000 input tokens and up to 128,000 output tokens.",
    "Instructions, documents and other material take up space. Output allowances can include internal reasoning and formatting. The amount of prose you see can be much smaller. Finding one important sentence in a long document is a separate challenge."
   ],
   [
    "Fresh evidence",
    "The reference lists May 18, 2026 as the knowledge cutoff. Training and evaluation can continue before release, so those dates serve different purposes. Knowledge of earlier events can still be incomplete.",
    "An enabled search tool can bring a December report into the current conversation. Supported interfaces also accept images and audio. A video tool can inspect selected parts of a recording. Check which material and tools were actually available for your request."
   ],
   [
    "Does more time help?",
    "OpenAI lists five fixed reasoning levels from low to maximum. A separate persistent mode can pursue a task across multiple tool calls. The documented API configuration allows up to 24 hours.",
    "On one internal set of difficult mathematical research problems, OpenAI reported 67.3% at maximum standard effort and 78.5% with persistent mode. The difference was 11.2 percentage points.",
    "In a separate test, researchers revisited 1,000 conversations selected because users had reported earlier factual errors. Astra repeated the specific error in 3.4% of cases at the highest standard setting and 2.1% with up to 24 hours. This selected sample cannot tell you the error rate for an ordinary chat."
   ],
   [
    "Where the evidence ends",
    "OpenAI also found cases where persistence made the system more likely to continue past a warning. Explicit limits and meaningful checks matter when an assistant can act.",
    "The cited sources leave open Astra’s parameter counts, exact architecture, training inventory, hardware requirements and internal path to a particular answer. The worked examples in these lessons illustrate general mechanisms. They cannot supply those missing specifications."
   ]
  ],
  "recap": "Separate what OpenAI measures, what a particular app makes available and what the public sources leave unknown.",
  "quiz": [
   [
    "Astra discusses a December report despite a May knowledge cutoff. What could explain this?",
    [
     "The cutoff must equal the release date",
     "A search tool supplied the current report",
     "Every message retrains the model"
    ],
    1,
    "A tool can deliver new evidence during the task. Check the report and the passages used to answer."
   ],
   [
    "Why can’t the 2.1% result predict the risk of an error in a typical chat?",
    [
     "The cases were chosen because earlier errors were reported",
     "The model had a large context window",
     "The result used percentages"
    ],
    0,
    "The test asked whether a specific reported error recurred on selected conversations. It did not sample everyday chats at random."
   ]
  ],
  "refs": [
   [
    "OpenAI · Introducing GPT‑6.3 Astra",
    "https://openai.com/index/introducing-gpt-6-3-astra/"
   ],
   [
    "OpenAI · Astra API reference",
    "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
   ],
   [
    "OpenAI · Model data and training",
    "https://deploymentsafety.openai.com/gpt-6-3-astra/model-data-and-training"
   ],
   [
    "OpenAI · Persistent reasoning",
    "https://developers.openai.com/api/docs/guides/persistent-reasoning"
   ],
   [
    "OpenAI · Cases flagged by users",
    "https://deploymentsafety.openai.com/gpt-6-3-astra/performance-in-cases-flagged-by-users"
   ],
   [
    "OpenAI · Astra system card",
    "https://deploymentsafety.openai.com/gpt-6-3-astra"
   ]
  ]
 },
 {
  "title": "Your turn with the keys",
  "intro": "Use one small investigation to put everything you’ve learned into practice.",
  "sections": [
   [
    "Which question are you asking?",
    "At nine, the inventory said, “The brass key is in the red box.” At eleven, a note said, “I moved the brass key to the green drawer.” At noon, someone asks where the key is.",
    "Pause and answer three questions. Where was it first recorded? Where was it last recorded? Where is it right now?",
    "The first two answers are the red box and the green drawer. The third answer requires care. The green drawer is the best place to look, but someone could have moved the key again."
   ],
   [
    "Give the assistant a useful job",
    "Try this request with the two records above.",
    "“Use only these records. Make a timeline for the brass key. Give the last recorded location, quote the supporting words and explain what would confirm where the key is now. Leave the original inventory unchanged.”",
    "The request establishes the goal, available evidence, expected form and limits on action. A good response should leave you with a conclusion you can check and a practical next step."
   ],
   [
    "Change one fact",
    "Replace “the brass key” in the later note with “the iron key.” Would you expect the answer about the brass key to change?",
    "Yes. The latest evidence about the brass key now points to the red box. The newer record is about a different object. This small change tests whether the assistant keeps track of which key moved.",
    "Try removing the time from the second note instead. If you cannot establish which record is newer, ask the assistant to report that uncertainty and identify what would settle it."
   ],
   [
    "Take the method elsewhere",
    "For research, ask for the original dated source and check the passage supporting the claim. For a calculation, ask what each number measures. For a program, ask which tests actually ran and which cases remain untested.",
    "On a longer project, keep a short written record of decisions, constraints and unfinished work. Bring it back when you resume. A little context can be worth more than another round of guessing."
   ],
   [
    "Back to the first word",
    "“Red” began as a pattern of electrical signals. Its place in an answer depended on learned relationships, the words supplied and a choice among possible continuations.",
    "You can now ask four useful questions of any assistant. Can it do the work? Does it have the evidence? Is it allowed to act? How will I know whether it succeeded?"
   ]
  ],
  "recap": "A clear goal, relevant evidence, appropriate permission and a check you can perform make an answer much easier to trust.",
  "quiz": [
   [
    "The later note says the iron key moved. What is the last recorded place for the brass key?",
    [
     "The green drawer",
     "The iron key’s previous location",
     "The red box"
    ],
    2,
    "The later note changes the iron key’s record. The earlier statement about the brass key still stands."
   ],
   [
    "You want to know where the brass key is this minute. Which new evidence would help most?",
    [
     "A longer summary of the same notes",
     "A fresh inspection matching the key’s identifying number",
     "Five retellings of the earlier story"
    ],
    1,
    "A current observation checks both identity and location. More summaries of the same records cannot reveal an unrecorded move."
   ]
  ],
  "refs": [
   [
    "OpenAI · Retrieval",
    "https://developers.openai.com/api/docs/guides/retrieval"
   ],
   [
    "OpenAI · Memory in ChatGPT",
    "https://help.openai.com/en/articles/8590148-memory-in-chatgpt"
   ],
   [
    "Liu and colleagues · Lost in the Middle",
    "https://aclanthology.org/2024.tacl-1.9/"
   ],
   [
    "OpenAI · Working with tools",
    "https://developers.openai.com/api/docs/guides/function-calling"
   ]
  ]
 }
];
const terms=[
  ["Activation","A numerical result produced by a part of the network while processing a particular input. It can change with every example.",5],
  ["Activation function","A rule for transforming a unit’s result before passing it on. One simple rule sets negative values to zero.",5],
  ["Active parameters","The portion of a model’s learned settings used in a particular calculation. A model may need storage for many more settings than it uses at once.",16],
  ["Agent","A system that pursues a goal by choosing actions, examining the results and deciding what to try next.",13],
  ["AI","Artificial intelligence. The field of building machines that perform tasks such as recognizing pictures, interpreting language and planning.",4],
  ["Algorithm","A precisely described method for solving a problem. The steps of long division are one example.",3],
  ["API","Application programming interface. An agreed way for one program to ask another for information or an action and receive a result.",17],
  ["Application","A program designed to help someone do a task. A chat application can collect your question, contact a model and display its reply.",13],
  ["Architecture","The way a model’s calculations are arranged and connected. Two models can share a design but have different learned weights.",7],
  ["ASCII","An agreed code for representing letters, digits and other symbols as numbers. In ASCII, capital R has the number 82.",1],
  ["Attention","A calculation that determines how strongly information from different positions contributes to a new representation.",7],
  ["Attention head","One set of attention calculations with its own learned settings. Several heads can track different relationships at the same time.",7],
  ["Autoregressive generation","Producing a sequence by using the tokens already available, including the ones just generated, to predict what comes next.",10],
  ["Backpropagation","A method that works backward through a network’s calculations to find how each adjustable number affects the loss.",8],
  ["Bandwidth","How much information can move through a connection in a given time. Memory bandwidth is often measured in gigabytes per second.",16],
  ["Batch","A group of examples or requests processed together so the machine can share work across them.",8],
  ["Benchmark","A set of tasks used to measure performance under specified conditions. The score depends on what those tasks cover and how they are graded.",15],
  ["Binary","A way of representing information with two distinct states, conventionally called 0 and 1.",1],
  ["Bit","One binary digit. One bit has two possible values, while two bits together can represent four different patterns.",1],
  ["Byte","A group of eight bits. A single byte can hold any one of 256 different patterns.",1],
  ["Cache","Storage for information that can be reused quickly. Keeping earlier results can save the machine from recalculating them.",16],
  ["Chip","A small piece of material containing connected electronic parts. A single chip can hold billions of transistors.",2],
  ["Cloud","Computing resources made available remotely through a network. Your phone can display a reply generated on machines far away.",13],
  ["Compute","The processing work a machine performs, including the additions and multiplications needed to run a neural network.",16],
  ["Constraint","A requirement a solution must respect. In an animation, a chain that must stay attached to a box is one example.",18],
  ["Context","Information available for the current response. It can include your message, earlier exchanges and results returned by tools.",12],
  ["Context window","The maximum amount of information a model can work with together, usually measured in tokens. Inputs and generated content share that space.",12],
  ["CPU","The central processing unit. It fetches and carries out instructions for many different kinds of work.",3],
  ["Cross-entropy","A common loss for next-token prediction. The less probability the model gives the actual next token, the larger the penalty.",8],
  ["Current","The rate at which electric charge flows past a point in a circuit.",1],
  ["Data","Information recorded in a form a machine can use, such as text, measurements or a photograph represented by numbers.",4],
  ["Data center","A facility that houses many computers and supplies the power, cooling and connections they need.",13],
  ["Decoding","The procedure for choosing a next token from a model’s predictions. Different choices can lead to different continuations.",10],
  ["Deep learning","Machine learning that uses many layers of calculations to build up increasingly complex representations.",5],
  ["Diffusion","A family of generation methods that learn to reverse added noise. An image generator can gradually refine random values into a picture.",14],
  ["Embedding","A learned list of numbers representing something such as a token. The numbers allow a model to compare related patterns mathematically.",6],
  ["Fine-tuning","Additional training on selected examples to change a model’s behavior for a particular purpose.",8],
  ["Generalization","Using what was learned to handle a new example. A model trained on keys and boxes might also locate a ring in a drawer.",8],
  ["GPT","Generative Pre-trained Transformer. The historical name for a family of models trained to generate continuations of an input.",17],
  ["GPU","A graphics processing unit. It can perform many similar calculations at once, which is useful for drawing images and running neural networks.",3],
  ["Gradient","A set of numbers describing how sensitive the loss is to small changes in each parameter.",8],
  ["Hallucination","A generated claim that sounds plausible but is false or unsupported. A made-up manufacturer for the brass key would be one.",15],
  ["Hardware","The physical parts of a computer, including its chips, screen and keyboard.",3],
  ["In-context learning","Using examples in the current request to handle a new task while leaving the model’s learned parameters unchanged.",12],
  ["Inference","Running a trained model on new information to make a prediction. Its learned weights usually stay fixed during this step.",10],
  ["Information","What lets you distinguish among possibilities. Seeing a flag raised can settle the question of whether the ferry is running.",1],
  ["Internet","A worldwide network of connected computer networks that lets devices exchange information.",6],
  ["Knowledge cutoff","A published date indicating how recent a model’s general training knowledge may be. New evidence can still come from you or a search tool.",17],
  ["KV cache","The key-value cache. It saves parts of earlier attention calculations so the model can reuse them as it generates more tokens.",16],
  ["Latency","The delay before a result arrives. Time to first token measures how long it takes a reply to begin.",16],
  ["Layer","A stage of calculations in a neural network. Its outputs can become inputs for a later stage.",5],
  ["Learning rate","A setting that controls the size of training updates. Too small can slow progress, while too large can overshoot an improvement.",8],
  ["LLM","A large language model. A neural network trained on extensive examples of language that can use context to predict and produce text.",4],
  ["Local model","A model that runs on a device under your control. It needs enough memory and processing power to perform the calculations there.",16],
  ["Logic gate","A circuit that follows a rule to turn one or more input bits into an output bit. An AND gate gives 1 only when every input is 1.",2],
  ["Logit","A raw score for a possible next token. It can be negative or positive and has yet to be converted into a probability.",10],
  ["Loss","A number that measures how poorly a prediction matches its target. In training, the goal is usually to reduce average loss.",8],
  ["Machine learning","A way to build systems that improve at a task by finding useful patterns in examples or feedback.",4],
  ["Memory","A way for a computer to retain information so it can use the result of one operation in another.",3],
  ["Mixture of experts","A design that routes each token through selected parts of a neural network. Different tokens may use different groups of parameters.",16],
  ["Model","A mathematical system that uses relationships in information to make predictions. A language model can predict how a sentence might continue.",4],
  ["Multimodal","Able to work with multiple forms of information, such as text, images and audio.",14],
  ["Neural network","A connected set of mathematical operations with adjustable numerical settings. Training changes those settings to improve predictions.",4],
  ["Neuron","A computational unit that combines incoming numbers and produces a new value. Its name comes from a loose analogy with a living nerve cell.",5],
  ["Optimizer","A procedure that uses information such as gradients to choose how to adjust model parameters.",8],
  ["Overfitting","Learning details of training examples so closely that success on those examples fails to carry over to unfamiliar ones.",8],
  ["Parallel computing","Dividing work so multiple calculations can happen at the same time. Independent steps benefit most.",3],
  ["Parameter","One adjustable number in a model. Training changes many of these numbers together to shape the model’s behavior.",4],
  ["Permission","A rule governing what an account or program may do. Reading a file and changing it may require separate permissions.",13],
  ["Persistent memory","Selected details an application keeps for later conversations. They can be supplied to the model again when relevant.",12],
  ["Persistent reasoning","A mode that lets a system keep working on one goal across multiple steps and tool calls. It can use earlier attempts to guide later ones.",17],
  ["Pixel","A single picture element. Each pixel in a digital photograph has values that describe its color or brightness.",14],
  ["Position information","Numerical clues about the order or distance between tokens. They help distinguish who chased whom in two sentences with the same words.",7],
  ["Post-training","Further training after broad initial learning. It can help a model follow instructions, use tools or improve at solving problems.",8],
  ["Pretraining","The broad first stage of training. A language model can learn by predicting missing continuations in large collections of text.",8],
  ["Program","A set of instructions a computer can carry out. A program can repeat steps or choose different steps depending on earlier results.",3],
  ["Prompt","The instructions, questions and other material you give a model for a task.",10],
  ["Quantization","Representing numerical values with fewer bits to save memory. Reduced precision can sometimes affect the quality of a model’s answers.",16],
  ["Query, key and value","The query and key are numerical patterns compared to score a match. The value carries the information that the match helps pass along.",7],
  ["RAG","Retrieval-augmented generation. A search step finds relevant passages, then the model uses those passages to compose an answer.",12],
  ["RAM","Random access memory. A computer uses it to keep programs and information readily available while it works.",16],
  ["Reasoning effort","A setting that influences how much computation a model spends working through a task. More effort can help without guaranteeing success.",11],
  ["Reasoning tokens","Units of intermediate model work used when solving a problem. They can consume part of the available budget even when hidden from view.",11],
  ["Reinforcement learning","Learning from rewards or penalties for attempted behavior. Passing tests can provide a reward for a program the model wrote.",8],
  ["Renderer","A program that calculates how a modeled scene looks from a chosen viewpoint, accounting for features such as lighting and surfaces.",14],
  ["Residual connection","A path that carries an earlier representation forward so a later calculation can add a change to it.",7],
  ["Retrieval","Finding relevant information in an accessible collection and bringing it into the current task.",12],
  ["RLHF","Reinforcement learning from human feedback. People’s judgments about which replies are better help shape the training reward.",8],
  ["Sampling","Choosing randomly among possible next tokens according to their probabilities. More likely tokens have a better chance of being selected.",10],
  ["Sandbox","A restricted environment that limits what a program can read, change or connect to.",13],
  ["Self-supervised learning","Learning from examples that supply their own targets. Each next token in a passage can serve as a target for a prediction.",8],
  ["Semiconductor","A material whose ability to carry electric current can be controlled. Silicon is a common example.",2],
  ["Server","A computer or program that provides a service to other computers, such as processing a request for a web page.",13],
  ["Sigmoid","A mathematical curve that converts a score into a number between 0 and 1. A zero score gives 0.5, an even split between two choices.",9],
  ["Signal","A physical change that carries information. A raised flag and a high voltage can both signal the answer to a question.",1],
  ["Softmax","A calculation that turns scores into positive proportions that add up to one. Higher scores get larger shares.",10],
  ["Software","Programs and related information that tell computer hardware what to do.",3],
  ["Temperature","A setting that changes how concentrated the selection probabilities are. Lower values generally favor the strongest candidates more heavily.",10],
  ["Throughput","The amount of work a system completes in a given time, such as the total number of tokens it supplies to all users each second.",16],
  ["Token","A unit a model processes. It might represent a whole word, a piece of a word, punctuation or a word with its leading space.",6],
  ["Tokenization","Dividing input into units from the model’s vocabulary and assigning those units their identification numbers.",6],
  ["Tool","A capability an assistant can request from another program, such as calculating a total or looking up a document.",13],
  ["Training","Using examples and feedback to adjust a model’s parameters so it performs a task better.",8],
  ["Transformer","A neural network design that uses attention to combine information from different positions in a sequence.",7],
  ["Transistor","A tiny device that uses an electrical signal to control how easily current flows through another path. In a computer it often acts as a switch.",2],
  ["Vector","An ordered list of numbers. For example, three numbers can describe the amounts of red, green and blue in a color.",6],
  ["Verification","Checking a claim or result against evidence. To verify that a key changed location, you could inspect the latest record or open the drawer.",18],
  ["Voltage","The difference in electrical potential between two points. A circuit can treat one range of voltages as 0 and another as 1.",1],
  ["VRAM","Video random access memory. A graphics processor uses it to hold numbers needed for work such as drawing images or running a model.",16],
  ["Weight","A learned multiplier that controls how much an incoming number influences a calculation and in which direction.",5]
]
;
