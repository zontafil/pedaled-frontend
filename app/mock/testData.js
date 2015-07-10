(function(){


    var testData = {
        products: getProducts(),
        categories: getCategories()
    }
    
    angular
        .module('app')
        .constant('testData',testData);

    function getCategories(){
    	return {
    		"1":{
    			entity_id: "1",
    			name: "Jacket",
    			display_name: "Jackets",
    			image_url: "/content/images_api/categories/jacket.jpg",
    			short_description: "Cycling specific product",
    			position: 1,
    			description: "Our jersey collection satisfies the needs of every type of ride. From winter training to the hottest."
    		},
    		"2":{
    			entity_id: "2",
    			name: "Shirt",
    			display_name: "Shirts",
    			short_description: "Cycling specific product",
    			image_url: "/content/images_api/categories/shirt.jpg",
    			description: "Our jersey collection satisfies the needs of every type of ride. From winter training to the hottest.",
    			position: 0
    		}
    	}
    }

    function getProducts(){
    	return {
		  "1": {
		    "entity_id": "1",
		    "category": 1,
		    "type_id": "simple",
		    "sku": "123123123",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocket",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocket",
		    "meta_keyword": null,
		    "name": "Kaido Jersey",
		    "subname": "Waterproof jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 110,
		    "regular_price_without_tax": 110,
		    "final_price_with_tax": 110,
		    "final_price_without_tax": 110,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/jacket2.png"
		  },
		  "2": {
		    "entity_id": "2",
		    "category": 1,
		    "type_id": "simple",
		    "sku": "1234-WHT-XL",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "meta_keyword": null,
		    "name": "Kanaya",
		    "subname": "Waterproof jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 200,
		    "regular_price_without_tax": 200,
		    "final_price_with_tax": 200,
		    "final_price_without_tax": 200,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/jacket1.png"
		  },
		  "3": {
		    "entity_id": "3",
		    "category": 1,
		    "type_id": "simple",
		    "sku": "1234-WHT-XL",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "meta_keyword": null,
		    "name": "Hacking Jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 200,
		    "regular_price_without_tax": 200,
		    "final_price_with_tax": 200,
		    "final_price_without_tax": 200,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/jacket3.png"
		  },
		  "4": {
		    "entity_id": "4",
		    "category": 2,
		    "type_id": "simple",
		    "sku": "1234-WHT-XL",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "meta_keyword": null,
		    "name": "Hacking Jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 200,
		    "regular_price_without_tax": 200,
		    "final_price_with_tax": 200,
		    "final_price_without_tax": 200,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/shirt1.png"
		  },
		  "5": {
		    "entity_id": "5",
		    "category": 2,
		    "type_id": "simple",
		    "sku": "1234-WHT-XL",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "meta_keyword": null,
		    "name": "Hacking Jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 200,
		    "regular_price_without_tax": 200,
		    "final_price_with_tax": 200,
		    "final_price_without_tax": 200,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/shirt2.png"
		  },
		  "6": {
		    "entity_id": "6",
		    "category": 2,
		    "type_id": "simple",
		    "sku": "1234-WHT-XL",
		    "description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "short_description": "Our Gufo Jacket is a packable, lightweight cycling windbreaker with a regular or snug fit, flexible for sport or casual use. Featuring a longer cut back, with a larger rear pocketa",
		    "meta_keyword": null,
		    "name": "Hacking Jacket",
		    "meta_title": null,
		    "meta_description": null,
		    "regular_price_with_tax": 200,
		    "regular_price_without_tax": 200,
		    "final_price_with_tax": 200,
		    "final_price_without_tax": 200,
		    "is_saleable": true,
		    "image_url": "/content/images_api/products/shirt3.png"
		  },

		}
    }

})();
