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
    ["match", "Match each term to its meaning.", [["Event horizon", "Point of no return"], ["Supernova", "Exploding star"], ["Galaxy", "Billions of stars held together"]]] ] },
  { t: "Is anyone out there?", d: "The search for life beyond Earth", cards: [
    ["Planets are everywhere", "The first planet found around a Sun-like star was announced in 1995. Astronomers have since confirmed thousands. Many were spotted when a planet crossed its star and dimmed the light a little.", ["flow", ["Steady starlight", "Planet crosses", "Light dips", "Planet found"]]],
    ["Not too hot, not too cold", "The habitable zone is the range of distances where a planet could have liquid water on its surface. Being in it doesn't prove that there is life. Venus and Mars show how much else matters.", ["flow", ["Too hot", "Just right", "Too cold"]]],
    ["The great silence", "Our galaxy has at least 100 billion stars, so where is everybody? This puzzle is called the Fermi paradox. Perhaps life is rare, or too far away, or we simply haven't looked for long.", ["big", "100 billion+", "stars in the Milky Way"]] ],
    qs: [
    ["pick", "How have many distant planets been discovered?", ["By a small dip in their star's light", "By landing probes on them", "By hearing radio messages"], "It's called the transit method."],
    ["true", "Every planet in a habitable zone has life.", false, "It only means that liquid water could exist there. No life beyond Earth has been confirmed."],
    ["fill", "\"Where is everybody?\" is the heart of the Fermi ___.", ["paradox", "equation", "telescope"], "It's named after the physicist Enrico Fermi."],
    ["pick", "What does the habitable zone depend on most?", ["Distance from the star", "The number of moons", "The planet's colour"], "Brighter stars have habitable zones that are farther out."],
    ["match", "Match each world to why it interests scientists.", [["Europa", "Ocean under its ice"], ["Mars", "Signs of ancient rivers"], ["Venus", "Runaway greenhouse heat"]]] ] } ] },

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
    ["pick", "In the 2009 study, what did missing a single day do?", ["Made little difference", "Reset progress to zero", "Doubled the time needed"], "One slip didn't noticeably harm the process. Just carry on the next day."] ] },
  { t: "Understanding emotions", d: "What feelings are for", cards: [
    ["Feelings are signals", "Emotions prepare you to act. Fear readies you to escape, anger to confront, and disgust to avoid something harmful. They aren't always right, but they're rarely pointless.", ["vs", ["Fear says", "Watch out, get safe"], ["Anger says", "This is unfair, act"]]],
    ["Stress speeds you up", "When you sense a threat, adrenaline makes your heart race and your breathing quicken. In short bursts that can help you perform. Without recovery, stress wears you down.", ["flow", ["Threat", "Adrenaline", "Action", "Recovery"]]],
    ["Name it, reframe it", "Putting a feeling into words can take some of the heat out of it. So can reappraisal, which means finding another way to see the event. Bottling feelings up tends to work less well.", ["vs", ["Suppressing", "Hides the feeling, keeps the strain"], ["Reappraising", "Changes how the event looks"]]] ],
    qs: [
    ["pick", "What is fear mainly useful for?", ["Avoiding danger", "Remembering names", "Digesting food"], "It focuses your attention and gets your body ready to move."],
    ["fill", "The hormone that makes your heart race in a fright is ___.", ["adrenaline", "insulin", "melatonin"], "Melatonin is linked to sleep, and insulin to blood sugar."],
    ["pick", "Which one is reappraisal?", ["\"This interview is a chance to practise\"", "\"I'm not nervous at all\"", "\"I won't think about it\""], "It changes the meaning of the event instead of denying the feeling."],
    ["true", "All stress is harmful.", false, "Short bursts can sharpen you. Long stretches without recovery do the damage."],
    ["order", "Put the stress response in order.", ["You sense a threat", "Adrenaline is released", "Your heart speeds up", "Your body calms down"], "The calming-down stage is the one that chronic stress cuts short."] ] } ] },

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
    ["pick", "Which one is the most diversified?", ["A fund tracking world markets", "Shares in five banks", "Your employer's shares"], "Five banks can all suffer from the same shock at once."] ] },
  { t: "Supply and demand", d: "Where prices come from", cards: [
    ["Two sides of a price", "Buyers usually want more of something when it's cheap. Sellers usually offer more when it's expensive. The price tends to settle where the two amounts match.", ["vs", ["Buyers", "Want more as the price falls"], ["Sellers", "Offer more as the price rises"]]],
    ["What a shortage does", "If frost ruins the orange crop, there's less juice to go round. The price rises, some buyers switch to apple, and what's left goes to those willing to pay more.", ["flow", ["Bad harvest", "Less supply", "Higher price", "Fewer buyers"]]],
    ["The cost you don't see", "Choosing one thing means giving up another. Economists call the best option you gave up the opportunity cost. An evening at work costs you an evening with friends.", ["vs", ["You choose", "A paid shift"], ["It costs you", "Your best other evening"]]] ],
    qs: [
    ["pick", "A product gets more popular but supply stays the same. What usually happens?", ["Its price rises", "Its price falls", "It disappears"], "More buyers are competing for the same amount."],
    ["order", "Put these events in order.", ["Frost ruins oranges", "Supply falls", "Juice gets dearer", "Some buyers switch to apple"], "The higher price is what tells people to switch."],
    ["fill", "The best alternative you give up is the ___ cost.", ["opportunity", "hidden", "fixed"], "It applies to time as well as money."],
    ["true", "When prices rise, sellers usually want to offer less.", false, "Higher prices generally make it worth offering more."],
    ["pick", "A government caps rents well below the market price. What do economists commonly expect?", ["A shortage of homes to rent", "Empty homes everywhere", "No change at all"], "More people want them at that price, while fewer are offered. How big the effect is depends on the design."] ] } ] },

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
    ["pick", "What helped improve factory conditions?", ["Unions and new laws", "Steam engines getting quieter", "The end of the coal trade"], "Britain's Factory Acts, for example, limited children's working hours step by step."] ] },
  { t: "The Cold War", d: "Four decades on the brink", cards: [
    ["Allies turned rivals", "After 1945 the United States and the Soviet Union emerged as superpowers with opposing systems. Europe split into two blocs, and Germany into two states.", ["vs", ["United States", "Capitalism, elections, NATO"], ["Soviet Union", "Communism, one party, Warsaw Pact"]]],
    ["Why it stayed cold", "Both sides had enough nuclear weapons to destroy each other, which made direct war too risky. They competed through spies, space and wars in other countries, such as Korea and Vietnam.", ["big", "13 days", "the Cuban Missile Crisis, October 1962"]],
    ["The wall comes down", "The Berlin Wall went up in 1961 to stop East Germans leaving. It opened in November 1989 amid mass protests across the Eastern bloc. The Soviet Union dissolved in December 1991.", ["flow", ["1961 Wall built", "1989 Wall opens", "1991 USSR ends"]]] ],
    qs: [
    ["pick", "Which two superpowers led the Cold War?", ["The US and the Soviet Union", "Britain and Germany", "China and Japan"], "They had been allies against Nazi Germany."],
    ["pick", "Why did they avoid fighting each other directly?", ["Nuclear war could destroy both", "They had no armies", "The UN had banned it"], "The idea is known as mutually assured destruction."],
    ["fill", "The Berlin Wall opened in ___.", ["1989", "1961", "1945"], "It had divided the city for 28 years."],
    ["order", "Put these events in order.", ["Second World War ends", "Berlin Wall is built", "Cuban Missile Crisis", "Soviet Union dissolves"], "1945, 1961, 1962 and 1991."],
    ["true", "Nobody died in fighting during the Cold War.", false, "Millions died in connected wars, including those in Korea, Vietnam and Afghanistan."] ] } ] },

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
    ["pick", "Why does a cut turn red and swell?", ["Immune cells and fluid rush in", "The skin is dying", "Oxygen is leaking out"], "Swelling is part of the fast response, not a fault in it."] ] },
  { t: "Food into fuel", d: "The journey of your lunch", cards: [
    ["It starts in the mouth", "Chewing breaks food up, and saliva starts to digest starch. Muscles then squeeze it down to your stomach, where acid and enzymes get to work on protein.", ["flow", ["Mouth", "Stomach", "Small intestine", "Large intestine"]]],
    ["The small intestine does the most", "Most nutrients are absorbed here. Its lining is covered in tiny folds and finger-like bumps called villi, which give it a huge surface. It's called small only because it's narrow.", ["bars", [["Small intestine", 6, "about 6 m long"], ["Large intestine", 1.5, "about 1.5 m long"]]]],
    ["You have trillions of helpers", "Trillions of bacteria live mostly in your large intestine. They break down fibre that you can't, and make some vitamins. A varied, fibre-rich diet helps to keep them well fed.", ["big", "Trillions", "of microbes in your gut"]] ],
    qs: [
    ["order", "Follow your food in order.", ["Mouth", "Stomach", "Small intestine", "Large intestine"], "The whole trip often takes a day or more."],
    ["pick", "Where are most nutrients absorbed?", ["The small intestine", "The stomach", "The large intestine"], "The villi give it a very large area to absorb through."],
    ["true", "All the bacteria in your gut are harmful.", false, "Most are harmless or helpful, and you'd do worse without them."],
    ["fill", "Tiny finger-like bumps in the small intestine are called ___.", ["villi", "alveoli", "neurons"], "Alveoli are the air sacs in your lungs."],
    ["match", "Match each nutrient to its main job.", [["Protein", "Build and repair"], ["Carbohydrate", "Ready energy"], ["Calcium", "Strong bones"]]] ] } ] },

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
    ["pick", "Which modern practice drew on Stoic ideas?", ["Cognitive therapy", "Surgery", "Weather forecasting"], "It also examines the judgements that lie behind our feelings."] ] },
  { t: "What can we know?", d: "Doubt, evidence and certainty", cards: [
    ["Doubt everything", "In the 1600s, René Descartes tried to doubt all that he could, even his own senses. One thing survived: he was thinking, so he must exist. \"I think, therefore I am.\"", ["flow", ["Doubt everything", "I am doubting", "I am thinking", "I exist"]]],
    ["Reason or experience?", "Rationalists such as Descartes trusted reason as the surest source of knowledge. Empiricists such as John Locke and David Hume said that our ideas come from experience.", ["vs", ["Rationalists", "Start from reason"], ["Empiricists", "Start from the senses"]]],
    ["The turkey's mistake", "A turkey fed every morning expects food tomorrow too, until the holiday arrives. Hume pointed out that past patterns can't strictly prove what comes next. We rely on them anyway.", ["bars", [["Days it was fed", 364, "364"], ["Days it was not", 1, "1"]]]] ],
    qs: [
    ["fill", "\"I think, therefore I ___.\"", ["am", "know", "doubt"], "In Latin, it's cogito, ergo sum."],
    ["pick", "Which claim would an empiricist favour?", ["Knowledge comes from experience", "Knowledge is all inborn", "Nothing exists"], "Locke compared the newborn mind to a blank sheet."],
    ["pick", "What does the turkey story warn about?", ["Past patterns don't guarantee the future", "Farmers can't be trusted", "Birds can't count"], "This is known as the problem of induction."],
    ["match", "Match each thinker to a school.", [["Descartes", "Rationalism"], ["Hume", "Empiricism"], ["Epictetus", "Stoicism"]]],
    ["true", "Descartes ended up doubting that he existed.", false, "His own existence was the one thing he couldn't doubt."] ] } ] },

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
    ["order", "Put these ideas in order, earliest first.", ["Newton's law of gravity", "Special relativity", "General relativity"], "1687, 1905 and 1915."] ] },
  { t: "The quantum world", d: "How very small things behave", cards: [
    ["Energy comes in packets", "At tiny scales, energy isn't smooth. Light is delivered in packets called photons. In an atom, electrons can have only certain energies, like standing on stairs instead of a ramp.", ["vs", ["Everyday world", "A smooth ramp"], ["Quantum world", "Steps, with nothing between"]]],
    ["Wave and particle", "Fire electrons one at a time at two narrow slits. Each lands as a single dot, yet over time the dots build up a wave pattern. They fit neither everyday picture completely.", ["flow", ["Single electrons", "Two slits", "Separate dots", "Wave pattern"]]],
    ["Nature sets a limit", "Heisenberg's uncertainty principle says that you can't pin down both a particle's exact position and its exact momentum. Better instruments won't help. It's built into nature.", ["vs", ["Position sharper", "Momentum fuzzier"], ["Momentum sharper", "Position fuzzier"]]] ],
    qs: [
    ["fill", "A packet of light is called a ___.", ["photon", "proton", "neutron"], "Protons and neutrons are found in the nucleus of an atom."],
    ["pick", "What builds up when many single electrons pass through two slits?", ["A wave pattern", "One bright spot", "Nothing at all"], "Each electron lands in one place, but the overall pattern is wave-like."],
    ["true", "Better instruments will one day beat the uncertainty principle.", false, "The limit is in nature itself, not in the equipment."],
    ["pick", "Which technology depends on quantum physics?", ["Lasers", "Bicycles", "Windmills"], "So do transistors, LEDs and MRI scanners."],
    ["true", "Electrons in an atom can have any energy at all.", false, "Only certain levels are allowed, which is why each element glows in its own colours."] ] } ] },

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
    ["true", "Cubism grew only from European traditions.", false, "African sculpture was an important influence on Picasso."] ] },
  { t: "The Renaissance", d: "When Europe looked at art afresh", cards: [
    ["A rebirth", "Renaissance means rebirth. From the 1300s to the 1500s, first in Italian cities such as Florence, artists and scholars turned back to ancient Greece and Rome for ideas.", ["flow", ["Ancient ideas", "Florence", "The rest of Europe"]]],
    ["Someone had to pay", "Great art was usually ordered by someone. Wealthy families such as the Medici, along with the Church and guilds, paid for it to show their faith, taste and power.", ["vs", ["Patron", "Chooses the subject and pays"], ["Artist", "Runs a workshop and delivers"]]],
    ["Three famous names", "Leonardo softened edges into smoky shadow, a method called sfumato. Michelangelo carved David and painted the Sistine Chapel ceiling. Raphael was admired for calm, balanced scenes.", ["big", "4 years", "to paint the Sistine Chapel ceiling, 1508 to 1512"]] ],
    qs: [
    ["fill", "The word Renaissance means ___.", ["rebirth", "revolution", "religion"], "What was reborn was interest in the ancient world."],
    ["pick", "Who were the Medici?", ["A powerful family that funded art", "A group of rebel painters", "Makers of fine brushes"], "Their fortune came largely from banking in Florence."],
    ["match", "Match each work to its artist.", [["Mona Lisa", "Leonardo"], ["David", "Michelangelo"], ["The School of Athens", "Raphael"]]],
    ["pick", "What is sfumato?", ["Soft, smoky blending of tones", "Painting on wet plaster", "Carving in marble"], "Look at the corners of the Mona Lisa's mouth. Painting on wet plaster is fresco."],
    ["true", "Renaissance artists usually painted whatever they liked, then looked for a buyer.", false, "Major works were mostly commissioned, often with a detailed contract."] ] } ] },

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
    ["fill", "Language models are trained to predict the next piece of ___.", ["text", "weather", "hardware"], "Those pieces are called tokens, and are often parts of words."] ] },
  { t: "Staying safe online", d: "How attacks work, and what stops them", cards: [
    ["Most attacks target people", "Phishing messages pretend to be your bank, your boss or a delivery company. They create urgency so that you click before you think. Slow down, and go to the real site yourself.", ["flow", ["Urgent message", "Fake link", "Stolen password"]]],
    ["Long and different", "Length makes passwords hard to guess, and using each one only once stops one leak opening every door. A password manager remembers them so that you don't have to.", ["vs", ["Weak", "Short and reused everywhere"], ["Strong", "Long, random and unique"]]],
    ["Scrambled in transit", "Encryption scrambles data so that only someone with the right key can read it. The s in https means your link to a site is encrypted. It doesn't mean that the site is honest.", ["flow", ["Your message", "Scrambled", "Unlocked with a key"]]] ],
    qs: [
    ["pick", "\"Your account closes in one hour! Click here.\" What's the safest move?", ["Open the real site yourself", "Click quickly, just in case", "Reply with your password"], "Urgency is a classic phishing trick."],
    ["pick", "Why shouldn't you reuse a password?", ["One leak exposes all your accounts", "Sites don't allow it", "It wears out"], "Attackers try leaked passwords on lots of other sites."],
    ["true", "A site with https is always trustworthy.", false, "It only means that the connection is encrypted. Scam sites can have it too."],
    ["fill", "A code from your phone as well as a password is ___ authentication.", ["two-factor", "double-click", "open-source"], "A thief then needs more than just your password."],
    ["match", "Match each term to its meaning.", [["Phishing", "Tricking you with fake messages"], ["Encryption", "Scrambling data with a key"], ["Malware", "Software meant to harm"]]] ] } ] },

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
    ["true", "Without any greenhouse effect, Earth would be freezing.", true, "It would average about -18 °C. The problem is the extra we've added."] ] },
  { t: "The deep ocean", d: "The biggest habitat on the planet", cards: [
    ["A mostly blue planet", "Ocean covers about 71% of Earth's surface and holds about 97% of its water. Its average depth is around 3.7 km. We have better maps of Mars than of much of the sea floor.", ["bars", [["Ocean", 71, "71%"], ["Land", 29, "29%"]]]],
    ["Light runs out quickly", "Below about 200 metres there's too little sunlight for photosynthesis. Below 1,000 metres it is completely dark, apart from animals that make their own light.", ["flow", ["Sunlit, to 200 m", "Twilight, to 1,000 m", "Total darkness"]]],
    ["Life without the Sun", "In 1977, scientists found crowds of animals around hot springs on the sea floor. Bacteria there live on chemicals, not sunlight, and feed the whole community.", ["vs", ["At the surface", "Food chains start with sunlight"], ["At deep vents", "Food chains start with chemicals"]]] ],
    qs: [
    ["fill", "Ocean covers about ___ of Earth's surface.", ["71%", "50%", "90%"], "It also holds about 97% of all the water on Earth."],
    ["order", "Put these ocean zones in order, from the surface down.", ["Sunlit zone", "Twilight zone", "Midnight zone", "Deep trenches"], "The deepest known point, in the Mariana Trench, is nearly 11 km down."],
    ["pick", "What powers life at deep-sea vents?", ["Chemicals from the vents", "Moonlight", "Warm sunlight"], "Bacteria turn them into food in a process called chemosynthesis."],
    ["true", "Seaweed grows well 2,000 metres down.", false, "It needs sunlight for photosynthesis, and there is none at that depth."],
    ["pick", "Why do many deep-sea animals glow?", ["To find food, mates or safety", "To keep warm", "To help divers see them"], "Making light this way is called bioluminescence."] ] } ] },

