(function(){
	angular
		.module("app")
		.factory("cartService",cartService);

		cartService.$inject = [
			"commonData",
			"$http",
			"config",
			"$q",
			"productModel",
			"security"
		];

		function cartService(commonData,$http,config,$q,productModel,security){
			var service = {
				items: [],
				subTotal: 0,
				fetchState: fetchState,
				totals: {},
				billing_address: {},
				default_billing_address: {},
				default_shipping_address: {},
				shipping_address: {},
				shipping_address_validation: null,
				shipping_methods: [],
				payment_methods: [],
				payment_method: null,
				payment: {},
				creditCardTypes: getCreditCardTypes(),

				addToCart: addToCart,
				fetchBasket: fetchBasket,
				removeItem: removeItem,
				saveBillingAddress: saveBillingAddress,
				saveShippingAddress: saveShippingAddress,
				saveShippingMethod: saveShippingMethod,
				savePaymentMethod: savePaymentMethod,
				sendOrder: sendOrder,
			};


			//REMOVE ME
			service.payment = {method:"authnetcim"};
			// service.payment = {
			// 	cc_cid: "311",
			// 	cc_exp_month: "11",
			// 	cc_exp_year: "2018",
			// 	cc_number: "5571695457178866",
			// 	cc_owner: "Filippo Zonta",
			// 	cc_type: "MC",
			// 	method: "authnetcim"
			// }

			return service;

			function fetchBasket(){
				return $http.get(config.API.basePath+"/basket",{withCredentials:true})
					.then(function(data){
						if ((!data) || (!data.data)){
							service.items = [];
							service.subTotal = 0;
						}
						else{
							service.items = data.data.items || [];
							service.subTotal = data.data.subTotal || 0;
						}

						return populateProducts(service.items);
					});
				
			}

			function addToCart(productId,quantity){
				if ((!productId) || (!quantity)) return $q.reject("missing productId or quantity");

				return $http.get(config.API.basePath+"/basket/add/"+productId+"/"+quantity,{withCredentials:true})
					.then(fetchBasket);
			}

			function populateProducts(products){
				if (products){
					var promises = [];
					products.forEach(function(product){
						promises.push(populateProduct(product));
					});
					return $q.all(promises);
				}
			}

			function saveBillingAddress(register){

				//register: boolean
				if (register) return $http.post(config.API.basePath+"/account/register",{customer: service.billing_address},{withCredentials:true}).then(cb);
				else return $http.post(config.API.basePath+"/checkout/setBillingAddress",{address: service.billing_address},{withCredentials:true}).then(cb);

				function cb(data){
					if (register){
						if (!data.data.success) return $q.reject(data.data.error);
						else{
							security.user = data.data.model;
							return security.user;
						}
					}
					else{
						if ((data) && (data.data)) service.billing_address = data.data.billing_address;
						else service.billing_address = {};
						if (!data.data.billing_address) return $q.reject(data.data.error);
						else return service.billing_address;
					}
				}
			}
			function saveShippingAddress(){
				return $http.post(config.API.basePath+"/checkout/setShippingAddress",{
						address: service.shipping_address
					},{withCredentials:true})
					.then(function(data){
						if ((data) && (data.data)) return saveStateFromData(data.data);
						else return $q.reject("unknown error");
					})
					.then(function(){
						if (typeof service.shipping_address_validation=="string") return $q.reject(service.shipping_address_validation);
						else return buildState();
					})
					.catch(function(err){
						console.warn("Error saving shipping address: "+err);
						return $q.reject(err);
					})
			}

			function populateProduct(product){
				if (product){
					var promises = [productModel.find(product.id)];
					if (product.parentId) promises.push(productModel.find(product.parentId));
					return $q.all(promises)
					.then(function(productsObj){
						return $q.all([
							productsObj[0].loadAttributes(),
							productsObj[1].loadAttributes()
						])
					})
					.then(function(productsObj){
						product.productObj = productsObj[0] || {};
						product.parentObj = productsObj[1] || {};
						return product;
					});
				}
			}

			function fetchState(options){
				options = options || {};
				if ((!options.bypassCache) && (service.stateLoaded)) return $q(function(resolve){resolve(buildState())});
				else return $http.get(config.API.basePath+"checkout/state",{withCredentials:true})
					.then(function(state){
						initialize();
						if ((state) && (state.data)) return saveStateFromData(state.data);
					})
					.then(function(){
						return buildState();
					})
					.catch(function(err){
						console.warn("Error fetching state: "+err);
						return $q.reject(err);
					})

			}

			function saveShippingMethod(){
				if ((!service.shipping_method) && (service.shipping_methods.length)) service.shipping_method = service.shipping_methods[0].id;

				if (!service.shipping_method) {
					console.warn("invalid id");
					return $q.reject("Can't set shipping method: invalid id");
				}
				else{
					return $http.post(config.API.basePath+"checkout/setShippingMethod",{code:service.shipping_method},{withCredentials:true})
						.then(function(data){
							if (data.data) return saveStateFromData(data.data);
							else return $q.reject("unknown error");
						})
						.catch(function(err){
							console.warn("Can't set shipping method: "+err);
							return $q.reject(err);
						})
				}
			}

			function savePaymentMethod(){
				return $http.post(config.API.basePath+"checkout/setPaymentMethod",{payment:service.payment},{withCredentials:true})
					.then(function(data){
						if ((data) && (data.data)) return saveStateFromData(data.data);
					})
					.then(function(){
						return buildState();
					})
					.catch(function(err){
						console.warn("Can't set payment method: "+err);
						return $q.reject(err);
					})
			}

			function sendOrder(){
				return $http.post(config.API.basePath+"checkout/send",{payment:service.payment},{withCredentials:true})
					.then(function(status){
						if (!status.data.success) return $q.reject(status.data.message);
						else service.fetchState();
					})
					.catch(function(err){
						console.warn("Can't send order: "+err);
						return $q.reject(err);
					});
			}

			function saveStateFromData(data){
				service.stateLoaded = true;
				return $q(function(resolve,reject){
					if (data){
						service.billing_address = data.billing_address;
						service.default_billing_address = data.default_billing_address;
						service.default_shipping_address = data.default_shipping_address;
						service.shipping_address = data.shipping_address;
						service.payment_methods = data.payment_methods;
						service.payment_method = data.payment_method;
						service.shipping_methods = data.shipping_methods;
						service.shipping_method = data.shipping_method;
						service.subTotal = data.cart.grandTotal;
						service.totals = data.totals;
						service.shipping_address_validation = data.shipping_address_validation;
						populateProducts(data.cart.items)
						.then(function(items){
							service.items = items;
							resolve(buildState());
						})
					}
					else reject("data missing");					
				})
			}

			function buildState(){
				return {
					default_billing_address: service.default_billing_address,
					default_shipping_address: service.default_shipping_address,
					billing_address: service.billing_address,
					shipping_address: service.shipping_address,
					payment_methods: service.payment_methods,
					payment_method: service.payment_method,
					totals: service.totals,
					cart:{
						items: service.items,
						subTotal: service.subTotal
					}
				}
			}

			function getCreditCardTypes(){
				return [
					{
						id: "MC",
						name: "Mastercard"
					},
					{
						id: "VI",
						name: "Visa"
					},
					{
						id: "AE",
						name: "American Express"
					}
				];
			}

			function removeItem(id){
				if (id) return $http.get(config.API.basePath+"basket/remove/"+id,{withCredentials:true})
					.then(function(data){
						if ((data.data) && (data.data.models)){
							service.grandTotal = data.data.models.grandTotal;
							updateItemsQuantities(data.data.models.items);
							service.subTotal = data.data.models.subTotal;
						}
					})
					.catch(function(err){
						console.warn("can't remove cart item: "+err);
						return $q.reject(err);
					})
			}

			function updateItemsQuantities(itemsNew){
				service.items.forEach(function(item,i){
					var toDelete = true;
					itemsNew.forEach(function(itemNew){
						if (item.id==itemNew.id) item.quantity = itemNew.quantity;
					})
					if (toDelete) service.items.splice(i,1);
				})
			}

			function initialize(){
				service.items = [];
				service.subTotal = 0;
				service.fetchState = fetchState;
				service.billing_address = {};
				service.shipping_address = {};
				service.totals = {};
			}

		}
})();