(function(){
    angular
        .module('app')
        .factory('categoryModel',categoryModel);

        categoryModel.$inject = ['DS'];

        function categoryModel(DS){

            return DS.defineResource({
                name: 'category',
                endpoint: "categories",
                idAttribute: "entity_id",
                relations:{
                    product:{
                        localField: "products",
                        foreignKey: "categoryId"
                    }
                },
                methods:{
                    loadProducts: function(){
                        var category = this;
                        var categoryProducts = [];
                        var products = DS.getAll("product");
                        products.forEach(function(product){
                            if (product.categoryId==parseInt(category.entity_id)) categoryProducts.push(product);
                        })
                        this.products = categoryProducts;
                    }
                }
            });
        }
})();