{ id: "music", name: "Music", tag: "Why some sounds move you, and how songs are built", c: "#6b2fb3", on: "#ffffff", lessons: [
  { t: "What sound is", d: "From a plucked string to your ear", cards: [
    ["Sound is moving air", "A plucked string shakes back and forth. That squeezes and stretches the air around it, sending a wave to your ear. With no air or other material to travel through, there's no sound.", ["flow", ["String shakes", "Air waves", "Eardrum", "Brain"]]],
    ["Pitch and loudness", "Faster vibrations sound higher. Bigger vibrations sound louder. Pitch is measured in hertz, which means vibrations per second. Many orchestras tune to an A at 440 hertz.", ["vs", ["Pitch", "How fast it vibrates"], ["Loudness", "How strongly it vibrates"]]],
    ["Why a violin isn't a flute", "Play the same note on two instruments and you can still tell them apart. Each adds its own mix of quieter, higher tones called overtones. That gives it its timbre, or tone colour.", ["bars", [["Main note", 100, "loudest"], ["Overtone", 50, "quieter"], ["Overtone", 25, "quieter still"]]]] ],
    qs: [
    ["true", "You could hear an explosion while floating in empty space.", false, "Sound needs something to travel through, and space is almost empty."],
    ["pick", "What makes a note sound higher?", ["Faster vibrations", "Bigger vibrations", "Longer echoes"], "Bigger vibrations make it louder, not higher."],
    ["fill", "The tone colour that sets instruments apart is called ___.", ["timbre", "tempo", "treble"], "It comes largely from the mix of overtones."],
    ["pick", "What happens when you shorten a guitar string by pressing it down?", ["The note gets higher", "The note gets lower", "The note stays the same"], "A shorter string vibrates faster."],
    ["order", "Follow a sound in order.", ["String vibrates", "Air carries a wave", "Eardrum moves", "Brain hears a note"], "Three tiny bones in your ear pass the movement on from the eardrum."] ] },
  { t: "Rhythm, melody, harmony", d: "The three building blocks", cards: [
    ["Rhythm: when", "The beat is the steady pulse that you tap your foot to. Rhythm is the pattern of long and short sounds laid over it. Tempo is how fast the beat goes.", ["flow", ["Beat", "Tempo", "Rhythm"]]],
    ["Melody: the tune", "A melody is a line of notes that you hear as one shape. It's usually the part you hum afterwards. Small steps sound smooth, and big leaps grab attention.", ["vs", ["Small steps", "Smooth and easy to sing"], ["Big leaps", "Dramatic and memorable"]]],
    ["Harmony: together", "Harmony is what you get when notes sound at the same time. Three or more make a chord. In Western music, major chords are often heard as bright and minor ones as sad.", ["vs", ["Major", "Often heard as bright"], ["Minor", "Often heard as sad"]]] ],
    qs: [
    ["fill", "The speed of the beat is called the ___.", ["tempo", "pitch", "chord"], "It's often given in beats per minute."],
    ["pick", "Which part of a song do you usually hum?", ["The melody", "The tempo", "The harmony"], "It's the line your ear follows."],
    ["match", "Match each word to its meaning.", [["Beat", "Steady pulse"], ["Melody", "The tune you hum"], ["Chord", "Notes sounded together"]]],
    ["true", "Everyone in the world hears minor chords as sad.", false, "The link is common in Western music, but depends a lot on what you grew up hearing."],
    ["pick", "A singer adds notes above the tune at the same moment. What have they added?", ["Harmony", "Rhythm", "Tempo"], "Different notes sounding together make harmony."] ] },
  { t: "Where pop came from", d: "Blues, jazz, rock and hip-hop", cards: [
    ["The blues", "The blues grew out of African American communities in the southern US in the late 1800s. It drew on work songs and spirituals, and its shapes run through most popular music since.", ["flow", ["Work songs", "Blues", "Rock and roll"]]],
    ["Jazz makes it up live", "Jazz took shape in New Orleans in the early 1900s. At its heart is improvisation, which means inventing music on the spot over a shared set of chords.", ["vs", ["Agreed", "The chords and the form"], ["Improvised", "The solo on top"]]],
    ["Hip-hop from the Bronx", "In 1970s New York, DJs such as Kool Herc used two copies of a record to stretch out the drum break for dancers. Rapping over those beats grew into a worldwide style.", ["big", "1973", "Kool Herc's party in the Bronx"]] ],
    qs: [
    ["order", "Put these styles in order of when they emerged.", ["Blues", "Jazz", "Rock and roll", "Hip-hop"], "Late 1800s, early 1900s, 1950s and 1970s. The edges are blurry."],
    ["fill", "Inventing music on the spot is called ___.", ["improvisation", "orchestration", "notation"], "It's central to jazz, but found in music all over the world."],
    ["pick", "What did early hip-hop DJs stretch out for dancers?", ["The drum break", "The final chorus", "The guitar solo"], "Switching between two copies of a record kept the break going."],
    ["match", "Match each style to a birthplace.", [["Jazz", "New Orleans"], ["Hip-hop", "The Bronx"], ["Reggae", "Jamaica"]]],
    ["true", "The blues had a big influence on rock and roll.", true, "Early rock and roll borrowed its chord patterns and singing style."] ] } ] },

