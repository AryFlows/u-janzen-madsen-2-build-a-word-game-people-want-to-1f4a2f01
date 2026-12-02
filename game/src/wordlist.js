// wordlist.js — the forge dictionary: common English words (3-8 letters),
// stored as space-separated chunks, plus lookup helpers for the player and the bot.

const CHUNK_A = `
cat dog sun moon star fish bird tree leaf rock fire wind rain snow ice sand sea sky
day night king queen man woman boy girl child friend house home door room wall floor
book page word letter song music art game ball play run jump swim walk talk read
write sing dance laugh smile happy sad angry big small fast slow hot cold warm cool
wet dry hard soft bright dark light heavy strong weak young old new good bad best
worst first last high low long short wide narrow deep shallow thick thin full empty
open close start stop begin end win lose love hate like want need make take give
get put set cut hit catch throw kick push pull carry bring send keep let help show
hear see look watch feel smell taste touch think know learn teach ask tell speak
say call answer work rest sleep wake eat drink cook bake grow plant water earth
land road street town city farm field forest river lake mountain island beach
bridge tower castle garden park market shop store school class teacher student
doctor nurse farmer baker singer actor writer driver guard chief captain soldier
apple banana orange grape lemon peach pear melon berry cherry plum mango kiwi
bread cake cheese milk egg rice soup salad pizza pasta butter honey sugar salt
pepper onion garlic carrot potato tomato bean pea corn wheat oat barley rye
table chair bed lamp clock phone key bag box cup plate bowl spoon fork knife
shirt dress shoe hat coat glove scarf ring watch glasses umbrella bag wallet
car bus train boat ship plane bike horse cow pig sheep goat chicken duck frog
bear wolf fox deer mouse rabbit snake spider ant bee butterfly fish shark whale
`;

const CHUNK_B = `
forge ember anvil hammer steel spark flame blaze iron copper silver golden bronze
metal stone brick wood glass paper cloth leather wool silk cotton plastic rubber
quartz jazz zap zip zone zero zoom zigzag quiz quest quilt queen quick quiet quite
jazzed jazzy frozen freeze breeze blaze blazer glaze graze craze maze haze daze
amber ember timber lumber number member remember december november october
harbor harboring anchor sailor captain compass lantern beacon lighthouse voyage
journey travel wander roam drift float glide soar climb crawl creep leap dive
quest adventure treasure dragon wizard knight castle shield sword spear arrow
battle victory defeat champion hero legend myth tale story fable riddle puzzle
secret mystery magic spell potion crystal diamond ruby emerald pearl opal topaz
garden flower rose tulip daisy lily violet orchid sunflower lavender jasmine
meadow valley canyon cliff cave waterfall stream brook pond marsh swamp desert
oasis jungle savanna tundra glacier volcano island peninsula harbor lagoon reef
thunder lightning storm cloud fog mist frost hail sleet blizzard cyclone tornado
rainbow sunset sunrise dawn dusk twilight midnight noon morning evening afternoon
spring summer autumn winter season harvest festival holiday birthday wedding party
music melody rhythm harmony chorus verse guitar piano violin trumpet drum flute
dance ballet opera theater cinema movie actor stage curtain audience applause
painting drawing sketch portrait statue museum gallery artist canvas brush color
`;

