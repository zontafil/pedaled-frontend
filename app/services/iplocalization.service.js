(function(){
	angular
		.module("app")
		.factory("iplocalization",iplocalization);

		iplocalization.$inject = [
			"$window",
			"$http"
		];

		function iplocalization($window,$http){
			var service = {
				clientIp: null,
				geoInfo: null,
				captureIp: captureIp,
				getStoreIdFromIP: getStoreIdFromIP,
				lookup: lookup
			}

			return service;

			function captureIp(req){
				clientIp = requestIp.getClientIp(req);
			}

			function lookup(ip){
				return geoip.lookup(ip);
			}
			
			function getStoreIdFromIP(){

				return getCountry()
				.then(function(data){
					if(data && data.data){
						var geoInfo = data.data;
						if(geoInfo.country){
							if(geoInfo.country == 'UK'){
								return 3;
							}else if(geoInfo.country == 'US'){
								return 2;
							}else {
								return 1;
							}
						}
					}else{
						// check from browser language
						var lang = $window.navigator.language || $window.navigator.userLanguage; 
						if (lang === 'en-US' || lang === 'en-us') {
						  return 2;
						}else if(lang === 'en-GB' || lang === 'en-gb'){
							return 3;
						}else{
							return 1;	
						} 
					}
				});

				
			}

			function getCountry() {
			   return $http.get('http://ipinfo.io/json').
			     success(function(data) {
			       return data;
			   });
 			}

		}
})();