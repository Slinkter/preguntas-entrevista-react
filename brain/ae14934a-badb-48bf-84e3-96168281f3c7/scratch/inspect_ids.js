const indexData = require('/Users/ljcr/Documents/GitHub/preguntas-entrevista-react/public/content/index.json');
console.log('Total items in indexData:', indexData.length);
const malformed = indexData.filter(p => !p.id || p.id.length <= 1);
console.log('Malformed (id length <= 1):', malformed);
console.log('Contains id equal to "e":', indexData.some(p => p.id === 'e'));
