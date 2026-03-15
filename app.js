const db = require('./db/connection')
const Contato = require('./models/Contato')

db.sync()
.then(() => {
    console.log('Banco criado com sucesso')
})
.catch(err => console.log(err))