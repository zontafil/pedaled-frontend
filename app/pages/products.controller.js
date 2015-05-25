(function(){
	angular
		.module('app')
		.controller('Products',Products);

		Products.$inject = ['$scope','commonData'];

		function Products($scope,commonData){

			initialize();


			function initialize(){
				commonData.header.menuVisible = false;
			}
		}
})();