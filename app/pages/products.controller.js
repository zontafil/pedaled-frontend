(function(){
	angular
		.module('app')
		.controller('Products',Products);

		Products.$inject = ['$scope','commonData'];

		function Products($scope,commonData){

			$scope.colors = ['#656725','#186790','#95481b','#656725','#186790','#95481b'];
			$scope.colors = [
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
			];
			$scope.products = commonData.products;



			initialize();

			function initialize(){
				commonData.header.menuVisible = false;
			}


		}
})();