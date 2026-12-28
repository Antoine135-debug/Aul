/* All of Imprint's lessons live here. See README.md for how to add more.
   lesson: { t: title, d: one-line description, cards: [3], qs: [5] }
   Add g: 1 to a lesson on a grave subject, and it plays without the mascot and sounds.
   card:   [heading, text, visual]
   visual: ["big", number, caption] | ["flow", [steps]] | ["bars", [[label, value, shown]]] | ["vs", [name, text], [name, text]]
   question (in choices, the FIRST option is the right one; the app shuffles them):
     ["pick",  question, [right, wrong, wrong], why]
     ["fill",  sentence with ___, [right, wrong, wrong], why]
     ["true",  statement, true|false, why]
     ["order", prompt, [items in the right order], why]
     ["match", prompt, [[left, right], ...]]
   The three cards are shown together as the lecture, then the five questions as the quiz. */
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
    ["match", "Match each world to why it interests scientists.", [["Europa", "Ocean under its ice"], ["Mars", "Signs of ancient rivers"], ["Venus", "Runaway greenhouse heat"]]] ] },
  { t: "Galaxies", d: "Our island of stars, and the others", cards: [
    ["The Milky Way", "All the stars you can see with the naked eye belong to our galaxy, a flat spiral about 100,000 light years across. The Sun sits about halfway out, and takes around 230 million years to go round once.", ["big", "230 million", "years for one lap of the galaxy"]],
    ["Island universes", "Until the 1920s, many astronomers thought that the Milky Way was everything. Then Edwin Hubble showed that Andromeda is a separate galaxy. We now think there are hundreds of billions or more.", ["flow", ["Planet", "Star system", "Galaxy", "Cluster"]]],
    ["Something's missing", "Galaxies spin so fast that the matter we can see couldn't hold them together. Most astronomers think that unseen dark matter supplies the extra gravity. Nobody has yet detected what it's made of.", ["bars", [["Dark energy", 68, "about 68%"], ["Dark matter", 27, "about 27%"], ["Ordinary matter", 5, "about 5%"]]]] ],
    qs: [
    ["fill", "Our galaxy is called the ___.", ["Milky Way", "Andromeda", "Big Dipper"], "Andromeda is our nearest large neighbour."],
    ["order", "Put these in order, smallest first.", ["Earth", "Solar system", "Milky Way", "Galaxy cluster"], "Each is enormously larger than the one before."],
    ["pick", "What did Hubble show in the 1920s?", ["Other galaxies exist", "The Sun is a star", "Mars has water"], "It made the known universe vastly bigger."],
    ["pick", "Why do astronomers think dark matter exists?", ["Galaxies need extra gravity to hold together", "They've photographed it up close", "It glows faintly red"], "Its effects are seen, but its nature is unknown."],
    ["true", "Ordinary matter makes up most of the universe.", false, "It's only about 5% of the total."] ] },
  { t: "The Big Bang", d: "How it all began, and how it may end", cards: [
    ["Everything was closer", "Galaxies are moving apart, so in the past they were closer together. Run it back and you reach a hot, dense state about 13.8 billion years ago. That's what the Big Bang means.", ["big", "13.8 billion", "years since the Big Bang"]],
    ["Not an explosion in space", "It didn't go off at one spot. Space itself expanded, everywhere at once. The theory describes what happened from a tiny fraction of a second on. What came before, if anything, isn't known.", ["vs", ["Wrong picture", "A bomb in empty space"], ["Better picture", "Space itself stretching"]]],
    ["The afterglow", "The leftover glow of the early universe still fills the sky as faint microwaves. Two engineers found it by accident in 1964 and at first suspected pigeon droppings in their antenna.", ["flow", ["Hot early universe", "First atoms", "First stars", "Today"]]] ],
    qs: [
    ["fill", "The universe is about ___ billion years old.", ["13.8", "4.5", "100"], "Earth is about 4.5 billion years old."],
    ["true", "The Big Bang was an explosion at one point in empty space.", false, "Space itself expanded, everywhere at once."],
    ["pick", "What is the cosmic microwave background?", ["The afterglow of the early universe", "Signals from kitchen ovens", "Light from the nearest stars"], "It's one of the strongest pieces of evidence for the Big Bang."],
    ["order", "Put these in order.", ["Big Bang", "First stars", "Sun and Earth form", "First humans"], "Our species has been around for only a sliver of the story."],
    ["pick", "Is the universe's expansion slowing down?", ["No, evidence says it has sped up", "Yes, it has nearly stopped", "It never expanded"], "The cause is called dark energy, and its nature is a big open question."] ] } ] },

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
    ["order", "Put the stress response in order.", ["You sense a threat", "Adrenaline is released", "Your heart speeds up", "Your body calms down"], "The calming-down stage is the one that chronic stress cuts short."] ] },
  { t: "Dreams", d: "What your mind does at night", cards: [
    ["Vivid stories in REM", "The most vivid dreams come in REM sleep, when the brain is almost as active as when awake. The areas for emotion are busy, while those for logic are quieter. That may be why odd things seem normal.", ["vs", ["More active", "Emotion and images"], ["Quieter", "Logic and self-control"]]],
    ["Why do we dream?", "Nobody knows for sure. Dreams may help to process emotions, sort memories, rehearse threats, or may be a by-product of a busy brain. Freud saw hidden wishes in them, but there's little evidence for that.", ["flow", ["Process feelings", "Sort memories", "Rehearse threats"]]],
    ["Knowing that you're dreaming", "In a lucid dream, you realise that you're dreaming, and can sometimes steer it. Sleepers have even signalled to researchers from inside a dream with agreed eye movements.", ["big", "About half", "of people report at least one lucid dream"]] ],
    qs: [
    ["fill", "The most vivid dreams happen in ___ sleep.", ["REM", "deep", "light"], "REM stands for rapid eye movement."],
    ["true", "Science has proved exactly why we dream.", false, "There are several good ideas, and none is settled."],
    ["pick", "What is a lucid dream?", ["One where you know you're dreaming", "One that comes true", "One without any pictures"], "Some people can train themselves to have them."],
    ["pick", "Why might strange things seem normal in a dream?", ["Areas for logic are less active", "The eyes are closed", "Dreams last all night"], "The parts that check for sense are turned down."],
    ["true", "People who say they never dream may just not remember.", true, "Woken during REM sleep, many of them do report dreams."] ] },
  { t: "Consciousness", d: "The mystery of being you", cards: [
    ["What it's like", "Consciousness is having an experience: the redness of red, the sting of pain. The philosopher Thomas Nagel asked what it's like to be a bat. We can study its brain, but not feel its world from the inside.", ["vs", ["From outside", "Brain activity we can measure"], ["From inside", "What it feels like"]]],
    ["The hard problem", "Scientists can explain how the brain reacts, remembers and pays attention. David Chalmers calls it the hard problem to say why any of that should feel like something at all.", ["flow", ["Light", "Eye", "Brain signals", "Seeing red?"]]],
    ["Clues from the brain", "Consciousness fades in deep sleep and under anaesthesia, though the brain stays active. What seems to change is how widely its regions share information. Rival theories are now being tested against each other.", ["vs", ["Awake", "Signals spread widely"], ["Anaesthetised", "Signals stay local"]]] ],
    qs: [
    ["pick", "What is the \"hard problem\"?", ["Why brain activity feels like something", "How to wake up early", "How nerves carry signals"], "The term comes from the philosopher David Chalmers."],
    ["fill", "Thomas Nagel asked what it's like to be a ___.", ["bat", "stone", "robot"], "Bats sense by echo, which we can hardly imagine."],
    ["true", "The brain is completely inactive under anaesthesia.", false, "It's active, but its regions communicate less widely."],
    ["pick", "Is there an agreed scientific theory of consciousness?", ["Not yet, several compete", "Yes, since Freud", "Yes, since the 1800s"], "Two of the best known are global workspace and integrated information theory."],
    ["pick", "Which of these is a conscious experience?", ["Tasting chocolate", "Your liver cleaning blood", "Hair growing"], "You feel the first one. The others happen without you noticing."] ] },
  { t: "What is psychology?", d: "The science of mind and behaviour", cards: [
    ["From couch to lab", "Wilhelm Wundt opened the first psychology laboratory in Leipzig in 1879. Freud made the unconscious famous. Behaviourists studied only what they could observe. Today the field leans on experiments and brain science.", ["flow", ["Wundt's lab", "Freud", "Behaviourism", "Modern science"]]],
    ["Learning by association", "Ivan Pavlov noticed that dogs drooled at signs that food was coming. Pair a neutral sound with food often enough, and the sound alone will do it. Adverts use the same trick on you.", ["flow", ["Sound + food", "Repeat", "Sound alone", "Drooling"]]],
    ["Checking its own work", "In 2015, researchers repeated 100 published studies, and only about 36% gave a clear positive result again. Psychology has since tightened its methods. Be wary of a single surprising study.", ["bars", [["Original studies", 97, "97% positive"], ["When repeated", 36, "36% positive"]]]] ],
    qs: [
    ["pick", "Who opened the first psychology laboratory?", ["Wilhelm Wundt", "Sigmund Freud", "Ivan Pavlov"], "It was in Leipzig in 1879."],
    ["fill", "Pavlov is famous for his experiments with ___.", ["dogs", "pigeons", "rats"], "Pigeons and rats are linked with B. F. Skinner."],
    ["pick", "Why does it matter to repeat a study?", ["The first result may have been a fluke", "It makes the paper longer", "The law requires it"], "A finding that can't be repeated shouldn't be relied on."],
    ["true", "Psychologists and psychiatrists do exactly the same job.", false, "Psychiatrists are medical doctors. In most places, psychologists don't prescribe medicines."],
    ["match", "Match each approach to its focus.", [["Freud", "The unconscious"], ["Behaviourism", "Actions you can observe"], ["Cognitive psychology", "How we think"]]] ] },
  { t: "More biases", d: "Six more traps, and how to dodge them", cards: [
    ["Judging people", "When someone else is late, we think they're careless. When we're late, it was the traffic. We overrate character and underrate circumstances in others. It's called the fundamental attribution error.", ["vs", ["Them", "They're careless"], ["Me", "There was traffic"]]],
    ["Throwing good after bad", "You keep watching a dull film because you paid for it. That's the sunk cost fallacy. The money is gone either way. Ask only whether the next hour is worth it.", ["flow", ["Paid already", "Not enjoying it", "Stay anyway", "Lose time too"]]],
    ["What's easy to recall", "Plane crashes make the news, so flying feels risky. Car trips feel safe, though they're far more dangerous per kilometre. We judge how common things are by how easily examples come to mind.", ["vs", ["Feels dangerous", "Flying"], ["Is more dangerous", "Driving the same distance"]]] ],
    qs: [
    ["pick", "\"I can't quit now, I've already spent so much.\" Which bias is this?", ["Sunk cost", "Halo effect", "Anchoring"], "Money already spent shouldn't decide what you do next."],
    ["fill", "Judging risk by how easily examples come to mind is the ___ heuristic.", ["availability", "probability", "stability"], "News coverage strongly affects it."],
    ["match", "Match each bias to an example.", [["Halo effect", "Attractive, so must be honest"], ["Bandwagon", "Everyone's buying it"], ["Survivorship", "Studying only the winners"]]],
    ["pick", "A driver cuts you off. Which thought avoids the attribution error?", ["\"Maybe it's an emergency\"", "\"What a selfish person\"", "\"People like that never change\""], "It leaves room for circumstances you can't see."],
    ["true", "Flying is more dangerous per kilometre than driving.", false, "On scheduled airlines it's far safer."] ] } ] },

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
    ["true", "Nobody died in fighting during the Cold War.", false, "Millions died in connected wars, including those in Korea, Vietnam and Afghanistan."] ] },
  { t: "Before history", d: "The long human story before writing", cards: [
    ["A very long beginning", "Prehistory is everything before written records. The oldest known stone tools are about 3.3 million years old. Our own species appeared in Africa around 300,000 years ago. Dinosaurs were long gone by then.", ["bars", [["Since the first tools", 3300, "3.3 million yrs"], ["Since our species began", 300, "300,000 yrs"], ["Since writing", 5, "5,000 yrs"]]]],
    ["We weren't alone", "Neanderthals lived in Europe and western Asia, made tools and cared for their injured. When our ancestors spread out of Africa, the two groups had children together. Most people alive carry a little Neanderthal DNA.", ["big", "1 to 2%", "Neanderthal DNA in many people today"]],
    ["Artists in the dark", "More than 30,000 years ago, people painted lions, horses and rhinos deep in Chauvet Cave in France. They also made flutes from bone. They had minds like ours.", ["flow", ["Stone tools", "Fire", "Art and music", "Farming"]]] ],
    qs: [
    ["fill", "Prehistory means the time before ___.", ["writing", "fire", "animals"], "It ended at different times in different places."],
    ["true", "Early humans hunted dinosaurs.", false, "Dinosaurs, apart from birds, died out about 66 million years ago."],
    ["pick", "Where did our species first appear?", ["Africa", "Europe", "Australia"], "All people alive today have African roots."],
    ["pick", "What happened when our ancestors met Neanderthals?", ["They sometimes had children together", "They never met at all", "They traded in coins"], "The DNA evidence came out in 2010."],
    ["order", "Put these in order, earliest first.", ["First stone tools", "Our species appears", "Chauvet cave paintings", "Farming begins"], "3.3 million, 300,000, over 30,000 and 12,000 years ago."] ] },
  { t: "Ancient trade", d: "Tin, salt, spices and the first coins", cards: [
    ["A shipwreck full of clues", "Around 1300 BCE a ship sank off Uluburun in Turkey. It carried ten tonnes of copper, a tonne of tin, glass, ivory and ebony. Its cargo linked at least seven cultures.", ["bars", [["Copper", 10, "10 tonnes"], ["Tin", 1, "1 tonne"]]]],
    ["Winds and camels", "Sailors in the Indian Ocean used monsoon winds, which reverse with the seasons, to go out and come home. In the Sahara, camel caravans carried salt south and gold north.", ["vs", ["Indian Ocean", "Spices and cloth, moved by monsoon"], ["Sahara", "Salt for gold, moved by camel"]]],
    ["Money makes it easier", "Early trade used barter, credit and weighed silver. Around 600 BCE, Lydia, in today's Turkey, issued some of the first stamped coins. A trusted stamp meant less weighing and arguing.", ["flow", ["Barter and credit", "Weighed silver", "Stamped coins"]]] ],
    qs: [
    ["pick", "Why were tin and copper so valuable?", ["Together they make bronze", "They were eaten as medicine", "They were used as writing paper"], "Tin was rare, so it travelled huge distances."],
    ["fill", "Indian Ocean traders relied on ___ winds.", ["monsoon", "polar", "desert"], "They blow one way in summer and the other way in winter."],
    ["match", "Match each good to a famous source.", [["Gold", "West Africa"], ["Silk", "China"], ["Pepper", "India"]]],
    ["true", "Coins existed from the very start of trade.", false, "People traded for thousands of years before the first coins, around 600 BCE."],
    ["pick", "What crossed the Sahara southwards in large amounts?", ["Salt", "Ice", "Rice"], "It was vital for health and for preserving food."] ] },
  { t: "The Bronze Age collapse", d: "When a connected world fell apart", cards: [
    ["A connected world", "By 1300 BCE, Egypt, the Hittites, Mycenaean Greece, Cyprus and others were linked by trade and diplomacy. Kings wrote to each other as brothers. Their bronze depended on distant tin.", ["flow", ["Egypt", "Hittites", "Mycenaeans", "Cyprus"]]],
    ["Then it broke", "Within a few decades around 1200 to 1150 BCE, cities burned, the Hittite Empire vanished and Greece lost writing for centuries. Egypt survived, but weakened. It fought off raiders we call the Sea Peoples.", ["big", "c. 1200 BCE", "the start of the collapse"]],
    ["No single culprit", "Evidence points to long drought, famine, earthquakes, revolts, invasion and broken trade. Many scholars think they fed on each other. In a tightly linked system, one failure can bring down the next.", ["flow", ["Drought", "Hunger", "Unrest and raids", "Trade fails"]]] ],
    qs: [
    ["pick", "Which great power disappeared in the collapse?", ["The Hittite Empire", "The Roman Empire", "The Persian Empire"], "The other two came many centuries later."],
    ["fill", "Egypt fought raiders known as the ___ Peoples.", ["Sea", "Sand", "Sky"], "Who they were and where they came from is still debated."],
    ["true", "Historians agree on one single cause.", false, "Most now favour a mix of causes that made each other worse."],
    ["pick", "Which skill did Greece lose for centuries?", ["Writing", "Farming", "Sailing"], "The earlier script, Linear B, was forgotten. Greece later adopted an alphabet."],
    ["pick", "Which metal became common in the age that followed?", ["Iron", "Aluminium", "Steel"], "Iron ore is far easier to find than tin."] ] },
  { t: "The Middle Ages", d: "Castles, plague and brighter than you think", cards: [
    ["A thousand years", "In Europe, the Middle Ages run from about 500 to 1500. In many areas, lords held land in return for loyalty and military service, while peasants worked it. Most people farmed.", ["flow", ["King", "Lords", "Knights", "Peasants"]]],
    ["Not so dark", "The period gave Europe its first universities, great cathedrals and reading glasses. Meanwhile scholars in Baghdad, Cairo and Córdoba advanced algebra, medicine and optics.", ["vs", ["Myth", "Everyone thought the Earth was flat"], ["Fact", "Educated people knew it was round"]]],
    ["Plague changed the balance", "The Black Death reached Europe in 1347. With so many dead, workers were scarce, so survivors could often demand better pay. That helped to weaken serfdom in western Europe.", ["flow", ["Mass death", "Few workers", "Higher wages", "Weaker lords"]]] ],
    qs: [
    ["fill", "The European Middle Ages lasted roughly from 500 to ___.", ["1500", "1000", "1900"], "The dates are a convention, and historians vary."],
    ["true", "Educated medieval people believed that the Earth was flat.", false, "They knew it was a sphere, as the ancient Greeks had shown."],
    ["pick", "How did the Black Death affect many surviving workers?", ["They could ask for better pay", "They were all made knights", "They lost the right to farm"], "There were fewer workers, so their labour was worth more."],
    ["order", "Put medieval society in order, from the top.", ["King", "Lord", "Knight", "Peasant"], "The real system was messier, and varied from place to place."],
    ["pick", "Where was algebra greatly advanced in this period?", ["Baghdad", "Reykjavik", "Dublin"], "Al-Khwarizmi's 9th-century book gave algebra its name."] ] },
  { t: "The dancing plague", d: "Strasbourg, 1518: a town that couldn't stop", cards: [
    ["It started with one woman", "In July 1518, a woman remembered as Frau Troffea began to dance in a street in Strasbourg, and didn't stop for days. Within weeks, as many as 400 people had reportedly joined in.", ["bars", [["At first", 1, "1 dancer"], ["Within a month", 400, "up to 400"]]]],
    ["A disastrous cure", "The authorities thought that the dancers had to dance it out, so they provided halls and musicians. That seems to have made it worse. Some accounts speak of deaths, though the number is unclear.", ["flow", ["Dancing spreads", "Music provided", "It gets worse", "Shrine visits"]]],
    ["What was it?", "One theory blames ergot, a poisonous mould on rye, but it rarely allows days of dancing. Many historians prefer mass psychogenic illness: real symptoms, spread by extreme stress and shared belief in a saint's curse.", ["vs", ["Ergot poisoning", "Mould on bread"], ["Mass psychogenic illness", "Stress plus shared belief"]]] ],
    qs: [
    ["fill", "The 1518 dancing plague struck the city of ___.", ["Strasbourg", "Venice", "London"], "It was then part of the Holy Roman Empire, and is now in France."],
    ["pick", "What did the authorities do at first?", ["Provided musicians and space to dance", "Banned bread", "Closed the city gates"], "They believed that more dancing would cure it."],
    ["pick", "What do many historians think was the cause?", ["Stress and shared belief", "A new kind of music", "A dance contest"], "The town had suffered famine and disease."],
    ["true", "Records clearly state how many people died.", false, "Later accounts mention deaths, but the numbers can't be confirmed."],
    ["true", "Psychogenic illness means that people are faking.", false, "The symptoms are real and not under conscious control."] ] },
  { t: "The Cold War up close", d: "Spies, space and near misses", cards: [
    ["The race to the Moon", "In 1957 the Soviet Union launched Sputnik, the first satellite, and in 1961 Yuri Gagarin became the first person in space. The US answered by landing people on the Moon in 1969.", ["flow", ["Sputnik 1957", "Gagarin 1961", "Moon landing 1969"]]],
    ["Fought through others", "The superpowers backed opposite sides in Korea, Vietnam, Angola, Afghanistan and elsewhere. They also helped to topple governments. For millions of people, this war was anything but cold.", ["vs", ["Superpowers", "Sent weapons, money and advisers"], ["Local people", "Paid much of the price"]]],
    ["The man who waited", "In 1983 a Soviet warning system reported US missiles on the way. The officer on duty, Stanislav Petrov, judged it a false alarm and didn't report an attack. He was right.", ["big", "1983", "the false alarm"]] ],
    qs: [
    ["order", "Put these in order.", ["Sputnik", "Gagarin in space", "Moon landing", "Fall of the Berlin Wall"], "1957, 1961, 1969 and 1989."],
    ["fill", "A war in which big powers back opposing sides is a ___ war.", ["proxy", "civil", "trade"], "Vietnam and Angola are often given as examples."],
    ["pick", "What did Stanislav Petrov do?", ["Judged a missile warning to be false", "Flew a spy plane over Cuba", "Built the first satellite"], "The satellites had mistaken sunlight on clouds for launches."],
    ["match", "Match each alliance to its side.", [["NATO", "Led by the US"], ["Warsaw Pact", "Led by the USSR"], ["Non-Aligned Movement", "Neither side"]]],
    ["true", "The first person in space was American.", false, "Yuri Gagarin was a Soviet cosmonaut."] ] },
  { t: "Chernobyl", d: "The worst nuclear accident in history", g: 1, cards: [
    ["A test goes wrong", "On 26 April 1986, workers at Chernobyl, in Soviet Ukraine, ran a safety test with key protections switched off. A flawed reactor design let power surge out of control. Reactor 4 exploded.", ["flow", ["Safety test", "Power surge", "Explosion", "Fire for days"]]],
    ["Silence, then evacuation", "The nearby town of Pripyat, with about 49,000 people, wasn't evacuated until the next day. The Soviet Union told the world only after radiation had set off alarms in Sweden.", ["big", "36 hours", "before Pripyat was evacuated, roughly"]],
    ["The cost", "About 30 people died within months, mainly from radiation. Thousands of children later developed thyroid cancer, most of whom were treated. Estimates of eventual deaths run from about 4,000 to far higher, and are disputed.", ["vs", ["Known early deaths", "About 30"], ["Long-term deaths", "Thousands, exact number disputed"]]] ],
    qs: [
    ["fill", "Chernobyl is in what is now ___.", ["Ukraine", "Poland", "Finland"], "In 1986 it was part of the Soviet Union."],
    ["pick", "What caused the explosion?", ["A flawed design and a mishandled test", "An earthquake", "A missile attack"], "Safety systems had been turned off for the test."],
    ["pick", "How did other countries first learn of it?", ["Alarms went off in Sweden", "Moscow phoned them at once", "A film crew was there"], "Workers at a Swedish plant detected fallout from far away."],
    ["true", "Everyone agrees on the total number of deaths.", false, "Long-term cancers are hard to trace to one cause, so estimates vary widely."],
    ["pick", "What covers the ruined reactor today?", ["A huge steel arch", "A lake", "Nothing at all"], "The New Safe Confinement was slid into place in 2016."] ] } ] },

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
    ["match", "Match each nutrient to its main job.", [["Protein", "Build and repair"], ["Carbohydrate", "Ready energy"], ["Calcium", "Strong bones"]]] ] },
  { t: "Drugs and the brain", d: "How they work, and why some are hard to stop", cards: [
    ["Borrowing the brain's locks", "Drugs work because they resemble or affect the brain's own chemicals. Caffeine blocks the signal for tiredness. Opioids act where the body's natural painkillers do. A medicine and a poison may differ only in dose.", ["vs", ["Stimulants", "Speed signals up: caffeine, nicotine, cocaine"], ["Depressants", "Slow signals down: alcohol, sedatives"]]],
    ["Why addiction takes hold", "Many addictive drugs cause a surge of dopamine, which teaches the brain to want them again. With repeated use it adapts, so more is needed and stopping feels awful. It's a health condition, not a weak character.", ["flow", ["Use", "Reward signal", "Tolerance", "Craving"]]],
    ["Counting the harm", "Legal doesn't mean safe. Tobacco kills more than 7 million people a year, far more than all illegal drugs together. Mixing drugs, alcohol included, is especially risky. Addiction can be treated, and a doctor is a good first step.", ["bars", [["Tobacco", 7, "over 7 million a year"], ["Alcohol", 2.6, "about 2.6 million"], ["Illegal drugs", 0.6, "about 0.6 million"]]]] ],
    qs: [
    ["pick", "How does caffeine keep you awake?", ["It blocks the signal for tiredness", "It adds energy like food", "It cools the brain"], "It blocks receptors for a chemical called adenosine."],
    ["true", "Alcohol is a stimulant.", false, "It's a depressant. It may feel lively at first because it lowers inhibitions."],
    ["fill", "Needing more of a drug for the same effect is called ___.", ["tolerance", "allergy", "immunity"], "It makes overdose more likely, above all after a break."],
    ["pick", "Which one causes the most deaths worldwide?", ["Tobacco", "Heroin", "Cannabis"], "Legal status tells you little about how harmful something is."],
    ["pick", "Someone may have overdosed. What should you do first?", ["Call emergency services", "Let them sleep it off", "Give them coffee"], "Stay with them. In many places, naloxone can reverse an opioid overdose."] ] },
  { t: "Vegan and pegan diets", d: "What they are, and what the evidence says", cards: [
    ["Vegan, vegetarian, pegan", "Vegetarians don't eat meat or fish. Vegans avoid all animal products, including eggs and dairy, often for ethical reasons too. Pegan blends paleo and vegan: mostly plants, a little meat, few grains and little sugar.", ["vs", ["Vegan", "No animal products at all"], ["Pegan", "About three quarters plants, some meat"]]],
    ["Why people choose them", "Common reasons are animals, health and the planet. Farming animals takes far more land and causes more emissions per gram of protein than growing beans does, with beef at the top.", ["bars", [["Beef, per 100 g protein", 50, "about 50 kg CO₂e"], ["Beans or peas", 1, "about 1 kg CO₂e"]]]],
    ["Doing it well", "A well-planned vegan diet can be healthy, but needs vitamin B12 from supplements or fortified food. Iron, iodine and omega-3 deserve attention. Pegan is a newer label with little direct research.", ["big", "B12", "the vitamin that vegans need to add"]] ],
    qs: [
    ["pick", "What is the difference between vegan and vegetarian?", ["Vegans also avoid eggs and dairy", "Vegetarians also avoid bread", "Vegans may eat fish"], "Many vegans also avoid leather and wool."],
    ["fill", "Vegans need a reliable source of vitamin ___.", ["B12", "C", "K"], "Plants don't provide it dependably."],
    ["pick", "What does pegan combine?", ["Paleo and vegan", "Pescatarian and vegan", "Protein and vegan"], "The term was coined by the doctor Mark Hyman."],
    ["order", "Put these in order of emissions per gram of protein, highest first.", ["Beef", "Pork", "Chicken", "Beans"], "Cattle produce methane, a powerful greenhouse gas."],
    ["true", "Any vegan diet is automatically healthy.", false, "Crisps and fizzy drinks can be vegan. Quality and planning matter."] ] } ] },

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
    ["true", "Descartes ended up doubting that he existed.", false, "His own existence was the one thing he couldn't doubt."] ] },
  { t: "What is perfect?", d: "Does perfection exist?", cards: [
    ["Plato's perfect circle", "Nobody has ever drawn a perfect circle, yet we all know what one is. Plato argued that perfect Forms exist beyond the physical world, and that real things are imperfect copies of them.", ["vs", ["The Form", "The perfect circle"], ["The copy", "Every circle ever drawn"]]],
    ["Perfect for what?", "Aristotle's view was more practical. A thing is perfect when it's complete and does its job fully. A perfect knife cuts well. In this view, perfection depends on purpose.", ["flow", ["Purpose", "Fulfils it fully", "Complete"]]],
    ["Beauty in flaws", "The Japanese idea of wabi-sabi finds beauty in things that are imperfect, worn and passing. Psychologists also warn that chasing perfection is tied to anxiety. Aiming for good and getting better may serve you more.", ["vs", ["Perfectionism", "Never good enough"], ["Healthy striving", "Good, and improving"]]] ],
    qs: [
    ["pick", "What are Plato's Forms?", ["Perfect ideals that real things imitate", "Papers to fill in", "Shapes carved in marble"], "Beauty, justice and the circle all have one, in his view."],
    ["pick", "For Aristotle, when is a thing perfect?", ["When it fully serves its purpose", "When it costs the most", "When nobody has touched it"], "Perfection means completeness."],
    ["fill", "Finding beauty in imperfection is called wabi-___.", ["sabi", "sushi", "zen"], "A mended, worn tea bowl is a classic example."],
    ["true", "Perfectionism always improves people's lives.", false, "High standards can help, but harsh self-criticism is linked to stress and anxiety."],
    ["match", "Match each view to its source.", [["Ideal Forms", "Plato"], ["Fulfilling a purpose", "Aristotle"], ["Beauty in flaws", "Wabi-sabi"]]] ] },
  { t: "Wu-wei", d: "The art of not trying", cards: [
    ["Effortless action", "Wu-wei is an idea at the heart of Taoism, from ancient China. It's often translated as non-action, but it means not forcing things: acting so naturally that it feels effortless.", ["vs", ["Forcing", "Rowing against the current"], ["Wu-wei", "Steering with the current"]]],
    ["Be like water", "The Tao Te Ching, linked to the sage Laozi, praises water. It's soft and yields to everything, yet it wears away rock. The Tao, or Way, is the natural course of things.", ["flow", ["Soft", "Yielding", "Patient", "Wears away stone"]]],
    ["The paradox", "Try hard to fall asleep and you'll stay awake. Zhuangzi tells of a cook whose knife never blunts, as he cuts where the gaps are. He reached that ease through years of practice. So first train, then let go.", ["flow", ["Practise", "Absorb the skill", "Let go", "Ease"]]] ],
    qs: [
    ["pick", "What does wu-wei really mean?", ["Acting without forcing", "Being lazy all day", "Winning at any cost"], "You still act, but in tune with the situation."],
    ["fill", "Wu-wei is a central idea in ___.", ["Taoism", "Stoicism", "Hinduism"], "It also influenced Chinese art, politics and Zen."],
    ["pick", "Which image does the Tao Te Ching use for quiet strength?", ["Water", "Iron", "Fire"], "Nothing is softer, yet nothing is better at wearing down what is hard."],
    ["pick", "Which one is the best example of wu-wei?", ["A skilled dancer lost in the music", "A beginner gripping the pen tightly", "Someone ordering themselves to relax"], "Skill has become second nature."],
    ["true", "Zhuangzi's cook became skilful without any practice.", false, "He describes years of work before cutting became effortless."] ] },
  { t: "Death", d: "How we understand it, and live with it", g: 1, cards: [
    ["What it is", "For most of history, death meant that the heart and breathing had stopped. Today doctors can sometimes restart them, so many countries also define death as the permanent loss of all brain function.", ["vs", ["Older definition", "Heart and breath stop"], ["Added since the 1960s", "Brain function is lost for good"]]],
    ["Should we fear it?", "Epicurus said no: where death is, I am not, so there's nothing to suffer. Others reply that death is bad because of what it takes away. For Heidegger, knowing that we'll die can push us to live truly.", ["vs", ["Epicurus", "Nothing to fear"], ["The reply", "It takes away good things"]]],
    ["Grief has no timetable", "The famous five stages were first described in people who were dying, not grieving. Research finds that grief varies widely and doesn't follow fixed steps. Company, ritual and talking help many people.", ["flow", ["Loss", "Grief, in your own way", "Life grows around it"]]] ],
    qs: [
    ["pick", "Why did the definition of death change in the 20th century?", ["Machines could keep hearts and lungs going", "People began to live for ever", "Hospitals ran out of space"], "Brain death became an important addition."],
    ["pick", "What was Epicurus' argument?", ["We won't be there to suffer it", "Death can be avoided", "The gods will punish us"], "He wanted to free people from needless fear."],
    ["true", "Everyone grieves in the same five stages.", false, "There's no correct order or schedule."],
    ["fill", "The Mexican festival honouring the dead is the Day of the ___.", ["Dead", "Sun", "Stars"], "Families welcome back their loved ones with food, flowers and photos."],
    ["pick", "What helps many grieving people?", ["Support from others", "Being told to move on", "Hiding all their feelings"], "If grief feels unbearable or won't ease, it's worth asking a professional for help."] ] },
  { t: "-isms of thought", d: "Existentialism, nihilism and friends", cards: [
    ["What does -ism mean?", "The ending -ism, from Greek, turns a word into a belief, practice or movement. Philosophy is full of them. They're handy labels, but real thinkers rarely fit neatly inside one.", ["flow", ["Ideal", "+ ism", "Idealism"]]],
    ["Is there a meaning?", "Nihilism says that life has no built-in meaning. Existentialists such as Sartre reply that we have to create our own. Camus, writing on the absurd, said to live fully in spite of it.", ["vs", ["Nihilism", "There's no meaning"], ["Existentialism", "So make your own"]]],
    ["How should we live?", "Hedonism puts pleasure first, though Epicurus meant calm and friendship, not excess. Altruism puts others first. Pragmatism asks which ideas work in practice.", ["flow", ["Hedonism: pleasure", "Altruism: others", "Pragmatism: what works"]]] ],
    qs: [
    ["match", "Match each -ism to its core idea.", [["Nihilism", "Nothing has built-in meaning"], ["Hedonism", "Pleasure is the main good"], ["Altruism", "Others come first"]]],
    ["pick", "What would an existentialist say?", ["You create your own meaning", "Your fate is written in the stars", "Only money matters"], "Sartre wrote that existence precedes essence."],
    ["fill", "Judging ideas by how well they work is ___.", ["pragmatism", "pessimism", "pacifism"], "William James was one of its best-known supporters."],
    ["true", "Epicurus recommended endless feasting.", false, "He praised simple food, friends and peace of mind."],
    ["pick", "Which writer is most linked with the absurd?", ["Albert Camus", "Karl Marx", "John Locke"], "He pictured Sisyphus, forever rolling his rock uphill, as happy."] ] } ] },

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
    ["true", "Electrons in an atom can have any energy at all.", false, "Only certain levels are allowed, which is why each element glows in its own colours."] ] },
  { t: "Nikola Tesla", d: "The inventor who lit the world", cards: [
    ["A mind full of machines", "Tesla was born in 1856 to a Serbian family in what is now Croatia. He moved to New York in 1884 and briefly worked for Thomas Edison. He's best known for his motor that ran on alternating current.", ["big", "1856 to 1943", "Tesla's life"]],
    ["The war of the currents", "Edison backed direct current, or DC, which was hard to send far. Tesla and Westinghouse backed alternating current, or AC, whose voltage is easy to change for long distances. AC won, and still feeds your sockets.", ["vs", ["DC", "Flows one way, as from a battery"], ["AC", "Switches direction many times a second"]]],
    ["Genius and legend", "Tesla also worked on radio, remote control and wireless power. His giant tower at Wardenclyffe was never finished, and he died in debt. Many wild claims about him online have no evidence behind them.", ["flow", ["AC motor", "Tesla coil", "Radio control", "Unfinished tower"]]] ],
    qs: [
    ["fill", "Tesla championed ___ current.", ["alternating", "direct", "static"], "His motor made AC useful for industry as well as lighting."],
    ["pick", "Why did AC win?", ["It's easier to send over long distances", "It's completely safe to touch", "It needs no wires"], "Transformers raise its voltage, which cuts losses along the line."],
    ["pick", "Who was Tesla's great rival in the war of the currents?", ["Thomas Edison", "Albert Einstein", "Isaac Newton"], "George Westinghouse was on Tesla's side."],
    ["true", "Tesla died a very rich man.", false, "He spent his last years in New York hotels, short of money."],
    ["pick", "What is named after him in physics?", ["The unit of magnetic field strength", "The unit of temperature", "A planet"], "Hospital MRI scanners are often 1.5 or 3 tesla."] ] },
  { t: "Quantum puzzles", d: "A cat, two linked particles and a new computer", cards: [
    ["Many states at once", "Before it's measured, a quantum particle can be in a superposition, a blend of possible states. Measure it and you get one result. The theory gives only the odds of each.", ["flow", ["Superposition", "Measurement", "One result"]]],
    ["Schrödinger's cat", "In 1935 Erwin Schrödinger imagined a cat whose life hangs on one atom. Must it be both alive and dead until we look? He meant to show how odd the theory sounds for everyday things, not to describe a real cat.", ["vs", ["Tiny particle", "Blends of states are real"], ["Actual cat", "We never see such a blend"]]],
    ["Linked at a distance", "Entangled particles give matching results however far apart they are. That can't be used to send a message faster than light. Quantum computers use entanglement and superposition for certain special problems.", ["vs", ["Bit", "0 or 1"], ["Qubit", "A blend of 0 and 1"]]] ],
    qs: [
    ["fill", "A blend of possible states is called a ___.", ["superposition", "supernova", "supercontinent"], "It lasts until the particle is measured or disturbed."],
    ["pick", "Why did Schrödinger invent his cat story?", ["To show how strange the theory seemed", "To test a new medicine", "To describe a real experiment"], "No cat was ever put in the box."],
    ["true", "Entanglement lets us send messages faster than light.", false, "Each side sees random results. The pattern appears only when they compare notes."],
    ["pick", "What is the quantum version of a bit called?", ["A qubit", "A quark", "A quasar"], "A quark is a particle, and a quasar is a very bright galaxy core."],
    ["true", "A quantum computer is faster at every task.", false, "It promises speed only for certain problems, such as simulating molecules."] ] } ] },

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
    ["true", "Renaissance artists usually painted whatever they liked, then looked for a buyer.", false, "Major works were mostly commissioned, often with a detailed contract."] ] },
  { t: "What does art mean?", d: "Who decides, and how to find it", cards: [
    ["Art without an artist's note", "Does a work mean what the artist intended, or what you see in it? In 1967 Roland Barthes argued that once a work is out in the world, its meaning is made by the audience.", ["vs", ["Artist's intention", "What was meant"], ["Viewer's response", "What you find"]]],
    ["Reading symbols", "Older paintings are full of signs their first viewers knew. A skull means that life is short. A dog often stands for loyalty. A lily suggests purity. Learning a few opens up a whole museum.", ["flow", ["Skull: death", "Dog: loyalty", "Lily: purity"]]],
    ["Why make it at all?", "People have made art to worship, remember, protest, show off, comfort and play. Picasso's Guernica, from 1937, cried out against the bombing of a town. Try three questions: what do I see, what do I feel, and why?", ["flow", ["What do I see?", "What do I feel?", "Why?"]]] ],
    qs: [
    ["match", "Match each symbol to its usual meaning.", [["Skull", "Life is short"], ["Dog", "Loyalty"], ["Scales", "Justice"]]],
    ["pick", "What did Barthes argue?", ["The audience makes the meaning", "Only the artist knows the meaning", "Art should have no meaning"], "His essay is called The Death of the Author."],
    ["fill", "Picasso's great anti-war painting is ___.", ["Guernica", "Sunflowers", "The Scream"], "It responds to the bombing of a Basque town in 1937."],
    ["true", "There's only one correct meaning for each artwork.", false, "Some readings have better evidence than others, but several can be good."],
    ["pick", "What is the best first step with a puzzling artwork?", ["Describe what you actually see", "Read the price tag", "Decide if it's good"], "Looking closely gives you something to reason from."] ] } ] },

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
    ["match", "Match each term to its meaning.", [["Phishing", "Tricking you with fake messages"], ["Encryption", "Scrambling data with a key"], ["Malware", "Software meant to harm"]]] ] },
  { t: "AI today", d: "What it can do, and what to ask of it", cards: [
    ["How we got here", "The term artificial intelligence dates from the 1950s. Progress came in waves of hype and disappointment. Large amounts of data, faster chips and a design called the transformer, from 2017, brought today's chatbots.", ["flow", ["1950s: the name", "1997: chess champion beaten", "2017: transformers", "2022: ChatGPT"]]],
    ["Narrow and general", "Today's systems can write, translate, code and spot patterns in scans. Artificial general intelligence would match people across nearly any task. Experts disagree on when it will come, or if it will.", ["vs", ["Today's AI", "Strong at many tasks, patchy at others"], ["General AI", "Would match people almost everywhere"]]],
    ["Questions worth asking", "Who is responsible when it goes wrong? Whose work was it trained on? What happens to jobs? Is that video real? And how do we make sure that powerful systems do what people actually want?", ["flow", ["Safety", "Fairness", "Jobs", "Truth"]]] ],
    qs: [
    ["order", "Put these in order.", ["The term AI is coined", "Computer beats chess champion", "Transformer design published", "ChatGPT released"], "1950s, 1997, 2017 and 2022."],
    ["pick", "What would \"general\" AI mean?", ["Matching people at nearly any task", "Being sold in every shop", "Working only for the army"], "Definitions vary, which is one reason why forecasts do too."],
    ["fill", "A realistic fake video made with AI is called a ___.", ["deepfake", "deep dive", "screensaver"], "Check where a clip comes from before you share it."],
    ["true", "A chatbot looks up every answer in a database of facts.", false, "By default it generates text from learned patterns. Some can also search the web."],
    ["pick", "What is the \"alignment\" problem?", ["Making AI do what people really want", "Lining up computer chips", "Fixing crooked text"], "A system can follow instructions and still miss the point."] ] },
  { t: "Homo Deus", d: "Harari's book on where humans may be heading", cards: [
    ["The big idea", "In Homo Deus, published in Hebrew in 2015 and in English in 2016, historian Yuval Noah Harari argues that humans have greatly reduced famine, plague and war. He asks what we'll aim for next.", ["vs", ["Old goals", "Survive famine, plague and war"], ["New goals", "Long life, happiness, godlike power"]]],
    ["From Sapiens to Deus", "Homo deus means \"god man\". Harari imagines people upgrading themselves with biotechnology and computers. A danger he sees is that only the rich could afford it, splitting humanity in two.", ["flow", ["Homo sapiens", "Biotech and AI", "Homo deus?"]]],
    ["Trusting the data", "He describes a possible new belief, dataism, in which algorithms know us better than we know ourselves. Critics find his claims too sweeping. He says they're possibilities to discuss, not prophecies.", ["vs", ["Harari", "Algorithms may take over our choices"], ["Critics", "Too sweeping, too certain"]]] ],
    qs: [
    ["pick", "Who wrote Homo Deus?", ["Yuval Noah Harari", "Stephen Hawking", "Isaac Asimov"], "His earlier bestseller was Sapiens."],
    ["fill", "Homo deus means \"___ man\".", ["god", "wise", "working"], "Homo sapiens means wise man."],
    ["pick", "What does Harari warn that upgrades could cause?", ["A deep split between rich and poor", "The return of the dinosaurs", "The end of all music"], "Biological inequality could be harder to undo than economic inequality."],
    ["fill", "Faith in data and algorithms is what he calls ___.", ["dataism", "Taoism", "dadaism"], "Dadaism was an art movement."],
    ["true", "Harari presents the book as a certain prediction.", false, "He calls the scenarios possibilities, and hopes that discussing them can change them."] ] } ] },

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
    ["true", "The blues had a big influence on rock and roll.", true, "Early rock and roll borrowed its chord patterns and singing style."] ] },
  { t: "Why music moves us", d: "Chills, memories and dancing", cards: [
    ["Expect, wait, reward", "Your brain constantly guesses what comes next. Songs play with that, building tension and then releasing it. When a favourite passage gives you chills, the brain's reward system releases dopamine.", ["flow", ["Expect", "Tension", "Release", "Pleasure"]]],
    ["The soundtrack of your teens", "People tend to remember most strongly the music they heard between about 10 and 30. It's tied to first loves, friends and finding out who you are. Familiar songs can reach even some people with dementia.", ["big", "10 to 30", "the ages whose songs stay with us most"]],
    ["Moving together", "Every known culture has music. Singing or dancing in time makes people feel closer and more willing to cooperate. That may be one reason why music exists at all.", ["flow", ["Shared beat", "Moving together", "Feeling close"]]] ],
    qs: [
    ["pick", "What gives a favourite song its thrill?", ["Building up and meeting expectations", "Being as loud as possible", "Having no pattern"], "Too predictable is dull, and too random is confusing."],
    ["fill", "The brain chemical linked to musical chills is ___.", ["dopamine", "melatonin", "insulin"], "It's also involved in the pleasure of food."],
    ["true", "Some cultures have no music at all.", false, "Music has been found in every known society."],
    ["pick", "Which songs do people tend to remember best?", ["Those from their youth", "Those from last week", "Those from their sixties"], "Researchers call it the reminiscence bump."],
    ["true", "Moving in time with others can make people feel closer.", true, "Studies find it even with strangers."] ] } ] },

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
    ["pick", "Which languages change over time?", ["All living languages", "Only unwritten ones", "Only English"], "Writing may slow some changes, but it doesn't stop them."] ] },
  { t: "Etymology", d: "Word detectives at work", cards: [
    ["Every word has a past", "Etymology is the study of where words come from. \"Muscle\" comes from the Latin for little mouse, perhaps because a flexing muscle looks like one under the skin.", ["flow", ["Latin mus, mouse", "musculus, little mouse", "muscle"]]],
    ["Learn the parts", "Many words are built from Greek and Latin pieces. If tele means far and phone means sound, a telephone is far sound. Know a few dozen parts and you can work out thousands of words.", ["vs", ["bio + logy", "Life + study"], ["geo + graphy", "Earth + writing"]]],
    ["Beware of a good story", "Neat tales about word origins are often false. \"Posh\" doesn't come from \"port out, starboard home\". There's no record of that phrase in use. Etymologists look for the earliest written evidence.", ["vs", ["Folk etymology", "A charming story"], ["Real etymology", "Dated written evidence"]]] ],
    qs: [
    ["fill", "\"Muscle\" comes from the Latin for little ___.", ["mouse", "muffin", "mountain"], "In several other languages too, the words are related."],
    ["match", "Match each word part to its meaning.", [["Tele", "Far"], ["Bio", "Life"], ["Geo", "Earth"]]],
    ["pick", "If philo means love and sophia means wisdom, what is philosophy?", ["Love of wisdom", "Study of love", "Fear of wisdom"], "Philadelphia means brotherly love, from the same root."],
    ["true", "\"Posh\" stands for \"port out, starboard home\".", false, "It's a popular story with no evidence. The real origin is uncertain."],
    ["pick", "What do etymologists trust most?", ["Early written evidence", "The funniest explanation", "Whatever is most repeated"], "Origins that spell out an acronym are especially suspect."] ] } ] },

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
    ["pick", "Which is the likeliest reason that children with bigger feet read better?", ["They're older", "Feet help reading", "Reading grows feet"], "Age drives both, so it's a hidden third factor."] ] },
  { t: "What is infinity?", d: "A hotel that's full, but never too full", cards: [
    ["Endless, not just big", "A trillion is no closer to infinity than one is. Infinity isn't a place at the end of the numbers. It means that there's no end. Aristotle separated a process that never stops from a finished infinite thing.", ["vs", ["Potential infinity", "Counting that never stops"], ["Actual infinity", "All of the numbers at once"]]],
    ["Hilbert's hotel", "Picture a hotel with infinitely many rooms, all full. A new guest arrives. Ask everyone to move up one room, and room 1 is free. Infinity plus one is still infinity.", ["flow", ["All rooms full", "Everyone moves up one", "Room 1 is free"]]],
    ["Is anything truly infinite?", "In maths, yes. In nature, we don't know. Space may go on for ever, or not. Physicists who find an infinity in their sums often take it as a sign that a theory has broken down.", ["vs", ["In maths", "Infinity is well defined"], ["In nature", "Nobody knows"]]] ],
    qs: [
    ["true", "A trillion is closer to infinity than ten is.", false, "However far you go, there's just as endless a way ahead."],
    ["pick", "How does the full hotel fit one more guest?", ["Everyone moves up one room", "Someone sleeps in the lobby", "It builds another floor"], "It works because there's no last room."],
    ["pick", "Which set is bigger, all whole numbers or just the even ones?", ["They're the same size", "All whole numbers", "The even ones"], "You can pair each number with its double, with none left over."],
    ["fill", "The mathematician who compared sizes of infinity was Georg ___.", ["Cantor", "Hegel", "Handel"], "Many colleagues rejected his ideas at first."],
    ["true", "We know for certain that the universe is infinite.", false, "Measurements fit an infinite universe, but also a very large finite one."] ] },
  { t: "Pythagoras, pi and primes", d: "Three ideas worth knowing", cards: [
    ["Pythagoras", "In a triangle with a right angle, the squares of the two short sides add up to the square of the longest. Babylonians knew the pattern over a thousand years before Pythagoras. It's how we work out distances.", ["big", "3² + 4² = 5²", "9 + 16 = 25"]],
    ["Pi", "Measure round any circle, divide by the distance across it, and you always get about 3.14159. The digits of pi go on for ever without settling into a repeating pattern.", ["bars", [["Across", 1, "1"], ["Around", 3.14, "about 3.14"]]]],
    ["Primes", "A prime can be divided only by 1 and itself: 2, 3, 5, 7, 11 and so on. Euclid proved that they never run out. Multiplying two huge primes is easy, but undoing it is very hard, which helps to protect data online.", ["vs", ["Easy", "Multiply two huge primes"], ["Very hard", "Find them again from the answer"]]] ],
    qs: [
    ["pick", "A right-angled triangle has short sides of 3 and 4. How long is the longest?", ["5", "7", "12"], "9 plus 16 is 25, and the square root of 25 is 5."],
    ["fill", "The distance round a circle divided by the distance across is ___.", ["pi", "phi", "e"], "It's the same for every circle."],
    ["pick", "Which of these is a prime number?", ["13", "9", "15"], "9 is 3 times 3, and 15 is 3 times 5."],
    ["true", "There's a largest prime number.", false, "Euclid proved over 2,000 years ago that there are endlessly many."],
    ["true", "The number 1 is a prime.", false, "A prime has exactly two divisors. The number 1 has only one."] ] } ] },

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
    ["match", "Match each relationship to an example.", [["Mutualism", "Bee and flower"], ["Parasitism", "Tick and deer"], ["Predation", "Owl and mouse"]]] ] },
  { t: "Ornithology", d: "The science of birds", cards: [
    ["Living dinosaurs", "Birds are descended from small feathered dinosaurs, so scientists count them as dinosaurs themselves. There are about 11,000 species, from the bee hummingbird, at around 2 grams, to the ostrich, at over 100 kilograms.", ["big", "11,000", "species of birds, roughly"]],
    ["Built to fly", "Hollow but strong bones, light beaks and stiff feathers help birds to fly. Air flows through their lungs in one direction, so they get plenty of oxygen, even when flying high over mountains.", ["vs", ["Feathers for flight", "Stiff and shaped like a wing"], ["Feathers for warmth", "Soft and fluffy down"]]],
    ["Champion travellers", "Arctic terns fly from the Arctic to the Antarctic and back every year. Birds find their way by the Sun, the stars, landmarks and Earth's magnetic field. Watching birds is a science that anyone can join.", ["flow", ["Arctic summer", "Fly south", "Antarctic summer", "Fly north"]]] ],
    qs: [
    ["fill", "An ornithologist studies ___.", ["birds", "bones", "bees"], "The Greek word ornis means bird."],
    ["true", "Birds are living dinosaurs.", true, "They come from the same group as Velociraptor."],
    ["pick", "Which bird travels between the Arctic and the Antarctic each year?", ["The Arctic tern", "The robin", "The ostrich"], "It sees more daylight than any other animal."],
    ["pick", "What do birds use to find their way?", ["Sun, stars and Earth's magnetic field", "Only their sense of smell", "The sound of aeroplanes"], "They combine several senses."],
    ["match", "Match each bird to its claim to fame.", [["Ostrich", "Largest living bird"], ["Peregrine falcon", "Fastest dive"], ["Emperor penguin", "Breeds in Antarctic winter"]]] ] } ] },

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
    ["order", "Put these in order, starting with an election campaign.", ["Parties campaign", "People vote", "Votes are counted", "A government forms"], "In proportional systems, the last step can take weeks."] ] },
  { t: "What is power?", d: "How some people get others to do things", cards: [
    ["Three faces of power", "Power can be winning a decision. It can be keeping an issue off the agenda. Or it can be shaping what people want, so that they never object. The last is the hardest to see.", ["flow", ["Win the vote", "Set the agenda", "Shape what people want"]]],
    ["Force or authority", "Max Weber asked why people obey without being forced. He named three sources of authority: tradition, a leader's charisma, and legal rules. People obey an office, not just the person who holds it.", ["flow", ["Tradition", "Charisma", "Legal rules"]]],
    ["Hard and soft", "A country can push with armies and money, or attract with its culture and values. Joseph Nye called the second soft power. Ordinary people have power too, when enough of them act together.", ["vs", ["Hard power", "Force and payment"], ["Soft power", "Attraction and example"]]] ],
    qs: [
    ["pick", "Which is an example of soft power?", ["Films that make people admire a country", "A naval blockade", "Trade sanctions"], "It works through attraction, not pressure."],
    ["match", "Match each source of authority to an example.", [["Tradition", "A hereditary king"], ["Charisma", "An inspiring rebel leader"], ["Legal rules", "An elected mayor"]]],
    ["fill", "\"Power tends to ___,\" wrote Lord Acton.", ["corrupt", "vanish", "improve"], "He went on: \"and absolute power corrupts absolutely.\""],
    ["pick", "A committee never lets a topic be discussed. What kind of power is that?", ["Setting the agenda", "Winning the vote", "Using charisma"], "Nothing is decided, so it's easy to miss."],
    ["true", "People without high office have no power.", false, "Strikes, boycotts and mass protest have changed laws and toppled rulers."] ] },
  { t: "The big -isms", d: "Capitalism, socialism, fascism and more", cards: [
    ["Who owns what?", "Under capitalism, businesses are mostly private and markets set prices. Socialism wants key resources to be owned or controlled by society. Communism aims at a classless society with shared ownership. Most countries mix elements.", ["vs", ["Capitalism", "Private ownership, markets"], ["Socialism", "Social ownership or control"]]],
    ["How free should people be?", "Liberalism puts individual rights first. Conservatism values tradition and gradual change. Anarchism wants to do without the state. Words shift by country: liberal means different things in the US and in Europe.", ["flow", ["Liberalism: rights", "Conservatism: tradition", "Anarchism: no state"]]],
    ["When the state is everything", "Fascism glorifies the nation and a strong leader, and crushes opposition. It arose in Italy under Mussolini. Totalitarian states of different kinds have tried to control every part of life.", ["vs", ["Nationalism", "Loyalty to the nation"], ["Fascism", "Nation above all, dissent crushed"]]] ],
    qs: [
    ["match", "Match each -ism to its core idea.", [["Capitalism", "Private ownership"], ["Liberalism", "Individual rights"], ["Anarchism", "No state"]]],
    ["pick", "Where did fascism first take power?", ["Italy", "Spain", "Japan"], "Mussolini became prime minister in 1922."],
    ["true", "Most countries have economies that mix markets and public services.", true, "Pure versions of any system are rare."],
    ["fill", "Equal rights for women is the aim of ___.", ["feminism", "federalism", "formalism"], "Its first great campaigns were for the vote."],
    ["pick", "What does conservatism usually stress?", ["Tradition and gradual change", "The end of private property", "Rule by scientists"], "Edmund Burke is often seen as a founding thinker."] ] } ] },

