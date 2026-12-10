/* KM IELTS Mock Test 2. Original material in IELTS Academic format. */
KMTests.register({
  id: 2, title: "Mock Test 2",
  listening: { parts: [
  { context: "You will hear a woman reporting a lost item at a railway station's lost property office.",
    speakers: { O:{name:"Officer", g:"m"}, W:{name:"Woman", g:"f"} },
    script: [
      {s:"O", t:"Lost property, good afternoon. How can I help you?"},
      {s:"W", t:"Hello. I left a bag on a train this morning and I'm hoping someone has handed it in."},
      {s:"O", t:"Let's see. I'll fill in a report for you. What's your surname?"},
      {s:"W", t:"It's Pellegrini. P, E, double L, E, G, R, I, N, I."},
      {s:"O", t:"Thank you. And a contact number?"},
      {s:"W", t:"It's 0161 498 3327."},
      {s:"O", t:"Got it. Now, which train were you on?"},
      {s:"W", t:"The 8.15 from Leeds. No, wait, I missed that one. It was the 8.45."},
      {s:"O", t:"The 8.45 from Leeds, arriving here at about ten. Do you remember which part of the train you were sitting in?"},
      {s:"W", t:"Near the front. I think it was coach B, because I remember the quiet carriage sign."},
      {s:"O", t:"OK. Now, could you describe the bag?"},
      {s:"W", t:"It's a small backpack, dark green, with a brown leather strap at the top."},
      {s:"O", t:"Is there anything written on it, a brand or a name tag?"},
      {s:"W", t:"There's a little badge on the front shaped like a mountain. That's probably the easiest way to recognise it."},
      {s:"O", t:"And what was inside?"},
      {s:"W", t:"My laptop was the most important thing. Also a purple umbrella, and a notebook. Oh, and my glasses, in a black case."},
      {s:"O", t:"Any money or cards?"},
      {s:"W", t:"No, thankfully, I keep my purse in my coat."},
      {s:"O", t:"Good. Now, if it's handed in, we'll keep it here for up to three months. When you come to collect it, you'll need to show some identification, like a passport or driving licence."},
      {s:"W", t:"Is there a fee?"},
      {s:"O", t:"There is, I'm afraid. It's normally 12 pounds for most items, but for laptops and other electronics it's 20 pounds, because of the extra security."},
      {s:"W", t:"That's fine. And can someone else collect it for me?"},
      {s:"O", t:"Yes, as long as they bring a letter signed by you, plus their own ID."},
      {s:"W", t:"Great. What time are you open?"},
      {s:"O", t:"Monday to Friday, seven in the morning until seven in the evening. At weekends we close at four."},
      {s:"W", t:"Thanks so much for your help."}
    ],
    groups: [
      { type:"gap", instr:"Complete the form below. Write <em>ONE WORD AND/OR A NUMBER</em> for each answer.", title:"Lost Property Report",
        items: [
          {n:1, pre:"Surname:", a:["Pellegrini"]},
          {n:2, pre:"Phone:", a:["01614983327","0161 498 3327"]},
          {n:3, pre:"Train: the", post:"from Leeds", a:["8.45","8:45","0845"]},
          {n:4, pre:"Seat: coach", a:["B"]},
          {n:5, pre:"Item: small dark green", a:["backpack","rucksack"]},
          {n:6, pre:"Identifying feature: a badge shaped like a", a:["mountain"]},
          {n:7, pre:"Contents: laptop, purple umbrella,", post:", glasses in black case", a:["notebook"]},
          {h:"Collection"},
          {n:8, pre:"Need to show a passport or driving", a:["licence","license"]},
          {n:9, pre:"Fee for electronics: £", a:["20"]},
          {n:10, pre:"Someone else can collect it with a signed", a:["letter"]}
        ]}
    ]},
  { context: "You will hear a radio presenter talking about a new city bicycle-sharing scheme.",
    speakers: { P:{name:"Presenter", g:"f"} },
    script: [
      {s:"P", t:"And now for some local news. From next Monday, Hartfield will finally get its own bike-sharing scheme, called CityCycle, and I've been finding out how it will work."},
      {s:"P", t:"The scheme has been talked about for nearly ten years. The main reason it took so long wasn't money, as many people assumed, but finding space for the docking stations in the narrow streets of the old town. In the end, the council agreed to remove some parking spaces to make room."},
      {s:"P", t:"To begin with, there will be 600 bikes at 50 stations. A third of the bikes are electric, which should help with the steep hills on the north side of the city."},
      {s:"P", t:"To use the scheme, you'll need to download the app. You can't pay at the stations themselves, which some people have complained about, but the council says there will be a telephone service for people without a smartphone."},
      {s:"P", t:"What about cost? There's no joining fee. A single ride of up to 30 minutes costs one pound fifty, and an annual membership costs 90 pounds, which gives you unlimited rides of up to 45 minutes each."},
      {s:"P", t:"The council's main hope is that the scheme will reduce traffic in the centre. But the organisers told me that, in other cities, the biggest change has actually been that people use buses and trains more, because they can cycle to the station."},
      {s:"P", t:"Now, a few practical details. Helmets aren't provided, so you'll need to bring your own. Children can use the bikes from the age of 16, but under-18s need a parent to register them."},
      {s:"P", t:"And if a bike has a problem, a flat tyre for example, you should press the red button on the docking station. That marks the bike as damaged, so the next person doesn't take it."},
      {s:"P", t:"Finally, to celebrate the launch, all rides will be free for the first weekend. There'll also be a family cycling event in Victoria Park on Saturday, starting at the bandstand at ten o'clock, with free bike checks from the local cycling club."}
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items: [
        {n:11, q:"Why did it take so long to introduce the scheme?", opts:["There was not enough money.","It was hard to find space for stations.","Local people were against it."], a:"B"},
        {n:12, q:"What proportion of the bikes are electric?", opts:["one quarter","one third","one half"], a:"B"},
        {n:13, q:"How do users pay for the bikes?", opts:["at the docking stations","through an app","at the council offices"], a:"B"},
        {n:14, q:"According to the organisers, in other cities the scheme has mainly led to", opts:["less traffic in the centre.","more use of public transport.","fewer car parking spaces."], a:"B"},
        {n:15, q:"Users under 18 must", opts:["be registered by a parent.","wear a helmet provided by the scheme.","ride with an adult."], a:"A"}
      ]},
      { type:"gap", instr:"Complete the notes below. Write <em>ONE WORD AND/OR A NUMBER</em> for each answer.", title:"CityCycle: key facts",
        items: [
          {n:16, pre:"Annual membership: £", a:["90"]},
          {n:17, pre:"Members can ride for up to", post:"minutes each time", a:["45"]},
          {n:18, pre:"Problem with a bike: press the", post:"button", a:["red"]},
          {n:19, pre:"Launch event: starts at the", post:"in Victoria Park", a:["bandstand"]},
          {n:20, pre:"Free bike", post:"from a local club", a:["checks"]}
        ]}
    ]},
  { context: "You will hear two students, Ben and Sophie, discussing a presentation about noise in cities.",
    speakers: { B:{name:"Ben", g:"m"}, S:{name:"Sophie", g:"f"} },
    script: [
      {s:"S", t:"So, Ben, we need to decide how to organise our presentation on urban noise. Have you looked at the reading list?"},
      {s:"B", t:"Most of it. The article by Morales was the most helpful for me. It's quite old, but it explains clearly how noise is actually measured."},
      {s:"S", t:"I found that one hard going. I preferred the government report, because it has up-to-date figures for our own city."},
      {s:"B", t:"True. We should definitely use those figures. What surprised me in the report was that the main source of noise complaints isn't traffic."},
      {s:"S", t:"No, it's neighbours, isn't it? Loud music and parties. Traffic is the biggest source of noise overall, but people complain less about it because they feel nothing can be done."},
      {s:"B", t:"Exactly. So, how should we start? I thought we could play a recording of a busy street to get people's attention."},
      {s:"S", t:"I like that, but the room has terrible speakers. What about asking the audience to guess how loud different places are? That gets them involved."},
      {s:"B", t:"Good idea. Let's do that."},
      {s:"S", t:"Then we need to cover the health effects. The evidence on sleep is really strong."},
      {s:"B", t:"Yes, and the link with heart disease, though that's still debated. I think we should mention it but say clearly that the evidence is limited."},
      {s:"S", t:"Agreed. What about solutions? I think the most interesting one is the quiet road surfaces they've tested in the Netherlands."},
      {s:"B", t:"They're very expensive, though. I'd focus on planting trees and hedges. The effect on actual noise levels is small, but people report feeling much calmer."},
      {s:"S", t:"OK, we can include both. Now, let's divide up the work. I'm happy to do the introduction and the audience activity."},
      {s:"B", t:"Then I'll take the section on how noise is measured, since I've read Morales."},
      {s:"S", t:"Fine. Who'll do the health effects? We need someone to check those medical studies."},
      {s:"B", t:"Could you do that? You're better with statistics. I'll make the slides for everything, though."},
      {s:"S", t:"Deal. And the solutions section?"},
      {s:"B", t:"Let's do that together, since we each have a favourite idea. And I suppose the conclusion should be short. Shall I write that, as I'm doing the slides anyway?"},
      {s:"S", t:"Actually, I'd like to do the conclusion, so that I start and finish the presentation. It'll feel more balanced."},
      {s:"B", t:"Fair enough."}
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items: [
        {n:21, q:"Why did Ben find the Morales article useful?", opts:["It contains recent data.","It explains measurement methods clearly.","It focuses on their own city."], a:"B"},
        {n:22, q:"According to the report, most noise complaints are about", opts:["traffic.","building work.","neighbours."], a:"C"},
        {n:23, q:"How will the students begin the presentation?", opts:["by playing a recording","by asking the audience to guess noise levels","by showing figures from the report"], a:"B"},
        {n:24, q:"What do they agree about the link between noise and heart disease?", opts:["It should not be mentioned.","It is the strongest evidence they have.","They should say the evidence is limited."], a:"C"},
        {n:25, q:"Why does Ben want to focus on planting trees?", opts:["It makes people feel calmer.","It greatly reduces noise levels.","It has been tested in the Netherlands."], a:"A"}
      ]},
      { type:"match", instr:"Who will be responsible for each part of the presentation? Write the correct letter, <em>A, B or C</em>, next to Questions 26–30.",
        optTitle:"People", options:[["A","Ben"],["B","Sophie"],["C","both Ben and Sophie"]],
        items:[ {n:26,q:"the audience activity",a:"B"},{n:27,q:"how noise is measured",a:"A"},{n:28,q:"health effects",a:"B"},{n:29,q:"solutions",a:"C"},{n:30,q:"the conclusion",a:"B"} ]}
    ]},
  { context: "You will hear part of a lecture about the concrete used in ancient Rome.",
    speakers: { L:{name:"Lecturer", g:"m"} },
    script: [
      {s:"L", t:"Good morning. Today we're looking at a material that has puzzled engineers for a long time: Roman concrete."},
      {s:"L", t:"Many Roman structures, such as harbour walls and the dome of the Pantheon, are still standing after nearly two thousand years. Modern concrete, by comparison, often begins to crack and fall apart within fifty to a hundred years, especially in seawater."},
      {s:"L", t:"Roman concrete was made from three basic ingredients. The first was lime, made by heating limestone. The second was volcanic ash, which the Romans took mainly from the area around the Bay of Naples. And the third was pieces of rock or broken brick, which gave the concrete its bulk."},
      {s:"L", t:"The Roman writer Vitruvius described how to make it, but for a long time scientists could not explain why it lasted so well. Research over the past decade has given us two key answers."},
      {s:"L", t:"The first concerns seawater. When seawater gets into Roman harbour concrete, it reacts with the volcanic ash and slowly forms new minerals. These minerals grow into the tiny gaps in the concrete, and actually make it stronger over time. In modern concrete, the same seawater causes damage."},
      {s:"L", t:"The second answer is even more surprising. If you look closely at Roman concrete, you'll see small white lumps of lime. For many years these were thought to be a sign of poor mixing. But a team in the United States showed in 2023 that they were probably deliberate. The Romans seem to have used a method called hot mixing, adding lime in a very reactive form, which gave off heat."},
      {s:"L", t:"Why does that matter? Because the white lumps work as a kind of store. When a crack forms and water gets in, the water dissolves some of the lime, which then hardens again inside the crack. In other words, the concrete can repair itself."},
      {s:"L", t:"Could we use these ideas today? Possibly. Producing modern cement is responsible for around eight per cent of global carbon dioxide emissions, partly because it is heated to very high temperatures. Roman-style concrete is made at lower temperatures, so it could have a smaller environmental impact."},
      {s:"L", t:"There are limits, however. Roman concrete is much weaker than modern concrete when it is first made, and it takes a long time to set. That makes it unsuitable for tall buildings. It also doesn't work well with steel reinforcement, which is what allows modern structures to be so large."},
      {s:"L", t:"So it's unlikely to replace modern concrete. But engineers are already testing self-healing mixtures based on the Roman technique, and one promising use is in sea walls, where long life matters more than strength."}
    ],
    groups: [
      { type:"gap", instr:"Complete the notes below. Write <em>ONE WORD ONLY</em> for each answer.", title:"Roman concrete",
        items: [
          {n:31, pre:"Modern concrete may crack within 50–100 years, especially in", a:["seawater"]},
          {h:"Ingredients"},
          {n:32, pre:"lime, made by heating", a:["limestone"]},
          {n:33, pre:"volcanic", post:"from near Naples", a:["ash"]},
          {n:34, pre:"rock or broken", post:"for bulk", a:["brick","bricks"]},
          {h:"Why it lasts"},
          {n:35, pre:"seawater creates new", post:"that fill gaps", a:["minerals"]},
          {n:36, pre:"white lumps were once seen as a sign of poor", a:["mixing"]},
          {n:37, pre:"'hot mixing' produced", a:["heat"]},
          {n:38, pre:"lime dissolves and hardens in a", post:", so the concrete repairs itself", a:["crack"]},
          {h:"Modern use"},
          {n:39, pre:"weak at first and slow to", a:["set"]},
          {n:40, pre:"promising for sea", a:["walls"]}
        ]}
    ]}
  ]},

  reading: { passages: [
  { title: "The humble pencil",
    paras: [
      "Few objects are as ordinary, or as cleverly designed, as the wooden pencil. Billions are made every year, and yet most people who use one have no idea how it is made or where its central material came from.",
      "The story begins in the 1560s in Borrowdale, in the north of England, where local people discovered a large deposit of an unusual black mineral. It left a dark mark on whatever it touched and was soon being used by shepherds to mark their sheep. At the time, it was believed to be a form of lead, and the name 'lead pencil' has survived ever since. In fact, the mineral is graphite, a form of carbon, and pencils have never contained lead.",
      "The Borrowdale deposit was remarkably pure, which meant that it could be cut into solid sticks and used directly. Early users wrapped the sticks in string or sheepskin to keep their hands clean. The graphite was so valuable that the mine was guarded, and for a time the English government controlled its output, partly because graphite was also used to line the moulds for making cannonballs.",
      "Elsewhere in Europe, graphite was less pure and could not be used in this way. The breakthrough came in 1795, when a French engineer, Nicolas-Jacques Conté, found a way to mix powdered graphite with clay and bake the mixture in a kiln. This had two great advantages. Lower-quality graphite could now be used, and by changing the proportion of clay, manufacturers could make pencils that were harder or softer. More clay gives a harder, lighter line; more graphite gives a softer, darker one. The same basic method is still used today.",
      "The wooden case also developed over time. Early cases were made by cutting a groove in a stick of wood, inserting the graphite and gluing a second strip on top. In the nineteenth century, manufacturers in Germany and the United States began to mass-produce pencils, and the preferred wood became cedar, which is soft enough to sharpen easily but does not break. Most pencils are painted yellow, a tradition that began in the 1890s, when a company used the colour to suggest that its graphite came from China, then associated with luxury.",
      "The eraser at the end of the pencil is a more recent addition. Before rubber became common, people removed pencil marks with pieces of bread. A patent for attaching an eraser to a pencil was granted in the United States in 1858, but it was later cancelled on the grounds that it simply combined two existing inventions. In much of Europe, pencils are still commonly sold without one.",
      "Despite the arrival of computers and tablets, demand for pencils has remained surprisingly steady. Artists value the range of tones they can produce, and many students still prefer to write by hand. Pencils also work in conditions where pens fail, such as at very low temperatures or upside down, which is one reason they have been used in space."
    ],
    groups: [
      { type:"tfng", instr:"Do the following statements agree with the information given in Reading Passage 1? Choose <em>TRUE</em>, <em>FALSE</em> or <em>NOT GIVEN</em>.", items:[
        {n:1, q:"Shepherds in Borrowdale were among the first people to use graphite.", a:"TRUE"},
        {n:2, q:"Pencils once contained small amounts of lead.", a:"FALSE"},
        {n:3, q:"The English government controlled the mine because graphite was used in weapons production.", a:"TRUE"},
        {n:4, q:"The Borrowdale mine closed at the end of the eighteenth century.", a:"NOT GIVEN"},
        {n:5, q:"Conté's method allowed poorer-quality graphite to be used.", a:"TRUE"},
        {n:6, q:"Adding more clay makes a pencil line darker.", a:"FALSE"},
        {n:7, q:"Most pencils sold in Europe today have an eraser attached.", a:"FALSE"}
      ]},
      { type:"gap", instr:"Complete the table below. Choose <em>ONE WORD ONLY</em> from the passage for each answer.", title:"Development of the pencil",
        items:[
          {n:8, pre:"Early users covered graphite sticks with string or", a:["sheepskin"]},
          {n:9, pre:"Conté baked graphite and clay in a", a:["kiln"]},
          {n:10, pre:"19th-century makers chose", post:"wood for the case", a:["cedar"]},
          {n:11, pre:"Yellow paint suggested graphite from", a:["China"]},
          {n:12, pre:"Before erasers, people used", post:"to remove marks", a:["bread"]},
          {n:13, pre:"The 1858", post:"for an attached eraser was later cancelled", a:["patent"]}
        ]}
    ]},
  { title: "How animals sleep", labels: true,
    paras: [
      "Every animal that has been carefully studied appears to sleep in some form. This is remarkable, because sleep is dangerous: a sleeping animal cannot look for food, find a mate or watch for predators. The fact that sleep has survived millions of years of evolution suggests that it must provide benefits important enough to outweigh these risks. What those benefits are, however, is still debated.",
      "Sleep varies enormously between species. Brown bats may sleep for nearly twenty hours a day, while wild African elephants, according to a study that fitted sensors to two females, sleep for only about two hours, often standing up. Giraffes also sleep very little. In general, large plant-eating animals sleep less than meat-eaters, probably because they need to spend so much time eating and because they are more exposed to predators.",
      "Some animals have found ways to sleep and stay alert at the same time. Dolphins, which must come to the surface to breathe, sleep with one half of the brain at a time, while the other half stays awake. The eye on the opposite side to the sleeping half is closed. Many birds can do the same, and ducks at the edge of a group have been seen keeping the outward-facing eye open, watching for danger, while those in the middle sleep with both eyes closed.",
      "Even animals with very simple nervous systems sleep. Fruit flies, which have been studied extensively, become less responsive at night, and if they are kept awake they later sleep for longer, just as humans do. In 2017, researchers reported that jellyfish, which have no brain at all, also show a sleep-like state: they pulse more slowly at night and are slower to respond when disturbed. This suggests that sleep may have appeared very early in the history of animal life.",
      "Why sleep? One idea, proposed by the neuroscientist Maiken Nedergaard, is that sleep allows the brain to clean itself. Her team found that in sleeping mice, the spaces between brain cells grow larger, allowing fluid to wash away waste products more quickly. Another theory, associated with Giulio Tononi and Chiara Cirelli, is that during the day the connections between brain cells become stronger, and sleep allows them to be reduced again, so that the brain does not become overloaded and can keep learning.",
      "A third suggestion is that sleep helps to save energy. Body temperature and metabolism drop during sleep in many animals. Critics such as Jerome Siegel, who argues that sleep's main role is to keep animals inactive when activity would be wasteful or risky, point out that the energy saved by sleeping is in fact quite small compared with simply resting quietly. Siegel's view helps to explain why animals that live in very different environments sleep for such different lengths of time.",
      "These theories are not necessarily in competition. Sleep may have begun with one function and gradually taken on others. What is clear is that, in humans at least, the costs of losing sleep are serious, affecting memory, mood, the immune system and the ability to concentrate."
    ],
    groups: [
      { type:"match", instr:"Reading Passage 2 has seven paragraphs, <em>A–G</em>. Which paragraph contains the following information? You may use any letter more than once.",
        optTitle:"Paragraphs", options:[["A",""],["B",""],["C",""],["D",""],["E",""],["F",""],["G",""]],
        items:[
          {n:14, q:"an example of an animal that sleeps without having a brain", a:"D"},
          {n:15, q:"a reason why sleep seems to be risky for animals", a:"A"},
          {n:16, q:"a description of how group position affects sleeping behaviour", a:"C"},
          {n:17, q:"a comparison between the sleep of plant-eaters and meat-eaters", a:"B"},
          {n:18, q:"a list of effects of sleep loss on humans", a:"G"}
        ]},
      { type:"match", instr:"Look at the following statements and the list of researchers below. Match each statement with the correct researcher(s), <em>A–C</em>.",
        optTitle:"Researchers", options:[["A","Maiken Nedergaard"],["B","Giulio Tononi and Chiara Cirelli"],["C","Jerome Siegel"]],
        items:[
          {n:19, q:"Sleep prevents the brain from becoming overloaded.", a:"B"},
          {n:20, q:"Sleep keeps animals inactive at times when activity is not useful.", a:"C"},
          {n:21, q:"Waste is removed from the brain faster during sleep.", a:"A"},
          {n:22, q:"Saving energy is not a strong explanation for sleep.", a:"C"}
        ]},
      { type:"gap", instr:"Complete the summary below. Choose <em>ONE WORD ONLY</em> from the passage for each answer.", title:"Sleeping with half a brain",
        items:[
          {n:23, pre:"Dolphins must reach the surface to", post:", so they sleep with one half of the brain.", a:["breathe"]},
          {n:24, pre:"The", post:"on the opposite side to the sleeping half is closed.", a:["eye"]},
          {n:25, pre:"Ducks at the edge of a group watch for", post:"while others sleep.", a:["danger"]},
          {n:26, pre:"Fruit flies that are kept awake later sleep for", a:["longer"]}
        ]}
    ]},
  { title: "Is it time for a four-day week?",
    paras: [
      "The five-day working week is a surprisingly recent invention. It became common in industrialised countries only in the first half of the twentieth century, after decades of campaigning by trade unions. Henry Ford famously adopted it in his factories in 1926, arguing that workers with more free time would buy more products, including his cars. A century later, a growing number of employers, governments and researchers are asking whether the next step should be a four-day week.",
      "The idea has been tested in several large trials. The most widely reported took place in the United Kingdom in 2022, when 61 companies agreed to reduce working hours by around 20 per cent for six months, without any reduction in pay. Afterwards, the great majority chose to continue with the shorter week, and several made it permanent. Employees reported less stress and burnout, better sleep and more time for family and exercise. Companies reported that revenue stayed broadly the same, and the number of staff leaving fell considerably.",
      "Supporters argue that these results reflect something long observed: that the number of hours spent at work is a poor measure of what is actually achieved. Studies of office workers suggest that a large part of the working day is taken up by unnecessary meetings, interruptions and tasks of little value. A shorter week, they say, forces organisations to remove this waste. In my view, this is the most convincing argument in the four-day week's favour, and it applies to a wide range of office-based jobs.",
      "Nevertheless, the trials have limitations that are often overlooked. The companies that took part chose to do so, and they were mostly small organisations in sectors such as marketing, finance and technology, where work can be measured by results rather than hours. It is far from clear that the same benefits would appear in a hospital, a school or a factory, where many tasks require someone to be physically present for a fixed amount of time. In these settings, a shorter week may simply mean employing more staff, at considerable cost.",
      "There is also the question of how the extra day is achieved. In some cases, employees work the same number of hours over four longer days. Researchers generally agree that this 'compressed' week does not produce the same benefits, and can even increase fatigue. The trials that reported the best results were those in which total hours were genuinely reduced.",
      "Some economists raise a broader concern. If productivity does not rise enough to compensate for shorter hours, they warn, the result could be higher prices or lower wages in the long term. Others point out that average working hours fell steadily throughout the twentieth century while living standards rose, and see no reason why the trend should not continue. Both sides tend to rely on predictions rather than evidence, and I suspect neither can be proved right for some time.",
      "What seems likely is that the four-day week will spread unevenly, adopted first by employers who are competing for skilled staff and whose work suits it. That is not necessarily a bad thing. But policymakers should be cautious about treating the results of a few voluntary trials as proof that the model will work everywhere."
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B, C or D</em>.", items:[
        {n:27, q:"Why does the writer mention Henry Ford?", opts:["to show that business leaders have opposed shorter weeks","to give an early example of an employer reducing working days","to explain why trade unions campaigned for shorter weeks","to suggest that factories were more productive in the past"], a:"B"},
        {n:28, q:"What was one result of the UK trial?", opts:["Revenue increased sharply.","Most companies returned to five days.","Fewer employees left their jobs.","Employees agreed to lower pay."], a:"C"},
        {n:29, q:"In the fourth paragraph, the writer suggests that the trial results", opts:["were falsified by the companies involved.","may not apply to all types of work.","were too recent to be reliable.","were mainly from large organisations."], a:"B"},
        {n:30, q:"What is said about the 'compressed' week?", opts:["It is more popular with employers.","It produces the best results.","It may make workers more tired.","It has not yet been studied."], a:"C"}
      ]},
      { type:"ynng", instr:"Do the following statements agree with the views of the writer in Reading Passage 3? Choose <em>YES</em>, <em>NO</em> or <em>NOT GIVEN</em>.", items:[
        {n:31, q:"Removing wasted time is the strongest argument for a four-day week.", a:"YES"},
        {n:32, q:"Hospitals would benefit more from a four-day week than technology companies.", a:"NO"},
        {n:33, q:"Governments should pay companies to introduce the four-day week.", a:"NOT GIVEN"},
        {n:34, q:"The economic arguments on both sides are currently based on strong evidence.", a:"NO"},
        {n:35, q:"It would be a mistake to assume the model will succeed in every workplace.", a:"YES"}
      ]},
      { type:"match", instr:"Complete each sentence with the correct ending, <em>A–G</em>, below.",
        optTitle:"Endings", options:[["A","because they compete for skilled workers."],["B","because they need staff present for fixed hours."],["C","because the trials lasted only six months."],["D","because total hours fell while living standards improved."],["E","because pay was reduced."],["F","because it made workers buy more."],["G","because meetings and interruptions waste time."]],
        items:[
          {n:36, q:"Some employers may adopt a four-day week first", a:"A"},
          {n:37, q:"Schools and factories may find a shorter week expensive", a:"B"},
          {n:38, q:"Some economists are optimistic about shorter hours", a:"D"},
          {n:39, q:"Supporters believe a shorter week can maintain output", a:"G"},
          {n:40, q:"Ford believed more free time would benefit his business", a:"F"}
        ]}
    ]}
  ]},

  writing: {
    task1: {
      prompt: "The graph below shows the number of visitors (in thousands) to three museums in one city between 2014 and 2024.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      chart: { type:"line", title:"Visitors to three museums, 2014–2024", unit:"Visitors (thousands)", xLabels:["2014","2016","2018","2020","2022","2024"],
        series:[{name:"Science Museum",data:[420,450,500,180,430,560]},{name:"Art Gallery",data:[300,310,290,120,260,270]},{name:"History Museum",data:[150,200,260,90,310,380]}] },
      plan: [
        "Overview: all three museums saw a sharp fall in 2020, followed by recovery; the Science Museum was the most visited throughout, and the History Museum showed the strongest growth overall.",
        "Science Museum: rose from 420,000 to 500,000, dropped to 180,000, then reached a peak of 560,000 in 2024.",
        "History Museum: grew from 150,000 to 380,000, overtaking the Art Gallery in 2022.",
        "Art Gallery: fairly stable around 300,000, fell to 120,000, and recovered only partly to 270,000, ending lower than in 2014.",
        "Use of past tenses, a range of trend vocabulary and accurate approximate figures." ]
    },
    task2: {
      prompt: "In many countries, people are living longer than ever before.<br><br>Do the advantages of this development outweigh the disadvantages?<br><br>Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
      plan: [
        "A clear answer to the question (advantages outweigh, or do not) stated in the introduction and kept throughout.",
        "Advantages: more time with family, older people's experience and volunteering, healthier old age, grandparents providing childcare.",
        "Disadvantages: pension and healthcare costs, smaller working population, pressure on families caring for the very old.",
        "Explanation of why one side is stronger (e.g. costs can be managed through later retirement and preventive healthcare).",
        "Developed examples and a conclusion that summarises the judgement." ]
    }
  },

  speaking: {
    examiner: "f",
    part1: [
      "Let's talk about what you do. Do you work or are you a student?",
      "What do you enjoy most about your work or studies?",
      "Would you like to change your job or subject in the future?",
      "Let's move on to music. What kind of music do you listen to?",
      "Did you learn to play a musical instrument as a child?",
      "Do you prefer listening to music alone or with other people?",
      "Now let's talk about transport. How do you usually travel to work or college?",
      "Is public transport good in your city?",
      "Would you like to learn to drive, or do you already drive?"
    ],
    part2: { topic: "Describe a place you would like to visit in the future.", bullets: ["where it is","how you learned about it","what you would do there"], last: "and explain why you would like to visit this place.",
      follow: ["Would you go there alone or with other people?"] },
    part3topic: "travel and tourism",
    part3: [
      "Why do you think people enjoy travelling to other countries?",
      "What are the effects of mass tourism on popular destinations?",
      "Should governments limit the number of tourists who visit famous places?",
      "How has the internet changed the way people plan their holidays?",
      "Do you think people will travel more or less in the future? Why?"
    ]
  }
});
