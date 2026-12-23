// Exhaustive Authoritative Knowledge Base for Brillion
// Guarantees EVERY valid sovereign country, US state, world capital, and chemical element
// is recognized and scored accurately by how niche/obscure it is (1 = obvious Plankton, 100 = Deep Cut).

// Helper: [name, obscurity (1-100), aliases?]
function e(name, obscurity, aliases = []) {
  return { name, obscurity, aliases };
}

// ============================================================================
// ALL 197 SOVEREIGN COUNTRIES (UN members + Vatican, Palestine, Taiwan, Kosovo)
// ============================================================================
export const COUNTRIES = [
  e('Afghanistan', 48), e('Albania', 62), e('Algeria', 52), e('Andorra', 78), e('Angola', 64),
  e('Antigua and Barbuda', 86, ['Antigua']), e('Argentina', 18), e('Armenia', 65), e('Australia', 8),
  e('Austria', 34), e('Azerbaijan', 72), e('Bahamas', 42, ['The Bahamas']), e('Bahrain', 76),
  e('Bangladesh', 44), e('Barbados', 66), e('Belarus', 64), e('Belgium', 30), e('Belize', 73),
  e('Benin', 82), e('Bhutan', 78), e('Bolivia', 54), e('Bosnia and Herzegovina', 69, ['Bosnia']),
  e('Botswana', 76), e('Brazil', 6), e('Brunei', 85, ['Brunei Darussalam']), e('Bulgaria', 55),
  e('Burkina Faso', 84), e('Burundi', 88), e('Cabo Verde', 87, ['Cape Verde']), e('Cambodia', 49),
  e('Cameroon', 63), e('Canada', 5), e('Central African Republic', 82, ['CAR']), e('Chad', 71),
  e('Chile', 32), e('China', 4), e('Colombia', 28), e('Comoros', 95),
  e('Congo', 65, ['Republic of the Congo']), e('Costa Rica', 40), e('Croatia', 44), e('Cuba', 24),
  e('Cyprus', 67), e('Czechia', 56, ['Czech Republic']),
  e('Democratic Republic of the Congo', 68, ['DRC', 'DR Congo']), e('Denmark', 30), e('Djibouti', 86),
  e('Dominica', 91), e('Dominican Republic', 45), e('Ecuador', 51), e('Egypt', 15), e('El Salvador', 61),
  e('Equatorial Guinea', 89), e('Eritrea', 85), e('Estonia', 68), e('Eswatini', 93, ['Swaziland']),
  e('Ethiopia', 47), e('Fiji', 53), e('Finland', 34), e('France', 6), e('Gabon', 81),
  e('Gambia', 83, ['The Gambia']), e('Georgia', 57), e('Germany', 7), e('Ghana', 56), e('Greece', 22),
  e('Grenada', 80), e('Guatemala', 52), e('Guinea', 75), e('Guinea-Bissau', 90), e('Guyana', 79),
  e('Haiti', 49), e('Honduras', 58), e('Hungary', 42), e('Iceland', 36), e('India', 7),
  e('Indonesia', 28), e('Iran', 28), e('Iraq', 32), e('Ireland', 24), e('Israel', 28), e('Italy', 9),
  e('Ivory Coast', 66, ["Cote d'Ivoire", 'Cote dIvoire']), e('Jamaica', 34), e('Japan', 6), e('Jordan', 50),
  e('Kazakhstan', 66), e('Kenya', 40), e('Kiribati', 96), e('Kosovo', 72), e('Kuwait', 60),
  e('Kyrgyzstan', 84), e('Laos', 70), e('Latvia', 69), e('Lebanon', 53), e('Lesotho', 92),
  e('Liberia', 74), e('Libya', 58), e('Liechtenstein', 79), e('Lithuania', 67), e('Luxembourg', 62),
  e('Madagascar', 48), e('Malawi', 83), e('Malaysia', 40), e('Maldives', 63), e('Mali', 72),
  e('Malta', 68), e('Marshall Islands', 88), e('Mauritania', 86), e('Mauritius', 78), e('Mexico', 6),
  e('Micronesia', 87, ['Federated States of Micronesia']), e('Moldova', 77), e('Monaco', 64),
  e('Mongolia', 59), e('Montenegro', 73), e('Morocco', 38), e('Mozambique', 75), e('Myanmar', 61, ['Burma']),
  e('Namibia', 76), e('Nauru', 97), e('Nepal', 46), e('Netherlands', 25, ['Holland']),
  e('New Zealand', 22), e('Nicaragua', 60), e('Niger', 71), e('Nigeria', 34), e('North Korea', 32),
  e('North Macedonia', 74, ['Macedonia']), e('Norway', 28), e('Oman', 69), e('Pakistan', 30),
  e('Palau', 94), e('Palestine', 46), e('Panama', 47), e('Papua New Guinea', 72), e('Paraguay', 64),
  e('Peru', 26), e('Philippines', 30), e('Poland', 26), e('Portugal', 25), e('Qatar', 51),
  e('Romania', 48), e('Russia', 5), e('Rwanda', 68), e('Saint Kitts and Nevis', 90, ['St Kitts']),
  e('Saint Lucia', 82, ['St Lucia']), e('Saint Vincent and the Grenadines', 93, ['St Vincent']),
  e('Samoa', 77), e('San Marino', 76), e('Sao Tome and Principe', 98, ['Sao Tome']), e('Saudi Arabia', 28),
  e('Senegal', 62), e('Serbia', 58), e('Seychelles', 83), e('Sierra Leone', 74), e('Singapore', 32),
  e('Slovakia', 59), e('Slovenia', 63), e('Solomon Islands', 85), e('Somalia', 61), e('South Africa', 24),
  e('South Korea', 20), e('South Sudan', 73), e('Spain', 10), e('Sri Lanka', 54), e('Sudan', 57),
  e('Suriname', 87), e('Sweden', 22), e('Switzerland', 19), e('Syria', 45), e('Taiwan', 36),
  e('Tajikistan', 85), e('Tanzania', 60), e('Thailand', 24), e('Timor-Leste', 91, ['East Timor']),
  e('Togo', 84), e('Tonga', 86), e('Trinidad and Tobago', 71), e('Tunisia', 62), e('Turkey', 20, ['Turkiye']),
  e('Turkmenistan', 82), e('Tuvalu', 96), e('Uganda', 61), e('Ukraine', 24),
  e('United Arab Emirates', 48, ['UAE']), e('United Kingdom', 9, ['UK', 'Britain']),
  e('United States', 3, ['USA', 'United States of America', 'America']), e('Uruguay', 55),
  e('Uzbekistan', 74), e('Vanuatu', 92), e('Vatican City', 58, ['Vatican']), e('Venezuela', 40),
  e('Vietnam', 26), e('Yemen', 63), e('Zambia', 70), e('Zimbabwe', 62)
];