{ id: "wars", name: "World wars", tag: "How the world went to war twice, and tried to make peace", c: "#3d4a3a", on: "#ffffff", lessons: [
  { t: "The First World War", d: "How one shooting led to a world war", g: 1, cards: [
    ["A chain of alliances", "On 28 June 1914 a Bosnian Serb shot Archduke Franz Ferdinand, heir to Austria-Hungary, in Sarajevo. Within weeks, alliances and rival ambitions had pulled most of Europe's great powers into war.", ["flow", ["Assassination in Sarajevo", "Austria attacks Serbia", "Alliances join in", "World war"]]],
    ["Two sides", "The Allies included France, Britain, Russia and later Italy and the United States. The Central Powers were Germany, Austria-Hungary, the Ottoman Empire and Bulgaria.", ["vs", ["Allies", "France, Britain, Russia, Italy, US, Japan"], ["Central Powers", "Germany, Austria-Hungary, Ottomans, Bulgaria"]]],
    ["Stuck in the mud", "In the west, machine guns and artillery made attacking deadly, so armies dug trenches that barely moved for years. Around 9 to 10 million soldiers died. The guns stopped on 11 November 1918.", ["big", "1914 to 1918", "four years of war"]] ],
    qs: [
    ["pick", "Whose assassination set off the crisis?", ["Archduke Franz Ferdinand", "Tsar Nicholas II", "Kaiser Wilhelm II"], "He was heir to the throne of Austria-Hungary."],
    ["pick", "Which country fought with the Central Powers?", ["The Ottoman Empire", "Italy", "Japan"], "Italy and Japan were both on the Allied side in this war."],
    ["fill", "Fighting on the Western Front was mostly ___ warfare.", ["trench", "naval", "desert"], "Defensive weapons were so strong that armies had to dig in."],
    ["order", "Put these events in order.", ["Franz Ferdinand is shot", "Germany invades Belgium", "The United States joins", "The armistice"], "June 1914, August 1914, April 1917 and November 1918."],
    ["true", "Russia fought on until the armistice in 1918.", false, "After the 1917 revolutions it left the war, with a separate peace in March 1918."] ] },
  { t: "The Treaty of Versailles", d: "The peace that didn't last", cards: [
    ["Peace in a palace", "The treaty with Germany was signed at Versailles, near Paris, on 28 June 1919, five years to the day after Sarajevo. Other treaties dealt with Germany's allies.", ["big", "28 June 1919", "the Treaty of Versailles is signed"]],
    ["What Germany lost", "Germany gave up land and all its colonies, and its army was capped at 100,000. It had to accept responsibility for the war's damage and pay reparations. Many Germans felt humiliated.", ["flow", ["Land lost", "Army cut", "Blame accepted", "Payments owed"]]],
    ["A new map and a weak League", "Old empires broke up, and countries such as Poland and Czechoslovakia appeared. A League of Nations was set up to prevent wars, but the United States never joined and it had no army.", ["vs", ["The hope", "Nations settle disputes by talking"], ["The problem", "No army and key powers missing"]]] ],
    qs: [
    ["fill", "The treaty was signed in the palace of ___.", ["Versailles", "Buckingham", "Potsdam"], "Germany's empire had been proclaimed in the same hall in 1871."],
    ["pick", "What did the treaty do to Germany's army?", ["Limited it to 100,000 men", "Merged it with France's army", "Left it unchanged"], "It also banned tanks and an air force."],
    ["true", "The United States was a leading member of the League of Nations.", false, "President Wilson championed it, but the US Senate refused to join."],
    ["pick", "Do historians think that the treaty alone caused the Second World War?", ["No, it was one factor among several", "Yes, nearly all of them do", "No, it had nothing to do with it"], "The Great Depression, weak responses and Hitler's own aims mattered greatly."],
    ["match", "Match each empire to what followed.", [["Austria-Hungary", "Split into new states"], ["Ottoman Empire", "Turkey and mandates"], ["Russian Empire", "Soviet Union"]]] ] },
  { t: "The rise of the Nazis", d: "How a democracy was dismantled", g: 1, cards: [
    ["Out of crisis", "The Nazi Party was small until the Great Depression left millions of Germans jobless. Hitler blamed Jews, communists and the Versailles treaty, and promised to restore national pride.", ["bars", [["1928 election", 2.6, "2.6%"], ["July 1932 election", 37.3, "37.3%"]]]],
    ["From chancellor to dictator", "The Nazis never won a majority in a free election. Conservatives thought they could control Hitler, and he was made chancellor in January 1933. Within months he had emergency powers and had banned other parties.", ["flow", ["Chancellor", "Reichstag fire", "Enabling Act", "One-party state"]]],
    ["Rule by fear and lies", "Propaganda filled radio, schools and cinema. Opponents were sent to camps. The Nuremberg Laws of 1935 stripped Jews of citizenship. Racism was at the heart of Nazi beliefs from the start.", ["vs", ["Propaganda", "Controls what people hear"], ["Terror", "Silences those who object"]]] ],
    qs: [
    ["pick", "What most helped the Nazis grow after 1929?", ["Mass unemployment in the Depression", "A victory in a foreign war", "The support of the Soviet Union"], "Their vote rose from under 3% to over 37% in four years."],
    ["true", "Hitler was made chancellor after winning over half the votes.", false, "He was appointed. The Nazis' best free result was about 37%."],
    ["order", "Put these steps in order.", ["Hitler becomes chancellor", "Reichstag fire", "Enabling Act", "Nuremberg Laws"], "January, February and March 1933, then September 1935."],
    ["fill", "The Enabling Act let Hitler make laws without ___.", ["parliament", "money", "the army"], "It ended democracy in Germany by a vote held under threats."],
    ["pick", "What did the Nuremberg Laws do?", ["Took citizenship from Jews", "Gave workers the vote", "Ended the First World War"], "They made persecution part of the law."] ] },
  { t: "The Second World War", d: "The deadliest conflict in history", g: 1, cards: [
    ["War spreads", "Germany invaded Poland on 1 September 1939. By mid-1940 it had taken much of western Europe. In 1941 it attacked the Soviet Union, and Japan, already at war in China, attacked the US and European colonies.", ["flow", ["Poland 1939", "France 1940", "USSR 1941", "Pacific 1941"]]],
    ["The tide turns", "In 1942 and 1943 the Axis was stopped at Midway, El Alamein and Stalingrad. In June 1944 the Allies landed in Normandy while Soviet armies pushed from the east.", ["vs", ["Main Allies", "Britain, Soviet Union, US, China"], ["Main Axis powers", "Germany, Italy, Japan"]]],
    ["A cost beyond counting", "Something like 70 to 85 million people died, and most were civilians. The Soviet Union and China suffered the most deaths. Germany surrendered in May 1945, and Japan in August.", ["bars", [["Soviet Union", 27, "about 27 million"], ["China", 17, "15 to 20 million"], ["Poland", 6, "about 6 million"]]]] ],
    qs: [
    ["fill", "The war in Europe began when Germany invaded ___.", ["Poland", "France", "Norway"], "Britain and France declared war two days later."],
    ["order", "Put these events in order.", ["Fall of France", "Attack on Pearl Harbor", "Germans surrender at Stalingrad", "D-Day landings"], "1940, 1941, 1943 and 1944."],
    ["true", "Most of those killed were soldiers.", false, "Civilians made up the majority, through bombing, massacre, hunger and disease."],
    ["pick", "Which country lost the most people?", ["The Soviet Union", "The United States", "Britain"], "Estimates are around 27 million, soldiers and civilians together."],
    ["match", "Match each battle to its place.", [["Stalingrad", "Soviet Union"], ["El Alamein", "Egypt"], ["Midway", "Pacific Ocean"]]] ] },
  { t: "Which side were they on?", d: "Countries that switched, stayed out or had no choice", cards: [
    ["Italy and Japan changed sides", "Both fought with the Allies in the First World War. By 1940 both had joined Germany in the Axis. Italy then switched again in 1943, after Mussolini fell.", ["vs", ["First World War", "Italy and Japan with the Allies"], ["Second World War", "Italy and Japan with Germany"]]],
    ["Staying out", "Switzerland, Sweden and Spain stayed neutral in both wars. Neutrality didn't always work: Belgium was invaded twice, and the Netherlands, Norway and Denmark were overrun in 1940.", ["flow", ["Neutral", "Useful location", "Invaded"]]],
    ["Empires brought the world in", "Millions of people under colonial rule served in wars they hadn't chosen. India sent more than a million overseas in the first war, and its army grew to about 2.5 million in the second.", ["bars", [["Indians overseas, first war", 1.1, "over 1 million"], ["Indian Army, second war", 2.5, "about 2.5 million"]]]] ],
    qs: [
    ["true", "Japan fought against Germany in the First World War.", true, "It was an Allied power and seized German colonies in Asia and the Pacific."],
    ["match", "Match each country to its record.", [["Italy", "Allied, then Axis"], ["Germany", "Lost both wars"], ["Switzerland", "Neutral in both"]]],
    ["pick", "Which neutral country was invaded in both wars?", ["Belgium", "Sweden", "Spain"], "It lay on Germany's route to France."],
    ["pick", "How did India come to be in both wars?", ["Britain ruled it and brought it in", "It had a treaty with France", "It was attacked by Germany"], "In 1939 the viceroy declared war without consulting Indian leaders."],
    ["fill", "In the second war, Turkey stayed ___ until 1945.", ["neutral", "occupied", "Axis"], "Its predecessor, the Ottoman Empire, had been on the losing side in the first."] ] },
  { t: "The Holocaust", d: "The murder of six million Jews", g: 1, cards: [
    ["What happened", "Nazi Germany and its collaborators murdered six million Jews, about two thirds of the Jews of Europe. It was planned, organised and carried out by a modern state, with many people taking part.", ["big", "6 million", "Jewish people murdered"]],
    ["It came in steps", "It began with hateful words and unfair laws. Then came violence, forced ghettos, mass shootings and finally camps built for killing. At Auschwitz alone, about 1.1 million people were murdered.", ["flow", ["Exclusion", "Violence", "Ghettos", "Mass murder"]]],
    ["Other victims, and memory", "The Nazis also murdered Roma, disabled people, Polish civilians, Soviet prisoners, gay men, political opponents and others. Survivors' testimony, documents and the sites themselves record what was done.", ["big", "27 January", "the day Auschwitz was liberated in 1945, now a day of remembrance"]] ],
    qs: [
    ["fill", "The Nazis murdered about ___ million Jews.", ["six", "one", "three"], "This was about two thirds of all the Jews in Europe."],
    ["order", "Put these steps in the order they happened.", ["Anti-Jewish laws", "Violence of November 1938", "Forced ghettos", "Death camps"], "Each step made the next easier for others to accept or ignore."],
    ["true", "The Holocaust was the work of only a few people.", false, "It needed officials, police, railways, companies and collaborators in many countries."],
    ["pick", "Which group did the Nazis also target for murder?", ["The Roma", "The Swiss", "The Austrian nobility"], "Hundreds of thousands of Roma and Sinti were killed."],
    ["pick", "How do we know what happened?", ["From documents, testimony and physical evidence", "Only from Allied newspapers", "Only from films made later"], "Much of the evidence comes from the Nazis' own records."] ] },
  { t: "Pearl Harbor", d: "The attack that brought America in", g: 1, cards: [
    ["Why Japan struck", "Japan was fighting in China and wanted South-East Asia's oil and rubber. In 1941 the US cut off its oil. Japan's leaders gambled on crippling the US Pacific Fleet in one blow.", ["flow", ["War in China", "US oil embargo", "Plan to seize resources", "Surprise attack"]]],
    ["Sunday morning", "On 7 December 1941, hundreds of Japanese aircraft attacked the naval base in Hawaii. They killed 2,403 Americans and sank or damaged many ships. The US aircraft carriers were away at sea.", ["big", "2,403", "Americans killed"]],
    ["What it changed", "The US declared war on Japan the next day. Germany and Italy then declared war on the US. At home, about 120,000 Japanese Americans were forced into camps, for which the US later apologised.", ["flow", ["7 Dec: attack", "8 Dec: US declares war", "11 Dec: Germany declares war"]]] ],
    qs: [
    ["pick", "Why did Japan's leaders feel pressed for time?", ["The US had cut off its oil", "Its army was marching on Moscow", "Hawaii had attacked Japan"], "Without oil, its navy would soon have been unable to operate."],
    ["fill", "Pearl Harbor is in ___.", ["Hawaii", "California", "the Philippines"], "Hawaii was then a US territory and not yet a state."],
    ["pick", "Which important ships escaped the attack?", ["The aircraft carriers", "The battleships", "All of the destroyers"], "Six months later, carriers decided the Battle of Midway."],
    ["true", "Germany declared war on the US after the attack.", true, "It did so on 11 December, which tied the two wars together."],
    ["pick", "What happened to many Japanese Americans?", ["They were forced into camps", "They were given medals and homes", "They were sent to Germany"], "Most were US citizens. The government formally apologised in 1988."] ] },
  { t: "Hiroshima and Nagasaki", d: "The only nuclear attacks in war", g: 1, cards: [
    ["Two cities", "On 6 August 1945 the US dropped an atomic bomb on Hiroshima. Three days later it bombed Nagasaki. By the end of 1945, about 140,000 people had died in Hiroshima and 70,000 in Nagasaki.", ["bars", [["Hiroshima", 140, "about 140,000"], ["Nagasaki", 70, "about 70,000"]]]],
    ["The debate", "Some argue that the bombs ended the war sooner and avoided an invasion. Others say Japan was close to surrender, that the Soviet attack mattered as much, or that killing civilians this way can't be justified.", ["vs", ["In defence", "Shortened the war, avoided invasion"], ["Against", "Mass killing of civilians, other options"]]],
    ["The survivors", "Survivors are known as hibakusha. Many suffered burns, radiation sickness, cancers and discrimination. Their campaign against nuclear weapons won the Nobel Peace Prize in 2024.", ["big", "2024", "Nobel Peace Prize for the survivors' group"]] ],
    qs: [
    ["order", "Put these events in order.", ["Germany surrenders", "Hiroshima is bombed", "Nagasaki is bombed", "Japan announces surrender"], "8 May, 6 August, 9 August and 15 August 1945."],
    ["fill", "Survivors of the bombings are called ___.", ["hibakusha", "samurai", "kamikaze"], "The word means people affected by the bomb."],
    ["true", "Everyone who died was killed on the day itself.", false, "Many died in the following weeks and months from burns, injuries and radiation."],
    ["pick", "What else happened in the same week as the bombings?", ["The Soviet Union attacked Japan's forces", "Italy joined the Axis", "The League of Nations was founded"], "It invaded Japanese-held Manchuria on 9 August."],
    ["pick", "Do historians agree about whether the bombings were necessary?", ["No, it's still debated", "Yes, all say they were", "Yes, all say they weren't"], "They disagree about Japan's intentions, the alternatives and the ethics."] ] },
  { t: "Peace after 1945", d: "Treaties, trials and the United Nations", cards: [
    ["Not one treaty, but many", "Treaties with Italy, Romania, Hungary, Bulgaria and Finland were signed in Paris in 1947. Japan's came in 1951. Divided Germany got its final settlement only in 1990, just before it reunited.", ["flow", ["1947 Paris treaties", "1951 Japan", "1990 Germany"]]],
    ["Leaders on trial", "At Nuremberg, leading Nazis were tried for aggressive war, war crimes and crimes against humanity. The trials helped to establish that following orders isn't an automatic excuse.", ["big", "1945 to 1946", "the main Nuremberg trial"]],
    ["Building something sturdier", "The United Nations was founded in 1945. The Universal Declaration of Human Rights followed in 1948. US aid helped rebuild western Europe, and former enemies France and Germany began to tie their economies together.", ["vs", ["After 1918", "Payments and resentment"], ["After 1945", "Rebuilding and shared institutions"]]] ],
    qs: [
    ["fill", "The organisation founded in 1945 to keep the peace is the ___.", ["United Nations", "League of Nations", "European Union"], "It replaced the League, which had failed to stop the war."],
    ["pick", "Where were leading Nazis put on trial?", ["Nuremberg", "Versailles", "Geneva"], "It had been the site of the party's giant rallies."],
    ["true", "Germany signed its final peace settlement in 1945.", false, "It surrendered in 1945, but the final settlement came in 1990."],
    ["order", "Put these in order.", ["United Nations founded", "Paris peace treaties", "Declaration of Human Rights", "Peace treaty with Japan"], "1945, 1947, 1948 and 1951."],
    ["pick", "How did the approach after 1945 differ most from 1919?", ["More focus on rebuilding former enemies", "Heavier fines for every country", "No international organisation"], "Aid and economic ties gave former enemies a stake in peace."] ] } ] },

