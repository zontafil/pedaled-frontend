var express = require('express')
    , http = require('http')
    , path = require('path')
    , app = express()
    , compression = require("compression");

// all environments
app.set('port', process.env.PORT || 15000);
app.use(compression({
	level: 9
}));

if (app.get('env')=='dist') appDir = "dist";
else if (app.get('env')=='prod') appDir = "prod";
else appDir = "prod";

app.use(express.static(path.join(__dirname, appDir),{maxage: 86400000}));

http.createServer(app).listen(app.get('port'), function () {
    console.log("Express server listening on port %d in %s mode", app.get('port'), appDir);
});