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
				$scope.customerInfo = customerInfo;
			})
			.catch(function(error){
				console.warn(error);
			});


			$scope.updateCustomer = function (){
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
					debugger;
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