{ id: "empires", name: "Empires", tag: "How they rise, rule and fall apart", c: "#8a1c2b", on: "#ffffff", lessons: [
  { t: "What makes an empire?", d: "Conquest, control and consent", cards: [
    ["Ruling many peoples", "An empire is a state that rules over different peoples and lands, usually from one centre and usually through force. The first is often said to be Akkad, in Mesopotamia, around 2300 BCE.", ["vs", ["Kingdom", "Mostly one people"], ["Empire", "Many peoples, one centre"]]],
    ["Force isn't enough", "Holding land costs more than taking it. The Persians let conquered peoples keep their customs if they paid tribute. Others built roads, spread a language or gave local elites a share of power.", ["flow", ["Conquer", "Tax", "Win over elites", "Hold together"]]],
    ["Why they fall", "There's rarely one cause. Costly borders, civil wars, unfair taxes, disease, climate and stronger rivals pile up. Subject peoples resist, and in time the centre can't cope.", ["flow", ["Overstretch", "Infighting", "Revolt", "Break-up"]]] ],
    qs: [
    ["pick", "What best sets an empire apart?", ["It rules over different peoples", "It has a very old king", "It lies on an island"], "Size matters, but diversity under one centre is the key."],
    ["fill", "Often called the first empire, ___ arose in Mesopotamia.", ["Akkad", "Athens", "Aksum"], "Sargon of Akkad founded it more than 4,000 years ago."],
    ["pick", "How did the Persians keep many peoples in line?", ["By tolerating local customs", "By making all of them speak Persian", "By moving everyone to the capital"], "Tribute and loyalty mattered more to them than sameness."],
    ["true", "Most empires fell for one single reason.", false, "Several pressures usually build up together."],
    ["match", "Match each empire to its home.", [["Inca", "South America"], ["Mali", "West Africa"], ["Mughal", "India"]]] ] },
  { t: "The Roman Empire", d: "From a small town to a world power", cards: [
    ["From republic to empire", "Rome was first ruled by kings, then was a republic for nearly 500 years. After civil wars and the murder of Julius Caesar, his heir Augustus became the first emperor in 27 BCE.", ["flow", ["Kings", "Republic", "Caesar", "Augustus"]]],
    ["At its height", "Around 117 CE it stretched from Britain to Mesopotamia, with something like 60 million people. Roads, law, Latin and citizenship bound it together. Millions of enslaved people kept it running.", ["big", "117 CE", "the empire at its largest, under Trajan"]],
    ["Two endings", "The empire was split in two. The last western emperor was deposed in 476. The eastern half, which we call Byzantine, lasted until the Ottomans took Constantinople in 1453.", ["bars", [["Western half, from Augustus", 503, "about 500 years"], ["Eastern half, from Augustus", 1480, "nearly 1,500 years"]]]] ],
    qs: [
    ["pick", "Who was the first Roman emperor?", ["Augustus", "Julius Caesar", "Nero"], "Caesar was dictator, but never emperor."],
    ["order", "Put these in order.", ["Roman Republic", "Augustus takes power", "Empire at its largest", "Last western emperor falls"], "509 BCE, 27 BCE, 117 CE and 476 CE."],
    ["true", "The whole Roman Empire ended in 476.", false, "The eastern half lasted almost another thousand years."],
    ["fill", "The eastern empire's capital was ___.", ["Constantinople", "Carthage", "Alexandria"], "Today it's Istanbul."],
    ["match", "Match each legacy to an example.", [["Language", "French and Spanish"], ["Engineering", "Aqueducts"], ["Calendar", "The month of July"]]] ] },
  { t: "The Pantheon", d: "Roman gods, and the building made for them", cards: [
    ["All the gods", "Pantheon comes from the Greek for \"all the gods\". It can mean a culture's whole family of gods, or the famous temple in Rome. The Romans matched many of their gods to Greek ones.", ["vs", ["Greek", "Zeus, Aphrodite, Ares"], ["Roman", "Jupiter, Venus, Mars"]]],
    ["A dome without equal", "Emperor Hadrian's builders finished the temple around 126 CE. Its dome is 43 metres across, and is still the largest in the world made of unreinforced concrete.", ["big", "43 m", "across, and the same in height"]],
    ["Light from above", "The only main source of light is a round opening at the top, called the oculus. Rain comes in and drains away through the floor. It became a church in 609, which helped it to survive.", ["flow", ["Roman temple", "Christian church", "Still in use today"]]] ],
    qs: [
    ["fill", "The word Pantheon means \"all the ___\".", ["gods", "kings", "columns"], "Pan is Greek for all, and theos is Greek for god."],
    ["match", "Match each Greek god to the Roman one.", [["Zeus", "Jupiter"], ["Ares", "Mars"], ["Poseidon", "Neptune"]]],
    ["pick", "What is the oculus?", ["The opening at the top of the dome", "The statue by the door", "The marble floor"], "It's the Latin for eye."],
    ["pick", "What is the dome made of?", ["Concrete, with no steel inside", "Carved marble blocks", "Iron covered in plaster"], "The builders used lighter stone in the mix towards the top."],
    ["true", "Becoming a church helped the Pantheon to survive.", true, "Many other temples were stripped for their stone."] ] },
  { t: "Mongols, Ottomans, British", d: "Three giants, three ways to rule", cards: [
    ["The Mongols", "In 1206 Genghis Khan united the peoples of the Mongolian steppe. His family built the largest connected land empire ever. Conquest was brutal, yet afterwards trade across Asia grew safer.", ["big", "1206", "Genghis Khan is proclaimed ruler"]],
    ["The Ottomans", "Starting as a small state around 1300, they took Constantinople in 1453 and ruled parts of Europe, Asia and Africa for centuries. Religious communities ran many of their own affairs.", ["bars", [["Mongol Empire, united", 54, "about 54 years"], ["Ottoman Empire", 620, "about 620 years"]]]],
    ["The British", "At its peak around 1920, Britain's empire covered about a quarter of the world's land. It spread railways and the English language, but also took land, wealth and freedom. Most colonies won independence after 1945.", ["flow", ["Trade", "Conquest", "Peak around 1920", "Independence"]]] ],
    qs: [
    ["pick", "Which was the largest connected land empire?", ["The Mongol Empire", "The Roman Empire", "The Ottoman Empire"], "The British Empire was larger overall, but scattered across the seas."],
    ["fill", "The Ottomans captured Constantinople in ___.", ["1453", "1066", "1789"], "This ended the eastern Roman Empire."],
    ["true", "At its peak, the British Empire covered about a quarter of the world's land.", true, "That made it the largest empire in history."],
    ["order", "Put these in order.", ["Genghis Khan unites the Mongols", "Ottomans take Constantinople", "British Empire at its peak", "India becomes independent"], "1206, 1453, around 1920 and 1947."],
    ["pick", "What happened to most British colonies after 1945?", ["They became independent", "They joined France", "They became part of London"], "Some gained it by negotiation, others after violent struggle."] ] } ] },

