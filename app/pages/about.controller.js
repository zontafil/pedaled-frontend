(function(){
	angular
		.module("app")
		.controller("About",About);

		About.$inject = [
			"$scope",
			"commonData",
			"utils",
			"$rootScope"
		];

		function About($scope,commonData,utils,$rootScope){

			$scope.pages = getPages();

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("About PEdALED");
				utils.setSEOMetaDescription("Since 2007 we design clothing for people who love cycling. Founded in Japan PEdALED offers a big range of made in Italy products.");
				utils.setSEOMetaKeywords("About Functional Apparel Hideto Suzuki Made in Japan Made in Italy High Quality Products High Functional Durable Garments Passion Design");
				utils.setSEOMetaContentLanguage("en");

				$rootScope.indexPage.title = "About PEdALED";

				$rootScope.ogMeta.title = "About PEdALED";
            	$rootScope.ogMeta.description = "Since 2007 we design clothing for people who love cycling. Founded in Japan PEdALED offers a big range of made in Italy products.";

				
				commonData.header.breadcrumb = [];
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
			}


			function getPages(){
				return [
					{
						image: "/content/images_api/about/3.jpg",
						title: $rootScope.i18n.about.we_make_the_garmets
					},
					{
						image: "/content/images_api/about/2.jpg",
						text: "",
						columns:[
							"",
							" ",
							$rootScope.i18n.about.label_pedaled_began_out,
							$rootScope.i18n.about.founded_and_handcrafted
						]
					},
					{
						image: "/content/images_api/about/1.jpg",
						text: $rootScope.i18n.about.every_pedaled_product,
						title: $rootScope.i18n.about.made_in_japan_made_in_italy+"<br>日本製<br>イタリア製",
					},
					{
						image: "/content/images_api/about/2.jpg",
						text: "",
						title: $rootScope.i18n.about.garments_designed_for_demanding_cyclists+"<br>サイクリストの<br>要求のために<br>設計された"
					},
				]
			}


		}
})();