const CHUNK_C = `
about above across after again against all almost alone along already also although
always among another answer any anyone anything around arrive ask asked away baby
back ball band bank bar bare barn base basic basket bath battle beach bear beat
beauty become bed before began begin behind believe bell belong below beside best
better between beyond big bird bit black blade blame blank blast bleed bless blind
block blood blow blue board boat body boil bold bolt bone book boost boot border
born borrow boss both bother bottle bottom bounce bound bowl brain branch brave
bread break breath breeze brick bride bridge bright bring broad broken broom brother
brown brush bubble bucket budget build bullet bundle burden burn burst bury bus bush
busy butter button buyer cabin cable cage cake calm camp can canal candle canvas
cap capital captain capture car card care career carry cart carve case cash cast
castle catch cattle cause cave cease cedar ceiling cell cent center century chain
chair chalk champion chance change chant chaos chapter charge charm chart chase cheap
check cheese chef chest chicken chief child chill chip chocolate choice choose chop
circle citizen city civil claim class clean clear clerk clever click client cliff
climb clinic clock close cloth cloud club clue coach coast code coffee coin cold
collect color column combat come comedy comfort comic command comment common company
compare compete complete complex compose compound computer concern concert conduct
confirm connect conquer consent consist contact contain content contest context cook
cool copper copy cord core corn corner correct cost cotton couch count county couple
course court cousin cover crack craft crash crazy cream create credit creek crew
crime crisis crisp critic crop cross crowd crown crude cruel cruise crush cry crystal
culture cup curious current curtain curve custom cycle daily dairy damage dance dare
dark data date daughter dawn dead deal dear death debate debt decade decide declare
decorate deep deer defeat defend define degree delay deliver demand dense dental deny
depart depend deposit depth deputy derive describe desert design desk detail detect
develop device devote diagram dial diamond diary dice differ dig digital dimension
dinner direct dirt dirty discover discuss disease dish dismiss display distance ditch
dive divide doctor dog doll domain donate door dose double doubt dove dozen draft
drag drain drama draw dream dress drift drill drink drive drop drown drum dry duck
dull dust duty dwarf dwell dynamic eager eagle early earn earth ease east easy eat
echo edge edit effort egg eight either elbow elder elect elegant element elephant
elevate elite else embark emerge emit emotion employ empty enable enact end enemy
energy engine english enhance enjoy enough ensure enter entire entry equal equip
error erupt escape essay estate ethic evening event every exact exam example exceed
except exchange excite excuse exercise exhibit exile exist exit expand expect expense
expert explain explode explore export expose express extend extra eye fabric face
factor fade faint faith fall false fame family famous fancy farm fashion fat fate
father fault favor fear feather feature february federal fee feed feel fellow fence
festival fetch fever few fiber fiction field fierce fiery fifth fight figure file
film filter final finance find fine finger finish fire firm first fiscal fish fit
fitness fix flag flame flash flat flavor flee fleet flesh flight float flock flood
floor flour flow fluent fly foam focus fog foil fold folk follow fond food fool
foot forbid force forest forget fork form formal format former fortune forward found
fox frame free freeze frequent fresh friction friend frog from front frost frown
frozen fruit fuel full fun fund funny fur furniture further future gain galaxy
gallery game gap garage garden garlic garment gas gate gather gauge gaze gear gem
general genius genre gentle genuine gesture ghost giant gift giggle ginger giraffe
girl give glad glance glare glass glide glimpse globe glory glove glow glue goat
gold golf good goose gorge govern grab grace grade grain grand grant grape grasp
grass grave gray great greed green greet grid grief grin grip grit grocery ground
group grow guard guess guest guide guilt guitar gun habit habitat hair half hall
halt hammer hamster hand handle hang happen happy harbor hard harm harvest hat hate
haul hazard head heal health hear heart heat heaven heavy hedge heel height heir
helicopter hell hello helmet help hence herb herd hero hesitate hidden high highway
hill hint hip hire history hit hobby hockey hold hole holiday hollow home honest
honey honor hook hope horizon horn horror horse hose hospital host hotel hour house
hover however huge human humor hunt hurry hurt husband hybrid ice icon idea ideal
identify idle ignore ill image imagine immense immune impact imply import impose
impress improve impulse inch include income index indoor industry infant inform
ingredient initial injury inner innocent input insect inside insist inspire install
instant instead insult intact intake integer intend intense interact interest interim
internal internet interpret interval interview intimate invade invent invest invite
involve iron island isolate issue item itself jacket jaguar january jazz jealous
jeans jelly jewel job join joint joke journal journey joy judge juice jump jungle
junior jury just kangaroo keen keep kernel kettle key kick kid kidney kind kingdom
kiss kit kitchen kite kitten knee kneel knife knock know label labor lace lack
ladder lady lake lamp land lane language lap large laser last late laugh laundry
lava law lawn lawsuit layer lazy lead leaf league lean learn leather leave lecture
left leg legal legend leisure lemon lend length lens lesson let letter level lever
liberty library license life lift light like limb limit linen link lion lip liquid
list listen little live lizard load loan lobster local lock lodge logic lonely long
look loose lord lose loss lot loud lounge love loyal luck luggage lumber lunar lunch
luxury lyric machine mad magic magnet maid mail main major make mammal manage
mandate manner manual maple marble march margin marine market marriage mask mass
master match mate material math matter maximum maze meadow meal mean measure meat
mechanic medal media medicine medium meet melody melt member memory mention menu
mercy merge merit merry metal method middle might mild milk mill mind mine minimum
minor mint minute miracle mirror misery miss mistake mix mobile mode model modern
modify module moment money monitor monkey monster month mood moon moral more morning
mortgage most motel mother motion motor mount mouse mouth move movie much multiple
muscle museum mushroom music must mutual mystery myth naive name narrow nasty nation
native nature near neat neck need negative neglect neighbor neither nerve nest net
network neutral never new next nice night noble noise nominal none noodle noon nor
normal north nose notable note nothing notice notion novel now nuclear number nurse
nut oak obey object oblige obscure observe obtain obvious occur ocean odd off offer
office often oil old olive olympic omit once one onion online only open opera opinion
oppose option orange orbit orchard order ordinary organ origin other otter ought
ounce our outcome outer output oval oven over own owner oxygen oyster pace pack
pact paddle page pain paint pair palace palm panda panel panic panther paper parade
parcel parent park parrot part partner party pass past patch path patient patrol
pattern pause pave payment peace peach peak peanut pear pearl peasant peculiar peel
peer penalty pencil people pepper perfect perform perhaps period permanent permit
person pet phase phone photo phrase physical piano pick picnic picture piece pig
pigeon pile pilot pine pink pioneer pipe pistol pitch pizza place plain plan plane
planet plant plastic plate play plea pleasant please pledge plenty plot plug plum
plus pocket poem poet point polar pole police policy polish polite poll pond pony
pool popular portion pose position possess post potato potential pound pour powder
power praise predict prefer premium prepare presence present president press pretty
prevent price pride priest primary prime prince principal print prior prison private
prize problem process produce profit program project promise prompt proof proper
property prospect protect proud prove provide public pudding pull pulp pulse pump
pupil puppy purchase purity purpose pursue push put puzzle pyramid quality quantum
quarter queen query quest question quick quiet quit quiz quote rabbit raccoon race
rack radar radio rail rain raise rally ramp ranch random range rapid rare rate
rather raven raw reach react read ready real realm rear reason rebel rebuild recall
receive recent recipe record recycle reduce reflect reform refuse regard region
register regular reject relate relax release relief rely remain remark remedy remind
remote remove render renew rent repair repeat replace report require rescue resemble
reserve resist resort resource respect respond result resume retain retire return
reveal review reward rhythm rib ribbon rice rich ride ridge rifle right rigid ring
riot ripple rise risk rival river road roast robot robust rocket romance roof room
rose rotate rough round route royal rub rude rug rule run rural rust sad saddle
safe sail salad sale salon salt salute same sample sand satisfy sauce save scale
scan scare scatter scene scheme school science scissors score scout scrap screen
script sea search season seat second secret section secure seed seek seem segment
select sell seminar senior sense sentence separate sequence series serious serve
session set settle seven severe sew shade shadow shaft shake shallow share shark
sharp she sheep sheet shelf shell sheriff shield shift shine ship shirt shock shoe
shoot shop short shot shoulder shout show shower shred shrimp shut shy sick side
sigh sight sign signal silence silk silly silver similar simple since sing single
sink sir sister sit six size skate sketch ski skill skin skirt sky slam sleep
slice slide slight slim slip slope slow small smart smell smile smoke smooth snake
snap snow soak soap soccer social sock soda sofa soft solar soldier solid solution
solve some son song soon sophisticated sorry sort soul sound soup source south space
spare spark speak special species speech speed spell spend sphere spice spider spike
spin spirit split sponsor spoon sport spot spring square squeeze stability stable
stadium staff stage stair stake stamp stand star stare start state station statue
status stay steady steal steam steel steep steer stem step stick still sting stock
stomach stone stool story stove straight strange strategy stream street stress stretch
strict strike string strip stroke strong structure struggle student studio study
stuff style subject submit success such sudden suffer sugar suggest suit summer
super supply supreme sure surface surge surprise surround survey survive suspect
sustain swallow swear sweat sweep sweet swim swing switch sword symbol symptom
system table tackle tail take tale talent talk tall tank tape target task taste
tattoo taxi tea teach team tear technical teen temple tempo ten tenant tend tennis
tense tent term terrace test text thank theater theme theory therapy there thick
thief thin thing think third thirst thorough thought thousand threat three throat
through throw thumb thunder thus ticket tide tie tight tile till timber time tin
tiny tip tire tissue title toast today toe together toilet token tomato tomorrow
tone tongue tonight tool tooth top topic torch tornado toss total touch tough tour
toward towel tower town toy trace track trade tradition traffic trail train transfer
transform translate transmit transport travel tray treasure treat tree trend trial
tribe trick trigger trim trip troop trouble truck true truly trunk trust truth try
tube tune tunnel turkey turn turtle tutor twelve twenty twice twin twist two type
typical ugly umbrella unable uncle uncover under undo uniform union unique unit
universe unknown unlock until unusual update upgrade uphold upon upper upset urban
urge usage use used useful usual utility vacant vacuum valley valuable van vanish
vapor various vary vast vegetable vehicle velvet vendor venture venue verb verdict
version very vessel veteran via vibrant vicious victory video view village vintage
violin virtual virus visa visible vision visit visual vital vivid vocal voice void
volcano volume vote vowel voyage wage wagon wait wake walk wall wander want war
warm warn wash waste watch water wave way weak wealth weapon wear weather weave
wedding weed week weigh weird welcome well west wet whale what wheat wheel when
where whip whisper white whole whose why wicked wide wife wild will win wind window
wine wing winner winter wipe wire wisdom wise wish wit withdraw witness wolf woman
wonder wood wool word work world worry worth wrap wreck wrestle wrist write wrong
yard year yell yellow yesterday yet yield yoga young youth zebra zero zone zoom
`;