{ id: "france", name: "Paris and France", tag: "Kings, revolutions and the city at the centre", c: "#2a4fa8", on: "#ffffff", lessons: [
  { t: "The story of Paris", d: "From river island to City of Light", cards: [
    ["It began by the Seine", "A Celtic people called the Parisii lived here and gave the city its name. The Romans built Lutetia on the same spot. Its medieval heart was the Île de la Cité, an island in the river.", ["flow", ["Parisii", "Roman Lutetia", "Medieval Paris"]]],
    ["Notre-Dame", "Work on the cathedral began in 1163 and took nearly two centuries. In April 2019 a fire destroyed its spire and roof. After five years of repairs, it reopened in December 2024.", ["big", "1163", "the year building began"]],
    ["The city you see today", "In the 1850s and 1860s Baron Haussmann cut wide boulevards through the old streets, pushing many poorer people out. The Eiffel Tower came in 1889 and was meant to stand for only 20 years.", ["vs", ["Before Haussmann", "Narrow, crowded, unhealthy"], ["After", "Boulevards, parks and sewers"]]] ],
    qs: [
    ["fill", "Paris takes its name from a people called the ___.", ["Parisii", "Franks", "Normans"], "They were a Celtic tribe. The Romans called the town Lutetia."],
    ["pick", "Why was the Eiffel Tower built?", ["For the 1889 World's Fair", "To mark victory over Germany", "As a home for Napoleon"], "The fair marked 100 years since the Revolution."],
    ["pick", "Who gave Paris its wide boulevards?", ["Baron Haussmann", "Gustave Eiffel", "Victor Hugo"], "He worked for Napoleon III."],
    ["true", "Many artists hated the Eiffel Tower at first.", true, "A group of them published a protest against it in 1887."],
    ["order", "Put these in order.", ["Roman Lutetia", "Notre-Dame begun", "Haussmann's boulevards", "Eiffel Tower"], "The tower was saved partly because it made a useful radio mast."] ] },
  { t: "The kings of France", d: "From Clovis to the Sun King", cards: [
    ["Gaul becomes France", "The Romans conquered Gaul in the 50s BCE. Later the Franks took over, and gave France its name. Their king Clovis became a Christian around 500, tying the crown to the Church.", ["flow", ["Gauls", "Romans", "Franks", "France"]]],
    ["Joan of Arc", "In the Hundred Years' War, England held much of France. A teenage peasant, Joan, helped to lift the siege of Orléans in 1429. The English burned her in 1431, but France went on to win.", ["big", "19", "about the age at which Joan was killed"]],
    ["The Sun King", "Louis XIV reigned for 72 years. He drew nobles to his vast palace at Versailles, where he could watch them. Glory and wars left the crown with heavy debts.", ["bars", [["Louis XIV", 72, "72 years"], ["Napoleon as emperor", 10, "about 10 years"]]]] ],
    qs: [
    ["fill", "France is named after the ___.", ["Franks", "Romans", "Gauls"], "They were a Germanic people who took over as Roman rule faded."],
    ["pick", "What did Joan of Arc help to do?", ["Lift the siege of Orléans", "Storm the Bastille", "Build Versailles"], "It turned the war's momentum towards France."],
    ["pick", "Why did Louis XIV want nobles at Versailles?", ["To keep them under his eye", "To teach them farming", "To protect them from plague"], "Nobles competing for royal favour were less likely to rebel."],
    ["true", "Louis XIV was known as the Sun King.", true, "He chose the Sun as his emblem."],
    ["order", "Put these in order.", ["Caesar conquers Gaul", "Clovis becomes Christian", "Joan of Arc at Orléans", "Louis XIV at Versailles"], "The 50s BCE, about 500, 1429 and the late 1600s."] ] },
  { t: "The French Revolution", d: "Liberty, equality and the guillotine", cards: [
    ["Why it broke out", "By 1789 the state was nearly bankrupt, bread was expensive, and nobles and clergy were spared most taxes. When the king called an assembly, commoners declared that they were the nation.", ["flow", ["Debt", "Bread shortages", "Unfair taxes", "Revolt"]]],
    ["The Bastille", "On 14 July 1789 a Paris crowd stormed the Bastille, a royal fortress and prison. It held only seven prisoners, but its fall was a powerful symbol. In August came the Declaration of the Rights of Man.", ["big", "14 July 1789", "the fall of the Bastille, now a national holiday"]],
    ["The Terror", "Louis XVI was guillotined in January 1793. Fearing enemies everywhere, Robespierre's government executed about 17,000 people. In July 1794 he was guillotined himself.", ["flow", ["King executed", "The Terror", "Robespierre falls"]]] ],
    qs: [
    ["pick", "Who paid most of the taxes before 1789?", ["The commoners", "The nobles", "The clergy"], "The privileged orders were spared most direct taxes."],
    ["fill", "The Bastille was stormed on 14 ___ 1789.", ["July", "May", "December"], "France celebrates it every year."],
    ["true", "The Bastille was packed with hundreds of prisoners.", false, "There were only seven. It mattered as a symbol, and for its gunpowder."],
    ["order", "Put these in order.", ["Fall of the Bastille", "Execution of Louis XVI", "Robespierre's fall", "Napoleon seizes power"], "1789, 1793, 1794 and 1799."],
    ["pick", "What was the Terror?", ["A period of mass executions", "A plague that struck Paris", "A war with Russia"], "Many victims were ordinary people, not nobles."] ] },
  { t: "Napoleon to today", d: "Two empires and five republics", cards: [
    ["Napoleon", "A brilliant general, he seized power in 1799 and crowned himself emperor in 1804. He conquered much of Europe, lost an army in Russia in 1812, and was finally beaten at Waterloo in 1815.", ["flow", ["Coup 1799", "Emperor 1804", "Russia 1812", "Waterloo 1815"]]],
    ["What he left behind", "His Civil Code made law clearer and equal for men, and influenced many countries. It also limited women's rights, and in 1802 he brought back slavery in French colonies.", ["vs", ["Lasting reforms", "Clear laws, schools, administration"], ["Dark side", "Wars, slavery restored, fewer rights for women"]]],
    ["The fifth try", "France has since swung between kings, emperors and republics. It was occupied by Germany from 1940 to 1944. Today's Fifth Republic was set up by Charles de Gaulle in 1958, during the Algerian War.", ["big", "5th", "republic, in place since 1958"]] ],
    qs: [
    ["fill", "Napoleon's final defeat was at ___.", ["Waterloo", "Austerlitz", "Verdun"], "Austerlitz, in 1805, was one of his greatest victories."],
    ["pick", "Which achievement of Napoleon's still shapes law today?", ["The Civil Code", "The Magna Carta", "The Treaty of Rome"], "It influenced law across Europe, Latin America and beyond."],
    ["true", "France today is in its Fifth Republic.", true, "It gave the president much stronger powers."],
    ["pick", "Who founded the Fifth Republic?", ["Charles de Gaulle", "Louis XVI", "Napoleon III"], "He had led the Free French in the Second World War."],
    ["order", "Put these in order.", ["Napoleon is emperor", "Eiffel Tower opens", "German occupation", "Fifth Republic begins"], "1804, 1889, 1940 and 1958."] ] } ] },