// ============================================================================
// ALL 50 US STATES
// ============================================================================
export const US_STATES = [
  e('Alabama', 42, ['AL']), e('Alaska', 28, ['AK']), e('Arizona', 26, ['AZ']), e('Arkansas', 58, ['AR']),
  e('California', 5, ['CA']), e('Colorado', 24, ['CO']), e('Connecticut', 54, ['CT']), e('Delaware', 76, ['DE']),
  e('Florida', 7, ['FL']), e('Georgia', 22, ['GA']), e('Hawaii', 18, ['HI']), e('Idaho', 60, ['ID']),
  e('Illinois', 25, ['IL']), e('Indiana', 44, ['IN']), e('Iowa', 56, ['IA']), e('Kansas', 48, ['KS']),
  e('Kentucky', 45, ['KY']), e('Louisiana', 36, ['LA']), e('Maine', 50, ['ME']), e('Maryland', 52, ['MD']),
  e('Massachusetts', 34, ['MA']), e('Michigan', 30, ['MI']), e('Minnesota', 40, ['MN']), e('Mississippi', 49, ['MS']),
  e('Missouri', 47, ['MO']), e('Montana', 55, ['MT']), e('Nebraska', 68, ['NE']), e('Nevada', 31, ['NV']),
  e('New Hampshire', 76, ['NH']), e('New Jersey', 27, ['NJ']), e('New Mexico', 51, ['NM']), e('New York', 6, ['NY']),
  e('North Carolina', 32, ['NC']), e('North Dakota', 72, ['ND']), e('Ohio', 23, ['OH']), e('Oklahoma', 53, ['OK']),
  e('Oregon', 33, ['OR']), e('Pennsylvania', 29, ['PA']), e('Rhode Island', 65, ['RI']), e('South Carolina', 41, ['SC']),
  e('South Dakota', 71, ['SD']), e('Tennessee', 35, ['TN']), e('Texas', 4, ['TX']), e('Utah', 46, ['UT']),
  e('Vermont', 66, ['VT']), e('Virginia', 31, ['VA']), e('Washington', 21, ['WA']), e('West Virginia', 64, ['WV']),
  e('Wisconsin', 43, ['WI']), e('Wyoming', 73, ['WY'])
];

