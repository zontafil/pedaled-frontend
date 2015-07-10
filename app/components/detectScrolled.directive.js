(function(){
    angular
        .module('app')
        .directive('detectScrolled',detectScrolled);

        detectScrolled.$inject = ['$window','$timeout'];

        function detectScrolled($window,$timeout){

            var directive = {
                link: link,
                restrict: 'EA',
                scope: {
                    top: '@'
                },
            }

            return directive;

            function link(scope,el,attrs){
                window.addEventListener('scroll', function(e){
                    var distanceY = window.pageYOffset || document.documentElement.scrollTop;
                    if (distanceY > scope.top) {
                        el.addClass('shrinked');
                    }
                    else{
                        el.removeClass('shrinked');
                    }
                });
            }
        }
})();
