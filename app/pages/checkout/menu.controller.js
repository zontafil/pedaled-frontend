(function(){
	angular
		.module("app")
		.controller("CheckoutMenu",CheckoutMenu);

		CheckoutMenu.$inject = [
			"$scope",
			"utils",
			"security",
			"$rootScope"
		];

		function CheckoutMenu($scope,utils,security,$rootScope){

			utils.setSEOMetaTitle("");
			utils.setSEOMetaDescription("");
			utils.setSEOMetaKeywords("");
			utils.setSEOMetaContentLanguage("");

			$scope.isPageActive = utils.isPageActive;
			$scope.security = security;
			$scope.changePage = changePage;
			
			$scope.$watch(function() {
                  return $rootScope.language;
                }, function() {
                    if($rootScope.language){
                 		$scope.pages = getPagesList()[$rootScope.language];
                 	}
                }, true);

			function changePage(page){
				if (page){
					var currentPage = getCurrentPage();
					if (page.id<currentPage.id) window.location.href = page.url;
				}
			}

			function getPagesList(){
				return {"en":[
					{
						id: 1,
						name: "Shopping Cart",
						url: "/#!/checkout/cart"
					},
					{
						id: 2,
						name: "Sign in",
						url: "/#!/checkout/signin",
						skipIfLogged: true
					},
					{
						id: 3,
						name: "Billing",
						url: "/#!/checkout/billing"
					},
					{
						id: 4,
						name: "Shipping",
						url: "/#!/checkout/shipping"
					},
					{
						id: 5,
						name: "Payment",
						url: "/#!/checkout/payment"
					}
				],
				"de":[
					{
						id: 1,
						name: "Warenkorb",
						url: "/#!/checkout/cart"
					},
					{
						id: 2,
						name: "Anmelden",
						url: "/#!/checkout/signin",
						skipIfLogged: true
					},
					{
						id: 3,
						name: "Rechnung",
						url: "/#!/checkout/billing"
					},
					{
						id: 4,
						name: "Versand",
						url: "/#!/checkout/shipping"
					},
					{
						id: 5,
						name: "Zahlung",
						url: "/#!/checkout/payment"
					}
				],
				"jp":[
					{
						id: 1,
						name: "ショッピング カート",
						url: "/#!/checkout/cart"
					},
					{
						id: 2,
						name: "サイン イン",
						url: "/#!/checkout/signin",
						skipIfLogged: true
					},
					{
						id: 3,
						name: "請求書・送り状の作成",
						url: "/#!/checkout/billing"
					},
					{
						id: 4,
						name: "発送",
						url: "/#!/checkout/shipping"
					},
					{
						id: 5,
						name: "お支払い",
						url: "/#!/checkout/payment"
					}
				]};
			}

			function getCurrentPage(){
				var pages = getPages();
				var currentPage;
				pages.forEach(function(page){
					if (utils.isPageActive(page.url)) currentPage = page;
				})
				return currentPage;
			}

		}

})();