Promise.resolve(100)

    .then((result) => {
        console.log("First:", result);
        return result + 50;
    })

    .then((result) => {
        console.log("Second:", result);
        result * 2;
    })

    .then((result) => {
        console.log("Third:", result);
        return 500;
    })

    .then((result) => {
        console.log("Fourth:", result);
    });

    /*
    First: 100
    Second: 150
    Third: undefined
    Fourth: 500
    */