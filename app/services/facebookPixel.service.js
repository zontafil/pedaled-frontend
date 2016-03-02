angular.module('app')
  .factory('facebookPixelService', [
    '$rootScope', '$window', '$location', 
    function ($rootScope, $window, $location) {

      var facebookPixelService = {};

      /**
       * Set the page to the current location path
       * and then send a pageview to log path change.
       */
      facebookPixelService.sendPageview = function() {
        if ($window.fbq) {
          $window.fbq('track', 'PageView');
          // fbq('track', /* eventName */, {/* customData */});
        }
      }

      // subscribe to events
      $rootScope.$on('$viewContentLoaded', facebookPixelService.sendPageview);

      return facebookPixelService;
    }
  ])
  .run([
    'facebookPixelService', 
    function(facebookPixelService) {
        // inject self
    }
  ]);