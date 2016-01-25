var async = require('async');
var phantom = require('phantom');
var fs = require('fs');
var path = require('path');

module.exports = function(grunt) {
    grunt.registerTask('snapshots', 'Create snapshots with PhantomJS', function() {
        var config = grunt.config('snapshots');
        var done = this.async();

        async.eachSeries(config.urls, function(e, cb) {
            phantom.create({
                parameters: {
                    'web-security': 'no'
                }
            }, function(ph) {
                ph.createPage(function(page) {
                    grunt.log.write('Snapshotting file ' + e.dest + '...');

                    page.open(e.source, function(status) {
                        if (status === 'success') {
                            // var delay, checker = (function() {
                            //     var html = page.evaluate(function() {
                            //         var body = document.getElementsByTagName('body')[0];
                            //         if (body.getAttribute('data-status') == 'ready') {
                            //             return document.getElementsByTagName('html')[0].outerHTML;
                            //         }
                            //     }, function(result) {
                            //         if (result) {
                            //             clearTimeout(delay);
                            //             grunt.file.write(path.join(config.dest, e.dest), result);

                            //             grunt.log.writeln(' done!');
                            //             ph.exit();
                            //             cb();
                            //         }
                            //     });
                            // });

                            // delay = setInterval(checker, 100);

                            setTimeout(function() {
                                var html = page.evaluate(function(){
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
};