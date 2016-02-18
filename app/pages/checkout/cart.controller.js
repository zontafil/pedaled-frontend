(function(){
	angular
		.module("app")
		.controller("Cart",Cart);

		Cart.$inject = [
			"$scope",
			"commonData",
			"cartService",
			"security",
			"$q",
			"utils",
			"config",
			"$window",
			"$rootScope"
		];

		function Cart($scope,commonData,cartService,security,$q,utils,config,$window,$rootScope){

			$scope.cartService = cartService;
			$scope.total = {price:0};
			$scope.loading = false;
			$scope.error = null;

			//methods
			$scope.decQuantity = decQuantity;
			$scope.incQuantity = incQuantity;
			$scope.quantityChanged = quantityChanged;
			$scope.openNextPage = openNextPage;
			$scope.changePage = changePage;
			$scope.removeItem = removeItem;
			$scope.indexColor = 0;
			$scope.sendCouponCode = sendCouponCode;
			$scope.applyingCoupon = false;

			initialize();

			function initialize(){
				utils.setSEOMetaTitle("Cart | PEdALED");
				utils.setSEOMetaDescription("");
				utils.setSEOMetaKeywords("cart checkout");
				utils.setSEOMetaContentLanguage("en");
				$rootScope.indexPage.title = "Cart | PEdALED";

				$rootScope.ogMeta.title = "Cart | PEdALED";
                $rootScope.ogMeta.description = "";
				
				commonData.header.shrinked = true;
				commonData.header.filterBarVisible = false;
				commonData.header.breadcrumbVisible = false;

				cartService.itemsPopulated = false;
				cartService.fetchState({bypassCache:true})
				.then(function(){
					return cartService.populateCart();
				})
				.then(function(){
					cartService.items.forEach(function(item,i){
						cartService.items[i].indexColorImageSelected = searchGalleryForColor(item);
					});
					$scope.totals = cartService.totals;
				})

			}

			function decQuantity(item){
				if (item){
					if (item.quantity<=0) item.quantity=0;
					else item.quantity--;
				}
				quantityChanged(item);
			}
			function incQuantity(item){
				if (item) item.quantity++;
				quantityChanged(item);
			}

			function quantityChanged(item){
				if (item) {
					item.changed = true;
					computeManualTotals();
				}
			}

			function computeManualTotals(){
				// if a discount is active
				if(cartService.activeCoupon){

					cartService.itemsPopulated = false;

					$scope.totals.discount = "";

					sendCouponCode(cartService.activeCoupon,true)	
					.then(function(){
						cartService.items.forEach(function(item,i){
							cartService.items[i].indexColorImageSelected = searchGalleryForColor(item);
						});
						$scope.totals = cartService.totals;
						cartService.itemsPopulated = true;
					})
					.catch(function(err){
						$scope.error = err;
					})

				}
				else{
					var total = 0;
					cartService.items.forEach(function(item){
						total+= item.price*item.quantity;
					});
					cartService.grandTotal = total;
					$scope.totals.grand_total = {value: cartService.grandTotal};
					$scope.totals.subtotal = {value: cartService.grandTotal};
					$scope.totals.discount = null;
				}
			}

			function removeItem(itemId){
				if (itemId){
					cartService.itemsPopulated = false;
					cartService.removeItem(itemId)
					.then(function(){
						cartService.itemsPopulated = true;
						$scope.totals.grand_total = {value: service.grandTotal};
						$scope.totals.subtotal = {value: service.grandTotal};
					})
				}
			}

			function openNextPage(){

				$scope.loading = true;

				//check if some items are changed, and save them (magento requires to delete and readd the products)
				var itemsToSave = angular.copy(cartService.items).filter(function(item){
						if (item.changed) return true;
						else return false;
					});

				$q.all(itemsToSave.map(function(item){
					return cartService.removeItem(item.itemId);
				}))
				.then(function(){
					return $q.all(itemsToSave.map(function(item){
						return cartService.addToCart(item.id,item.quantity);
					}))
				})
				.then(function(){
					var ids = cartService.items.map(function(item) {return item.id;});
					$window.fbq('track', 'InitiateCheckout', {
				        content_ids: ids,
				        num_items: cartService.items.length,
				        content_type: 'product',
				        value: cartService.totals.grand_total.value, //OPTIONAL, but highly recommended
				        currency: cartService.activeStore.currency //REQUIRED if you pass a value
				    });
					window.location.href = (security.isAuthenticated()) ? "#!/checkout/billing" : "#!/checkout/signin";
				})
				.catch(function(err){
					$scope.error = err;
				})


			}
			function changePage(page,item){
				if (page) window.location.href = page;
			}

			function searchGalleryForColor(item){
				var color = item.productObj.color;
				//color: color object || color string/number
				if (typeof color == "string") color = parseInt(color);
				var colorIndex = null;
				if (color){
					item.parentObj.gallery.forEach(function(galleryItem,i){
						if (typeof colorIndex=="number") return;
						var filename = galleryItem.replace(/^.*\/|\.[^.]*$/g, '');
						var galleryColorId;
						if(isNumber(filename.slice(9,13))){ 
							galleryColorId = parseInt(filename.slice(9,13));
						} else {
							galleryColorId = parseInt(filename.slice(9,11));
						}
						var galleryColor;
						if(!isNumber(galleryColorId)){
							galleryColor = galleryColorId;
						}else {
							galleryColor = config.colors[galleryColorId];
						}

						if ((typeof color == "number") && (color==galleryColorId)) colorIndex = i; 
						else{
							var galleryColors = config.colors[galleryColorId];
							if (galleryColors) galleryColors.forEach(function(galleryColor){
								if (galleryColor.string==color.admin_label) colorIndex = i;
							})
						}
					})
				}
				return colorIndex || 0;
			}

			function isNumber (o) {
					return ! isNaN (o-0) && o !== null && o !== "" && o !== false;
			}

			function sendCouponCode(code,updatingCart){
				if(!updatingCart) $scope.applyingCoupon = true;
				cartService.activeCoupon = code;
				cartService.itemsPopulated = false;

				var itemsToSave = angular.copy(cartService.items).filter(function(item){
						if (item.changed) return true;
						else return false;
					});

				$q.all(itemsToSave.map(function(item){
					return cartService.removeItem(item.itemId);
				}))
				.then(function(){
					return $q.all(itemsToSave.map(function(item){
						return cartService.addToCart(item.id,item.quantity);
					}))
				})
				.then(function(){
					return cartService.sendCouponCode(code);
				})
				.then(function(){
					cartService.itemsPopulated = true;
					cartService.items.forEach(function(item,i){
						cartService.items[i].indexColorImageSelected = searchGalleryForColor(item);
					});
					$scope.totals = cartService.totals;
					$scope.applyingCoupon = false;
					$scope.code = "";
					cartService.itemsPopulated = true;
				})
				.catch(function(error){
					console.warn(error);
					$scope.error = error;
					$scope.code = "";
					$scope.applyingCoupon = false;
					cartService.itemsPopulated = true;
				});
			}

		}
})();