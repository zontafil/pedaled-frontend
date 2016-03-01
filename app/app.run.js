(function(){
	angular
		.module("app")
		.run(Run);

		Run.$inject = ["$rootScope","config","commonData","cartService","$http"];

		function Run($rootScope,config,commonData,cartService,$http){
			if (config.screenSize.xs>=window.screen.width) commonData.viewPort = "XS";
			else if (config.screenSize.md>=window.screen.width) commonData.viewPort = "MD";
			else if (config.screenSize.mdlg>=window.screen.width) commonData.viewPort = "MDLG";
			else commonData.viewPort = "LG";

			debugger;

			// $rootScope.test123 = "Test 123"

			// $rootScope.lang = {
			// 	en: {
			// 		address: 'Address'
			// 	}
			// }


			var languages;

			languages = [];

			$rootScope.$watch('languageLocal', function(newVal) {
			  if (newVal !== void 0) {
			  	debugger;
			    if (languages[newVal] === void 0) {
			      return $http.get('/languages/' + newVal +".json").success(function(data) {
			        $rootScope.i18n = data;
			        $rootScope.language = $rootScope.languageLocal;
			        return languages[newVal] = data;
			      });
			    } else {
			    	$rootScope.language = $rootScope.languageLocal;
			      	return $rootScope.i18n = languages[newVal];
			    }
			  }
			});

			// $rootScope.language = "en";


			$rootScope.$watch('activeStore', function() {
				if(cartService.activeStore.code){
					var lang = "en";
					switch(cartService.activeStore.code){
						case "eu":
							lang = "en";
							break;
						case "de":
							lang = "de";
							break;
						case "us":
							lang = "en";
							break;
						case "gb":
							lang = "en";
							break;
						case "jp":
							lang = "jp";
							break;
					}
	        		$rootScope.languageLocal = lang;
        		}
    		});

		}
})();