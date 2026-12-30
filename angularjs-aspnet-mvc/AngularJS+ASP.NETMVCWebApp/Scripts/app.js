'use strict';

// Declares how the application should be bootstrapped. See: http://docs.angularjs.org/guide/module
//angular.module('app', ['ui.router', 'app.filters', 'app.services', 'app.directives', 'app.controllers'])
angular.module('app')

    // Gets executed during the provider registrations and configuration phase. Only providers and constants can be
    // injected here. This is to prevent accidental instantiation of services before they have been fully configured.
    .config(['$stateProvider', '$locationProvider', '$urlMatcherFactoryProvider', function ($stateProvider, $locationProvider, $urlMatcherFactoryProvider) {

    // MVCのルーティングと同じく、大文字と小文字、末尾の「/」の有無を区別しない（stateより先に設定する）
    $urlMatcherFactoryProvider.caseInsensitive(true);
    $urlMatcherFactoryProvider.strictMode(false);

    // UI States, URL Routing & Mapping. For more info see: https://github.com/angular-ui/ui-router
    // ------------------------------------------------------------------------------------------------------------

    $stateProvider
            .state('home', {
            url: '/',
            templateUrl: '/home/index?ajax=true',
            controller: 'HomeCtrl'

            })
            .state('about', {
                url: '/home/about',
                templateUrl: '/home/about?ajax=true',
                controller: 'AboutCtrl'
            })
            .state('contacts', {
                url: '/home/contacts',
                templateUrl: '/home/contacts?ajax=true',
                controller: 'ContactsCtrl'
                //controller: function ($scope, $injector) {
                //	console.log('require Contacts Ctrl!');
                //}
            })
            .state('login', {
                url: '/login',
                layout: 'basic',
                templateUrl: '/login?ajax=true',
                controller: 'LoginCtrl'
            })
            .state('otherwise', {
                url: '*path',
                templateUrl: '/error/notfound?ajax=true',
                controller: 'Error404Ctrl'
            });

        $locationProvider.html5Mode(true);

    }])

    // Gets executed after the injector is created and are used to kickstart the application. Only instances and constants
    // can be injected here. This is to prevent further system configuration during application run time.
    .run(['$templateCache', '$rootScope', '$state', '$stateParams', '$transitions', function ($templateCache, $rootScope, $state, $stateParams, $transitions) {

        // <ui-view> contains a pre-rendered template for the current view
        // caching it will prevent a round-trip to a server at the first page load
        var view = angular.element('#ui-view');
        $templateCache.put(view.data('tmpl-url'), view.html());

        // Allows to retrieve UI Router state information from inside templates
        $rootScope.$state = $state;
        $rootScope.$stateParams = $stateParams;

        // UI Router 1.0で$stateChangeSuccessイベントが廃止されたため、$transitionsを使う
        $transitions.onSuccess({}, function (transition) {

            // Sets the layout name, which can be used to display different layouts (header, footer etc.)
            // based on which page the user is located
            $rootScope.layout = transition.to().layout;
        });
    }]);