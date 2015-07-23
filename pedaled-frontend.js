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

if (app.get('env')=='dist') app.use(express.static(path.join(__dirname, './dist'),{maxage: 86400000}));
else if (app.get('env')=='prod') app.use(express.static(path.join(__dirname, './prod'),{maxage: 86400000}));
else app.use(express.static(path.join(__dirname, './prod'),{maxage: 86400000}));

http.createServer(app).listen(app.get('port'), function () {
    console.log("Express server listening on port %d in %s mode", app.get('port'), app.get('env'));
});