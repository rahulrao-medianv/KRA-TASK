const express = require('express')
const bcrypt = require('bcrypt')
const pool = require('../database/db')

const router = express.Router()


router.post('/',async(req,res)=>{
    try{
        const {email,password} = req.body 

        const check = `select * from userData
        where email=$1`

        const value = [email]

        const checkResut = await pool.query(check,value)
        
        if(checkResut.rowCount>=1){
            res.status(401).json({Message:"User already exists"})
        }else{
            const hashpass= await bcrypt.hash(password,10);

            const query = `insert into userData(email,password)
            values($1,$2)`

            const values=[email,hashpass]
            await pool.query(query,values)

            res.status(201).json({
                Message:"Registered Sucessfully"
            })
            // console.log('user registered sucessfully')

        }

    
    }catch(err){
        res.status(500).json({Error:err.message})
    }

})



module.exports = router;