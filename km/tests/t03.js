/* KM IELTS Mock Test 3. Original material in IELTS Academic format. */
KMTests.register({
  id: 3, title: "Mock Test 3",
  listening: { parts: [
  { context: "You will hear a woman phoning a community centre to hire a room for a party.",
    speakers: { M:{name:"Manager", g:"m"}, K:{name:"Karen", g:"f"} },
    script: [
      {s:"M", t:"Elm Street Community Centre, Paul speaking."},
      {s:"K", t:"Hi, I'm calling about hiring a room for my mother's seventieth birthday party."},
      {s:"M", t:"Lovely. We have two rooms available for parties: the Garden Room and the Main Hall. How many guests are you expecting?"},
      {s:"K", t:"About sixty, I think."},
      {s:"M", t:"Then the Garden Room would be too small. It only holds forty. The Main Hall takes up to a hundred and twenty."},
      {s:"K", t:"The Main Hall, then. What does that cost?"},
      {s:"M", t:"It's 35 pounds an hour on weekdays, and 45 pounds an hour at the weekend."},
      {s:"K", t:"It'll be a Saturday, so 45. Is there a minimum booking?"},
      {s:"M", t:"Yes, at weekends it's four hours minimum."},
      {s:"K", t:"That's fine. We were thinking of the 22nd of June."},
      {s:"M", t:"Let me check. I'm sorry, the 22nd is taken. But the following Saturday, the 29th, is free."},
      {s:"K", t:"Hmm. I'll take the 29th, I'm sure that'll be fine."},
      {s:"M", t:"OK. Now, there's a kitchen next to the hall that you can use. It has a large fridge and an oven, but no dishwasher, so you'll need to wash up yourselves or bring disposable plates."},
      {s:"K", t:"Right. Can we play music?"},
      {s:"M", t:"Yes, there's a sound system, but music must stop at eleven because of the neighbours, and the hall must be empty by half past eleven."},
      {s:"K", t:"And decorations?"},
      {s:"M", t:"You can decorate, but please don't use tape on the walls, because it takes the paint off. There are hooks along the walls which you can tie things to."},
      {s:"K", t:"Good to know. What about parking?"},
      {s:"M", t:"There's a car park behind the building with space for about twenty cars. And there's a supermarket next door which lets people park there after six."},
      {s:"K", t:"Great. How do I pay?"},
      {s:"M", t:"We need a deposit of 50 pounds to hold the booking, which you get back afterwards if there's no damage. The rest is paid a week before the event."},
      {s:"K", t:"And can I have your email, so I can send you the details?"},
      {s:"M", t:"It's bookings at elmstreetcc dot org. That's E, L, M, street, C, C."},
      {s:"K", t:"Thank you so much."}
    ],
    groups: [
      { type:"gap", instr:"Complete the notes below. Write <em>ONE WORD AND/OR A NUMBER</em> for each answer.", title:"Elm Street Community Centre: Room Hire",
        items: [
          {n:1, pre:"Room booked: the", post:"Hall", a:["Main"]},
          {n:2, pre:"Maximum number of people:", a:["120"]},
          {n:3, pre:"Weekend price: £", post:"per hour", a:["45"]},
          {n:4, pre:"Minimum booking at weekends:", post:"hours", a:["4","four"]},
          {n:5, pre:"Date: Saturday", post:"June", a:["29","29th"]},
          {n:6, pre:"Kitchen has a fridge and oven, but no", a:["dishwasher"]},
          {n:7, pre:"Music must finish at", a:["11","eleven","11 pm","11.00","11:00"]},
          {n:8, pre:"Decorations: do not use", post:"on the walls", a:["tape"]},
          {n:9, pre:"Extra parking at the", post:"after 6 pm", a:["supermarket"]},
          {n:10, pre:"Refundable deposit: £", a:["50"]}
        ]}
    ]},
  { context: "You will hear a coordinator speaking to new volunteers at a city food bank.",
    speakers: { C:{name:"Coordinator", g:"f"} },
    script: [
      {s:"C", t:"Hello everyone, and thank you for volunteering with Northside Food Bank. I'm Grace, the volunteer coordinator. I'll explain how things work here, and then we'll give you a tour."},
      {s:"C", t:"We started twelve years ago in a church hall, helping about twenty families a week. Now we support over four hundred households, and we moved into this warehouse three years ago. Most of our food comes from supermarkets, which give us products close to their sell-by date. Individual donations, from collection points in schools and shops, make up only about a fifth."},
      {s:"C", t:"The biggest challenge we face at the moment isn't a shortage of food, surprisingly. It's a lack of storage space for fresh and frozen products. That's why we're raising money for a new cold room."},
      {s:"C", t:"Now, a few rules. For safety reasons, you must wear closed shoes in the warehouse. You don't need to bring gloves; we provide those. And please don't post photos of the people we help on social media, even if they agree."},
      {s:"C", t:"There are lots of tasks, and you'll be asked which two you'd prefer. Most people assume that handing out food parcels is the most important job, but in fact the jobs we're always short of are drivers, to collect donations, and people who can help with the paperwork when clients first register."},
      {s:"C", t:"OK, let me tell you about the weekly schedule. On Mondays, the warehouse is closed to the public, and that's when we do the big clean of the whole building. Tuesday is the busiest day for deliveries, so that's when we need people to sort the food into categories and check dates. Wednesday and Friday are our distribution days, when clients come to collect their parcels. On Thursdays we run a cooking class for clients, showing them how to make healthy meals from the basic ingredients in the parcels. And on Saturdays we have our training sessions for new volunteers like you."}
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items:[
        {n:11, q:"Most of the food bank's food comes from", opts:["supermarkets.","individual donors.","schools."], a:"A"},
        {n:12, q:"What is the food bank's biggest problem at present?", opts:["not enough food","not enough volunteers","not enough cold storage"], a:"C"},
        {n:13, q:"Volunteers must", opts:["bring their own gloves.","wear closed shoes.","take photos for social media."], a:"B"}
      ]},
      { type:"multi", n:[14,15], instr:"Choose <em>TWO</em> letters, <em>A–E</em>.", q:"Which TWO jobs does the food bank most need volunteers for?",
        opts:["handing out food parcels","driving to collect donations","teaching cooking","helping new clients register","cleaning the warehouse"], a:["B","D"] },
      { type:"match", instr:"Which activity happens on each day? Choose <em>FIVE</em> answers from the box and write the correct letter, <em>A–G</em>, next to Questions 16–20.",
        optTitle:"Activities", options:[["A","volunteer training"],["B","sorting deliveries"],["C","cleaning"],["D","fundraising event"],["E","cooking class"],["F","collecting from schools"],["G","giving out parcels"]],
        items:[ {n:16,q:"Monday",a:"C"},{n:17,q:"Tuesday",a:"B"},{n:18,q:"Wednesday",a:"G"},{n:19,q:"Thursday",a:"E"},{n:20,q:"Saturday",a:"A"} ]}
    ]},
  { context: "You will hear a student, Leo, talking to his tutor, Professor Hart, about his dissertation on music and studying.",
    speakers: { H:{name:"Professor Hart", g:"f"}, L:{name:"Leo", g:"m"} },
    script: [
      {s:"H", t:"Come in, Leo. So, you've chosen your dissertation topic?"},
      {s:"L", t:"Yes. I want to look at whether listening to music while studying affects how well students remember information."},
      {s:"H", t:"A popular topic. What made you choose it?"},
      {s:"L", t:"Well, partly because I always study with music on. But mainly because I read a newspaper article claiming that classical music makes you cleverer, and I wanted to see if there was any real evidence for it."},
      {s:"H", t:"The so-called Mozart effect. And what have you found in the literature so far?"},
      {s:"L", t:"The original study from the 1990s found a small improvement in one type of spatial task, but it only lasted about fifteen minutes. Later studies mostly couldn't repeat it."},
      {s:"H", t:"That's right. And the more recent research?"},
      {s:"L", t:"It seems that music with lyrics is generally bad for reading and memory tasks, because the words compete with the words you're trying to read. Instrumental music seems to make less difference."},
      {s:"H", t:"Good. Now, your method. How are you planning to test this?"},
      {s:"L", t:"I'll ask participants to read a short passage and then answer questions on it. One group in silence, one with instrumental music, and one with songs with lyrics."},
      {s:"H", t:"How many participants?"},
      {s:"L", t:"I was hoping for about ninety, thirty in each group."},
      {s:"H", t:"That might be ambitious. Where will you find them?"},
      {s:"L", t:"From first-year psychology students. They get course credit for taking part in studies."},
      {s:"H", t:"That's sensible, but remember that limits how far you can generalise your results. Now, one problem I can see: some students are used to studying with music and some aren't. That could affect the results."},
      {s:"L", t:"I hadn't thought of that. I could ask them about their study habits in a short questionnaire first."},
      {s:"H", t:"Exactly. Then you can compare the two types of student. What else might affect the results?"},
      {s:"L", t:"The volume, I suppose. I'll make sure the music is played at the same level for everyone, through headphones."},
      {s:"H", t:"Good. And the choice of music matters too. If people know a song well, they may sing along in their heads."},
      {s:"L", t:"So I should use songs they're unlikely to know."},
      {s:"H", t:"Yes. Now, before you start, you'll need ethical approval. That usually takes about three weeks, so submit the form as soon as possible."},
      {s:"L", t:"I'll do it this week. Should I start the literature review now, or wait until I've collected the data?"},
      {s:"H", t:"Start now. Most students leave it too late. And keep a careful record of your sources from the beginning; it saves a lot of time at the end."}
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B or C</em>.", items:[
        {n:21, q:"What was Leo's main reason for choosing his topic?", opts:["He always studies with music.","He wanted to test a claim he had read.","His tutor suggested it."], a:"B"},
        {n:22, q:"What does Leo say about the original 'Mozart effect' study?", opts:["Its effect was short-lived.","It tested memory for words.","It has been confirmed many times."], a:"A"},
        {n:23, q:"According to recent research, music with lyrics", opts:["improves performance on spatial tasks.","has little effect on reading.","interferes with reading and memory."], a:"C"},
        {n:24, q:"What concern does Professor Hart have about the participants?", opts:["They may not want to take part.","They are not a representative group.","There are too few of them."], a:"B"},
        {n:25, q:"How will Leo deal with differences in students' study habits?", opts:["by using a questionnaire","by choosing only students who study in silence","by interviewing each student"], a:"A"},
        {n:26, q:"Why does Professor Hart suggest using unfamiliar songs?", opts:["Familiar songs are too loud.","Students may mentally sing along to familiar songs.","Familiar songs are harder to find."], a:"B"}
      ]},
      { type:"multi", n:[27,28], instr:"Choose <em>TWO</em> letters, <em>A–E</em>.", q:"Which TWO things will Leo control in his experiment?",
        opts:["the students' ages","the volume of the music","the time of day","how familiar the songs are","the length of the test"], a:["B","D"] },
      { type:"multi", n:[29,30], instr:"Choose <em>TWO</em> letters, <em>A–E</em>.", q:"Which TWO pieces of advice does Professor Hart give Leo?",
        opts:["apply for ethical approval soon","reduce the number of groups","begin the literature review now","ask another student to help","record sources carefully"], a:["A","C"] }
    ]},
  { context: "You will hear part of a lecture about the history of standard time.",
    speakers: { L:{name:"Lecturer", g:"f"} },
    script: [
      {s:"L", t:"Today we take it for granted that everyone in a country, or a large region, uses the same time. But until the middle of the nineteenth century, that wasn't the case at all."},
      {s:"L", t:"Before then, every town kept its own local time, based on the position of the sun. Noon was simply the moment when the sun was highest in the sky. Because the earth rotates, noon in Bristol arrives about ten minutes later than in London. For most of history, this made no practical difference, because people could not travel fast enough to notice."},
      {s:"L", t:"What changed everything was the railway. Trains made it possible to travel between cities in hours rather than days, and railway companies needed timetables that made sense. With every station using its own time, passengers were confused and missed trains, and there was a serious risk of accidents on lines where trains ran in both directions."},
      {s:"L", t:"In Britain, the Great Western Railway was the first to solve this, in 1840, by using London time at all its stations. Other companies followed, and by 1847 most of them had adopted what became known as railway time. Many towns resisted at first; some public clocks had two minute hands, one showing local time and one showing London time."},
      {s:"L", t:"How was the correct time distributed? At first, messengers carried accurate watches on the trains, and station clocks were set by them. Later, the electric telegraph allowed time signals to be sent instantly from the Royal Observatory at Greenwich."},
      {s:"L", t:"The United States faced a much bigger problem, because it is so wide. In the 1870s there were around three hundred local times in use. In 1883 the railways introduced four time zones, and the change took place on a single day, which became known as the day of two noons, because in many places the clocks were moved back and noon happened twice."},
      {s:"L", t:"An international system came the following year. At a conference in Washington in 1884, delegates from twenty-five countries agreed that the prime meridian, the line of zero degrees longitude, should pass through Greenwich. One reason was practical: most of the world's ships already used charts based on Greenwich. France abstained from the vote and continued to use Paris as its reference point until 1911."},
      {s:"L", t:"Time zones today are not as neat as you might expect. Political decisions often matter more than geography. China, for example, covers five geographical zones but uses a single official time. And some countries use zones that differ by half an hour, or even forty-five minutes, from their neighbours."}
    ],
    groups: [
      { type:"gap", instr:"Complete the notes below. Write <em>ONE WORD ONLY</em> for each answer.", title:"The history of standard time",
        items:[
          {h:"Before standard time"},
          {n:31, pre:"each town used local time based on the", a:["sun"]},
          {h:"Railway time in Britain"},
          {n:32, pre:"different station times confused", post:"and could cause accidents", a:["passengers"]},
          {n:33, pre:"some public clocks had two minute", a:["hands"]},
          {n:34, pre:"at first, time was carried by", post:"with accurate watches", a:["messengers"]},
          {n:35, pre:"later, signals were sent by", post:"from Greenwich", a:["telegraph"]},
          {h:"USA and international system"},
          {n:36, pre:"1883: the 'day of two", post:"'", a:["noons"]},
          {n:37, pre:"Greenwich chosen partly because most ships used", post:"based on it", a:["charts"]},
          {n:38, pre:"", post:"did not vote and kept its own reference until 1911", a:["France"]},
          {h:"Time zones today"},
          {n:39, pre:"often based on", post:"decisions more than geography", a:["political"]},
          {n:40, pre:"", post:"uses one time across five geographical zones", a:["China"]}
        ]}
    ]}
  ]},

  reading: { passages: [
  { title: "Sea otters: guardians of the kelp forest",
    paras: [
      "Along the Pacific coast of North America, underwater forests of giant kelp rise from the sea floor towards the light. Kelp is a type of large brown seaweed that can grow by up to half a metre a day, and the forests it forms are home to hundreds of species of fish, invertebrates and birds. They also protect coastlines from storms and absorb large amounts of carbon dioxide.",
      "For a long time, scientists did not understand why kelp forests thrived in some places and had disappeared in others. The answer came partly from the study of a small, playful mammal: the sea otter. Sea otters were once found along the entire North Pacific coast, from Japan to Mexico. Between the eighteenth and early twentieth centuries, however, they were hunted almost to extinction for their fur, which is the thickest of any animal, with up to 150,000 hairs per square centimetre. By 1911, when an international treaty finally banned hunting, only around 2,000 remained.",
      "In the 1970s, the ecologist James Estes compared islands in Alaska where otters had survived with islands where they had been wiped out. Where otters were present, the kelp forests were healthy. Where they were absent, the sea floor was covered with sea urchins, spiny animals that feed on kelp, and the forests had been reduced to bare rock, known as 'urchin barrens'. Sea otters eat large numbers of urchins; an adult otter consumes around a quarter of its body weight in food every day. By keeping urchin numbers down, otters allow the kelp to grow.",
      "This was one of the clearest examples of what ecologists call a trophic cascade, in which a predator at the top of a food chain affects species several steps below it. It also helped to establish the idea of a keystone species: one whose effect on its environment is far larger than its numbers would suggest.",
      "Since the hunting ban, sea otter populations have recovered in many areas, although not everywhere. In parts of Alaska, numbers fell sharply again in the 1990s, probably because killer whales began to hunt otters after their usual prey, seals and sea lions, declined. In California, the otter population has grown only slowly and remains at around 3,000 animals, partly because many die from infections spread from the land.",
      "The return of otters is not welcomed by everyone. Otters also eat crabs, clams and abalone, which are valuable to fishing communities, and some fishermen see them as competitors. Researchers have tried to show that the benefits of healthy kelp forests, including more fish, outweigh these losses, but the debate continues.",
      "Meanwhile, new research has revealed another benefit. In a California estuary, scientists found that returning otters helped to restore seagrass beds, which had been damaged by pollution, through a similar chain of effects involving crabs and the small animals that keep seagrass clean. The sea otter, it seems, still has more to teach us."
    ],
    groups: [
      { type:"tfng", instr:"Do the following statements agree with the information given in Reading Passage 1? Choose <em>TRUE</em>, <em>FALSE</em> or <em>NOT GIVEN</em>.", items:[
        {n:1, q:"Kelp forests help reduce the impact of storms on coasts.", a:"TRUE"},
        {n:2, q:"Sea otters were originally found only in North America.", a:"FALSE"},
        {n:3, q:"Sea otter fur was mainly used to make hats.", a:"NOT GIVEN"},
        {n:4, q:"Estes found healthy kelp forests where otters were present.", a:"TRUE"},
        {n:5, q:"The California otter population has grown rapidly since the ban.", a:"FALSE"},
        {n:6, q:"Some people who fish see sea otters as a threat to their income.", a:"TRUE"},
        {n:7, q:"Seagrass beds in the California estuary were damaged by otters.", a:"FALSE"}
      ]},
      { type:"gap", instr:"Complete the sentences below. Choose <em>NO MORE THAN TWO WORDS AND/OR A NUMBER</em> from the passage for each answer.", items:[
        {n:8, pre:"Kelp can grow as much as", post:"a day.", a:["half a metre","0.5 metres","half a meter"]},
        {n:9, pre:"Hunting of otters was banned by a treaty in", a:["1911"]},
        {n:10, pre:"Areas of bare rock where urchins have eaten the kelp are called", a:["urchin barrens"]},
        {n:11, pre:"An adult otter eats about a", post:"of its body weight each day.", a:["quarter"]},
        {n:12, pre:"In Alaska in the 1990s, otters were probably hunted by", a:["killer whales"]},
        {n:13, pre:"Many Californian otters die from", post:"that come from the land.", a:["infections"]}
      ]}
    ]},
  { title: "The box that changed the world", labels: true,
    paras: [
      "In April 1956, a converted oil tanker called the Ideal X left Newark, New Jersey, carrying fifty-eight metal boxes to Houston, Texas. Few people paid attention at the time. Yet the voyage marked the beginning of a transformation in world trade so complete that, today, around 90 per cent of manufactured goods travel by sea in standard containers.",
      "Before containers, loading and unloading a ship was slow, expensive and dangerous. Goods arrived at ports in sacks, barrels, crates and bundles of every shape and size, and each item had to be carried on and off the ship by teams of dock workers. A large cargo ship could spend a week or more in port. Theft was common, and injuries among dock workers were frequent. Loading costs could make up half the total cost of shipping goods overseas.",
      "The man behind the Ideal X, Malcom McLean, was not a shipping expert but the owner of a trucking company. Frustrated by the hours his drivers spent waiting at ports, he had the idea of lifting the entire trailer box off the truck and placing it on the ship. McLean was not the first person to think of using containers, but he was the first to build a complete system around them, including specially designed ships, cranes and port facilities.",
      "The real breakthrough, however, came with standardisation. In the early years, different companies used boxes of different sizes, which meant that a container from one company could not easily be loaded onto another company's ship or train. After long negotiations in the 1960s, the International Organization for Standardization agreed on a set of standard sizes and, crucially, a standard corner fitting that allowed any crane to lift any box. The most common unit today is the twenty-foot equivalent unit, or TEU.",
      "The effects were enormous. The cost of loading cargo fell by more than 90 per cent, and ships that once spent a week in port could be turned around in less than a day. Because goods were sealed inside the boxes, theft fell sharply. Cheaper and more reliable transport made it possible for manufacturers to spread production across many countries, buying parts in one place, assembling them in another and selling them worldwide. Some economists believe the container did more to increase global trade than all the trade agreements of the period combined.",
      "Not everyone benefited. Port cities such as London, Liverpool and New York, whose old docks were too small or too crowded for container ships, lost much of their trade to new ports built on open land elsewhere. Tens of thousands of dock workers lost their jobs, and communities that had depended on the docks for generations went into decline.",
      "Container ships have continued to grow. The largest now carry more than 24,000 TEU, and are too big to pass through many canals or enter many ports. Their size has made shipping cheaper still, but it has also created new risks. In 2021, when a single giant ship became stuck in the Suez Canal for six days, it held up hundreds of other vessels and disrupted supply chains around the world."
    ],
    groups: [
      { type:"match", instr:"Reading Passage 2 has seven paragraphs, <em>A–G</em>. Choose the correct heading for each paragraph from the list of headings below.",
        optTitle:"List of Headings", options:[["i","Winners and losers"],["ii","An outsider's practical solution"],["iii","The problems of traditional cargo handling"],["iv","Bigger ships, bigger risks"],["v","A quiet beginning"],["vi","Agreeing on a common design"],["vii","Why dock workers went on strike"],["viii","Faster, cheaper and safer trade"],["ix","The first container ports"]],
        items:[ {n:14,q:"Paragraph A",a:"v"},{n:15,q:"Paragraph B",a:"iii"},{n:16,q:"Paragraph C",a:"ii"},{n:17,q:"Paragraph D",a:"vi"},{n:18,q:"Paragraph E",a:"viii"},{n:19,q:"Paragraph F",a:"i"},{n:20,q:"Paragraph G",a:"iv"} ]},
      { type:"gap", instr:"Complete the summary below. Choose <em>ONE WORD ONLY</em> from the passage for each answer.", title:"Malcom McLean and the container",
        items:[
          {n:21, pre:"McLean ran a", post:"company, not a shipping business.", a:["trucking"]},
          {n:22, pre:"He was annoyed by how long his", post:"waited at ports.", a:["drivers"]},
          {n:23, pre:"He built a whole system, including new ships, port facilities and", a:["cranes"]},
          {n:24, pre:"A standard corner", post:"meant any crane could lift any box.", a:["fitting"]}
        ]},
      { type:"mcq", instr:"Choose the correct letter, <em>A, B, C or D</em>.", items:[
        {n:25, q:"According to the passage, before containers", opts:["ships rarely stayed in port for long.","loading could account for half of shipping costs.","most goods were carried in barrels.","dock work was well paid and safe."], a:"B"},
        {n:26, q:"What does the writer say about the 2021 Suez Canal incident?", opts:["It led to new safety rules.","It showed how size creates new risks.","It caused the ship to be broken up.","It affected only European trade."], a:"B"}
      ]}
    ]},
  { title: "Can a machine be creative?",
    paras: [
      "In 2018, a portrait of a blurred, dark-coated man was sold at auction in New York for 432,500 dollars, more than forty times its estimated price. The picture had been produced not by a human artist but by a computer program trained on thousands of historical portraits. Since then, programs that generate images, music and text have become widely available, and the question of whether machines can be creative has moved from philosophy seminars into everyday conversation.",
      "Much depends on what we mean by creativity. The psychologist Margaret Boden, whose work has shaped much of the debate, defines a creative idea as one that is new, surprising and valuable. She distinguishes between three kinds. Combinational creativity produces new combinations of familiar ideas, as in a poetic image or a joke. Exploratory creativity works within an established style, discovering possibilities that had not been tried. Transformational creativity, the rarest kind, changes the rules of the style itself, as when artists abandoned perspective in the early twentieth century.",
      "By Boden's definition, current systems are clearly capable of the first two kinds. They combine elements from their training data in ways that are often new and sometimes surprising, and they can produce endless variations within a given style. Whether they can achieve the third kind is far less certain. A system trained on existing works learns the patterns within them; it is not obvious how it could decide to break those patterns in a way that others would recognise as valuable.",
      "Critics go further. They argue that creativity involves more than producing novel outputs. A human artist has intentions, experiences and something to express; the work is a form of communication between people. A program, in this view, has nothing to say. It produces outputs that resemble creative work, in the same way that a calculator produces results that resemble mathematical thinking. I find this argument persuasive, although it has an uncomfortable consequence: it means that we cannot judge whether something is creative simply by looking at it.",
      "Supporters of machine creativity reply that human artists also learn by absorbing the work of others, and that the line between inspiration and imitation has never been clear. They point out that many celebrated human works were produced with the help of tools, assistants and chance, and that audiences often care more about the effect of a work than about how it was made. Some argue that the most interesting results come from collaboration, with a human artist choosing, editing and combining machine outputs.",
      "The practical consequences are already being felt. Illustrators, translators and composers of background music report losing work to automated systems, and several legal cases are examining whether training programs on copyrighted works without permission is lawful. These questions are urgent, and they do not depend on resolving the philosophical debate. A program does not need to be truly creative to put creative people out of work.",
      "Perhaps the most valuable effect of the debate has been to make us think harder about human creativity. If a machine can produce a pleasing picture in seconds, then what we value in human art may lie less in the finished object than in the process, the intention and the human story behind it. That would not be a new idea, but it is one we may need to remember."
    ],
    groups: [
      { type:"mcq", instr:"Choose the correct letter, <em>A, B, C or D</em>.", items:[
        {n:27, q:"The writer mentions the 2018 auction in order to", opts:["show that machine-made art can be valuable to buyers.","criticise the price paid for the portrait.","explain how the program was trained.","compare machine art with historical portraits."], a:"A"},
        {n:28, q:"According to Boden, transformational creativity", opts:["is the most common kind.","involves combining familiar ideas.","changes the rules of a style.","works only within an established style."], a:"C"},
        {n:29, q:"What is the writer's view of current systems in paragraph 3?", opts:["They are incapable of any creativity.","They can clearly change established styles.","It is unclear whether they can break patterns valuably.","They should not be trained on existing works."], a:"C"},
        {n:30, q:"What 'uncomfortable consequence' does the writer identify?", opts:["Calculators must be considered creative.","Creativity cannot be judged from the work alone.","Human artists may have nothing to express.","Most human art is not really creative."], a:"B"}
      ]},
      { type:"ynng", instr:"Do the following statements agree with the claims of the writer in Reading Passage 3? Choose <em>YES</em>, <em>NO</em> or <em>NOT GIVEN</em>.", items:[
        {n:31, q:"The argument that programs have nothing to express is convincing.", a:"YES"},
        {n:32, q:"Collaboration between humans and machines produces better art than either alone.", a:"NOT GIVEN"},
        {n:33, q:"The legal questions about training data can wait until the philosophical debate is settled.", a:"NO"},
        {n:34, q:"Machines must be truly creative before they can affect creative jobs.", a:"NO"},
        {n:35, q:"The debate may lead us to value the process behind human art more.", a:"YES"}
      ]},
      { type:"match", instr:"Look at the following statements and the list of groups below. Match each statement with the correct group, <em>A–C</em>.",
        optTitle:"Groups", options:[["A","critics of machine creativity"],["B","supporters of machine creativity"],["C","workers in creative industries"]],
        items:[
          {n:36, q:"Humans also learn by absorbing others' work.", a:"B"},
          {n:37, q:"Art is a form of communication between people.", a:"A"},
          {n:38, q:"Automated systems are reducing the amount of work available.", a:"C"},
          {n:39, q:"Audiences care more about a work's effect than its method.", a:"B"},
          {n:40, q:"Producing novel outputs is not enough to be creative.", a:"A"}
        ]}
    ]}
  ]},

  writing: {
    task1: {
      prompt: "The pie charts below show how energy was used in an average household in one country in 1990 and 2020.<br><br>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      chart: { type:"pie", title:"Household energy use by purpose (%)", xLabels:["Heating","Hot water","Cooking","Lighting","Appliances & electronics"],
        series:[{name:"1990",data:[52,22,10,8,8]},{name:"2020",data:[40,18,6,4,32]}] },
      plan: [
        "Overview: heating was the largest use in both years but its share fell, while appliances and electronics grew dramatically to become the second-largest use.",
        "Appliances and electronics quadrupled from 8% to 32%.",
        "Heating fell from just over half (52%) to 40%; hot water from 22% to 18%.",
        "Cooking and lighting both roughly halved (10% to 6%, 8% to 4%).",
        "Proportion language (a quarter, just over half, fourfold) and no speculation about causes." ]
    },
    task2: {
      prompt: "Some people believe that children should begin learning a foreign language at primary school rather than at secondary school.<br><br>To what extent do you agree or disagree?<br><br>Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
      plan: [
        "A clear position (e.g. strongly agree, or agree with conditions) stated in the introduction and maintained.",
        "Arguments for: young children imitate pronunciation more easily, less fear of mistakes, more total years of study, early exposure to other cultures.",
        "Possible concerns: shortage of qualified primary teachers, crowded timetable, need to master the first language first.",
        "Developed examples (e.g. a country where early teaching works well, or personal experience).",
        "A conclusion that restates the position and its main condition." ]
    }
  },

  speaking: {
    examiner: "f",
    part1: [
      "Let's talk about food. What is your favourite meal of the day?",
      "Do you cook for yourself or for others?",
      "Is there any food you disliked as a child but like now?",
      "Let's talk about friends. How often do you see your friends?",
      "What do you usually do together?",
      "Is it easy to make new friends where you live?",
      "Now, mornings. Are you a morning person?",
      "What is the first thing you do after you wake up?",
      "Has your morning routine changed in recent years?"
    ],
    part2: { topic: "Describe a useful skill you learned.", bullets: ["what the skill is","when and how you learned it","how difficult it was to learn"], last: "and explain why this skill is useful to you.",
      follow: ["Would you like to teach this skill to someone else?"] },
    part3topic: "learning skills",
    part3: [
      "What skills do you think young people need most today?",
      "Is it better to learn a skill from a teacher or by yourself, for example online?",
      "Why do some adults find it difficult to learn new skills?",
      "Should schools teach practical skills such as cooking and managing money?",
      "How might the skills people need change in the next twenty years?"
    ]
  }
});