// ============================================================================
// ALL WORLD CAPITAL CITIES (~195)
// ============================================================================
export const CAPITALS = [
  e('Kabul', 52), e('Tirana', 74), e('Algiers', 62), e('Andorra la Vella', 86), e('Luanda', 78),
  e("Saint John's", 90, ['St Johns']), e('Buenos Aires', 24), e('Yerevan', 76), e('Canberra', 52),
  e('Vienna', 28), e('Baku', 66), e('Nassau', 64), e('Manama', 84), e('Dhaka', 54), e('Bridgetown', 82),
  e('Minsk', 62), e('Brussels', 34), e('Belmopan', 92), e('Porto-Novo', 94), e('Thimphu', 93),
  e('Sucre', 84), e('La Paz', 64), e('Sarajevo', 68), e('Gaborone', 90), e('Brasilia', 52),
  e('Bandar Seri Begawan', 95), e('Sofia', 60), e('Ouagadougou', 88), e('Gitega', 96), e('Praia', 92),
  e('Phnom Penh', 66), e('Yaounde', 86), e('Ottawa', 36), e('Bangui', 94), e("N'Djamena", 92, ['Ndjamena']),
  e('Santiago', 38), e('Beijing', 12), e('Bogota', 40), e('Moroni', 96), e('Brazzaville', 86),
  e('San Jose', 52), e('Zagreb', 64), e('Havana', 34), e('Nicosia', 76), e('Prague', 30),
  e('Kinshasa', 68), e('Copenhagen', 36), e('Djibouti', 82), e('Roseau', 94), e('Santo Domingo', 68),
  e('Quito', 58), e('Cairo', 20), e('San Salvador', 66), e('Malabo', 94), e('Asmara', 90),
  e('Tallinn', 69), e('Mbabane', 97), e('Addis Ababa', 62), e('Suva', 88), e('Helsinki', 44),
  e('Paris', 4), e('Libreville', 90), e('Banjul', 93), e('Tbilisi', 74), e('Berlin', 14),
  e('Accra', 70), e('Athens', 22), e("Saint George's", 92), e('Guatemala City', 60), e('Conakry', 88),
  e('Bissau', 92), e('Georgetown', 76), e('Port-au-Prince', 66), e('Tegucigalpa', 82), e('Budapest', 36),
  e('Reykjavik', 50), e('New Delhi', 22, ['Delhi']), e('Jakarta', 40), e('Tehran', 44), e('Baghdad', 46),
  e('Dublin', 28), e('Jerusalem', 26), e('Rome', 8), e('Yamoussoukro', 94), e('Kingston', 48),
  e('Tokyo', 5), e('Amman', 60), e('Astana', 74, ['Nur-Sultan']), e('Nairobi', 48), e('Tarawa', 97),
  e('Pristina', 82), e('Kuwait City', 64), e('Bishkek', 89), e('Vientiane', 86), e('Riga', 68),
  e('Beirut', 52), e('Maseru', 96), e('Monrovia', 84), e('Tripoli', 64), e('Vaduz', 80),
  e('Vilnius', 72), e('Luxembourg', 58), e('Antananarivo', 84), e('Lilongwe', 92), e('Kuala Lumpur', 42),
  e('Male', 86), e('Bamako', 88), e('Valletta', 79), e('Majuro', 96), e('Nouakchott', 92),
  e('Port Louis', 86), e('Mexico City', 16), e('Palikir', 97), e('Chisinau', 86), e('Monaco', 58),
  e('Ulaanbaatar', 82), e('Podgorica', 86), e('Rabat', 68), e('Maputo', 86), e('Naypyidaw', 88),
  e('Windhoek', 85), e('Yaren', 98), e('Kathmandu', 56), e('Amsterdam', 18), e('Wellington', 54),
  e('Managua', 76), e('Niamey', 90), e('Abuja', 76), e('Pyongyang', 44), e('Skopje', 80),
  e('Oslo', 38), e('Muscat', 72), e('Islamabad', 52), e('Ngerulmud', 99), e('Panama City', 48),
  e('Port Moresby', 84), e('Asuncion', 82), e('Lima', 36), e('Manila', 36), e('Warsaw', 36),
  e('Lisbon', 30), e('Doha', 50), e('Bucharest', 58), e('Moscow', 16), e('Kigali', 80),
  e('Basseterre', 95), e('Castries', 94), e('Kingstown', 93), e('Apia', 93), e('San Marino', 76),
  e('Sao Tome', 96), e('Riyadh', 42), e('Dakar', 70), e('Belgrade', 60), e('Victoria', 82),
  e('Freetown', 84), e('Singapore', 18), e('Bratislava', 70), e('Ljubljana', 74), e('Honiara', 95),
  e('Mogadishu', 72), e('Pretoria', 56), e('Cape Town', 34), e('Seoul', 16), e('Juba', 92),
  e('Madrid', 16), e('Colombo', 68), e('Khartoum', 72), e('Paramaribo', 92), e('Stockholm', 32),
  e('Bern', 62), e('Damascus', 58), e('Taipei', 38), e('Dushanbe', 94), e('Dodoma', 92),
  e('Bangkok', 20), e('Dili', 96), e('Lome', 91), e("Nuku'alofa", 97, ['Nukualofa']),
  e('Port of Spain', 84), e('Tunis', 66), e('Ankara', 48), e('Ashgabat', 92), e('Funafuti', 98),
  e('Kampala', 78), e('Kyiv', 34, ['Kiev']), e('Abu Dhabi', 44), e('London', 4),
  e('Washington', 10, ['Washington DC', 'Washington D.C.']), e('Montevideo', 62), e('Tashkent', 77),
  e('Port Vila', 94), e('Vatican City', 54), e('Caracas', 52), e('Hanoi', 46), e("Sana'a", 84, ['Sanaa']),
  e('Lusaka', 84), e('Harare', 79)
];