{ id: "language", name: "Language", tag: "How words work, spread and change", c: "#ffb7a1", on: "#1a1440", lessons: [
  { t: "How we got words", d: "The human talent for talking", cards: [
    ["Endless sentences", "Many animals signal danger or food. Human language goes further. We combine a limited set of words by rules to say things that no one has ever said before.", ["vs", ["Animal calls", "A fairly fixed set of messages"], ["Human language", "Endless new sentences"]]],
    ["Children just pick it up", "Babies start with babble, then reach single words at around one year. No one drills them in grammar. They work out patterns, which is why they say \"goed\" before \"went\".", ["flow", ["Babble", "First words", "Two words", "Sentences"]]],
    ["Signs are languages too", "Sign languages have their own grammar and vocabulary, and arose naturally in deaf communities. They aren't spoken words on the hands. British and American Sign Language are quite different.", ["big", "7,000", "languages alive today, roughly"]] ],
    qs: [
    ["pick", "What makes human language so flexible?", ["Combining words by rules", "Having loud voices", "Knowing every word"], "A limited set of parts gives endless combinations."],
    ["pick", "A child says \"I goed\". What does that show?", ["They've learned a rule", "They're copying adults", "They aren't paying attention"], "Adults don't say it, so the child must be applying the -ed rule."],
    ["true", "There's one sign language used all over the world.", false, "There are well over a hundred, each with its own history."],
    ["order", "Put a child's progress in order.", ["Babbling", "Single words", "Two-word phrases", "Full sentences"], "The timing varies, but the order is similar across languages."],
    ["fill", "The rules for combining words are called ___.", ["grammar", "accent", "spelling"], "Every language has them, including those never written down."] ] },
  { t: "Language families", d: "Why some words look related", cards: [
    ["Cousins on a tree", "Languages change over generations. When speakers split up, one language can become several. Latin turned into Spanish, French, Italian, Portuguese and Romanian, among others.", ["flow", ["Latin", "Local speech", "Spanish, French, Italian"]]],
    ["A shared ancestor", "English, Hindi, Greek, Russian and Persian all belong to the Indo-European family. Their common ancestor was spoken thousands of years ago. Nobody wrote it down, so linguists rebuild it by comparison.", ["vs", ["English", "mother, night"], ["German", "Mutter, Nacht"]]],
    ["English is a mixture", "At its core, English is Germanic. After the Norman conquest of 1066, thousands of French words poured in. That's why the animal is a cow, but the meat is beef.", ["vs", ["From Old English", "cow, pig, sheep"], ["From French", "beef, pork, mutton"]]] ],
    qs: [
    ["pick", "Which language did Spanish and Italian grow from?", ["Latin", "Greek", "German"], "They're called Romance languages, after Rome."],
    ["fill", "Many French words entered English after the year ___.", ["1066", "1492", "1789"], "That was when William of Normandy conquered England."],
    ["true", "English and Hindi are distant relatives.", true, "Both belong to the Indo-European family."],
    ["match", "Match each English word to its German cousin.", [["Water", "Wasser"], ["Night", "Nacht"], ["Book", "Buch"]]],
    ["pick", "How do linguists study a language that was never written down?", ["By comparing its descendants", "By listening to recordings", "By guessing at random"], "Regular patterns between related languages point back to earlier forms."] ] },
  { t: "Words that change", d: "Why language never stands still", cards: [
    ["Meanings drift", "\"Nice\" once meant foolish or ignorant. \"Awful\" could mean full of awe. Words shift a little with each generation, and in time can end up somewhere quite different.", ["flow", ["Foolish", "Fussy", "Precise", "Pleasant"]]],
    ["Words travel", "Languages borrow all the time. English took algebra from Arabic, tsunami from Japanese and chocolate, through Spanish, from Nahuatl in Mexico.", ["vs", ["Algebra", "From Arabic"], ["Tsunami", "From Japanese"]]],
    ["Is it getting worse?", "People have complained about declining language for centuries. Linguists mostly describe how people speak, rather than judge it. Dialects have consistent rules of their own.", ["vs", ["Prescribing", "How you should speak"], ["Describing", "How people do speak"]]] ],
    qs: [
    ["pick", "What did \"nice\" once mean?", ["Foolish", "Beautiful", "New"], "It comes from a Latin word for \"ignorant\"."],
    ["match", "Match each word to the language it came from.", [["Algebra", "Arabic"], ["Tsunami", "Japanese"], ["Chocolate", "Nahuatl"]]],
    ["true", "Dialects are just standard speech with mistakes.", false, "They follow regular rules. The standard form is one variety that gained prestige."],
    ["fill", "Studying how people really speak is called a ___ approach.", ["descriptive", "corrective", "creative"], "Prescriptive rules say how people ought to speak."],
    ["pick", "Which languages change over time?", ["All living languages", "Only unwritten ones", "Only English"], "Writing may slow some changes, but it doesn't stop them."] ] } ] },

