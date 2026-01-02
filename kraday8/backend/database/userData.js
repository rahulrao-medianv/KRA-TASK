const pool = require('./db')

const userData = async() =>{
    try{
        const query = `create table if not exists userData(
        id serial primary key,
        email text not null unique,
        password text not null
        )`;

        await pool.query(query)
        console.log('Table Created Sucessfully')
    }catch(err){
        console.log({Error:err.message})
        console.log("error")
    }

}

module.exports = userData;