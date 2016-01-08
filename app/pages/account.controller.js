(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData", "cartService", "utils", "security","$timeout"];

		function Account($scope,commonData,cartService,utils,security,$timeout){
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [];
			$scope.orderHistory = {};
			$scope.customerInfo = {};
			$scope.messageValidation = "";

			cartService.getOrderHistory().then(function(orderHistory){
				$scope.orderHistory = orderHistory;
				getCurrencySymbol();
			})
			.catch(function(error){
				console.warn(error);
			});
		

			security.fetchAccount({bypassCache : true}).then(function(customerInfo){
				if(customerInfo.dob){
					customerInfo.dob = new Date(customerInfo.dob);
					customerInfo.day = customerInfo.dob.getDate();
					customerInfo.month = customerInfo.dob.getMonth()+1;
					customerInfo.year = customerInfo.dob.getFullYear();
				}
				$scope.customerInfo = customerInfo;
			})
			.catch(function(error){
				console.warn(error);
			});


			$scope.updateCustomer = function (){
				$scope.customerInfo.Dob = "";
				$scope.customerInfo.dob = "";

				$scope.customerInfo.Dob = new Date($scope.customerInfo.year+"-"+$scope.customerInfo.month+"-"+$scope.customerInfo.day);

				if(!$scope.customerInfo.Dob.getDate()){
					if($scope.customerInfo.year || $scope.customerInfo.month || $scope.customerInfo.day){
						setValidationMessage("Error! Wrong date");
						$scope.customerInfo.year = "";
						$scope.customerInfo.month = "";
						$scope.customerInfo.day = "";
						return;
					}
				}

				cartService.editCustomerInfo($scope.customerInfo).then(function(result) {
					if(result){
					setValidationMessage("Account information updated correctly!");
				}else{
					setValidationMessage("Error! Wrong password");
				}
					$scope.customerInfo.oldPassword = "";
					$scope.customerInfo.newPassword = "";
					$scope.customerInfo.newPassword2 = "";
				})
				.catch(function(error) {
                    setValidationMessage(error);
				});
			}

			function setValidationMessage(stringMessage){
                if (stringMessage){
                    $scope.messageValidation = stringMessage;
                    $timeout(function(){
                        $scope.messageValidation = null;
                    },5000);
                }
            }


			function getCurrencySymbol() {
				cartService.fetchStores().then(function(stores){
					var storesIndex = utils.indexBy(stores,"currency");
					$scope.orderHistory.forEach(function(singleOrderH){
						singleOrderH.symbol = storesIndex[singleOrderH.order_currency_code].symbol;
					})
				})
				.catch(function(error){
					console.warn(error);
				});
			}

			security.fet

		}

})();