const CHUNK_D = `
cats dogs birds trees rocks fires winds rains storms clouds waves flames sparks
embers hammers anvils swords shields arrows castles dragons wizards heroes legends
stories games words letters songs dances books pages doors rooms walls floors roofs
gardens flowers roses tulips lilies meadows valleys rivers lakes mountains islands
bridges towers markets schools farms fields forests beaches harbors voyages journeys
quests treasures crystals diamonds rubies pearls gardens meadows streams brooks ponds
forged forging heated heating melted melting hammered hammering sharpened sharpening
blazed blazing burned burning cracked cracking shattered shattering glowed glowing
scored scoring raced racing chased chasing won winning lost losing played playing
jumped jumping walked walking talked talking laughed laughing smiled smiling danced
dancing sang singing wrote writing read reading cooked cooking baked baking planted
planting grew growing watered watering carried carrying brought bringing sent sending
kept keeping helped helping showed showing heard hearing watched watching felt feeling
thought thinking learned learning taught teaching asked asking told telling spoke
speaking called calling answered answering worked working rested resting slept
sleeping woke waking ate eating drank drinking ran running swam swimming flew flying
climbed climbing crawled crawling leaped leaping dived diving floated floating
glided gliding soared soaring roamed roaming wandered wandering drifted drifting
sparked sparking flamed flaming steamed steaming smoked smoking boiled boiling
froze freezing thawed thawing melted molten solid liquid vapor steam smoke ash
ashes coal coals charcoal cinder cinders furnace furnaces kiln kilns crucible
bellows tongs chisel chisels file files grind grinds grinding polish polishes
polished polishing quench quenches quenched quenching temper tempers tempered
tempering anneal anneals annealed welding welds welded welders rivet rivets riveted
solder solders soldered casting castings molding molds smelter smelters foundry
foundries blacksmith blacksmiths smith smiths smithy smithies workshop workshops
workbench workbenches apron aprons glove gloves goggles sparks flame flames blaze
blazes inferno infernos wildfire wildfires bonfire bonfires campfire campfires
torch torches lantern lanterns candle candles lamp lamps beacon beacons flare flares
zeal zealous zenith zephyr zephyrs zigzag zigzags zodiac zodiacs zombie zombies
zone zones zoned zoning zoom zooms zoomed zooming quartz quartzes quake quakes
quaked quaking quail quails quaint quaintly quake quarry quarries quarried quarry
quest quests quested questing question questions questioned questioning quick quicker
quickest quickly quiet quieter quietest quietly quilt quilts quilted quilting quintet
quintets quip quips quipped quipping quirk quirks quirky quit quits quitted quitting
quiver quivers quivered quivering quiz quizzes quizzed quizzing quota quotas quote
quotes quoted quoting jade jades jagged jaguar jaguars jail jails jailed jailing
jam jams jammed jamming january jar jars jarred jarring jasmine jasmines jasper
jazz jazzed jazzes jazzier jazziest jazzing jazzy jealous jealousy jeans jeer jeers
jeered jeering jelly jellies jellied jellying jewel jewels jeweled jeweler jewelers
jewellery jewelry jig jigs jigged jigging jigsaw jigsaws jingle jingles jingled
jingling job jobs jobbed jobbing jockey jockeys jockeyed jockeying jog jogs jogged
jogging jogger joggers join joins joined joining joint joints jointed jointing joke
jokes joked joking joker jokers jolly jollier jolliest jollity jolt jolts jolted
jolting journal journals journey journeys journeyed journeying joy joys joyful
joyfully joyless joyous joyously judge judges judged judging judgment judgments
juice juices juiced juicing juicy juicier juiciest jumble jumbles jumbled jumbling
jump jumps jumped jumping jumper jumpers jumpy jumpier jumpiest jungle jungles
junior juniors junk junks junked junking jury juries just justly justify justifies
justified justifying jute jutes juvenile juveniles
xray xrays xenon xenons xerox xeroxes xylem xylems xylophone xylophones
yak yaks yam yams yank yanks yanked yanking yap yaps yapped yapping yard yards
yarn yarns yawn yawns yawned yawning year years yearly yearn yearns yearned yearning
yeast yeasts yeasty yell yells yelled yelling yellow yellows yellowed yellowing
yelp yelps yelped yelping yen yens yes yet yield yields yielded yielding yoga yogas
yogurt yogurts yoke yokes yoked yoking yolk yolks yonder yore young younger youngest
youngster youngsters youth youths youthful youthfully
`;