{ id: "myths", name: "Mythology", tag: "Gods, heroes and monsters from Greece and beyond", c: "#f0b429", on: "#1a1440", lessons: [
  { t: "The Greek gods", d: "The quarrelsome family on Olympus", cards: [
    ["How they took power", "The Titan Cronus swallowed his children, fearing they would overthrow him. Zeus was hidden away, grew up, and freed his brothers and sisters. After a great war they ruled from Mount Olympus.", ["flow", ["Titans rule", "Zeus is hidden", "War", "Olympians rule"]]],
    ["Three brothers share the world", "Zeus took the sky, Poseidon the sea and Hades the underworld. Hades wasn't evil, just stern. He was the keeper of the dead.", ["flow", ["Zeus: sky", "Poseidon: sea", "Hades: underworld"]]],
    ["Gods with human faults", "Greek gods were powerful and immortal, but also jealous, vain and in love. Myths explained nature and warned people against hubris, the pride of thinking yourself equal to the gods.", ["vs", ["Athena", "Wisdom and strategy"], ["Aphrodite", "Love and beauty"]]] ],
    qs: [
    ["pick", "Who freed the children that Cronus had swallowed?", ["Zeus", "Hercules", "Apollo"], "He went on to lead them against the Titans."],
    ["match", "Match each god to a realm.", [["Zeus", "Sky"], ["Poseidon", "Sea"], ["Hades", "Underworld"]]],
    ["fill", "Dangerous pride before the gods is called ___.", ["hubris", "nectar", "chaos"], "In the myths it's nearly always punished."],
    ["pick", "Who is the goddess of wisdom?", ["Athena", "Aphrodite", "Persephone"], "Athens is named after her."],
    ["true", "Hades was the Greek version of the devil.", false, "He ruled the dead, but wasn't a force of evil."] ] },
  { t: "Heroes and monsters", d: "Hercules, Medusa, Icarus and the Minotaur", cards: [
    ["Twelve labours", "Driven mad by Hera, Heracles killed his own family. To atone he took on twelve near-impossible tasks, such as killing the Nemean lion and fetching Cerberus, the three-headed dog. The Romans called him Hercules.", ["big", "12", "labours of Heracles"]],
    ["Clever ways to win", "Perseus beat Medusa, whose gaze turned people to stone, by looking only at her reflection. Theseus killed the Minotaur, then followed Ariadne's thread out of the labyrinth.", ["vs", ["Perseus", "A polished shield as a mirror"], ["Theseus", "A thread to find the way out"]]],
    ["Warnings with wings", "Daedalus made wings of feathers and wax. His son Icarus flew too near the Sun, the wax melted and he fell. We still say \"flying too close to the Sun\" about reckless ambition.", ["flow", ["Wings", "Pride", "Too close", "The fall"]]] ],
    qs: [
    ["pick", "How did Perseus avoid turning to stone?", ["He looked at Medusa's reflection", "He covered himself in clay", "He sang her to sleep"], "He used his polished shield as a mirror."],
    ["fill", "The Minotaur lived in a ___.", ["labyrinth", "volcano", "temple"], "It was built on Crete by Daedalus."],
    ["match", "Match each hero to a feat.", [["Heracles", "Twelve labours"], ["Theseus", "Killed the Minotaur"], ["Perseus", "Beheaded Medusa"]]],
    ["pick", "What does the Icarus story warn about?", ["Overconfidence", "Laziness", "Talking to strangers"], "His father had told him to keep to a middle course."],
    ["true", "Hercules is the Roman name for Heracles.", true, "Heracles was his Greek name."] ] },
  { t: "The Trojan War", d: "A stolen queen and a wooden horse", cards: [
    ["It began with an apple", "Three goddesses quarrelled over a golden apple marked \"for the fairest\". Paris of Troy gave it to Aphrodite, who had promised him Helen, the wife of a Greek king. The Greeks sailed to get her back.", ["flow", ["Golden apple", "Paris chooses", "Helen leaves", "War"]]],
    ["Ten years and a trick", "The Greeks pretended to give up, leaving a giant wooden horse. The Trojans pulled it inside their walls. At night, soldiers hidden inside climbed out and opened the gates.", ["big", "10 years", "of siege, in the story"]],
    ["Was it real?", "Homer's Iliad covers only a few weeks of the war, and the Odyssey tells of Odysseus' ten-year trip home. Troy itself was a real city in what is now Turkey. Whether the war happened is uncertain.", ["vs", ["Iliad", "Achilles' rage at Troy"], ["Odyssey", "Odysseus' long way home"]]] ],
    qs: [
    ["pick", "Whom did Paris choose as the fairest?", ["Aphrodite", "Athena", "Hera"], "She had promised him the most beautiful woman in the world."],
    ["fill", "The Greeks hid inside a wooden ___.", ["horse", "ship", "bull"], "Today a harmful program in disguise is called a Trojan."],
    ["order", "Put the story in order.", ["Paris takes Helen", "Siege of Troy", "The wooden horse", "Odysseus sails home"], "The trip home took Odysseus another ten years."],
    ["pick", "What was Achilles' weak spot?", ["His heel", "His eyes", "His left hand"], "That's where we get \"Achilles heel\"."],
    ["true", "Troy was a completely imaginary city.", false, "Its ruins are at Hisarlik in Turkey."] ] },
  { t: "Myths of the world", d: "Norse, Egyptian and other great stories", cards: [
    ["Norse myth", "Odin gave an eye for wisdom, and Thor protected people with his hammer. Unusually, the gods know how it ends: at Ragnarök many of them will die, and a new world will rise from the sea.", ["flow", ["Creation", "Age of gods", "Ragnarök", "New world"]]],
    ["Egyptian myth", "Osiris was killed by his brother Set, revived by his wife Isis, and became ruler of the dead. Hearts were weighed against a feather of truth to see who deserved an afterlife.", ["vs", ["Light heart", "On to the afterlife"], ["Heavy heart", "Eaten by a monster"]]],
    ["The same themes everywhere", "Flood stories appear in Mesopotamia, India, Greece and the Americas. Tricksters range from Anansi the spider in West Africa to Loki in the north. People everywhere ask where we came from and why we die.", ["flow", ["Creation", "Flood", "Trickster", "Afterlife"]]] ],
    qs: [
    ["match", "Match each figure to a tradition.", [["Thor", "Norse"], ["Osiris", "Egyptian"], ["Anansi", "West African"]]],
    ["pick", "What did Odin give up for wisdom?", ["An eye", "His hammer", "His horse"], "He gave it for a drink from Mimir's well."],
    ["fill", "In Egypt, the heart was weighed against a ___.", ["feather", "stone", "coin"], "It stood for Maat, meaning truth and order."],
    ["true", "Flood myths are found in many separate cultures.", true, "One of the oldest is in the Epic of Gilgamesh, from Mesopotamia."],
    ["pick", "What is Ragnarök?", ["The end of the Norse gods' world", "Thor's hammer", "A hall for warriors"], "The hall is Valhalla, and the hammer is Mjölnir."] ] } ] },

