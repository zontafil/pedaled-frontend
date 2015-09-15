(function(){
	angular
		.module("app")
		.factory("cartService",cartService);

		cartService.$inject = [
			"commonData",
			"$http",
			"config",
			"$q",
			"productModel"
		];

		function cartService(commonData,$http,config,$q,productModel){
			var service = {
				addToCart: addToCart,
				fetchBasket: fetchBasket,
				login: login,
				items: [],
				subTotal: 0
			};

			return service;

			function login(){
				return $http.post(config.API.basePath+"/account/login",{email:"lol@copter.it",password:"123"})
				.then(function(data){
					debugger
				})
			}

			function fetchBasket(){
				return $http.get(config.API.basePath+"/basket",{withCredentials:true})
					.then(function(data){
						if ((!data) || (!data.data)){
							service.items = [];
							service.subTotal = 0;
						}
						else{
							service.items = data.data.items || [];
							service.subTotal = data.data.subTotal || 0;
						}

						return populateProducts(service.items);
					});
				
			}

			function addToCart(productId,quantity){
				if ((!productId) || (!quantity)) return $q.reject("missing productId or quantity");

				return $http.get(config.API.basePath+"/basket/add/"+productId+"/"+quantity,{withCredentials:true})
					.then(fetchBasket);
			}

			function populateProducts(products){
				if (products){
					var promises = [];
					products.forEach(function(product){
						promises.push(populateProduct(product));
					});
					return $q.all(promises);
				}
			}

			function populateProduct(product){
				if (product){
					var promises = [productModel.find(product.id)];
					if (product.parentId) promises.push(productModel.find(product.parentId));
					return $q.all(promises)
					.then(function(productsObj){
						product.productObj = productsObj[0] || {};
						product.parentObj = productsObj[1] || {};
						return product;
					});
				}
			}

		}
})();