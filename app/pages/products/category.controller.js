(function(){
	angular
		.module('app')
		.controller('Category',Category);

		Category.$inject = [
			'$scope',
			'commonData',
			"productModel",
			"categoryModel",
		 	"$http",
			"config",
			"$location",
			"$routeParams",
			"$q",
			"cartService",
			"utils",
			"$rootScope"
		];

		function Category($scope,commonData, productModel,categoryModel,$http,config,$location,$routeParams,$q,cartService,utils,$rootScope){

			$scope.colors = [
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
				{value: '#656725'},
				{value: '#186790'},
				{value: '#95481b'},
			];
			$scope.openProduct = openProduct;

			initialize();

			function initialize(){

				setSeoMetaTags();
				
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = true;
				commonData.header.breadcrumbVisible = true;
				$scope.breadcrumbList = {"en":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/#!/products/"
					},
					{
						text: $routeParams.catName,
						link: ""
					}
				],
				"de":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "Shop",
						link: "/#!/products/"
					},
					{
						text: $routeParams.catName,
						link: ""
					}
				],
				"jp":[
					{
						text: "Home",
						link:"/#!/"
					},
					{
						text: "ショップ",
						link: "/#!/products/"
					},
					{
						text: $routeParams.catName,
						link: ""
					}
				]};	

				$scope.$watch(function() {
                  return $rootScope.language;
                }, function() {
                    commonData.header.breadcrumb = $scope.breadcrumbList[$rootScope.language];
                }, true);

				categoryModel.findAll()
				.then(function(category){
					$scope.category = categoryModel.filter({name:$routeParams.catName});
					if ($scope.category.length){
						$scope.category = $scope.category[0];
						return productModel.findAll({categories:$scope.category.id,storeId:cartService.activeStoreId});
					}
				})
				.then(function(products){
					return $q.all(products.map(function(product){
						return product.loadAttributes();
					}))
				})		
				.then(function(products){
					$scope.category.loadProducts(products);
				});

			}

			function openProduct(product){
				if (product){
					$location.path("/products/"+product[productModel.idAttribute]);
				}
			}

			function setSeoMetaTags(){
				switch($routeParams.catName){
					case "Jackets":
						utils.setSEOMetaTitle("Men's Cycling Jackets| PEdALED");
						utils.setSEOMetaDescription("High quality material jackets. Breathable, waterproof and windproof to protect from weather changes and feel comfortable and warmth while riding.");
						utils.setSEOMetaKeywords("Jackets Made Italy Breathable Waterproof Thermo Regulating Lightweight Packable Designed Everyday Use Regular Snug Fit Helmet-compatible Adjustable Hood");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Cycling Jackets| PEdALED";
						$rootScope.ogMeta.title = "Men's Cycling Jackets| PEdALED";
            			$rootScope.ogMeta.description = "High quality material jackets. Breathable, waterproof and windproof to protect from weather changes and feel comfortable and warmth while riding.";
						break;
					case "Jerseys & Baselayers":
						utils.setSEOMetaTitle("Men's Cycling Jerseys | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED’s jerseys are technical garments confortable for everyday cycling. Made of high quality material which mantains its shape over time.");
						utils.setSEOMetaKeywords("Jerseys Breathable Merino Wool Comfort Fit Thermo Regulating Fast Drying Made in Italy Odor Control UV Protection");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Cycling Jerseys | PEdALED";
						$rootScope.ogMeta.title = "Men's Cycling Jerseys | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED’s jerseys are technical garments confortable for everyday cycling. Made of high quality material which mantains its shape over time.";
						break;
					case "Accessories & Shoes":
						utils.setSEOMetaTitle("Men's Cycling Accessories | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED offers a wide range of stylish cycling accessories to complement a cyclist's kit like the Arm and Leg Warmers, the Dario Socks and the Elastica Belt.");
						utils.setSEOMetaKeywords("Accessories Shoes Made in Italy Stretch Fabric Reflective Details Lightweight Natural Thermo Regulating Comfort Fit Stretch Fabric Windproof");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Cycling Accessories | PEdALED";
						$rootScope.ogMeta.title = "Men's Cycling Accessories | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED’s jerseys are technical garments confortable for everyday cycling. Made of high quality material which mantains its shape over time.";
						break;
					case "Bib Shorts":
						utils.setSEOMetaTitle("Men's Cycling Bib Shorts | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED's bib shorts are designed to support muscle compression while riding. Outfitted with the Cytech® Pad, they can be combined with the Leg Warmers.");
						utils.setSEOMetaKeywords("Bib Shorts Cytech Pad Made in Italy Breathable Fast Drying Fleece Reflective Graphic Cuffs Sensitive Skin High Cut Waist Comfort Fit");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Cycling Bib Shorts | PEdALED";
						$rootScope.ogMeta.title = "Men's Cycling Bib Shorts | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED's bib shorts are designed to support muscle compression while riding. Outfitted with the Cytech® Pad, they can be combined with the Leg Warmers.";
						break;
					case "Tops & T-Shirts":
						utils.setSEOMetaTitle("Men's Tops & T-Shirts | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED created a range of tailored tops and t-shirts made both for cycling and for everyday use, like the Logo Tee, the Retro Wool Polo and the Garage Shirt.");
						utils.setSEOMetaKeywords("Tops T-Shirt Made in Italy Comfort Fit Thermoregulation Odor Control Dry Fast Cycling Cut Breathable Front Pocket");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Tops & T-Shirts | PEdALED";
						$rootScope.ogMeta.title = "Men's Tops & T-Shirts | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED created a range of tailored tops and t-shirts made both for cycling and for everyday use, like the Logo Tee, the Retro Wool Polo and the Garage Shirt.";
						break;
					case "Trousers & Shorts":
						utils.setSEOMetaTitle("Men's Trousers & Shorts | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED's trousers and shorts are high quality garments for on or off the bike, perfect for light touring or performance riding during all Seasons.");
						utils.setSEOMetaKeywords("Trousers Shorts Made in Italy Chain Protection Reflective Details Breathable Made in Japan Comfort Fit Stretch Fabric Specially-Designed Sit");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Men's Trousers & Shorts | PEdALED";
						$rootScope.ogMeta.title = "Men's Trousers & Shorts | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED's trousers and shorts are high quality garments for on or off the bike, perfect for light touring or performance riding during all Seasons.";
						break;
				}
			}
		}
})();