{ id: "maths", name: "Maths", tag: "Beautiful ideas, with no homework", c: "#18305f", on: "#ffffff", lessons: [
  { t: "Zero and infinity", d: "Two ideas that changed counting", cards: [
    ["Nothing took a while", "Early number systems managed without a true zero. In India, by the 7th century, Brahmagupta had set out rules for calculating with it. The idea spread through the Islamic world to Europe.", ["flow", ["India", "Islamic world", "Europe"]]],
    ["Zero holds the place", "In 205, the zero shows that there are no tens. Without it, 205 and 25 could look the same. Ten symbols are now enough to write a number of any size.", ["vs", ["With zero", "205"], ["Without it", "2 5, or is it 25?"]]],
    ["Infinity isn't a number", "However high you count, you can always add one. Infinity describes that endlessness. In the 1870s Georg Cantor showed that some infinities are bigger than others.", ["big", "∞", "always one more"]] ],
    qs: [
    ["pick", "Who set out early rules for calculating with zero?", ["Brahmagupta", "Euclid", "Isaac Newton"], "He wrote them in India in the year 628."],
    ["fill", "In 307, the zero shows that there are no ___.", ["tens", "ones", "hundreds"], "It keeps the 3 in the hundreds place."],
    ["true", "There's a largest whole number.", false, "Whatever number you name, you can add one."],
    ["pick", "What did Cantor show?", ["Some infinities are larger than others", "Infinity equals zero", "Counting must end"], "There are more points on a line than there are whole numbers."],
    ["pick", "What is any number multiplied by zero?", ["Zero", "The same number", "Infinity"], "Zero groups of anything is nothing."] ] },
  { t: "Chance", d: "Why your gut is bad at probability", cards: [
    ["Coins have no memory", "After five heads in a row, a fair coin is still 50-50. Expecting tails because it's \"due\" is called the gambler's fallacy. Each toss starts fresh.", ["bars", [["Heads next", 50, "50%"], ["Tails next", 50, "50%"]]]],
    ["Shared birthdays", "How many people do you need for an even chance that two share a birthday? Just 23. That's because 23 people make 253 different pairs.", ["big", "23", "people for a better than 50% chance"]],
    ["Rare things and tests", "Say 1 person in 1,000 has a disease, and a test wrongly flags 5% of healthy people. In a crowd of 1,000, about 50 healthy people test positive, against 1 who is ill.", ["bars", [["False alarms", 50, "about 50"], ["Truly ill", 1, "1"]]]] ],
    qs: [
    ["pick", "A fair coin lands heads five times running. What's the chance of tails next?", ["50%", "More than 50%", "Less than 50%"], "The coin doesn't know what came before."],
    ["pick", "Why are shared birthdays so likely?", ["There are many possible pairs", "Most people are born in May", "Birthdays aren't random"], "With 23 people there are 253 pairs to check."],
    ["true", "A positive result on a good test always means you probably have the disease.", false, "If the disease is rare, false alarms can far outnumber true cases."],
    ["fill", "Two dice are most likely to add up to ___.", ["seven", "two", "twelve"], "Six of the 36 combinations make seven."],
    ["order", "Put these in order, most likely first.", ["Heads on one coin", "A six on one die", "Two heads and a six", "A double six"], "1 in 2, 1 in 6, 1 in 24 and 1 in 36."] ] },
  { t: "Lying with numbers", d: "How to read statistics carefully", cards: [
    ["Which average?", "Nine people earn 30,000 and one earns a million. The mean is 127,000, though nobody earns anything like it. The median, or middle value, is 30,000.", ["bars", [["Mean", 127, "127,000"], ["Median", 30, "30,000"]]]],
    ["Together isn't because", "Ice cream sales and drownings rise in the same months. Ice cream isn't to blame. Hot weather drives both. Correlation is a clue, not proof of a cause.", ["flow", ["Hot weather", "More swimming", "More drownings"]]],
    ["Watch the baseline", "\"Doubles your risk!\" sounds scary. But going from 1 in 10,000 to 2 in 10,000 is one extra case in 10,000. Always ask: double what?", ["vs", ["Relative", "Risk up 100%"], ["Absolute", "1 extra case in 10,000"]]] ],
    qs: [
    ["pick", "A billionaire walks into a café. What shoots up?", ["The mean wealth", "The median wealth", "Both equally"], "One extreme value drags the mean, but barely moves the middle."],
    ["true", "If two things rise together, one must cause the other.", false, "A third factor may drive both, or it may be coincidence."],
    ["fill", "The middle value in an ordered list is the ___.", ["median", "mean", "mode"], "The mode is the most common value."],
    ["pick", "\"Risk doubles\" in a headline. What should you ask first?", ["What was the risk to begin with?", "Who took the photo?", "Is the number even?"], "Double a tiny risk is often still tiny."],
    ["pick", "Which is the likeliest reason that children with bigger feet read better?", ["They're older", "Feet help reading", "Reading grows feet"], "Age drives both, so it's a hidden third factor."] ] } ] },

