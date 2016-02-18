(function(){
	angular
		.module('app')
		.controller('Newpassword',Newpassword);

		Newpassword.$inject = ['$scope',"commonData", "cartService", "utils", "security","NewsletterService","$q","$location","$timeout","$rootScope"];

		function Newpassword($scope,commonData,cartService,utils,security,NewsletterService,$q,$location,$timeout,$rootScope){
			$scope.newPassword = "";
			$scope.newPassword2 = "";
			$scope.setNewPassword = setNewPassword;
			$scope.isValidRequest = true;
			$scope.token = null;
			$scope.customerId = null;
			$scope.messageRequestDone = "";
			$scope.initDone = false;
			$scope.saving = false;
			$scope.passwordSaved = false;

			initialize();

			function initialize() {
				$rootScope.indexPage.title = "New password | PEdALED";
				$rootScope.ogMeta.title = "New password | PEdALED";
				$scope.token = $location.search()["token"];
				$scope.customerId = $location.search()["custid"];
				if($scope.token && $scope.customerId){
					cartService.isResetPasswordLinkTokenExpired($scope.customerId,$scope.token)
					.then(function(result){
						if(result) $scope.isValidRequest = true;
						else $scope.isValidRequest = false;
						$scope.initDone = true;
					})
					.catch(function(error){
						console.error(error);
						$scope.initDone = true;
					})

				}else{
					$scope.isValidRequest = false;
					$scope.initDone = true;
				}

			}

			function setNewPassword(){
				$scope.saving = true;
				if(passwordEquals()){
					cartService.setNewPassword($scope.newPassword,$scope.customerId)
					.then(function(result){
						$scope.saving = false;
						$scope.newPassword = "";
						$scope.newPassword2 = "";
						$scope.passwordSaved = true;
						$timeout(function(){
    						window.location.href ="/#!/login.html";
 						},2500);
						
					})
					.catch(function(error){
						console.error(error);
						$scope.saving = false;
					});
				}
			}

			function passwordEquals(){
				debugger;
				if($scope.newPassword && $scope.newPassword2){
					if($scope.newPassword == $scope.newPassword2) return true;
					else false;
				}
			}
		}

})();
