const express = require('express')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const pool = require('../database/db')

const router = express.Router()

const screatekey = process.env.API_KEY

router.post('/',async(req,res)=>{
    try{
        const {email,password} = req.body 

        const query = `select * from userData 
        where email=$1`
        const values=[email]

        const result = await pool.query(query,values);
        

        if(result.rowCount===0){
            res.status(401).json({Message:"User not found"})
        }

        const dbpass = result.rows[0].password

        const hashverify = await bcrypt.compare(password,dbpass)

        const token = jwt.sign({email},screatekey,{expiresIn:'1h'})

        if(hashverify){
            res.status(200).json({
            Message:"Login Sucessful",
            token:token
            })
        }else{
            res.status(401).json({
            Message:"Wrong Password",
            })
        }


    }catch(err){
        res.status(401).json({Error:err.message})
    }
})

module.exports = router;