{ id: "chemistry", name: "Chemistry", tag: "What everything is made of, and how it changes", c: "#d8e34a", on: "#1a1440", lessons: [
  { t: "Atoms", d: "The building blocks of stuff", cards: [
    ["Mostly empty", "An atom has a tiny, heavy nucleus surrounded by electrons. If the atom were the size of a stadium, the nucleus would be about the size of a pea.", ["vs", ["Nucleus", "Protons and neutrons, nearly all the mass"], ["Around it", "Electrons, nearly all the space"]]],
    ["Protons decide", "The number of protons tells you which element you have. One proton makes hydrogen, six make carbon and 79 make gold. Change that number and it's a different element.", ["bars", [["Hydrogen", 1, "1 proton"], ["Carbon", 6, "6 protons"], ["Gold", 79, "79 protons"]]]],
    ["A table with a pattern", "In 1869 Dmitri Mendeleev arranged the elements so that similar ones lined up. He left gaps for elements not yet found, and several turned up with nearly the properties that he'd predicted.", ["big", "118", "elements known today"]] ],
    qs: [
    ["pick", "Where is nearly all of an atom's mass?", ["In the nucleus", "In the electrons", "Spread evenly"], "A proton is about 1,800 times heavier than an electron."],
    ["fill", "An element is defined by its number of ___.", ["protons", "neutrons", "electrons"], "The other two can vary without changing which element it is."],
    ["pick", "Why did Mendeleev leave gaps in his table?", ["For elements not yet discovered", "He ran out of space", "To make it look neat"], "Gallium and germanium later filled two of them."],
    ["true", "Atoms are mostly empty space.", true, "Solid things feel solid because electrons in neighbouring atoms push each other away."],
    ["match", "Match each symbol to its element.", [["Fe", "Iron"], ["Na", "Sodium"], ["Au", "Gold"]]] ] },
  { t: "Bonds and reactions", d: "How atoms team up", cards: [
    ["Give or share", "Atoms bond through their outer electrons. In table salt, sodium gives an electron to chlorine and the two attract each other. In water, hydrogen and oxygen share electrons.", ["vs", ["Ionic, as in salt", "Electrons handed over"], ["Covalent, as in water", "Electrons shared"]]],
    ["Same atoms, new partners", "A chemical reaction rearranges atoms. None are made or lost. When natural gas burns, methane and oxygen become carbon dioxide and water, and heat is released.", ["flow", ["Methane + oxygen", "Bonds rearrange", "CO₂ + water + heat"]]],
    ["Catalysts lend a hand", "A catalyst speeds a reaction up without being used up. Your body runs on them. Enzymes help you digest food and copy DNA far faster than would happen otherwise.", ["bars", [["Without a catalyst", 100, "slow"], ["With one", 8, "much quicker"]]]] ],
    qs: [
    ["fill", "When atoms share electrons, the bond is ___.", ["covalent", "ionic", "magnetic"], "Ionic bonds come from handing electrons over."],
    ["true", "Burning wood destroys its atoms.", false, "They end up in ash, smoke, water vapour and carbon dioxide."],
    ["pick", "What is an enzyme?", ["A natural catalyst", "A type of metal", "A kind of atom"], "Most are proteins, each suited to a particular job."],
    ["pick", "Which of these is a chemical change?", ["Iron rusting", "Ice melting", "Sugar dissolving"], "Rust is a new substance. Melted ice is still water, and dissolved sugar is still sugar."],
    ["pick", "What happens to a catalyst in a reaction?", ["It isn't used up", "It turns into heat", "It becomes the product"], "The same catalyst can help again and again."] ] },
  { t: "Kitchen chemistry", d: "The science in your cooking", cards: [
    ["Why toast tastes so good", "Above about 140 °C, sugars and proteins react to make hundreds of flavours and a brown crust. It's called the Maillard reaction. Boiled food stays too cool for it, so it doesn't brown.", ["bars", [["Boiling water", 100, "100 °C"], ["Browning starts", 140, "about 140 °C"]]]],
    ["Oil and water", "Oil and water won't stay mixed by themselves. Egg yolk has molecules with one end that likes water and another that likes fat, so it holds them together. That's mayonnaise.", ["flow", ["Oil", "Egg yolk", "Water"]]],
    ["Acids and bases", "The pH scale runs from acid to basic, with pure water in the middle at 7. Each step is a tenfold change. Lemon juice is acidic, and baking soda is mildly basic. Mix them and they fizz.", ["bars", [["Lemon juice", 2, "pH 2"], ["Pure water", 7, "pH 7"], ["Baking soda in water", 8.3, "about pH 8"]]]] ],
    qs: [
    ["pick", "Why doesn't boiled meat go brown and crusty?", ["Water keeps it too cool", "It has no protein", "Salt prevents it"], "Water boils at 100 °C, well below the temperature for quick browning."],
    ["fill", "The browning of toast is the ___ reaction.", ["Maillard", "nuclear", "Fermi"], "It's named after the French chemist Louis-Camille Maillard."],
    ["pick", "What does egg yolk do in mayonnaise?", ["Holds oil and water together", "Makes it acidic", "Cooks the oil"], "It's an emulsifier."],
    ["true", "A liquid with pH 3 is ten times more acidic than one with pH 4.", true, "Each step on the scale is a factor of ten."],
    ["order", "Put these in order, most acidic first.", ["Lemon juice", "Black coffee", "Pure water", "Household bleach"], "Roughly pH 2, 5, 7 and 12."] ] } ] },

