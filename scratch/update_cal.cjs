const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../src/components/Sections/Section5.tsx');
let content = fs.readFileSync(file, 'utf8');

const idMap = {
  'HEADLINE41': '28',
  'HEADLINE42': '29',
  'HEADLINE43': '30',
  'HEADLINE44': '31',
  'HEADLINE45': '1',
  'HEADLINE46': '<b>2</b>',
  'HEADLINE47': '3',
  'HEADLINE48': '4',
  'HEADLINE49': '5',
  'HEADLINE50': '6',
  'HEADLINE51': '7',
  'HEADLINE52': '8',
  'HEADLINE53': '9',
  'HEADLINE69': '10',
  'HEADLINE70': '11',
  'HEADLINE71': '12',
  'HEADLINE72': '13',
  'HEADLINE73': '14',
  'HEADLINE74': '15',
  'HEADLINE75': '16',
  'HEADLINE62': '17',
  'HEADLINE63': '18',
  'HEADLINE64': '19',
  'HEADLINE65': '20',
  'HEADLINE66': '21',
  'HEADLINE67': '22',
  'HEADLINE68': '23',
  'HEADLINE54': '24',
  'HEADLINE76': '25',
  'HEADLINE77': '26',
  'HEADLINE78': '27',
};

// Replace text inside each ID block
for (const [id, value] of Object.entries(idMap)) {
  const regex = new RegExp(`(<div id="${id}"[^>]*>\\s*<p[^>]*>)[\\s\\S]*?(<\\/p>[\\s\\S]*?<\\/div>)`);
  content = content.replace(regex, `$1\n            ${value}\n            <br />\n          $2`);
}

// Handle the inline div for 31
const newInlineDivs = `
        <div className="ladi-element" style={{ top: '393.795px', left: '245.239px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            28
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '393.795px', left: '290.696px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            29
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '393.795px', left: '336.151px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            30
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '426.747px', left: '63.4147px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            31
            <br />
          </p>{" "}
        </div>`;

const inlineDivRegex = /\{\/\* July has 31 days.*?\*\/\}\s*<div className="ladi-element"[^>]*>[\s\S]*?<\/div>/;
content = content.replace(inlineDivRegex, newInlineDivs.trim());

// Update IMAGE25 position
content = content.replace(
  /<div id="IMAGE25" className="ladi-element" style={{ top: '320\.188px', left: '191\.783px' }}>/,
  `<div id="IMAGE25" className="ladi-element" style={{ top: '259.226px', left: '328.151px' }}>`
);

fs.writeFileSync(file, content);
console.log('Done');
