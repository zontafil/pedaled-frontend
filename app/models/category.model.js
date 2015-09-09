(function(){
    angular
        .module('app')
        .factory('categoryModel',categoryModel);

        categoryModel.$inject = ['DS'];

        function categoryModel(DS){

            return DS.defineResource({
                name: 'category',
                endpoint: "categories",
                idAttribute: "id",
                relations:{
                    hasMany:{
                        product:{
                            localField: "products",
                            foreignKey: "categoryId"
                        }
                    }
                },
                beforeInject: function(resource,attrs){
                    //TODO: 
                    //INJECT ADDITIONAL PROPERTIES. TO REMOVE WHEN REAL BACKEND IS COMPLETE
                    attrs.forEach(function(category){
                        if (!category.position) category.position = Math.trunc(Math.random()*3);
                    })
                },
                methods:{
                    loadProducts: function(){
                        var category = this;
                        var categoryProducts = [];
                        var products = DS.getAll("product");
                        products.forEach(function(product){
                            if (product.categories) product.categories.forEach(function(cat){
                                if (cat==category.id) categoryProducts.push(product);
                            })
                        })
                        this.products = categoryProducts;
                    }
                }
            });
        }
})();