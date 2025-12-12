var fs = require('fs');

fs.writeFile('mytextfile.txt', 'Like and Subscribe', function (err){
    if (err) throw err;
    console.log('Content changed!') });
