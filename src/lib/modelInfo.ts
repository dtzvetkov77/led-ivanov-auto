// Production years and generation grouping for the car models in the DB.
// One line per DB model name: "name|family|label|years". Empty family = the model is its own family,
// empty label = the name itself. Years "1994-2001", "2015-" (still made), or empty when unknown.
// Names must match models.name exactly; models missing here still show, just without years.

const RAW: Record<string, string> = {
  acura: `
MDX|||2000-
RDX|||2006-
RL|||1996-2012
RSX|||2001-2006
TL|||1995-2014`,
  'alfa-romeo': `
Alfetta|||1972-1987
Arna|||1983-1987
Brera|||2005-2010
Crosswagon|||2004-2007
Giulia|||2015-
Giulietta|||2010-2020
GTV|||1995-2005
MiTo|||2008-2018
Spider|||1995-2010
Stelvio|||2016-
Tonale|||2022-`,
  audi: `
A1|A1|Всички A1|2010-
A1 8X|A1|8X|2010-2018
A2|||1999-2005
A3|A3|Всички A3|1996-
A3 8L|A3|8L|1996-2003
A3 8P|A3|8P|2003-2012
A3 8V|A3|8V|2012-2020
A3 Sportback|A3|Sportback|2004-
A3 S3|A3|S3|1999-
A4|A4|Всички A4|1994-
A4 B5|A4|B5|1994-2001
A4 B6|A4|B6|2000-2004
A4 B7|A4|B7|2004-2008
A4 B8|A4|B8|2007-2011
A4 B8.5|A4|B8.5 (фейслифт)|2011-2015
A4 B9|A4|B9|2015-
A4L|A4|A4L (дълга база)|2008-
A4 S4|A4|S4|1997-
A5|A5|Всички A5|2007-
A5 S5|A5|S5|2007-
A6|A6|Всички A6|1994-
A6 C4|A6|C4|1994-1997
A6 C5|A6|C5|1997-2004
A6 C6|A6|C6|2004-2011
A6 4F|A6|4F (C6)|2004-2011
A6 C7|A6|C7|2011-2018
A6L|A6|A6L (дълга база)|1999-
A6 S6|A6|S6|1994-
A7|A7|Всички A7|2010-
A7 S7|A7|S7|2012-
A8|A8|Всички A8|1994-
A8 D2|A8|D2|1994-2002
A8 D3|A8|D3|2002-2010
A8 D4|A8|D4|2010-2017
A8L|A8|A8L (дълга база)|1994-
A8 S8|A8|S8|1996-
Q3|||2011-
Q5|Q5|Всички Q5|2008-
Q5 8R|Q5|8R|2008-2017
Q7|Q7|Всички Q7|2005-
Q7 4L|Q7|4L|2005-2015
Q7 4M|Q7|4M|2015-
R8|||2006-2024
S3|S модели||1999-
S4|S модели||1991-
S5|S модели||2007-
S6|S модели||1994-
S7|S модели||2012-
S8|S модели||1996-
SQ3|S модели||2019-
SQ5|S модели||2012-
SQ7|S модели||2016-
RS|RS модели|Всички RS|1994-
RS3|RS модели||2011-
RS4|RS модели||1999-
RS5|RS модели||2010-
RS6|RS модели||2002-
RS7|RS модели||2013-
TT|TT|Всички TT|1998-2023
TT 8N|TT|8N|1998-2006
TT 8S|TT|8S|2014-2023
TTS|TT|TTS|2008-2023
TT RS|TT|TT RS|2009-2023
V8|||1988-1994`,
  bentley: `
Arnage|||1998-2009
Azure|||1995-2009
Bentayga|||2015-
Continental|||2003-
Flying Spur|||2005-
Mulsanne|||2010-2020`,
  bmw: `
E81|Серия 1|E81 (3 врати)|2007-2011
E82|Серия 1|E82 (купе)|2007-2013
E87|Серия 1|E87 (5 врати)|2004-2011
E88|Серия 1|E88 (кабрио)|2008-2013
F20|Серия 1|F20 (5 врати)|2011-2019
F21|Серия 1|F21 (3 врати)|2012-2019
F22|Серия 2|F22 (купе)|2014-2021
F23|Серия 2|F23 (кабрио)|2015-2021
F45|Серия 2|F45 (Active Tourer)|2014-2021
E30|Серия 3|E30|1982-1994
E36|Серия 3|E36|1990-2000
E46|Серия 3|E46|1998-2006
E46 Facelift|Серия 3|E46 фейслифт|2001-2006
E90|Серия 3|E90 (седан)|2005-2012
E91|Серия 3|E91 (комби)|2005-2012
E92|Серия 3|E92 (купе)|2006-2013
E93|Серия 3|E93 (кабрио)|2007-2013
F30|Серия 3|F30 (седан)|2012-2019
F31|Серия 3|F31 (комби)|2012-2019
F34|Серия 3|F34 (GT)|2013-2020
F35|Серия 3|F35 (дълга база)|2012-2019
F32|Серия 4|F32 (купе)|2013-2020
F33|Серия 4|F33 (кабрио)|2013-2020
F36|Серия 4|F36 (Gran Coupe)|2014-2021
E34|Серия 5|E34|1988-1996
E39|Серия 5|E39|1995-2004
E60|Серия 5|E60 (седан)|2003-2010
E61|Серия 5|E61 (комби)|2004-2010
F07|Серия 5|F07 (GT)|2009-2017
F10|Серия 5|F10 (седан)|2010-2017
F11|Серия 5|F11 (комби)|2010-2017
F18|Серия 5|F18 (дълга база)|2010-2017
E63|Серия 6|E63 (купе)|2003-2010
E64|Серия 6|E64 (кабрио)|2004-2010
F06|Серия 6|F06 (Gran Coupe)|2012-2018
F12|Серия 6|F12 (кабрио)|2011-2018
F13|Серия 6|F13 (купе)|2011-2018
E65|Серия 7|E65|2001-2008
E66|Серия 7|E66 (дълга база)|2001-2008
E67|Серия 7|E67 (бронирана)|2003-2008
E68|Серия 7|E68 (Hydrogen)|2005-2007
F01|Серия 7|F01|2008-2015
F02|Серия 7|F02 (дълга база)|2008-2015
F03|Серия 7|F03 (бронирана)|2009-2015
F04|Серия 7|F04 (хибрид)|2009-2015
X1|X1|Всички X1|2009-
E84|X1|E84|2009-2015
E84 Facelift|X1|E84 фейслифт|2012-2015
X3|X3|Всички X3|2003-
E83|X3|E83|2003-2010
F25|X3|F25|2010-2017
F26|X4|F26|2014-2018
X5|X5|Всички X5|1999-
E53|X5|E53|1999-2006
E70|X5|E70|2006-2013
F15|X5|F15|2013-2018
X6|X6|Всички X6|2008-
E71|X6|E71|2008-2014
E72|X6|E72 (хибрид)|2009-2011
F16|X6|F16|2014-2019
X Drive|X1||
Z3|Z|Z3|1995-2002
Z4|Z|Всички Z4|2002-
E85|Z|E85 (Z4 роудстър)|2002-2008
E86|Z|E86 (Z4 купе)|2006-2008
E89|Z|E89 (Z4)|2009-2016
M3|M модели|M3|1986-
F80|M модели|F80 (M3)|2014-2018
F83|M модели|F83 (M4 кабрио)|2014-2020
M5|M модели|M5|1985-
M6|M модели|M6|1983-2018
GT|||2009-
i3|||2013-2022
F55|MINI|F55 (5 врати)|2014-2024
F56|MINI|F56 (3 врати)|2013-2024`,
  cadillac: `
ATS|||2012-2019
BLC|||
BLS|||2006-2010
CTS|||2002-2019
Deville|||1949-2005
Eldorado|||1953-2002
Escalade|||1998-
Fleetwood|||1985-1996
Seville|||1975-2004`,
  chevrolet: `
Alero|||1999-2004
Aveo|||2002-2020
Blazer|||1969-
Camaro|||1966-2024
Caprice|||1965-2017
Captiva|||2006-2018
Cavalier|||1981-2005
Chevelle|||1963-1977
Cobalt|||2004-2010
Corvette|||1953-
Cruze|||2008-2019
Epica|||2006-2011
Equinox|||2004-
Evanda|||2002-2006
HHR|||2005-2011
Impala|||1958-2020
Kalos|||2002-2008
Lacetti|||2002-2013
Malibu|||1964-2024
Matiz|||1998-2010
Niva|||2002-2020
Nubira|||2002-2008
Orlando|||2010-2018
Rezzo|||2000-2008
Silverado|||1998-
Spark|||2009-2022
Suburban|||1935-
Tacuma|||2000-2008
Tahoe|||1995-
Trailblazer|||2001-
Trans Sport|||1990-2005
Trax|||2013-
Venture|||1997-2005
Volt|||2010-2019`,
  chrysler: `
Crossfire|||2003-2008
Neon|||1994-2005
Pacifica|||2003-
Saratoga|||1989-1995
Sebring|||1995-2010
Stratus|||1995-2006
Vision|||1993-1997
Voyager|||1988-2016`,
  citroen: `
Berlingo|||1996-
C-Crosser|||2007-2012
C-Elysee|||2012-
C1|||2005-2022
C2|||2003-2009
C3|||2002-
C4|C4|C4|2004-
C4 Picasso|C4|C4 Picasso|2006-2022
C5|||2001-
C6|||2005-2012
Dispatch|Jumpy|Dispatch|1995-
Jumpy|Jumpy|Jumpy|1995-
Spacetourer|Jumpy|SpaceTourer|2016-
DS3|DS|DS3|2009-2019
DS4|DS|DS4|2011-2018
DS5|DS|DS5|2011-2018
DS6|DS|DS6|2014-
Jumper|Jumper|Jumper|1994-
Jumper box|Jumper|Jumper фургон|1994-
Jumper bus|Jumper|Jumper бус|1994-
Saxo|||1996-2004
Xsara|||1997-2006`,
  dacia: `
Dokker|||2012-2021
Duster|||2010-
Jogger|||2021-
Lodgy|||2012-2022
Logan|||2004-
Sandero|||2008-
Solenza|||2003-2005
Spring|||2021-`,
  fiat: `
500|||2007-
Albea|||2002-2012
Argenta|||1981-1985
Barchetta|||1995-2005
Brava|||1995-2001
Bravo|||1995-2014
Campagnola|||1951-1987
Cinquecento|||1991-1998
Coupe|||1993-2000
Croma|||1985-2010
Dino|||1966-1973
Doblo|||2000-
Ducato|Ducato|Ducato|1981-
Ducato box|Ducato|Ducato фургон|1981-
Ducato bus|Ducato|Ducato бус|1981-
Fiorino|Fiorino|Fiorino|1977-
Qubo|Fiorino|Qubo|2008-2019
Freemont|||2011-2016
Fullback|||2016-2019
Grande Punto|Punto|Grande Punto|2005-2018
Punto|Punto|Punto|1993-2018
Idea|||2003-2012
Linea|||2007-2018
Marea|||1996-2002
Multipla|||1998-2010
Palio|||1996-2018
Panda|||1980-
Regata|||1983-1990
Scudo|||1995-
Sedici|||2006-2014
Seicento|||1998-2010
Stilo|||2001-2010
Strada|||1996-
Tempra|||1990-1998
Tipo|||1988-
Ulysse|||1994-2010
Uno|||1983-2013`,
  ford: `
Aerostar|||1986-1997
B-Max|||2012-2017
Bronco|||1966-
C-Max|||2003-2019
Capri|||1968-1986
Connect|Transit / Tourneo|Transit Connect|2002-
Cougar|||1998-2002
Courier|Transit / Tourneo|Transit Courier|2014-
Edge|||2006-
Escape|||2000-
Escort|||1968-2004
Everest|||2003-
Expedition|||1996-
Explorer|||1990-
Fiesta|||1976-2023
Flex|||2008-2019
Focus|||1998-
Fusion|||2002-2020
Galaxy|||1995-2023
Granada|||1972-1994
Kuga|||2008-
Maverick|||1993-
Mondeo|||1993-2022
Mustang|||1964-
Orion|||1983-1993
Probe|||1988-1997
Puma|||1997-
Ranger|||1983-
S-Max|||2006-2023
Scorpio|||1985-1998
Sierra|||1982-1993
Streetka|||2003-2005
Taunus|||1970-1982
Taurus|||1985-2019
Thunderbird|||1955-2005
Tourneo|Transit / Tourneo|Tourneo|1995-
Transit|Transit / Tourneo|Transit|1965-`,
  gmc: `
Acadia|||2006-
Safari|||1985-2005
Sierra|||1999-
Terrain|||2009-
Yukon|||1991-`,
  honda: `
Accord|||1976-
Aerodeck|Accord|Aerodeck|1985-1989
Amaze|||2013-
BR-V|||2015-
Brio|||2011-
City|||1981-
Civic|||1972-
Concerto|||1988-1994
CR-V|||1995-
CR-Z|||2010-2016
CRX|||1983-1991
Element|||2002-2011
Jazz|Jazz / Fit|Jazz|2001-
Fit Jazz|Jazz / Fit|Fit / Jazz|2001-
FR-V|||2004-2009
Freed|||2008-
Greiz|||2015-2019
HR-V|||1998-
Insight|||1999-2022
Integra|||1985-2006
Legend|||1985-2012
Logo|||1996-2001
Odyssey|||1994-
Passport|||1993-
Pilot|||2002-
Prelude|||1978-2001
Ridgeline|||2005-
Shuttle|||1994-2001
Stream|||2000-2014
Vezel|||2013-
XRV|||2017-`,
  hyundai: `
Accent|||1994-
Atos|||1997-2014
Bayon|||2021-
Coupe|||1996-2009
Elantra|||1990-
Galloper|||1991-2003
Genesis|||2008-2016
Getz|||2002-2011
Grandeur|||1986-
i10|||2007-
i20|||2008-
i30|||2007-
i40|||2011-2019
Ioniq|||2016-
Kona|||2017-
Lantra|||1990-2000
Matrix|||2001-2010
Palisade|||2018-
Pony|||1975-1990
Santa Fe|||2000-
Santamo|||1999-2002
Sonata|||1985-
Sonica|||2006-2011
Terracan|||2001-2007
Trajet|||1999-2008
Tucson|||2004-
Veloster|||2011-2022
Veracruz|||2006-2015`,
  kia: `
Amanti|||2003-2010
Avella Delta|||1994-2000
Cadenza|||2009-2021
Carens|||1999-2019
Carnival|||1998-
Ceed|||2006-
Cerato|||2003-
Clarus|||1996-2001
Forte|||2008-
Grand SantaFe|||
Joice|||1999-2003
K3|K серия||2012-
K4|K серия||2014-
K5|K серия||2010-
K6|K серия||
K7|K серия||2009-2021
K9|K серия||2012-
Magentis|||2000-2010
Mohave|||2008-
Morning|||2004-
Niro|||2016-
Opirus|||2003-2010
Optima|||2000-2020
Picanto|||2004-
Pride|||1987-2000
Retona|||1999-2003
Rio|||1999-
Sedona|||1998-2021
Sephia|||1992-2003
Shuma|||1996-2004
Sonata|||
Sorento|||2002-
Soul|||2008-
Spectra|||2000-2009
Sportage|||1993-
Stinger|||2017-2023
Stonic|||2017-
Venga|||2009-2019`,
  lancia: `
Beta|||1972-1984
Dedra|||1989-1999
Delta|||1979-2014
Flavia|||1960-2014
Kappa|||1994-2000
Lybra|||1999-2005
Musa|||2004-2012
Phedra|||2002-2010
Thema|||1984-2014
Thesis|||2002-2009
Voyager|||2011-2015
Ypsilon|||1995-
Zeta|||1994-2002`,
  'land-rover': `
Discovery|Discovery|Discovery|1989-
Discovery 4|Discovery|Discovery 4|2009-2016
Discovery Sport|Discovery|Discovery Sport|2014-
Evoque|||2011-
Freelander|||1997-2015`,
  lexus: `
ES300|ES|ES300|1991-2003
ES330|ES|ES330|2003-2006
GS300|GS|GS300|1993-2011
GS400|GS|GS400|1997-2000
GS430|GS|GS430|2000-2007
IS200|IS|IS200|1998-2005
IS300|IS|IS300|2000-2005
LS430|||2000-2006
RX300|RX|RX300|1998-2003
RX330|RX|RX330|2003-2006
RX350|RX|RX350|2006-2015
RX400|RX|RX400h|2005-2009
RX450|RX|RX450h|2009-
SC430|||2001-2010`,
  lincoln: `
Aviator|||2002-
Mark|||1956-1998
MKZ|||2006-2020
Navigator|||1997-`,
  mazda: `
CX-3|CX|CX-3|2015-
CX-30|CX|CX-30|2019-
CX-5|CX|CX-5|2012-
CX-60|CX|CX-60|2022-
CX-7|CX|CX-7|2006-2012
CX-9|CX|CX-9|2006-2023
Demio|Mazda 2|Demio|1996-
Mazda 2|Mazda 2|Mazda 2|2002-
Mazda 3|||2003-
Mazda 5|Mazda 5|Mazda 5|2005-2018
Premacy|Mazda 5|Premacy|1999-2018
Mazda 6|||2002-
Tribute|||2000-2011
Xedos|||1992-2002`,
  mercedes: `
A Class|A класа|Всички A класа|1997-
W176|A класа|W176|2012-2018
W177|A класа|W177|2018-
B Class|B класа|Всички B класа|2005-
W246|B класа|W246|2011-2018
C Class|C класа|Всички C класа|1993-
W202|C класа|W202|1993-2000
W203|C класа|W203 (седан)|2000-2007
S203|C класа|S203 (комби)|2001-2007
CL203|C класа|CL203 (спорт купе)|2001-2008
W204|C класа|W204 (седан)|2007-2014
S204|C класа|S204 (комби)|2007-2014
W205|C класа|W205|2014-2021
W206|C класа|W206|2021-
CLA|CLA|Всички CLA|2013-
C117|CLA|C117 (купе)|2013-2019
X117|CLA|X117 (Shooting Brake)|2015-2019
CLC|||2008-2011
CLK|CLK|Всички CLK|1997-2010
W208|CLK|W208|1997-2003
W209|CLK|W209 (купе)|2002-2010
C209|CLK|C209 (купе)|2002-2010
A209|CLK|A209 (кабрио)|2003-2010
CL Class|CL|Всички CL|1992-2014
W215|CL|W215|1999-2006
W216|CL|W216|2006-2014
C216|CL|C216|2006-2014
CLS|CLS|Всички CLS|2004-
C219|CLS|C219|2004-2010
W219|CLS|W219|2004-2010
C218|CLS|C218|2011-2018
W218|CLS|W218|2011-2018
E Class|E класа|Всички E класа|1993-
W124|E класа|W124|1984-1997
W210|E класа|W210|1995-2003
W211|E класа|W211 (седан)|2002-2009
E211|E класа|E211|2002-2009
S211|E класа|S211 (комби)|2003-2009
W212|E класа|W212 (седан)|2009-2016
S212|E класа|S212 (комби)|2009-2016
C212|E класа|C212|2009-2016
C207|E класа|C207 (купе)|2009-2017
A207|E класа|A207 (кабрио)|2010-2017
W213|E класа|W213|2016-2023
G Class|G класа|Всички G класа|1979-
W463|G класа|W463|1990-2018
GL|GL / GLS|GL|2006-2016
X164|GL / GLS|X164 (GL)|2006-2012
GLS|GL / GLS|GLS|2016-
GLA|GLA|Всички GLA|2013-
X156|GLA|X156|2013-2020
GLC|GLC|Всички GLC|2015-
X205|GLC|X205|2015-2022
X253|GLC|X253|2015-2022
GLK|GLK|Всички GLK|2008-2015
X204|GLK|X204|2008-2015
M Class|ML / GLE|M класа|1997-2015
ML|ML / GLE|ML|1997-2015
W163|ML / GLE|W163|1997-2005
W164|ML / GLE|W164|2005-2011
W166|ML / GLE|W166|2011-2019
V166|ML / GLE|V166|2011-2019
GLE|ML / GLE|GLE|2015-
R Class|R класа|Всички R класа|2005-2017
W251|R класа|W251|2005-2017
S Class|S класа|Всички S класа|1972-
W220|S класа|W220|1998-2005
W221|S класа|W221|2005-2013
W222|S класа|W222|2013-2020
W223|S класа|W223|2020-
C220|S класа|C220|
SL|SL|Всички SL|1954-
R230|SL|R230|2001-2012
R231|SL|R231|2012-2020
SLK|SLK|Всички SLK|1996-2020
R170|SLK|R170|1996-2004
R171|SLK|R171|2004-2011
R172|SLK|R172|2011-2020
SLR|SLR|SLR|2003-2009
R199|SLR|R199|2003-2009
Maybach|Maybach|Всички Maybach|2002-
W240|Maybach|W240|2002-2012
Vito|V класа / Vito|Vito|1996-
Vito Bus|V класа / Vito|Vito бус|1996-
Viano|V класа / Vito|Viano|2003-2014
W639|V класа / Vito|W639 (Vito / Viano)|2003-2014
W447|V класа / Vito|W447 (V класа / Vito)|2014-`,
  mini: `
Clubman|||2007-
Cooper|Cooper|Всички Cooper|2001-
F55|Cooper|F55 (5 врати)|2014-2024
F56|Cooper|F56 (3 врати)|2013-2024
Countryman|||2010-
Paceman|||2012-2016
Roadster|||2012-2015`,
  mitsubishi: `
ASX|||2010-
Carisma|||1995-2004
Challenger|||1996-2015
Colt|||1962-
Colt Plus Grandis|Colt|Colt Plus|2004-2012
Eclipse|||1989-
Galant|||1969-2012
Grandis|||2003-2011
Lancer|||1973-2017
Mirage|||1978-
Montero|Pajero / Montero|Montero|1982-2021
Pajero|Pajero / Montero|Pajero|1982-2021
Outlander|||2001-
Sigma|||1990-1996
Space Gear|Space|Space Gear|1994-2007
Space Runner|Space|Space Runner|1991-2002
Space Star|Space|Space Star|1998-
Space Wagon|Space|Space Wagon|1983-2004`,
  nissan: `
Almera|||1995-2018
Altima|||1992-
Armada|||2003-
Bluebird|||1957-2001
Cherry|||1970-1986
Cube|||1998-2019
Dualis|Qashqai|Dualis|2007-2014
Qashqai|Qashqai|Qashqai|2006-
Evalia|||2009-2019
Frontier|Navara / Frontier|Frontier|1997-
Navara|Navara / Frontier|Navara|1997-
King Cab|Navara / Frontier|King Cab|1985-1997
Pick|Navara / Frontier|Pick Up|1985-1997
GTR|||2007-
Interstar|||2002-2010
Juke|||2010-
Kubistar|||2003-2009
Leaf|||2010-
March|Micra|March|1982-
Micra|Micra|Micra|1982-
Maxima|||1981-2023
Murano|||2002-
Note|||2004-
NV400|||2010-2021
Pathfinder|||1985-
Patrol|||1951-
Pixo|||2009-2013
Prairie|||1981-2004
Primastar|||2002-2016
Primera|||1990-2008
Pulsar|||1978-
Quest|||1992-2017
Rogue|X-Trail / Rogue|Rogue|2007-
X-Trail|X-Trail / Rogue|X-Trail|2000-
Serena|||1991-
Skyline|||1957-
Sunny|||1966-
Terrano|||1986-
Tiida|||2004-
Titan|||2003-2024
Trade|||1987-2004
Vanette|||1978-2009
Xterra|||1999-2015`,
  opel: `
Adam|||2012-2019
Astra|Astra|Всички Astra|1991-
Astra F|Astra|Astra F|1991-1998
Astra G|Astra|Astra G|1998-2009
Astra H|Astra|Astra H|2004-2014
Astra J|Astra|Astra J|2009-2015
Corsa|Corsa|Всички Corsa|1982-
Corsa B|Corsa|Corsa B|1993-2000
Corsa C|Corsa|Corsa C|2000-2006
Corsa D|Corsa|Corsa D|2006-2014
Insignia|||2008-
Meriva|Meriva|Всички Meriva|2003-2017
Meriva A|Meriva|Meriva A|2003-2010
Meriva B|Meriva|Meriva B|2010-2017
Omega|Omega|Всички Omega|1986-2003
Omega A|Omega|Omega A|1986-1993
Omega B|Omega|Omega B|1994-2003
Signum|||2003-2008
Speedster|||2000-2005
Tigra|Tigra|Всички Tigra|1994-2009
Tigra A|Tigra|Tigra A|1994-2001
Tigra B|Tigra|Tigra B|2004-2009
Vectra|Vectra|Всички Vectra|1988-2008
Vectra B|Vectra|Vectra B|1995-2002
Vectra C|Vectra|Vectra C|2002-2008
Zafira|Zafira|Всички Zafira|1999-
Zafira A|Zafira|Zafira A|1999-2005
Zafira B|Zafira|Zafira B|2005-2014`,
  peugeot: `
104|||1972-1988
106|||1991-2003
107|||2005-2014
108|||2014-2022
204|||1965-1976
205|||1983-1998
206|206|206|1998-2012
206CC|206|206 CC|2000-2007
206SW|206|206 SW|2002-2007
207|207|207|2006-2014
207CC|207|207 CC|2007-2015
207SW|207|207 SW|2007-2013
208|||2012-
301|||2012-
305|||1977-1989
306|||1993-2002
307|307|307|2001-2008
307CC|307|307 CC|2003-2008
307SW|307|307 SW|2002-2008
308|308|308|2007-
308CC|308|308 CC|2009-2015
308SW|308|308 SW|2008-
309|||1985-1993
404|||1960-1975
405|||1987-1997
406|||1995-2004
407|||2004-2011
408|||2010-
504|||1968-1983
505|||1979-1992
508|508|508|2010-
508SW|508|508 SW|2011-
508 RXH|508|508 RXH|2012-2018
604|||1975-1985
605|||1989-1999
607|||1999-2010
806|||1994-2002
807|||2002-2014
1007|||2004-2009
2008|||2013-
3008|||2009-
4007|||2007-2012
4008|||2012-
5008|||2009-
Bipper|||2008-2017
Boxer|Boxer|Boxer|1994-
Boxer bus|Boxer|Boxer бус|1994-
Expert|Expert / Traveller|Expert|1995-
Traveller|Expert / Traveller|Traveller|2016-
iOn|||2010-2020
Partner|Partner / Rifter|Partner|1996-
Ranch|Partner / Rifter|Ranch|1996-2008
Rifter|Partner / Rifter|Rifter|2018-
RCZ|||2010-2015`,
  porsche: `
911|911|Всички 911|1963-
911 Turbo|911|911 Turbo|1974-
991|911|991|2011-2019
Carrera|911|Carrera|1963-
912|||1965-1969
924|||1976-1988
928|||1977-1995
Boxster|||1996-
Cayenne|||2002-
Cayman|||2005-
Macan|||2014-
Panamera|||2009-
Taycan|||2019-`,
  'range-rover': `
Discovery Sport|||2014-
Evoque|||2011-`,
  renault: `
Alpine|||1955-
Arkana|||2019-
Avantime|||2001-2003
Bulgar|||
Captur|||2013-
Chamade|||1989-1994
Clio|||1990-
Espace|Espace|Espace|1984-
Grand Espace|Espace|Grand Espace|1998-2014
Express|||1985-
Fluence|||2009-2016
Kadjar|||2015-2022
Kangoo|||1997-
Koleos|||2006-
Laguna|||1993-2015
Latitude|||2010-2015
Master|||1980-
Megane|||1995-
Modus|Modus|Modus|2004-2012
Grand Modus|Modus|Grand Modus|2008-2012
Rapid|||1985-1998
Safrane|||1992-2000
Scenic|Scenic|Scenic|1996-
Grand Scenic|Scenic|Grand Scenic|2004-
Symbol|||1999-2021
Talisman|||2015-2022
Trafic|||1980-
Twingo|||1992-
Twizy|||2012-
Wind|||2010-2013
Zoe|||2012-2024`,
  seat: `
Alhambra|||1996-2020
Altea|||2004-2015
Arona|||2017-
Arosa|||1997-2004
Ateca|||2016-
Cordoba|||1993-2009
Exeo|||2008-2013
Ibiza|||1984-
Inca|||1995-2003
Leon|||1999-
Marbella|||1986-1998
Mii|||2011-2021
Tarraco|||2018-
Terra|||1987-1996
Toledo|||1991-2019
Vario|||`,
  skoda: `
Citigo|||2011-2020
Enyaq|||2020-
Fabia|||1999-
Favorit|||1987-1995
Felicia|||1994-2001
Forman|||1991-1995
Kamiq|||2019-
Karoq|||2017-
Kodiaq|||2016-
Octavia|||1996-
Praktik|||2007-2015
Rapid|||2012-2019
Roomster|||2006-2015
Scala|||2019-
Superb|||2001-
Yeti|||2009-2017`,
  smart: `
ForTwo|||1998-
Forfour|||2004-2020
Mc|ForTwo|MC01|1998-2007
Micro|ForTwo|Micro|
Roadster|||2003-2005`,
  subaru: `
Baja|||2002-2006
BRZ|||2012-
Forester|||1997-
Impreza|Impreza|Impreza|1992-
Impreza Anesis|Impreza|Impreza Anesis|2010-2011
Impreza B3|Impreza|Impreza B3|
XV & Crosstrek|Impreza|XV / Crosstrek|2011-
Justy|||1984-2011
Legacy|Legacy|Legacy|1989-
Liberty|Legacy|Liberty|1989-
Levorg|||2014-
Libero|||1983-1998
Outback|||1994-
Solterra|||2022-
Trezia|||2010-2016
Vivio|||1992-1998`,
  suzuki: `
Alto|||1979-
Baleno|||1995-
Cappuccino|||1991-1997
Celerio|||2008-
Equator|||2009-2012
Grand Vitara|Vitara|Grand Vitara|1998-2015
Vitara|Vitara|Vitara|1988-
Ignis|||2000-
Jimny|||1970-
Kizashi|||2009-2016
Liana|||2001-2007
Maruti|||
Splash|||2008-2015
Swace|||2020-
Swift|||1983-`,
  toyota: `
Altezza|||1998-2005
Aristo|||1991-2004
Aurion|||2006-2017
Auris|||2006-2018
Avalon|||1994-2022
Avensis|||1997-2018
Aygo|||2005-
C-HR|||2016-
Camry|Camry|Camry|1982-
Camry Solara|Camry|Camry Solara|1998-2008
Solara|Camry|Solara|1998-2008
Carina|||1970-2001
Celica|||1970-2006
Celsior|||1989-2006
Corolla|Corolla|Corolla|1966-
Corolla Verso|Corolla|Corolla Verso|2001-2009
Crown|||1955-
Echo|Yaris|Echo|1999-2005
Vitz & Echo|Yaris|Vitz / Echo|1999-
Yaris|Yaris|Yaris|1999-
Harrier|RAV4 / Harrier|Harrier|1997-
Rav4|RAV4 / Harrier|RAV4|1994-
Hiace|||1967-
Highlander|Highlander|Highlander|2000-
Kluger|Highlander|Kluger|2000-2007
Hilux|||1968-
Ipsum|||1996-2009
Land Cruiser|||1951-
Paseo|||1991-1999
Picnic|||1996-2001
Previa|||1990-2019
Prius|Prius|Prius|1997-
Prius C|Prius|Prius C|2011-2021
Proace|||2013-
Scion|||2003-2016
Sequoia|||2000-
Sienna|||1997-
Soarer|||1981-2005
SportsVan|||
Starlet|||1973-1999
Supra|||1978-
Tacoma|||1995-
Tercel|||1978-1999
Tundra|||1999-
Urban Cruiser|||2008-
Vanguard|||2005-2013
Venza|||2008-
Verso|||2009-2018
Windom|||1991-2006`,
  volkswagen: `
Amarok|||2010-
Arteon|||2017-
Atlas|Atlas / Teramont|Atlas|2017-
Teramont|Atlas / Teramont|Teramont|2017-
Beetle|Beetle|Beetle|2011-2019
New Beetle|Beetle|New Beetle|1997-2011
Bora|Jetta|Bora|1998-2005
Jetta|Jetta|Jetta|1979-
Sagitar|Jetta|Sagitar|2006-
Vento|Jetta|Vento|1992-1998
Buggy|||
Caddy|||1979-
Caravelle|Transporter|Caravelle|1990-
Multivan|Transporter|Multivan|1985-
Transporter|Transporter|Transporter|1950-
CC|Passat|CC|2012-2017
Passat CC|Passat|Passat CC|2008-2012
Passat|Passat|Всички Passat|1973-
Passat B5|Passat|B5|1996-2000
Passat B5.5|Passat|B5.5 (фейслифт)|2000-2005
Passat B6|Passat|B6|2005-2010
Passat B7|Passat|B7|2010-2015
Passat B8|Passat|B8|2014-
Magotan|Passat|Magotan|2007-
Corrado|||1988-1995
Country|||
Crafter|||2006-
EOS|||2006-2015
Estate|||
Fox|||2003-2011
Golf|Golf|Всички Golf|1974-
Golf 3|Golf|Golf 3 (Mk3)|1991-1999
Golf 4|Golf|Golf 4 (Mk4)|1997-2006
Golf 5|Golf|Golf 5 (Mk5)|2003-2009
Golf 6|Golf|Golf 6 (Mk6)|2008-2013
Golf 7|Golf|Golf 7 (Mk7)|2012-2020
Golf GTI|Golf|Golf GTI|1976-
Golf Plus|Golf|Golf Plus|2004-2014
Lupo|||1998-2005
Phaeton|Phaeton|Phaeton|2002-2016
Phideon|Phaeton|Phideon|2016-
Polo|||1975-
Santana|||1981-
Saveiro|||1982-
Scirocco|||1974-2017
Sharan|||1995-2022
T-Roc|||2017-
Taigo|||2021-
Tiguan|||2007-
Touareg|Touareg|Всички Touareg|2002-
Touareg 7L|Touareg|7L|2002-2010
Touran|||2003-`,
  volvo: `
Amazon|||1956-1970
C30|||2006-2013
C70|||1996-2013
S40|||1995-2012
S60|||2000-
S70|||1996-2000
S80|||1998-2016
S90|||1996-
V40|||1995-2019
V50|||2004-2012
V60|||2010-
V70|||1996-2016
V90|||1996-
XC40|||2017-
XC60|||2008-
XC70|||2000-2016
XC90|||2002-`,
}

export type ModelInfo = { family: string; label: string; years: string }

let parsed: Record<string, Record<string, ModelInfo>> | null = null
function table() {
  if (parsed) return parsed
  parsed = {}
  for (const [make, block] of Object.entries(RAW)) {
    const m: Record<string, ModelInfo> = {}
    for (const line of block.split('\n')) {
      if (!line.trim()) continue
      const [name, family, label, years] = line.split('|')
      m[name] = { family: family || name, label: label || name, years: fmtYears(years ?? '') }
    }
    parsed[make] = m
  }
  return parsed
}

function fmtYears(y: string) {
  if (!y) return ''
  const [from, to] = y.split('-')
  return to ? `${from} – ${to}` : `от ${from}`
}

export function modelInfo(makeSlug: string, name: string): ModelInfo {
  return table()[makeSlug]?.[name] ?? { family: name, label: name, years: '' }
}
