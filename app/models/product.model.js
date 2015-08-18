(function(){
    angular
        .module('app')
        .factory('productModel',productModel);

        productModel.$inject = ['DS'];

        function productModel(DS){

            return DS.defineResource({
                name: 'product',
                endpoint: "products",
                idAttribute: "id",
                relations:{
                    // belongsTo:{
                    // hasMany:{
                    //     category:{
                    //         localField: "categories",
                    //         // foreignKey: "products"
                    //         // localKey: "categoryId"
                    //     }
                    // }
                },
                methods:{
                    loadCategories: function(){
                        var product = this;
                        var categories = DS.getAll("category");
                        var productCategories = [];
                        categories.forEach(function(category){
                            product.categories.forEach(function(productCategoryId){
                                if (productCategoryId==parseInt(category.id)) productCategories.push(category);
                            })
                        })
                        this.categories = productCategories;
                    }
                }
            });
        }
})();