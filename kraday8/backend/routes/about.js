const express = require('express')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const router = express.Router()

const screatekey = process.env.API_KEY

router.post('/',(req,res)=>{
    try{
        const token = req.headers.authorization
        // console.log('req.headers.authorization: ', req.headers.authorization);
        // console.log('req.headers: ', req.headers);

        const token_split = token.split(' ')[1]

        // console.log('token_split: ', token_split);

        
        if(token_split!= undefined){

            jwt.verify(token_split,screatekey)
            res.status(200).json({
                Message:"Token Validation Done",
                Redirected:"Welcome to About section"
            })

        }else{
            res.status(401).json({Message:"Token Validation Failed"})
        }

    }catch(err){
        res.status(401).json({Error:err.message})
    }
})

module.exports = router;