{ id: "religion", name: "Religion", tag: "What billions of people believe, and how they live it", c: "#5b3a8c", on: "#ffffff", lessons: [
  { t: "What is religion?", d: "Belief, belonging and practice", cards: [
    ["More than belief", "Religions usually bring together ideas about the sacred, rituals, moral rules and a community. Some have one god, some have many, and some focus on a path more than on a god.", ["flow", ["Beliefs", "Rituals", "Ethics", "Community"]]],
    ["The largest groups", "In rough numbers, Christians make up a little under a third of the world and Muslims about a quarter. Around a quarter have no religious affiliation. Hindus are about 15%, and Buddhists about 4%.", ["bars", [["Christian", 29, "about 29%"], ["Muslim", 26, "about 26%"], ["Unaffiliated", 24, "about 24%"], ["Hindu", 15, "about 15%"], ["Buddhist", 4, "about 4%"]]]],
    ["Some useful words", "A theist believes in a god, and an atheist doesn't. An agnostic holds that we don't or can't know. A secular state doesn't favour any religion, though its people may be very religious.", ["vs", ["Atheist", "Doesn't believe in a god"], ["Agnostic", "Says we don't know"]]] ],
    qs: [
    ["true", "Every religion is centred on a single god.", false, "Some have many gods, and others focus more on practice than on gods."],
    ["order", "Put these in order of size, largest first.", ["Christianity", "Islam", "Hinduism", "Buddhism"], "The first two are together more than half of the world."],
    ["pick", "Someone says, \"We can't know if there's a god.\" What are they?", ["Agnostic", "Atheist", "Polytheist"], "It's a claim about knowledge, not only belief."],
    ["fill", "A state that doesn't favour any religion is ___.", ["secular", "sacred", "monastic"], "France and India both call themselves secular, but apply it differently."],
    ["match", "Match each word to its meaning.", [["Monotheism", "One god"], ["Polytheism", "Many gods"], ["Atheism", "No belief in gods"]]] ] },
  { t: "Judaism, Christianity, Islam", d: "Three faiths that trace back to Abraham", cards: [
    ["Judaism", "The oldest of the three centres on a covenant, or agreement, between God and the Jewish people. Its core text is the Torah. Shabbat, a weekly day of rest, runs from Friday evening to Saturday evening.", ["flow", ["Judaism", "Christianity", "Islam"]]],
    ["Christianity", "It began in the 1st century with the followers of Jesus, a Jewish teacher whom Christians believe to be the Son of God, risen from the dead. Main branches are Catholic, Orthodox and Protestant.", ["vs", ["Text", "The Bible: Old and New Testaments"], ["Weekly gathering", "Usually Sunday"]]],
    ["Islam", "Muslims believe that God, Allah in Arabic, revealed the Quran to the Prophet Muhammad in 7th-century Arabia. Practice rests on five pillars. The two main branches are Sunni and Shia.", ["flow", ["Faith", "Prayer", "Charity", "Fasting", "Pilgrimage"]]] ],
    qs: [
    ["order", "Put these faiths in order of origin.", ["Judaism", "Christianity", "Islam"], "Christianity began in the 1st century CE, and Islam in the 7th."],
    ["match", "Match each faith to its central text.", [["Judaism", "Torah"], ["Christianity", "Bible"], ["Islam", "Quran"]]],
    ["fill", "In the month of ___, many Muslims fast from dawn to sunset.", ["Ramadan", "Advent", "Passover"], "Fasting is one of the five pillars."],
    ["true", "Islam and Christianity both honour Abraham.", true, "That's why all three are called Abrahamic religions. Jesus is also a prophet in Islam."],
    ["pick", "Which of these are the main branches of Islam?", ["Sunni and Shia", "Catholic and Orthodox", "Reform and Conservative"], "The split goes back to who should lead after Muhammad."] ] },
  { t: "Faiths born in India", d: "Hinduism, Buddhism and Sikhism", cards: [
    ["Hinduism", "One of the oldest living religions, with no single founder. Many Hindus see different gods as forms of one reality, Brahman. Actions, or karma, shape a cycle of rebirth from which one can be freed.", ["flow", ["Action", "Karma", "Rebirth", "Release"]]],
    ["Buddhism", "Siddhartha Gautama, the Buddha, taught in India about 2,500 years ago. He said that life involves suffering, that craving causes it, and that an eightfold path can end it.", ["flow", ["Suffering", "Its cause: craving", "It can end", "The path"]]],
    ["Sikhism", "Founded by Guru Nanak in Punjab around 1500, it teaches one God, equality and service. Every gurdwara, or Sikh place of worship, has a kitchen offering free meals to anyone.", ["big", "Langar", "the free kitchen open to all"]] ],
    qs: [
    ["true", "Hinduism was founded by one person.", false, "It grew from many traditions over thousands of years."],
    ["pick", "In Buddhism, what is the main cause of suffering?", ["Craving", "Poverty", "Bad luck"], "This is the second of the Four Noble Truths."],
    ["fill", "The free community meal of the Sikhs is called ___.", ["langar", "nirvana", "yoga"], "Everyone sits together as equals."],
    ["match", "Match each founder to a faith.", [["Siddhartha Gautama", "Buddhism"], ["Guru Nanak", "Sikhism"], ["Muhammad", "Islam"]]],
    ["pick", "What is karma?", ["The idea that actions have consequences for you", "A form of prayer five times a day", "A sacred river"], "In Hindu, Buddhist and Sikh thought, it's tied to rebirth."] ] } ] },

