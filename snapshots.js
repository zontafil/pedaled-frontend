var async = require('async');
var phantom = require('phantom');
var fs = require('fs');
var path = require('path');
var request = require('request');
var _ = require("lodash");

module.exports = function(grunt) {
    grunt.registerTask('snapshots', 'Create snapshots with PhantomJS', function() {
        var config = grunt.config('snapshots');
        var done = this.async();

        request('http://hideto.pedaled.com:15000/products', function(error,response,body){
            if(!error && response.statusCode == 200){
                body = JSON.parse(body);

                //get product details ids from backend
                var productsKeys = _.pluck(body, "urlKey");
                var productsUrls =productsKeys.map(function(urlKey){
                    return {
                        source: "/#!/products/"+urlKey,
                        dest: "products/"+urlKey+".html"
                    }
                })
                var urls = config.urls.concat(productsUrls);
            }
            else urls = config.urls;

            //add base url prefix
            urls = urls.map(function(url){
                url.source = "http://localhost:"+config.port+url.source;
                return url;
            });

            console.log(urls);

            async.eachSeries(urls, function(e, cb) {
                phantom.create({
                    parameters: {
                        'web-security': 'no'
                    }
                }, function(ph) {
                    ph.createPage(function(page) {
                        grunt.log.write('Snapshotting file ' + e.dest + '...');

                        page.open(e.source, function(status) {
                            if (status === 'success') {

                                setTimeout(function() {
                                    var html = page.evaluate(function(){
                                        var scripts = document.getElementsByTagName('script');
                                        for (var i=scripts.length-1; i>=0; i--) {
                                            scripts[i].remove();
                                        }
                                        return document.getElementsByTagName('html')[0].outerHTML;
                                    }, function(result){
                                        if(result) {
                                            grunt.file.write(path.join(config.dest, e.dest), result);
                                            grunt.log.writeln(' done!');
                                            ph.exit();
                                            cb();
                                        }
                                    });
                                }, 15000);
                            }
                        });
                    });
                });
            }, function() {
                console.log('Snapshots generation ended!');
                done();
            });


        });
    });
};