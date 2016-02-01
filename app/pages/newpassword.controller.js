(function(){
	angular
		.module('app')
		.controller('Newpassword',Account);

		Account.$inject = ['$scope',"commonData", "cartService", "utils", "security","NewsletterService","$q"];

		function Newpassword($scope,commonData,cartService,utils,security,NewsletterService,$q){
			$scope.newPassword = "";
			$scope.newPassword2 = "";
			$scope.setNewPassword = setNewPassword;

			initialize();

			function initialize() {

			}

			function setNewPassword(){

				if(passwordEquals){
					
				}else{
					
				}

			}

			function passwordEquals(){
				if(newPassword && newPassword2){
					if(newPassword == newPassword2) return true;
					else false;
				}
			}
		}

})();
