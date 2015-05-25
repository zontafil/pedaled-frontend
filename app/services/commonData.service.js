(function(){
    angular
        .module('app')
        .factory('commonData',commonData);

        commonData.$inject = [];

        function commonData(){
            var service = {
            	header:{
            		menuVisible: false
            	}
            };

            return service;
        }
})();