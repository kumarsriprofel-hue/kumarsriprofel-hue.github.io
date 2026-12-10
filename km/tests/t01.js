/* KM IELTS Mock Test 1. Original material in IELTS Academic format. */
KMTests.register({
  id: 1, title: "Mock Test 1",
  listening: { parts: [
  { context: "You will hear a man phoning a canoe and kayak club to join a course.",
    speakers: { R:{name:"Receptionist", g:"f"}, C:{name:"David", g:"m"} },
    script: [
      {s:"R", t:"Good morning, Riverside Paddle Club, Jenny speaking. How can I help?"},
      {s:"C", t:"Hi. I saw that you run kayaking courses for adults and I'd like to sign up for one, if there are still places."},
      {s:"R", t:"There are, yes. I can take your details now and put you on the list. Can I have your name first?"},
      {s:"C", t:"Sure. It's David Okafor. That's O, K, A, F, O, R."},
      {s:"R", t:"Thanks, David. And your address?"},
      {s:"C", t:"It's 27 Hollins Road. That's H, O, double L, I, N, S."},
      {s:"R", t:"27 Hollins Road. Is that in Brighton?"},
      {s:"C", t:"Yes, in Hove, actually, near the station. The postcode is B N 3, 7 Q T."},
      {s:"R", t:"B N 3, 7 Q T. Lovely. And what's the best number to reach you on?"},
      {s:"C", t:"My mobile. It's 07945 112 806. Oh, sorry, no, the end is 860. 07945 112 860."},
      {s:"R", t:"No problem, I've got that. Now, have you done any paddling before?"},
      {s:"C", t:"Only once, on holiday. I was thinking of the taster session at first, but I think I'd rather do something longer."},
      {s:"R", t:"In that case I'd suggest the Foundation course. It's six weeks and at the end you get a certificate that lets you take boats out on your own."},
      {s:"C", t:"That sounds perfect. The Foundation course, then. Which days does it run?"},
      {s:"R", t:"We have a Thursday evening group, but that's completely full now, I'm afraid. So the only option is the Saturday morning group, nine till twelve."},
      {s:"C", t:"Saturday's fine for me. When does it start?"},
      {s:"R", t:"The next one was going to start on the 7th of March, but the river is usually too high then, so we've moved it back a week. It starts on the 14th of March."},
      {s:"C", t:"OK, the 14th. Do I need any special equipment?"},
      {s:"R", t:"No, we provide the boat, the paddle, a wetsuit and a buoyancy aid. You'll get wet, though, so you'll need to bring a towel. And wear old trainers rather than sandals."},
      {s:"C", t:"Right. And what's the cost?"},
      {s:"R", t:"The full price is 95 pounds, but if you join the club as a member first, which is free this month, it comes down to 85."},
      {s:"C", t:"Oh, I'll definitely join then. 85 pounds."},
      {s:"R", t:"Great. Last question, it's just for our records. How did you hear about us? Was it our website, or one of the posters in town?"},
      {s:"C", t:"Actually, neither. A colleague of mine did the course last year and recommended it."},
      {s:"R", t:"That's nice to hear. OK, David, you're all booked. I'll email you the joining form."}
    ],
    groups: [
      { type:"gap", instr:"Complete the form below. Write <em>ONE WORD AND/OR A NUMBER</em> for each answer.", title:"Riverside Paddle Club: Course Booking",
        items: [
          {n:1, pre:"Name: David", a:["Okafor"]},
          {n:2, pre:"Address: 27", post:"Road, Hove", a:["Hollins"]},
          {n:3, pre:"Postcode:", a:["BN3 7QT","BN37QT"]},
          {n:4, pre:"Mobile number:", a:["07945112860","07945 112 860"]},
          {n:5, pre:"Course chosen:", post:"course (six weeks)", a:["Foundation"]},
          {n:6, pre:"Day:", post:"morning, 9.00 to 12.00", a:["Saturday","Saturdays"]},
          {n:7, pre:"Start date:", a:["14 March","14th March","March 14","March 14th","14th of March"]},
          {n:8, pre:"Must bring: a", post:"and old trainers", a:["towel"]},
          {n:9, pre:"Price for members: £", a:["85"]},
          {n:10, pre:"Heard about the club from a", a:["colleague"]}
        ]}
    ]},
  { context: "You will hear a guide talking to visitors at Ashcombe Country Park.",
    speakers: { G:{name:"Guide", g:"m"} },
    script: [
      {s:"G", t:"Good afternoon, everyone, and welcome to Ashcombe Country Park. My name's Martin, and I'm one of the rangers here. Before you set off, I'd like to tell you a little about the park and what you can do today."},
      {s:"G", t:"The park covers about 400 hectares. Many people assume it was once a royal hunting ground, but in fact for most of its history it was farmland belonging to a single family. The council bought it in 1962 and opened it to the public two years later."},
      {s:"G", t:"Since then, our main aim has changed. In the early days the focus was on sport, and we had football pitches all over the lower meadows. Now our priority is protecting wildlife, especially the rare butterflies that live on the chalk slopes, so most of the pitches have gone."},
      {s:"G", t:"A few practical points. Parking is free, but please keep your ticket, because from next month the car park will close at six instead of eight. Dogs are welcome everywhere except the wildflower meadow, where they must stay on a lead, and the children's play area, where they aren't allowed at all."},
      {s:"G", t:"If you're interested in volunteering, we have lots of roles. People often think we need help with tree planting, but that's done by contractors now. What we really need is people to help count birds and insects. No experience is needed, as we train everyone."},
      {s:"G", t:"Now, let me point out some of the places you might want to visit. You've got a map in your leaflet."},
      {s:"G", t:"Starting with the Old Mill. It's beside the river, and it's no longer working, but inside there's an exhibition about the history of the area. It's the best place to go if it rains."},
      {s:"G", t:"The Walled Garden is just behind the visitor centre. It used to grow vegetables for the family, and our volunteers still grow them today. Everything grown there is sold in the shop."},
      {s:"G", t:"Then there's Kestrel Hill, the highest point in the park. It's a steep climb, but it's where you'll get the best views; on a clear day you can see the sea."},
      {s:"G", t:"Down by the lake is the Boathouse. You can't hire boats any more, I'm sorry to say, but it's where our summer theatre performances take place."},
      {s:"G", t:"The Beech Wood is to the east. It's very quiet, and it's the place where you're most likely to see deer, especially early in the morning."},
      {s:"G", t:"And finally, the Adventure Trail. It was built last year, and it's designed for children between five and twelve. The whole trail is now suitable for wheelchairs as well, which is something we're very proud of."}
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items: [
        {n:11, q:"Before 1962, the land of Ashcombe Country Park was", opts:["a royal hunting ground.","owned by one family.","owned by the council."], a:"B"},
        {n:12, q:"The park's main priority today is", opts:["providing sports facilities.","protecting wildlife.","attracting more visitors."], a:"B"},
        {n:13, q:"Next month, the car park will", opts:["start charging visitors.","close earlier.","open later."], a:"B"},
        {n:14, q:"Volunteers are most needed to", opts:["plant trees.","train new staff.","record wildlife."], a:"C"}
      ]},
      { type:"match", instr:"What does the guide say about each place? Choose <em>SIX</em> answers from the box and write the correct letter, <em>A–H</em>, next to Questions 15–20.",
        optTitle:"Information", options:[["A","good for wet weather"],["B","produces food for sale"],["C","offers views of the coast"],["D","is used for plays"],["E","has boats for hire"],["F","good for seeing animals"],["G","accessible to wheelchair users"],["H","closed for repairs"]],
        items:[ {n:15,q:"Old Mill",a:"A"},{n:16,q:"Walled Garden",a:"B"},{n:17,q:"Kestrel Hill",a:"C"},{n:18,q:"Boathouse",a:"D"},{n:19,q:"Beech Wood",a:"F"},{n:20,q:"Adventure Trail",a:"G"} ]}
    ]},
  { context: "You will hear two students, Maya and Tom, talking to their tutor about a research project on food waste in the university.",
    speakers: { D:{name:"Dr Lewis", g:"m"}, M:{name:"Maya", g:"f"}, T:{name:"Tom", g:"m"} },
    script: [
      {s:"D", t:"So, Maya, Tom, how is the food waste project going?"},
      {s:"M", t:"Pretty well, I think. We've finished collecting data from the three canteens on campus."},
      {s:"D", t:"Good. And what did you find most useful as a research method?"},
      {s:"T", t:"We tried a few things. The questionnaire for students wasn't very successful; hardly anyone filled it in. But weighing the waste bins at the end of each day gave us really reliable figures."},
      {s:"M", t:"And the interviews with the kitchen staff were really valuable too. They told us things we'd never have found out from the numbers alone."},
      {s:"D", t:"What about photographing the plates? You mentioned that last time."},
      {s:"T", t:"We dropped that idea. The canteen managers weren't comfortable with it."},
      {s:"D", t:"Fair enough. So, what were the main results?"},
      {s:"M", t:"The biggest surprise for us was where the waste came from. We expected it to be mostly food that students left on their plates, but actually most of it was food that was cooked and never served."},
      {s:"D", t:"That's common. Why do you think that happens?"},
      {s:"T", t:"The kitchens plan the menu a week ahead, and they always cook for the maximum number of students, even on days when lots of people are away, like Fridays."},
      {s:"D", t:"And did the type of food make a difference?"},
      {s:"M", t:"Yes. Rice and pasta were wasted most. Salads, surprisingly, were hardly wasted at all, because they're prepared in small amounts during the day."},
      {s:"D", t:"Interesting. Now, for the presentation next week, what are you going to recommend?"},
      {s:"T", t:"Well, we thought about suggesting smaller plates, but there's research that shows it only helps a little. We think the best solution is an app where students say in the morning whether they'll eat lunch in the canteen."},
      {s:"D", t:"Do you think students would use it?"},
      {s:"M", t:"I'm not sure, to be honest. I think they'd use it for a week and then forget. Tom's more optimistic."},
      {s:"T", t:"If there's a small reward, like a discount on coffee, I think they'd keep using it."},
      {s:"D", t:"Let's talk about the canteen managers. How did they react to your findings?"},
      {s:"M", t:"The manager at North Hall was very keen. She's already started cooking pasta in smaller batches."},
      {s:"T", t:"The manager at the Library Café was a bit defensive at first. He said their figures were the best on campus, which isn't really true. But in the end he agreed to share his data with us."},
      {s:"M", t:"And at the Sports Centre canteen, the manager agreed with everything we said, but he told us he can't change anything without permission from head office."},
      {s:"D", t:"And the catering director? Did you talk to her?"},
      {s:"T", t:"Yes. She was worried about the cost of the app. She said she would only support it if we could show it would save money within a year."},
      {s:"D", t:"Well, that gives you a clear target for your presentation, then."}
    ],
    groups: [
      { type:"multi", n:[21,22], instr:"Choose <em>TWO</em> letters, <em>A–E</em>.", q:"Which TWO research methods did the students find most useful?",
        opts:["a questionnaire for students","weighing waste bins","interviewing kitchen staff","photographing plates","observing students eating"], a:["B","C"] },
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items: [
        {n:23, q:"What surprised the students about the food waste?", opts:["Most of it was food left on plates.","Most of it was food that was never served.","There was less of it than they expected."], a:"B"},
        {n:24, q:"Why do the kitchens cook too much food?", opts:["They prepare for the largest possible number of students.","They cannot predict which dishes will be popular.","They change the menu every day."], a:"A"},
        {n:25, q:"Which food was wasted least?", opts:["pasta","rice","salad"], a:"C"},
        {n:26, q:"What do the students plan to recommend?", opts:["using smaller plates","an app for students to plan their meals","reducing the size of portions"], a:"B"}
      ]},
      { type:"match", instr:"What was the reaction of each person to the students' findings? Choose <em>FOUR</em> answers from the box and write the correct letter, <em>A–F</em>, next to Questions 27–30.",
        optTitle:"Reactions", options:[["A","has already made a change"],["B","refused to share information"],["C","disagreed at first but later cooperated"],["D","agreed but has no power to act"],["E","wants evidence of financial benefit"],["F","thought the research was too small"]],
        items:[ {n:27,q:"North Hall manager",a:"A"},{n:28,q:"Library Café manager",a:"C"},{n:29,q:"Sports Centre manager",a:"D"},{n:30,q:"Catering director",a:"E"} ]}
    ]},
  { context: "You will hear part of a lecture about mangrove forests.",
    speakers: { L:{name:"Lecturer", g:"f"} },
    script: [
      {s:"L", t:"Today I'm going to talk about one of the most productive and, until recently, most undervalued ecosystems on the planet: mangrove forests."},
      {s:"L", t:"Mangroves are trees and shrubs that grow along tropical and subtropical coastlines, in the zone between high and low tide. That means their roots are covered by salt water twice a day, which would kill almost any other tree."},
      {s:"L", t:"So how do they survive? Some species filter out the salt at their roots. Others take in the salt and then get rid of it through their leaves; if you lick a mangrove leaf, it tastes salty. A third method is to store the salt in old leaves, which then fall off."},
      {s:"L", t:"The soil in which mangroves grow is mud with very little oxygen. To solve this, many species have special roots that grow upwards out of the mud, like small pencils. They work rather like a snorkel, allowing the tree to take in air at low tide."},
      {s:"L", t:"Mangroves also reproduce in an unusual way. Instead of dropping seeds, many species produce seedlings that start to grow while still attached to the parent tree. When they drop, they can float for up to a year before settling in the mud."},
      {s:"L", t:"Now, why do mangroves matter? First, they protect coastlines. The dense tangle of roots slows down waves, and studies after major storms have shown that villages behind mangrove forests suffered far less damage than those without them. The roots also trap sediment, which stops erosion of the shore."},
      {s:"L", t:"Second, they are nurseries for marine life. Many species of fish and shellfish lay their eggs among the roots, where the young are safe from larger predators. In some regions, it is estimated that three quarters of the fish caught commercially spend part of their life in mangroves."},
      {s:"L", t:"Third, and this is what has attracted the most attention recently, mangroves store huge amounts of carbon. Most of it isn't in the trees themselves but in the soil beneath them, where dead material builds up over thousands of years. Hectare for hectare, mangroves can hold up to four times as much carbon as a tropical rainforest."},
      {s:"L", t:"Despite all this, around a third of the world's mangroves have been lost in the last fifty years. The biggest single cause has been the creation of ponds for shrimp farming, particularly in Southeast Asia. Other causes include coastal development for tourism, and pollution."},
      {s:"L", t:"What is being done? Early replanting projects often failed, because people planted a single species in places where mangroves had never grown naturally. More successful projects now focus on restoring the natural flow of water, and then allowing the forest to come back on its own. Crucially, the best results come when local communities are involved and receive some income from the forest, for example from sustainable fishing or from ecotourism."}
    ],
    groups: [
      { type:"gap", instr:"Complete the notes below. Write <em>ONE WORD ONLY</em> for each answer.", title:"Mangrove forests",
        items: [
          {h:"Survival in salt water"},
          {n:31, pre:"Some species remove salt through their", a:["leaves"]},
          {n:32, pre:"Special roots act like a", post:"so trees can breathe at low tide", a:["snorkel"]},
          {n:33, pre:"Seedlings can", post:"for up to a year before settling", a:["float"]},
          {h:"Value of mangroves"},
          {n:34, pre:"Roots slow down", post:"and protect villages in storms", a:["waves"]},
          {n:35, pre:"Roots trap sediment and prevent", a:["erosion"]},
          {n:36, pre:"Young fish are protected from", a:["predators"]},
          {n:37, pre:"Most carbon is stored in the", post:"rather than the trees", a:["soil"]},
          {h:"Threats and restoration"},
          {n:38, pre:"Main cause of loss: ponds for", post:"farming", a:["shrimp","shrimps"]},
          {n:39, pre:"Better projects restore the natural flow of", a:["water"]},
          {n:40, pre:"Success depends on involving local", a:["communities"]}
        ]}
    ]}
  ]},

  reading: { passages: [
  { title: "Farming upwards: the promise of vertical agriculture",
    paras: [
      "In a converted warehouse on the edge of Newark, New Jersey, rows of leafy greens grow in trays stacked twelve levels high. There is no soil, no sunlight and no rain. Instead, the plants are fed a fine mist of nutrients, and pink-tinted LED lights shine on them for up to sixteen hours a day. This is vertical farming, an idea that has moved from science fiction to supermarket shelves in little more than two decades.",
      "The concept is usually credited to Dickson Despommier, a professor of public health at Columbia University, who in 1999 challenged his students to design a farm that could feed 50,000 people from a single skyscraper. The students' plans were never built, but the idea spread quickly. Supporters argued that growing food inside cities would cut the distance it travels to consumers, reduce the need for farmland and protect crops from droughts, floods and pests.",
      "Some of these benefits have proved real. Because water in an indoor farm is recycled, vertical farms typically use around 95 per cent less water than field agriculture for the same crop. Pesticides are rarely needed, since insects cannot easily get in. And because conditions are controlled, a lettuce can be harvested every few weeks, all year round, whatever the weather outside.",
      "However, the industry has also faced serious difficulties. The greatest of these is energy. Sunlight is free, but artificial light is not, and a vertical farm must also be heated or cooled and ventilated. In 2022 and 2023, when electricity prices rose sharply in Europe, several well-funded companies went out of business. Critics point out that if the electricity comes from fossil fuels, the carbon footprint of an indoor lettuce may actually be higher than that of one grown in a field and transported hundreds of kilometres.",
      "A second limitation is the range of crops. Leafy greens and herbs are ideal: they grow quickly, are mostly water, and can be sold at a high price. Staple crops such as wheat, rice and potatoes are a different matter. They need far more light and space, and a kilogram of wheat sells for very little. One researcher calculated that growing all of the United States' wheat indoors would require more electricity than the country currently produces in total.",
      "Supporters respond that these problems are temporary. LED lights have become dramatically more efficient over the last fifteen years, and the cost of solar and wind power continues to fall. Some newer farms are being built next to renewable energy plants, or in places such as Iceland where geothermal power is cheap. Others are experimenting with robots to plant and harvest crops, since labour is the second biggest cost after energy.",
      "Perhaps the most realistic view is that vertical farming will not replace traditional agriculture, but will become one part of a wider food system. In cities with little farmland and extreme climates, such as Singapore or Dubai, it already makes economic sense. Elsewhere, it may find its place supplying fresh, high-value produce to restaurants and supermarkets, while fields continue to provide the bulk of the calories the world needs."
    ],
    groups: [
      { type:"tfng", instr:"Do the following statements agree with the information given in Reading Passage 1? Choose <em>TRUE</em> if the statement agrees with the information, <em>FALSE</em> if the statement contradicts the information, <em>NOT GIVEN</em> if there is no information on this.", items:[
        {n:1, q:"The farm in Newark uses natural sunlight in addition to LED lighting.", a:"FALSE"},
        {n:2, q:"Despommier's students designed a building that was later constructed in New York.", a:"FALSE"},
        {n:3, q:"Vertical farms usually need much less water than conventional farms.", a:"TRUE"},
        {n:4, q:"Vertical farms in Asia have the lowest energy costs in the world.", a:"NOT GIVEN"},
        {n:5, q:"Some vertical farming companies closed when energy became more expensive.", a:"TRUE"},
        {n:6, q:"An indoor lettuce always has a smaller carbon footprint than a field-grown one.", a:"FALSE"},
        {n:7, q:"Labour is the largest single cost for most vertical farms.", a:"FALSE"}
      ]},
      { type:"gap", instr:"Complete the notes below. Choose <em>ONE WORD ONLY</em> from the passage for each answer.", title:"Vertical farming",
        items:[
          {h:"Suitable crops"},
          {n:8, pre:"leafy greens and", post:": fast-growing and valuable", a:["herbs"]},
          {h:"Unsuitable crops"},
          {n:9, pre:"staple crops need more light and", a:["space"]},
          {n:10, pre:"growing all US wheat indoors would need too much", a:["electricity"]},
          {h:"Possible solutions"},
          {n:11, pre:"more efficient", post:"lights", a:["LED"]},
          {n:12, pre:"farms in Iceland can use cheap", post:"power", a:["geothermal"]},
          {n:13, pre:"using", post:"to plant and harvest", a:["robots"]}
        ]}
    ]},
  { title: "Reading the past in ice", labels: true,
    paras: [
      "Deep beneath the surface of Antarctica and Greenland lies one of the most detailed records of Earth's history ever discovered. Each year, snow falls on the ice sheets and is slowly pressed down by the snow above it until it turns into ice. Because the snow does not melt in these cold regions, the layers build up, year after year, for hundreds of thousands of years. By drilling down and pulling out long cylinders of ice, known as ice cores, scientists can read these layers rather like the rings of a tree.",
      "The deepest cores are more than three kilometres long. Extracting them is a slow and expensive process that can take several seasons. The drill is lowered through a hole little wider than a person's arm, and each section of ice, usually about three metres long, is brought to the surface, measured, cut and packed into insulated boxes. These are then flown to laboratories, often thousands of kilometres away, where they are stored at temperatures of minus 35 degrees Celsius.",
      "What makes ice cores so valuable is the air trapped inside them. As snow turns to ice, tiny bubbles of the atmosphere are sealed in. These bubbles are genuine samples of the air as it was when the ice formed. By measuring the gases in them, researchers have been able to show how levels of carbon dioxide and methane have changed over the past 800,000 years, and to compare them with today's levels.",
      "The ice itself contains information too. The chemical composition of the water, specifically the ratio between two forms of oxygen, reveals the temperature at the time the snow fell. When this temperature record is placed alongside the record of carbon dioxide, the two lines rise and fall together with remarkable closeness, providing some of the strongest evidence for the link between greenhouse gases and climate.",
      "Ice cores also preserve dust, ash and other particles. Layers of volcanic ash allow scientists to date major eruptions, sometimes very precisely. In one well-known case, a layer of ash in a Greenland core matched the eruption of an Icelandic volcano recorded in historical documents, confirming the age of the ice. Dust levels show how windy and dry the climate was: during ice ages, the cores contain up to twenty times more dust than during warmer periods.",
      "The technique is not without problems. Near the bottom of an ice sheet, the enormous pressure and the heat from the rock below can cause the ice to flow and fold, mixing up the layers. In some places the bottom of the ice even melts. For this reason, scientists choose drilling sites very carefully, usually on high, flat areas where the ice moves slowly. Even so, the oldest part of a core is always the hardest to interpret.",
      "The search is now on for ice that is even older. An international project known as Beyond EPICA has been drilling at a site in East Antarctica, called Little Dome C, chosen after years of radar surveys. The team hopes to recover ice up to 1.5 million years old. If they succeed, the core could help to explain a puzzle that has long troubled climate scientists: why, around a million years ago, the cycle of ice ages changed from about 41,000 years to about 100,000 years."
    ],
    groups: [
      { type:"match", instr:"Reading Passage 2 has seven paragraphs, <em>A–G</em>. Choose the correct heading for each paragraph from the list of headings below.",
        optTitle:"List of Headings", options:[["i","Clues to past temperatures"],["ii","Why the deepest ice is difficult to use"],["iii","How a natural archive is formed"],["iv","The cost of climate research"],["v","Samples of ancient atmosphere"],["vi","The physical work of collecting ice"],["vii","Evidence from particles in the ice"],["viii","A new attempt to look further back"],["ix","How tree rings compare with ice"]],
        items:[ {n:14,q:"Paragraph A",a:"iii"},{n:15,q:"Paragraph B",a:"vi"},{n:16,q:"Paragraph C",a:"v"},{n:17,q:"Paragraph D",a:"i"},{n:18,q:"Paragraph E",a:"vii"},{n:19,q:"Paragraph F",a:"ii"},{n:20,q:"Paragraph G",a:"viii"} ]},
      { type:"mcq", instr:"Choose the correct letter, <em>A, B, C or D</em>.", items:[
        {n:21, q:"According to the writer, ice layers build up in Antarctica because", opts:["snow falls there more heavily than elsewhere.","the snow does not melt.","the ice sheet is very thick.","the layers are pressed together quickly."], a:"B"},
        {n:22, q:"The temperature at the time snow fell is shown by", opts:["the amount of carbon dioxide in the bubbles.","the thickness of each layer.","the proportion of two types of oxygen.","the quantity of dust in the ice."], a:"C"},
        {n:23, q:"Why do scientists drill on high, flat areas?", opts:["The ice there moves slowly.","The ice there is thickest.","These areas are easier to reach.","The bottom of the ice there is frozen to the rock."], a:"A"}
      ]},
      { type:"gap", instr:"Complete the sentences below. Choose <em>NO MORE THAN TWO WORDS</em> from the passage for each answer.", items:[
        {n:24, pre:"Each section of ice is packed into", post:"before being flown to laboratories.", a:["insulated boxes"]},
        {n:25, pre:"A layer of", post:"in a Greenland core helped confirm the age of the ice.", a:["volcanic ash","ash"]},
        {n:26, pre:"The Little Dome C site was selected using", post:"carried out over several years.", a:["radar surveys"]}
      ]}
    ]},
  { title: "The uses of boredom",
    paras: [
      "For most of the twentieth century, psychologists showed little interest in boredom. It was regarded as a trivial, if unpleasant, feeling: the mental equivalent of an itch, to be scratched and forgotten. That attitude has changed. Over the past two decades, a growing body of research has examined what boredom is, why we feel it and, more controversially, whether it might be good for us.",
      "Part of the difficulty has been agreeing on a definition. The psychologist John Eastwood and his colleagues have proposed that boredom is the experience of wanting, but being unable, to engage in satisfying activity. On this view, boredom is not simply a lack of things to do. A person with a long list of tasks can be bored if none of the tasks seems meaningful, while a person with nothing to do may not be bored at all if they are content to rest.",
      "Studies have consistently linked boredom with negative outcomes. People who are frequently bored are more likely to report depression and anxiety, and boredom has been associated with overeating, risky driving and gambling. In one widely reported experiment, many participants left alone in a room for fifteen minutes chose to give themselves a mild electric shock rather than sit with their own thoughts. To some observers, the conclusion seemed obvious: boredom is a problem to be solved.",
      "Yet a number of researchers argue that this view is incomplete. They suggest that boredom, like pain, is a signal. Pain tells us that something is wrong with the body; boredom tells us that what we are doing is not meeting our needs. Seen in this way, the feeling is not harmful in itself. What matters is how we respond. If boredom pushes a person to look for a more rewarding goal, it has done its job. Problems arise when people respond in ways that only relieve the feeling briefly, such as reaching for a phone.",
      "Some evidence also suggests that boredom can encourage creativity. In a study at the University of Central Lancashire, participants who first completed a deliberately dull task, copying numbers from a telephone directory, later produced more original ideas when asked to think of uses for a pair of plastic cups than participants who had not done the dull task. The researchers argued that boredom causes the mind to wander, and that daydreaming allows new connections to form. Other teams, however, have struggled to repeat these results, and the size of the effect remains uncertain.",
      "The implications for education are much debated. Boredom is extremely common in classrooms, and it is reliably associated with lower achievement. Few researchers would argue that teachers should deliberately bore their students. But some argue that children who are constantly entertained, at school and at home, never learn to tolerate boredom or to find their own sources of interest, a skill that becomes increasingly important as they grow older.",
      "It may be, then, that the real issue is not boredom itself but our relationship with it. Modern technology offers an almost unlimited supply of instant distraction, and it has never been easier to avoid feeling bored for even a moment. Whether that is entirely a good thing is, at the very least, an open question."
    ],
    groups: [
      { type:"ynng", instr:"Do the following statements agree with the claims of the writer in Reading Passage 3? Choose <em>YES</em> if the statement agrees with the claims of the writer, <em>NO</em> if the statement contradicts the claims of the writer, <em>NOT GIVEN</em> if it is impossible to say what the writer thinks about this.", items:[
        {n:27, q:"Until recently, psychologists considered boredom an important subject of study.", a:"NO"},
        {n:28, q:"According to Eastwood's definition, being busy prevents a person from feeling bored.", a:"NO"},
        {n:29, q:"Frequent boredom is connected with a number of harmful behaviours.", a:"YES"},
        {n:30, q:"Women are more likely than men to choose an electric shock over sitting quietly.", a:"NOT GIVEN"},
        {n:31, q:"Checking a phone is an effective long-term response to boredom.", a:"NO"}
      ]},
      { type:"mcq", instr:"Choose the correct letter, <em>A, B, C or D</em>.", items:[
        {n:32, q:"Why does the writer compare boredom with pain?", opts:["to show that both are unpleasant","to suggest that both carry useful information","to argue that boredom can cause physical illness","to explain why people try to avoid boredom"], a:"B"},
        {n:33, q:"In the Central Lancashire study, participants who did the dull task", opts:["copied more numbers accurately.","became more anxious.","gave more creative answers.","were unable to concentrate later."], a:"C"},
        {n:34, q:"What does the writer say about the creativity research?", opts:["Its findings have not always been confirmed.","It has been widely accepted.","It was poorly designed.","It shows a very large effect."], a:"A"},
        {n:35, q:"What point is made about children in paragraph 6?", opts:["Teachers should make lessons less entertaining.","Bored children always achieve less at school.","Learning to cope with boredom is a valuable skill.","Children today are more bored than in the past."], a:"C"}
      ]},
      { type:"match", instr:"Complete the summary using the list of words, <em>A–I</em>, below.",
        optTitle:"Summary: Rethinking boredom", options:[["A","signal"],["B","distraction"],["C","definition"],["D","achievement"],["E","goal"],["F","danger"],["G","relief"],["H","wander"],["I","tolerate"]],
        items:[
          {n:36, q:"Researchers have struggled to agree on a precise ______ of boredom.", a:"C"},
          {n:37, q:"Some now see boredom as a ______ that our current activity is not satisfying.", a:"A"},
          {n:38, q:"Ideally, it leads people to find a more rewarding ______.", a:"E"},
          {n:39, q:"It may also make the mind ______, which can lead to new ideas.", a:"H"},
          {n:40, q:"Technology now offers constant ______, making boredom easy to avoid.", a:"B"}
        ]}
    ]}
  ]},

  writing: {
    task1: {
      prompt: "The bar chart below shows the average number of hours per week that people in three age groups in one country spent on four leisure activities in 2023.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      chart: { type:"bar", title:"Average weekly hours on leisure activities, 2023", unit:"Hours per week", xLabels:["16–24","25–44","45–64"],
        series:[{name:"Social media",data:[14,8,4]},{name:"Watching TV",data:[6,9,15]},{name:"Sport/exercise",data:[5,3,2.5]},{name:"Reading",data:[2,3,6]}] },
      plan: [
        "An overview stating that the youngest group spent most time on social media while the oldest group watched the most TV, and that time on sport fell with age while reading rose.",
        "Accurate figures: 14 hours of social media for 16–24 compared with 4 for 45–64; TV rising from 6 to 15 hours.",
        "Comparisons across groups (e.g. the oldest group watched over twice as much TV as the youngest; reading tripled from 2 to 6 hours).",
        "Data grouped logically into two body paragraphs (e.g. screen activities, then sport and reading).",
        "No opinions or explanations of why the differences exist." ]
    },
    task2: {
      prompt: "Some people think universities should mainly provide graduates with the knowledge and skills needed in the workplace. Others think the true function of a university is to give access to knowledge for its own sake, regardless of whether the course is useful to an employer.<br><br>Discuss both these views and give your own opinion.<br><br>Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
      plan: [
        "Both views discussed in reasonable balance, each in its own paragraph, with a clear personal opinion in the introduction and conclusion.",
        "Workplace view: high tuition costs, students need jobs, employers want ready graduates, national economy needs skills (e.g. engineering, nursing).",
        "Knowledge view: critical thinking, research that later becomes useful (basic science), culture and humanities, jobs change faster than courses.",
        "An opinion that goes beyond ‘both are important’, e.g. a university should teach transferable thinking skills through any subject, with work placements as an addition.",
        "Specific, developed examples rather than lists of ideas; paragraphs with clear topic sentences." ]
    }
  },

  speaking: {
    examiner: "f",
    part1: [
      "Let's talk about where you live. Do you live in a house or a flat?",
      "What do you like most about the area where you live?",
      "Is there anything you would like to change about your neighbourhood?",
      "Now let's talk about reading. How often do you read for pleasure?",
      "What kind of things did you read when you were a child?",
      "Do you prefer reading on paper or on a screen? Why?",
      "Let's move on to the weather. What's the weather usually like where you live?",
      "Does the weather ever affect your mood?",
      "What do you like to do on a rainy day?"
    ],
    part2: { topic: "Describe a time when you helped someone.", bullets: ["who you helped","when and where it happened","what you did to help"], last: "and explain how you felt about helping this person.",
      follow: ["Do you often help other people?"] },
    part3topic: "helping others",
    part3: [
      "Why do you think some people enjoy volunteering?",
      "Should schools require students to do community service? Why or why not?",
      "Do you think people are less willing to help strangers than they were in the past?",
      "Who should be mainly responsible for helping the elderly: their families or the government?",
      "How can technology help people support each other in a community?"
    ]
  }
});
