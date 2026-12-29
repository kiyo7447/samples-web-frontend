/// <reference path="_references.js" />
/// <reference path="controllers.js" />

'use strict';

describe('Controllers: HomeCtrl', function () {
    var $scope, ctrl;

    beforeEach(module('app'));

    beforeEach(inject(function ($rootScope, $controller) {
        $scope = $rootScope.$new();
        ctrl = $controller('HomeCtrl', { $scope: $scope });
    }));

    it('should set a page title', function () {
        expect($scope.$root.title).toBe('Home Title | Set Angular');
    });
});

// AboutCtrlとContactsCtrlは、画面（cshtml）が読み込まれたときにaddControllerで登録される
describe('addController', function () {
    beforeEach(module('app'));

    it('should register a controller after bootstrap', inject(function ($rootScope, $controller) {
        app.addController('LazyCtrl', ['$scope', function ($scope) {
            $scope.message = 'lazy';
        }], true);

        var $scope = $rootScope.$new();
        $controller('LazyCtrl', { $scope: $scope });

        expect($scope.message).toBe('lazy');
    }));
});

describe('Controllers: LoginCtrl', function () {
    var $scope, ctrl;

    beforeEach(module('app'));

    beforeEach(inject(function ($rootScope, $controller) {
        $scope = $rootScope.$new();
        ctrl = $controller('LoginCtrl', { $scope: $scope });
    }));

    it('should set a page title', function () {
        expect($scope.$root.title).toBe('AngularJS SPA | Sign In');
    });
});

describe('Controllers: Error404Ctrl', function () {
    var $scope, ctrl;

    beforeEach(module('app'));

    beforeEach(inject(function ($rootScope, $controller) {
        $scope = $rootScope.$new();
        ctrl = $controller('Error404Ctrl', { $scope: $scope });
    }));

    it('should set a page title', function () {
        expect($scope.$root.title).toBe('Error 404: Page Not Found');
    });
});