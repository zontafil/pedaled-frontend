(function(){
  angular
    .module('app')
    .config(function ($routeProvider) {
      $routeProvider
        .when('/', {
          templateUrl: 'pages/home.html',
          controller: 'Home',
        })
        .when('/products', {
          templateUrl: 'pages/products.html',
          controller: 'Products',
        })
    });  
})();
