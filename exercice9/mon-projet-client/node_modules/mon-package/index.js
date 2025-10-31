function hello(name = "mon ami") {
    return ` Bonjour ${name} depuis mon package Node.js !`;
}
module.exports = { hello };