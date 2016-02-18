(function(){
	angular
		.module('app')
		.controller('LandingPage',LandingPage);

		LandingPage.$inject = [
			'$scope',
			"$routeParams",
			'commonData',
			"productModel",
			"categoryModel",
		 	"$http",
			"config",
			"$timeout",
			"$location",
			"cartService",
			"$q",
			"shopId",
			"utils",
			"$rootScope"
		];

		function LandingPage($scope,$routeParams, commonData, productModel,categoryModel,$http,config,$timeout,$location,cartService, $q, shopId,utils,$rootScope){

			$scope.openProduct = openProduct;
			$scope.filters = commonData.productsFilters = {};
			$scope.commonData = commonData;
			$scope.products = [];
			$scope.title = "";
			$scope.page = null;

			initialize();

			function initialize(){

				setMetaTags();

				commonData.header.menuVisible = false;
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumbVisible = false;

				var page = getLandingPage(shopId || $routeParams.shopId);
				$scope.title = page.name;
				$scope.page = page;

				if (page) productModel.findAll({storeId:cartService.activeStoreId})
				.then(function(products){

					var promises = [];

					page.items.forEach(function(sku){
						var skip = false;
						products.forEach(function(product){
							if (skip) return;
							if (sku.substring(0,9)==product.sku){
								skip = true;
								if (sku.length>9) product.forceGalleryColor = sku.substring(9);
								product.longSku = sku;
								promises.push(product.loadAttributes());
							}
						})

						if (!skip) console.log("missing sku: "+sku)
					})

					return $q.all(promises);
				})
				.then(function(products){
					$scope.products = products;
				})

			}

			function getLandingPage(page){
				var pages = {
					"1": {
						name: "New Arrivals",
						image: "/content/images_api/landing/header-newarrivals.jpg",
						items: ["EE16WJKWJ","EE16WJSKL","EE164JKVE","EE16SSPBB","EE16WSPBB","EE16WACLW","EE164JSUL","EE164ACWB"],
					},
					"2": {
						name: "Limited Edition",
						image: "/content/images_api/landing/header-newarrivals.jpg",
						items: ["EE144JKPL","EE154WTCR","EE144CATC","EE164JSRP"],
					},
					"3": {
						name: "Best Seller",
						image: "/content/images_api/landing/header-newarrivals.jpg",
						// items: ["EE144JSKI00","EE144JSKI02","EE154JSKI03","EE144JSOK00","EE144JSOK13","EE144JSWK02","EE144SPBB00","EE134JKGF03","EE154JKKA00","EE14WJSTA04","EE15WSOWS14"]
						items: ["EE144JSKI00","EE144JSKI02","EE154JSKI03","EE144JSOK00","EE144JSOK13","EE144JSWK02","EE144SPBB00","EE134JKGF03","EE154JKKA00","EE14WJSTA04"]
					}
				}
				if (page) return pages[page];
			}

			function openProduct(product){
				if (product){
					$location.path("/products/"+product[productModel.idAttribute]);
				}
			}

			function setMetaTags(){
				switch(shopId){
					case 1: 
						utils.setSEOMetaTitle("New Arrivals | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED presents a great variety of new arrivals, including high quality material jerseys, wool jackets, high performance bibshorts and vests.");
						utils.setSEOMetaKeywords("New Arrivals Made Italy Breathable Merino Wool Packable Fleece Comfort Fit Stretch Fabric Thermo Regulating Odor Control Cytech Pad Biodegradable Cuffs Sensitive Skin");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "New Arrivals | PEdALED";
						$rootScope.ogMeta.title = "New Arrivals | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED presents a great variety of new arrivals, including high quality material jerseys, wool jackets, high performance bibshorts and vests.";
						break;
					case 2: 
						utils.setSEOMetaTitle("Limited Edition | PEdALED");
						utils.setSEOMetaDescription("Limited edition garments created by PEdAL ED to celebrate important events like the 3rd edition of the Transcontinental Race and L'Eroica.");
						utils.setSEOMetaKeywords("Limited Edition 100% Cotton Limited Edition Breathable Comfort Feet Thermoregulation Made in Italy Climate Neutral Dry Fast Cycling Cut");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Limited Edition | PEdALED";
						$rootScope.ogMeta.title = "Limited Edition | PEdALED";
            			$rootScope.ogMeta.description = "Limited edition garments created by PEdAL ED to celebrate important events like the 3rd edition of the Transcontinental Race and L'Eroica.";
						break;
					case 3: 
						utils.setSEOMetaTitle("Bestseller | PEdALED");
						utils.setSEOMetaDescription("PEdAL ED's bestsellers include technical garments designed for training, everyday cycling or long periods on ther bike, offering high quality materials.");
						utils.setSEOMetaKeywords("Bestseller Made in Italy Breathable Merino Wool Thermo Regulating Waterproof Stretch Material UV Protection Comfort Fit Reflective Details Designed Everyday Use");
						utils.setSEOMetaContentLanguage("en");
						$rootScope.indexPage.title = "Bestseller | PEdALED";
						$rootScope.ogMeta.title = "Bestseller | PEdALED";
            			$rootScope.ogMeta.description = "PEdAL ED's bestsellers include technical garments designed for training, everyday cycling or long periods on ther bike, offering high quality materials.";
						break;
				}
			}

		}
})();