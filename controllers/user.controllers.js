
const userRegisterController = (async (req, res) => {





// expected 
    // full name, email, password


    // data submitted by the user via this route 
    const body = req.body;
    console.log("Request body: ", body);

    // perform validation on the data 
    const user_full_name = body.full_name;
    const user_email = body.email;
    const user_password = body.password;
    const user_position = body.position;


    if (user_full_name === "") {
        return res.json({
            message: "Full name is required"
        });
    }

    if (user_email === "") {
        return res.json({
            message: "Email is required"
        });
    }

    if (user_password === "") {
        return res.json({
            message: "Password is required"
        });
    }

    if (user_position === "") {
        return res.json({
            message: "Position is required"
        });
    }


    // check to confirm that the email is not already in use by another user
    const user_exist = await UserModel.find({ email: user_email });

    if (user_exist) {
        return res.json({
            message: " User Email is already in use"
        });
    }


    // encrypt the password
    const salt = await bcryptjs.genSalt(10);
    const hash = await bcryptjs.hash(user_password, salt);

    // save the user to the database

    const db_return = await UserModel.create({
        full_name: user_full_name,
        email: user_email,
        password: hash,
        position: user_position

    });


    return res.json({ body, hash, data: db_return });

    });

    export { userRegisterController };