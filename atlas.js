/* The world atlas: 193 UN members, 2 observer states (Palestine, Vatican City), plus Kosovo and Taiwan, whose status is disputed.
   One country per line: name | capital | First World War | Second World War | history
   A * after a capital leaves it out of the quiz because the answer is disputed or has more than one part.
   War codes: A Allied, C Central Powers, X Axis, N neutral, L joined the Allies late (1945),
   r:X under X rule, p:X part of X, o:X occupied by X, g colony taken from Germany, y part of occupied Yugoslavia. Anything else is shown as written. */
const ATLAS = {
Africa: `Algeria|Algiers|r:French|r:French|Ottoman, then French from 1830. Won independence in 1962 after a brutal eight-year war.
Angola|Luanda|r:Portuguese|r:Portuguese|Home of the Kongo and Ndongo kingdoms. Independent in 1975, then at civil war until 2002.
Benin|Porto-Novo|r:French|r:French|Seat of the powerful kingdom of Dahomey. Independent in 1960.
Botswana|Gaborone|r:British|r:British|Tswana chiefs sought British protection in 1885. Independent in 1966 and a stable democracy since.
Burkina Faso|Ouagadougou|r:French|r:French|Heartland of the Mossi kingdoms. Independent in 1960 as Upper Volta, renamed in 1984.
Burundi|Gitega|g|r:Belgian|An old kingdom under German, then Belgian rule. Independent in 1962, with civil war from 1993 to 2005.
Cabo Verde|Praia|r:Portuguese|r:Portuguese|Empty islands settled by the Portuguese in the 1400s, and a hub of the slave trade. Independent in 1975.
Cameroon|Yaoundé|g|r:French and British|A German colony split between France and Britain. Independent in 1960, reunited in 1961.
Central African Republic|Bangui|r:French|r:French|Independent in 1960. Has suffered repeated coups and civil conflict.
Chad|N'Djamena|r:French|The first French African colony to rally to the Free French, in 1940|Home of the old Kanem-Bornu empire. Independent in 1960.
Comoros|Moroni|r:French|r:French|Island sultanates on the Indian Ocean trade routes. Independent in 1975.
Congo (Democratic Republic)|Kinshasa|r:Belgian|r:Belgian|Brutally exploited by Belgium's King Leopold II. Independent in 1960. Wars since 1996 have cost millions of lives.
Congo (Republic)|Brazzaville|r:French|Under French rule. Brazzaville was the capital of Free France in Africa|Part of the old Kongo kingdom's lands. Independent in 1960.
Côte d'Ivoire|Yamoussoukro|r:French|r:French|Independent in 1960. Grew rich on cocoa, then had civil wars in the 2000s.
Djibouti|Djibouti|r:French|r:French|A French port at the mouth of the Red Sea. Independent in 1977.
Egypt|Cairo|A British protectorate and a major Allied base|Officially neutral until 1945, but a key battleground at El Alamein|United around 3100 BCE and ruled by pharaohs for 3,000 years. Independent from Britain in 1922, a republic since 1953.
Equatorial Guinea|Malabo*|r:Spanish|r:Spanish|Spain's only colony south of the Sahara. Independent in 1968. Ciudad de la Paz has been built as a new capital.
Eritrea|Asmara|r:Italian|Under Italian rule until British forces took it in 1941|Joined to Ethiopia in 1952. Won independence in 1993 after a 30-year war.
Eswatini|Mbabane*|r:British|r:British|A Swazi kingdom since the 1700s. Independent in 1968, renamed from Swaziland in 2018. Lobamba is its second capital.
Ethiopia|Addis Ababa|N|Occupied by Italy from 1936, freed in 1941|One of the oldest Christian states. Defeated Italy at Adwa in 1896 and avoided colonisation.
Gabon|Libreville|r:French|r:French|Independent in 1960. One family held the presidency from 1967 until a coup in 2023.
Gambia|Banjul|r:British|r:British|A narrow strip along its river, long tied to the Atlantic slave trade. Independent in 1965.
Ghana|Accra|r:British|r:British|Land of the Asante empire, famous for its gold. In 1957, one of the first colonies south of the Sahara to win freedom.
Guinea|Conakry|r:French|r:French|Chose immediate independence from France in 1958, alone among its African colonies.
Guinea-Bissau|Bissau|r:Portuguese|r:Portuguese|Declared independence in 1973 after a long guerrilla war, recognised in 1974.
Kenya|Nairobi|r:British|r:British|Swahili ports traded here for centuries. The Mau Mau uprising came before independence in 1963.
Lesotho|Maseru|r:British|r:British|A mountain kingdom founded by Moshoeshoe I in the 1820s. Independent in 1966 and surrounded by South Africa.
Liberia|Monrovia|Neutral, then joined the Allies in 1917|An Allied supply base that declared war in 1944|Founded by freed Black Americans, independent since 1847. Civil wars ended in 2003.
Libya|Tripoli|r:Italian|Under Italian rule and a major battleground|Greek, Roman and Ottoman before Italy came in 1911. Independent in 1951. Gaddafi ruled from 1969 to 2011.
Madagascar|Antananarivo|r:French|Under French rule, taken by British forces in 1942|First settled by people from South-East Asia. A unified kingdom, then French. Independent in 1960.
Malawi|Lilongwe|r:British|r:British|Formerly Nyasaland. Independent in 1964 and democratic since 1994.
Mali|Bamako|r:French|r:French|Centre of the great Mali Empire, whose ruler Mansa Musa was famed for his gold. Independent in 1960.
Mauritania|Nouakchott|r:French|r:French|A crossroads of Berber, Arab and West African peoples. Independent in 1960.
Mauritius|Port Louis|r:British|r:British|Home of the dodo. Held by the Dutch, French and British. Independent in 1968.
Morocco|Rabat|Divided between French and Spanish protectorates|Under French and Spanish rule. Allied landings came in 1942|Independent dynasties ruled from the 700s. Freed from French and Spanish control in 1956.
Mozambique|Maputo|r:Portuguese|r:Portuguese|Independent in 1975 after a ten-year war, then in civil war until 1992.
Namibia|Windhoek|g|r:South African|Germany committed genocide against the Herero and Nama here from 1904 to 1908. Independent from South Africa in 1990.
Niger|Niamey|r:French|r:French|Crossed by old Saharan trade routes. Independent in 1960.
Nigeria|Abuja|r:British|r:British|Home of the Nok, Benin and Oyo cultures. Independent in 1960, with civil war from 1967 to 1970. Africa's most populous country.
Rwanda|Kigali|g|r:Belgian|Independent in 1962. In 1994 around 800,000 people, mostly Tutsi, were murdered in a genocide.
São Tomé and Príncipe|São Tomé|r:Portuguese|r:Portuguese|Islands turned into slave plantations by Portugal. Independent in 1975.
Senegal|Dakar|r:French|r:French|Gorée Island recalls the slave trade. Independent in 1960 and among Africa's steadier democracies.
Seychelles|Victoria|r:British|r:British|Uninhabited until the French settled in the 1770s. Independent in 1976.
Sierra Leone|Freetown|r:British|r:British|Freetown was founded for freed slaves in 1792. Independent in 1961, with civil war from 1991 to 2002.
Somalia|Mogadishu|Divided between Italian and British rule|Divided between Italian and British rule, and fought over|Old trading ports and sultanates. United and independent in 1960. The state collapsed in 1991 and is being rebuilt.
South Africa|Pretoria*|Allied, as a British dominion|Allied, as a British dominion|Apartheid enforced racial separation from 1948 until the early 1990s. Mandela was elected in 1994. It has three capitals: Pretoria, Cape Town and Bloemfontein.
South Sudan|Juba|r:British and Egyptian|r:British and Egyptian|Split from Sudan in 2011 to become the world's newest UN member, then fell into civil war.
Sudan|Khartoum|r:British and Egyptian|r:British and Egyptian|Land of ancient Kush, whose kings once ruled Egypt. Independent in 1956. A new civil war began in 2023.
Tanzania|Dodoma|g|r:British|Tanganyika and Zanzibar united in 1964. Some of the oldest human traces were found at Olduvai Gorge.
Togo|Lomé|g|r:French|A German colony split between Britain and France. The French part became independent in 1960.
Tunisia|Tunis|r:French|Under French rule and a battleground in 1942 and 1943|Site of Carthage, Rome's great rival. Independent in 1956. The Arab Spring began here in 2010.
Uganda|Kampala|r:British|r:British|Built around the kingdom of Buganda. Independent in 1962. Idi Amin's dictatorship lasted from 1971 to 1979.
Zambia|Lusaka|r:British|r:British|Formerly Northern Rhodesia, rich in copper. Independent in 1964.
Zimbabwe|Harare|r:British|r:British|Named after the medieval stone city of Great Zimbabwe. White minority rule ended in 1980.`,
Americas: `Antigua and Barbuda|St John's|r:British|r:British|A sugar colony worked by enslaved Africans. Independent in 1981.
Argentina|Buenos Aires|N|L|Broke from Spain in 1816. A military dictatorship from 1976 to 1983 killed thousands.
Bahamas|Nassau|r:British|r:British|Columbus first reached the Americas here in 1492. Independent in 1973.
Barbados|Bridgetown|r:British|r:British|An early English sugar colony. Independent in 1966 and a republic since 2021.
Belize|Belmopan|r:British|r:British|Once part of the Maya world, then British Honduras. Independent in 1981.
Bolivia|Sucre*|N|A|Part of the Inca Empire, and later a source of Spanish silver. Independent in 1825. The government sits in La Paz.
Brazil|Brasília|A|A|A Portuguese colony, then an empire from 1822 and a republic from 1889. In 1888, the last country in the Americas to end slavery.
Canada|Ottawa|Allied, as a British dominion|A|Home to many Indigenous nations, colonised by France and Britain. A self-governing dominion from 1867.
Chile|Santiago|N|L|Independent from Spain by 1818. Pinochet's dictatorship lasted from 1973 to 1990.
Colombia|Bogotá|N|A|Independent in 1810 to 1819 under Bolívar. A long armed conflict led to a 2016 peace deal with the FARC.
Costa Rica|San José|A|A|Left Spain in 1821. Abolished its army in 1948.
Cuba|Havana|A|A|Freed from Spain in 1898 and then under US influence. Communist-led since Castro's 1959 revolution.
Dominica|Roseau|r:British|r:British|One of the last islands where Kalinago people held out. Independent in 1978.
Dominican Republic|Santo Domingo|Under US occupation|A|Site of the first lasting European city in the Americas. Independent from Haiti in 1844.
Ecuador|Quito|N|L|Part of the Inca Empire, then Spanish. A separate republic since 1830.
El Salvador|San Salvador|N|A|Left Spain in 1821. A civil war from 1980 to 1992 killed about 75,000 people.
Grenada|St George's|r:British|r:British|Independent in 1974. The US invaded in 1983 after a coup.
Guatemala|Guatemala City|A|A|A centre of Maya civilisation. A civil war from 1960 to 1996 killed around 200,000, mostly Maya.
Guyana|Georgetown|r:British|r:British|Dutch, then British. Independent in 1966. Large oil finds are now changing it.
Haiti|Port-au-Prince|Allied, while under US occupation|A|Enslaved people overthrew French rule and founded a free state in 1804, a world first.
Honduras|Tegucigalpa|A|A|Home of the Maya city of Copán. Left Spain in 1821.
Jamaica|Kingston|r:British|r:British|Spanish, then British from 1655. Independent in 1962. Birthplace of reggae.
Mexico|Mexico City|N|A|Home of the Maya and the Aztecs, conquered by Spain in 1521. Independent in 1821, with a great revolution from 1910.
Nicaragua|Managua|A|A|Left Spain in 1821. The Sandinistas toppled the Somoza dictatorship in 1979.
Panama|Panama City|A|A|Split from Colombia in 1903. Its canal opened in 1914 and came under full Panamanian control in 1999.
Paraguay|Asunción|N|L|Independent in 1811. Lost a huge share of its people in the war of 1864 to 1870.
Peru|Lima|N|L|Heart of the Inca Empire, conquered by Spain in the 1530s. Independent in 1821.
Saint Kitts and Nevis|Basseterre|r:British|r:British|One of the first English colonies in the Caribbean. Independent in 1983.
Saint Lucia|Castries|r:British|r:British|Changed hands between France and Britain 14 times. Independent in 1979.
Saint Vincent and the Grenadines|Kingstown|r:British|r:British|The Garifuna long resisted colonisation here. Independent in 1979.
Suriname|Paramaribo|r:Dutch|r:Dutch|A Dutch plantation colony. Independent in 1975.
Trinidad and Tobago|Port of Spain|r:British|r:British|Spanish, then British. Independent in 1962. Birthplace of the steel pan.
United States|Washington, D.C.|Allied from 1917|Allied from December 1941|Declared independence from Britain in 1776. A civil war from 1861 to 1865 ended slavery. A superpower since 1945.
Uruguay|Montevideo|N|L|Created in 1828 between Brazil and Argentina. An early welfare state.
Venezuela|Caracas|N|L|Birthplace of Simón Bolívar. Independent from 1811, a separate state from 1830. Very rich in oil.`,
Asia: `Afghanistan|Kabul|N|N|A crossroads of empires. Fought off Britain and later the Soviet Union. The Taliban returned to power in 2021.
Armenia|Yerevan|p:the Russian Empire|p:the Soviet Union|The first state to adopt Christianity, around 301. The Ottoman Empire's Armenians suffered genocide from 1915. Independent in 1991.
Azerbaijan|Baku|p:the Russian Empire|p:the Soviet Union|An early oil centre. Briefly a republic from 1918 to 1920. Independent again in 1991.
Bahrain|Manama|r:British|r:British|Site of ancient Dilmun, a trading culture. Independent in 1971.
Bangladesh|Dhaka|r:British|r:British|Became East Pakistan in 1947. Won independence in 1971 after a devastating war.
Bhutan|Thimphu|N|N|A Himalayan Buddhist kingdom, never colonised. A constitutional monarchy since 2008.
Brunei|Bandar Seri Begawan|r:British|o:Japan|Once a powerful sultanate ruling much of Borneo. Independent in 1984.
Cambodia|Phnom Penh|r:French|o:Japan|Heart of the Khmer Empire that built Angkor Wat. The Khmer Rouge killed up to 2 million people from 1975 to 1979.
China|Beijing|A|A|Unified in 221 BCE. The last emperor fell in 1912. The People's Republic was founded in 1949 after a civil war.
Cyprus|Nicosia|r:British|r:British|Greek, Roman, Venetian and Ottoman in turn. Independent in 1960, divided since 1974.
Georgia|Tbilisi|p:the Russian Empire|p:the Soviet Union|An ancient Christian kingdom. Stalin was born here. Independent in 1991.
India|New Delhi|Under British rule. Over 1 million served overseas|Under British rule. About 2.5 million volunteered|The Indus cities flourished 4,500 years ago. Won independence in 1947, led by Gandhi and Nehru, as the land was partitioned.
Indonesia|Jakarta|r:Dutch|o:Japan|Home of the Srivijaya and Majapahit empires. Declared independence from the Dutch in 1945. A new capital, Nusantara, is being built.
Iran|Tehran|Neutral, but fought over|Neutral, then occupied by Britain and the USSR in 1941|Persia built the first great world empire around 550 BCE. An Islamic republic since the 1979 revolution.
Iraq|Baghdad|p:the Ottoman Empire|Invaded by Britain in 1941, joined the Allies in 1943|Ancient Mesopotamia, where writing began. Baghdad was the centre of the Abbasid golden age. Independent in 1932.
Israel|Jerusalem*|p:the Ottoman Empire|r:British|Declared in 1948 as a Jewish state, followed by war with its Arab neighbours. Jerusalem's status is disputed, and most embassies are in Tel Aviv.
Japan|Tokyo|A|X|Shoguns ruled until 1868, when rapid modernisation began. Became a pacifist democracy after 1945.
Jordan|Amman|p:the Ottoman Empire|r:British|Home of the Nabataean city of Petra. Independent in 1946.
Kazakhstan|Astana|p:the Russian Empire|p:the Soviet Union|Land of steppe nomads. Lost over a million people to famine in the 1930s. Independent in 1991.
Kuwait|Kuwait City|r:British|r:British|Independent in 1961. Iraq's invasion in 1990 led to the Gulf War.
Kyrgyzstan|Bishkek|p:the Russian Empire|p:the Soviet Union|A mountain country of nomadic tradition. Independent in 1991.
Laos|Vientiane|r:French|o:Japan|Grew from Lan Xang, the kingdom of a million elephants. Heavily bombed during the Vietnam War. Communist since 1975.
Lebanon|Beirut|p:the Ottoman Empire|Under French rule until 1943|Home of the Phoenicians, who spread the alphabet. Independent in 1943, with civil war from 1975 to 1990.
Malaysia|Kuala Lumpur|r:British|o:Japan|Malacca was a great trading sultanate. Malaya became independent in 1957, and Malaysia formed in 1963.
Maldives|Malé|r:British|r:British|A Muslim sultanate from 1153. Independent in 1965.
Mongolia|Ulaanbaatar|N|Fought beside the USSR against Japan|Genghis Khan's homeland. Independent of China since 1921, democratic since 1990.
Myanmar|Naypyidaw|r:British|o:Japan|Home of the temple city of Bagan. Independent in 1948, and mostly under military rule since 1962.
Nepal|Kathmandu|Supported Britain with Gurkha soldiers|Supported Britain with Gurkha soldiers|The Buddha's birthplace. United in 1768, never colonised. A republic since 2008.
North Korea|Pyongyang|r:Japanese|r:Japanese|Korea was divided in 1945. The North invaded the South in 1950, and the war ended in a truce. Ruled by the Kim family.
Oman|Muscat|Under strong British influence|Under strong British influence|Once ran a trading empire reaching Zanzibar. Among the oldest independent Arab states.
Pakistan|Islamabad|r:British|r:British|The Indus city of Mohenjo-daro lies here. Created in 1947 as a homeland for India's Muslims.
Palestine|East Jerusalem*|p:the Ottoman Empire|r:British|A UN observer state, declared in 1988. In 1948 about 700,000 Palestinians fled or were driven out. The administration sits in Ramallah.
Philippines|Manila|r:American|o:Japan|Spanish for over 300 years, then American from 1898. Independent in 1946.
Qatar|Doha|r:British|r:British|Lived from pearls, then from gas. Independent in 1971.
Saudi Arabia|Riyadh|Not yet a state. Arab forces rose against the Ottomans|L|Islam began in Mecca and Medina in the 600s. The modern kingdom was founded in 1932.
Singapore|Singapore|r:British|o:Japan|A British port from 1819. Left Malaysia in 1965 and grew into a wealthy city state.
South Korea|Seoul|r:Japanese|r:Japanese|Shares its history with the North until 1945. Rose from the ruins of war to become rich and, since 1987, democratic.
Sri Lanka|Sri Jayawardenepura Kotte*|r:British|r:British|Home of ancient Buddhist kingdoms. Independent in 1948, with civil war from 1983 to 2009. Colombo is the main city.
Syria|Damascus|p:the Ottoman Empire|r:French|Damascus is one of the oldest cities still lived in. Civil war began in 2011, and Assad's rule ended in 2024.
Taiwan|Taipei|r:Japanese|r:Japanese|Under Japan from 1895 to 1945, then the seat of the Republic of China from 1949. Democratic since the 1990s. Claimed by China.
Tajikistan|Dushanbe|p:the Russian Empire|p:the Soviet Union|Persian-speaking heir of the Samanid state. Independent in 1991, with civil war until 1997.
Thailand|Bangkok|Allied from 1917|Sided with Japan from late 1941|The only country in South-East Asia never colonised by Europeans. Called Siam until 1939.
Timor-Leste|Dili|r:Portuguese|o:Japan|Occupied by Indonesia from 1975 to 1999. Independent in 2002.
Turkey|Ankara|Central Powers, as the Ottoman Empire|L|Heart of the Hittite, Byzantine and Ottoman empires. Atatürk founded the republic in 1923.
Turkmenistan|Ashgabat|p:the Russian Empire|p:the Soviet Union|Merv was a great Silk Road city. Independent in 1991.
United Arab Emirates|Abu Dhabi|r:British|r:British|Seven emirates joined together in 1971 and 1972. Transformed by oil.
Uzbekistan|Tashkent|p:the Russian Empire|p:the Soviet Union|Samarkand was Timur's capital and a jewel of the Silk Road. Independent in 1991.
Vietnam|Hanoi|r:French|o:Japan|Under Chinese rule for 1,000 years, then French. Defeated France in 1954 and was reunited in 1975 after war with the US.
Yemen|Sanaa|North under the Ottomans, south under Britain|North neutral, south under British rule|Land of the Queen of Sheba in legend. North and South united in 1990. Civil war since 2014.`,
Europe: `Albania|Tirana|Neutral, but occupied by several armies|Occupied by Italy in 1939, later by Germany|Independent from the Ottomans in 1912. A closed communist state until 1991.
Andorra|Andorra la Vella|N|N|A tiny state in the Pyrenees. Its joint heads are a Spanish bishop and France's president.
Austria|Vienna|Central Powers, as Austria-Hungary|Annexed by Germany in 1938, fought as part of it|Centre of the Habsburg Empire until 1918. Neutral since 1955.
Belarus|Minsk|p:the Russian Empire|Part of the Soviet Union, occupied by Germany|Lost about a quarter of its people in the Second World War. Independent in 1991.
Belgium|Brussels|Allied, and mostly occupied by Germany|Allied, occupied by Germany from 1940|Split from the Netherlands in 1830. Host to the main EU institutions.
Bosnia and Herzegovina|Sarajevo|p:Austria-Hungary|y|The 1914 assassination happened here. Independent in 1992, followed by a war that included genocide at Srebrenica.
Bulgaria|Sofia|C|Axis until 1944|A medieval empire that spread the Cyrillic alphabet. Free of the Ottomans from 1878, communist until 1989.
Croatia|Zagreb|p:Austria-Hungary|An Axis puppet state, with strong Partisan resistance|A medieval kingdom, then under Hungary and the Habsburgs. Independent from Yugoslavia in 1991.
Czechia|Prague|p:Austria-Hungary|o:Germany|The old kingdom of Bohemia. Part of Czechoslovakia from 1918, separate since 1993.
Denmark|Copenhagen|N|o:Germany|A Viking homeland and one of the world's oldest monarchies.
Estonia|Tallinn|p:the Russian Empire|Occupied by the USSR, then Germany, then the USSR|Independent in 1918 and again in 1991, after the Singing Revolution.
Finland|Helsinki|p:the Russian Empire|Fought the USSR, partly alongside Germany|Swedish, then Russian. Independent in 1917. Joined NATO in 2023.
France|Paris|A|Allied, occupied by Germany from 1940 to 1944|From Roman Gaul to the Franks, to the Revolution of 1789. Now in its Fifth Republic.
Germany|Berlin|C|X|United in 1871. The Nazis ruled from 1933 to 1945. Divided from 1949 and reunited in 1990.
Greece|Athens|Allied from 1917|Allied, occupied by the Axis from 1941|Birthplace of democracy and the Olympics. Independent from the Ottomans in 1830.
Hungary|Budapest|Central Powers, as Austria-Hungary|X|Founded by Magyars around 895. Lost two thirds of its land in 1920. Its 1956 uprising was crushed by Soviet troops.
Iceland|Reykjavik|Neutral, linked to Denmark|Neutral, but occupied by Britain and then the US|Settled by Vikings around 870. Its Althing, from 930, is among the oldest parliaments. A republic since 1944.
Ireland|Dublin|Part of the United Kingdom|N|Colonised by England over centuries. The Great Famine killed about a million people. Most of the island left the UK in 1922.
Italy|Rome|Allied from 1915|Axis until 1943, then joined the Allies|Seat of the Roman Empire and the Renaissance. United in 1861 and a republic since 1946.
Kosovo|Pristina|p:Serbia|y|War in 1998 and 1999 ended with NATO bombing. Declared independence from Serbia in 2008. Recognised by about half of UN members.
Latvia|Riga|p:the Russian Empire|Occupied by the USSR, then Germany, then the USSR|Riga was a rich Hanseatic port. Independent in 1918 and again in 1991.
Liechtenstein|Vaduz|N|N|A tiny principality founded in 1719. It abolished its army in 1868.
Lithuania|Vilnius|p:the Russian Empire|Occupied by the USSR, then Germany, then the USSR|Once among Europe's largest states, joined with Poland. In 1990, the first Soviet republic to declare independence.
Luxembourg|Luxembourg|o:Germany|o:Germany|The world's only grand duchy, and a founder of the EU.
Malta|Valletta|r:British|Under British rule and heavily bombed|Its temples are older than the pyramids. Once ruled by the Knights of St John. Independent in 1964.
Moldova|Chișinău|p:the Russian Empire|Part of the USSR, under Romanian occupation from 1941 to 1944|Long contested between Romania and Russia. Independent in 1991.
Monaco|Monaco|N|Neutral, then occupied by Italy and Germany|Ruled by the Grimaldi family since 1297. Smaller than New York's Central Park.
Montenegro|Podgorica|A|y|Kept much of its freedom from the Ottomans. Independent again in 2006.
Netherlands|Amsterdam|N|o:Germany|Broke from Spain and became a great trading power in the 1600s. The government sits in The Hague.
North Macedonia|Skopje|p:Serbia|y|Independent from Yugoslavia in 1991. Changed its name in 2019 to settle a dispute with Greece.
Norway|Oslo|N|o:Germany|A Viking homeland, later joined to Denmark and Sweden. Independent in 1905.
Poland|Warsaw|Divided among Russia, Germany and Austria-Hungary|Allied, occupied by Germany and the USSR|Wiped off the map from 1795 to 1918. The Solidarity movement helped to end communism in 1989.
Portugal|Lisbon|Allied from 1916|N|Led Europe's age of exploration. The peaceful Carnation Revolution ended a dictatorship in 1974.
Romania|Bucharest|Allied from 1916|Axis until 1944, then joined the Allies|Named after Rome, which conquered ancient Dacia. Ceaușescu was overthrown in 1989.
Russia|Moscow|Allied until the revolutions of 1917|Allied from 1941, as the Soviet Union|Grew from medieval Rus and Moscow into a vast empire. Centre of the Soviet Union from 1922 to 1991.
San Marino|San Marino|N|N|Says it was founded in 301, which would make it the world's oldest republic.
Serbia|Belgrade|A|y|Austria-Hungary's attack on Serbia opened the First World War. The core of Yugoslavia, separate since 2006.
Slovakia|Bratislava|p:Austria-Hungary|An Axis client state, with an uprising in 1944|Under Hungary for almost 1,000 years. Part of Czechoslovakia until the peaceful split of 1993.
Slovenia|Ljubljana|p:Austria-Hungary|y|Long under the Habsburgs. Independent in 1991 after a ten-day war.
Spain|Madrid|N|N|Part of the Muslim world for centuries, then a global empire. A civil war from 1936 to 1939 led to Franco's dictatorship, until 1975.
Sweden|Stockholm|N|N|A great power in the 1600s. Has fought no war since 1814. Joined NATO in 2024.
Switzerland|Bern|N|N|Traces its founding to 1291. Its neutrality was recognised in 1815.
Ukraine|Kyiv|Divided between Russia and Austria-Hungary|Part of the USSR, occupied by Germany|Kyiv was the centre of medieval Rus. Millions starved in the Holodomor of 1932 to 1933. Independent in 1991, invaded by Russia in 2022.
United Kingdom|London|A|A|England and Scotland united in 1707. Led the Industrial Revolution and built the largest empire in history.
Vatican City|Vatican City|Not yet a state|N|The smallest country in the world, created in 1929 as the seat of the Pope.`,
Oceania: `Australia|Canberra|Allied, as a British dominion|A|Aboriginal peoples have lived here for at least 50,000 years. Britain set up a prison colony in 1788. A federation since 1901.
Fiji|Suva|r:British|r:British|Settled about 3,000 years ago. Independent in 1970, with several coups since 1987.
Kiribati|Tarawa|r:British|Under British rule, partly occupied by Japan|The former Gilbert Islands. Independent in 1979. Very exposed to rising seas.
Marshall Islands|Majuro|g|r:Japanese|The US tested 67 nuclear weapons here from 1946 to 1958. Self-governing since 1979, independent since 1986.
Micronesia|Palikir|g|r:Japanese|Nan Madol is a ruined city built on a reef. Independent since 1986.
Nauru|Yaren*|g|o:Japan|Mined almost bare for phosphate. Independent in 1968. It has no official capital, and the government sits in Yaren.
New Zealand|Wellington|Allied, as a British dominion|A|Settled by Māori around 1300. The Treaty of Waitangi was signed in 1840. In 1893, the first country where women won the vote.
Palau|Ngerulmud|g|r:Japanese|Spanish, German, Japanese and then US-run. Independent in 1994.
Papua New Guinea|Port Moresby|Divided between Australian and German rule|Under Australian rule and a major battleground|People farmed here about 9,000 years ago. Home to over 800 languages. Independent in 1975.
Samoa|Apia|g|r:New Zealand|A centre of Polynesian settlement. In 1962, the first Pacific island nation to become independent.
Solomon Islands|Honiara|r:British|Under British rule. The Battle of Guadalcanal was fought here|Settled around 30,000 years ago. Independent in 1978.
Tonga|Nuku'alofa|Under British protection|Under British protection, and declared war on the Axis|A Polynesian kingdom that was never fully colonised. Independent in 1970.
Tuvalu|Funafuti|r:British|Under British rule, used as a US base|The former Ellice Islands. Independent in 1978 and threatened by rising seas.
Vanuatu|Port Vila|r:French and British|r:French and British|Once the New Hebrides, run jointly by France and Britain. Independent in 1980.`
};
const LANDS = Object.entries(ATLAS).flatMap(([region, text]) => text.split("\n").map(line => { const [name, cap, w1, w2, h] = line.split("|"); return { region, name, cap: cap.replace("*", ""), quiz: !cap.endsWith("*") && !name.includes(cap) && !cap.startsWith(name), w1, w2, h }; }));
const warText = code => {
  const [k, x] = code.split(/:(.*)/), side = { A: "Allied", C: "Central Powers", X: "Axis", N: "Neutral", L: "Neutral, then joined the Allies in 1945", g: "A German colony, seized by the Allies", y: "Part of Yugoslavia, occupied by the Axis" };
  return side[code] || (k === "r" ? `Under ${x} rule` : k === "p" ? `Part of ${x}` : k === "o" ? `Occupied by ${x}` : code);
};
if (typeof module !== "undefined") module.exports = { LANDS, warText };