{ id: "animals", name: "Animals", tag: "Clever, strange and surprising ways to be alive", c: "#0f6f7c", on: "#ffffff", lessons: [
  { t: "Animal minds", d: "How clever are other creatures?", cards: [
    ["Tools aren't just for us", "In 1960 Jane Goodall saw chimpanzees strip twigs to fish for termites. Until then, making tools was widely thought to be uniquely human. New Caledonian crows shape hooks from twigs.", ["flow", ["Pick a twig", "Strip the leaves", "Fish for termites"]]],
    ["A different kind of brain", "Octopuses can open jars and solve mazes. About two thirds of their nerve cells are in their arms, so each arm can do a lot by itself. Our last shared ancestor was probably a simple worm-like animal.", ["bars", [["In the arms", 67, "about two thirds"], ["In the head", 33, "about one third"]]]],
    ["Dancing directions", "A honeybee that finds flowers does a waggle dance in the hive. The angle shows the direction relative to the Sun. The length of the waggle shows how far to fly.", ["vs", ["Angle of dance", "Which way to fly"], ["Length of waggle", "How far to fly"]]] ],
    qs: [
    ["pick", "What did Jane Goodall see chimpanzees do?", ["Make and use tools", "Build boats", "Plant crops"], "They stripped twigs to pull termites from their mounds."],
    ["fill", "Most of an octopus's nerve cells are in its ___.", ["arms", "eyes", "hearts"], "It has three hearts, too."],
    ["pick", "What does the angle of a bee's waggle dance show?", ["The direction of the food", "The type of flower", "The time of day"], "The angle is measured against the Sun's position."],
    ["true", "Only mammals use tools.", false, "Crows do, and some octopuses carry coconut shells for shelter."],
    ["match", "Match each animal to its skill.", [["Honeybee", "Waggle dance"], ["Crow", "Hooked twig tools"], ["Bat", "Seeing with sound"]]] ] },
  { t: "Extreme survivors", d: "Life at the limits", cards: [
    ["Nearly indestructible", "Tardigrades are about half a millimetre long. When their home dries out, they curl up and almost shut down. In that state, some have survived the vacuum of space.", ["flow", ["Active", "Dries out", "Dormant", "Water returns"]]],
    ["Antifreeze in the blood", "Many Antarctic fish have proteins that stop ice crystals growing in their blood. In Alaska, wood frogs survive with much of their body water frozen, then thaw out in spring.", ["vs", ["Antarctic fish", "Stop ice from growing"], ["Wood frog", "Freezes, then thaws"]]],
    ["Built for thirst", "A camel's hump stores fat, not water. Camels cope by losing little water, letting their temperature rise by day and drinking around 100 litres in one go when they find it.", ["big", "100 litres", "a thirsty camel can drink in one go"]] ],
    qs: [
    ["pick", "How do tardigrades survive drying out?", ["They almost shut down", "They grow a shell", "They dig to the sea"], "It's called the tun state, and it can last for years."],
    ["true", "A camel's hump is full of water.", false, "It's fat, which is a store of energy."],
    ["fill", "Some Antarctic fish have ___ proteins in their blood.", ["antifreeze", "glowing", "poisonous"], "They stick to tiny ice crystals and stop them growing."],
    ["match", "Match each animal to its survival trick.", [["Wood frog", "Freezes solid in winter"], ["Camel", "Stores fat in a hump"], ["Bear", "Sleeps through lean months"]]],
    ["order", "Put these in order, smallest first.", ["Tardigrade", "Honeybee", "Wood frog", "Camel"], "Tardigrades are only just visible without a microscope."] ] },
  { t: "Living together", d: "Food webs and helpful partners", cards: [
    ["Energy leaks away", "Plants capture sunlight, grazers eat plants and hunters eat grazers. Very roughly, only a tenth of the energy passes up at each step, which is why big predators are rare.", ["bars", [["Plants", 100, "100"], ["Grazers", 10, "10"], ["Hunters", 1, "1"]]]],
    ["Partners", "Some species live closely and both gain. Bees get nectar while flowers get pollinated. Clownfish shelter among stinging anemones and chase off fish that would eat them.", ["vs", ["The bee gets", "Nectar and pollen"], ["The flower gets", "Pollen carried to others"]]],
    ["One species can hold it up", "Sea otters eat sea urchins, and urchins eat kelp. Where otters were hunted out, urchins multiplied and kelp forests vanished. An animal with that much influence is a keystone species.", ["flow", ["Fewer otters", "More urchins", "Less kelp"]]] ],
    qs: [
    ["pick", "Why are top predators rare?", ["Little energy reaches them", "They dislike company", "They have few places to sleep"], "Around 90% of the energy is lost at each step, as a rough rule."],
    ["order", "Put these events in order.", ["Otters are hunted", "Urchins multiply", "Kelp is overgrazed", "Fish lose their shelter"], "One loss ripples through the whole community."],
    ["fill", "A species with an unusually big influence is a ___ species.", ["keystone", "capstone", "milestone"], "The name comes from the stone that holds an arch together."],
    ["true", "In a mutualism, both species benefit.", true, "In parasitism, one gains and the other is harmed."],
    ["match", "Match each relationship to an example.", [["Mutualism", "Bee and flower"], ["Parasitism", "Tick and deer"], ["Predation", "Owl and mouse"]]] ] } ] },

