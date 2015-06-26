(function(){
	angular
		.module("app")
		.config(dataConfig);

		dataConfig.$inject = ["DSProvider","config"];

		function dataConfig(DSProvider,config){
            angular.extend(DSProvider.defaults,config.API);
		}
})();