// ============================================================================
// ALL 118 CHEMICAL ELEMENTS
// ============================================================================
export const ELEMENTS = [
  e('Hydrogen', 5, ['H']), e('Helium', 6, ['He']), e('Lithium', 20, ['Li']), e('Beryllium', 50, ['Be']),
  e('Boron', 35, ['B']), e('Carbon', 4, ['C']), e('Nitrogen', 10, ['N']), e('Oxygen', 3, ['O']),
  e('Fluorine', 28, ['F', 'Flourine']), e('Neon', 16, ['Ne']), e('Sodium', 14, ['Na']), e('Magnesium', 26, ['Mg']),
  e('Aluminum', 15, ['Al', 'Aluminium']), e('Silicon', 20, ['Si']), e('Phosphorus', 32, ['P', 'Phosphorous']),
  e('Sulfur', 24, ['S', 'Sulphur']), e('Chlorine', 19, ['Cl']), e('Argon', 34, ['Ar']),
  e('Potassium', 18, ['K']), e('Calcium', 13, ['Ca']), e('Scandium', 74, ['Sc']), e('Titanium', 21, ['Ti']),
  e('Vanadium', 72, ['V']), e('Chromium', 42, ['Cr']), e('Manganese', 54, ['Mn']), e('Iron', 7, ['Fe']),
  e('Cobalt', 38, ['Co']), e('Nickel', 23, ['Ni']), e('Copper', 12, ['Cu']), e('Zinc', 25, ['Zn']),
  e('Gallium', 58, ['Ga']), e('Germanium', 62, ['Ge']), e('Arsenic', 36, ['As']), e('Selenium', 60, ['Se']),
  e('Bromine', 46, ['Br']), e('Krypton', 33, ['Kr']), e('Rubidium', 68, ['Rb']), e('Strontium', 66, ['Sr']),
  e('Yttrium', 82, ['Y']), e('Zirconium', 64, ['Zr']), e('Niobium', 84, ['Nb']), e('Molybdenum', 78, ['Mo']),
  e('Technetium', 86, ['Tc']), e('Ruthenium', 87, ['Ru']), e('Rhodium', 76, ['Rh']), e('Palladium', 56, ['Pd']),
  e('Silver', 9, ['Ag']), e('Cadmium', 60, ['Cd']), e('Indium', 77, ['In']), e('Tin', 29, ['Sn']),
  e('Antimony', 72, ['Sb']), e('Tellurium', 82, ['Te']), e('Iodine', 31, ['I']), e('Xenon', 44, ['Xe']),
  e('Cesium', 58, ['Cs', 'Caesium']), e('Barium', 52, ['Ba']), e('Lanthanum', 80, ['La']), e('Cerium', 78, ['Ce']),
  e('Praseodymium', 96, ['Pr']), e('Neodymium', 54, ['Nd']), e('Promethium', 89, ['Pm']), e('Samarium', 87, ['Sm']),
  e('Europium', 74, ['Eu']), e('Gadolinium', 88, ['Gd']), e('Terbium', 90, ['Tb']), e('Dysprosium', 93, ['Dy']),
  e('Holmium', 94, ['Ho']), e('Erbium', 91, ['Er']), e('Thulium', 95, ['Tm']), e('Ytterbium', 92, ['Yb']),
  e('Lutetium', 91, ['Lu']), e('Hafnium', 89, ['Hf']), e('Tantalum', 84, ['Ta']), e('Tungsten', 46, ['W', 'Wolfram']),
  e('Rhenium', 87, ['Re']), e('Osmium', 80, ['Os']), e('Iridium', 64, ['Ir']), e('Platinum', 17, ['Pt']),
  e('Gold', 6, ['Au']), e('Mercury', 19, ['Hg']), e('Thallium', 80, ['Tl']), e('Lead', 21, ['Pb']),
  e('Bismuth', 49, ['Bi']), e('Polonium', 62, ['Po']), e('Astatine', 88, ['At']), e('Radon', 48, ['Rn']),
  e('Francium', 54, ['Fr']), e('Radium', 44, ['Ra']), e('Actinium', 83, ['Ac']), e('Thorium', 66, ['Th']),
  e('Protactinium', 95, ['Pa']), e('Uranium', 20, ['U']), e('Neptunium', 70, ['Np']), e('Plutonium', 27, ['Pu']),
  e('Americium', 62, ['Am']), e('Curium', 76, ['Cm']), e('Berkelium', 79, ['Bk']), e('Californium', 59, ['Cf']),
  e('Einsteinium', 56, ['Es']), e('Fermium', 78, ['Fm']), e('Mendelevium', 82, ['Md']), e('Nobelium', 76, ['No']),
  e('Lawrencium', 86, ['Lr']), e('Rutherfordium', 81, ['Rf']), e('Dubnium', 90, ['Db']), e('Seaborgium', 85, ['Sg']),
  e('Bohrium', 87, ['Bh']), e('Hassium', 92, ['Hs']), e('Meitnerium', 93, ['Mt']), e('Darmstadtium', 91, ['Ds']),
  e('Roentgenium', 94, ['Rg']), e('Copernicium', 89, ['Cn']), e('Nihonium', 88, ['Nh']), e('Flerovium', 95, ['Fl']),
  e('Moscovium', 86, ['Mc']), e('Livermorium', 93, ['Lv']), e('Tennessine', 84, ['Ts']), e('Oganesson', 77, ['Og'])
];

