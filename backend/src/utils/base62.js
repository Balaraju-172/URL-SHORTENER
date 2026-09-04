const characters =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function encodeBase62(number) {
     let result = "";

    for (let i = 0; i < 6; i++) {
        const index = Math.floor(Math.random() * characters.length);
        result += characters[index];
    }

    return result;
}

module.exports = {
    encodeBase62
};