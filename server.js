const express = require('express');

const app = express();
const port = 3000;

app.use(express.static('public'));

//use node_modules for clients
app.use('/scripts', express.static(`${__dirname}/node_modules/`));

//send file to index
app.use((req, res) => res.sendFile(`${__dirname}/public/index.html`));

app.listen(port, () => {
  console.info('listening on %d', port);
});