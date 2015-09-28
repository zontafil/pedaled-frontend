(function(){
    var config = {
        logging:{
          http: true
        },
        API:{
          // basePath: '/api/',
          // baseUrlAssets: 'http://localhost:1337/',
          // basePath: 'http://hideto.pedaled.com/api/rest/',
          // basePath: 'http://pedaled.local:91/',
          basePath: 'http://hideto.pedaled.com:15000/',
          // basePath: 'http://192.168.0.20:91/',
          // basePath: 'http://192.168.0.164/',
          // baseUrlAssets: 'http://localhost:1337/',
          idAttribute: 'entity_id',
        },
        lang:{
          langs: ['it','en','de','fr'],
          defaultLang: 'it'
        },
        url:{
          prefix: '/#!'
        },
        carousel:{
          interval: 10000
        },
        popover:{
          popoverTimes: 2
        },
        screenSize:{
          xs: 767
        }
    }

    angular
        .module('app')
        .constant('config',config)
        .config(['$locationProvider', function($location) {
          $location.hashPrefix('!');
        }])
        .config(['$compileProvider', function ($compileProvider) {
          $compileProvider.debugInfoEnabled(false);
        }])
        .config(['$httpProvider', function($httpProvider) {
          // delete $httpProvider.defaults.headers.common['X-Requested-With'];h
        }])
})();
