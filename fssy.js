const { readFile, writeFile } = require('fs');

readFile('./files/first.txt', 'utf8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }

    const first = result;

    readFile('./files/second.txt', 'utf8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }

        const second = result;

        writeFile(
            './files/result-asy.txt',
            `Here is the result: ${first}, ${second}`,
            (err) => {
                if (err) {
                    console.log(err);
                    return;
                }

                console.log('File written successfully!');
            }
        );
    });
});