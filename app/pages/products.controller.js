(function(){
	angular
		.module('app')
		.controller('Products',Products);

		Products.$inject = ['$scope','commonData', "productModel","$http","config"];

		function Products($scope,commonData, productModel,$http,config){

			$scope.colors = ['#656725','#186790','#95481b','#656725','#186790','#95481b'];
			$scope.colors = [
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
			];
			// $scope.products = commonData.products;



			initialize();

			function initialize(){
				commonData.header.menuVisible = false;

				$http.get(config.API.basePath+"products")
				.then(function(a,b,c){
					if (a.status==200){
						$scope.products = [];
						Object.keys(a.data).forEach(function(i){
							$scope.products.push(a.data[i]);
						})
						// debugger
					}
				})

				// productModel.findAll()
				// .then(function(products){
				// 	debugger
				// })
				// productModel.bindAll({},$scope,"products");
			}


		}
})();