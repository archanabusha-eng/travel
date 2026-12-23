const express = require("express");
const app = new express();
const morgan = require('morgan');
app.use(morgan('dev'));


const travelRoutes = require("./routes/travelRoutes");
app.use("/travel", travelRoutes);



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});




