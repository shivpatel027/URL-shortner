import express from 'express';
import { db } from '../db/index.js';
import { usersTable } from '../models/index.js';
import crypto, { createHmac } from 'node:crypto';
import { signupPostSchema } from '../validation/req.validation';


const router = express.Router();

router.post('/signup', async (req, res) => {
    // Registration logic here
    const validationResult = signupPostSchema.safeParse(req.body);
    
    if(!validationResult.success) {
        return res.status(400).json({message: "Validation failed", errors: validationResult.error.message});
    }

    const {firstname, lastname, email, password} = validationResult.data;

    const existingUser = await db.select(
        {
            id: usersTable.id,
        }
    ).from(usersTable).where(usersTable.email.eq(email)).first();

    const salt = crypto.randomBytes(16).toString('hex');
    const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');

    if(existingUser) {
        return res.status(400).json({message: "User already exists"});
    }

    const user = await db.insert(usersTable).values({
        email,
        firstname,
        lastname,
        salt,
        password: hashedPassword,   
        }).returning({id: usersTable.id});

    res.status(201).json({message: "User created successfully", user});
});

export default router;