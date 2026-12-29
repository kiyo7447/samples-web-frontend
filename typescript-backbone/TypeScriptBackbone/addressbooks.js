"use strict";
/// <reference path="Scripts/typings/unitepos/unitepos.d.ts" />
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
/*

HTML1300: ナビゲーションが発生しました。
ファイル: localhost:32921
Address.constructor1
    ModelCommon.constructor1
        ModelBase.constructor1

        Address.defaults
            ModelCommon.defaults
                ModelBase.defaults

        Address.initialize1
            ModelCommon.initialize1
                ModelBase.initialize1
                ModelBase.initialize2
            ModelCommon.initialize2
        Address.initialize2

        ModelBase.constructor2
    ModelCommon.constructor2

    model name:ddddddd
    model test:Address test data
    model testbase:ModelBase test data
    model testcommon:ModelCommon test data

Address.constructor2

 */
var ModelBase = /** @class */ (function (_super) {
    __extends(ModelBase, _super);
    function ModelBase(options) {
        var _this = this;
        console.log("ModelBase.constructor1");
        _this = _super.call(this, options) || this;
        console.log("ModelBase.constructor2");
        return _this;
    }
    ModelBase.prototype.defaults = function () {
        console.log("ModelBase.defaults");
        return {
            testbase: "ModelBase test data"
        };
    };
    ModelBase.prototype.initialize = function (model) {
        console.log("ModelBase.initialize1");
        //
        console.log("ModelBase.initialize2");
    };
    ModelBase.prototype.baseMethod = function (msg) {
        return msg + ":base ok";
    };
    return ModelBase;
}(Backbone.Model));
var ModelCommon = /** @class */ (function (_super) {
    __extends(ModelCommon, _super);
    function ModelCommon(options) {
        var _this = this;
        console.log("ModelCommon.constructor1");
        _this = _super.call(this, options) || this;
        console.log("ModelCommon.constructor2");
        return _this;
    }
    ModelCommon.prototype.defaults = function () {
        console.log("ModelCommon.defaults");
        return _.defaults({
            testcommon: "ModelCommon test data"
        }, _.result(ModelBase.prototype, "defaults"));
    };
    ModelCommon.prototype.initialize = function (model) {
        console.log("ModelCommon.initialize1");
        _super.prototype.initialize.call(this, model);
        console.log("ModelCommon.initialize2");
    };
    ModelCommon.prototype.commonMethod = function (msg) {
        return msg + ":common ok";
    };
    return ModelCommon;
}(ModelBase));
//Backbone.Modelを継承したAddressクラスを定義
var Address = /** @class */ (function (_super) {
    __extends(Address, _super);
    //初期化
    function Address(options) {
        var _this = this;
        console.log("Address.constructor1");
        _this = _super.call(this, options) || this;
        if (!_this.get("name")) {
            _this.set({ name: _this.defaults().name });
        }
        console.log("model name:" + _this.get("name"));
        console.log("model test:" + _this.get("test"));
        console.log("model testbase:" + _this.get("testbase"));
        console.log("model testcommon:" + _this.get("testcommon"));
        console.log("Address.constructor2");
        return _this;
    }
    //デフォルト値
    Address.prototype.defaults = function () {
        console.log("Address.defaults");
        //親の値は使わない
        //return {
        //	name: "",
        //	test: "Address test data"
        //};
        //サイト通りにやったが継承はしない
        //http://tsmd.hateblo.jp/entry/2013/03/21/183311
        return _.defaults({
            name: "",
            test: "Address test data"
        }, _.result(ModelCommon.prototype, "defaults"));
    };
    Address.prototype.initialize = function (model) {
        console.log("Address.initialize1");
        _super.prototype.initialize.call(this, model);
        console.log("Address.initialize2");
    };
    //バリデーション
    //http://qiita.com/yuku_t/items/cdffdff4ddb74747be7e
    Address.prototype.validate = function (attributes) {
        var errors = [];
        var name = attributes.name;
        if (!name || name === this.defaults().name) {
            //return "Error!";
            errors.push({ attr: "name", message: "入力値が空です。" });
        }
        if (errors.length)
            return errors;
    };
    return Address;
}(ModelCommon));
//
var AddressCollection = /** @class */ (function (_super) {
    __extends(AddressCollection, _super);
    function AddressCollection() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.model = Address;
        //addressbook-sampleというキーでlocalStorageを使う
        _this.localStorage = new Store("addressbook-sample");
        return _this;
    }
    return AddressCollection;
}(Backbone.Collection));
var g_Addresses = new AddressCollection();
//エラーメッセージを表示する。空の配列を渡すと消える。
//#msgはAddressViewの要素（li）の外にあるため、this.$("#msg")では見つからず、$("#msg")で探す。
function showMessage(errors) {
    $("#msg").text(_.pluck(errors, "message").join(" "));
}
var AddressView = /** @class */ (function (_super) {
    __extends(AddressView, _super);
    function AddressView(options) {
        //Backbone.Viewは、コンストラクターの中で要素の作成とイベントの登録を行う。
        //super()より前にthisは使えないため、オプションとして渡す。
        var _this = _super.call(this, _.extend({
            tagName: "li",
            events: {
                "dblclick label.name": "_rename",
                "click button.delete": "_clear"
            }
        }, options)) || this;
        _this.model.bind("change", _this._render, _this);
        _this.model.bind("destroy", _this.remove, _this);
        _this.model.bind("invalid", _this._renderMessage, _this);
        return _this;
    }
    AddressView.prototype._render = function () {
        //名前はtext()で入れる。HTMLとして解釈されないため、タグを入力されても安全
        var name = $('<label class="name"></label>').text(this.model.get("name"));
        var button = $('<button class="delete">Delete</button>');
        this.$el.empty().append(name).append(button);
        return this;
    };
    //検証に失敗したとき（invalidイベント）に呼ばれる
    AddressView.prototype._renderMessage = function (model, errors) {
        showMessage(errors);
    };
    AddressView.prototype._rename = function () {
        var newName = window.prompt("新しい名前を入力してください。", this.model.get("name"));
        //キャンセルするとnullが返る
        if (newName === null)
            return;
        showMessage([]);
        //saveはvalidateを呼び、失敗すると保存せずにfalseを返す
        this.model.save("name", newName);
    };
    AddressView.prototype._clear = function () {
        this.model.destroy();
    };
    return AddressView;
}(Backbone.View));
var AppView = /** @class */ (function (_super) {
    __extends(AppView, _super);
    function AppView(options) {
        var _this = _super.call(this, options) || this;
        _this.events = {
            "keypress #new-address": "_keyPress",
            "click #delete-all": "_deleteAll"
        };
        //this.model = options.model;
        _this.setElement($("#app"), true);
        _this.input = _this.$("#new-address");
        g_Addresses.bind("add", _this._add, _this);
        g_Addresses.bind("reset", _this._addAll, _this);
        g_Addresses.bind("invalid", function (collection, errors) { return showMessage(errors); });
        g_Addresses.fetch();
        return _this;
    }
    AppView.prototype._add = function (address) {
        var view = new AddressView({ model: address });
        this.$("#list").append(view._render().el);
    };
    AppView.prototype._addAll = function () {
        var _this = this;
        this.$("#list").empty();
        g_Addresses.each(function (address) { return _this._add(address); });
    };
    AppView.prototype._keyPress = function (e) {
        if (e.keyCode === 13) {
            //Enterキーが押されたらモデルを追加する
            //createは既定では検証しないため、validateを指定する。失敗するとfalseを返す
            showMessage([]);
            if (g_Addresses.create({ name: this.input.val() }, { validate: true })) {
                this.input.val("");
            }
        }
    };
    AppView.prototype._deleteAll = function (e) {
        var address;
        while (address = g_Addresses.first()) {
            address.destroy();
        }
    };
    return AppView;
}(Backbone.View));
$(function () {
    new AppView({ model: g_Addresses });
});
//# sourceMappingURL=addressbooks.js.map