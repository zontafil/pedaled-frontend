(function(){
	angular
		.module("app")
		.controller("PaypalCallback",PaypalCallback);

		PaypalCallback.$inject = ["$scope","cartService", "$location", "commonData","utils","$rootScope"];

		function PaypalCallback($scope,cartService, $location,commonData,utils,$rootScope){

			$scope.error = false;
			$scope.errorMessage = null;
			$scope.loading = true;

			$scope.changePage = changePage;

			initialize();

			function initialize(){

				utils.setSEOMetaTitle("");
				utils.setSEOMetaDescription("");
				utils.setSEOMetaKeywords("");
				utils.setSEOMetaContentLanguage("");

				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;

				var token = $location.search().token;
				console.log("token="+token);
				var PayerID = $location.search().PayerID;
				console.log("PayerID="+PayerID);

				if(!PayerID){
					PayerID = $location.absUrl().substr($location.absUrl().indexOf("PayerID=") + 8,9);
				}

				if ((!token) || (!PayerID)){
					$scope.loading = false;
					$scope.error = true;
					$scope.errorMessage = "Paypal authorization error: (token and PayerID not valid)";
				}
				else{
					cartService.authorizePaypalPayment(token,PayerID)
					.then(function(){
						$scope.loading = false;
						window.location.href = "#!/checkout/complete";
					})
					.catch(function(err){
						$scope.loading = false;
						// temporary fix
						if(typeof err === undefined){
							window.location.href = "#!/checkout/complete";
						}else{
							$scope.errorMessage = "Paypal authorization error: "+err;
						}
					})

				}
			}

			function changePage(url){
				if (url) window.location.href = url;
			}

		}
})();