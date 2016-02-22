(function(){
	angular
		.module("app")
		.controller("Billing",Billing);

		Billing.$inject = [
			"$scope",
			"commonData",
			"config",
			"cartService",
			"$routeParams",
			"security",
			"$q",
			"NewsletterService",
			"utils",
			"$window",
			"$rootScope"
		];

		function Billing($scope,commonData,config,cartService,$routeParams, security, $q, NewsletterService,utils,$window,$rootScope){

			$scope.cartService = cartService;
			$scope.countryCodes = commonData.countryCodes;
			$scope.register = false;
			$scope.useBillingForShipping = false;
			$scope.defaultBilling = false;
			$scope.billing_address = null;	
			$scope.loading = false;
			$scope.newsletterSubscribe = false;
			$scope.regions = null;
			$scope.isCorrectStore = isCorrectStore;
			$scope.changeToCorrectStore = changeToCorrectStore;
			$scope.wrongStore = 0;
			$scope.correctStore = {};

			//methods
			$scope.isAuthenticated = security.isAuthenticated;
			$scope.formSubmit = formSubmit;
			$scope.getRegions = getRegions;
			$scope.labelFiscalCode = "Tax/VAT Number";

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("Billing page | PEdALED");
				utils.setSEOMetaDescription("");
				utils.setSEOMetaKeywords("billing checkout");
				utils.setSEOMetaContentLanguage("en");
				$rootScope.indexPage.title = "Billing page | PEdALED";

				$rootScope.ogMeta.title = "Billing page | PEdALED";
				
				commonData.header.shrinked = true;
				cartService.fetchState()
				.then(function(state){
					if (!cartService.items.length) window.location.href = "/#!/checkout/cart";
					if (state.shipping_address=="use_billing") $scope.useBillingForShipping = true;
					$scope.billing_address = (state.billing_address=="default") ? angular.copy(state.default_billing_address): state.billing_address;
					$scope.getRegions();
				})

				if ($routeParams.param=="register") $scope.register = true;
			}

			function formSubmit(defaultBilling){

				if (defaultBilling) cartService.billing_address = $scope.billing_address = "default";
				if (defaultBilling) {
					// $scope.billing_address = cartService.default_billing_address;
					$scope.useBillingForShipping = false;
				}

				if ($scope.useBillingForShipping) cartService.shipping_address = "use_billing";
				else cartService.shipping_address = {};

				$scope.loading = true;

				$q(function(r){r()})
				.then(function(){
					//make VAT required for IT country
					if ((cartService.billing_address.country_id=="IT") && (!cartService.billing_address.vat_id)) return $q.reject("Tax/VAT number is required");
				})
				.then(function(){
					if ($scope.register) {
						cartService.billing_address.is_default_billing = true;
						cartService.billing_address.is_default_shipping = true;
						return cartService.saveBillingAddress(true);
					}
					else return true;
				})
				.then(function(){
					cartService.billing_address = $scope.billing_address;
					return cartService.saveBillingAddress();	
				})
				// .then(cartService.saveShippingAddress)
				.then(function(){
					// if ($scope.useBillingForShipping) console.log("use billing for shipping")
					if ($scope.useBillingForShipping) return cartService.saveShippingAddress();
					else return true;
				})
				.then(function(){
					if ($scope.useBillingForShipping) console.log("use billing for shipping")
					if ($scope.useBillingForShipping) return cartService.saveShippingMethod();
					else return true;
				})
				.then(function(){
					if ($scope.newsletterSubscribe){
						if (!cartService.billing_address.email) console.warn("Can't subscribe to the newsletter: missing email");
						else return NewsletterService.subscribe(cartService.billing_address.email)
							.catch(function(err){
								console.warn("can't subscribe to the newsletter: "+err);
								return true;
							})
					}
					else return true;
				})
				.then(function(){
					var ids = cartService.items.map(function(item) {return item.id;});
					$window.fbq('track', 'AddPaymentInfo', {
					    content_type: 'product', //either 'product' or 'product_group'
					    content_ids: ids, //array of one or more product ids in the page
					    value: cartService.totals.grand_total.value, //REQUIRED
					    currency: cartService.activeStore.currency //REQUIRED
					});
					

					if ($scope.useBillingForShipping) window.location.href = "#!/checkout/payment";
					else window.location.href = "#!/checkout/shipping";
				})
				.catch(function(err){
					if ((typeof err=="object") && (err.length)) err = err[0];

					$scope.validationError = err;

					$scope.loading = false;
				})
			}


			function getRegions(){
				$scope.regions = null;
				if($scope.billing_address.country_id == 'IT') $scope.labelFiscalCode = "Fiscal code";
				else $scope.labelFiscalCode = "Tax/VAT Number";
				
				cartService.getRegionsByCountry($scope.billing_address.country_id)
				.then(function(regions){
					if(regions) $scope.regions = regions;
					else $scope.regions = null;

					isCorrectStore();
				})
			}

			function isCorrectStore(){
				if($scope.billing_address){
					if( $scope.billing_address.country_id == "GB" ||		// UK
						$scope.billing_address.country_id == "IE"){	// Irland

						if(cartService.activeStore.code != "gb"){
							$scope.wrongStore = 1;
							$scope.correctStore = utils.indexBy(cartService.stores,"code")["gb"];
						}else{
							$scope.wrongStore = 0;
							$scope.correctStore = {};
						}

					}else if($scope.billing_address.country_id == "US"){
						if(cartService.activeStore.code != "us"){
							$scope.wrongStore = 1;
							$scope.correctStore = utils.indexBy(cartService.stores,"code")["us"];
						}else{
							$scope.wrongStore = 0;
							$scope.correctStore = {};
						}
					}else if($scope.billing_address.country_id == "DE"){
						if(cartService.activeStore.code != "eu"){
							$scope.wrongStore = 1;
							$scope.correctStore = utils.indexBy(cartService.stores,"code")["eu"];
						}else{
							$scope.wrongStore = 0;
							$scope.correctStore = {};
						}
					}else if($scope.billing_address.country_id == "JP"){
						if(cartService.activeStore.code != "jp"){
							$scope.wrongStore = 1;
							$scope.correctStore = utils.indexBy(cartService.stores,"code")["jp"];
						}else{
							$scope.wrongStore = 0;
							$scope.correctStore = {};
						}
					}else{
						$scope.wrongStore = 0;
						$scope.correctStore = {};
					}
				}
			}

			function changeToCorrectStore(){
				if($scope.correctStore){
					window.location.href = "#!/checkout/cart";
					cartService.setActiveStore($scope.correctStore,false)
					.then(function(){
					});

				}
			}

		}
})();


