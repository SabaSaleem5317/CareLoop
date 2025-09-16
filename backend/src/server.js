const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const { sequelize,User } = require("./models");
const bcrypt = require("bcrypt");

const app=express();
app.use(express.json());
app.use(cors());
app.use("/users",userRoutes);


sequelize.authenticate()
 .then(async() => {
    console.log('Database connected...');
    const existingUser = await User.findOne({ where: { email: "sabasaleem@gmail.com" } });
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash("password123", 10);

      await User.create({
        userName: "doctor1",
        firstName: "Test",
        lastName: "Doctor",
        email: "testdoctor@example.com",
        password: hashedPassword,
        gender: "male",
        age: 40,
        role: "doctor",
      });

      console.log("doctor user created");
    } else {
      console.log("user already exists, skipping creation");
    }
  })
  .catch((err) => {
    console.log("Error: " + err);
  });

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});