/// <reference path="Scripts/typings/unitepos/unitepos.d.ts" />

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
class ModelBase extends Backbone.Model {

	defaults() {
		console.log("ModelBase.defaults");
		return {
			testbase: "ModelBase test data"
		};
	}

	constructor(options?) {
		console.log("ModelBase.constructor1");
		super(options);
		console.log("ModelBase.constructor2");
	}

	initialize(model) {
		console.log("ModelBase.initialize1");
		//
		console.log("ModelBase.initialize2");
	}

	baseMethod(msg: string): string {
		return msg + ":base ok";
	}


}


class ModelCommon extends ModelBase {
	defaults() {
		console.log("ModelCommon.defaults");
		return _.defaults({
			testcommon: "ModelCommon test data"
		}, _.result(ModelBase.prototype,"defaults"));
	}

	constructor(options?) {
		console.log("ModelCommon.constructor1");
		super(options);
		console.log("ModelCommon.constructor2");
	}

	initialize(model) {
		console.log("ModelCommon.initialize1");
		super.initialize(model);
		console.log("ModelCommon.initialize2");
	}

	commonMethod(msg: string): string {
		return msg + ":common ok";
	}
}


//Backbone.Modelを継承したAddressクラスを定義
class Address extends ModelCommon {
	//デフォルト値
	defaults() {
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
	}

	//初期化
	constructor(options?) {
		console.log("Address.constructor1");
		super(options);
		if (!this.get("name")) {
			this.set({ name: this.defaults().name });
		}

		console.log("model name:" + this.get("name"));
		console.log("model test:" + this.get("test"));
		console.log("model testbase:" + this.get("testbase"));
		console.log("model testcommon:" + this.get("testcommon"));

		console.log("Address.constructor2");
	}

	initialize(model) {
		console.log("Address.initialize1");
		super.initialize(model);
		console.log("Address.initialize2");
	}

	
	//バリデーション
	//http://qiita.com/yuku_t/items/cdffdff4ddb74747be7e
	validate(attributes) {
		var errors = [];

		var name = attributes.name;
		if (!name || name === this.defaults().name) {
			//return "Error!";
			errors.push({ attr:"name", message:"入力値が空です。"});
		}
		
		if (errors.length) return errors;	
	}

}


//
class AddressCollection extends Backbone.Collection<Address>
{
	model = Address;
		
	//addressbook-sampleというキーでlocalStorageを使う
	localStorage = new Store("addressbook-sample");

}



var g_Addresses = new AddressCollection();

//エラーメッセージを表示する。空の配列を渡すと消える。
//#msgはAddressViewの要素（li）の外にあるため、this.$("#msg")では見つからず、$("#msg")で探す。
function showMessage(errors: { attr: string; message: string; }[]) {
	$("#msg").text(_.pluck(errors, "message").join(" "));
}

class AddressView extends Backbone.View {
	
	model: Address;
	input: JQuery;

	constructor(options?) {
		//Backbone.Viewは、コンストラクターの中で要素の作成とイベントの登録を行う。
		//super()より前にthisは使えないため、オプションとして渡す。
		super(_.extend({
			tagName: "li",
			events: {
				"dblclick label.name": "_rename",
				"click button.delete": "_clear"
			}
		}, options));

		this.model.bind("change", this._render, this);
		this.model.bind("destroy", this.remove, this);

		this.model.bind("invalid", this._renderMessage, this);
	}


	_render() {
		//名前はtext()で入れる。HTMLとして解釈されないため、タグを入力されても安全
		var name = $('<label class="name"></label>').text(this.model.get("name"));
		var button = $('<button class="delete">Delete</button>');
		this.$el.empty().append(name).append(button);
		return this;
	}

	//検証に失敗したとき（invalidイベント）に呼ばれる
	_renderMessage(model, errors) {
		showMessage(errors);
	}

	_rename() {
		var newName = window.prompt("新しい名前を入力してください。", this.model.get("name"));
		//キャンセルするとnullが返る
		if (newName === null) return;

		showMessage([]);
		//saveはvalidateを呼び、失敗すると保存せずにfalseを返す
		this.model.save("name", newName);
	}

	_clear() {
		this.model.destroy();
	}
}

class AppView extends Backbone.View {

	events = {
		"keypress #new-address": "_keyPress",
		"click #delete-all": "_deleteAll"
	};
	input: JQuery;
	model: Address;				

	constructor(options?) {
		super(options);

		//this.model = options.model;
		
		this.setElement($("#app"), true);
		this.input = this.$("#new-address");

		g_Addresses.bind("add", this._add, this);
		g_Addresses.bind("reset", this._addAll, this);
		g_Addresses.bind("invalid", (collection, errors) => showMessage(errors));
		g_Addresses.fetch();


	}

	_add(address:Address) {
		var view: AddressView = new AddressView({ model: address });
		this.$("#list").append(view._render().el);
	}


	_addAll() {
		this.$("#list").empty();
		g_Addresses.each((address) => this._add(address));
	}

	_keyPress(e) {
		if (e.keyCode === 13) {
			//Enterキーが押されたらモデルを追加する
			//createは既定では検証しないため、validateを指定する。失敗するとfalseを返す
			showMessage([]);
			if (g_Addresses.create({ name: this.input.val() }, { validate: true })) {
				this.input.val("");
			}
		}
	}

	_deleteAll(e) {
		var address: Address;
		while (address = g_Addresses.first()) {
			address.destroy();
		}
	}
}

$(() => {

	new AppView({ model: g_Addresses });

});
