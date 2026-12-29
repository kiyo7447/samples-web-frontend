"use strict";
/// <reference path="CalculationsTests.ts" />
window.onload = function () {
    var test = new tsUnit.Test(CalculationsTest);
    var result = test.run();
    //結果を画面とコンソールに表示する
    test.showResults(document.getElementById("content"), result);
    console.log(result.errors.length === 0 ? "Test Passed" : "Test Failed");
    console.log("成功:" + result.passes.length);
    console.log("失敗:" + result.errors.length);
};
