(function(){
	angular
		.module("app")
		.filter("product",product);

		function product(){
			return function(items,filter){
				var out = [];
				console.log("asdada")

				if ((!filter) || (!items)) return items;
				else {
					items.forEach(function(item){
						var valid = true;
						if (filter.color){
							valid = false;
							debugger
							item.color.forEach(function(color){
								if (filter.color.id==color.id) valid = true;
							})
						}


						if (valid) out.push(item);
					})
				}

				console.log(out.length)

				return out;
			}
		}
})();