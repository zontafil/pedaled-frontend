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
			$scope.pages = getPages();

			function changePage(page){
				if (page){
					var currentPage = getCurrentPage();
					if (page.id<currentPage.id) window.location.href = page.url;
				}
			}

			function getPages(){
				return [
					{
						id: 1,
						name: $rootScope.i18n.checkout.shopping_cart,
						url: "/#!/checkout/cart"
					},
					{
						id: 2,
						name: $rootScope.i18n.checkout.sign_in,
						url: "/#!/checkout/signin",
						skipIfLogged: true
					},
					{
						id: 3,
						name: $rootScope.i18n.checkout.billing,
						url: "/#!/checkout/billing"
					},
					{
						id: 4,
						name: $rootScope.i18n.checkout.shipping,
						url: "/#!/checkout/shipping"
					},
					{
						id: 5,
						name: $rootScope.i18n.checkout.payment,
						url: "/#!/checkout/payment"
					}
				];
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