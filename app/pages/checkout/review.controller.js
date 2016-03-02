(function(){
	angular
		.module("app")
		.controller("Review",Review);

		Review.$inject = [
			"$scope",
			"cartService",
			"commonData",
			"$q",
			"utils",
			"$window",
			"$rootScope"
		];

		function Review($scope,cartService,commonData,$q,utils,$window,$rootScope){

			$scope.cartService = cartService;
			$scope.creditCardTypes = cartService.creditCardTypes;
			$scope.sendError = "";
			$scope.billing_address = null;
			$scope.shipping_address = null;
			$scope.loading = false;

			$scope.sendOrder = sendOrder;
			$scope.paypalOrder = paypalOrder;
			$scope.yearsCC = [];
			$scope.monthsCC = ["01","02","03","04","05","06","07","08","09","10","11","12"];
			$scope.cvvActive = false;
			$scope.cvvImage = ["/content/images/cvv.png"];

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("Payment | PEdALED");
				utils.setSEOMetaDescription("");
				utils.setSEOMetaKeywords("payment checkout");
				utils.setSEOMetaContentLanguage("en");

				$rootScope.indexPage.title = "Payment | PEdALED";

				$rootScope.ogMeta.title = "Payment | PEdALED";
            	$rootScope.ogMeta.description = "";
				
				commonData.header.shrinked = true;
				cartService.fetchState({bypassCache:true})
				.then(function(){
					if (!cartService.items.length) window.location.href = "/#!/checkout/cart";

					$scope.billing_address = (cartService.billing_address=="default") ? cartService.default_billing_address : cartService.billing_address;
					if (cartService.shipping_address=="use_billing") $scope.shipping_address = $scope.billing_address;
					else if (cartService.shipping_address=="default") $scope.shipping_address = cartService.default_shipping_address;
					else $scope.shipping_address = cartService.shipping_address;

					return cartService.populateCart();
				})
				.then(function(){
						$scope.items = cartService.items;
				})

				generateYearsCC();
			}

			function sendOrder(){
				$scope.loading = true;

				$q(function(r){r();})
				.then(function(){
					if (!checkDateValidity()) return $q.reject("please enter a valid expiration date");
				})
				.then(cartService.savePaymentMethod)
				.then(cartService.sendOrder)
				.then(function(){
					addItemForAnalytics();
					sendTrackingTransactionAnalytics();
					sendPurchaseToFacebookPixel();
					window.location.href = "#!/checkout/complete";
				})
				.catch(function(err){
					$scope.sendError = err;
					$scope.loading = false;
				})
			}

			function checkDateValidity(){
				var month = parseInt(cartService.payment.cc_exp_month);
				var year = parseInt(cartService.payment.cc_exp_year);
				if ((month<1) || (month>12)) return false;
				else return true;
			}

			function paypalOrder(){
				$scope.loading = true;
				cartService.payment = {method:"paypal_express"};
				cartService.savePaymentMethod()
				.then(cartService.paypalRedirect)
				.catch(function(err){
					$scope.sendError = err;
					$scope.loading = false;
				})
			}

			function sendTrackingTransactionAnalytics(){
				$window.ga('ecommerce:addTransaction', {
					  'id': new Date().getTime(),
					  'revenue': cartService.totals.grand_total.value,
					  'shipping': cartService.totals.shipping.value,
					  'currency': cartService.activeStore.currency  // local currency code.
				});
				$window.ga('ecommerce:send');
			}

			function addItemForAnalytics(){
				cartService.items.forEach(function(item) {
					if(item){
						$window.ga('ecommerce:addItem', {
					    'id': item.id,
					    'name': item.name,
					    'sku': item.sku,
					    'price': item.price,
					    'quantity': item.quantity,
					    'currency': cartService.activeStore.currency // local currency code.
			  			});
					}
				});
			}

			function sendPurchaseToFacebookPixel(){

				var ids = cartService.items.map(function(item) {return item.id;});
				$window.fbq('track', 'Purchase', {
				    content_type: 'product', //either 'product' or 'product_group'
				    content_ids: ids, //array of one or more product ids in the page
				    value: cartService.totals.grand_total.value, //REQUIRED
				    currency: cartService.activeStore.currency //REQUIRED
				});
			}

			function generateYearsCC(){
				var date = new Date();
    			var year = date.getFullYear();

				for (var i = year; i < year + 10; i++) {
				   $scope.yearsCC.push(i);   
				}
			}

		}
})();