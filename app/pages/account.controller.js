(function(){
	angular
		.module('app')
		.controller('Account',Account);

		Account.$inject = ['$scope',"commonData", "cartService", "utils", "security","$timeout","NewsletterService","$q","commonData"];

		function Account($scope,commonData,cartService,utils,security,$timeout,NewsletterService,$q,commonData){
			commonData.header.shrinked = true;
			commonData.header.filterBarVisible = false;
			commonData.header.breadcrumb = [];
			$scope.orderHistory = {};
			$scope.customerInfo = {};
			$scope.messageValidation = "";
			$scope.wantToSubscribe = false;
			$scope.defaultBillingAddress = null;
			$scope.defaultShippingAddress = null;
			$scope.changingBillingAddress = false;
			$scope.changingShippingAddress = false;
			$scope.countryCodes = commonData.countryCodes;
			$scope.shippingSubmit = shippingSubmit;
			$scope.billingSubmit = billingSubmit;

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
				delete $scope.customerInfo.dob;

				if(!$scope.customerInfo.email){
					setValidationMessage("Error! Email field is required");
					return;
				} else if(!$scope.customerInfo.firstname){
					setValidationMessage("Error! First name field is required");
					return;
				} else if(!$scope.customerInfo.lastname){
					setValidationMessage("Error! Last name field is required");
					return;
				} else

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

				var arrayOperations = [ cartService.editCustomerInfo($scope.customerInfo) ];
				if($scope.wantToSubscribe) arrayOperations.push(NewsletterService.subscribe($scope.customerInfo.email));

				$q.all(
					arrayOperations
				)
				.then(function(results) {
					if(results.size==2){
						if(results[0] && results[1].success){
							setValidationMessage("Account information updated correctly!");
						}else if(!results[0]){
							setValidationMessage("Error! Wrong password");
						} else if(!results[1].success){
							setValidationMessage("Error subscribing to newsletter");
						}
					}else {
						if(results[0]){
							setValidationMessage("Account information updated correctly!");
						}else {
							setValidationMessage("Error! Wrong password");
						}
					}
					delete $scope.customerInfo.oldPassword;
					delete $scope.customerInfo.newPassword;
					delete $scope.customerInfo.newPassword2;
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

			

			cartService.fetchState({bypassCache : true}).then(function(state){
				$scope.defaultBillingAddress = state.default_billing_address;
				$scope.defaultShippingAddress = state.default_shipping_address;
			})
			.catch(function(error){
				console.warn(error);
			})


			function shippingSubmit() {
				cartService.default_shipping_address = $scope.defaultShippingAddress;
				cartService.saveShippingAddress(false).then(function(result){
				})
				.catch(function(error){
					console.error(error);
				});
			}

			function billingSubmit() {
				cartService.default_billing_address = $scope.defaultBillingAddress;
				cartService.saveBillingAddress(false).then(function(result){
				})
				.catch(function(error){
					console.error(error);
				});
			}

		}

})();