{ id: "people", name: "People and love", tag: "Why we're clever, foolish, difficult and drawn to each other", c: "#ff9ec7", on: "#1a1440", lessons: [
  { t: "Education and intelligence", d: "If you weren't schooled, are you less intelligent?", cards: [
    ["They aren't the same thing", "Education is what you've been taught. Intelligence is closer to how well you learn, reason and solve new problems. Someone who never went to school can be brilliant, and simply not have been taught.", ["vs", ["Education", "What you've had the chance to learn"], ["Intelligence", "How you reason and learn"]]],
    ["But they affect each other", "Schooling does raise scores on intelligence tests. One large review found a gain of roughly 1 to 5 points for each extra year. So a low score may show missed chances, not a lack of ability.", ["bars", [["Low estimate, per year", 1, "1 point"], ["High estimate, per year", 5, "5 points"]]]],
    ["Tests see only part of you", "IQ tests predict some things, such as school results, fairly well. They don't measure wisdom, creativity, kindness or practical skill. Average scores rose for much of the 20th century, probably thanks to better living conditions.", ["vs", ["IQ tests capture", "Some kinds of reasoning"], ["They miss", "Wisdom, creativity, character"]]] ],
    qs: [
    ["pick", "If someone wasn't educated, does that mean they lack intelligence?", ["No, they may have lacked opportunity", "Yes, the two are identical", "Yes, unless they read a lot"], "Being untaught isn't the same as being unable."],
    ["pick", "What does research say an extra year of school does to test scores?", ["Raises them a little", "Lowers them a little", "Has no effect at all"], "Estimates run from about 1 to 5 points a year."],
    ["true", "An IQ test measures everything that matters about a mind.", false, "It captures certain reasoning skills and leaves out a great deal."],
    ["fill", "The 20th-century rise in test scores is called the ___ effect.", ["Flynn", "placebo", "halo"], "It's named after the researcher James Flynn."],
    ["match", "Match each word to its meaning.", [["Knowledge", "What you know"], ["Reasoning", "How you work things out"], ["Wisdom", "Judging well in life"]]] ] },
  { t: "Why we do stupid things", d: "Smart people, foolish choices", cards: [
    ["Everyone does it", "Foolish choices often come from tiredness, stress, strong feelings or a crowd, and not from a lack of brains. Calling a person stupid explains little. Asking what led to the choice explains more.", ["flow", ["Tired or stressed", "Fast thinking", "Poor choice"]]],
    ["Not knowing what you don't know", "In studies, people who did badly on a test often overestimated how well they'd done. This is the Dunning-Kruger effect. How big it is, and why it happens, is still debated.", ["bars", [["How they really did", 12, "12th percentile"], ["How they thought they did", 62, "62nd percentile"]]]],
    ["Cleverness can backfire", "Bright people can be better at defending a bad idea, because they find better arguments for it. Useful habits are to pause, ask what would prove you wrong, and get an honest second opinion.", ["vs", ["Smart", "Can argue for anything"], ["Wise", "Checks whether it's true"]]] ],
    qs: [
    ["pick", "Which best explains many foolish choices?", ["Stress, haste and social pressure", "Being born that way", "Reading too many books"], "The situation shapes behaviour more than we tend to think."],
    ["fill", "Overrating your own skill when you know little is the Dunning-___ effect.", ["Kruger", "Krebs", "Kepler"], "The figures on the card come from their original 1999 study."],
    ["true", "Highly intelligent people are immune to bad ideas.", false, "They can be very good at justifying them."],
    ["pick", "Which question protects you best from fooling yourself?", ["What would prove me wrong?", "Who agrees with me?", "How sure do I feel?"], "It pushes you to look for evidence against your view."],
    ["true", "Being tired can make your decisions worse.", true, "It's a good reason to sleep on big choices."] ] },
  { t: "Toxic behaviour", d: "Why some people hurt others, and what to do", cards: [
    ["Behaviour, not a diagnosis", "\"Toxic\" isn't a medical term. It usually means a pattern of behaviour that harms others: putting them down, controlling them, or never taking responsibility. One bad day isn't a pattern.", ["vs", ["A bad moment", "Happens, then they repair it"], ["A pattern", "Repeats, and it's always your fault"]]],
    ["Where it can come from", "Insecurity, past hurt, learned habits or simply getting away with it can all play a part. That may explain the behaviour, but it doesn't excuse it, and fixing it isn't your job.", ["flow", ["Insecurity", "Need for control", "Hurtful behaviour"]]],
    ["What helps", "Name the behaviour, set a clear limit and stick to it. Talk to people you trust. If someone controls who you see, threatens you or frightens you, that's abuse. Ask for help and put your safety first.", ["flow", ["Name it", "Set a limit", "Follow through", "Get support"]]] ],
    qs: [
    ["true", "\"Toxic\" is an official medical diagnosis.", false, "It's an everyday word for harmful patterns of behaviour."],
    ["pick", "Which one is a clear boundary?", ["\"If you shout, I'll end the call\"", "\"You always ruin everything\"", "\"I hope you change one day\""], "It says what you will do, and you can act on it."],
    ["pick", "A partner checks your phone and stops you seeing friends. What is this?", ["Controlling behaviour", "A normal sign of love", "Harmless curiosity"], "Isolation and monitoring are serious warning signs."],
    ["fill", "Making someone doubt their own memory or sanity is called ___.", ["gaslighting", "ghosting", "small talk"], "The word comes from the 1938 play Gas Light."],
    ["true", "Understanding why someone hurts you means you have to put up with it.", false, "An explanation isn't an excuse."] ] },
  { t: "What makes a nerd?", d: "Passion, stereotypes and fitting in", cards: [
    ["From insult to compliment", "\"Nerd\" appeared in print in 1950, in a Dr. Seuss book, and was soon slang for a dull or awkward person. As computers changed the world, it became something that many people proudly call themselves.", ["flow", ["Insult", "Stereotype", "Badge of pride"]]],
    ["Deep interest feels good", "When you get absorbed in something at the right level of challenge, you can enter flow. Time seems to vanish. People do things best and longest when they enjoy them for their own sake.", ["vs", ["Inner drive", "Because it fascinates me"], ["Outer reward", "Because I'll get a prize"]]],
    ["Why the teasing?", "Groups, teenagers above all, mark who belongs by mocking whoever is different. It says more about the group's worries than about the person. Shared passions are also one of the best ways to make friends.", ["flow", ["Shared interest", "Regular meetings", "Friendship"]]] ],
    qs: [
    ["fill", "Being fully absorbed in a task is called ___.", ["flow", "focus lock", "trance"], "The psychologist Mihaly Csikszentmihalyi gave it that name."],
    ["pick", "When is flow most likely?", ["When the challenge matches your skill", "When the task is far too easy", "When you're being timed and judged"], "Too easy is boring, and too hard is stressful."],
    ["true", "All people who love maths or games are socially awkward.", false, "That's a stereotype. Interests don't determine social skills."],
    ["pick", "Why do groups often mock people who are different?", ["To mark who belongs", "To help them learn", "Because it's the law"], "Drawing a line around outsiders makes insiders feel secure."],
    ["true", "Sharing an interest is a good way to make friends.", true, "It gives you a reason to keep meeting, which matters a lot."] ] },
  { t: "Love and relationships", d: "Attraction, attachment and staying together", cards: [
    ["Why we're drawn to someone", "We tend to like people we see often, who are similar to us, and who like us back. Opposites attract makes a good story, but similarity in values and interests has far more evidence behind it.", ["flow", ["Seeing each other", "Similarity", "Being liked back", "Attraction"]]],
    ["Passion and companionship", "Early romance is intense, and lights up the brain's reward system. Over time it often settles into a deeper, calmer attachment. A drop in butterflies doesn't by itself mean that love is over.", ["vs", ["Passionate love", "Intense, exciting, often early"], ["Companionate love", "Warm, secure, lasting"]]],
    ["What keeps couples together", "All couples argue. What matters is how. Contempt, constant criticism and shutting down are bad signs. Kindness, repairing after a fight and responding to small bids for attention are good ones.", ["vs", ["Helps", "Listening, repairing, small kindnesses"], ["Harms", "Contempt, blame, silence"]]] ],
    qs: [
    ["pick", "Which has the most evidence as a source of attraction?", ["Similarity", "Being opposites", "Matching star signs"], "Shared values and interests matter more than differences."],
    ["true", "Happy couples never argue.", false, "They do, but they argue with respect and make up afterwards."],
    ["fill", "One of the worst signs in a relationship is ___.", ["contempt", "curiosity", "compromise"], "Treating a partner as beneath you does lasting damage."],
    ["match", "Match each attachment style to how it feels.", [["Secure", "Comfortable being close"], ["Anxious", "Fear of being left"], ["Avoidant", "Closeness feels like too much"]]],
    ["true", "Your attachment style can never change.", false, "Good relationships, and sometimes therapy, can make people more secure."] ] } ] },

