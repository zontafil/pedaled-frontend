// Backend mocking with fake data

(function(){
    angular
        .module('app')
        .run(mockBackend);

    mockBackend.$inject = ['$httpBackend','testData','config'];

    function mockBackend($httpBackend,testData,config){
        // PRODUCTS AND CATEGORIES
            var productRegexp = new RegExp(/rest\/products\/([0-9]+)/);
           $httpBackend.whenGET(productRegexp).respond(function(method,url,data){
                var id = url.match(productRegexp)[1];
               return [200,testData.products[id],{}];
           })
           $httpBackend.whenGET(/rest\/products/).respond(function(method,url,data){
               return [200,testData.products,{}];
           })
           $httpBackend.whenGET(/rest\/categories/).respond(function(method,url,data){
               return [200,testData.categories,{}];
           })
        // DEFAULT
            $httpBackend.whenGET(/.*/).passThrough();
            $httpBackend.whenPOST(/.*/).passThrough();
            $httpBackend.whenPUT(/.*/).passThrough();
            $httpBackend.whenDELETE(/.*/).passThrough();
    }

})();