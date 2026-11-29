const songs = [
  {
    "title": "The Lost Sock Saga",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The Lost Sock Saga.mp3",
    "lyrics": "lyrics/The Lost Sock Saga.txt",
    "image": "cover/The Lost Sock Saga.webp",
    "style": "country"
  },
  {
    "title": "Un mēs braucam",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/un mēs braucam.mp3",
    "lyrics": "lyrics/un mēs braucam.txt",
    "image": "cover/Un mēs braucam.webp",
    "style": "metal, melodic, progressive metal, synth, nu metal"
  },
  {
    "title": "There are prisoners trapped between clocks",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/There are prisoners trapped between cloc.mp3",
    "lyrics": "lyrics/There are prisoners trapped between cloc.txt",
    "image": "cover/There are prisoners trapped between clocks.webp",
    "style": "hip hop, Conscious hip hop, east coast"
  },
  {
    "title": "We are driving",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/We are driving past trees.mp3",
    "lyrics": "lyrics/We are driving past trees.txt",
    "image": "cover/We are driving.webp",
    "style": "country, country like 1970's"
  },
  {
    "title": "Yesterday I searched for future's perfection",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Yesterday I searched for future's perfec.mp3",
    "lyrics": "lyrics/1.txt",
    "image": "cover/Yesterday I searched for future's perfect.webp",
    "style": "metal, progresive metal"
  },
  {
    "title": "Dziesmiņa par puteklīti",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dziesmina par putekliti.mp3",
    "lyrics": "lyrics/Dziesmina par putekliti.txt",
    "image": "cover/Dziesmiņa par puteklīti.webp",
    "style": "metal, progresive metal"
  },
  {
    "title": "Whispers fall",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Whispers fall.mp3",
    "lyrics": "lyrics/Whispers fall.txt",
    "image": "cover/Whispers fall.webp",
    "style": "jazz, dark acid jazz"
  },
  {
    "title": "Putekļi krīt",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Putekļi krīt.mp3",
    "lyrics": "lyrics/Putekļi krīt.txt",
    "image": "cover/Putekļi krīt.webp",
    "style": "jazz, dark acid jazz"
  },
  {
    "title": "Where roads crumble softly underfoot",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Where roads crumble softly underfoot.mp3",
    "lyrics": "lyrics/Where roads crumble softly underfoot.txt",
    "image": "cover/Where roads crumble softly underfoot.webp",
    "style": "blues, dark blues"
  },
  {
    "title": "You swept me like ashes",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/You swept me like ashes.mp3",
    "lyrics": "lyrics/You swept me like ashes.txt",
    "image": "cover/You swept me like ashes.webp",
    "style": "rock, Symphonic Rock, Post-Rock, Progressive Metal, Alternative Rock, Cinematic"
  },
  {
    "title": "Organic House III",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Organic House III.mp3",
    "lyrics": null,
    "image": "cover/Organic House III.webp",
    "style": "house, Organic House, Progressive Melodic Techno, Tech-House"
  },
  {
    "title": "Organic House VII",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Organic House VII.mp3",
    "lyrics": null,
    "image": "cover/Organic House VII.webp",
    "style": "house, Organic House, Tribal Drums, Punchy Kick, Groove-focused Hi-hats, Atmospheric Pads, Afro-inspired percussion"
  },
  {
    "title": "Kurzemes rezidence",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Kurzemes_rezidence.mp3",
    "lyrics": "lyrics/Kurzemes_rezidence.txt",
    "image": "cover/Kurzemes_rezidence.webp",
    "style": "country, Americana, folk, western, bluegrass influences, country storytelling, warm acoustic textures"
  },
  {
    "title": "Wheels are turning, morning's gold",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Wheels are turning, morning's gold.mp3",
    "lyrics": "lyrics/Wheels are turning, morning's gold.txt",
    "image": "cover/Wheels are turning, morning's gold.webp",
    "style": "country, Americana, folk, western, bluegrass influences, Traditional Country, Folk Country, acoustic-driven rhythm, storytelling lyrics"
  },
  {
    "title": "Dusty paths wind through the rye",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dusty paths wind through the rye.mp3",
    "lyrics": "lyrics/Dusty paths wind through the rye.txt",
    "image": "cover/Dusty paths wind through the rye.webp",
    "style": "country, Americana, folk, western, bluegrass influences, Traditional Country "
  },
  {
    "title": "Rust on the rails and grass in the ties",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Rust on the rails and grass in the ties.mp3",
    "lyrics": "lyrics/Rust on the rails and grass in the ties.txt",
    "image": "cover/Rust on the rails and grass in the ties.webp",
    "style": "country, Americana Folk with Traditional Country and Western influence"
  },
  {
    "title": "Riteņi minas pa ceļu, kas nav",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Riteņi minas pa ceļu, kas nav.mp3",
    "lyrics": "lyrics/Riteņi minas pa ceļu, kas nav.txt",
    "image": "cover/Riteņi minas pa ceļu, kas nav.webp",
    "style": "jazz, dark acid jazz"
  },
  {
    "title": "Ridin' hard on a frozen track",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ridin' hard on a frozen track.mp3",
    "lyrics": "lyrics/Ridin' hard on a frozen track.txt",
    "image": "cover/Ridin' hard on a frozen track.webp",
    "style": "country, icy outlaw country male singer reverb echo country band up-tempo"
  },
  {
    "title": "Ich spür’ dein Herz, es schlägt so kalt",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ich spür’ dein Herz, es schlägt so kalt.mp3",
    "lyrics": "lyrics/Ich spür’ dein Herz, es schlägt so kalt.txt",
    "image": "cover/Ich spür’ dein Herz, es schlägt so kalt.webp",
    "style": "rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche"
  },
  {
    "title": "Die letzte Straßenbahn nach Riga",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Die letzte Straßenbahn nach Riga.mp3",
    "lyrics": "lyrics/Die letzte Straßenbahn nach Riga.txt",
    "image": "cover/Die letzte Straßenbahn nach Riga.webp",
    "style": "rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial "
  },
  {
    "title": "Muris",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Muris.mp3",
    "lyrics": "lyrics/Muris.txt",
    "image": "cover/muris.webp",
    "style": "rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave"
  },
  {
    "title": "Sous mes bottes, la poussière chante",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Sous mes bottes, la poussière chante.mp3",
    "lyrics": "lyrics/Sous mes bottes, la poussière chante.txt",
    "image": "cover/Sous mes bottes, la poussière chante.webp",
    "style": "blues, Acoustic Blues Glitch Hop"
  },
  {
    "title": "In der Ecke liegt der Staub",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/In der Ecke liegt der Staub.mp3",
    "lyrics": "lyrics/In der Ecke liegt der Staub.txt",
    "image": "cover/In der Ecke liegt der Staub.webp",
    "style": "blues, Dreamy Fife And Drum Blues"
  },
  {
    "title": "Steel und Blut",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Steel und Blut.mp3",
    "lyrics": "lyrics/Steel und Blut.txt",
    "image": "cover/Steel und Blut.webp",
    "style": "industrial, Breakstep Synthwave / Dark Electro / Industrial Fusion"
  },
  {
    "title": "Ich bin Staub",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ich bin Staub.mp3",
    "lyrics": "lyrics/Ich bin Staub.txt",
    "image": "cover/Ich bin Staub.webp",
    "style": "rock, Melancholic Neue Deutsche Härte / Dark Electro Rock / Synth-Gothic"
  },
  {
    "title": "I open my eyes",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I open my eyes.mp3",
    "lyrics": "lyrics/I open my eyes.txt",
    "image": "cover/I open my eyes.webp",
    "style": "synthwave, Dark Synthwave, Industrial Darkwave, Neue Deutsche Härte, Aggrotech, Dark Electro"
  },
  {
    "title": "Ma kõnnin tolmus",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ma kõnnin tolmus.mp3",
    "lyrics": "lyrics/Ma kõnnin tolmus.txt",
    "image": "cover/Ma kõnnin tolmus.webp",
    "style": "synthwave, Dark Synthwave, Industrial Darkwave, Neue Deutsche Härte, Aggrotech, Dark Electro"
  },
  {
    "title": "Oh little Button, scared and small",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Oh little Button, scared and small.mp3",
    "lyrics": "lyrics/Oh little Button, scared and small.txt",
    "image": "cover/Oh little Button, scared and small.webp",
    "style": "country, americana country, western, bluegrass influences"
  },
  {
    "title": "Dust in my mouth",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dust in my mouth.mp3",
    "lyrics": "lyrics/Dust in my mouth.txt",
    "image": "cover/Dust in my mouth.webp",
    "style": "country, Americana, cowpunk"
  },
  {
    "title": "The Button",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The Button.mp3",
    "lyrics": "lyrics/The Button.txt",
    "image": "cover/The Button.webp",
    "style": "country, road trip country, front porch stompin"
  },
  {
    "title": "Dust and Silver",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/dust_and_silver.mp3",
    "lyrics": "lyrics/dust_and_silver.txt",
    "image": "cover/Dust and Silver.webp",
    "style": "country, Classic Country / Honky-Tonk / Storytelling Country"
  },
  {
    "title": "Old Man and a Hundred Dreams",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Old Man and a Hundred Dreams.mp3",
    "lyrics": "lyrics/Old Man and a Hundred Dreams.txt",
    "image": "cover/Old Man and a Hundred Dreams.webp",
    "style": "country, Classic Country / Honky-Tonk / Storytelling Country"
  },
  {
    "title": "Sunday Train",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Sunday Train.mp3",
    "lyrics": "lyrics/Sunday Train.txt",
    "image": "cover/Sunday Train.webp",
    "style": "country, Country Train Beat"
  },
  {
    "title": "Два дні їдемо крізь пил",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Два дні їдемо крізь пил.mp3",
    "lyrics": "lyrics/Два дні їдемо крізь пил.txt",
    "image": "cover/Два дні їдемо крізь пил.webp",
    "style": "rock, Ukrainian Post-Rock, Ukrainian Indie Rock, Ukrainian New Wave, Alternative folk rock"
  },
  {
    "title": "Crows return on shattered wings",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Crows return on shattered wings.mp3",
    "lyrics": "lyrics/Crows return on shattered wings.txt",
    "image": "cover/Crows return on shattered wings.webp",
    "style": "darkwave, Coldwave, Minimal Synth, Post-Rock (very atmospheric)"
  },
  {
    "title": "After the autumn sadness",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/After the autumn sadness.mp3",
    "lyrics": "lyrics/After the autumn sadness.txt",
    "image": "cover/After the autumn sadness.webp",
    "style": "cabaret, Spoken Word, Dark Cabaret, Post-Punk, Experimental Poetry, Art Rock"
  },
  {
    "title": "We don’t fight wars",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/We don’t fight wars.mp3",
    "lyrics": "lyrics/We don’t fight wars.txt",
    "image": "cover/We don’t fight wars.webp",
    "style": "cabaret, Theatrical Falsetto Punk, Dark Cabaret, Brechtian Punk Cabaret"
  },
  {
    "title": "Lai dzīvo puritānisms",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/lai dzīvo puritānisms.mp3",
    "lyrics": "lyrics/lai dzīvo puritānisms.txt",
    "image": "cover/Lai dzīvo puritānisms.webp",
    "style": "cabaret, Theatrical Falsetto Punk, Dark Cabaret, Brechtian Punk Cabaret"
  },
  {
    "title": "When all the fucking ropes snap",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/When all the fucking ropes snap.mp3",
    "lyrics": "lyrics/When all the fucking ropes snap.txt",
    "image": "cover/When all the fucking ropes snap.webp",
    "style": "industrial, Gothic Folk, Lo-Fi Spoken Apocalypse, Angry Industrial Beat poetry"
  },
  {
    "title": "Sanctus, sanctus, Sanctus Algorithmus",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Sanctus, sanctus, Sanctus Algorithmus.mp3",
    "lyrics": "lyrics/Sanctus, sanctus, Sanctus Algorithmus.txt",
    "image": "cover/Sanctus, sanctus, Sanctus Algorithmus.webp",
    "style": "cabaret, Gregorian Trap, Experimental Spoken Word, Absurdist Cabaret, Minimal wave"
  },
  {
    "title": "Smoke in the mirror",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Smoke in the mirror2.mp3",
    "lyrics": "lyrics/Smoke in the mirror2.txt",
    "image": "cover/Smoke in the mirror.webp",
    "style": "rock, Rustbelt Rock, Post-Apocalyptic Americana, Ukrainian Resistance rock"
  },
  {
    "title": "The Deal Was Clean",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The Deal Was Clean.mp3",
    "lyrics": "lyrics/The Deal Was Clean.txt",
    "image": "cover/The Deal Was Clean.webp",
    "style": "country, Dark Americana, Outlaw Folk Rock, Protest Blues, Spoken Gothic Country"
  },
  {
    "title": "I was born",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I was born.mp3",
    "lyrics": "lyrics/I was born.txt",
    "image": "cover/I was born.webp",
    "style": "synthpop, Industrial Synthpop, Brechtian Electro-Cabaret, Shockwave Gothic Glam"
  },
  {
    "title": "He loved the burn",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/He loved the burn.mp3",
    "lyrics": "lyrics/He loved the burn.txt",
    "image": "cover/He loved the burn.webp",
    "style": "cabaret, Industrial Doom Cabaret, Electro-Goth March, Post-Apocalyptic Torch Song"
  },
  {
    "title": "Out by the edge of the pinewood trail",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Out by the edge of the pinewood trail.mp3",
    "lyrics": "lyrics/Out by the edge of the pinewood trail.txt",
    "image": "cover/Out by the edge of the pinewood trail.webp",
    "style": "country, Southern Gothic Country / Murder Ballad Americana"
  },
  {
    "title": "I should sort through my papers",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I should sort through my papers.mp3",
    "lyrics": "lyrics/I should sort through my papers.txt",
    "image": "cover/I should sort through my papers.webp",
    "style": "country, existential country blues, slowcore folk noir, minimalist outlaw Americana"
  },
  {
    "title": "Laika ziņas",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Radio teic laika ziņas.mp3",
    "lyrics": "lyrics/Radio teic laika ziņas.txt",
    "image": "cover/Laika ziņas.webp",
    "style": "rock, Latvian blues rock"
  },
  {
    "title": "A Little Song for Joy",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/A Little Song for Joy.mp3",
    "lyrics": "lyrics/A Little Song for Joy.txt",
    "image": "cover/A Little Song for Joy.webp",
    "style": "country, country gospel, southern gothic, americana, dark folk"
  },
  {
    "title": "Broken Chain Anthem",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Broken Chain Anthem.mp3",
    "lyrics": "lyrics/Broken Chain Anthem.txt",
    "image": "cover/Broken Chain Anthem.webp",
    "style": "synthpop, post-punk/grunge, industrial synthpop"
  },
  {
    "title": "Some fucking nature scene",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Some fucking nature scene.mp3",
    "lyrics": "lyrics/Some fucking nature scene.txt",
    "image": "cover/Some fucking nature scene.webp",
    "style": "blues, Dirty noir-blues, slow-burning tempo, baritone snarl, cracked and nicotine-drenched voice"
  },
  {
    "title": "A Hundred Kilometres",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I started rollin’ early, sun just touchi.mp3",
    "lyrics": "lyrics/I started rollin’ early, sun just touchi.txt",
    "image": "cover/A Hundred Kilometres.webp",
    "style": "country, outlaw country, Americana, folk"
  },
  {
    "title": "Ich zähle jeden Atemzug",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ich zähle jeden Atemzug.mp3",
    "lyrics": "lyrics/Ich zähle jeden Atemzug.txt",
    "image": "cover/Ich zähle jeden Atemzug.webp",
    "style": "industrial, industrial rock, gothic metal, dark electro"
  },
  {
    "title": "One Last Time - Burn It Down",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Wrong shoes, wrong night.mp3",
    "lyrics": "lyrics/Wrong shoes, wrong night.txt",
    "image": "cover/One Last Time.webp",
    "style": "electro, dark electro, industrial pop, coldwave"
  },
  {
    "title": "The Old Cat Walks",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Red dusk falls on his tired face.mp3",
    "lyrics": "lyrics/Red dusk falls on his tired face.txt",
    "image": "cover/The Old Cat Walks.webp",
    "style": "rock, melodic dark rock, industrial-infused alt rock, gritty synth rock, post-punk shading"
  },
  {
    "title": "Awake to Be Happy",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/You lit me up, then walked away.mp3",
    "lyrics": "lyrics/You lit me up, then walked away.txt",
    "image": "cover/Awake to Be Happy.webp",
    "style": "jazz, Dark Jazz, pulsing electronic beats"
  },
  {
    "title": "You fucked, you ran, you left the light",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/You fucked, you ran, you left the light.mp3",
    "lyrics": "lyrics/You fucked, you ran, you left the light.txt",
    "image": "cover/You fucked, you ran, you left the light.webp",
    "style": "jazz, dirty techno-jazz, Dark Jazz, pulsing electronic beats"
  },
  {
    "title": "I’m the Fuckin’ Cat",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I don’t knead, I don’t purr, I don’t play.mp3",
    "lyrics": "lyrics/I don’t knead, I don’t purr, I don’t play.txt",
    "image": "cover/I’m the Fuckin’ Cat.webp",
    "style": "country, dark outlaw country, murderfolk, gothic Americana"
  },
  {
    "title": "Ash and Velvet",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/She stitched my name in a coat of smoke.mp3",
    "lyrics": "lyrics/She stitched my name in a coat of smoke.txt",
    "image": "cover/Ash and Velvet.webp",
    "style": "rock, industrial blues rock, dark post-punk, doom folk noir, electro-goth grunge"
  },
  {
    "title": "Vēja zirdziņš",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dipadu dapadu.mp3",
    "lyrics": "lyrics/Dipadu dapadu.txt",
    "image": "cover/Vēja zirdziņš.webp",
    "style": "darkwave, synth noir ballad, electro-goth hymn, slow-burn EBM pop"
  },
  {
    "title": "Pūpoliņi",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Pūpoliņi, pūpoliņi.mp3",
    "lyrics": "lyrics/Pūpoliņi, pūpoliņi.txt",
    "image": "cover/Pūpoliņi.webp",
    "style": "synthpop, electro body music (EBM), post-industrial wave, neo-darkwave"
  },
  {
    "title": "AND THEN THEY SCREAM",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/first row freaks.mp3",
    "lyrics": "lyrics/first row freaks.txt",
    "image": "cover/AND THEN THEY SCREAM.webp",
    "style": "metal, industrial metal, alternative metal, shock rock, glam industrial, gothic"
  },
  {
    "title": "If Someone Licks the Stamp",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/We got your letter.mp3",
    "lyrics": "lyrics/We got your letter.txt",
    "image": "cover/If Someone Licks the Stamp.webp",
    "style": "blues, Urban Voodoo Rock, Sexualized Swamp Blues / Baritone Noir"
  },
  {
    "title": "Four Days in Paris",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Had a little money from the cow we sold.mp3",
    "lyrics": "lyrics/Had a little money from the cow we sold.txt",
    "image": "cover/Four Days in Paris.webp",
    "style": "blues, outlaw country noir, desert blues, southern existentialism"
  },
  {
    "title": "WALK, MOTHERFUCKER",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Streets don’t care.mp3",
    "lyrics": "lyrics/Streets don’t care.txt",
    "image": "cover/WALK.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence"
  },
  {
    "title": "Skolas diena",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Katru rītu agri ceļos.mp3",
    "lyrics": "lyrics/Katru rītu agri ceļos.txt",
    "image": "cover/Skolas diena.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism"
  },
  {
    "title": "Klucis un Cena",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Alfrēds Klucis — darbā sētnieks.mp3",
    "lyrics": "lyrics/Alfrēds Klucis — darbā sētnieks.txt",
    "image": "cover/Klucis un Cena.webp",
    "style": "synthpop, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica"
  },
  {
    "title": "Sidewalk of Shards",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Shiny shards in sidewalk seams.mp3",
    "lyrics": "lyrics/Shiny shards in sidewalk seams.txt",
    "image": "cover/Sidewalk of Shards.webp",
    "style": "blues, outlaw country noir / desert blues"
  },
  {
    "title": "I Still Boil",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I Still Boil.mp3",
    "lyrics": "lyrics/I Still Boil.txt",
    "image": "cover/I Still Boil.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, post-digital crooner style, burnout wave, synthetic urban lament, stark dark electropop, aesthetic anti-ballad"
  },
  {
    "title": "Bur man laimi",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Bur man laimi.mp3",
    "lyrics": "lyrics/Bur man laimi.txt",
    "videoCover": "video/burunduki_loop.mp4",
    "image": "cover/burunduki_eurovision.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, trance-folk minimalism, shamanic drum pulse, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, ceremonial vocal trance"
  },
  {
    "title": "Šķērsu dienu Saule teka",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Šķērsu dienu Saule tek.mp3",
    "lyrics": "lyrics/Šķērsu dienu Saule tek.txt",
    "image": "cover/skersu_dienu.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, trance-folk minimalism, shamanic drum pulse, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, ceremonial vocal trance"
  },
  {
    "title": "Someday again, the paths shall cross",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Someday again, the paths shall cross.mp3",
    "lyrics": "lyrics/Someday again, the paths shall cross.txt",
    "image": "cover/someday_again.webp",
    "style": "blues, Noir Lounge Psych, Baritone Blues Noir"
  },
  {
    "title": "Tumša nakte, zaļa zāle",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Tumša nakte, zaļa zāle.mp3",
    "lyrics": "lyrics/Tumša nakte, zaļa zāle.txt",
    "image": "cover/tumsa_nakte.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, darkwave, erotic darkwave ballad, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, folk polyphony, ritual chant-pop, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Rikšiem bērīti es palaidu",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Rikšiem bērīti es palaidu.mp3",
    "lyrics": "lyrics/Rikšiem bērīti es palaidu.txt",
    "image": "cover/riksiem_beriti.webp",
    "style": "synthpop, train beat rhythm, outlaw country, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, post-digital crooner style, burnout wave, synthetic urban lament, stark dark electropop, aesthetic anti-ballad"
  },
  {
    "title": "Four Wolves",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Four wolves leapt into the brush.mp3",
    "lyrics": "lyrics/Four wolves leapt into the brush.txt",
    "image": "cover/Four_Wolves.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, darkwave, erotic darkwave, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, folk polyphony, ritual chant-pop, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Raganu nakts",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Tiesa, tiesa, ne meliņi, līgo, līgo.mp3",
    "lyrics": "lyrics/Tiesa, tiesa, ne meliņi, līgo, līgo.txt",
    "image": "cover/Raganu_nakts.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, darkwave, erotic darkwave ballad, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, folk polyphony, ritual chant-pop, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Katra vieta klāt savs smukums",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Katra vieta klāt savs smukums.mp3",
    "lyrics": "lyrics/Katra vieta klāt savs smukums.txt",
    "image": "cover/katra_vieta.webp",
    "style": "synthpop, train beat rhythm, outlaw country, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, post-digital crooner style, burnout wave, synthetic urban lament, stark dark electropop, aesthetic anti-ballad"
  },
  {
    "title": "I’m the palm",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I’m the palm.mp3",
    "lyrics": "lyrics/I’m the palm.txt",
    "image": "cover/the_palm.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, trance-folk minimalism, shamanic drum pulse, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, ceremonial vocal trance"
  },
  {
    "title": "The wizard knocks upon my door",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The wizard knocks upon my door.mp3",
    "lyrics": "lyrics/The wizard knocks upon my door.txt",
    "image": "cover/wizard.webp",
    "style": "country,alt-country, storytelling style"
  },
  {
    "title": "The World Keeps Turning",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The world keeps turning, it never stops.mp3",
    "lyrics": "lyrics/The world keeps turning, it never stops.txt",
    "image": "cover/world_turning.webp",
    "style": "country,alt-country, storytelling style"
  },
  {
    "title": "Vainagu deja",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Es saviju vainadziņu, līgo, Jānīti.mp3",
    "lyrics": "lyrics/Es saviju vainadziņu, līgo, Jānīti.txt",
    "image": "cover/vainagu_deja.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "Desmit mazi kukainīši",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Desmit mazi kukainīši ceļoja ar plostu.mp3",
    "lyrics": "lyrics/Desmit mazi kukainīši ceļoja ar plostu.txt",
    "image": "cover/desmit_kukainisi.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "Kukainīt",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Kukainīt (Remix).mp3",
    "lyrics": "lyrics/Kukainīt (Remix).txt",
    "image": "cover/kukainit.webp",
    "style": "synthwave, Breakstep Synthwave / Dark Electro / Industrial Fusion"
  },
  {
    "title": "Uijā, uijā, nikni vilki",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/četri vilki.mp3",
    "lyrics": "lyrics/četri vilki.txt",
    "image": "cover/cetri_vilki.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, darkwave, erotic darkwave, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, folk polyphony, ritual chant-pop, Baltic ethno-electro"
  },
  {
    "title": "Iekšējās kārtības noteikumi",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ieksejas_kartibas_noteikumi.mp3",
    "lyrics": "lyrics/Ieksejas_kartibas_noteikumi.txt",
    "image": "cover/Ieksejas_kartibas_noteikumi.webp",
    "style": "trance-folk, electro-noir,ritual chant-pop"
  },
  {
    "title": "The World Keeps Turning (remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The world keeps turning, it never stops (Remix).mp3",
    "lyrics": "lyrics/The world keeps turning, it never stops (Remix).txt",
    "image": "cover/world_turning_remix.webp",
    "style": "country, alt-country, storytelling style, erotic darkwave ballad, americana, outlaw country noir"
  },
  {
    "title": "Coffeeshop — “Hedgehog in the Fog”",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Coffeeshop — “Hedgehog in the Fog”.mp3",
    "lyrics": "lyrics/Coffeeshop — “Hedgehog in the Fog”.txt",
    "image": "cover/hedgehog.webp",
    "style": "synthpop, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica, romantic coldwave, urban dream-synth, melancholic industrial pop, dramatic alt-synth rock, neon-shadow chanson, synth-lament for lost cities"
  },
  {
    "title": "Dārgie kaimiņi",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dārgie kaimiņi, (Remix).mp3",
    "lyrics": "lyrics/Dārgie kaimiņi, (Remix).txt",
    "image": "cover/dargie_kaimini.webp",
    "style": "Cabaret, Theatrical Falsetto Punk, Dark Cabaret, Brechtian Punk Cabare"
  },
  {
    "title": "Kāmīši",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Zirgi sazviedzas, (Remix).mp3",
    "lyrics": "lyrics/Zirgi sazviedzas, (Remix).txt",
    "image": "cover/kamisi.webp",
    "style": "Cabaret, Theatrical Falsetto Punk, Dark Cabaret, Brechtian Punk Cabare"
  },
  {
    "title": "RUNĀ RĪGAS PARKA LAUVA",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/RUNĀ RĪGAS PARKA LAUVA.mp3",
    "lyrics": "lyrics/RUNĀ RĪGAS PARKA LAUVA.txt",
    "image": "cover/RUNĀ RĪGAS PARKA LAUVA.webp",
    "style": "Country, train beat rhythm, outlaw country"
  },
  {
    "title": "Žurku nams",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/zurku_nams.mp3",
    "lyrics": "lyrics/zurku_nams.txt",
    "image": "cover/zurku_nams.webp",
    "style": "electro, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, blues, outlaw country noir, desert blues"
  },
  {
    "title": "Vilku dzejolis",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/VILKU DZEJOLIS.mp3",
    "lyrics": "lyrics/VILKU DZEJOLIS.txt",
    "image": "cover/VILKU DZEJOLIS.webp",
    "style": "country, train beat rhythm, outlaw country, country gospel, southern gothic, americana, dark folk, synthpop, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica, romantic coldwave, urban dream-synth, melancholic industrial pop, dramatic alt-synth rock, neon-shadow chanson, synth-lament for lost cities"
  },
  {
    "title": "GAIDĪTĀJA MEŽA CŪKA",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Vai tas ezers ir vai upe - (Remix).mp3",
    "lyrics": "lyrics/Vai tas ezers ir vai upe - (Remix).txt",
    "image": "cover/Vai tas ezers ir vai upe - (Remix).webp",
    "style": "synthpop, Industrial Synthpop, Brechtian Electro-Cabaret, Shockwave Gothic Glam"
  },
  {
    "title": "KO PROT PELES PIELIEKAMĀ",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Peles pieliekamā prot, (Remix).mp3",
    "lyrics": "lyrics/Peles pieliekamā prot, (Remix).txt",
    "image": "cover/Peles pieliekamā prot, (Remix).webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam"
  },
  {
    "title": "Pa garo dienu (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Pa garo dienu (Remix).mp3",
    "lyrics": "lyrics/Pa garo dienu (Remix).txt",
    "image": "cover/Pa garo dienu (Remix).webp",
    "style": "country, train beat rhythm, outlaw country, country gospel"
  },
  {
    "title": "The rain’s been falling, (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The rain’s been falling, (Remix).mp3",
    "lyrics": "lyrics/The rain’s been falling, (Remix).txt",
    "image": "cover/The rain’s been falling, (Remix).webp",
    "style": "blues, Dirty noir-blues, slow-burning tempo, baritone snarl, cracked and nicotine-drenched voice"
  },
  {
    "title": "I’m a little Don Quixote",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I’m a little Don Quixote.mp3",
    "lyrics": "lyrics/I’m a little Don Quixote.txt",
    "image": "cover/I’m a little Don Quixote.webp",
    "style": "rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial"
  },
  {
    "title": "When years ago, in silence they burned (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/When years ago, in silence they burned (Remix).mp3",
    "lyrics": "lyrics/When years ago, in silence they burned (Remix).txt",
    "image": "cover/When years ago, in silence they burned (Remix).webp",
    "style": "cabaret, Dark Cabaret, Brechtian Punk Cabaret, Macabre Folk, Circus Noir, Murder Ballads, Gothic Vaudeville, Absurdist Theater Music, Burlesque Gothic, Theatrical Falsetto Punk, Apocalyptic Cabaret, Avant-Garde Vaudeville, Dark Lyrical Theater, Expressionist Cabaret, Dark Cabaret Pop, Punk Noir, Cabaret Rock, Satirical Theater Music, Dark Chanson"
  },
  {
    "title": "Enough of good and evil – enough. (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Enough of good and evil – enough. (Remix).mp3",
    "lyrics": "lyrics/Enough of good and evil – enough. (Remix).txt",
    "image": "cover/Enough of good and evil – enough. (Remix).webp",
    "style": "blues, Noir Lounge Psych, Baritone Blues Noir"
  },
  {
    "title": "Metaphysical barbarism",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/metaphysical barbarism.mp3",
    "lyrics": "lyrics/metaphysical barbarism.txt",
    "image": "cover/metaphysical barbarism.webp",
    "style": "blues, Dirty noir-blues, slow-burning tempo, baritone snarl, cracked and nicotine-drenched voice"
  },
  {
    "title": "Aprēķins (Dievs un kasiere)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Aprēķins (Dievs un kasiere).mp3",
    "lyrics": "lyrics/Aprēķins (Dievs un kasiere).txt",
    "image": "cover/Aprēķins (Dievs un kasiere).webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "Please, observe the silence",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Please, observe the silence.mp3",
    "lyrics": "lyrics/Please, observe the silence.txt",
    "image": "cover/Please, observe the silence.webp",
    "style": "blues, Urban Voodoo Rock, Sexualized Swamp Blues / Baritone Noir"
  },
  {
    "title": "My screen’s cluttered with half-born thoughts",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/My screen’s cluttered with half-born tho (Remix).mp3",
    "lyrics": "lyrics/My screen’s cluttered with half-born tho (Remix).txt",
    "image": "cover/My screen’s cluttered with half-born tho (Remix).webp",
    "style": "darkwave, alternative noir folk, art rock, avant-garde ballad, baritone post-folk, cinematic darkwave, dark americana, dark cabaret, doom folk, experimental poetry rock, gothic storytelling, indie noir, minimal post-rock, narrative drone folk, neofolk noir, post-industrial ballad"
  },
  {
    "title": "TERRIBLE WORDS",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/TERRIBLE WORDS.mp3",
    "lyrics": "lyrics/TERRIBLE WORDS.txt",
    "image": "cover/TERRIBLE WORDS.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "Kaķuzeme",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Kur piesaulē žogs, (Remix).mp3",
    "lyrics": "lyrics/Kur piesaulē žogs, (Remix).txt",
    "image": "cover/Kur piesaulē žogs, (Remix).webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, trance-folk minimalism, shamanic drum pulse, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, ceremonial vocal trance"
  },
  {
    "title": "NO KURIENES?",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/NO KURIENES.mp3",
    "lyrics": "lyrics/NO KURIENES.txt",
    "image": "cover/NO KURIENES.webp",
    "style": "electro, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, blues, outlaw country noir, desert blues"
  },
  {
    "title": "Muļķu spēles",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Kā ar puļķi (Remix).mp3",
    "lyrics": "lyrics/Kā ar puļķi (Remix).txt",
    "image": "cover/Kā ar puļķi (Remix).webp",
    "style": "synthpop, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica, romantic coldwave, urban dream-synth, melancholic industrial pop, dramatic alt-synth rock, neon-shadow chanson, synth-lament for lost cities"
  },
  {
    "title": "Dievs, ko tu iesāksi bez mums",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dievs, ko tu iesāksi bez mums (Remix).mp3",
    "lyrics": "lyrics/Dievs, ko tu iesāksi bez mums (Remix).txt",
    "image": "cover/Dievs, ko tu iesāksi bez mums (Remix).webp",
    "style": "blues, outlaw country noir, desert blues, southern existentialism, Noir Lounge Psych, Baritone Blues Noir"
  },
  {
    "title": "Ādams",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ādams.mp3",
    "lyrics": "lyrics/Ādams.txt",
    "image": "cover/Ādams.webp",
    "style": "blues, desert blues, southern existentialism, Noir Lounge Psych, erotic darkwave ballad, sleazy synth noir, cinematic fetish pop, folk polyphony, cracked and nicotine-drenched voice"
  },
  {
    "title": "zālīte pa riņķi",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/zālīte pa riņķi.mp3",
    "lyrics": "lyrics/zālīte pa riņķi.txt",
    "image": "cover/zālīte pa riņķi.webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "labi ka diena ar nakti vēl mainās (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/labi ka diena ar nakti vēl mainās (Remix) (Remastered x2) (Remix).mp3",
    "lyrics": "lyrics/labi ka diena ar nakti vēl mainās (Remix) (Remastered x2) (Remix).txt",
    "image": "cover/labi ka diena ar nakti vēl mainās (Remix) (Remastered x2) (Remix).webp",
    "style": "darkwave, erotic darkwave ballad, sleazy synth noir, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, cinematic fetish pop, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony"
  },
  {
    "title": "Man nepatīk vārds “iecietība” — (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Man nepatīk vārds iecietība — (Remix).mp3",
    "lyrics": "lyrics/Man nepatīk vārds iecietība — (Remix).txt",
    "image": "cover/Man nepatīk vārds iecietība — (Remix).webp",
    "style": "blues, Urban Voodoo Rock, Sexualized Swamp Blues / Baritone Noir"
  },
  {
    "title": "Velvet Guillotine",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Whiskers sharp, high heels click (Remix).mp3",
    "lyrics": "lyrics/Whiskers sharp, high heels click (Remix).txt",
    "image": "cover/Whiskers sharp, high heels click (Remix).webp",
    "style": "darkwave, trance-folk, erotic darkwave, loungecore, sarcastic electronic slapstick, anarcho-pop drama, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica, romantic coldwave, urban dream-synth, melancholic industrial pop, dramatic alt-synth rock, neon-shadow chanson, synth-lament for lost cities"
  },
  {
    "title": "Thighs Like Thrones",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Lips stitched in velvet law, (Remix).mp3",
    "lyrics": "lyrics/Lips stitched in velvet law, (Remix).txt",
    "image": "cover/Lips stitched in velvet law, (Remix).webp",
    "style": "rock, Erotic allegorical rock, trenchcoat jazz, dirty glitter-punk, industrial burlesque (no cabaret vocals), electro-sleaze ballad, bondage gospel, psychedelic strip-poetry, decadent art-punk, urban torch song"
  },
  {
    "title": "Dust for Dinner",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dust for Dinner.mp3",
    "lyrics": "lyrics/Dust for Dinner.txt",
    "image": "cover/Dust for Dinner.webp",
    "style": "rock, Industrial glam rock, Baltic ethno-electro, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial"
  },
  {
    "title": "The Soup Can Fuck Itself",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Time cracks like cheap porcelain — (Remix) (1).mp3",
    "lyrics": "lyrics/Time cracks like cheap porcelain — (Remix) (1).txt",
    "image": "cover/Time cracks like cheap porcelain — (Remix) (1).webp",
    "style": "punk, erotic darkwave, cinematic fetish pop, Gothic electro-punk with acoustic threats, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, sleazy synth noir, melodic electro-decadence, Industrial glam rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial, Neo-Schlager Remix, Soft Neue Deutsche Härte meets absurdist gospel"
  },
  {
    "title": "Fleischmaschine - (Flesh Machine)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Stick me like a Sunday candle, (Remix).mp3",
    "lyrics": "lyrics/Stick me like a Sunday candle, (Remix).txt",
    "image": "cover/Stick me like a Sunday candle, (Remix).webp",
    "style": "rock, Industrial glam rock, Baltic ethno-electro, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial, Witch-Glam Blues / Sludge Cabaret, Neo-sad folk-postindustrial blues with Baltic electro-twist and decadent saxafon, Industrial Shock Rock, Erotic Anti-Gospel, Glam Horror Ballad, Martyr Electro-Goth, Ritual Darkwave, Post-Sacramental Rock, Sinister Synth Rock, Doom-Pop Sermoncore, Fetish Cathedral Noir, Neon Crucifixion Wave"
  },
  {
    "title": "Ēnas veselas",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ēnas veselas.mp3",
    "lyrics": "lyrics/Ēnas veselas.txt",
    "image": "cover/Ēnas veselas.webp",
    "style": "rock, Industrial glam rock, Baltic ethno-electro, Melodic Industrial Rock, trance-folk, erotic darkwave, loungecore, sarcastic electronic slapstick, anarcho-pop drama, melodic electro-goth, dark synthpop ballad, cinematic darkwave, glam noir electronica, romantic coldwave, urban dream-synth, melancholic industrial pop, dramatic alt-synth rock, neon-shadow chanson, synth-lament for lost cities"
  },
  {
    "title": "Between engines and neon lights, (Remix)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Between engines and neon lights, (Remix).mp3",
    "lyrics": "lyrics/Between engines and neon lights, (Remix).txt",
    "image": "cover/Between engines and neon lights, (Remix).webp",
    "style": "pop, dream pop, ambient pop, slowcore, shoegaze, lo-fi, melancholic indie, romantic synthwave, atmospheric minimalism, nostalgic bedroom pop, cinematic sadcore"
  },
  {
    "title": "Tin Soldiers",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Tin Soldiers.mp3",
    "lyrics": "lyrics/Tin Soldiers.txt",
    "image": "cover/Tin Soldiers.webp",
    "style": "pop, dream pop, ambient pop, slowcore, shoegaze, lo-fi, melancholic indie, romantic synthwave, atmospheric minimalism, nostalgic bedroom pop, cinematic sadcore, Gothic Western, Alt-Country Noir, Latvian Industrial Americana"
  },
  {
    "title": "Under the White Acacias",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/The sky split open, soft and numb, (Remix).mp3",
    "lyrics": "lyrics/The sky split open, soft and numb, (Remix).txt",
    "image": "cover/The sky split open, soft and numb, (Remix).webp",
    "style": "ethno, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Zirgs, kas naktī dzied",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Zirgs, kas naktī dzied.mp3",
    "lyrics": "lyrics/Zirgs, kas naktī dzied.txt",
    "image": "cover/Zirgs, kas naktī dzied.webp",
    "style": "synthpop, industrial-infused synthpop, detached electro-noir, concrete coldwave, cynical alt-pop minimalism, darkwave, erotic darkwave, melodic electro-decadence, industrial crooner pop, gothic bedroom glam, dirty love song for broken neon, folk polyphony, ritual chant-pop, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Zirgs, kas naktī dzied (techno)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/zirgs kas naktī dzied - rock & techno.mp3",
    "lyrics": "lyrics/zirgs kas naktī dzied - rock & techno.txt",
    "image": "cover/zirgs kas naktī dzied - rock & techno.webp",
    "style": "techno, Deep Melodic Techno & Trance Mix, Industrial glam rock, Baltic ethno-electro, Melodic Industrial Rock, Dark Ballad"
  },
  {
    "title": "Eight little creatures",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Eight little creatures.mp3",
    "lyrics": "lyrics/Eight little creatures.txt",
    "image": "cover/Eight little creatures.webp",
    "style": "techno, Deep Melodic Techno & Trance Mix, Industrial glam rock, Baltic ethno-electro, Melodic Industrial Rock, Dark Ballad"
  },
  {
    "title": "Eight little creatures (ambient)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Eight little creatures (ambient).mp3",
    "lyrics": "lyrics/Eight little creatures (ambient).txt",
    "image": "cover/Eight little creatures (ambient).webp",
    "style": "pop, dream pop, ambient pop, slowcore, shoegaze, lo-fi, melancholic indie, romantic synthwave, atmospheric minimalism, nostalgic bedroom pop, cinematic sadcore, Gothic Western, Alt-Country Noir, Latvian Industrial Americana"
  },
  {
    "title": "Puteklītes luteklites",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Puteklītes luteklites.mp3",
    "lyrics": "lyrics/Puteklītes luteklites.txt",
    "image": "cover/Puteklītes luteklites.webp",
    "style": "pop, dream pop, ambient pop, slowcore, shoegaze, lo-fi, melancholic indie, romantic synthwave, atmospheric minimalism, nostalgic bedroom pop, cinematic sadcore, Gothic Western, Alt-Country Noir, Latvian Industrial Americana"
  },
  {
    "title": "Kitty Park",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Kitty Park.mp3",
    "lyrics": "lyrics/Kitty Park.txt",
    "image": "cover/Kitty Park.webp",
    "style": "electro, Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering"
  },
  {
    "title": "Silent Lindens",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Silent Lindens.mp3",
    "lyrics": "lyrics/Silent Lindens.txt",
    "image": "cover/Silent Lindens.webp",
    "style": "rock, Erotic allegorical rock, trenchcoat jazz, dirty glitter-punk, industrial burlesque (no cabaret vocals), electro-sleaze ballad, bondage gospel, psychedelic strip-poetry, decadent art-punk, urban torch song"
  },
  {
    "title": "APVEDCEĻŠ - ZEMENES  (cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/APVEDCEĻŠ - ZEMENES  (cover by PUTEKLIS).mp3",
    "lyrics": "lyrics/APVEDCEĻŠ - ZEMENES  (cover by PUTEKLIS).txt",
    "image": "cover/APVEDCEĻŠ - ZEMENES  (cover by PUTEKLIS).webp",
    "style": "country, americana country, western, bluegrass influences"
  },
  {
    "title": "Ko Tu ar mani dari! (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ko Tu ar mani dari! (Cover by PUTEKLIS).mp3",
    "lyrics": "lyrics/Ko Tu ar mani dari! (Cover by PUTEKLIS).txt",
    "image": "cover/Ko Tu ar mani dari! (Cover by PUTEKLIS).webp",
    "style": "pop, dream pop, ambient pop, slowcore, shoegaze, lo-fi, melancholic indie, romantic synthwave, atmospheric minimalism, nostalgic bedroom pop, cinematic sadcore, Gothic Western, Alt-Country Noir, Latvian Industrial Americana"
  },
  {
    "title": "Dons - Tuvums (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dons - Tuvums.mp3",
    "lyrics": "lyrics/Dons - Tuvums.txt",
    "image": "cover/Dons - Tuvums.webp",
    "style": "rock, Soft Neue Deutsche Härte"
  },
  {
    "title": "Running Up That Hill (Cover)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Running Up That Hill (Cover).mp3",
    "lyrics": "lyrics/Running Up That Hill (Cover).txt",
    "image": "cover/Running Up That Hill (Cover).webp",
    "style": "blues, desert blues, southern existentialism, Noir Lounge Psych, erotic darkwave ballad, sleazy synth noir, cinematic fetish pop, folk polyphony, cracked and nicotine-drenched voice"
  },
  {
    "title": "Desert wind in my teeth",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Desert wind in my teeth.mp3",
    "lyrics": "lyrics/Desert wind in my teeth.txt",
    "image": "cover/Desert wind in my teeth.webp",
    "style": "blues, Dirty noir-blues, slow-burning tempo, baritone snarl, cracked and nicotine-drenched voice"
  },
  {
    "title": "Stand By Me - (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Stand By Me - (Cover).mp3",
    "lyrics": "lyrics/Stand By Me - (Cover).txt",
    "image": "cover/Stand By Me - (Cover).webp",
    "style": "country, americana country, western, bluegrass influences"
  },
  {
    "title": "Imants Daksis - Krupis (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Imants Daksis - Krupis (Cover).mp3",
    "lyrics": "lyrics/Imants Daksis - Krupis (Cover).txt",
    "image": "cover/Imants Daksis - Krupis (Cover).webp",
    "style": "rock, rural surreal noir folk rock, vintage psych blues, nicotine-cracked baritone, coughing whisper vocal texture, desert minimal blues guitar riffs, tremolo-drenched electric guitar, spring-reverb western guitar twang, detuned upright piano clang, broken harmonium drones, wheezing Farfisa organ ghosts, dusty analog monosynth bass fog, tape-warped vintage synth pads, cracked drum brush shuffle, rusted tom pulse, folkloric uncanny valley mood, rural occult psychedelia, twilight gate mysticism, domestic surreal noir atmosphere, waiting-horror folk tension, false prophet visitor mythos, damp wood and cold milk aesthetics, slow burning cinematic rural darkness"
  },
  {
    "title": "Still Corners - Far Rider (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Still Corners - Far Rider (Cover).mp3",
    "lyrics": "lyrics/Still Corners - Far Rider (Cover).txt",
    "image": "cover/Still Corners - Far Rider (Cover).webp",
    "style": "rock, moody acoustic folk rock drive, gravelly baritone with nervous edge, pulsing arpeggiated acoustic guitar, jangling electric guitar shadows, walking bassline under tension, brushed snare shuffle rhythm, light tambourine ghost hits, minor-key cinematic lift, dusty analog warmth, tape-saturated drum room, late-evening roadside energy, flickering lantern mood, restless rural melancholy, shadowed melodic hooks"
  },
  {
    "title": "Another Brick In The Wall [Pink Floyd] (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Another Brick In The Wall [Pink Floyd] (Cover).mp3",
    "lyrics": "lyrics/Another Brick In The Wall [Pink Floyd] (Cover).txt",
    "image": "cover/Another Brick In The Wall [Pink Floyd] (Cover).webp",
    "style": "rock, nocturnal folk rock cinematic drive, gently pulsing rhythm undercurrent, foggy reverb-washed environment, subtle tape-worn ambience, shimmering tremolo guitar ghosts, tense walking bass movement, restrained kick-snare heartbeat, expansive spatial width, dark industrial baritone vocal character, emotionally cracked vocal edge, controlled rasp intensity, warm-distorted throat-supported tone, slow but urgent phrasing, cold plate reverb tail, subtle rhythmic delay echoes"
  },
  {
    "title": "Apkal Manu Kumeliņu (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Apkal Manu Kumeliņu.mp3",
    "lyrics": "lyrics/Apkal Manu Kumeliņu.txt",
    "image": "cover/Apkal Manu Kumeliņu.webp",
    "style": "jazz, Contemporary art-rock / modern jazz crossover with an atmospheric, nocturnal feel, mid-tempo groove shaped by brushed or lightly accented drums and a supple walking bass, clean electric guitar lines using muted stabs, tremolo shimmer, and occasional harmonic swells, subtle piano or Rhodes accents adding warmth, spacious and airy production with restrained reverb and analog-soft tape character, vocal duets built on a clear, gentle male lead paired with a lighter, floating counter-voice, smooth blend rather than contrast, verses intimate and conversational with overlapping phrases, chorus expanding into open, layered harmonies and melodic interplay, understated rhythmic lift instead of force, elegant modern sound, reflective and slightly bittersweet, urban and cinematic without harshness"
  },
  {
    "title": "Lights of Euphoria - Here comes the Rain (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Lights of Euphoria - Here comes the Rain -  (Cover).mp3",
    "lyrics": "lyrics/Lights of Euphoria - Here comes the Rain -  (Cover).txt",
    "image": "cover/Lights of Euphoria - Here comes the Rain -  (Cover).webp",
    "style": "rock, Urban nocturnal rock–jazz crossover with a sharper, more angular edge, mid-tempo driving pulse built on tight, slightly accentuated drums and a firm, restless bassline, clean electric guitars used percussively with muted chops, dry stabs, and restrained tremolo flashes, occasional gritty harmonic swells cutting through the mix, minimal but pointed piano or Rhodes figures adding tension rather than warmth, spacious yet controlled production with darker reverb tails and subtle tape grit, vocal duet centered on a focused, unsentimental male lead paired with a cool, distant counter-voice, less blend and more contrast, verses delivered with clipped phrasing and quiet intensity, chorus opening rhythmically rather than melodically, widening the stereo field with layered but taut harmonies, understated lift driven by groove and accents instead of sentiment, modern, cinematic, slightly abrasive winter-night atmosphere, reflective but alert"
  },
  {
    "title": "Wham! - Last Christmas (Country) (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Wham! - Last Christmas (Country).mp3",
    "lyrics": "lyrics/Wham! - Last Christmas (Country).txt",
    "image": "cover/Wham! - Last Christmas (Country).webp",
    "style": "country, Urban outlaw country crossover with a nocturnal, cinematic edge, mid-tempo train-beat rhythm driven by a steady, rolling drum pattern (kick–snare like wheels on tracks) and a firm, forward-pulling bassline that never fully rests, electric guitars used percussively and narratively with muted strums, dry stabs, restrained tremolo and occasional gritty swells cutting through like passing lights, subtle slide or bent-note textures replacing jazz phrasing, minimal piano or Rhodes figures kept sharp and tense rather than warm, spacious but controlled production with darker reverb tails, room tone and light tape grit adding dust and motion, vocal duet built around a grounded, unsentimental male lead with a road-worn, authoritative delivery paired with a cooler, distant counter-voice, contrast over blend, verses delivered with clipped, story-driven phrasing and quiet resolve, chorus opening through rhythmic momentum and repetition rather than melody, widening the stereo field with tight"
  },
  {
    "title": "Tell me where you’ve been tonight",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Tell me where you’ve been tonight.mp3",
    "lyrics": "lyrics/Tell me where you’ve been tonight.txt",
    "image": "cover/Tell me where you’ve been tonight.webp",
    "style": "dance, Urban Noir Dance, Dark Dance Pop, Electro Noir, Provocative Club Pop, Minimal Dark Disco, Contemporary Art-Rock Crossover, Modern Jazz-Inflected Pop, Cinematic Night-Drive Pop, Tension-Driven Dance Music, Dominance-Focused Vocal Duet Pop, Cold Urban Electronic, Runway Noir Pop"
  },
  {
    "title": "Baltā dziesma (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Baltā dziesma (Cover).mp3",
    "lyrics": "lyrics/Baltā dziesma (Cover).txt",
    "image": "cover/Baltā dziesma (Cover).webp",
    "style": "dance, Urban Noir Dance with Art-Rock Undertones, Dark Dance / Modern Jazz Crossover, Electro-Noir with Minimal Art-Rock, Night-Drive Noir Dance with Jazz Harmonic Color, Minimal Dark Disco infused with Contemporary Art-Rock, Tension-Driven Dance Music with Jazz-Informed Groove, Cinematic Noir Dance with Brushed-Drum Sensibility, Cold Urban Electronica with Modern Jazz Harmony, Provocative Club Noir with Art-Rock Guitar Textures, Body-Driven Dark Dance with Subtle Jazz Piano and Rhodes Accents"
  },
  {
    "title": "EZERS (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/EZERS (Cover).mp3",
    "lyrics": "lyrics/EZERS (Cover).txt",
    "image": "cover/EZERS (Cover).webp",
    "style": "rock, An intimate, acoustic-rooted song shaped by post-rock sensibilities and a contemporary art-rock / modern jazz crossover, infused with rural surreal noir folk-rock and vintage psych-blues textures, A steady, lightly propulsive mid-tempo groove built on brushed drums and a supple bass line carries a cracked shuffle feel, grounded yet uneasy, Electric guitars shift between muted rhythmic stabs, tremolo-drenched swells, and desert-leaning blues riffs with a faint western twang, while detuned upright piano hits, broken harmonium drones, and ghostly organ tones add an uncanny, folkloric edge, The vocal core is a nicotine-worn baritone—physically present, restrained, and tense—paired with a secondary voice that enters as whispers or strained falsetto fragments, blending like inner echoes rather than contrasts, Analog tape character, light saturation, and airy reverb create a dusty, nocturnal soundscape that feels cinematic and slow-burning, balancing urban elegance with rural darkness"
  },
  {
    "title": "I’m on my way home for Christmas",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/I’m on my way home for Christmas.mp3",
    "lyrics": "lyrics/I’m on my way home for Christmas.txt",
    "image": "cover/I’m on my way home for Christmas.webp",
    "style": "rock, Urban nocturnal rock–jazz crossover with a sharper, more angular edge, mid-tempo driving pulse built on tight, slightly accentuated drums and a firm, restless bassline, clean electric guitars used percussively with muted chops, dry stabs, and restrained tremolo flashes, occasional gritty harmonic swells cutting through the mix, minimal but pointed piano or Rhodes figures adding tension rather than warmth, spacious yet controlled production with darker reverb tails and subtle tape grit, vocal duet centered on a focused, unsentimental male lead paired with a cool, distant counter-voice, less blend and more contrast, verses delivered with clipped phrasing and quiet intensity, chorus opening rhythmically rather than melodically, widening the stereo field with layered but taut harmonies, understated lift driven by groove and accents instead of sentiment, modern, cinematic, slightly abrasive winter-night atmosphere, reflective but alert"
  },
  {
    "title": "Holding the Lane",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Holding the Lane.mp3",
    "lyrics": "lyrics/Holding the Lane.txt",
    "image": "cover/Holding the Lane.webp",
    "style": "rock, A contemporary art-rock / modern jazz crossover with a cold, nocturnal edge, driven by a mid-tempo pulse that moves forward without comfort. Brushed and lightly accented drums lock into a tight, unsmiling groove with a restless walking bass that refuses resolution. Clean electric guitars cut sharply through the mix with muted chops, dry stabs, and clipped tremolo flashes, joined only occasionally by abrasive harmonic swells that add friction rather than color. Piano or Rhodes figures are sparse and functional, used to underline tension instead of emotion. Production is spacious but deliberately unforgiving, marked by darker reverb tails, subtle tape grit, and controlled dynamics that keep everything exposed. Vocal duets center on a flat, unsentimental male lead paired with a cool, detached counter-voice; the interaction feels measured and ironic rather than blended"
  },
  {
    "title": "Igo - Dziesma Sniegbaltītei (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Igo - Dziesma Sniegbaltītei (Cover).mp3",
    "lyrics": "lyrics/Igo - Dziesma Sniegbaltītei (Cover).txt",
    "image": "cover/Igo - Dziesma Sniegbaltītei (Cover).webp",
    "style": "rock, soft high-register male vocal, airy emotional tenor, fragile romantic tone, breathy phrasing with intimacy, gentle vibrato restraint, moody acoustic folk rock drive, atmospheric folk rock, cinematic indie folk, nocturnal romantic Americana, pulsing arpeggiated acoustic guitar, shimmering electric guitar shadows, delayed guitar halos, warm walking bassline under tension, brushed snare shuffle rhythm, subtle tambourine ghost hits, minor-key cinematic lift, slow-burn dynamic build, dusk-lit road song energy, flickering lantern ambience, restless rural melancholy, intimate late-evening mood, shadowed melodic hooks, analog warmth, dusty tape saturation, spacious reverb tails, wide stereo air, emotional restraint, romantic melancholy, atmospheric storytelling, quiet intensity"
  },
  {
    "title": "Oda priekam (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Oda priekam (Cover).mp3",
    "lyrics": "lyrics/Oda priekam (Cover).txt",
    "image": "cover/Oda priekam (Cover).webp",
    "style": "rock, Contemporary art-rock / modern jazz crossover with an atmospheric, nocturnal feel, mid-tempo groove shaped by brushed or lightly accented drums and a supple walking bass, clean electric guitar lines using muted stabs, tremolo shimmer, and occasional harmonic swells, subtle piano or Rhodes accents adding warmth, spacious and airy production with restrained reverb and analog-soft tape character, vocal duets built on a clear, gentle male lead paired with a lighter, floating counter-voice, smooth blend rather than contrast, verses intimate and conversational with overlapping phrases, chorus expanding into open, layered harmonies and melodic interplay, understated rhythmic lift instead of force, elegant modern sound, reflective and slightly bittersweet, urban and cinematic without harshness"
  },
  {
    "title": "Pilns Smaržu Un Pilns Žūžu (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Pilns_Smaržu_Un_Pilns_Žūžu.mp3",
    "lyrics": "lyrics/Pilns_Smaržu_Un_Pilns_Žūžu.txt",
    "image": "cover/Pilns_Smaržu_Un_Pilns_Žūžu.webp",
    "style": "rock, Contemporary art-rock / modern jazz crossover with an atmospheric, nocturnal feel, mid-tempo groove shaped by brushed or lightly accented drums and a supple walking bass, clean electric guitar lines using muted stabs, tremolo shimmer, and occasional harmonic swells, subtle piano or Rhodes accents adding warmth, spacious and airy production with restrained reverb and analog-soft tape character, vocal duets built on a clear, gentle male lead paired with a lighter, floating counter-voice, smooth blend rather than contrast, verses intimate and conversational with overlapping phrases, chorus expanding into open, layered harmonies and melodic interplay, understated rhythmic lift instead of force, elegant modern sound, reflective and slightly bittersweet, urban and cinematic without harshness"
  },
  {
    "title": "Viņi dejoja vienu vasaru (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Viņi dejoja vienu vasaru  (Cover).mp3",
    "lyrics": "lyrics/Viņi dejoja vienu vasaru  (Cover).txt",
    "image": "cover/Viņi dejoja vienu vasaru  (Cover).webp",
    "style": "cabaret, Dark Cabaret, Brechtian Punk Cabaret, Macabre Folk, Circus Noir, Murder Ballads, Gothic Vaudeville, Absurdist Theater Music, Burlesque Gothic, Theatrical Falsetto Punk, Apocalyptic Cabaret, Avant-Garde Vaudeville, Dark Lyrical Theater, Expressionist Cabaret, Dark Cabaret Pop, Punk Noir, Cabaret Rock, Satirical Theater Music, Dark Chanson"
  },
  {
    "title": "Meitene Zeltene (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Meitene Zeltene - igauniski.mp3",
    "lyrics": "lyrics/Meitene Zeltene - igauniski.txt",
    "image": "cover/Meitene Zeltene - igauniski.webp",
    "style": "folk, Upbeat folk-pop song with a lively, danceable rhythm in 4/4 time at approximately 124 BPM, The arrangement features a prominent accordion playing melodic riffs and rhythmic accompaniment, supported by an acoustic guitar and a driving drum kit with a crisp snare and steady kick, The lead vocals are performed by a male singer with a clear, energetic baritone delivery, joined by a female vocalist for harmonized choruses, The song structure follows a traditional verse-chorus-verse-chorus-bridge-chorus pattern, The melody is catchy and diatonic, rooted in a major key with a folk-inspired cadence, Production is clean and balanced, emphasizing the organic textures of the acoustic instruments with a light reverb on the vocals to create a live, festive atmosphere"
  },
    {
    "title": "Rumbas Kvartets - Kuldīgas dziesma (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Rumbas Kvartets - Kuldīgas dziesma - estonian version.mp3",
    "lyrics": "lyrics/Rumbas Kvartets - Kuldīgas dziesma - estonian version.txt",
    "image": "cover/Rumbas Kvartets - Kuldīgas dziesma - estonian version.webp",
    "style": "folk, Up-tempo folk-pop tune bursting with playful energy, propelled by a lively accordion that trades riffs with a bright fiddle and punchy acoustic guitar, The rhythm section features a driving drum groove with added hand percussion, tambourine, and foot-stomp accents that push the dance feel forward, A bouncing bass line locks in tightly with the kick, giving the song a joyful, rolling momentum, Vocals sit on top as another rhythmic element, with spirited call-and-response exchanges between male and female singers, while loose group harmonies enhance the festive, slightly chaotic party atmosphere, The track feels exuberant and kinetic — instruments laughing, dancing, and competing for attention"
  },
    {
    "title": "Sīpoli - Dvēselīte (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Sīpoli - Dvēselīte.mp3",
    "lyrics": "lyrics/Sīpoli - Dvēselīte.txt",
    "image": "cover/Sīpoli - Dvēselīte.webp",
    "style": "techno, A futuristic electronic track built on a precise, high-tech 4/4 pulse, combining deep, controlled low-end with clean, sculpted electronic textures, Analog-inspired synthesizers and digital sequences intertwine with subtle orchestral-leaning layers, creating a sense of vast artificial space and forward motion, Melodic elements are minimal yet memorable, evolving through repetition and gradual harmonic shifts rather than overt hooks, The arrangement favours long, flowing sections where tension is shaped through dynamics, filtering, and spatial depth instead of aggressive drops, The production is pristine and cinematic, balancing mechanical precision with restrained emotion, resulting in an immersive, futuristic soundscape that feels both powerful and distant—like moving through a vast digital environment lit by cold, electric light"
  },
      {
    "title": "Depeche Mode - Enjoy The Silence (Cover/remix by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Depeche Mode - Enjoy The Silence (Remix 2026).mp3",
    "lyrics": "lyrics/Depeche Mode - Enjoy The Silence (Remix 2026).txt",
    "image": "cover/Depeche Mode - Enjoy The Silence (Remix 2026).webp",
    "style": "techno, High-tech cinematic industrial techno track built on a precise, machine-tight 4/4 framework at 128–130 BPM, The kick is clean, deep, and surgically controlled, paired with a smooth, low-distortion rumble bass shaped through tight sidechain compression and precise EQ, creating a polished, high-pressure low end, Harmonic elements are minimal and calculated, formed from cold minor-key pads, glassy synth layers, and slowly shifting drones with subtle spectral movement, Industrial character is expressed through refined metallic percussive hits, digitally sculpted impacts, and clean machine-like textures rather than raw noise, Percussion is sharp and deliberate, featuring crisp transients, minimal decay, and wide stereo placement that reinforces a futuristic spatial image, Vocal material, if used, is abstract and dehumanized—short synthetic phrases, vocoded whispers, or tonal fragments processed to blend seamlessly into the texture, The arrangement unfolds gradually with long, controlled"
  },
       {
    "title": "Depeche Mode - Enjoy The Silence (cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Depeche Mode - Enjoy The Silence (cover by PUTEKLIS).mp3",
    "lyrics": "lyrics/Depeche Mode - Enjoy The Silence (cover by PUTEKLIS).txt",
    "image": "cover/Depeche Mode - Enjoy The Silence (cover by PUTEKLIS).webp",
    "style": "jazz, Contemporary art-rock / modern jazz crossover with an atmospheric, nocturnal feel, mid-tempo groove shaped by brushed or lightly accented drums and a supple walking bass, clean electric guitar lines using muted stabs, tremolo shimmer, and occasional harmonic swells, subtle piano or Rhodes accents adding warmth, spacious and airy production with restrained reverb and analog-soft tape character, vocal duets built on a clear, gentle male lead paired with a lighter, floating counter-voice, smooth blend rather than contrast, verses intimate and conversational with overlapping phrases, chorus expanding into open, layered harmonies and melodic interplay, understated rhythmic lift instead of force, elegant modern sound, reflective and slightly bittersweet, urban and cinematic without harshness"
  },
         {
    "title": "Suzanna - Cilvēkam (cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Suzanna - Cilvēkam (cover).mp3",
    "lyrics": "lyrics/Suzanna - Cilvēkam (cover).txt",
    "image": "cover/Suzanna - Cilvēkam (cover).webp",
    "style": "rock, Mid-tempo alternative rock track infused with subtle Neue Deutsche Härte influence, combining a driving, disciplined rhythm with melodic structure, The arrangement is anchored by a prominent overdriven electric guitar delivering tight, palm-muted power chords and assertive melodic figures, supported by a clean electric guitar adding sharp, industrial-leaning texture, The bass guitar is thick and rigid, closely locked to the kick drum, reinforcing a controlled, almost mechanical low-end pulse, Drums maintain a steady 4/4 beat with punchy, precise snare hits and deliberate cymbal accents, emphasizing weight and repetition rather than swing, The male lead vocal is firm and commanding, delivered in a focused mid-range baritone with restrained grit and a stern, controlled tone, especially prominent in the chorus, Vocal phrasing is direct and rhythmic, occasionally bordering on spoken intensity, The song follows a classic verse–chorus–verse–chorus–bridge–chorus structure"
  },
               {
    "title": "ZEĻĻI - DZĒRVES (cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/ZEĻĻI - DZĒRVES (cover).mp3",
    "lyrics": "lyrics/ZEĻĻI - DZĒRVES (cover).txt",
    "image": "cover/ZEĻĻI - DZĒRVES (cover).webp",
    "style": "rock, Mid-tempo urban  rock track infused with sexualized swamp blues, seamlessly blended with contemporary art-rock and modern jazz sensibilities. The groove remains slow-burning and hypnotic, shaped by brushed or lightly accented drums and a supple, walking bass that carries both physical presence and fluid swing. Clean electric guitars replace distortion with attitude, using muted stabs, tremolo shimmer, and subtle harmonic swells to suggest tension and desire without aggression. Occasional piano or Rhodes accents add warmth and a smoky glow, reinforcing the nocturnal, after-hours atmosphere. Vocals unfold as a restrained duet: a clear, intimate male lead delivered in a higher tenor register, agile and breath-forward, close to the microphone, paired with a lighter, floating counter-voice that weaves above and around the lead, creating a sensual, airy call-and-response. Verses feel hushed and conversational, focused on phrasing and breath"
  },
                 {
    "title": "Vēl viens dolārs (cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Vēl viens dolārs (cover by PUTEKLIS).mp3",
    "lyrics": "lyrics/Vēl viens dolārs (cover by PUTEKLIS).txt",
    "image": "cover/Vēl viens dolārs (cover by PUTEKLIS).webp",
    "style": "cabaret, Dark Cabaret, Brechtian Punk Cabaret, Macabre Folk, Circus Noir, Murder Ballads, Gothic Vaudeville, Absurdist Theater Music, Burlesque Gothic, Theatrical Falsetto Punk, Apocalyptic Cabaret, Avant-Garde Vaudeville, Dark Lyrical Theater, Expressionist Cabaret, Dark Cabaret Pop, Punk Noir, Cabaret Rock, Satirical Theater Music, Dark Chanson"
  },
                   {
    "title": "On the Rails",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/On the Rails.mp3",
    "lyrics": "lyrics/On the Rails.txt",
    "image": "cover/On the Rails.webp",
    "style": "deep house, Deep house, melodic deep house, emotional house, chill house, vocal house, nu-disco, dreamy house, melancholic house, lounge house, late-night house, modern house vibes"
  },
                     {
    "title": "Dūdieviņš (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Dūdieviņš (Cover by PUTEKLIS).mp3",
    "lyrics": "lyrics/Dūdieviņš (Cover by PUTEKLIS).txt",
    "image": "cover/Dūdieviņš (Cover by PUTEKLIS).webp",
    "style": "deep house, A modern deep house sound shaped by melodic sensitivity and emotional depth, blending chilled grooves with subtle club energy, The music flows through warm, rolling basslines and clean, side-chained kicks, supported by smooth deep house rhythms that sit comfortably between lounge listening and late-night dancefloor moods, Melodic elements are gentle yet memorable, built from airy synth leads, soft pads, and nostalgic nu-disco textures that add warmth and movement without overpowering the groove, Vocals play a central role — expressive, soulful, and intimate — floating above the mix to enhance the emotional pull, often evoking feelings of longing, calm, and quiet euphoria, The overall atmosphere is dreamy, slightly melancholic, and immersive, designed for night drives, relaxed club sessions, summer evenings, or introspective moments, capturing the essence of modern deep house vibes"
  },
                      {
    "title": "Pirmskara nams",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Chrome Alley Pulse.mp3",
    "lyrics": "lyrics/Chrome Alley Pulse.txt",
    "image": "cover/Chrome Alley Pulse.webp",
    "style": "Dark hypertechno / deep house hybrid, male vocals, Pounding sidechained kick and gritty bass groove under glassy, atmospheric pads and metallic arps, Verses ride a low, tense murmur; chorus opens wider with airy reverb tails and a hypnotic lead hook, Subby low end, crisp hats, and whispered ad-libs drifting in the stereo field for late-night, underground energy, deep"
  },
                        {
    "title": "You Lost Me Forever",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Two Quiet Strangers.mp3",
    "lyrics": "lyrics/Two Quiet Strangers.txt",
    "image": "cover/Two Quiet Strangers.webp",
    "style": "gospel, Up-tempo blues gospel with accordion, blues guitar and piano, Female vocal, soulful and powerful, with call-and-response backing vocals, Groovy rhythm, emotional but energetic feel"
  },
  {
    "title": "Uzticības tālrunis",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Uzticības tālrunis.mp3",
    "lyrics": "lyrics/Uzticības tālrunis.txt",
    "image": "cover/Uzticības tālrunis.webp",
    "style": "country, americana country, western, bluegrass influences"
  },
  {
    "title": "Vij, Dieviņi, zelta viju",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Zelta Viju.mp3",
    "lyrics": "lyrics/Zelta Viju.txt",
    "image": "cover/Zelta Viju.webp",
    "style": "folk, Modern Baltic folk with female vocal ensemble, traditional Latvian folk influences blended with subtle electronic elements, Layered female harmonies, strong rhythmic pulse, ethnic percussion, kokle-like textures and atmospheric sound, Energetic, mystical and hypnotic mood, nature-inspired, ritualistic feel with clean modern production"
  },
    {
    "title": "Pink Mickey Mouse",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Pink Mickey Mouse.mp3",
    "lyrics": "lyrics/Pink Mickey Mouse.txt",
    "image": "cover/Pink Mickey Mouse.webp",
    "style": "country, Upbeat bluegrass americana, playful and rhythmic, Female vocal, clear and storytelling, Banjo, fiddle, acoustic guitar, upright bass, Medium-fast tempo, light swing feel, slightly humorous and lively"
  },
    {
    "title": "Nenormāli gribas",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Nenormali gribas.mp3",
    "lyrics": "lyrics/Nenormali gribas.txt",
    "image": "cover/Nenormali gribas.webp",
    "style": "moody acoustic folk rock drive, gravelly baritone with nervous edge, pulsing arpeggiated acoustic guitar, jangling electric guitar shadows, walking bassline under tension, brushed snare shuffle rhythm, light tambourine ghost hits, minor-key cinematic lift, dusty analog warmth, tape-saturated drum room, late-evening roadside energy, flickering lantern mood, restless rural melancholy, shadowed melodic hooks"
  },
      {
    "title": "Zied ievas Siguldā (Cover by PUTEKLIS)",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Zied ievas Siguldā.mp3",
    "lyrics": "lyrics/Zied ievas Siguldā.txt",
    "image": "cover/Zied ievas Siguldā.webp",
    "style": "Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, blues, outlaw country noir, desert blues"
  },
        {
    "title": "Blue Screen Fires",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Blue Screen Fires.mp3",
    "lyrics": "lyrics/Blue Screen Fires.txt",
    "image": "cover/Blue Screen Fires.webp",
    "style": "Baltic ethno-electro, trance-folk minimalism, nature-inspired avant-pop, contemporary pagan fusion, ancestral vocal layering, blues, outlaw country noir, desert blues"
  },
   {
    "title": "Stacijas Skābeklis",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Stacijas Skābeklis.mp3",
    "lyrics": "lyrics/Stacijas Skābeklis.txt",
    "image": "cover/Stacijas Skābeklis.webp",
    "style": "Baltic folk noir-pop, male and female duet, playful call-and-response vocals, warm acoustic guitars, subtle blues influences, desert wind textures, light trance-folk pulse, atmospheric electronics, poetic urban storytelling, moonlit railway station mood, bittersweet humor, dreamlike imagery, catchy sing-along chorus, intimate yet cinematic, earthy and human, nostalgic but alive"
  },
     {
    "title": "dzīvoklis",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/dzīvoklis.mp3",
    "lyrics": "lyrics/dzīvoklis.txt",
    "image": "cover/dzīvoklis.webp",
    "style": "Carnival noir, dark cabaret folk, Balkan brass accents, male and female duet, upright bass groove, brushed drums, accordion swells, playful theatrical vocals, surreal urban storytelling, smoky apartment atmosphere, bittersweet humor, wandering cat energy, cinematic folk cabaret"
  },
       {
    "title": "4 meitenes",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/4 meitenes.mp3",
    "lyrics": "lyrics/4 meitenes.txt",
    "image": "cover/4 meitenes.webp",
    "style": "Math-pop cabaret, absurdist folk theatre, male and female duet, playful spoken-word verses, accordion, clarinet, upright bass, beachside surrealism, literary humor, ironic academic atmosphere, whimsical storytelling, catchy sing-along chorus, European art-pop, cinematic summer melancholy, intellectual nonsense, quirky festival energy"
  },
   {
    "title": "Pārdaugava",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Pārdaugava.mp3",
    "lyrics": "lyrics/Pārdaugava.txt",
    "image": "cover/Pārdaugava.webp",
    "style": "erotic darkwave, cinematic fetish pop, Gothic electro-punk with acoustic threats, folk polyphony, ritual chant-pop, Baltic ethno-electro, female vocal harmony, sleazy synth noir, melodic electro-decadence, Industrial glam rock, Melodic Industrial Rock, Dark Ballad, Gothic Rock, Soft Neue Deutsche Härte, Darkwave, Post-Industrial, Neo-Schlager Remix, Soft Neue Deutsche Härte meets absurdist gospel"
  },
     {
    "title": "Cypress Drawer",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Cypress Drawer.mp3",
    "lyrics": "lyrics/Cypress Drawer.txt",
    "image": "cover/Cypress Drawer.webp",
    "style": "Neue Deutsche Härte, Industrial Noir, Darkwave, Apocalyptic Cabaret elements, deep male baritone, spoken-word verses and melodic choruses, heavy distorted guitars, dark synths, melancholic saxophone, underground cinema atmosphere, religious imagery, decadent and intimate, haunted Eastern European nightscap"
  },
  {
    "title": "Lietus aiz loga",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Lietus aiz loga.mp3",
    "lyrics": "lyrics/Lietus aiz loga.txt",
    "image": "cover/Lietus aiz loga.webp",
    "style": "Soulful deep house, slow-burning groove, deep warm bassline, soft four-on-the-floor kick, spacious atmospheric synth pads, subtle piano chords, restrained electronic percussion, intimate smoky female vocal, slightly husky and sensual tone, minimal verses, hypnotic repetition, gradual emotional build, smooth late-night club atmosphere, understated and confident, organic warmth, polished modern production, 120 BPM"
  },
  {
    "title": "Ātri, ātri lai viņš uzplaukst",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Ātri, ātri lai viņš uzplaukst.mp3",
    "lyrics": "lyrics/Ātri, ātri lai viņš uzplaukst.txt",
    "image": "cover/Ātri, ātri lai viņš uzplaukst.webp",
    "style": "Dark country rock, gritty acoustic guitar, twangy electric guitar, steady drums, warm but rough bass, smoky tenor saxophone, expressive accordion, sultry sexy female vocal, slightly husky tone, dry sarcastic delivery, cynical attitude, black humor, dusty late-night bar atmosphere, catchy chorus, restrained harmonies, subtle blues influence, raw live-band feel, no sentimental mood"
  },
  {
    "title": "Что в глубине",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/Что в глубине.mp3",
    "lyrics": "lyrics/Что в глубине.txt",
    "image": "cover/Что в глубине.webp",
    "style": "Dark cinematic blues-rock with gothic atmosphere, slow-burning tempo, deep warm bass, restrained live drums, expressive slide guitar and warm overdriven electric guitar, Low smoky male baritone, weathered and slightly raspy, intimate narrative delivery, calm but increasingly intense, Sparse verses with lots of space, subtle ambient textures and distant guitar echoes, Gradual tension build, haunting melodic motifs, melancholic minor-key harmony, Long emotional guitar solo with wide bends, slow vibrato and sustained notes, no shredding, The arrangement should feel like a dark psychological journey: minimal at first, heavier and more dramatic in the middle, then spacious and almost weightless near the end, Organic analog sound, cinematic depth, nocturnal, mysterious, existential"
  },
  {
    "title": "This World Needs You",
    "audio": "https://pub-78be37f2f6bf4c179ad8552d367f79e3.r2.dev/This World Needs You.mp3",
    "lyrics": "lyrics/This World Needs You.txt",
    "image": "cover/This World Needs You.webp",
    "style": "Dark Slavic ethno-folk; a high, light upper-register fragile female solo opens in distant unison, then female polyphonic chanting builds stacked hook harmonies; whispered male voice gives way to deep male ritual vocals, haunting whispers and dramatic crescendos, Melancholic cello carries haunting ancient melodies over tribal percussion, powerful cinematic drums, atmospheric analog synthesizers, deep pulsating sub-bass and experimental electronic textures, Immersive soundscape layers ancient pagan ritual textures with modern underground electronic music, moving through a slow-burning progression to a hypnotic, ecstatic climax and distant vocal fade; minor-key, 105 BPM organic downtempo pulse, mysterious, sensual, spiritual, melancholic and transcendental"
  }
];