{ id: "sociology", name: "Culture and sociology", tag: "The invisible rules of living together", c: "#e8653a", on: "#1a1440", lessons: [
  { t: "What is sociology?", d: "Seeing the pattern behind the person", cards: [
    ["The bigger picture", "Sociology studies how groups, institutions and inequality shape our lives. If one person is out of work, look at that person. If millions are, look at the economy.", ["vs", ["Private trouble", "I lost my job"], ["Public issue", "Unemployment hits 15%"]]],
    ["Three founders", "Émile Durkheim asked what holds society together. Karl Marx focused on conflict between classes. Max Weber looked at ideas, status and bureaucracy. Long before them, Ibn Khaldun studied why dynasties rise and fall.", ["flow", ["Durkheim: glue", "Marx: conflict", "Weber: ideas"]]],
    ["Where you start matters", "Your family's income, the schools nearby and who you know affect your chances. That doesn't mean your future is fixed. It means that two people working equally hard may not get equally far.", ["vs", ["Agency", "The choices you make"], ["Structure", "The choices you're offered"]]] ],
    qs: [
    ["pick", "Which question would a sociologist ask?", ["Why is unemployment higher in some areas?", "Which nerve controls the hand?", "How heavy is the Moon?"], "Sociology looks for patterns across groups."],
    ["match", "Match each thinker to a focus.", [["Marx", "Class conflict"], ["Durkheim", "Social bonds"], ["Weber", "Ideas and bureaucracy"]]],
    ["fill", "The limits and options that society gives you are called ___.", ["structure", "scripture", "stature"], "Your own power to act is called agency."],
    ["true", "Sociology says that your background fully determines your life.", false, "It shifts the odds. It doesn't seal the outcome."],
    ["pick", "Who studied the rise and fall of dynasties in the 1300s?", ["Ibn Khaldun", "Karl Marx", "Confucius"], "He was a North African scholar, often seen as a forerunner of sociology."] ] },
  { t: "What is culture?", d: "What everyone knows and nobody taught you", cards: [
    ["The water you swim in", "Culture is the shared set of beliefs, habits, symbols and objects that a group passes on. You mostly notice your own when you meet a different one: how close to stand, when to eat, what counts as rude.", ["vs", ["Visible", "Food, clothes, music, festivals"], ["Hidden", "Values, manners, ideas of time"]]],
    ["Learned, not inherited", "A baby raised in another country picks up that country's language and manners. Cultures also borrow constantly. Tomatoes, now central to Italian food, came from the Americas.", ["flow", ["Americas", "Spain", "Italy", "Pizza"]]],
    ["Judging fairly", "Judging others only by your own standards is ethnocentrism. Cultural relativism tries first to understand a practice from the inside. Understanding something doesn't oblige you to approve of it.", ["vs", ["Ethnocentrism", "My way is the normal way"], ["Relativism", "Understand it in context first"]]] ],
    qs: [
    ["true", "Culture is passed on through your genes.", false, "It's learned from the people around you."],
    ["pick", "Which one is a hidden part of culture?", ["Ideas about being on time", "National dress", "A festival parade"], "The hidden parts cause most misunderstandings."],
    ["fill", "Judging others by your own culture's standards is called ___.", ["ethnocentrism", "egotism", "urbanism"], "The opposite approach is to understand things in context."],
    ["pick", "Where did tomatoes first come from?", ["The Americas", "Italy", "China"], "They reached Europe only in the 1500s."],
    ["match", "Match each term to an example.", [["Norm", "Queueing politely"], ["Symbol", "A national flag"], ["Value", "Respect for elders"]]] ] },
  { t: "The pull of the group", d: "Why we conform, and when we don't", cards: [
    ["Going along", "In the 1950s Solomon Asch asked people to compare the lengths of lines. When actors in the room all gave the same wrong answer, people went along about a third of the time, though the truth was obvious.", ["bars", [["Wrong when alone", 1, "under 1%"], ["Wrong with the group", 37, "about 37%"]]]],
    ["One ally is enough", "When just one other person gave the right answer, conformity dropped sharply. A single dissenting voice makes it far easier for others to speak up.", ["vs", ["Alone", "Hard to disagree"], ["With one ally", "Much easier"]]],
    ["Us and them", "People favour their own group even when groups are formed by something trivial, such as liking one painter over another. Working towards a shared goal is one of the best ways to reduce hostility.", ["flow", ["Two groups", "Rivalry", "Shared goal", "Cooperation"]]] ],
    qs: [
    ["pick", "What did Asch's line experiment show?", ["People often go along with a wrong majority", "People can't judge length", "Groups are always right"], "Alone, they almost never made the mistake."],
    ["true", "One ally makes it easier to resist the group.", true, "In Asch's studies, conformity fell sharply."],
    ["fill", "An unwritten rule for how to behave is a social ___.", ["norm", "law", "class"], "Break one, such as by facing the back of a lift, and you'll feel it."],
    ["pick", "What helps rival groups get along?", ["Working towards a shared goal", "Competing for one prize", "Never meeting"], "Cooperation gives them a reason to see each other as one team."],
    ["true", "People need a serious reason to favour their own group.", false, "Even a random split can be enough."] ] } ] }
];
if (typeof module !== "undefined") module.exports = TOPICS;