const CHUNK_E = `
duel duels dueled dueling rival rivals rivaled rivaling champion champions trophy
trophies medal medals prize prizes winner winners loser losers score scores scored
scoring points point player players opponent opponents versus match matches round
rounds timer timers clock clocks second seconds minute minutes anvil anvils forge
forges forged forging smith smiths smithy smithies hammer hammers hammered hammering
tongs bellows furnace furnaces quench quenched quenching temper tempered tempering
`;

export const WORDS = new Set(
  (CHUNK_A + CHUNK_B + CHUNK_C + CHUNK_D + CHUNK_E)
    .split(/\s+/)
    .map((w) => w.trim().toUpperCase())
    .filter((w) => w.length >= 3 && w.length <= 8)
);

export function isWord(word) {
  return WORDS.has(String(word).toUpperCase());
}

export function letterCounts(letters) {
  const counts = {};
  for (const ch of letters) counts[ch] = (counts[ch] || 0) + 1;
  return counts;
}

export function canForm(word, rackLetters) {
  const have = letterCounts(rackLetters);
  for (const ch of word) {
    if (!have[ch]) return false;
    have[ch] -= 1;
  }
  return true;
}

export function wordsFromRack(rackLetters, minLen = 3) {
  const out = [];
  for (const w of WORDS) {
    if (w.length >= minLen && w.length <= rackLetters.length && canForm(w, rackLetters)) out.push(w);
  }
  return out;
}

export const WORD_COUNT = WORDS.size;
