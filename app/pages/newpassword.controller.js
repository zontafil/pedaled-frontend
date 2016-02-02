(function(){
	angular
		.module('app')
		.controller('Newpassword',Newpassword);

		Newpassword.$inject = ['$scope',"commonData", "cartService", "utils", "security","NewsletterService","$q","$location"];

		function Newpassword($scope,commonData,cartService,utils,security,NewsletterService,$q,$location){
			$scope.newPassword = "";
			$scope.newPassword2 = "";
			$scope.setNewPassword = setNewPassword;
			$scope.isValidRequest = true;
			$scope.token = null;
			$scope.customerId = null;
			$scope.messageRequestDone = "";

			initialize();

			function initialize() {
				$scope.token = $location.search()["token"];
				$scope.customerId = $location.search()["custid"];
				debugger;
				if($scope.token && $scope.customerId){
					cartService.isResetPasswordLinkTokenExpired($scope.customerId,$scope.token)
					.then(function(result){
						if(result) $scope.isValidRequest = true;
						else $scope.isValidRequest = false;
					});
				}else{
					$scope.isValidRequest = false;
				}
			}

			function setNewPassword(){
				cartService.setNewPassword(newPassword,$scope.customerId)
				.then(function(result){
					if(result){
						$scope.messageRequestDone = "Done!";
					}else{
						$scope.messageRequestDone = "Error!";
					}
				});
			}

			function passwordEquals(){
				if(newPassword && newPassword2){
					if(newPassword == newPassword2) return true;
					else false;
				}
			}
		}

})();
