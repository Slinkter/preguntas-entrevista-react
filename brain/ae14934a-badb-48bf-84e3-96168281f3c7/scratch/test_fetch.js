const { fetchPost } = require('/Users/ljcr/Documents/GitHub/preguntas-entrevista-react/src/shared/lib/posts.js');

fetchPost('que-es-react')
  .then(post => console.log('Successfully fetched post:', post.title))
  .catch(err => console.error('Failed to fetch post:', err));