export const DOMAINS = {
  country: COUNTRIES,
  us_state: US_STATES,
  capital: CAPITALS,
  element: ELEMENTS
};

// Map obscurity score (1-100) to rarity tier for any valid answer outside the hand-picked brillion/too_clever
export function obscurityToTier(obscurity) {
  if (obscurity >= 75) return 'deep_cut';
  if (obscurity >= 45) return 'rare';
  if (obscurity >= 20) return 'schooler';
  return 'plankton';
}

// Evaluate whether a candidate text satisfies a question's mathematical rule
export function satisfiesRule(text, rule) {
  if (!rule || !text) return false;
  const cleanLower = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const lettersOnly = cleanLower.replace(/[^a-z]/g, '');

  switch (rule.type) {
    case 'exact_len':
      return lettersOnly.length === rule.value;
    case 'max_len':
      return lettersOnly.length <= rule.value;
    case 'min_len_nospace':
      return lettersOnly.length >= rule.value;
    case 'contains_letter':
      return lettersOnly.includes(String(rule.value).toLowerCase());
    case 'starts_with':
      return cleanLower.startsWith(String(rule.value).toLowerCase());
    case 'ends_with':
      return cleanLower.endsWith(String(rule.value).toLowerCase());
    case 'not_ends_with':
      return !cleanLower.endsWith(String(rule.value).toLowerCase());
    case 'ends_with_any':
      return rule.value.some(s => cleanLower.endsWith(String(s).toLowerCase()));
    case 'exact_vowels': {
      const m = lettersOnly.match(/[aeiou]/g);
      return (m ? m.length : 0) === rule.value;
    }
    case 'exact_consonants': {
      const m = lettersOnly.match(/[bcdfghjklmnpqrstvwxyz]/g);
      return (m ? m.length : 0) === rule.value;
    }
    case 'min_vowels': {
      const m = lettersOnly.match(/[aeiou]/g);
      return (m ? m.length : 0) >= rule.value;
    }
    case 'double_letter':
      return /([a-z])\1/.test(lettersOnly);
    case 'contains_two': {
      const [a, b] = String(rule.value).toLowerCase().split(',');
      return lettersOnly.includes(a) && lettersOnly.includes(b);
    }
    case 'no_letter':
      return !lettersOnly.includes(String(rule.value).toLowerCase());
    case 'word_count':
      return cleanLower.split(/\s+/).filter(Boolean).length === rule.value;
    case 'starts_vowel':
      return /^[aeiou]/.test(lettersOnly);
    case 'starts_consonant':
      return /^[bcdfghjklmnpqrstvwxyz]/.test(lettersOnly);
    case 'year_ends_with':
      return String(cleanLower).replace(/\D/g, '').endsWith(String(rule.value));
    case 'year_min':
      return Number(String(cleanLower).replace(/\D/g, '')) >= Number(rule.value);
    case 'year_max':
      return Number(String(cleanLower).replace(/\D/g, '')) <= Number(rule.value);
    case 'starts_and_contains': {
      const [st, ct] = String(rule.value).toLowerCase().split(',');
      return cleanLower.startsWith(st) && lettersOnly.includes(ct);
    }
    case 'contains_word_any': {
      const words = cleanLower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
      const wordSet = new Set(words);
      return rule.value.some(w => {
        const lw = String(w).toLowerCase().trim();
        return lw.includes(' ') ? cleanLower.includes(lw) : wordSet.has(lw);
      });
    }
    case 'starts_with_any':
      return rule.value.some(s => cleanLower.startsWith(String(s).toLowerCase()));
    case 'word_count_min':
      return cleanLower.split(/\s+/).filter(Boolean).length >= Number(rule.value);
    case 'contains_any_letter':
      return rule.value.some(ch => lettersOnly.includes(String(ch).toLowerCase()));
    case 'last_name_starts_with_any': {
      const parts = cleanLower.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      const last = parts[parts.length - 1];
      return rule.value.some(s => last.startsWith(String(s).toLowerCase()));
    }
    case 'first_name_starts_with_any': {
      const parts = cleanLower.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      const first = parts[0];
      return rule.value.some(s => first.startsWith(String(s).toLowerCase()));
    }
    case 'last_name_min_len': {
      const parts = cleanLower.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      return parts[parts.length - 1].length >= Number(rule.value);
    }
    case 'last_name_ends_with_any': {
      const parts = cleanLower.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      const last = parts[parts.length - 1];
      return rule.value.some(s => last.endsWith(String(s).toLowerCase()));
    }
    case 'second_word_starts_with_any': {
      const parts = cleanLower.replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      return rule.value.some(s => parts[1].startsWith(String(s).toLowerCase()));
    }
    default:
      return false;
  }
}
