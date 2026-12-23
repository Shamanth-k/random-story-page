import ScrambledText from './ScrambledText';

const STORY_PARAGRAPHS = [
  'Ondu dina Ajji Kajji raatri sumaaru 12 gantege mane horage kuthkondu tea kuditha idlu. Aaga sudden aagi hinde yaaro nadkond hogthiro sound bantu. Avalu hinde tirugi nodidre yaaru irlilla. "Yaaro irbeku" ankond ignore madidlu.',
  'Swalpa time aadmele matte ade sound bantu. Ee sala swalpa joragi. Ajji Kajji dhairya maadi torch hidkondu horage hogi nodidlu. Yaaru kaanlilla. Aadre maneya gate hatra ondu haleya chappali biddittu.',
  'Actually alli twist erodu, adu avala chappali ne... aadre adu beligge inda maneya olagade ittu!',
  'Ajji hedari olage bandu door lock madidlu. Aadre olagade bandaga kitchen alli yaaro vessels move madthiro sound bantu. "Yaaru adu?" anta kelidlu. Yaaru reply madlilla. Avalu kitchen hatra hogi nodidaga gas stove mele ondu tea cup ittu. Tea innu bisi ittu.',
  'Actually alli twist erodu, Ajji tea kudiddu horage alla... kitchen alli yaaro avalige tea maadi kottidru!',
  'Avalu odkondu bedroom ge hogi light on madidlu. Aaga mirror alli avala reflection kaanlilla. Badalige obba muduki avalanna nodi nagtha idlu. Ajji hinde tirugi nodidre yaaru irlilla.',
  'Actually alli twist erodu, mirror olage idda muduki bere yaaru alla... adu Ajji Kajji ne, aadre 20 varsha hale version!',
  'Ajji mirror hatra hogi "Nee yaaru?" anta kelidlu. Mirror olaginda aa muduki helidlu, "Naanu ninna future alla... ninna past!"',
  'Ajji confuse aagi hinde saridlu. Aaga mirror olagina muduki kaiyinda glass mele badiyoke shuru madidlu.',
  'Actually alli twist erodu, mirror olaginda avalu horage baroke try madthirlilla... Ajjina olage eledkolloke try madthidlu!',
  'Aaga sudden aagi current hogutte. Mane full dark. Ondu 2 nimisha aadmele current barutte.',
  'Mirror clean aagittu. Ajji kaanlilla.',
  'Aadre mirror olage obba hudugi nintidlu. Avala face nodi helidlu...',
  '"Finally... nange 20 varsha aaythu ee mirror inda horage baroke!"',
  'Actually alli twist erodu, Ajji Kajji ghost alla... aa mirror olage sikkibiddidda original Ajji na copy!'
];

export default function App() {
  return (
    <main className="story-page">
      {STORY_PARAGRAPHS.map((paragraph, index) => (
        <ScrambledText
          key={index}
          className={index === STORY_PARAGRAPHS.length - 1 ? 'story-twist' : ''}
          effect="scramble"
          radius={100}
          strength={1}
          trail={0.6}
          duration={1.2}
          speed={0.5}
          scrambleChars=".:"
          clickBurst
          intro
        >
          {paragraph}
        </ScrambledText>
      ))}
    </main>
  );
}