{ id: "society", name: "Power and politics", tag: "Who gets to decide, and what keeps them in check", c: "#d62839", on: "#ffffff", lessons: [
  { t: "Kinds of government", d: "Who holds power, and why people accept it", cards: [
    ["One, few or many", "Aristotle sorted governments by how many people rule. The idea still helps. Power can sit with one person, a small group or the people at large, and many states mix them.", ["flow", ["One: monarchy", "Few: oligarchy", "Many: democracy"]]],
    ["Two ways to be a democracy", "In direct democracy, citizens vote on laws themselves, as some did in ancient Athens. In representative democracy, they elect people to do it for them. Most democracies today are mainly the second.", ["vs", ["Direct", "You vote on the law"], ["Representative", "You vote for the lawmaker"]]],
    ["Why obey at all?", "Thinkers such as Hobbes, Locke and Rousseau imagined a social contract. We give up some freedom, and in return get order and protection. They disagreed on what to do if rulers break the deal.", ["vs", ["We give up", "Some freedom"], ["We get", "Order and protection"]]] ],
    qs: [
    ["match", "Match each word to who rules.", [["Monarchy", "One person"], ["Oligarchy", "A small group"], ["Democracy", "The people"]]],
    ["pick", "Citizens vote on a new law in a referendum. What is this?", ["Direct democracy", "Representative democracy", "Oligarchy"], "They decide the matter themselves."],
    ["fill", "Trading some freedom for protection is called the social ___.", ["contract", "network", "class"], "Hobbes, Locke and Rousseau each had a version."],
    ["true", "Everyone in ancient Athens could vote.", false, "Women, enslaved people and foreigners were all shut out."],
    ["true", "A country can have a monarch and still be a democracy.", true, "In places such as Japan, Sweden and the UK, elected politicians govern."] ] },
  { t: "Checks and balances", d: "Keeping power from piling up", cards: [
    ["Split the job", "Montesquieu argued in 1748 that liberty is safer when power is divided. One branch makes the laws, another carries them out, and a third settles disputes about them.", ["flow", ["Legislature makes laws", "Executive runs things", "Courts judge"]]],
    ["Nobody above the law", "The rule of law means that laws are public, apply to everyone and bind the government too. Magna Carta, in 1215, was an early step: it put limits on an English king in writing.", ["vs", ["Rule by law", "Rulers use the law on others"], ["Rule of law", "Rulers must obey it as well"]]],
    ["Constitutions and rights", "A constitution sets the basic rules, and is usually harder to change than ordinary law. Many protect rights such as free speech, so that a majority can't simply vote them away.", ["big", "1215", "Magna Carta is sealed"]] ],
    qs: [
    ["match", "Match each branch to its job.", [["Legislature", "Makes laws"], ["Executive", "Carries them out"], ["Judiciary", "Settles disputes"]]],
    ["pick", "Which is the best example of the rule of law?", ["A president loses a court case and complies", "A king changes the law overnight", "Police follow secret rules"], "The law has to bind those in power too."],
    ["fill", "The idea of separating powers is closely linked to ___.", ["Montesquieu", "Mozart", "Machiavelli"], "It strongly influenced the US Constitution."],
    ["pick", "Why are constitutions often hard to change?", ["To protect basic rules and rights", "Because they're very old", "To save paper"], "A brief majority shouldn't be able to rewrite everything."],
    ["true", "Magna Carta gave everyone in England the vote.", false, "It mainly protected barons and the Church, but its principle lasted."] ] },
  { t: "How voting works", d: "Why the system shapes the result", cards: [
    ["Winner takes the seat", "In first past the post, the candidate with the most votes wins, even with less than half. It's simple and gives you a local representative, but votes for the losers win nothing.", ["bars", [["Winner", 40, "40%"], ["Second", 35, "35%"], ["Third", 25, "25%"]]]],
    ["Seats to match votes", "In proportional systems, a party with 30% of the votes gets about 30% of the seats. More voices get in, but parties often have to form coalitions to govern.", ["vs", ["First past the post", "Simple, often one-party rule"], ["Proportional", "Closer match, more coalitions"]]],
    ["No perfect system", "In 1951, the economist Kenneth Arrow proved that no ranked voting system with three or more options can meet a short list of reasonable fairness rules all at once. Every system is a trade-off.", ["big", "0", "ranked systems that meet every rule"]] ],
    qs: [
    ["true", "In first past the post, the winner needs more than half of the votes.", false, "They only need more votes than anyone else."],
    ["pick", "A party wins 20% of votes in a proportional system. About how many seats does it get?", ["20%", "None", "50%"], "Many countries also set a minimum share, such as 5%."],
    ["fill", "Parties that join together to govern form a ___.", ["coalition", "constitution", "monarchy"], "They're common in proportional systems."],
    ["pick", "What did Arrow prove?", ["No ranked system meets every fairness rule", "Voting is pointless", "Two parties are best"], "It's called Arrow's impossibility theorem."],
    ["order", "Put these in order, starting with an election campaign.", ["Parties campaign", "People vote", "Votes are counted", "A government forms"], "In proportional systems, the last step can take weeks."] ] } ] }
];
if (typeof module !== "undefined") module.exports = TOPICS;
