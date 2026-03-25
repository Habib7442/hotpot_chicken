import fs from 'fs';

const filePath = 'e:/Web Dev/hot-pot-chicken/src/App.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const regex = /(<SectionHeading[^>]*\/>)\s*<\/div>\s*<\/div>/g;

if (regex.test(content)) {
  content = content.replace(regex, '$1\n          </div>');
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('File successfully updated!');
} else {
  console.log('Regex did not match.');
}
