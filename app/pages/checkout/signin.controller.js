(function(){
	angular
		.module("app")
		.controller("Signin",Signin);

		Signin.$inject = [
			"$scope",
			"commonData",
			"security",
			"cartService"
		];

		function Signin($scope,commonData,security,cartService){

			$scope.loginParams = {username:"",password:""};
			$scope.loginError = null;
			$scope.user = null;
			$scope.signinMethod = "guest";
			$scope.registerParams = {};
			$scope.countryCodes = commonData.countryCodes;

			//methods
			$scope.login = login;
			$scope.openNextPage = openNextPage;
			$scope.guestRegisterCheckout = guestRegisterCheckout;

			initialize();

			function initialize(){
				commonData.header.shrinked = true;

				security.fetchAccount()
				.then(function(user){
					if (user) $scope.user = user;
				})
			}

			function login(email,password){
				if (email && password) security.login(email,password)
					.then(function(user){
						if (user) {
							$scope.user = user;
							$scope.loginParams = {username:"",password:""};
						}
					})
					.catch(function(err){
						$scope.loginError = err;
					})
			}

			function guestRegisterCheckout(){
				if ($scope.signinMethod=="guest") window.location.href = "#!/checkout/billing";
				else if ($scope.signinMethod=="register") window.location.href = "#!/checkout/billing/register";
			}

			function openNextPage(){
				window.location.href = "#!/checkout/billing";
			}

		}
})();