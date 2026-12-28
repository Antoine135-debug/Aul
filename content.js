/* All of Imprint's lessons live here. See README.md for how to add more.
   lesson: { t: title, d: one-line description, cards: [3], qs: [5] }
   card:   [heading, text, visual]
   visual: ["big", number, caption] | ["flow", [steps]] | ["bars", [[label, value, shown]]] | ["vs", [name, text], [name, text]]
   question (in choices, the FIRST option is the right one; the app shuffles them):
     ["pick",  question, [right, wrong, wrong], why]
     ["fill",  sentence with ___, [right, wrong, wrong], why]
     ["true",  statement, true|false, why]
     ["order", prompt, [items in the right order], why]
     ["match", prompt, [[left, right], ...]]
   Order shown: card, q1, card, q2, card, q3, q4, q5. */
const TOPICS = [
{ id: "space", name: "Space", tag: "Stars, planets and the very long distances between them", c: "#1f2a7a", on: "#ffffff", lessons: [
  { t: "Our neighbourhood", d: "What the solar system is really made of", cards: [
    ["The Sun is nearly everything", "Add up all the planets, moons, asteroids and comets and you still have only a crumb. The Sun holds about 99.8% of the solar system's mass, and its gravity keeps the rest in orbit.", ["bars", [["The Sun", 99.8, "99.8%"], ["Everything else", 0.2, "0.2%"]]]],
    ["Rock inside, giants outside", "Close to the young Sun it was too hot for ice to survive, so small rocky worlds formed. Farther out, ice was plentiful, so planets grew huge and pulled in thick layers of gas.", ["vs", ["Inner planets", "Mercury, Venus, Earth, Mars. Small and rocky."], ["Outer planets", "Jupiter, Saturn, Uranus, Neptune. Vast and gassy or icy."]]],
    ["You see the Sun as it was", "Light is the fastest thing there is, yet space is big enough to make it look slow. Sunlight takes just over eight minutes to reach you, so you always see the Sun slightly in the past.", ["big", "8 min", "for sunlight to reach Earth"]] ],
    qs: [
    ["pick", "Where is almost all of the solar system's mass?", ["In the Sun", "In Jupiter and Saturn", "Spread across the asteroid belt"], "The Sun holds about 99.8% of it. Jupiter has most of what's left."],
    ["pick", "Why are the inner planets rocky?", ["It was too hot there for ice to survive", "The Sun's gravity crushed them flat", "Asteroids stripped away their water"], "Without ice to build with, only rock and metal could clump together."],
    ["fill", "Sunlight reaches Earth after about ___.", ["eight minutes", "one second", "a full day"], "The Sun is about 150 million km away. Light covers that in a little over eight minutes."],
    ["order", "Put these planets in order, starting nearest the Sun.", ["Venus", "Earth", "Mars", "Jupiter"], "Mercury comes before all of these, and Saturn, Uranus and Neptune come after."],
    ["true", "Neptune is one of the small rocky planets.", false, "Neptune is an ice giant, nearly four times as wide as Earth."] ] },
  { t: "Lives of stars", d: "How stars are born, burn and die", cards: [
    ["A star is a balancing act", "Gravity pulls a star inward. Energy from nuclear fusion in its core pushes outward. For as long as the two match, the star shines steadily.", ["vs", ["Gravity", "Squeezes the star in"], ["Fusion", "Pushes back out"]]],
    ["Big stars die young", "A massive star has more fuel, but burns it far faster. The Sun should last about 10 billion years in total. A star 20 times heavier may last only around 10 million.", ["bars", [["Sun-like star", 100, "10 billion yrs"], ["20 times heavier", 0.6, "10 million yrs"]]]],
    ["You are made of old stars", "Stars forge light elements into heavier ones such as carbon and oxygen. When they die they scatter them into space, where they become new stars, planets and people.", ["flow", ["Gas cloud", "Star", "Dying star", "New worlds"]]] ],
    qs: [
    ["pick", "What stops a star collapsing under its own gravity?", ["Energy released by fusion", "Its spin", "The pull of nearby planets"], "Fusion in the core supplies the outward push that balances gravity."],
    ["true", "A heavier star lives longer because it has more fuel.", false, "It has more fuel but burns it so fast that it dies much sooner."],
    ["pick", "Where was the oxygen you breathe first made?", ["Inside stars", "In Earth's oceans", "In the first second of the universe"], "The Big Bang made mostly hydrogen and helium. Stars built oxygen later."],
    ["order", "Put the Sun's life in order.", ["Collapsing gas cloud", "Steady star, as it is today", "Red giant", "White dwarf"], "The Sun is too light to explode. It will swell, shed its outer layers and leave a white dwarf."],
    ["fill", "Stars shine by fusing hydrogen into ___.", ["helium", "iron", "oxygen"], "Hydrogen to helium is the main reaction for most of a star's life."] ] },
  { t: "Black holes", d: "Where gravity wins completely", cards: [
    ["A place, not a hole", "A black hole is a huge amount of mass packed into a tiny space. Around it lies the event horizon, a boundary where even light can't move fast enough to get out.", ["big", "0", "ways back past the event horizon"]],
    ["They don't vacuum up space", "From far away, a black hole pulls just like any object of the same mass. Swap the Sun for a black hole of equal mass and Earth would go dark and cold, but stay in the same orbit.", ["vs", ["The Sun", "Earth orbits once a year"], ["Same-mass black hole", "Earth still orbits once a year"]]],
    ["We find them by their neighbours", "Black holes give off no light, so astronomers look for stars circling something unseen, or for glowing gas that heats up as it spirals in. The first image of one was released in 2019.", ["flow", ["Gas falls in", "It heats up", "It glows", "We see the glow"]]] ],
    qs: [
    ["pick", "What is the event horizon?", ["The boundary light can't escape from", "The solid surface of a black hole", "The first moment of the universe"], "It isn't a surface you could touch, just a point of no return."],
    ["true", "If the Sun became a black hole of the same mass, Earth would be sucked in.", false, "Same mass at the same distance means the same pull. Earth's orbit wouldn't change."],
    ["pick", "How do astronomers usually detect a black hole?", ["By its effect on nearby stars and gas", "By the light from its surface", "By the sound it makes in space"], "The hole itself is dark, but what is around it gives it away."],
    ["fill", "Our own galaxy has a giant black hole at its ___.", ["centre", "outer edge", "north pole"], "It's called Sagittarius A* and has about four million times the Sun's mass."],
    ["match", "Match each term to its meaning.", [["Event horizon", "Point of no return"], ["Supernova", "Exploding star"], ["Galaxy", "Billions of stars held together"]]] ] } ] },

{ id: "mind", name: "The mind", tag: "Why you think, remember and decide the way you do", c: "#ff8fa8", on: "#1a1440", lessons: [
  { t: "Mental shortcuts", d: "The biases that quietly steer you", cards: [
    ["Your brain takes shortcuts", "Weighing every decision carefully would be exhausting. So your mind uses quick rules of thumb called heuristics. They usually work, but they fail in predictable ways.", ["vs", ["Fast thinking", "Automatic, effortless, prone to slips"], ["Slow thinking", "Deliberate, tiring, more careful"]]],
    ["We look for what we already believe", "Confirmation bias is the habit of noticing evidence that agrees with us and brushing off the rest. A good remedy is to ask: what would change my mind?", ["flow", ["Belief", "Notice what agrees", "Ignore what doesn't", "Stronger belief"]]],
    ["The first number sticks", "Anchoring means that the first figure you hear pulls your judgement towards it. A jacket marked down from 200 to 90 feels like a bargain, even if it was never worth 200.", ["bars", [["Original price", 200, "200"], ["Sale price", 90, "90"]]]] ],
    qs: [
    ["pick", "What is a heuristic?", ["A quick mental rule of thumb", "A type of memory loss", "A formal proof"], "Heuristics trade accuracy for speed."],
    ["pick", "Sam reads only reviews praising a phone Sam already wants. Which bias is this?", ["Confirmation bias", "Anchoring", "Hindsight bias"], "Sam is seeking out evidence that agrees with an existing belief."],
    ["fill", "Being swayed by the first number you hear is called ___.", ["anchoring", "priming", "projection"], "Later judgements get stuck near that first anchor."],
    ["true", "Intelligent people are free of cognitive biases.", false, "Everyone uses these shortcuts. Knowing about them helps a little, but slowing down helps more."],
    ["match", "Match the bias to the thought.", [["Confirmation", "This proves I was right"], ["Anchoring", "It was 200, so 90 is cheap"], ["Hindsight", "I knew it all along"]]] ] },
  { t: "How memory works", d: "And how to make things stick", cards: [
    ["Memory has three jobs", "First your brain takes information in, then it stores it, then it finds it again. Forgetting can happen at any of the three, and often you never properly took the thing in.", ["flow", ["Take in", "Store", "Find again"]]],
    ["Remembering rebuilds", "A memory isn't a video. Each time you recall something, your brain pieces it together again, and details can shift. That is why confident witnesses can still be wrong.", ["vs", ["A recording", "Plays back the same each time"], ["A memory", "Is rebuilt, and can change"]]],
    ["Test yourself, then wait", "Two of the best-supported study methods are testing yourself and spacing your practice over days. Rereading feels easier, but it leaves less behind. Imprint's reviews use both.", ["flow", ["Learn", "1 day", "3 days", "1 week"]]] ],
    qs: [
    ["order", "Put the stages of memory in order.", ["Take in", "Store", "Find again"], "Psychologists call these encoding, storage and retrieval."],
    ["true", "A vivid, confident memory must be accurate.", false, "Memories are rebuilt on each recall, so confidence and accuracy can come apart."],
    ["pick", "Which study plan is likely to stick best?", ["Short self-tests over several days", "Rereading the notes five times tonight", "Highlighting every important line"], "Testing and spacing each help, and work well together."],
    ["fill", "Spreading practice out over time is called ___.", ["spacing", "cramming", "chunking"], "A bit of forgetting between sessions makes the next recall more effective."],
    ["pick", "You can't recall the design of a coin you use daily. What's the likeliest reason?", ["You never took in the details", "Your storage is full", "The memory was overwritten by another coin"], "Seeing isn't the same as attending. The details never went in."] ] },
  { t: "Building habits", d: "Why routines run themselves", cards: [
    ["Habits run on cues", "A habit is an action tied to a situation. The cue sets it off, you act, and a reward teaches your brain to do it again next time.", ["flow", ["Cue", "Action", "Reward", "Repeat"]]],
    ["It takes longer than 21 days", "In a well-known 2009 study, a new daily habit took a median of 66 days to feel automatic. The range was wide, from 18 days to a projected 254.", ["bars", [["Fastest", 18, "18 days"], ["Typical", 66, "66 days"], ["Slowest", 254, "254 days"]]]],
    ["Change the room, not the will", "Making a good habit easy beats relying on willpower. Put the book on your pillow. Leave the phone in another room. Small bits of friction change what you do.", ["vs", ["To start a habit", "Make the cue obvious and the action easy"], ["To stop a habit", "Hide the cue and add effort"]]] ],
    qs: [
    ["order", "Put the habit loop in order.", ["Cue", "Action", "Reward"], "The reward makes the cue more powerful next time."],
    ["true", "Research shows that every habit forms in 21 days.", false, "The 2009 study found a median of 66 days, with a very wide range."],
    ["pick", "You want to eat fewer biscuits. Which step uses friction?", ["Put them on a high shelf", "Promise yourself to be stronger", "Buy a nicer biscuit tin"], "A little extra effort interrupts the automatic action."],
    ["fill", "\"After I pour my coffee, I'll read one page.\" Here, the coffee is the ___.", ["cue", "reward", "action"], "Attaching a new habit to an existing one gives it a ready-made cue."],
    ["pick", "In the 2009 study, what did missing a single day do?", ["Made little difference", "Reset progress to zero", "Doubled the time needed"], "One slip didn't noticeably harm the process. Just carry on the next day."] ] } ] },

{ id: "money", name: "Money", tag: "Interest, inflation and risk without the jargon", c: "#ffc933", on: "#1a1440", lessons: [
  { t: "Compound interest", d: "How growth builds on growth", cards: [
    ["Interest on interest", "Simple interest pays you only on what you put in. Compound interest also pays you on the interest you've already earned, so growth speeds up over time.", ["bars", [["Start", 1000, "1,000"], ["10 years at 7%", 1967, "1,967"], ["20 years", 3870, "3,870"], ["30 years", 7612, "7,612"]]]],
    ["The rule of 72", "Want to know how long money takes to double? Divide 72 by the yearly rate. At 6%, that's roughly 12 years. It's an estimate, but a good one for ordinary rates.", ["big", "72 ÷ 6", "about 12 years to double"]],
    ["It works against you, too", "Debt compounds in the same way. A card charging 24% a year would double an unpaid balance in about three years. Costly debt is usually the first thing worth clearing.", ["vs", ["Savings", "Compounding works for you"], ["Debt", "Compounding works for the lender"]]] ],
    qs: [
    ["pick", "What makes compound interest different?", ["You earn interest on past interest", "The rate goes up each year", "It is paid only at the end"], "The rate can stay the same. It's the amount it applies to that grows."],
    ["pick", "Using the rule of 72, how long does money take to double at 8%?", ["About 9 years", "About 8 years", "About 16 years"], "72 divided by 8 is 9."],
    ["true", "Compounding applies to debt as well as savings.", true, "Unpaid interest is added to the balance, then charged interest itself."],
    ["fill", "With compounding, the most powerful ingredient is usually ___.", ["time", "luck", "timing"], "Growth is largest in the later years, so starting early matters a lot."],
    ["pick", "1,000 grows 10% a year. What is it worth after two years?", ["1,210", "1,200", "1,100"], "1,100 after one year, then 10% of 1,100 adds 110."] ] },
  { t: "Inflation", d: "Why money buys less over time", cards: [
    ["Prices drift upwards", "Inflation is a general rise in prices. Your note still says 100, but it buys less than it used to. What matters is purchasing power, not the number printed on it.", ["bars", [["100 today", 100, "buys 100"], ["After 10 years at 3%", 74, "buys 74"], ["After 20 years at 3%", 55, "buys 55"]]]],
    ["What pushes prices up", "Prices tend to rise when people want to buy more than is available, or when it costs more to make things. Expecting higher prices can itself push prices up.", ["vs", ["Demand pull", "Too much spending chases too few goods"], ["Cost push", "Making goods gets more expensive"]]],
    ["Central banks lean against it", "When inflation runs hot, central banks usually raise interest rates. Borrowing costs more, spending cools and price rises tend to slow. Many aim for inflation of about 2% a year.", ["flow", ["Rates rise", "Borrowing falls", "Spending cools", "Inflation eases"]]] ],
    qs: [
    ["fill", "Inflation reduces your money's ___.", ["purchasing power", "serial number", "exchange fee"], "The number stays the same while what it buys shrinks."],
    ["pick", "Oil gets expensive and delivery costs rise, so shops raise prices. What is this?", ["Cost push", "Demand pull", "Deflation"], "Higher costs of production are being passed on."],
    ["order", "Put the usual chain of events in order.", ["Central bank raises rates", "Borrowing falls", "Spending cools", "Inflation eases"], "The full effect often takes a year or more."],
    ["pick", "Your savings earn 2% while inflation is 4%. What happens?", ["You lose purchasing power", "You gain purchasing power", "Nothing changes"], "Your balance grows, but prices grow faster."],
    ["true", "If inflation falls from 6% to 3%, prices are falling.", false, "Prices are still rising, just more slowly. Falling prices are called deflation."] ] },
  { t: "Risk and return", d: "Why you shouldn't bet it all on one thing", cards: [
    ["No reward without risk", "Investors expect to be paid for uncertainty. Safe investments tend to return less. Riskier ones may return more, but may also lose money. A promise of high returns with no risk is a warning sign.", ["vs", ["Lower risk", "Savings, government bonds"], ["Higher risk", "Shares in a single company"]]],
    ["Owning versus lending", "A share is a slice of a company, so you do well if it does well. A bond is a loan, so you get agreed interest and your money back, unless the borrower can't pay.", ["vs", ["Share", "You own part of it"], ["Bond", "You lend to it"]]],
    ["Spread it out", "Diversifying means holding many different investments, so one failure can't sink you. An index fund does this by holding small pieces of a whole market. It can still fall when the whole market falls.", ["flow", ["One company", "Many companies", "Many countries"]]] ],
    qs: [
    ["pick", "Someone guarantees 30% a year with no risk. What should you suspect?", ["A scam", "A government bond", "A normal index fund"], "High guaranteed returns are a classic sign of fraud."],
    ["match", "Match each investment to what it is.", [["Share", "A slice of ownership"], ["Bond", "A loan you make"], ["Index fund", "Small pieces of a market"]]],
    ["true", "Diversifying removes all risk.", false, "It cuts the risk from any single company, but whole markets can still fall."],
    ["fill", "Holding many different investments is called ___.", ["diversification", "speculation", "inflation"], "In plainer words: don't put all your eggs in one basket."],
    ["pick", "Which one is the most diversified?", ["A fund tracking world markets", "Shares in five banks", "Your employer's shares"], "Five banks can all suffer from the same shock at once."] ] } ] },

{ id: "history", name: "World history", tag: "The turning points that made the present", c: "#ff7447", on: "#1a1440", lessons: [
  { t: "The first cities", d: "From wandering bands to city walls", cards: [
    ["Farming changed everything", "For most of our species' history, people hunted and gathered. Then, from about 12,000 years ago, groups in several parts of the world began to grow crops and herd animals.", ["bars", [["Hunting and gathering", 288, "about 288,000 yrs"], ["Farming", 12, "about 12,000 yrs"]]]],
    ["Surplus made cities possible", "Stored grain could feed people who didn't farm. That left room for potters, priests, soldiers and rulers. In Mesopotamia, in today's Iraq, Uruk grew into one of the first great cities.", ["flow", ["Farming", "Surplus", "Specialists", "Cities"]]],
    ["Writing began with accounting", "The earliest Mesopotamian writing, from about 3300 BCE, mostly tracked goods such as grain, beer and livestock. Stories and laws were written down later.", ["big", "3300 BCE", "roughly when writing appears in Mesopotamia"]] ],
    qs: [
    ["true", "People have farmed for most of our species' existence.", false, "Farming covers only about the last 12,000 of roughly 300,000 years."],
    ["order", "Put these developments in order.", ["Farming", "Food surplus", "Specialist jobs", "Large cities"], "Each step made the next one possible, though the real story was slow and uneven."],
    ["pick", "What was the earliest Mesopotamian writing mostly used for?", ["Keeping track of goods", "Recording love poems", "Sending secret messages"], "Many of the oldest tablets are lists and receipts."],
    ["fill", "Uruk was a great early city in ___.", ["Mesopotamia", "Egypt", "Greece"], "It stood near the Euphrates, in what is now southern Iraq."],
    ["pick", "Why did stored grain matter so much?", ["It fed people who didn't farm", "It was easier to cook", "It never spoiled"], "Surplus food frees some people to do other work."] ] },
  { t: "The Silk Roads", d: "Trade that carried far more than silk", cards: [
    ["A web, not a road", "The Silk Roads were a changing network of land and sea routes linking China, India, Persia, Arabia, Africa and Europe. Few merchants went the whole way. Goods passed from hand to hand.", ["flow", ["China", "Central Asia", "Persia", "Mediterranean"]]],
    ["Ideas travelled too", "Buddhism spread from India into China along these routes. Papermaking moved west from China to the Islamic world and later to Europe, where it made books far cheaper.", ["vs", ["Heading west", "Silk, paper, porcelain"], ["Heading east", "Horses, glass, silver"]]],
    ["So did disease", "In the 1340s, plague moved along trade routes into the Middle East and Europe. The Black Death killed something like a third to a half of Europe's people within a few years.", ["bars", [["Europe before", 100, "100%"], ["Europe after, rough estimate", 60, "50 to 67%"]]]] ],
    qs: [
    ["true", "The Silk Road was one long highway that most traders travelled end to end.", false, "It was a network, and goods usually changed hands many times."],
    ["pick", "Which invention spread west from China?", ["Papermaking", "Glassblowing", "The alphabet"], "It reached the Islamic world in about the 8th century, and Europe later."],
    ["fill", "In the 1340s, trade routes also carried the ___.", ["plague", "potato", "printing press"], "Potatoes came from the Americas, and Europe's printing press came a century later."],
    ["match", "Match each item to where it started.", [["Silk", "China"], ["Buddhism", "India"], ["Potato", "South America"]]],
    ["pick", "Why did silk cost so much in Rome?", ["Many middlemen each took a cut", "Romans were banned from buying it", "It was mined from deep underground"], "Distance and a long chain of traders pushed up the price."] ] },
  { t: "The Industrial Revolution", d: "When machines took over", cards: [
    ["It started in Britain", "From the mid-1700s, Britain had coal, capital, markets, and wages high enough to make machines worthwhile. Textile work was among the first to be transformed.", ["flow", ["Spinning machines", "Factories", "Railways"]]],
    ["Steam broke an old limit", "Before steam, work ran on muscle, wind and water. Steam engines turned coal into motion almost anywhere, at any hour. James Watt didn't invent the engine, but he made it far more efficient.", ["vs", ["Before", "Muscle, wind and water"], ["After", "Coal, on demand"]]],
    ["Gains came at a cost", "Living standards eventually rose enormously. But early factory towns were crowded and dirty, and children worked long days. Unions and new laws slowly improved conditions.", ["vs", ["Gained", "Cheaper goods, faster travel, later higher wages"], ["Paid for with", "Child labour, pollution, crowded slums"]]] ],
    qs: [
    ["pick", "Which industry was among the first to be mechanised?", ["Textiles", "Shipbuilding", "Medicine"], "Spinning and weaving machines came early."],
    ["true", "James Watt invented the first steam engine.", false, "Thomas Newcomen's engine came decades earlier. Watt greatly improved on it."],
    ["fill", "Steam engines were mainly powered by ___.", ["coal", "petrol", "electricity"], "Coal was plentiful in Britain and packed with energy."],
    ["order", "Put these in order, earliest first.", ["Newcomen's steam engine", "Watt's improved engine", "First intercity passenger railway", "Electric light bulbs on sale"], "Roughly 1712, the 1770s, 1830 and around 1880."],
    ["pick", "What helped improve factory conditions?", ["Unions and new laws", "Steam engines getting quieter", "The end of the coal trade"], "Britain's Factory Acts, for example, limited children's working hours step by step."] ] } ] },

{ id: "body", name: "The human body", tag: "The machinery that keeps you going", c: "#b3174a", on: "#ffffff", lessons: [
  { t: "Heart and blood", d: "Your delivery network", cards: [
    ["Two pumps in one", "Your heart is really two pumps side by side. The right side sends blood to your lungs to collect oxygen. The left side sends that oxygen-rich blood round the rest of you.", ["flow", ["Body", "Right side", "Lungs", "Left side"]]],
    ["100,000 beats a day", "At a resting rate of about 70 beats a minute, your heart beats around 100,000 times a day. Regular exercise can strengthen it, so it pumps more with each beat and can rest at a slower pace.", ["big", "100,000", "heartbeats in a day, roughly"]],
    ["Blood is never blue", "Red cells carry oxygen using haemoglobin, a protein containing iron. Blood is bright red with oxygen and dark red without. Veins only look blue because of how light passes through skin.", ["vs", ["With oxygen", "Bright red"], ["Without much oxygen", "Dark red"]]] ],
    qs: [
    ["pick", "Where does the right side of the heart send blood?", ["To the lungs", "To the brain", "To the legs"], "There it picks up oxygen and drops off carbon dioxide."],
    ["pick", "Why might an athlete's resting heart rate be low?", ["Each beat pumps more blood", "They have less blood", "Their muscles need no oxygen"], "A stronger pump needs fewer strokes for the same job."],
    ["true", "Blood in your veins is blue.", false, "It's dark red. The blue is an effect of light and skin."],
    ["fill", "Haemoglobin carries oxygen using ___.", ["iron", "calcium", "sugar"], "That's why too little iron can leave you tired."],
    ["order", "Follow the blood, starting as it returns from the body.", ["Right side of heart", "Lungs", "Left side of heart", "Rest of body"], "Then it comes back to the right side and begins again."] ] },
  { t: "Why we sleep", d: "What happens when you switch off", cards: [
    ["Sleep comes in cycles", "Through the night you move between light sleep, deep sleep and REM sleep. One cycle lasts roughly 90 minutes. Deep sleep is concentrated early in the night, and REM late.", ["flow", ["Light", "Deep", "Light", "REM"]]],
    ["The sleeping brain is busy", "During sleep your brain strengthens useful memories. Deep sleep is also when much of the day's growth hormone is released. In REM, vivid dreams come while most of your muscles are switched off.", ["vs", ["Deep sleep", "Hard to wake, body restoration"], ["REM sleep", "Vivid dreams, still muscles"]]],
    ["Light sets your clock", "A small region in your brain keeps a rhythm of about 24 hours, and light resets it. Bright light in the morning helps you wake. Bright light late at night can delay sleep.", ["bars", [["Teenagers need", 9, "8 to 10 hrs"], ["Adults need", 7, "7 hrs or more"]]]] ],
    qs: [
    ["fill", "A sleep cycle lasts roughly ___.", ["90 minutes", "10 minutes", "5 hours"], "Most people go through four to six of them a night."],
    ["pick", "What happens to most of your muscles in REM sleep?", ["They're temporarily switched off", "They grow fastest", "They twitch all the time"], "This probably stops you acting out your dreams."],
    ["pick", "What is the strongest signal for setting your body clock?", ["Light", "Noise", "Hunger"], "Light reaching your eyes keeps the clock in step with the day."],
    ["true", "Your brain shuts down while you sleep.", false, "It stays very active, sorting memories and controlling your body."],
    ["match", "Match each stage to its description.", [["Deep sleep", "Hardest to wake from"], ["REM sleep", "Most vivid dreams"], ["Light sleep", "Easiest to wake from"]]] ] },
  { t: "Your immune system", d: "How you fight off invaders", cards: [
    ["Walls first", "Skin, mucus and stomach acid stop most germs before they get in. If some do, fast-acting cells rush over and attack anything that looks foreign. That causes redness and swelling.", ["flow", ["Barriers", "Fast response", "Targeted response"]]],
    ["Then the specialists", "Over several days, your body finds the cells that match this exact germ and multiplies them. B cells make antibodies, which latch on to the invader. Certain T cells kill infected cells.", ["vs", ["B cells", "Make antibodies"], ["Killer T cells", "Destroy infected cells"]]],
    ["Vaccines are a rehearsal", "Some of those specialists stay on as memory cells. A vaccine shows your body a harmless version or piece of a germ, so you gain memory without having to go through the illness.", ["bars", [["First meeting", 10, "a week or more"], ["Next time", 3, "a few days"]]]] ],
    qs: [
    ["order", "Put your defences in the order a germ meets them.", ["Skin and mucus", "Fast general response", "Targeted antibodies"], "Each layer is slower to act, but more precise."],
    ["pick", "Which cells make antibodies?", ["B cells", "Red blood cells", "Nerve cells"], "Each B cell makes antibodies of one specific shape."],
    ["fill", "Vaccines work by creating immune ___.", ["memory", "barriers", "acid"], "Memory cells let your body respond faster next time."],
    ["true", "Antibiotics cure the common cold.", false, "Colds are caused by viruses. Antibiotics act on bacteria."],
    ["pick", "Why does a cut turn red and swell?", ["Immune cells and fluid rush in", "The skin is dying", "Oxygen is leaking out"], "Swelling is part of the fast response, not a fault in it."] ] } ] },

{ id: "philosophy", name: "Philosophy", tag: "Big questions and better ways to ask them", c: "#7fd8cf", on: "#1a1440", lessons: [
  { t: "Asking like Socrates", d: "The power of a good question", cards: [
    ["Knowing that you don't know", "Socrates lived in Athens in the 5th century BCE and left no writings. In Plato's account, he was wiser than others only because he didn't claim to know what he didn't.", ["big", "0", "books written by Socrates"]],
    ["The Socratic method", "He would ask someone to define an idea such as courage, then test the answer with examples until it cracked. The aim was a better definition, not a win.", ["flow", ["Claim", "Question", "Counterexample", "Better claim"]]],
    ["A dangerous habit", "In 399 BCE an Athenian jury sentenced him to death for impiety and corrupting the young. Plato, his student, went on to teach Aristotle, so one line of teachers shaped centuries of thought.", ["flow", ["Socrates", "Plato", "Aristotle"]]] ],
    qs: [
    ["pick", "How do we know about Socrates' ideas?", ["From others, especially Plato", "From his own diaries", "From carvings on his tomb"], "He wrote nothing that we know of, so we see him through others' eyes."],
    ["pick", "What does the Socratic method rely on?", ["Probing questions", "Long lectures", "Experiments in a lab"], "Questions expose hidden assumptions."],
    ["order", "Put these teachers in order, earliest first.", ["Socrates", "Plato", "Aristotle"], "Each taught the next."],
    ["true", "One solid counterexample can disprove a claim about \"all\" cases.", true, "One black swan is enough to disprove \"all swans are white\"."],
    ["fill", "Socrates thought that wisdom began with admitting your own ___.", ["ignorance", "wealth", "strength"], "You won't look for an answer that you think you already have."] ] },
  { t: "Right and wrong", d: "Three ways to judge an action", cards: [
    ["Look at the results", "Consequentialists judge an action by what it leads to. The best-known kind, utilitarianism, says to do whatever creates the most wellbeing overall. Jeremy Bentham and John Stuart Mill made the case.", ["flow", ["Action", "Outcome", "Total wellbeing"]]],
    ["Look at the rule", "Immanuel Kant argued that some things are wrong whatever the result. Ask if you could want everyone to act on your rule, and never treat people merely as tools.", ["vs", ["Results", "Did it do good?"], ["Duty", "Was it right in itself?"]]],
    ["Look at the person", "Aristotle asked a different question: what would a good person do? Virtues such as courage grow with practice, and often sit between two extremes.", ["flow", ["Cowardice", "Courage", "Recklessness"]]] ],
    qs: [
    ["pick", "\"It helped the most people, so it was right.\" Which view is this?", ["Utilitarianism", "Kant's duty ethics", "Virtue ethics"], "It judges the act by the total good produced."],
    ["pick", "What would Kant ask about telling a lie?", ["Could I want everyone to do this?", "Will anyone find out?", "Does it make me happy?"], "If everyone lied when it suited them, trust would vanish and lies would stop working."],
    ["fill", "For Aristotle, courage sits between cowardice and ___.", ["recklessness", "kindness", "honesty"], "Too little fear can be as much of a fault as too much."],
    ["match", "Match each thinker to a central idea.", [["Mill", "Greatest wellbeing"], ["Kant", "Duty and rules"], ["Aristotle", "Good character"]]],
    ["true", "All moral philosophers agree that only results matter.", false, "That's one view among several, and people still argue about it."] ] },
  { t: "The Stoics", d: "Calm in an unpredictable world", cards: [
    ["Sort what you control", "Stoicism began in Athens around 300 BCE. Its most practical idea is to separate what is up to you, such as your judgements and choices, from what isn't, such as luck and other people.", ["vs", ["Up to you", "Your judgements, choices and effort"], ["Not up to you", "Weather, luck, others' opinions"]]],
    ["Events don't upset us alone", "The Stoic teacher Epictetus said that people are disturbed not by things, but by their judgements about them. Modern cognitive therapy drew on this idea.", ["flow", ["Event", "Judgement", "Feeling"]]],
    ["From slave to emperor", "Epictetus was born into slavery. Marcus Aurelius ruled the Roman Empire. Both practised the same philosophy, and Marcus's private notes survive as the Meditations.", ["vs", ["Epictetus", "Born enslaved, became a teacher"], ["Marcus Aurelius", "Emperor of Rome"]]] ],
    qs: [
    ["pick", "Which of these is \"up to you\", in the Stoic sense?", ["How you respond to criticism", "What critics say", "Whether it rains"], "Others' words are outside your control. Your response isn't."],
    ["order", "Put the Stoic view of emotion in order.", ["Event", "Judgement", "Feeling"], "The middle step is the one you can work on."],
    ["fill", "Marcus Aurelius's private notes are known as the ___.", ["Meditations", "Republic", "Odyssey"], "He probably never meant them to be published."],
    ["true", "Being Stoic means having no feelings at all.", false, "Stoics aimed to avoid destructive passions, and they valued joy and care for others."],
    ["pick", "Which modern practice drew on Stoic ideas?", ["Cognitive therapy", "Surgery", "Weather forecasting"], "It also examines the judgements that lie behind our feelings."] ] } ] },

{ id: "physics", name: "Physics", tag: "The rules behind everything that moves", c: "#ffa02e", on: "#1a1440", lessons: [
  { t: "Newton's laws", d: "Three rules for motion", cards: [
    ["Things keep doing what they're doing", "An object stays still, or keeps moving at a steady speed in a straight line, unless a net force acts on it. A rolling ball stops only because friction acts on it.", ["vs", ["On a carpet", "Friction stops the ball soon"], ["In deep space", "It would coast on and on"]]],
    ["Force, mass, acceleration", "Push harder and things speed up faster. Add mass and the same push does less. Newton's second law puts it in one line: force equals mass times acceleration.", ["big", "F = ma", "Newton's second law"]],
    ["Forces come in pairs", "Push on something and it pushes back on you just as hard. A rocket throws gas down, and the gas pushes the rocket up. It doesn't need air to push against.", ["flow", ["Gas pushed down", "Rocket pushed up"]]] ],
    qs: [
    ["pick", "A puck glides over perfectly frictionless ice. What does it do?", ["Keeps going at the same speed", "Slowly comes to a stop", "Speeds up"], "With no net force, there's no change in motion."],
    ["pick", "Same push, twice the mass. What happens to the acceleration?", ["It halves", "It doubles", "It stays the same"], "Acceleration is force divided by mass."],
    ["true", "A rocket needs air to push against.", false, "It pushes against its own exhaust gas, so it works in empty space."],
    ["fill", "For every action there is an equal and opposite ___.", ["reaction", "friction", "mass"], "That's Newton's third law."],
    ["match", "Match each law to an example.", [["First law", "You lurch forward when a car brakes"], ["Second law", "An empty trolley is easier to speed up"], ["Third law", "A swimmer pushes the wall and glides away"]]] ] },
  { t: "Energy", d: "It moves around but never runs out", cards: [
    ["Energy changes form", "Energy can't be created or destroyed, only moved or transformed. A falling ball swaps height energy for motion energy. The total stays the same.", ["flow", ["Food", "Muscles", "Motion", "Heat"]]],
    ["Why nothing runs forever", "Each time energy is used, some spreads out as heat that is hard to use again. That is why no machine is perfectly efficient and perpetual motion machines don't work.", ["bars", [["LED bulb, light output", 40, "about 40%"], ["Old filament bulb", 5, "about 5%"]]]],
    ["Heat flows one way", "Left alone, heat moves from hot things to cold ones, never the other way. Your coffee cools until it matches the room. A fridge can reverse this, but only by using energy.", ["flow", ["Hot coffee", "Warm coffee", "Room temperature"]]] ],
    qs: [
    ["true", "When a ball stops rolling, its energy is destroyed.", false, "It has turned into heat and a little sound."],
    ["pick", "Why don't perpetual motion machines work?", ["Some useful energy is always lost as heat", "Magnets are too weak", "Gravity switches off at night"], "Without fresh energy coming in, the machine runs down."],
    ["fill", "Left alone, heat flows from hot to ___.", ["cold", "hotter", "bright"], "This one-way flow is tied to the second law of thermodynamics."],
    ["pick", "An old filament bulb turns most of its energy into what?", ["Heat", "Light", "Sound"], "Only around 5% comes out as visible light."],
    ["order", "Follow the energy as you cycle, starting with its original source.", ["Sunlight", "Plants", "Your muscles", "The moving bike"], "Almost all food energy starts out as sunlight."] ] },
  { t: "Relativity", d: "Einstein's strange, tested ideas", cards: [
    ["Light sets the speed limit", "Everyone measures the same speed for light in a vacuum, however they are moving. Einstein took this seriously in 1905, and found that space and time must bend to make it true.", ["big", "300,000 km/s", "the speed of light, roughly"]],
    ["Moving clocks run slow", "The faster something moves relative to you, the slower its clock ticks from your point of view. At everyday speeds the effect is tiny, but precise atomic clocks have measured it on aircraft.", ["bars", [["You, standing still", 10, "10 years"], ["Traveller at 87% of light speed", 5, "5 years"]]]],
    ["Gravity is curved spacetime", "In 1915 Einstein described gravity as the bending of space and time by mass. Clocks run slightly slower in stronger gravity. Satellite navigation has to correct for both effects.", ["flow", ["Mass", "Curved spacetime", "Falling objects"]]] ],
    qs: [
    ["pick", "You race towards a light beam. How fast do you measure it?", ["The usual speed of light", "Faster than usual", "Slower than usual"], "Everyone gets the same answer. That's the surprising part."],
    ["true", "Time dilation has been measured with real clocks.", true, "Atomic clocks flown on aircraft matched the predictions."],
    ["fill", "Einstein described gravity as the curving of ___.", ["spacetime", "light bulbs", "magnetism"], "Mass tells spacetime how to curve, and that shapes how things move."],
    ["pick", "Which everyday technology has to correct for relativity?", ["Satellite navigation", "Microwave ovens", "Bicycles"], "Without corrections, position errors would build up by kilometres a day."],
    ["order", "Put these ideas in order, earliest first.", ["Newton's law of gravity", "Special relativity", "General relativity"], "1687, 1905 and 1915."] ] } ] },

{ id: "art", name: "Art", tag: "How to look, and what artists were up to", c: "#3348e0", on: "#ffffff", lessons: [
  { t: "Learning to look", d: "What to notice in any picture", cards: [
    ["Follow your eye", "Composition is how a picture is arranged. Artists use lines, contrast and empty space to steer where you look first. Next time, notice where your eye lands and ask what led it there.", ["flow", ["First glance", "What leads you", "Where you rest"]]],
    ["Colour has temperature", "Reds, oranges and yellows feel warm and seem to come forward. Blues feel cool and seem to sit back. Opposites on the colour wheel, such as blue and orange, make each other look brighter.", ["vs", ["Warm", "Red, orange, yellow. Seems nearer."], ["Cool", "Blue, blue-green. Seems farther."]]],
    ["Making flat look deep", "In linear perspective, parallel lines meet at a vanishing point. Brunelleschi demonstrated the method in Florence in the early 1400s, and painters soon took it up.", ["big", "1 point", "is enough to create deep space"]] ],
    qs: [
    ["fill", "The arrangement of elements in a picture is its ___.", ["composition", "medium", "provenance"], "Medium is what it's made from. Provenance is who has owned it."],
    ["pick", "Which pair of colours makes each other look most vivid?", ["Blue and orange", "Blue and green", "Red and orange"], "They sit opposite each other on the colour wheel."],
    ["pick", "In linear perspective, where do parallel lines seem to meet?", ["At the vanishing point", "At the picture's corner", "At the light source"], "Think of railway tracks meeting on the horizon."],
    ["true", "Cool colours tend to seem farther away than warm ones.", true, "Painters often use bluish tones for distant hills."],
    ["match", "Match each word to its meaning.", [["Composition", "How it's arranged"], ["Medium", "What it's made with"], ["Contrast", "Difference between light and dark"]]] ] },
  { t: "The Impressionists", d: "The rebels who painted light", cards: [
    ["Rejected by the establishment", "In 1870s Paris, the official Salon preferred polished scenes from history and myth. Monet, Renoir, Degas, Morisot and others put on their own show in 1874 instead.", ["big", "1874", "the first Impressionist exhibition"]],
    ["Named by an insult", "A critic mocked Monet's Impression, Sunrise as looking less finished than wallpaper. The name stuck, and the painters soon used it themselves.", ["vs", ["The Salon", "Smooth finish, grand subjects"], ["Impressionists", "Loose strokes, everyday life"]]],
    ["Paint tubes helped", "Paint in portable metal tubes, sold from the 1840s, made it far easier to work outdoors. Artists could chase changing light on the spot. Monet painted the same haystacks over and over to do so.", ["flow", ["Paint tubes", "Working outdoors", "Changing light"]]] ],
    qs: [
    ["pick", "Why did the Impressionists hold their own exhibition?", ["The Salon didn't favour their style", "They had been banned from Paris", "They wanted to sell paint tubes"], "Going independent let them show work on their own terms."],
    ["true", "The name \"Impressionist\" began as a criticism.", true, "It came from a mocking review of Monet's Impression, Sunrise."],
    ["pick", "What made painting outdoors much easier?", ["Paint in metal tubes", "Electric lamps", "Larger canvases"], "Before that, mixed paint was often carried in pig bladders."],
    ["fill", "Monet painted haystacks many times to capture changing ___.", ["light", "prices", "crops"], "Each canvas shows a different hour, season or kind of weather."],
    ["pick", "Which painting is most typical of Impressionism?", ["A sunny riverside in loose strokes", "A polished scene of Roman gods", "A grid of black lines"], "Everyday scenes, visible brushwork and natural light are the giveaways."] ] },
  { t: "Modern art", d: "Why it stopped looking like things", cards: [
    ["The camera changed the job", "Once photographs could record how things look, painters had more reason to explore what a camera couldn't: feeling, ideas, and seeing from several sides at once.", ["flow", ["Photography", "New questions", "New styles"]]],
    ["Cubism breaks things up", "From about 1907, Picasso and Braque split objects into angular pieces and showed several viewpoints together. African and Iberian sculpture and Cézanne's paintings helped shape it.", ["vs", ["Perspective", "One viewpoint, one moment"], ["Cubism", "Many viewpoints at once"]]],
    ["Is that art?", "In 1917 Marcel Duchamp submitted a urinal, titled Fountain and signed R. Mutt, to an exhibition. It was turned down, but it raised a lasting question: is art about skill, or about the idea?", ["big", "1917", "Duchamp's Fountain"]] ],
    qs: [
    ["pick", "How did photography affect painting?", ["It freed painters to do more than copy", "It ended painting completely", "It made painting cheaper"], "Likeness alone was no longer the painter's special skill."],
    ["fill", "Showing several viewpoints at once is typical of ___.", ["Cubism", "Impressionism", "the Renaissance"], "Picasso and Braque developed it together."],
    ["pick", "What question did Duchamp's Fountain raise?", ["Can an idea make something art?", "How should fountains be built?", "Which colours look best together?"], "He made nothing by hand. Choosing the object was the point."],
    ["order", "Put these in order, earliest first.", ["Linear perspective", "Impressionism", "Cubism", "Duchamp's Fountain"], "Early 1400s, 1870s, about 1907 and 1917."],
    ["true", "Cubism grew only from European traditions.", false, "African sculpture was an important influence on Picasso."] ] } ] },

{ id: "computers", name: "Computers", tag: "What's going on behind the screen", c: "#8ccaff", on: "#1a1440", lessons: [
  { t: "Ones and zeros", d: "How everything becomes numbers", cards: [
    ["Billions of tiny switches", "A computer chip is packed with transistors, which are switches that are either on or off. We write those two states as 1 and 0. Each one is a bit.", ["vs", ["1", "On"], ["0", "Off"]]],
    ["Counting with two digits", "In our usual system, each place is worth ten times the last. In binary, each place is worth double. So 101 means one 4, no 2s and one 1, which makes five.", ["bars", [["1 × 4", 4, "4"], ["0 × 2", 0, "0"], ["1 × 1", 1, "1"]]]],
    ["Eight bits, 256 options", "Eight bits make a byte, enough for 256 different values. Letters, colours and sounds are all stored as numbers. A typical screen colour uses one byte each for red, green and blue.", ["big", "256", "values in one byte"]] ],
    qs: [
    ["fill", "A single 1 or 0 is called a ___.", ["bit", "byte", "pixel"], "The word is short for \"binary digit\"."],
    ["pick", "What is binary 110 in ordinary numbers?", ["6", "3", "110"], "One 4 plus one 2 plus no 1s."],
    ["pick", "Add one more bit. What happens to the number of possible values?", ["It doubles", "It goes up by one", "It goes up by ten"], "Each new bit can pair with every earlier combination as either 0 or 1."],
    ["true", "Computers store letters as numbers.", true, "In the common standards, capital A is number 65."],
    ["order", "Put these in order, smallest first.", ["Bit", "Byte", "Megabyte", "Gigabyte"], "A megabyte is about a million bytes, and a gigabyte about a billion."] ] },
  { t: "How the internet works", d: "From your tap to a web page", cards: [
    ["Data travels in packets", "Files are chopped into small packets, each labelled with a destination. Packets may take different routes, and are put back in order when they arrive. If one gets lost, it can be sent again.", ["flow", ["Split", "Send", "Route", "Reassemble"]]],
    ["Names become numbers", "Every site sits at a numeric address called an IP address. When you type a name, the Domain Name System looks up the number, much like a contacts list.", ["flow", ["You type a name", "DNS finds the number", "Your browser connects"]]],
    ["Mostly cables, not satellites", "Wi-Fi covers only the last few metres. Between continents, nearly all data runs through fibre-optic cables on the sea floor, as pulses of light.", ["bars", [["Undersea cables", 97, "over 95%"], ["Satellites and others", 3, "a few %"]]]] ],
    qs: [
    ["true", "A file always crosses the internet in one single piece.", false, "It's split into packets that are reassembled at the end."],
    ["pick", "What does DNS do?", ["Turns site names into addresses", "Blocks viruses", "Speeds up your screen"], "It lets you remember names, not numbers."],
    ["pick", "How does most data travel between continents?", ["Through undersea cables", "By satellite", "Through phone masts"], "Cables carry far more, and with less delay."],
    ["order", "Put opening a web page in order.", ["Type the name", "DNS finds the address", "The server sends packets", "Your browser draws the page"], "It usually all takes less than a second or two."],
    ["match", "Match each term to its role.", [["Packet", "Small chunk of data"], ["IP address", "Where to send it"], ["Router", "Passes packets along"]]] ] },
  { t: "How AI learns", d: "Patterns from piles of examples", cards: [
    ["Learning from examples", "Traditional software follows rules that people write. In machine learning, a program is shown many examples and adjusts itself until its outputs fit them.", ["vs", ["Traditional", "People write the rules"], ["Machine learning", "Rules emerge from examples"]]],
    ["Guess, check, adjust", "A neural network starts with random settings. It guesses, measures how wrong it was, and nudges its settings to be a little less wrong. Then it repeats, millions of times or more.", ["flow", ["Guess", "Measure error", "Adjust", "Repeat"]]],
    ["Fluent isn't the same as right", "A language model is trained to predict what text comes next. That can produce useful answers, but also false ones that sound sure. And if the examples were biased, the results can be too.", ["vs", ["Good at", "Patterns, drafts, summaries"], ["Check it on", "Facts, sums, sources"]]] ],
    qs: [
    ["pick", "What makes machine learning different from traditional software?", ["It finds patterns from examples", "It needs no electricity", "People write every rule by hand"], "The behaviour comes from data, not hand-written rules."],
    ["order", "Put the training loop in order.", ["Guess", "Measure the error", "Adjust the settings", "Try again"], "Each pass makes the network very slightly better."],
    ["true", "If an AI sounds confident, its answer is correct.", false, "Confident wording comes from its training. Check facts that matter."],
    ["pick", "A hiring AI learns from biased past decisions. What's likely?", ["It repeats the bias", "It corrects the bias by itself", "It refuses to run"], "Models tend to reproduce the patterns in their data."],
    ["fill", "Language models are trained to predict the next piece of ___.", ["text", "weather", "hardware"], "Those pieces are called tokens, and are often parts of words."] ] } ] },

{ id: "earth", name: "Planet Earth", tag: "Moving continents, living forests, changing climate", c: "#1f6b45", on: "#ffffff", lessons: [
  { t: "Moving continents", d: "The ground isn't as still as it seems", cards: [
    ["A cracked shell", "Earth's outer shell is broken into large plates that slide over hotter, slowly flowing rock. They move a few centimetres a year, about as fast as fingernails grow.", ["big", "2 to 5 cm", "a year, for a typical plate"]],
    ["Action at the edges", "Most earthquakes and volcanoes happen where plates meet. Plates can pull apart, collide, or grind past each other. The Himalayas are still rising as India pushes into Asia.", ["vs", ["Colliding", "Mountains and deep trenches"], ["Pulling apart", "New ocean floor"]]],
    ["Once, a single continent", "About 300 million years ago, the land was joined in one supercontinent called Pangaea. It began to break up around 200 million years ago. South America and Africa still look like matching puzzle pieces.", ["flow", ["Pangaea", "Break-up", "Today's continents"]]] ],
    qs: [
    ["pick", "About how fast do plates move?", ["A few centimetres a year", "A few metres a day", "A kilometre a year"], "It's slow, but over millions of years it moves continents."],
    ["pick", "What is pushing the Himalayas up?", ["India colliding with Asia", "Lava piling up", "Wind building up sand"], "The collision began roughly 50 million years ago and goes on today."],
    ["fill", "The ancient supercontinent is called ___.", ["Pangaea", "Atlantis", "Eurasia"], "The name comes from the Greek for \"all the Earth\"."],
    ["true", "Most earthquakes happen near plate boundaries.", true, "The ring around the Pacific is the most active region."],
    ["match", "Match each movement to its result.", [["Colliding", "Mountain ranges"], ["Pulling apart", "New ocean floor"], ["Sliding past", "Sudden earthquakes"]]] ] },
  { t: "Evolution", d: "How life keeps changing", cards: [
    ["Small differences add up", "Individuals vary. Some of those differences are inherited, and some help an individual survive and have young. Helpful traits become more common over generations. That's natural selection.", ["flow", ["Variation", "Survival", "Offspring", "Change"]]],
    ["Nobody is aiming for anything", "Evolution has no goal and no ladder. Mutations happen by chance, and conditions decide which ones spread. A trait that helps in one place may do harm in another.", ["vs", ["By chance", "Which mutations appear"], ["Not by chance", "Which ones spread"]]],
    ["One family tree", "All known life shares the same basic genetic code, which is strong evidence of common ancestry. Humans didn't come from chimpanzees. We share an ancestor that lived around 6 to 7 million years ago.", ["flow", ["Shared ancestor", "Two branches", "Humans and chimps"]]] ],
    qs: [
    ["order", "Put natural selection in order.", ["Individuals vary", "Some survive better", "They have more young", "The trait spreads"], "Repeat this over many generations and populations change."],
    ["true", "Evolution is always working towards more advanced creatures.", false, "It has no goal. Bacteria are doing very well as they are."],
    ["pick", "How are humans related to chimpanzees?", ["We share an ancestor", "We descend from them", "We aren't related"], "The two lines split around 6 to 7 million years ago."],
    ["fill", "New genetic variation first arises through ___.", ["mutation", "exercise", "climate"], "Most mutations do nothing noticeable. A few help or harm."],
    ["pick", "Why can bacteria become resistant to an antibiotic?", ["Resistant ones survive and multiply", "They decide to adapt", "The drug teaches them to"], "That's natural selection, happening fast enough to watch."] ] },
  { t: "The changing climate", d: "What's warming the planet, and how we know", cards: [
    ["A blanket of gas", "Sunlight warms the ground, which gives off heat. Gases such as carbon dioxide absorb some of that heat and keep it in. Without this effect, Earth would average about -18 °C.", ["vs", ["Without greenhouse gases", "About -18 °C on average"], ["With them", "About 15 °C on average"]]],
    ["We've thickened the blanket", "Burning coal, oil and gas adds carbon dioxide faster than nature removes it. Levels have risen by about half since before the industrial era, and the planet has warmed by more than 1 °C.", ["bars", [["CO₂ around 1750", 280, "280 ppm"], ["CO₂ in the mid-2020s", 425, "about 425 ppm"]]]],
    ["Weather is not climate", "Weather is what happens today. Climate is the pattern over decades. One cold week doesn't cancel a warming trend, just as one rainy day doesn't make a desert wet.", ["vs", ["Weather", "Days: what you wear today"], ["Climate", "Decades: what's in your wardrobe"]]] ],
    qs: [
    ["pick", "What do greenhouse gases do?", ["Absorb heat leaving the ground", "Block sunlight coming in", "Make holes in the ozone layer"], "The ozone hole is a separate problem with a different cause."],
    ["pick", "What is the main reason CO₂ has risen since 1750?", ["Burning fossil fuels", "Volcanoes", "More people breathing"], "Volcanoes release only about 1% as much as people do."],
    ["true", "A cold winter proves that the climate isn't warming.", false, "Climate is the long-run average, and single seasons vary a lot."],
    ["fill", "Climate describes weather patterns over ___.", ["decades", "days", "hours"], "Scientists commonly average over 30 years."],
    ["true", "Without any greenhouse effect, Earth would be freezing.", true, "It would average about -18 °C. The problem is the extra we've added."] ] } ] }
];
if (typeof module !== "undefined") module.exports = TOPICS;
